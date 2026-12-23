#if os(iOS)
import SwiftUI
import AVFoundation
import PDFKit
import SafariServices
import UIKit
import WebKit
import ArticoCore

public struct ArticoCourseHost: View {
    @Environment(\.scenePhase) private var scenePhase
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.horizontalSizeClass) private var horizontalSizeClass
    @State private var navigation: CourseNavigation
    @State private var presentation: CoursePresentation?
    @State private var keyboardVisible = false
    @State private var splashDone = false
    @State private var wasBackgrounded = false
    private let launch: CourseLaunch

    public init() {
        let launch = CourseLaunch()
        self.launch = launch
        _navigation = State(initialValue: CourseNavigation(initialRoute: launch.route))
    }

    public var body: some View {
        let theme = navigation.theme
        let showSplash = !navigation.isReady || !splashDone
        GeometryReader { proxy in
            let usePadSidebar = UIDevice.current.userInterfaceIdiom == .pad
                && horizontalSizeClass == .regular
                && proxy.size.width > 760
            let showTabBar = !usePadSidebar && !showSplash && !keyboardVisible && !navigation.chromeHidden
            Group {
                if let root = CourseResources.webRoot() {
                    ZStack {
                        CourseWebView(
                            root: root,
                            launch: launch,
                            navigation: navigation,
                            initialPadSidebar: usePadSidebar
                        ) { page in
                            presentation = page
                        }
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                        .ignoresSafeArea(edges: usePadSidebar ? .bottom : [])
                        .accessibilityHidden(showSplash)

                        if showTabBar {
                            VStack(spacing: 0) {
                                Spacer(minLength: 0)
                                ZStack(alignment: .bottom) {
                                    LinearGradient(
                                        stops: [
                                            .init(color: theme.paper.opacity(0), location: 0.0),
                                            .init(color: theme.paper.opacity(0.84), location: 0.55),
                                            .init(color: theme.paper, location: 1.0),
                                        ],
                                        startPoint: .top,
                                        endPoint: .bottom
                                    )
                                    .frame(maxWidth: .infinity)
                                    .frame(height: 112)
                                    .ignoresSafeArea(edges: .bottom)
                                    .allowsHitTesting(false)

                                    CourseTabBar(navigation: navigation, theme: theme)
                                }
                            }
                            .transition(reduceMotion ? .opacity : .move(edge: .bottom).combined(with: .opacity))
                        }

                        if showSplash {
                            ArticoLaunchSplash(theme: theme, reduceMotion: reduceMotion) {
                                splashDone = true
                            }
                            .transition(reduceMotion ? .opacity : .opacity.combined(with: .scale(scale: 1.025)))
                            .zIndex(10)
                        }
                    }
                    .animation(reduceMotion ? nil : .easeOut(duration: 0.16), value: showSplash)
                    .animation(reduceMotion ? nil : .easeInOut(duration: 0.2), value: theme)
                    .animation(reduceMotion ? nil : .spring(response: 0.30, dampingFraction: 0.86), value: showTabBar)
                    .onAppear {
                        navigation.syncPadSidebar(usePadSidebar)
                        CourseAudioBridge.configurePlaybackSession()
                        CourseMediaRemote.shared.attach { command in
                            navigation.dispatchMediaCommand(command)
                        }
                    }
                    .onChange(of: usePadSidebar) { _, enabled in
                        navigation.syncPadSidebar(enabled)
                    }
                    .onChange(of: scenePhase) { _, phase in
                        if phase == .background {
                            wasBackgrounded = true
                            CourseMediaRemote.shared.clearIdleLock()
                        } else if phase == .active {
                            CourseAudioBridge.reactivateIfNeeded()
                            if wasBackgrounded {
                                wasBackgrounded = false
                                if navigation.isReady {
                                    navigation.dispatchAppReturn()
                                }
                            }
                            if let pending = CourseShortcutRouter.shared.consumePendingRoute() {
                                navigation.navigate(to: pending)
                            }
                        }
                    }
                    .onChange(of: navigation.isReady) { _, ready in
                        if ready {
                            navigation.syncPadSidebar(usePadSidebar)
                            if let pending = CourseShortcutRouter.shared.consumePendingRoute() {
                                navigation.navigate(to: pending)
                            }
                        }
                    }
                    .onReceive(NotificationCenter.default.publisher(for: .articoNavigateToRoute)) { note in
                        if let route = note.object as? String {
                            _ = CourseShortcutRouter.shared.consumePendingRoute()
                            navigation.navigate(to: route)
                        }
                    }
                    .onReceive(NotificationCenter.default.publisher(for: UIResponder.keyboardWillShowNotification)) { _ in
                        keyboardVisible = true
                    }
                    .onReceive(NotificationCenter.default.publisher(for: UIResponder.keyboardWillHideNotification)) { _ in
                        keyboardVisible = false
                    }
                    .onReceive(NotificationCenter.default.publisher(for: AVAudioSession.routeChangeNotification)) { note in
                        guard let reasonRaw = note.userInfo?[AVAudioSessionRouteChangeReasonKey] as? UInt,
                              reasonRaw == AVAudioSession.RouteChangeReason.oldDeviceUnavailable.rawValue else { return }
                        navigation.pauseMedia()
                    }
                    .onReceive(NotificationCenter.default.publisher(for: AVAudioSession.interruptionNotification)) { note in
                        guard let typeRaw = note.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
                              let type = AVAudioSession.InterruptionType(rawValue: typeRaw) else { return }
                        if type == .began {
                            navigation.pauseMedia()
                        } else if type == .ended {
                            CourseAudioBridge.reactivateIfNeeded()
                        }
                    }
                } else {
                    ContentUnavailableView("artico course bundle is missing", systemImage: "book.closed")
                }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
        .background {
            ZStack {
                theme.paper
                if navigation.chromeScrim {
                    Color(red: 15.0 / 255.0, green: 21.0 / 255.0, blue: 34.0 / 255.0)
                        .opacity(0.44)
                        .transition(.opacity)
                }
            }
            .ignoresSafeArea()
            .animation(reduceMotion ? nil : .easeOut(duration: 0.19), value: navigation.chromeScrim)
        }
        .preferredColorScheme(theme.isDark ? .dark : .light)
        .sheet(item: $presentation) { page in
            switch page {
            case .web(let url):
                ExternalCoursePage(url: url).ignoresSafeArea()
            case .video(let video):
                CourseYouTubePlayer(video: video)
                    .presentationDetents([.medium, .large])
                    .presentationDragIndicator(.visible)
            case .document(let url):
                if url.pathExtension.lowercased() == "pdf" {
                    CoursePDFPreview(url: url)
                } else {
                    CourseFileShareSheet(url: url)
                        .presentationDetents([.medium, .large])
                }
            }
        }
    }
}

private enum CoursePresentation: Identifiable {
    case web(URL)
    case video(CourseYouTubeVideo)
    case document(URL)

    var id: String {
        switch self {
        case .web(let url): return "web:" + url.absoluteString
        case .video(let video): return "video:" + video.embedURL.absoluteString
        case .document(let url): return "doc:" + url.path
        }
    }
}

private struct ExternalCoursePage: UIViewControllerRepresentable {
    let url: URL
    func makeUIViewController(context: Context) -> SFSafariViewController { SFSafariViewController(url: url) }
    func updateUIViewController(_ view: SFSafariViewController, context: Context) {}
}

private struct CourseFileShareSheet: UIViewControllerRepresentable {
    let url: URL
    func makeUIViewController(context: Context) -> UIActivityViewController {
        let controller = UIActivityViewController(activityItems: [url], applicationActivities: nil)
        if let popover = controller.popoverPresentationController {
            popover.permittedArrowDirections = []
        }
        return controller
    }
    func updateUIViewController(_ uiViewController: UIActivityViewController, context: Context) {}
}

private struct CoursePDFCanvas: UIViewRepresentable {
    let url: URL

    func makeUIView(context: Context) -> PDFView {
        let view = PDFView()
        view.autoScales = true
        view.displayMode = .singlePageContinuous
        view.displayDirection = .vertical
        view.backgroundColor = .secondarySystemBackground
        view.document = PDFDocument(url: url)
        return view
    }

    func updateUIView(_ view: PDFView, context: Context) {
        if view.document?.documentURL != url {
            view.document = PDFDocument(url: url)
        }
    }
}

private struct CoursePDFPreview: View {
    let url: URL
    @Environment(\.dismiss) private var dismiss

    private var title: String {
        url.deletingPathExtension().lastPathComponent
            .replacingOccurrences(of: "_", with: " ")
    }

    var body: some View {
        NavigationStack {
            CoursePDFCanvas(url: url)
                .ignoresSafeArea(edges: .bottom)
                .navigationTitle(title)
                .navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement: .cancellationAction) {
                        Button("Done") { dismiss() }
                    }
                    ToolbarItemGroup(placement: .primaryAction) {
                        Button {
                            presentPrint()
                        } label: {
                            Image(systemName: "printer")
                        }
                        .accessibilityLabel("Print worksheet")
                        ShareLink(item: url) {
                            Image(systemName: "square.and.arrow.up")
                        }
                        .accessibilityLabel("Share worksheet")
                    }
                }
        }
    }

    private func presentPrint() {
        guard UIPrintInteractionController.canPrint(url) else { return }
        let printInfo = UIPrintInfo(dictionary: nil)
        printInfo.jobName = title
        printInfo.outputType = .general
        let controller = UIPrintInteractionController.shared
        controller.printInfo = printInfo
        controller.printingItem = url
        if UIDevice.current.userInterfaceIdiom == .pad,
           let scene = UIApplication.shared.connectedScenes
               .compactMap({ $0 as? UIWindowScene })
               .first(where: { $0.activationState == .foregroundActive }),
           let window = scene.windows.first(where: \.isKeyWindow) ?? scene.windows.first {
            let anchor = CGRect(x: max(16, window.bounds.width - 112), y: 56, width: 44, height: 44)
            controller.present(from: anchor, in: window, animated: true)
        } else {
            controller.present(animated: true)
        }
    }
}

private struct SplashDotKeyframe {
    var y: CGFloat = -82
    var scaleX: CGFloat = 0.88
    var scaleY: CGFloat = 1.14
    var opacity: Double = 0
}

private struct ArticoLaunchSplash: View {
    let theme: CourseTheme
    let reduceMotion: Bool
    let onComplete: () -> Void

    @State private var aShown = false
    @State private var expanded = false
    @State private var revealedCount = 0
    @State private var dotTrigger = false
    @State private var dotSettled = false

    private let restLetters = ["r", "t", "i", "c", "o"]

    var body: some View {
        let isPad = UIDevice.current.userInterfaceIdiom == .pad
        let wordSize: CGFloat = isPad ? 62 : 52
        let dotSize: CGFloat = isPad ? 13.5 : 11.5
        let collapsedOffset: CGFloat = isPad ? 76 : 64
        let wordColor = theme.wordmarkInk
        let dotColor = theme.wordmarkDot

        ZStack {
            theme.paper.ignoresSafeArea()

            HStack(alignment: .firstTextBaseline, spacing: -1.6) {
                Text("a")
                    .font(.custom("Georgia-Bold", size: wordSize))
                    .foregroundStyle(wordColor)
                    .opacity((aShown || reduceMotion) ? 1 : 0)
                    .scaleEffect((aShown || reduceMotion) ? 1.0 : 0.72, anchor: .bottom)

                ForEach(Array(restLetters.enumerated()), id: \.offset) { index, letter in
                    let shown = reduceMotion || index < revealedCount
                    Text(letter)
                        .font(.custom("Georgia-Bold", size: wordSize))
                        .foregroundStyle(wordColor)
                        .opacity(shown ? 1 : 0)
                        .offset(x: shown ? 0 : -8, y: shown ? 0 : 6)
                        .scaleEffect(shown ? 1.0 : 0.88, anchor: .bottomLeading)
                }

                if reduceMotion {
                    Circle()
                        .fill(dotColor)
                        .frame(width: dotSize, height: dotSize)
                        .padding(.leading, 3.5)
                } else {
                    Circle()
                        .fill(dotColor)
                        .frame(width: dotSize, height: dotSize)
                        .padding(.leading, 3.5)
                        .keyframeAnimator(
                            initialValue: SplashDotKeyframe(
                                y: dotSettled ? 0 : -82,
                                scaleX: 1,
                                scaleY: 1,
                                opacity: dotSettled ? 1 : 0
                            ),
                            trigger: dotTrigger
                        ) { content, value in
                            content
                                .scaleEffect(x: value.scaleX, y: value.scaleY, anchor: .bottom)
                                .offset(y: value.y)
                                .opacity(value.opacity)
                        } keyframes: { _ in
                            KeyframeTrack(\.y) {
                                CubicKeyframe(-82, duration: 0.015)
                                CubicKeyframe(0, duration: 0.15)
                                CubicKeyframe(-19, duration: 0.09)
                                CubicKeyframe(0, duration: 0.085)
                                CubicKeyframe(-4.5, duration: 0.05)
                                CubicKeyframe(0, duration: 0.045)
                                LinearKeyframe(0, duration: 1.20)
                            }
                            KeyframeTrack(\.scaleX) {
                                LinearKeyframe(0.88, duration: 0.12)
                                LinearKeyframe(1.28, duration: 0.045)
                                LinearKeyframe(0.91, duration: 0.09)
                                LinearKeyframe(1.11, duration: 0.085)
                                LinearKeyframe(0.98, duration: 0.05)
                                LinearKeyframe(1.00, duration: 0.045)
                                LinearKeyframe(1.00, duration: 1.20)
                            }
                            KeyframeTrack(\.scaleY) {
                                LinearKeyframe(1.14, duration: 0.12)
                                LinearKeyframe(0.72, duration: 0.045)
                                LinearKeyframe(1.10, duration: 0.09)
                                LinearKeyframe(0.89, duration: 0.085)
                                LinearKeyframe(1.02, duration: 0.05)
                                LinearKeyframe(1.00, duration: 0.045)
                                LinearKeyframe(1.00, duration: 1.20)
                            }
                            KeyframeTrack(\.opacity) {
                                LinearKeyframe(1.0, duration: 0.04)
                                LinearKeyframe(1.0, duration: 1.60)
                            }
                        }
                }
            }
            .offset(x: (expanded || reduceMotion) ? 0 : collapsedOffset)
            .accessibilityLabel("Opening artico")
        }
        .ignoresSafeArea()
        .task {
            if reduceMotion {
                onComplete()
                return
            }
            // Beat 1 (0ms): 'a' springs immediately into center in the user's exact active theme
            withAnimation(.spring(response: 0.20, dampingFraction: 0.72)) {
                aShown = true
            }
            // Beat 2 (90ms, overlapping seamlessly): 'a' glides left while 'r t i c o' unfurl
            try? await Task.sleep(for: .milliseconds(90))
            withAnimation(.spring(response: 0.28, dampingFraction: 0.82)) {
                expanded = true
            }
            for step in 1...restLetters.count {
                try? await Task.sleep(for: .milliseconds(24))
                withAnimation(.spring(response: 0.24, dampingFraction: 0.78)) {
                    revealedCount = step
                }
            }
            // Beat 3 (overlapping right as 'o' lands): coral dot drops from above & bounces twice
            try? await Task.sleep(for: .milliseconds(25))
            dotTrigger.toggle()
            // Tactile light Taptic click synced with first baseline landing
            try? await Task.sleep(for: .milliseconds(165))
            CourseHaptics.trigger("light")
            // Finish crisp bounce and dissolve cleanly into live screen (~640ms total)
            try? await Task.sleep(for: .milliseconds(210))
            dotSettled = true
            try? await Task.sleep(for: .milliseconds(30))
            onComplete()
        }
    }
}

private enum CourseTheme: String, Equatable {
    case paper, mist, sage, ink, sand, lilac

    private static let defaultsKey = "artico.ios.theme.v1"

    static func persisted() -> CourseTheme {
        guard let raw = UserDefaults.standard.string(forKey: defaultsKey),
              let saved = CourseTheme(rawValue: raw) else { return .paper }
        return saved
    }

    func persist() {
        UserDefaults.standard.set(rawValue, forKey: Self.defaultsKey)
    }

    var isDark: Bool { self == .ink }

    var paper: Color {
        switch self {
        case .paper: return Color(hex: 0xF6F4EF)
        case .mist: return Color(hex: 0xE9F0FA)
        case .sage: return Color(hex: 0xE8F1EB)
        case .ink: return Color(hex: 0x111620)
        case .sand: return Color(hex: 0xF0E6D5)
        case .lilac: return Color(hex: 0xEEE7F6)
        }
    }

    var uiPaper: UIColor { UIColor(paper) }

    var ink: Color {
        switch self {
        case .paper: return Color(hex: 0x18202C)
        case .mist: return Color(hex: 0x141B28)
        case .sage: return Color(hex: 0x14201C)
        case .ink: return Color(hex: 0xF2F5FB)
        case .sand: return Color(hex: 0x1E1914)
        case .lilac: return Color(hex: 0x1B1625)
        }
    }

    var muted: Color {
        switch self {
        case .paper: return Color(hex: 0x526071)
        case .mist: return Color(hex: 0x4D5E76)
        case .sage: return Color(hex: 0x475F56)
        case .ink: return Color(hex: 0xADBCD2)
        case .sand: return Color(hex: 0x5E4D3F)
        case .lilac: return Color(hex: 0x564A67)
        }
    }

    var line: Color {
        switch self {
        case .paper: return Color(hex: 0xDDE2E7)
        case .mist: return Color(hex: 0xCFDCEB)
        case .sage: return Color(hex: 0xCDDFD3)
        case .ink: return Color(hex: 0x2D3A4E)
        case .sand: return Color(hex: 0xDED0BC)
        case .lilac: return Color(hex: 0xD8CAE8)
        }
    }

    var brand: Color {
        switch self {
        case .paper: return Color(hex: 0x2255CC)
        case .mist: return Color(hex: 0x1D4ED8)
        case .sage: return Color(hex: 0x156B58)
        case .ink: return Color(hex: 0x8EB2FF)
        case .sand: return Color(hex: 0x9A4622)
        case .lilac: return Color(hex: 0x683EA3)
        }
    }

    var wordmarkInk: Color {
        switch self {
        case .paper: return Color(hex: 0x18202C)
        case .mist: return Color(hex: 0x141B28)
        case .sage: return Color(hex: 0x14201C)
        case .ink: return Color(hex: 0xF2F5FB)
        case .sand: return Color(hex: 0x1E1914)
        case .lilac: return Color(hex: 0x1B1625)
        }
    }

    var wordmarkDot: Color {
        Color(hex: isDark ? 0xEB6060 : 0xD94B4B)
    }

    var selected: Color {
        switch self {
        case .paper: return Color(hex: 0xE7EFFE)
        case .mist: return Color(hex: 0xDCE8FE)
        case .sage: return Color(hex: 0xD5ECE2)
        case .ink: return Color(hex: 0x273957)
        case .sand: return Color(hex: 0xF2DCC5)
        case .lilac: return Color(hex: 0xE6D9F6)
        }
    }
}

private extension Color {
    init(hex: UInt32) {
        self.init(
            red: Double((hex >> 16) & 0xFF) / 255.0,
            green: Double((hex >> 8) & 0xFF) / 255.0,
            blue: Double(hex & 0xFF) / 255.0
        )
    }
}

@MainActor
private enum CourseAudioBridge {
    private static let queue = DispatchQueue(label: "artico.course-audio-session", qos: .userInitiated)
    private static var configured = false

    static func configurePlaybackSession() {
        guard !configured else { return }
        configured = true
        queue.async {
            let session = AVAudioSession.sharedInstance()
            try? session.setCategory(.playback, mode: .spokenAudio, options: [.allowBluetoothA2DP])
            try? session.setActive(true)
        }
    }

    static func reactivateIfNeeded() {
        guard configured else { return }
        queue.async {
            let session = AVAudioSession.sharedInstance()
            try? session.setActive(true)
        }
    }

    static func configureRecordingSession() {
        queue.async {
            let session = AVAudioSession.sharedInstance()
            try? session.setCategory(.playAndRecord, mode: .spokenAudio, options: [.defaultToSpeaker, .allowBluetooth, .allowBluetoothA2DP])
            try? session.setActive(true)
        }
    }
}

@MainActor
private enum CourseHaptics {
    static func trigger(_ style: String) {
        switch style {
        case "selection":
            let gen = UISelectionFeedbackGenerator()
            gen.selectionChanged()
        case "light":
            let gen = UIImpactFeedbackGenerator(style: .light)
            gen.impactOccurred()
        case "medium":
            let gen = UIImpactFeedbackGenerator(style: .medium)
            gen.impactOccurred()
        case "heavy":
            let gen = UIImpactFeedbackGenerator(style: .heavy)
            gen.impactOccurred()
        case "success":
            let gen = UINotificationFeedbackGenerator()
            gen.notificationOccurred(.success)
        case "warning":
            let gen = UINotificationFeedbackGenerator()
            gen.notificationOccurred(.warning)
        case "error":
            let gen = UINotificationFeedbackGenerator()
            gen.notificationOccurred(.error)
        default:
            break
        }
    }
}

private enum CourseTab: String, CaseIterable {
    case home, courses, account

    var title: String {
        switch self {
        case .home: return "Home"
        case .courses: return "Learn"
        case .account: return "Account"
        }
    }
}

private struct ArticoTabFillShape: Shape {
    let tab: CourseTab

    func path(in rect: CGRect) -> Path {
        var mark = Path()
        switch tab {
        case .home:
            // Cozy editorial cottage silhouette with rounded roofline and arched doorway cutout
            mark.move(to: CGPoint(x: 4.0, y: 10.6))
            mark.addQuadCurve(to: CGPoint(x: 11.2, y: 4.1), control: CGPoint(x: 7.4, y: 7.1))
            mark.addQuadCurve(to: CGPoint(x: 12.8, y: 4.1), control: CGPoint(x: 12.0, y: 3.4))
            mark.addQuadCurve(to: CGPoint(x: 20.0, y: 10.6), control: CGPoint(x: 16.6, y: 7.1))
            mark.addLine(to: CGPoint(x: 20.0, y: 18.6))
            mark.addQuadCurve(to: CGPoint(x: 17.8, y: 20.6), control: CGPoint(x: 20.0, y: 20.6))
            mark.addLine(to: CGPoint(x: 14.8, y: 20.6))
            mark.addLine(to: CGPoint(x: 14.8, y: 15.6))
            mark.addCurve(
                to: CGPoint(x: 9.2, y: 15.6),
                control1: CGPoint(x: 14.8, y: 12.9),
                control2: CGPoint(x: 9.2, y: 12.9)
            )
            mark.addLine(to: CGPoint(x: 9.2, y: 20.6))
            mark.addLine(to: CGPoint(x: 6.2, y: 20.6))
            mark.addQuadCurve(to: CGPoint(x: 4.0, y: 18.6), control: CGPoint(x: 4.0, y: 20.6))
            mark.closeSubpath()
        case .courses:
            // Open editorial book leaves fill
            mark.move(to: CGPoint(x: 12.0, y: 6.4))
            mark.addCurve(to: CGPoint(x: 3.2, y: 4.9), control1: CGPoint(x: 9.4, y: 4.7), control2: CGPoint(x: 6.0, y: 4.4))
            mark.addLine(to: CGPoint(x: 3.2, y: 18.4))
            mark.addCurve(to: CGPoint(x: 12.0, y: 19.9), control1: CGPoint(x: 6.0, y: 17.9), control2: CGPoint(x: 9.4, y: 18.2))
            mark.addCurve(to: CGPoint(x: 20.8, y: 18.4), control1: CGPoint(x: 14.6, y: 18.2), control2: CGPoint(x: 18.0, y: 17.9))
            mark.addLine(to: CGPoint(x: 20.8, y: 4.9))
            mark.addCurve(to: CGPoint(x: 12.0, y: 6.4), control1: CGPoint(x: 18.0, y: 4.4), control2: CGPoint(x: 14.6, y: 4.7))
            mark.closeSubpath()
        case .account:
            // Sculpted duotone learner portrait (head + soft rounded shoulders)
            mark.addEllipse(in: CGRect(x: 8.3, y: 3.8, width: 7.4, height: 7.4))
            mark.move(to: CGPoint(x: 4.6, y: 19.4))
            mark.addCurve(
                to: CGPoint(x: 12.0, y: 13.8),
                control1: CGPoint(x: 4.8, y: 15.6),
                control2: CGPoint(x: 8.1, y: 13.8)
            )
            mark.addCurve(
                to: CGPoint(x: 19.4, y: 19.4),
                control1: CGPoint(x: 15.9, y: 13.8),
                control2: CGPoint(x: 19.2, y: 15.6)
            )
            mark.addQuadCurve(to: CGPoint(x: 17.8, y: 20.6), control: CGPoint(x: 19.4, y: 20.6))
            mark.addLine(to: CGPoint(x: 6.2, y: 20.6))
            mark.addQuadCurve(to: CGPoint(x: 4.6, y: 19.4), control: CGPoint(x: 4.6, y: 20.6))
            mark.closeSubpath()
        }
        return mark.applying(CGAffineTransform(scaleX: rect.width / 24, y: rect.height / 24))
    }
}

private struct ArticoTabStrokeShape: Shape {
    let tab: CourseTab

    func path(in rect: CGRect) -> Path {
        var mark = Path()
        switch tab {
        case .home:
            // Gently overhanging roof + rounded walls + arched hearth doorway
            mark.move(to: CGPoint(x: 2.8, y: 11.4))
            mark.addQuadCurve(to: CGPoint(x: 11.1, y: 4.1), control: CGPoint(x: 6.8, y: 7.4))
            mark.addQuadCurve(to: CGPoint(x: 12.9, y: 4.1), control: CGPoint(x: 12.0, y: 3.3))
            mark.addQuadCurve(to: CGPoint(x: 21.2, y: 11.4), control: CGPoint(x: 17.2, y: 7.4))
            mark.move(to: CGPoint(x: 4.4, y: 10.3))
            mark.addLine(to: CGPoint(x: 4.4, y: 18.4))
            mark.addQuadCurve(to: CGPoint(x: 6.5, y: 20.5), control: CGPoint(x: 4.4, y: 20.5))
            mark.addLine(to: CGPoint(x: 17.5, y: 20.5))
            mark.addQuadCurve(to: CGPoint(x: 19.6, y: 18.4), control: CGPoint(x: 19.6, y: 20.5))
            mark.addLine(to: CGPoint(x: 19.6, y: 10.3))
            // Arched doorway
            mark.move(to: CGPoint(x: 9.4, y: 20.5))
            mark.addLine(to: CGPoint(x: 9.4, y: 15.6))
            mark.addCurve(
                to: CGPoint(x: 14.6, y: 15.6),
                control1: CGPoint(x: 9.4, y: 13.0),
                control2: CGPoint(x: 14.6, y: 13.0)
            )
            mark.addLine(to: CGPoint(x: 14.6, y: 20.5))
        case .courses:
            // Open Artico editorial book + center spine + subtle page lines
            mark.move(to: CGPoint(x: 12.0, y: 6.4))
            mark.addCurve(to: CGPoint(x: 3.0, y: 4.9), control1: CGPoint(x: 9.3, y: 4.7), control2: CGPoint(x: 5.9, y: 4.3))
            mark.addLine(to: CGPoint(x: 3.0, y: 18.4))
            mark.addCurve(to: CGPoint(x: 12.0, y: 19.9), control1: CGPoint(x: 5.9, y: 17.8), control2: CGPoint(x: 9.3, y: 18.2))
            mark.addCurve(to: CGPoint(x: 21.0, y: 18.4), control1: CGPoint(x: 14.7, y: 18.2), control2: CGPoint(x: 18.1, y: 17.8))
            mark.addLine(to: CGPoint(x: 21.0, y: 4.9))
            mark.addCurve(to: CGPoint(x: 12.0, y: 6.4), control1: CGPoint(x: 18.1, y: 4.3), control2: CGPoint(x: 14.7, y: 4.7))
            mark.move(to: CGPoint(x: 12.0, y: 6.4))
            mark.addLine(to: CGPoint(x: 12.0, y: 19.9))
            // Subtle ink text lines on left leaf
            mark.move(to: CGPoint(x: 5.8, y: 9.4))
            mark.addLine(to: CGPoint(x: 9.1, y: 9.8))
            mark.move(to: CGPoint(x: 5.8, y: 12.8))
            mark.addLine(to: CGPoint(x: 8.8, y: 13.1))
        case .account:
            // Crisp sculpted portrait silhouette
            mark.addEllipse(in: CGRect(x: 8.3, y: 3.8, width: 7.4, height: 7.4))
            mark.move(to: CGPoint(x: 4.6, y: 19.4))
            mark.addCurve(
                to: CGPoint(x: 12.0, y: 13.8),
                control1: CGPoint(x: 4.8, y: 15.6),
                control2: CGPoint(x: 8.1, y: 13.8)
            )
            mark.addCurve(
                to: CGPoint(x: 19.4, y: 19.4),
                control1: CGPoint(x: 15.9, y: 13.8),
                control2: CGPoint(x: 19.2, y: 15.6)
            )
            mark.addQuadCurve(to: CGPoint(x: 17.8, y: 20.6), control: CGPoint(x: 19.4, y: 20.6))
            mark.addLine(to: CGPoint(x: 6.2, y: 20.6))
            mark.addQuadCurve(to: CGPoint(x: 4.6, y: 19.4), control: CGPoint(x: 4.6, y: 20.6))
            mark.closeSubpath()
        }
        return mark.applying(CGAffineTransform(scaleX: rect.width / 24, y: rect.height / 24))
    }
}

private struct ArticoBookmarkRibbonShape: Shape {
    func path(in rect: CGRect) -> Path {
        var ribbon = Path()
        ribbon.move(to: CGPoint(x: 15.1, y: 5.2))
        ribbon.addLine(to: CGPoint(x: 18.1, y: 4.9))
        ribbon.addLine(to: CGPoint(x: 18.1, y: 11.4))
        ribbon.addLine(to: CGPoint(x: 16.6, y: 10.1))
        ribbon.addLine(to: CGPoint(x: 15.1, y: 11.5))
        ribbon.closeSubpath()
        return ribbon.applying(CGAffineTransform(scaleX: rect.width / 24, y: rect.height / 24))
    }
}

private struct CourseTabGlyph: View {
    let tab: CourseTab
    let isSelected: Bool
    let theme: CourseTheme
    let reduceMotion: Bool

    var body: some View {
        let accent = isSelected ? theme.brand : theme.muted
        let ribbonColor = Color(hex: theme.isDark ? 0xEB6060 : 0xD94B4B)
        ZStack {
            ArticoTabFillShape(tab: tab)
                .fill(isSelected ? theme.brand.opacity(theme.isDark ? 0.28 : 0.16) : Color.clear)
            if tab == .courses {
                ArticoBookmarkRibbonShape()
                    .fill(isSelected ? ribbonColor : theme.muted.opacity(0.32))
            }
            ArticoTabStrokeShape(tab: tab)
                .stroke(
                    accent,
                    style: StrokeStyle(lineWidth: isSelected ? 1.85 : 1.6, lineCap: .round, lineJoin: .round)
                )
        }
        .frame(width: 23, height: 23)
        .scaleEffect(isSelected && !reduceMotion ? 1.07 : 1.0)
        .animation(reduceMotion ? nil : .spring(response: 0.28, dampingFraction: 0.62), value: isSelected)
        .accessibilityHidden(true)
    }
}

@MainActor @Observable
private final class CourseNavigation {
    private(set) var selected: CourseTab
    private(set) var labels: [CourseTab: String] = [:]
    private(set) var theme: CourseTheme = CourseTheme.persisted()
    private(set) var currentPath: String
    var chromeHidden = false
    var chromeScrim = false
    var isReady = false
    @ObservationIgnored var padSidebarEnabled = false
    @ObservationIgnored weak var webView: WKWebView?

    init(initialRoute: String = "/home") {
        self.currentPath = initialRoute
        self.selected = Self.tabForRoute(initialRoute)
    }

    private static func tabForRoute(_ route: String) -> CourseTab {
        if route.hasPrefix("/account") || route.hasPrefix("/privacy") || route.hasPrefix("/terms") { return .account }
        if route == "/home"
            || route.hasPrefix("/progress")
            || route.hasPrefix("/saved")
            || route.hasPrefix("/self-assessment")
            || route.hasPrefix("/connect")
            || route.hasPrefix("/foundation/orientation")
            || route.hasPrefix("/foundation/how-it-works") {
            return .home
        }
        return .courses
    }

    func accept(_ message: [String: Any]) {
        if !isReady { isReady = true }
        if let path = message["path"] as? String, path.hasPrefix("/") {
            currentPath = path
        }
        if let raw = message["selected"] as? String, let tab = CourseTab(rawValue: raw), selected != tab {
            selected = tab
        }
        if let rawTheme = message["theme"] as? String, let nextTheme = CourseTheme(rawValue: rawTheme), theme != nextTheme {
            theme = nextTheme
            nextTheme.persist()
            syncWebViewPalette(nextTheme)
        }
        let updated = Dictionary(uniqueKeysWithValues: CourseTab.allCases.map {
            ($0, (message[$0.rawValue] as? String) ?? $0.title)
        })
        if labels != updated { labels = updated }
    }

    func syncWebViewPalette(_ target: CourseTheme) {
        let color = target.uiPaper
        webView?.backgroundColor = color
        webView?.underPageBackgroundColor = color
        webView?.scrollView.backgroundColor = color
    }

    func navigate(to route: String) {
        guard route.hasPrefix("/") else { return }
        let safe = route.replacingOccurrences(of: "\\", with: "\\\\").replacingOccurrences(of: "'", with: "\\'")
        webView?.evaluateJavaScript("window.location.hash = '\(safe)'")
    }

    func go(_ tab: CourseTab) {
        CourseHaptics.trigger("selection")
        let isAtRoot: Bool = {
            switch tab {
            case .home: return currentPath == "/home"
            case .courses: return currentPath == "/courses" || currentPath.hasPrefix("/courses?")
            case .account: return currentPath == "/account"
            }
        }()
        if selected == tab && isAtRoot {
            webView?.evaluateJavaScript(
                "document.getElementById('aw-content')?.scrollTo({ top: 0, behavior: 'smooth' })"
            )
        } else {
            navigate(to: "/\(tab.rawValue)")
        }
    }

    func pauseMedia() {
        CourseMediaRemote.shared.clearIdleLock()
        webView?.evaluateJavaScript(
            "document.querySelectorAll('audio,video').forEach(el => { try { el.pause(); } catch {} }); window.dispatchEvent(new CustomEvent('artico:native-media-command', { detail: { command: 'pause' } }));"
        )
    }

    func dispatchMediaCommand(_ command: String) {
        let safe = command.replacingOccurrences(of: "'", with: "")
        webView?.evaluateJavaScript(
            "window.dispatchEvent(new CustomEvent('artico:native-media-command', { detail: { command: '\(safe)' } }));"
        )
    }

    func dispatchReminderEvent(_ payload: [String: Any]) {
        guard let data = try? JSONSerialization.data(withJSONObject: payload),
              let json = String(data: data, encoding: .utf8) else { return }
        webView?.evaluateJavaScript(
            "window.dispatchEvent(new CustomEvent('artico:native-reminders', { detail: \(json) }));"
        )
    }

    func dispatchAppReturn() {
        webView?.evaluateJavaScript(
            "window.dispatchEvent(new CustomEvent('artico:app-return', { detail: { kind: 'foreground' } }));"
        )
    }

    func syncPadSidebar(_ enabled: Bool) {
        padSidebarEnabled = enabled
        let js = enabled
            ? "document.documentElement.dataset.iosSidebar = '1'; window.dispatchEvent(new CustomEvent('artico:ios-layout', { detail: { padSidebar: true } }));"
            : "delete document.documentElement.dataset.iosSidebar; window.dispatchEvent(new CustomEvent('artico:ios-layout', { detail: { padSidebar: false } }));"
        webView?.evaluateJavaScript(js)
    }
}

private struct CourseTabButtonStyle: ButtonStyle {
    let reduceMotion: Bool

    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed && !reduceMotion ? 0.94 : 1.0)
            .opacity(configuration.isPressed ? 0.84 : 1.0)
            .animation(reduceMotion ? nil : .spring(response: 0.22, dampingFraction: 0.78), value: configuration.isPressed)
    }
}

private struct CourseTabBar: View {
    let navigation: CourseNavigation
    let theme: CourseTheme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Namespace private var tabPill

    var body: some View {
        HStack(spacing: 4) {
            ForEach(CourseTab.allCases, id: \.self) { tab in
                let isSelected = navigation.selected == tab
                Button {
                    navigation.go(tab)
                } label: {
                    VStack(spacing: 3) {
                        CourseTabGlyph(
                            tab: tab,
                            isSelected: isSelected,
                            theme: theme,
                            reduceMotion: reduceMotion
                        )
                        Text(navigation.labels[tab] ?? tab.title)
                            .font(.system(size: 11, weight: isSelected ? .semibold : .medium))
                            .lineLimit(1)
                            .minimumScaleFactor(0.78)
                    }
                    .frame(maxWidth: .infinity, minHeight: 50)
                    .padding(.vertical, 4)
                    .background {
                        if isSelected {
                            Capsule(style: .continuous)
                                .fill(theme.selected)
                                .matchedGeometryEffect(id: "active-tab-pill", in: tabPill)
                        }
                    }
                    .contentShape(Capsule(style: .continuous))
                }
                .buttonStyle(CourseTabButtonStyle(reduceMotion: reduceMotion))
                .foregroundStyle(isSelected ? theme.brand : theme.muted)
                .accessibilityIdentifier("artico-tab-\(tab.rawValue)")
                .accessibilityAddTraits(isSelected ? .isSelected : [])
            }
        }
        .padding(5)
        .background {
            Capsule(style: .continuous)
                .fill(.ultraThinMaterial)
                .overlay {
                    Capsule(style: .continuous)
                        .fill(theme.paper.opacity(theme.isDark ? 0.66 : 0.78))
                }
                .overlay {
                    Capsule(style: .continuous)
                        .strokeBorder(theme.line.opacity(theme.isDark ? 0.72 : 0.88), lineWidth: 0.75)
                }
                .shadow(
                    color: Color.black.opacity(theme.isDark ? 0.40 : 0.09),
                    radius: 16,
                    x: 0,
                    y: 6
                )
        }
        .animation(reduceMotion ? nil : .spring(response: 0.32, dampingFraction: 0.80), value: navigation.selected)
        .padding(.horizontal, 22)
        .padding(.bottom, 6)
        .frame(maxWidth: 420)
        .accessibilityElement(children: .contain)
        .accessibilityLabel("artico")
    }
}

private struct CourseLaunch {
    static let lastRouteKey = "artico.ios.lastRoute.v1"

    let host: String
    let route: String
    let language: String?
    let isTest: Bool
    let showOnboarding: Bool
    let seedReview: Bool

    static func persistedRoute() -> String {
        guard let saved = UserDefaults.standard.string(forKey: lastRouteKey),
              saved.hasPrefix("/"),
              saved.count <= 160 else {
            return "/home"
        }
        return saved
    }

    static func saveRoute(_ route: String) {
        guard route.hasPrefix("/"), route.count <= 160 else { return }
        // Avoid persisting transient completion-celebration query flags.
        let clean = route.hasPrefix("/courses?completed=") ? "/courses" : route
        UserDefaults.standard.set(clean, forKey: lastRouteKey)
    }

    init() {
        #if DEBUG
        let arguments = ProcessInfo.processInfo.arguments
        func value(_ key: String) -> String? {
            guard let index = arguments.firstIndex(of: key), arguments.indices.contains(index + 1) else { return nil }
            return arguments[index + 1]
        }
        if let testID = value("--course-test-id"), let uuid = UUID(uuidString: testID) {
            host = "test-\(uuid.uuidString.lowercased()).artico.local"
            route = value("--course-start").flatMap { $0.hasPrefix("/") ? $0 : nil } ?? "/home"
            language = value("--course-language")
            isTest = true
            showOnboarding = arguments.contains("--course-show-onboarding")
            seedReview = arguments.contains("--course-seed-review")
            return
        }
        #endif
        host = "app.artico.local"
        route = Self.persistedRoute()
        language = nil
        isTest = false
        showOnboarding = true
        seedReview = false
    }
}

private struct CourseWebView: UIViewRepresentable {
    let root: URL
    let launch: CourseLaunch
    let navigation: CourseNavigation
    let initialPadSidebar: Bool
    let onPresent: (CoursePresentation) -> Void

    func makeCoordinator() -> Coordinator {
        Coordinator(
            root: root,
            launch: launch,
            navigation: navigation,
            initialPadSidebar: initialPadSidebar,
            present: onPresent
        )
    }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(CourseAssetHandler(root: root, host: launch.host), forURLScheme: CourseAssetHandler.scheme)
        config.userContentController.add(context.coordinator, name: "articoNavigation")
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        let initialScript = context.coordinator.initialPreferences()
        if !initialScript.isEmpty {
            config.userContentController.addUserScript(WKUserScript(
                source: initialScript, injectionTime: .atDocumentStart, forMainFrameOnly: true
            ))
        }
        let view = WKWebView(frame: .zero, configuration: config)
        view.navigationDelegate = context.coordinator
        view.uiDelegate = context.coordinator
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.scrollView.bounces = false
        view.allowsBackForwardNavigationGestures = true
        let initialBg = navigation.theme.uiPaper
        view.backgroundColor = initialBg
        view.underPageBackgroundColor = initialBg
        view.scrollView.backgroundColor = initialBg
        navigation.webView = view
        context.coordinator.load(view, route: launch.route)
        return view
    }

    func updateUIView(_ view: WKWebView, context: Context) {
        context.coordinator.present = onPresent
    }

    static func dismantleUIView(_ view: WKWebView, coordinator: Coordinator) {
        view.configuration.userContentController.removeScriptMessageHandler(forName: "articoNavigation")
        view.navigationDelegate = nil
        view.uiDelegate = nil
    }

    @MainActor
    final class Coordinator: NSObject, WKScriptMessageHandler, WKNavigationDelegate, WKUIDelegate {
        let root: URL
        let launch: CourseLaunch
        weak var navigation: CourseNavigation?
        let initialPadSidebar: Bool
        var present: (CoursePresentation) -> Void
        private var lastRoute: String

        init(
            root: URL,
            launch: CourseLaunch,
            navigation: CourseNavigation,
            initialPadSidebar: Bool,
            present: @escaping (CoursePresentation) -> Void
        ) {
            self.root = root
            self.launch = launch
            self.navigation = navigation
            self.initialPadSidebar = initialPadSidebar
            self.present = present
            self.lastRoute = launch.route
        }

        private func isLocal(_ url: URL?) -> Bool {
            url?.scheme == CourseAssetHandler.scheme && url?.host == launch.host
        }

        private func isLocalDocument(_ url: URL?) -> Bool {
            guard let url, isLocal(url) else { return false }
            let ext = url.pathExtension.lowercased()
            return ext == "pdf" || ext == "zip"
        }

        func load(_ view: WKWebView, route: String) {
            var components = URLComponents()
            components.scheme = CourseAssetHandler.scheme
            components.host = launch.host
            components.path = "/index.html"
            components.fragment = route
            if let url = components.url { view.load(URLRequest(url: url)) }
        }

        func initialPreferences() -> String {
            var scripts: [String] = []
            if initialPadSidebar {
                scripts.append("document.documentElement.dataset.iosSidebar = '1';")
            }
            if let language = launch.language, ["en", "ja", "zh", "ko", "ne"].contains(language) {
                scripts.append("try { localStorage.setItem('artico.explanation-language.v1', '\(language)'); } catch {}")
            }
            if launch.isTest && !launch.showOnboarding {
                scripts.append("try { const k='artico.preferences.v1'; const p=JSON.parse(localStorage.getItem(k)||'{}')||{}; if (!p.onboardingDone) { p.onboardingDone=true; localStorage.setItem(k, JSON.stringify(p)); } } catch {}")
            }
            if launch.isTest && launch.seedReview {
                scripts.append("""
                try {
                  const sk='artico-web-en:v5';
                  if (!localStorage.getItem(sk)) {
                    const seed = {
                      supportLang: 'en',
                      visitedLessons: [1],
                      practicedLessons: [1],
                      completedLessons: [1],
                      lastLesson: 1,
                      savedPhraseIds: ['l1-st-1'],
                      phraseRatings: {},
                      practiceSelectedByLesson: {},
                      memoryCards: {
                        'l1-st-1': { id:'l1-st-1', lesson:1, stability:2, difficulty:5, reps:1, lapses:0, last:'2020-01-01', due:'2020-01-02', enrolledAt:'2020-01-01', lastRating:3 },
                        'l1-st-2': { id:'l1-st-2', lesson:1, stability:2, difficulty:5, reps:1, lapses:0, last:'2020-01-01', due:'2020-01-02', enrolledAt:'2020-01-01', lastRating:3 },
                        'l1-st-6': { id:'l1-st-6', lesson:1, stability:2, difficulty:5, reps:1, lapses:0, last:'2020-01-01', due:'2020-01-02', enrolledAt:'2020-01-01', lastRating:3 }
                      }
                    };
                    localStorage.setItem(sk, JSON.stringify(seed));
                  }
                } catch {}
                """)
            }
            if !launch.isTest && launch.host == "app.artico.local" {
                let migration = CourseProgressMigration.script()
                if !migration.isEmpty { scripts.append(migration) }
            }
            return scripts.joined(separator: "\n")
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            if let nav = self.navigation {
                nav.syncPadSidebar(nav.padSidebarEnabled)
            }
        }

        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            guard message.frameInfo.isMainFrame, isLocal(message.frameInfo.request.url),
                  let body = message.body as? [String: Any] else { return }
            if let kind = body["kind"] as? String {
                if kind == "youtube" {
                    if let video = CourseYouTubeVideo(message: body) { present(.video(video)) }
                    return
                }
                if kind == "haptic" {
                    if let style = body["style"] as? String { CourseHaptics.trigger(style) }
                    return
                }
                if kind == "chrome" {
                    navigation?.chromeHidden = (body["hidden"] as? Bool) ?? false
                    navigation?.chromeScrim = (body["scrim"] as? Bool) ?? false
                    return
                }
                if kind == "nowPlaying" {
                    let title = (body["title"] as? String) ?? ""
                    let subtitle = body["subtitle"] as? String
                    let playing = (body["playing"] as? Bool) ?? false
                    CourseMediaRemote.shared.update(title: title, subtitle: subtitle, playing: playing)
                    return
                }
                if kind == "reminders" {
                    let action = (body["action"] as? String) ?? "status"
                    if action == "openSettings" {
                        CourseReminderManager.openSystemSettings()
                        return
                    }
                    let nav = navigation
                    Task {
                        let result: [String: Any]
                        switch action {
                        case "schedule":
                            let lang = (body["lang"] as? String) ?? "en"
                            if let rawSlots = body["slots"] as? [[String: Any]], !rawSlots.isEmpty {
                                let slots = rawSlots.compactMap { item -> CourseReminderManager.ReminderSlot? in
                                    guard let day = item["day"] as? String else { return nil }
                                    return CourseReminderManager.ReminderSlot(
                                        day: day,
                                        hour: (item["hour"] as? Int) ?? 19,
                                        minute: (item["minute"] as? Int) ?? 0,
                                        minutes: (item["minutes"] as? Int) ?? 15
                                    )
                                }
                                result = await CourseReminderManager.schedule(slots: slots, lang: lang)
                            } else {
                                let days = (body["days"] as? [String]) ?? []
                                let hour = (body["hour"] as? Int) ?? 20
                                let minute = (body["minute"] as? Int) ?? 0
                                let minutes = (body["minutes"] as? Int) ?? 15
                                result = await CourseReminderManager.schedule(
                                    days: days, hour: hour, minute: minute, minutes: minutes, lang: lang
                                )
                            }
                        case "clear":
                            result = await CourseReminderManager.clear()
                        default:
                            result = await CourseReminderManager.status()
                        }
                        await MainActor.run {
                            nav?.dispatchReminderEvent(result)
                        }
                    }
                    return
                }
            }
            if let route = body["path"] as? String, route.hasPrefix("/") {
                lastRoute = route
                if !launch.isTest { CourseLaunch.saveRoute(route) }
            }
            navigation?.accept(body)
        }

        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
            navigation?.isReady = false
            load(webView, route: lastRoute)
        }

        func webView(
            _ webView: WKWebView,
            requestMediaCapturePermissionFor origin: WKSecurityOrigin,
            initiatedByFrame frame: WKFrameInfo,
            type: WKMediaCaptureType,
            decisionHandler: @escaping @MainActor (WKPermissionDecision) -> Void
        ) {
            if origin.protocol == CourseAssetHandler.scheme && origin.host == launch.host && type == .microphone {
                CourseAudioBridge.configureRecordingSession()
                decisionHandler(.grant)
            } else {
                decisionHandler(.deny)
            }
        }

        func webView(
            _ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
            decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
        ) {
            if let url = action.request.url, isLocalDocument(url),
               let file = CourseAssetHandler.resolveFileURL(url, in: root, host: launch.host) {
                present(.document(file))
                decisionHandler(.cancel)
                return
            }
            if isLocal(action.request.url) || action.targetFrame?.isMainFrame == false {
                decisionHandler(.allow)
            } else {
                if action.navigationType == .linkActivated { openHTTPS(action.request.url) }
                decisionHandler(.cancel)
            }
        }

        func webView(
            _ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
            for action: WKNavigationAction, windowFeatures: WKWindowFeatures
        ) -> WKWebView? {
            if let url = action.request.url, isLocalDocument(url),
               let file = CourseAssetHandler.resolveFileURL(url, in: root, host: launch.host) {
                present(.document(file))
                return nil
            }
            if let url = action.request.url, isLocal(url) { webView.load(action.request) }
            else { openHTTPS(action.request.url) }
            return nil
        }

        private func openHTTPS(_ url: URL?) {
            if let url, url.scheme == "https" || url.scheme == "http" { present(.web(url)) }
        }
    }
}
#endif
