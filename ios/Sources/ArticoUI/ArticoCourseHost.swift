#if os(iOS)
import SwiftUI
import SafariServices
import WebKit
import ArticoCore

public struct ArticoCourseHost: View {
    @State private var navigation = CourseNavigation()
    @State private var presentation: CoursePresentation?
    @State private var keyboardVisible = false
    private let launch = CourseLaunch()

    public init() {}

    public var body: some View {
        Group {
            if let root = CourseResources.webRoot() {
                VStack(spacing: 0) {
                    ZStack {
                        CourseWebView(root: root, launch: launch, navigation: navigation) { page in
                            presentation = page
                        }
                        if !navigation.isReady {
                            CoursePalette.paper
                            ProgressView().accessibilityLabel("Opening artico")
                        }
                    }
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                    if !keyboardVisible {
                        CourseTabBar(navigation: navigation)
                    }
                }
                .onReceive(NotificationCenter.default.publisher(for: UIResponder.keyboardWillShowNotification)) { _ in
                    keyboardVisible = true
                }
                .onReceive(NotificationCenter.default.publisher(for: UIResponder.keyboardWillHideNotification)) { _ in
                    keyboardVisible = false
                }
            } else {
                ContentUnavailableView("artico course bundle is missing", systemImage: "book.closed")
            }
        }
        .background(CoursePalette.paper.ignoresSafeArea())
        .preferredColorScheme(.light)
        .sheet(item: $presentation) { page in
            switch page {
            case .web(let url):
                ExternalCoursePage(url: url).ignoresSafeArea()
            case .video(let video):
                CourseYouTubePlayer(video: video)
                    .presentationDetents([.medium, .large])
                    .presentationDragIndicator(.visible)
            }
        }
    }
}

private enum CoursePresentation: Identifiable {
    case web(URL)
    case video(CourseYouTubeVideo)

    var id: URL {
        switch self {
        case .web(let url): return url
        case .video(let video): return video.embedURL
        }
    }
}

private struct ExternalCoursePage: UIViewControllerRepresentable {
    let url: URL
    func makeUIViewController(context: Context) -> SFSafariViewController { SFSafariViewController(url: url) }
    func updateUIViewController(_ view: SFSafariViewController, context: Context) {}
}

private enum CoursePalette {
    static let paper = Color(red: 251.0 / 255, green: 250.0 / 255, blue: 247.0 / 255)
    static let ink = Color(red: 38.0 / 255, green: 59.0 / 255, blue: 59.0 / 255)
    static let line = Color(red: 226.0 / 255, green: 230.0 / 255, blue: 229.0 / 255)
    static let selected = Color(red: 234.0 / 255, green: 240.0 / 255, blue: 252.0 / 255)
}

private enum CourseTab: String, CaseIterable {
    case home, courses, progress

    var title: String {
        switch self {
        case .home: return "Home"
        case .courses: return "Learn"
        case .progress: return "Progress"
        }
    }

}

private struct CourseTabIcon: Shape {
    let tab: CourseTab

    func path(in rect: CGRect) -> Path {
        var mark = Path()
        switch tab {
        case .home:
            mark.move(to: CGPoint(x: 3, y: 10))
            mark.addLines([
                CGPoint(x: 3, y: 10), CGPoint(x: 12, y: 3), CGPoint(x: 21, y: 10), CGPoint(x: 21, y: 20)
            ])
            mark.addQuadCurve(to: CGPoint(x: 20, y: 21), control: CGPoint(x: 21, y: 21))
            mark.addLines([
                CGPoint(x: 20, y: 21), CGPoint(x: 15, y: 21), CGPoint(x: 15, y: 14),
                CGPoint(x: 9, y: 14), CGPoint(x: 9, y: 21), CGPoint(x: 4, y: 21)
            ])
            mark.addQuadCurve(to: CGPoint(x: 3, y: 20), control: CGPoint(x: 3, y: 21))
            mark.closeSubpath()
        case .courses:
            mark.move(to: CGPoint(x: 12, y: 5))
            mark.addCurve(to: CGPoint(x: 2, y: 4), control1: CGPoint(x: 9, y: 3), control2: CGPoint(x: 5, y: 3))
            mark.addLine(to: CGPoint(x: 2, y: 19))
            mark.addCurve(to: CGPoint(x: 12, y: 20), control1: CGPoint(x: 5, y: 18), control2: CGPoint(x: 9, y: 18))
            mark.addCurve(to: CGPoint(x: 22, y: 19), control1: CGPoint(x: 15, y: 18), control2: CGPoint(x: 19, y: 18))
            mark.addLine(to: CGPoint(x: 22, y: 4))
            mark.addCurve(to: CGPoint(x: 12, y: 5), control1: CGPoint(x: 19, y: 3), control2: CGPoint(x: 15, y: 3))
            mark.addLine(to: CGPoint(x: 12, y: 20))
        case .progress:
            for (x, y) in [(3.5, 13.5), (10.25, 9.0), (17.0, 4.0)] {
                mark.addRoundedRect(in: CGRect(x: x, y: y, width: 3.5, height: 20 - y),
                                    cornerSize: CGSize(width: 1.1, height: 1.1))
            }
        }
        return mark.applying(CGAffineTransform(scaleX: rect.width / 24, y: rect.height / 24))
    }
}

@MainActor @Observable
private final class CourseNavigation {
    private(set) var selected: CourseTab = .home
    private(set) var labels: [CourseTab: String] = [:]
    var isReady = false
    @ObservationIgnored weak var webView: WKWebView?

    func accept(_ message: [String: Any]) {
        if !isReady { isReady = true }
        if let raw = message["selected"] as? String, let tab = CourseTab(rawValue: raw), selected != tab {
            selected = tab
        }
        let updated = Dictionary(uniqueKeysWithValues: CourseTab.allCases.map {
            ($0, (message[$0.rawValue] as? String) ?? $0.title)
        })
        if labels != updated { labels = updated }
    }

    func go(_ tab: CourseTab) {
        webView?.evaluateJavaScript("window.location.hash = '/\(tab.rawValue)'")
    }
}

private struct CourseTabBar: View {
    let navigation: CourseNavigation

    var body: some View {
        VStack(spacing: 0) {
            Rectangle().fill(CoursePalette.line).frame(height: 1)
            HStack(spacing: 8) {
                ForEach(CourseTab.allCases, id: \.self) { tab in
                    Button {
                        navigation.go(tab)
                    } label: {
                        VStack(spacing: 4) {
                            CourseTabIcon(tab: tab)
                                .stroke(CoursePalette.ink, style: StrokeStyle(lineWidth: 1.7, lineCap: .round, lineJoin: .round))
                                .frame(width: 24, height: 24)
                                .accessibilityHidden(true)
                            Text(navigation.labels[tab] ?? tab.title)
                                .font(.system(size: 12))
                                .lineLimit(1)
                                .minimumScaleFactor(0.7)
                        }
                        .frame(minWidth: 76, minHeight: 59)
                        .padding(.horizontal, 5)
                        .background(navigation.selected == tab ? CoursePalette.selected : Color.clear,
                                    in: RoundedRectangle(cornerRadius: 12))
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .foregroundStyle(CoursePalette.ink)
                    .accessibilityIdentifier("artico-tab-\(tab.rawValue)")
                    .accessibilityAddTraits(navigation.selected == tab ? .isSelected : [])
                    .frame(maxWidth: .infinity)
                }
            }
            .padding(.vertical, 8)
            .padding(.horizontal, 12)
        }
        .background(CoursePalette.paper)
        .accessibilityElement(children: .contain)
        .accessibilityLabel("artico")
    }
}

private struct CourseLaunch {
    let host: String
    let route: String
    let language: String?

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
            return
        }
        #endif
        host = "app.artico.local"
        route = "/home"
        language = nil
    }
}

private struct CourseWebView: UIViewRepresentable {
    let root: URL
    let launch: CourseLaunch
    let navigation: CourseNavigation
    let onPresent: (CoursePresentation) -> Void

    func makeCoordinator() -> Coordinator { Coordinator(launch: launch, navigation: navigation, present: onPresent) }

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
        view.backgroundColor = UIColor(CoursePalette.paper)
        view.underPageBackgroundColor = UIColor(CoursePalette.paper)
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
        let launch: CourseLaunch
        weak var navigation: CourseNavigation?
        var present: (CoursePresentation) -> Void
        private var lastRoute: String

        init(launch: CourseLaunch, navigation: CourseNavigation, present: @escaping (CoursePresentation) -> Void) {
            self.launch = launch
            self.navigation = navigation
            self.present = present
            self.lastRoute = launch.route
        }

        private func isLocal(_ url: URL?) -> Bool {
            url?.scheme == CourseAssetHandler.scheme && url?.host == launch.host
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
            if let language = launch.language, ["en", "ja", "zh", "ko", "ne"].contains(language) {
                return "try { localStorage.setItem('artico.explanation-language.v1', '\(language)'); } catch {}"
            }
            guard launch.host == "app.artico.local" else { return "" }
            return CourseProgressMigration.script()
        }

        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            guard message.frameInfo.isMainFrame, isLocal(message.frameInfo.request.url),
                  let body = message.body as? [String: Any] else { return }
            if body["kind"] as? String == "youtube" {
                if let video = CourseYouTubeVideo(message: body) { present(.video(video)) }
                return
            }
            if let route = body["path"] as? String, route.hasPrefix("/") { lastRoute = route }
            navigation?.accept(body)
        }

        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
            navigation?.isReady = false
            load(webView, route: lastRoute)
        }

        func webView(
            _ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
            decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
        ) {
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
