import SwiftUI
import ArticoCore

public struct ArticoRoot: View {
    @State private var learning: LearningStore
    @State private var audio = AudioController()
    @State private var content: AppContent?
    @State private var loadError = false
    @State private var loadAttempt = 0

    public init() {
        #if DEBUG
        let arguments = ProcessInfo.processInfo.arguments
        if arguments.contains("--ui-testing") {
            let url = LearningStore.defaultURL.deletingLastPathComponent().appendingPathComponent("ui-test-progress.json")
            if arguments.contains("--reset-ui-testing") { try? FileManager.default.removeItem(at: url) }
            _learning = State(initialValue: LearningStore(fileURL: url))
        } else {
            _learning = State(initialValue: LearningStore())
        }
        #else
        _learning = State(initialValue: LearningStore())
        #endif
    }

    public var body: some View {
        Group {
            if let content {
                TabView {
                    ArticoTab(page: .home, content: content)
                        .tabItem { Label(learning.text("Home", "ホーム"), systemImage: "house") }
                    ArticoTab(page: .learn, content: content)
                        .tabItem { Label(learning.text("Learn", "学ぶ"), systemImage: "book") }
                    ArticoTab(page: .progress, content: content)
                        .tabItem { Label(learning.text("Progress", "学習の記録"), systemImage: "chart.bar") }
                }
            } else if loadError {
                ContentUnavailableView {
                    Label(learning.text("The course could not be opened", "コースを開けませんでした"), systemImage: "book.closed")
                } actions: {
                    Button(learning.text("Try again", "もう一度試す")) { loadAttempt += 1 }
                }
            } else {
                ProgressView(learning.text("Opening Artico…", "Articoを開いています…"))
            }
        }
        .environment(learning)
        .environment(audio)
        .tint(ArticoTheme.blue)
        .readingCanvas()
        .environment(\.locale, Locale(identifier: learning.language.rawValue))
        .modifier(DebugAppearance())
        .task(id: loadAttempt) {
            #if DEBUG
            if ProcessInfo.processInfo.arguments.contains("--english") { learning.setLanguage(.english) }
            #endif
            do {
                loadError = false
                let loaded = try await Task.detached(priority: .userInitiated) {
                    try AppContent(manifest: CourseResources.manifest(), catalog: CourseResources.socialCatalog())
                }.value
                guard !Task.isCancelled else { return }
                content = loaded
            } catch {
                if !Task.isCancelled { loadError = true }
            }
        }
    }
}

private struct DebugAppearance: ViewModifier {
    @Environment(\.dynamicTypeSize) private var systemSize

    func body(content: Content) -> some View {
        #if DEBUG
        content.dynamicTypeSize(ProcessInfo.processInfo.arguments.contains("--large-type") ? .accessibility2 : systemSize)
            .preferredColorScheme(ProcessInfo.processInfo.arguments.contains("--dark") ? .dark : nil)
        #else
        content
        #endif
    }
}

struct AppContent: Sendable {
    let manifest: CourseManifest
    let catalog: SocialCatalog
}

enum AppPage { case home, learn, progress }
enum CourseRoute: Hashable { case orientation, social, unit(String), vocabulary, topic(Int), application }
struct LessonRoute: Hashable { let id: String; var mode: LessonMode = .study; var section: String? }
enum SettingsDestination: String, Identifiable { case profile; var id: String { rawValue } }

struct ArticoTab: View {
    @Environment(LearningStore.self) private var learning
    let page: AppPage
    let content: AppContent
    @State private var path = NavigationPath()
    @State private var settings: SettingsDestination?

    private var title: String {
        switch page {
        case .home: return "Artico"
        case .learn: return learning.text("Learn", "学ぶ")
        case .progress: return learning.text("Progress", "学習の記録")
        }
    }

    var body: some View {
        NavigationStack(path: $path) {
            Group {
                switch page {
                case .home: HomeScreen(content: content)
                case .learn: CourseScreen(content: content)
                case .progress: ProgressScreen(manifest: content.manifest)
                }
            }
            .navigationTitle(title)
            .inlineTitle()
            .toolbar {
                if page == .home {
                    ToolbarItem(placement: .principal) { ArticoWordmark() }
                }
                ToolbarItem(placement: .primaryAction) {
                    Button { settings = .profile } label: {
                        Image(systemName: "person.crop.circle")
                            .font(.title3)
                            .frame(minWidth: 34, minHeight: 44)
                    }
                    .accessibilityLabel(learning.text("Profile and language", "プロフィールと言語"))
                    .accessibilityIdentifier("profile-button")
                }
            }
            .navigationDestination(for: CourseRoute.self) { destination in
                switch destination {
                case .orientation: OrientationDirectory(manifest: content.manifest)
                case .social: SocialDirectory(catalog: content.catalog)
                case let .unit(roman):
                    if let unit = content.catalog.units.first(where: { $0.roman == roman }) {
                        SocialUnitScreen(unit: unit)
                    }
                case .vocabulary: VocabularyDirectory()
                case let .topic(topic): VocabularyScreen(topic: topic)
                case .application: LockedApplicationScreen()
                }
            }
            .navigationDestination(for: LessonRoute.self) { route in
                if let number = Int(route.id) {
                    SocialLessonScreen(number: number, route: route, manifest: content.manifest, next: replaceLesson)
                        .id(route.id)
                } else {
                    LessonScreen(route: route, manifest: content.manifest, moveToLesson: replaceLesson)
                        .id(route.id)
                }
            }
        }
        .sheet(item: $settings) { _ in SettingsScreen(content: content) }
    }

    private func replaceLesson(_ id: String) {
        if !path.isEmpty { path.removeLast() }
        path.append(LessonRoute(id: id))
    }
}

struct SettingsScreen: View {
    @Environment(LearningStore.self) private var learning
    @Environment(\.dismiss) private var dismiss
    let content: AppContent

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    Label(learning.text("Learning as a guest", "ゲストとして学習中"), systemImage: "person.crop.circle")
                    Text(learning.text(
                        "Your progress stays on this device.",
                        "学習の記録はこの端末に保存されます。"
                    )).font(.subheadline).foregroundStyle(ArticoTheme.muted)
                }
                Section(learning.text("Explanation language", "解説の言語")) {
                    ForEach(ExplanationLanguage.allCases, id: \.self) { language in
                        Button { learning.setLanguage(language) } label: {
                            HStack {
                                Text(language.title).foregroundStyle(ArticoTheme.ink)
                                Spacer()
                                if learning.language == language {
                                    Image(systemName: "checkmark").foregroundStyle(ArticoTheme.blue)
                                }
                            }.frame(minHeight: 32)
                        }
                        .buttonStyle(.plain)
                        .accessibilityIdentifier("language-\(language.rawValue)")
                        .accessibilityAddTraits(learning.language == language ? .isSelected : [])
                    }
                }
                Section(learning.text("Available offline", "オフラインで使える内容")) {
                    Label(learning.text("Orientation and \(content.catalog.totalLessons) Social Fluency lessons", "オリエンテーションと日常英会話 全\(content.catalog.totalLessons)章"), systemImage: "book.closed")
                    Label(learning.text("Conversation and vocabulary recordings", "会話と語彙の音声"), systemImage: "waveform")
                    Label(learning.text("Tongue twisters", "早口言葉"), systemImage: "mouth")
                }
                if let error = learning.saveError {
                    Section { Text(error).foregroundStyle(.red) }
                }
                if learning.recoveryNotice {
                    Section { Text(learning.text(
                        "A backup was kept when possible after an unreadable progress file was found.",
                        "学習データを読み込めなかったため、可能な場合は復旧用のコピーを保存しました。"
                    )) }
                }
            }
            .navigationTitle(learning.text("Your Artico", "あなたのArtico"))
            .inlineTitle()
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button(learning.text("Done", "完了")) { dismiss() }
                }
            }
        }
    }
}
