import SwiftUI
import ArticoCore

struct HomeScreen: View {
    @Environment(LearningStore.self) private var learning
    @Environment(\.dynamicTypeSize) private var typeSize
    let content: AppContent

    private var recent: LessonSummary? {
        content.manifest.lessons.first { $0.id == learning.state.lastLesson }
    }

    var body: some View {
        ArticoPage(spacing: 25) {
            welcome
            VStack(alignment: .leading, spacing: 12) {
                Text(learning.text("Your courses", "コース"))
                    .font(.title3.weight(.semibold))
                    .accessibilityAddTraits(.isHeader)
                CourseShelf(content: content)
            }
        }
    }

    private var welcome: some View {
        VStack(alignment: .leading, spacing: 18) {
            if typeSize.isAccessibilitySize {
                welcomeText
            } else {
                HStack(alignment: .center, spacing: 12) {
                    welcomeText.frame(maxWidth: .infinity, alignment: .leading)
                    CourseArtwork(name: "conversation.png").frame(width: 104)
                }
            }
            if let recent {
                NavigationLink(value: LessonRoute(id: recent.id, mode: learning.state.lastMode)) {
                    Label(learning.text("Continue learning", "学習を再開"), systemImage: "arrow.right")
                }.buttonStyle(PrimaryButton()).accessibilityIdentifier("resume-lesson")
            } else {
                NavigationLink(value: LessonRoute(id: "orientation")) {
                    Label(learning.text("Start Orientation", "オリエンテーションを始める"), systemImage: "arrow.right")
                }.buttonStyle(PrimaryButton()).accessibilityIdentifier("start-orientation")
            }
        }
        .padding(22)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(ArticoTheme.blueWash, in: RoundedRectangle(cornerRadius: 26))
    }

    private var welcomeText: some View {
        VStack(alignment: .leading, spacing: 9) {
            if let recent {
                Kicker(text: stageTitle(recent.stage, learning.language))
                Text(learning.text(recent.title, recent.titleJa))
                    .font(.system(.title2, design: .serif).weight(.semibold))
                    .accessibilityAddTraits(.isHeader)
            } else {
                Text(learning.text("English for real life.", "毎日のための英語。"))
                    .font(.system(.largeTitle, design: .serif).weight(.semibold))
                    .accessibilityAddTraits(.isHeader)
                Text(learning.text("Listen, speak, and find your words.", "聞いて、話して、自分の言葉に。"))
                    .font(.subheadline)
                    .foregroundStyle(ArticoTheme.muted)
            }
        }
        .fixedSize(horizontal: false, vertical: true)
    }
}

func stageTitle(_ stage: String, _ language: ExplanationLanguage) -> String {
    switch stage {
    case "orientation", "foundation": return language.text("Orientation", "オリエンテーション")
    default: return language.text("Social Fluency", "日常英会話")
    }
}

struct CourseScreen: View {
    @Environment(LearningStore.self) private var learning
    let content: AppContent

    var body: some View {
        ArticoPage {
            PageHeading(
                title: learning.text("Choose a course", "コースを選ぶ"),
                description: learning.text("Start with the sounds of English or go straight to a conversation.", "英語の音から始めても、会話から始めても大丈夫です。")
            )
            CourseShelf(content: content)
        }
    }
}

private struct CourseShelf: View {
    @Environment(LearningStore.self) private var learning
    let content: AppContent

    var body: some View {
        VStack(spacing: 10) {
            NavigationLink(value: CourseRoute.orientation) {
                DirectoryRow(
                    icon: "compass.drawing",
                    tint: ArticoTheme.yellow,
                    title: learning.text("Orientation", "オリエンテーション"),
                    detail: learning.text("Get started with letters, sounds, and rhythm.", "文字・音・リズムと、Articoの使い方。")
                )
            }.buttonStyle(.plain).accessibilityIdentifier("course-orientation")

            NavigationLink(value: CourseRoute.social) {
                DirectoryRow(
                    icon: "bubble.left.and.bubble.right",
                    tint: ArticoTheme.sage,
                    title: learning.text("Social Fluency", "日常英会話"),
                    detail: learning.text(
                        "\(content.catalog.totalLessons) lessons · Vocabulary",
                        "全\(content.catalog.totalLessons)章 · 語彙"
                    )
                )
            }.buttonStyle(.plain).accessibilityIdentifier("course-social")

            NavigationLink(value: CourseRoute.application) {
                DirectoryRow(
                    icon: "briefcase",
                    tint: ArticoTheme.line,
                    title: learning.text("Application", "応用コース"),
                    detail: learning.text("Coming later", "準備中"),
                    locked: true
                )
            }
            .buttonStyle(.plain)
            .accessibilityIdentifier("course-application")
            .accessibilityHint(learning.text("Shows the courses planned for Application", "準備中の応用コースを表示"))
        }
    }
}

struct OrientationDirectory: View {
    @Environment(LearningStore.self) private var learning
    let manifest: CourseManifest

    var body: some View {
        ArticoPage {
            PageHeading(
                title: learning.text("Orientation", "オリエンテーション"),
                description: learning.text("Find your reason to learn. Get familiar with letters, sounds, and the rhythm of English.", "学ぶ理由を見つけ、英語の文字・音・リズムに慣れましょう。")
            )
            VStack(spacing: 9) {
                ForEach(manifest.lessons.filter { $0.stage == "orientation" }) { lesson in
                    NavigationLink(value: LessonRoute(id: lesson.id)) {
                        LessonRow(lesson: lesson)
                    }
                    .buttonStyle(.plain)
                    .accessibilityIdentifier("lesson-\(lesson.id)")
                }
            }
        }
        .navigationTitle(learning.text("Orientation", "オリエンテーション")).inlineTitle()
    }
}

struct SocialDirectory: View {
    @Environment(LearningStore.self) private var learning
    let catalog: SocialCatalog
    @State private var query = ""
    @State private var searchIndex: [SocialSearchEntry] = []
    @State private var searchError = false

    private var term: String { query.trimmingCharacters(in: .whitespacesAndNewlines) }

    var body: some View {
        ArticoPage {
            if !term.isEmpty {
                let matches = searchIndex.filter { $0.matches(term) }
                if searchIndex.isEmpty && !searchError {
                    ProgressView()
                } else if matches.isEmpty {
                    ContentUnavailableView.search(text: term)
                } else {
                    ForEach(matches) { entry in
                        NavigationLink(value: LessonRoute(id: entry.lessonID)) {
                            DirectoryRow(
                                icon: "text.bubble",
                                tint: ArticoTheme.blueWash,
                                title: learning.language == .japanese ? (entry.localizedTitle?.japanese ?? entry.lessonTitle) : entry.lessonTitle,
                                detail: learning.text("Lesson \(entry.lessonNumber)", "第\(entry.lessonNumber)章")
                            )
                        }.buttonStyle(.plain)
                    }
                }
            } else {
                PageHeading(
                    title: learning.text("Social Fluency", "日常英会話"),
                    description: learning.text("Everyday conversations, from the first hello to getting things done.", "最初のあいさつから、用事や仕事での会話まで。")
                )
                NavigationLink(value: CourseRoute.vocabulary) {
                    DirectoryRow(icon: "character.book.closed", tint: ArticoTheme.yellow,
                                 title: learning.text("Vocabulary", "語彙"),
                                 detail: learning.text("Browse 78 topics with recorded audio.", "音声付きの78テーマ。"))
                }.buttonStyle(.plain).accessibilityIdentifier("social-vocabulary")
                ForEach(catalog.units) { unit in
                    NavigationLink(value: CourseRoute.unit(unit.roman)) {
                        DirectoryRow(
                            icon: ["I": "person.2", "II": "house", "III": "location", "IV": "briefcase", "V": "globe"][unit.roman] ?? "book",
                            tint: ArticoTheme.blueWash,
                            title: unit.localizedTitle?.text(learning.language, fallback: unit.title) ?? unit.title,
                            detail: learning.text("\(unit.lessonCount) lessons", "\(unit.lessonCount)章")
                        )
                    }.buttonStyle(.plain).accessibilityIdentifier("social-unit-\(unit.id)")
                }
            }
        }
        .navigationTitle(learning.text("Social Fluency", "日常英会話")).inlineTitle()
        .courseSearch(text: $query, prompt: learning.text("Find a lesson or phrase", "章やフレーズを探す"))
        .task {
            do {
                let loaded = try await Task.detached(priority: .utility) { try CourseResources.socialSearch() }.value
                if !Task.isCancelled { searchIndex = loaded }
            } catch {
                if !Task.isCancelled { searchError = true }
            }
        }
    }
}

struct SocialUnitScreen: View {
    @Environment(LearningStore.self) private var learning
    let unit: SocialUnit
    private var title: String { unit.localizedTitle?.text(learning.language, fallback: unit.title) ?? unit.title }

    var body: some View {
        ArticoPage(spacing: 24) {
            PageHeading(title: title, description: unit.localizedSummary?.text(learning.language, fallback: unit.summary) ?? unit.summary)
            ForEach(unit.subunits) { subunit in
                VStack(alignment: .leading, spacing: 10) {
                    Text(subunit.localizedTitle?.text(learning.language, fallback: subunit.title) ?? subunit.title)
                        .font(.title3.weight(.semibold)).accessibilityAddTraits(.isHeader)
                    ForEach(subunit.lessons) { lesson in
                        NavigationLink(value: LessonRoute(id: lesson.lessonID)) {
                            DirectoryRow(
                                icon: learning.state.completedLessons.contains(lesson.lessonID) ? "checkmark.circle.fill" : "text.bubble",
                                tint: ArticoTheme.blueWash,
                                title: lesson.localizedTitle?.text(learning.language, fallback: lesson.title) ?? lesson.title,
                                detail: learning.text("Lesson \(lesson.lessonNumber)", "第\(lesson.lessonNumber)章")
                            )
                        }.buttonStyle(.plain).accessibilityIdentifier("lesson-\(lesson.lessonID)")
                    }
                }
            }
        }.navigationTitle(title).inlineTitle()
    }
}

struct LockedApplicationScreen: View {
    @Environment(LearningStore.self) private var learning

    private var tracks: [(String, String, String)] {
        [
            ("English Tests", "英語試験", "doc.text"),
            ("Jobs & Interviews", "仕事・面接", "briefcase"),
            ("Presentations & Public Speaking", "プレゼンテーション・スピーチ", "person.wave.2"),
            ("Academic & Research Writing", "学術・研究ライティング", "graduationcap"),
            ("Writing", "ライティング", "pencil.line"),
            ("Reading & Understanding", "読解", "book"),
            ("Ideas & Expression", "思考と表現", "lightbulb"),
        ]
    }

    var body: some View {
        ArticoPage(spacing: 10) {
            PageHeading(
                title: learning.text("Application", "応用コース"),
                description: learning.text("These courses will open in a future release.", "応用コースは今後のアップデートで公開します。")
            ).padding(.bottom, 7)
            ForEach(Array(tracks.enumerated()), id: \.offset) { index, track in
                DirectoryRow(icon: track.2, tint: ArticoTheme.line,
                             title: learning.text(track.0, track.1), locked: true)
                    .accessibilityValue(learning.text("Locked", "準備中"))
                    .accessibilityIdentifier("locked-track-\(index)")
            }
        }
        .navigationTitle(learning.text("Application", "応用コース")).inlineTitle()
    }
}

struct LessonRow: View {
    @Environment(LearningStore.self) private var learning
    let lesson: LessonSummary

    var body: some View {
        DirectoryRow(
            icon: learning.state.completedLessons.contains(lesson.id) ? "checkmark.circle.fill" : "book",
            tint: ArticoTheme.blueWash,
            title: learning.text(lesson.title, lesson.titleJa),
            detail: lesson.goal(in: learning.language)
        )
    }
}

struct ProgressScreen: View {
    @Environment(LearningStore.self) private var learning
    let manifest: CourseManifest

    private var completed: Int {
        manifest.lessons.filter { learning.state.completedLessons.contains($0.id) }.count
    }

    var body: some View {
        ArticoPage(spacing: 23) {
            ArticoCard(color: ArticoTheme.blueWash) {
                VStack(alignment: .leading, spacing: 9) {
                    Text(learning.text("Lessons completed", "完了したレッスン")).font(.headline)
                    Text("\(completed) / \(manifest.lessons.count)")
                        .font(.system(.largeTitle, design: .serif).weight(.semibold)).monospacedDigit()
                        .accessibilityIdentifier("completed-lesson-count")
                    ProgressView(value: Double(completed), total: Double(manifest.lessons.count))
                        .accessibilityHidden(true)
                }
            }
            NavigationLink {
                SavedPhrasesScreen(manifest: manifest)
            } label: {
                DirectoryRow(icon: "bookmark", tint: ArticoTheme.yellow,
                             title: learning.text("Saved expressions", "保存した表現"),
                             detail: "\(learning.state.savedPhrases.count)")
            }.buttonStyle(.plain).accessibilityIdentifier("saved-expressions")

            VStack(alignment: .leading, spacing: 10) {
                Text(learning.text("Recently opened", "最近の学習")).font(.title3.weight(.semibold))
                    .accessibilityAddTraits(.isHeader)
                let recent = learning.state.visitedLessons.prefix(8).compactMap { id in
                    manifest.lessons.first { $0.id == id }
                }
                if recent.isEmpty {
                    Text(learning.text("Lessons you open appear here.", "開いたレッスンはここに表示されます。"))
                        .foregroundStyle(ArticoTheme.muted)
                }
                ForEach(recent) { lesson in
                    NavigationLink(value: LessonRoute(id: lesson.id)) { LessonRow(lesson: lesson) }
                        .buttonStyle(.plain)
                }
            }
        }
    }
}

struct SavedPhrasesScreen: View {
    @Environment(LearningStore.self) private var learning
    let manifest: CourseManifest
    @State private var saved: [SavedExpression] = []
    @State private var loading = false

    var body: some View {
        ArticoPage {
            if loading {
                ProgressView()
            } else if saved.isEmpty {
                ContentUnavailableView(
                    learning.text("Saved expressions", "保存した表現"),
                    systemImage: "bookmark",
                    description: Text(learning.text("Use the bookmark beside a phrase to save it here.", "フレーズのしおりを押すと、ここに保存されます。"))
                )
            } else {
                ForEach(saved) { item in
                    ArticoCard {
                        HStack(alignment: .center, spacing: 10) {
                            NavigationLink(value: LessonRoute(id: item.lesson, section: item.section)) {
                                VStack(alignment: .leading, spacing: 5) {
                                    Text(item.text).font(.headline).foregroundStyle(ArticoTheme.ink)
                                    Text(item.title).font(.caption).foregroundStyle(ArticoTheme.muted)
                                }.frame(maxWidth: .infinity, alignment: .leading)
                            }.buttonStyle(.plain)
                            ClipButton(source: item.source, title: item.text, identity: "saved-" + item.id)
                            SaveExpressionButton(id: item.id)
                        }
                    }
                }
            }
        }
        .navigationTitle(learning.text("Saved expressions", "保存した表現")).inlineTitle()
        .task(id: learning.state.savedPhrases) {
            let wanted = learning.state.savedPhrases
            guard !wanted.isEmpty else { saved = []; loading = false; return }
            loading = true
            let entries = await Task.detached(priority: .userInitiated) {
                SavedExpression.load(wanted, manifest: manifest)
            }.value
            guard !Task.isCancelled else { return }
            saved = entries
            loading = false
        }
    }
}

private struct SavedExpression: Identifiable, Sendable {
    let id: String
    let text: String
    let title: String
    let source: String?
    let lesson: String
    let section: String?

    static func load(_ wanted: Set<String>, manifest: CourseManifest) -> [Self] {
        var items: [Self] = []
        var found: Set<String> = []
        for summary in manifest.lessons {
            guard let number = Int(summary.id),
                  wanted.contains(where: { $0.hasPrefix("l\(number)-") }),
                  let content = try? CourseResources.socialLesson(number) else { continue }
            let index = content.recordings.clips
            for section in content.lesson.sections {
                let phrases = section.blocks.flatMap { block in
                    (block.clusters ?? []).flatMap { $0.prompts + $0.replies }
                }
                for phrase in phrases where wanted.contains(phrase.id) && found.insert(phrase.id).inserted {
                    items.append(.init(id: phrase.id, text: phrase.en, title: summary.title, source: index[phrase.id]?.source,
                                       lesson: summary.id, section: section.id))
                }
            }
            for phrase in content.lesson.practicePhrases where wanted.contains(phrase.id) && found.insert(phrase.id).inserted {
                items.append(.init(id: phrase.id, text: phrase.text, title: summary.title, source: index["practice-" + phrase.id]?.source,
                                   lesson: summary.id, section: nil))
            }
        }
        return items
    }
}
