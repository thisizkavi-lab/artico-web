#if os(iOS)
import Foundation
import MediaPlayer
import UIKit
import UserNotifications

public extension Notification.Name {
    static let articoNavigateToRoute = Notification.Name("com.thisizkavi.artico.navigateToRoute")
}

@MainActor
public final class CourseShortcutRouter: NSObject, UNUserNotificationCenterDelegate {
    public static let shared = CourseShortcutRouter()
    private(set) var pendingRoute: String?

    private override init() {
        super.init()
    }

    public func install() {
        UNUserNotificationCenter.current().delegate = self
    }

    public func enqueue(route: String) {
        guard route.hasPrefix("/") else { return }
        pendingRoute = route
        NotificationCenter.default.post(name: .articoNavigateToRoute, object: route)
    }

    public func consumePendingRoute() -> String? {
        defer { pendingRoute = nil }
        return pendingRoute
    }

    public nonisolated func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        didReceive response: UNNotificationResponse,
        withCompletionHandler completionHandler: @escaping () -> Void
    ) {
        let route = (response.notification.request.content.userInfo["route"] as? String) ?? "/home"
        Task { @MainActor in
            CourseShortcutRouter.shared.enqueue(route: route)
        }
        completionHandler()
    }

    public nonisolated func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification,
        withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
    ) {
        completionHandler([.banner, .sound])
    }
}

@MainActor
final class CourseMediaRemote {
    static let shared = CourseMediaRemote()

    private var installed = false
    private var handler: ((String) -> Void)?
    private lazy var artwork: MPMediaItemArtwork? = {
        guard let icons = Bundle.main.infoDictionary?["CFBundleIcons"] as? [String: Any],
              let primary = icons["CFBundlePrimaryIcon"] as? [String: Any],
              let files = primary["CFBundleIconFiles"] as? [String],
              let name = files.last,
              let image = UIImage(named: name) else { return nil }
        return MPMediaItemArtwork(boundsSize: image.size) { _ in image }
    }()

    private init() {}

    func attach(handler: @escaping (String) -> Void) {
        self.handler = handler
        guard !installed else { return }
        installed = true
        let center = MPRemoteCommandCenter.shared()
        center.playCommand.isEnabled = true
        center.pauseCommand.isEnabled = true
        center.togglePlayPauseCommand.isEnabled = true
        center.nextTrackCommand.isEnabled = true
        center.previousTrackCommand.isEnabled = true

        center.playCommand.addTarget { [weak self] _ in
            Task { @MainActor in self?.handler?("play") }
            return .success
        }
        center.pauseCommand.addTarget { [weak self] _ in
            Task { @MainActor in self?.handler?("pause") }
            return .success
        }
        center.togglePlayPauseCommand.addTarget { [weak self] _ in
            Task { @MainActor in self?.handler?("toggle") }
            return .success
        }
        center.nextTrackCommand.addTarget { [weak self] _ in
            Task { @MainActor in self?.handler?("next") }
            return .success
        }
        center.previousTrackCommand.addTarget { [weak self] _ in
            Task { @MainActor in self?.handler?("previous") }
            return .success
        }
    }

    func update(title: String, subtitle: String?, playing: Bool) {
        UIApplication.shared.isIdleTimerDisabled = playing
        let center = MPNowPlayingInfoCenter.default()
        if title.isEmpty && !playing {
            center.nowPlayingInfo = nil
            return
        }
        var info: [String: Any] = [
            MPMediaItemPropertyTitle: title.isEmpty ? "artico" : title,
            MPMediaItemPropertyArtist: subtitle?.isEmpty == false ? subtitle! : "artico",
            MPNowPlayingInfoPropertyPlaybackRate: playing ? 1.0 : 0.0,
        ]
        if let artwork {
            info[MPMediaItemPropertyArtwork] = artwork
        }
        center.nowPlayingInfo = info
    }

    func clearIdleLock() {
        UIApplication.shared.isIdleTimerDisabled = false
    }
}

enum CourseReminderManager {
    private static let prefix = "artico.study-reminder."
    private static let dayToWeekday: [String: Int] = [
        "SU": 1, "MO": 2, "TU": 3, "WE": 4, "TH": 5, "FR": 6, "SA": 7,
    ]

    static func status() async -> [String: Any] {
        let center = UNUserNotificationCenter.current()
        let settings = await center.notificationSettings()
        let pending = await center.pendingNotificationRequests()
        let count = pending.filter { $0.identifier.hasPrefix(prefix) }.count
        let auth: String
        switch settings.authorizationStatus {
        case .authorized, .provisional, .ephemeral: auth = "granted"
        case .denied: auth = "denied"
        case .notDetermined: auth = "prompt"
        @unknown default: auth = "prompt"
        }
        return ["auth": auth, "count": count, "enabled": count > 0]
    }

    struct ReminderSlot {
        let day: String
        let hour: Int
        let minute: Int
        let minutes: Int
    }

    static func schedule(slots: [ReminderSlot], lang: String) async -> [String: Any] {
        let center = UNUserNotificationCenter.current()
        let granted: Bool
        do {
            granted = try await center.requestAuthorization(options: [.alert, .sound])
        } catch {
            granted = false
        }
        guard granted else {
            return ["auth": "denied", "count": 0, "enabled": false]
        }

        await removeExisting(center: center)
        var scheduled = 0

        for slot in slots {
            guard let weekday = dayToWeekday[slot.day.uppercased()] else { continue }
            var date = DateComponents()
            date.weekday = weekday
            date.hour = max(0, min(23, slot.hour))
            date.minute = max(0, min(59, slot.minute))

            let copy = localizedCopy(minutes: slot.minutes, lang: lang)
            let content = UNMutableNotificationContent()
            content.title = copy.title
            content.body = copy.body
            content.sound = .default
            content.userInfo = ["route": "/home"]

            let trigger = UNCalendarNotificationTrigger(dateMatching: date, repeats: true)
            let req = UNNotificationRequest(identifier: prefix + slot.day.uppercased(), content: content, trigger: trigger)
            do {
                try await center.add(req)
                scheduled += 1
            } catch {
                continue
            }
        }
        return ["auth": "granted", "count": scheduled, "enabled": scheduled > 0]
    }

    static func schedule(days: [String], hour: Int, minute: Int, minutes: Int, lang: String) async -> [String: Any] {
        let slots = days.map { ReminderSlot(day: $0, hour: hour, minute: minute, minutes: minutes) }
        return await schedule(slots: slots, lang: lang)
    }

    static func clear() async -> [String: Any] {
        let center = UNUserNotificationCenter.current()
        await removeExisting(center: center)
        return await status()
    }

    @MainActor
    static func openSystemSettings() {
        guard let url = URL(string: UIApplication.openSettingsURLString) else { return }
        UIApplication.shared.open(url)
    }

    private static func removeExisting(center: UNUserNotificationCenter) async {
        let pending = await center.pendingNotificationRequests()
        let ids = pending.map(\.identifier).filter { $0.hasPrefix(prefix) }
        if !ids.isEmpty {
            center.removePendingNotificationRequests(withIdentifiers: ids)
        }
    }

    private static func localizedCopy(minutes: Int, lang: String) -> (title: String, body: String) {
        switch lang {
        case "ja":
            return ("英語の時間です", "\(minutes)分だけ声に出して練習しましょう。Artico が待っています。")
        case "zh":
            return ("英语练习时间", "花 \(minutes) 分钟开口练几句，继续你在 Artico 的进度。")
        case "ko":
            return ("영어 연습 시간이에요", "\(minutes)분만 소리 내어 연습해 보세요. Artico가 준비되어 있어요.")
        case "ne":
            return ("अंग्रेजी अभ्यासको समय", "\(minutes) मिनेट बोलेर अभ्यास गरौं। Artico तयार छ।")
        default:
            return ("Time for English", "Take \(minutes) minutes to speak a few lines in artico.")
        }
    }
}
#endif
