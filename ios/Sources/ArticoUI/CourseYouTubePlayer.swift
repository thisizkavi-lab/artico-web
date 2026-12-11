#if os(iOS)
import SwiftUI
import WebKit

struct CourseYouTubeVideo {
    let title: String
    let watchLabel: String
    let closeLabel: String
    let loadingLabel: String
    let errorMessage: String
    let referrer: URL
    let embedURL: URL
    let watchURL: URL

    init?(message: [String: Any]) {
        guard let id = message["videoId"] as? String,
              id.range(of: #"\A[A-Za-z0-9_-]{11}\z"#, options: .regularExpression) != nil,
              let bundleID = Bundle.main.bundleIdentifier,
              let referrer = URL(string: "https://\(bundleID.lowercased())/") else { return nil }
        let start = min(max(message["startAt"] as? Int ?? 0, 0), 86_400)
        let end = min(message["endAt"] as? Int ?? 0, 86_400)
        let requestedLanguage = message["language"] as? String ?? "en"
        let language = ["en", "ja", "zh", "ko", "ne"].contains(requestedLanguage) ? requestedLanguage : "en"

        var embed = URLComponents()
        embed.scheme = "https"
        embed.host = "www.youtube.com"
        embed.path = "/embed/\(id)"
        var parameters = [
            URLQueryItem(name: "playsinline", value: "1"),
            URLQueryItem(name: "autoplay", value: "1"),
            URLQueryItem(name: "rel", value: "0"),
            URLQueryItem(name: "hl", value: language)
        ]
        if start > 0 { parameters.append(URLQueryItem(name: "start", value: String(start))) }
        if end > start { parameters.append(URLQueryItem(name: "end", value: String(end))) }
        embed.queryItems = parameters

        var watch = embed
        watch.path = "/watch"
        watch.queryItems = [URLQueryItem(name: "v", value: id)]
        if start > 0 { watch.queryItems?.append(URLQueryItem(name: "t", value: String(start))) }
        guard let embedURL = embed.url, let watchURL = watch.url else { return nil }

        func label(_ key: String, default fallback: String) -> String {
            String((message[key] as? String ?? fallback).prefix(250))
        }
        self.title = label("title", default: "YouTube")
        self.watchLabel = label("watchLabel", default: "Watch on YouTube")
        self.closeLabel = label("closeLabel", default: "Close video")
        self.loadingLabel = label("loadingLabel", default: "Loading video")
        self.errorMessage = label("errorMessage", default: "The video couldn’t load.")
        self.referrer = referrer
        self.embedURL = embedURL
        self.watchURL = watchURL
    }
}

struct CourseYouTubePlayer: View {
    let video: CourseYouTubeVideo
    @Environment(\.dismiss) private var dismiss
    @State private var state = PlayerState.loading

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 12) {
                HStack(alignment: .top, spacing: 12) {
                    Text(video.title)
                        .font(.headline)
                        .fixedSize(horizontal: false, vertical: true)
                        .accessibilityAddTraits(.isHeader)
                    Spacer(minLength: 0)
                    Button { dismiss() } label: {
                        Image(systemName: "xmark")
                            .font(.footnote.weight(.semibold))
                            .frame(width: 44, height: 44)
                    }
                    .buttonStyle(.bordered)
                    .buttonBorderShape(.circle)
                    .accessibilityLabel(video.closeLabel)
                }
                Color.black
                    .aspectRatio(16.0 / 9.0, contentMode: .fit)
                    .frame(minHeight: 200)
                    .overlay {
                        YouTubeWebView(video: video) { state = $0 }
                        switch state {
                        case .loading:
                            ProgressView().tint(.white)
                                .accessibilityLabel(video.loadingLabel)
                                .allowsHitTesting(false)
                        case .failed:
                            Text(video.errorMessage)
                                .foregroundStyle(.white)
                                .padding()
                                .frame(maxWidth: .infinity, maxHeight: .infinity)
                                .background(.black)
                        case .ready:
                            EmptyView()
                        }
                    }
                    .clipShape(.rect(cornerRadius: 12))
                Link(destination: video.watchURL) {
                    Label(video.watchLabel, systemImage: "arrow.up.right")
                        .frame(minHeight: 44)
                }
            }
            .padding(16)
        }
        .padding(.top, 14)
    }
}

private enum PlayerState {
    case loading, ready, failed
}

private struct YouTubeWebView: UIViewRepresentable {
    let video: CourseYouTubeVideo
    let onState: (PlayerState) -> Void

    func makeCoordinator() -> Coordinator { Coordinator(embedURL: video.embedURL, onState: onState) }

    func makeUIView(context: Context) -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.allowsInlineMediaPlayback = true
        configuration.mediaTypesRequiringUserActionForPlayback = []
        configuration.websiteDataStore = .nonPersistent()

        let view = WKWebView(frame: .zero, configuration: configuration)
        view.accessibilityIdentifier = "artico-youtube-player"
        view.navigationDelegate = context.coordinator
        view.uiDelegate = context.coordinator
        view.underPageBackgroundColor = .black
        view.scrollView.isScrollEnabled = false
        var request = URLRequest(url: video.embedURL, timeoutInterval: 20)
        // YouTube identifies an embedded mobile client by its bundle ID in the HTTP Referer.
        request.setValue(video.referrer.absoluteString, forHTTPHeaderField: "Referer")
        view.load(request)
        return view
    }

    func updateUIView(_ view: WKWebView, context: Context) {}

    static func dismantleUIView(_ view: WKWebView, coordinator: Coordinator) {
        view.navigationDelegate = nil
        view.uiDelegate = nil
        view.pauseAllMediaPlayback()
        view.stopLoading()
    }

    @MainActor
    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate {
        let embedURL: URL
        let onState: (PlayerState) -> Void

        init(embedURL: URL, onState: @escaping (PlayerState) -> Void) {
            self.embedURL = embedURL
            self.onState = onState
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) { onState(.ready) }
        func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) { onState(.failed) }
        func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) { onState(.failed) }

        func webView(
            _ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
            decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
        ) {
            if let url = action.request.url, url.scheme == "https",
               url.host == embedURL.host, url.path == embedURL.path {
                decisionHandler(.allow)
            } else if action.targetFrame?.isMainFrame == false {
                decisionHandler(.allow)
            } else {
                if action.navigationType == .linkActivated { openLink(action.request.url) }
                decisionHandler(.cancel)
            }
        }

        func webView(
            _ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
            for action: WKNavigationAction, windowFeatures: WKWindowFeatures
        ) -> WKWebView? {
            if action.navigationType == .linkActivated { openLink(action.request.url) }
            return nil
        }

        private func openLink(_ url: URL?) {
            if let url, url.scheme == "https" { UIApplication.shared.open(url) }
        }
    }
}
#endif
