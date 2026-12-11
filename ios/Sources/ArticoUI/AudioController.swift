import SwiftUI
import AVFoundation
import ArticoCore
#if os(iOS)
import MediaPlayer

@MainActor private enum AudioSessionControl {
    private static let queue = DispatchQueue(label: "artico.audio-session", qos: .userInitiated)
    // Activation may suspend while a user switches clips or leaves a lesson.
    private static var pending: Task<Void, Never>?

    static func activate() async throws {
        let previous = pending
        let activation = Task {
            await previous?.value
            if #available(iOS 27.0, *) {
                try await configureForPlayback()
                let session = AVAudioSession.sharedInstance()
                guard try await session.activate(options: []) else { throw CocoaError(.featureUnsupported) }
            } else {
                try await setLegacySession(active: true)
            }
        }
        pending = Task { _ = try? await activation.value }
        try await activation.value
    }

    static func deactivate() {
        let previous = pending
        pending = Task {
            await previous?.value
            if #available(iOS 27.0, *) {
                _ = try? await AVAudioSession.sharedInstance().deactivate(options: .notifyOthersOnDeactivation)
            } else {
                try? await setLegacySession(active: false)
            }
        }
    }

    private static func setLegacySession(active: Bool) async throws {
        try await withCheckedThrowingContinuation { (callback: CheckedContinuation<Void, Error>) in
            queue.async {
                do {
                    let session = AVAudioSession.sharedInstance()
                    if active {
                        try configure(session)
                        try session.setActive(true)
                    } else {
                        try session.setActive(false, options: .notifyOthersOnDeactivation)
                    }
                    callback.resume()
                } catch {
                    callback.resume(throwing: error)
                }
            }
        }
    }

    private static func configureForPlayback() async throws {
        try await withCheckedThrowingContinuation { (callback: CheckedContinuation<Void, Error>) in
            queue.async {
                do {
                    try configure(AVAudioSession.sharedInstance())
                    callback.resume()
                } catch {
                    callback.resume(throwing: error)
                }
            }
        }
    }

    nonisolated private static func configure(_ session: AVAudioSession) throws {
        if session.category != .playback || session.mode != .spokenAudio {
            try session.setCategory(.playback, mode: .spokenAudio)
        }
    }
}
#endif

struct PlaybackLine: Sendable {
    let id: String
    let source: String
    let title: String
    var gap: Double = 0
}

@MainActor @Observable
final class AudioController: NSObject {
    private(set) var activeID: String?
    private(set) var activeLine: String?
    private(set) var playing = false
    private(set) var error: String?
    var speed: Float = 1 { didSet { if playing, player?.rate != 0 { player?.rate = speed } } }
    var repeatPhrase = false { didSet { if !repeatPhrase { scheduledPlayback?.cancel(); scheduledPlayback = nil } } }
    var responsePause: Double = 2

    @ObservationIgnored private var player: AVPlayer?
    @ObservationIgnored private var ended = false
    @ObservationIgnored private var completionObserver: NSObjectProtocol?
    @ObservationIgnored private var playbackErrorObserver: NSObjectProtocol?
    @ObservationIgnored private var pendingLine: PlaybackLine?
    @ObservationIgnored private var speech: AVSpeechSynthesizer?
    @ObservationIgnored private var sequence: [PlaybackLine] = []
    @ObservationIgnored private var position = 0
    @ObservationIgnored private var waitingForNext = false
    @ObservationIgnored private var scheduledPlayback: Task<Void, Never>?
    @ObservationIgnored private var activation: Task<Void, Never>?
    @ObservationIgnored private var interruptionObserver: NSObjectProtocol?
    @ObservationIgnored private var routeObserver: NSObjectProtocol?
    #if os(iOS)
    @ObservationIgnored private var remoteTargets: [(MPRemoteCommand, Any)] = []
    @ObservationIgnored private var sessionReady = false
    @ObservationIgnored private var requestedSession = false
    #endif

    override init() {
        super.init()
        #if os(iOS)
        interruptionObserver = NotificationCenter.default.addObserver(
            forName: AVAudioSession.interruptionNotification, object: nil, queue: .main
        ) { [weak self] notification in
            let type = notification.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt
            if type == AVAudioSession.InterruptionType.began.rawValue {
                Task { @MainActor in
                    self?.sessionReady = false
                    self?.pause()
                }
            }
        }
        routeObserver = NotificationCenter.default.addObserver(
            forName: AVAudioSession.routeChangeNotification, object: nil, queue: .main
        ) { [weak self] notification in
            let reason = notification.userInfo?[AVAudioSessionRouteChangeReasonKey] as? UInt
            if reason == AVAudioSession.RouteChangeReason.oldDeviceUnavailable.rawValue {
                Task { @MainActor in self?.pause() }
            }
        }
        let center = MPRemoteCommandCenter.shared()
        remoteTargets.append((center.pauseCommand, center.pauseCommand.addTarget { [weak self] _ in
            Task { @MainActor in self?.pause() }
            return .success
        }))
        remoteTargets.append((center.playCommand, center.playCommand.addTarget { [weak self] _ in
            Task { @MainActor in self?.resume() }
            return .success
        }))
        #endif
    }

    deinit {
        if let interruptionObserver { NotificationCenter.default.removeObserver(interruptionObserver) }
        if let routeObserver { NotificationCenter.default.removeObserver(routeObserver) }
        if let completionObserver { NotificationCenter.default.removeObserver(completionObserver) }
        if let playbackErrorObserver { NotificationCenter.default.removeObserver(playbackErrorObserver) }
        #if os(iOS)
        for (command, token) in remoteTargets { command.removeTarget(token) }
        #endif
    }

    func play(_ source: String, title: String, identity: String? = nil, restart: Bool = false) {
        let id = identity ?? source
        if activeID == id, !restart, player != nil || pendingLine != nil, sequence.isEmpty {
            if playing { pause() } else { resume() }
            return
        }
        clearPlayback()
        activeID = id
        start(PlaybackLine(id: id, source: source, title: title))
    }

    func playSequence(_ lines: [PlaybackLine], identity: String) {
        guard !lines.isEmpty else { return }
        if activeID == identity, !sequence.isEmpty {
            if playing { pause() } else { resume() }
            return
        }
        clearPlayback()
        activeID = identity
        sequence = lines
        position = 0
        start(lines[0])
    }

    func pause() {
        scheduledPlayback?.cancel()
        scheduledPlayback = nil
        activation?.cancel()
        activation = nil
        player?.pause()
        speech?.stopSpeaking(at: .immediate)
        playing = false
        updateNowPlaying()
    }

    func resume() {
        if waitingForNext { advanceSequence(); return }
        if let pendingLine { start(pendingLine); return }
        guard let player else { return }
        withAudioSession(errorMessage: "Recording unavailable") { [weak self, weak player] in
            guard let self, let player, self.player === player else { return }
            if self.ended { player.seek(to: .zero, toleranceBefore: .zero, toleranceAfter: .zero) }
            self.ended = false
            if self.activeLine == nil { self.activeLine = self.activeID }
            player.playImmediately(atRate: self.speed)
            self.playing = true
            self.updateNowPlaying()
        }
    }

    func stop() {
        clearPlayback()
        error = nil
        #if os(iOS)
        MPNowPlayingInfoCenter.default().nowPlayingInfo = nil
        #endif
        releaseSession()
    }

    func speakLetter(_ letter: String) { pronounce(letter) }

    func pronounce(_ text: String) {
        stop()
        guard let voice = AVSpeechSynthesisVoice(language: "en-US") else {
            error = "englishVoiceUnavailable"
            return
        }
        withAudioSession(errorMessage: "englishVoiceUnavailable", showPlaying: false) { [weak self] in
            guard let self else { return }
            if self.speech == nil { self.speech = AVSpeechSynthesizer() }
            let utterance = AVSpeechUtterance(string: text)
            utterance.voice = voice
            utterance.rate = 0.42
            self.speech?.speak(utterance)
        }
    }

    private func withAudioSession(
        errorMessage: String, showPlaying: Bool = true, playback: @escaping @MainActor () -> Void
    ) {
        #if os(iOS)
        if sessionReady {
            playback()
            return
        }
        activation?.cancel()
        playing = showPlaying
        activation = Task { @MainActor [weak self] in
            guard let self, !Task.isCancelled else { return }
            do {
                self.requestedSession = true
                try await AudioSessionControl.activate()
                guard !Task.isCancelled else { return }
                self.sessionReady = true
                self.activation = nil
                playback()
            } catch {
                guard !Task.isCancelled else { return }
                self.activation = nil
                self.error = errorMessage
                self.playing = false
                self.releaseSession()
            }
        }
        #else
        playback()
        #endif
    }

    private func releaseSession() {
        #if os(iOS)
        if requestedSession { AudioSessionControl.deactivate() }
        sessionReady = false
        requestedSession = false
        #endif
    }

    private func start(_ line: PlaybackLine) {
        guard let url = CourseResources.audio(line.source) else {
            error = "Recording unavailable"
            playing = false
            return
        }
        pendingLine = line
        activeLine = line.id
        error = nil
        withAudioSession(errorMessage: "Recording unavailable") { [weak self] in
            guard let self, self.pendingLine?.id == line.id else { return }
            self.pendingLine = nil
            self.removePlaybackObservers()
            let item = AVPlayerItem(url: url)
            let next = AVPlayer(playerItem: item)
            self.player = next
            self.ended = false
            self.observePlayback(item)
            next.playImmediately(atRate: self.speed)
            self.playing = true
            self.updateNowPlaying(title: line.title)
        }
    }

    private func observePlayback(_ item: AVPlayerItem) {
        completionObserver = NotificationCenter.default.addObserver(
            forName: AVPlayerItem.didPlayToEndTimeNotification, object: item, queue: .main
        ) { [weak self, weak item] _ in
            Task { @MainActor in
                guard let self, let item, self.player?.currentItem === item else { return }
                self.ended = true
                self.finished(successfully: true)
            }
        }
        playbackErrorObserver = NotificationCenter.default.addObserver(
            forName: AVPlayerItem.failedToPlayToEndTimeNotification, object: item, queue: .main
        ) { [weak self, weak item] _ in
            Task { @MainActor in
                guard let self, let item, self.player?.currentItem === item else { return }
                self.playing = false
                self.error = "Recording unavailable"
                self.releaseSession()
            }
        }
    }

    private func removePlaybackObservers() {
        if let completionObserver { NotificationCenter.default.removeObserver(completionObserver) }
        if let playbackErrorObserver { NotificationCenter.default.removeObserver(playbackErrorObserver) }
        completionObserver = nil
        playbackErrorObserver = nil
    }

    private func finished(successfully: Bool) {
        if successfully, sequence.indices.contains(position + 1) {
            waitingForNext = true
            let gap = sequence[position].gap
            scheduledPlayback = Task { @MainActor [weak self] in
                do { try await Task.sleep(for: .seconds(gap)) } catch { return }
                guard !Task.isCancelled else { return }
                self?.advanceSequence()
            }
            return
        }

        let shouldRepeat = sequence.isEmpty && repeatPhrase && successfully
        playing = false
        activeLine = nil
        if !sequence.isEmpty {
            sequence = []
            activeID = nil
            player = nil
            removePlaybackObservers()
        }
        updateNowPlaying()
        guard shouldRepeat else {
            releaseSession()
            return
        }
        scheduledPlayback = Task { @MainActor [weak self] in
            guard let self else { return }
            do { try await Task.sleep(for: .seconds(self.responsePause)) } catch { return }
            guard !Task.isCancelled else { return }
            self.resume()
        }
    }

    private func advanceSequence() {
        guard sequence.indices.contains(position + 1) else { return }
        waitingForNext = false
        position += 1
        start(sequence[position])
    }

    private func clearPlayback() {
        pause()
        removePlaybackObservers()
        player = nil
        ended = false
        pendingLine = nil
        sequence = []
        waitingForNext = false
        activeID = nil
        activeLine = nil
    }

    private func updateNowPlaying(title: String? = nil) {
        #if os(iOS)
        let center = MPNowPlayingInfoCenter.default()
        var info = center.nowPlayingInfo ?? [:]
        if let title {
            info[MPMediaItemPropertyTitle] = title
            info[MPMediaItemPropertyArtist] = "Artico"
            let duration = player?.currentItem?.duration.seconds ?? 0
            if duration.isFinite && duration > 0 { info[MPMediaItemPropertyPlaybackDuration] = duration }
        }
        guard !info.isEmpty else { return }
        let position = player?.currentTime().seconds ?? 0
        info[MPNowPlayingInfoPropertyElapsedPlaybackTime] = position.isFinite ? position : 0
        info[MPNowPlayingInfoPropertyPlaybackRate] = playing ? speed : 0
        center.nowPlayingInfo = info
        #endif
    }
}

struct ClipButton: View {
    @Environment(AudioController.self) private var audio
    @Environment(LearningStore.self) private var learning
    let source: String?
    let title: String
    let identity: String

    var body: some View {
        if let source {
            let current = audio.activeID == identity
            let playing = current && audio.playing
            Button { audio.play(source, title: title, identity: identity) } label: {
                Image(systemName: playing ? "pause.fill" : "speaker.wave.2")
                    .font(.system(size: 16, weight: .semibold))
                    .foregroundStyle(ArticoTheme.blue)
                    .frame(width: 44, height: 44)
                    .background(ArticoTheme.blueWash, in: Circle())
                    .contentShape(Circle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel(playing ? learning.text("Pause", "一時停止") : learning.text("Listen", "聞く"))
            .accessibilityHint(title)
            .accessibilityIdentifier("audio-" + identity)
            if current && audio.error != nil {
                Image(systemName: "exclamationmark.circle")
                    .foregroundStyle(.red)
                    .accessibilityLabel(learning.text("Recording unavailable", "音声を再生できません"))
            }
        }
    }
}

struct AudioControls: View {
    @Environment(AudioController.self) private var audio
    @Environment(LearningStore.self) private var learning
    let source: String?
    let phrase: String
    var compact = false
    var identity: String?

    var body: some View {
        if let source {
            let id = identity ?? source
            let playing = audio.playing && audio.activeID == id
            HStack(spacing: 12) {
                Button {
                    audio.play(source, title: phrase, identity: id)
                } label: {
                    Label(playing ? learning.text("Pause", "一時停止") : learning.text("Listen", "聞く"),
                          systemImage: playing ? "pause.fill" : "play.fill")
                        .frame(minHeight: 32)
                        .foregroundStyle(.white)
                }
                .buttonStyle(.borderedProminent)
                .tint(ArticoTheme.action)
                .accessibilityIdentifier(identity.map { "audio-" + $0 } ?? "listen-button")
                if !compact {
                    Button { audio.play(source, title: phrase, identity: id, restart: true) } label: {
                        Image(systemName: "arrow.counterclockwise").frame(width: 44, height: 44)
                    }.accessibilityLabel(learning.text("Replay", "もう一度聞く"))
                }
            }
            if audio.activeID == id && audio.error != nil {
                Text(learning.text("This recording could not be played.", "この音声を再生できませんでした。"))
                    .font(.caption).foregroundStyle(ArticoTheme.muted)
            }
        }
    }
}
