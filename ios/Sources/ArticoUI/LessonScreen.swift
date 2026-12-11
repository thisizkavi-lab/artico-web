import SwiftUI
import ArticoCore

struct LessonScreen: View {
    @Environment(LearningStore.self) private var learning
    @Environment(AudioController.self) private var audio
    let route: LessonRoute
    let manifest: CourseManifest
    let moveToLesson: (String) -> Void
    @State private var lesson: Lesson?
    @State private var failed = false
    @State private var retry = 0
    @State private var mode: LessonMode
    @State private var readingSection: String?
    @State private var showContents = false

    init(route: LessonRoute, manifest: CourseManifest, moveToLesson: @escaping (String) -> Void) {
        self.route = route
        self.manifest = manifest
        self.moveToLesson = moveToLesson
        _mode = State(initialValue: route.mode)
    }

    var body: some View {
        Group {
            if let lesson {
                bodyForLesson(lesson)
            } else if failed {
                ContentUnavailableView {
                    Label(learning.text("Unable to open this lesson", "レッスンを開けませんでした"), systemImage: "book.closed")
                } actions: {
                    Button(learning.text("Try again", "もう一度試す")) { retry += 1 }
                }
            } else {
                ProgressView(learning.text("Opening lesson…", "レッスンを開いています…"))
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .readingCanvas()
        .navigationTitle(learning.text("Orientation", "オリエンテーション"))
        .inlineTitle()
        .lessonChrome()
        .task(id: "\(learning.language.rawValue)-\(retry)") {
            do {
                let id = route.id
                let language = learning.language
                let loaded = try await Task.detached(priority: .userInitiated) {
                    try CourseResources.lesson(id, language: language)
                }.value
                guard !Task.isCancelled else { return }
                let saved = route.section ?? readingSection ?? learning.state.readingSections[id]
                readingSection = loaded.study.contains(where: { $0.id == saved }) ? saved : nil
                lesson = loaded
                failed = false
                learning.visit(id, mode: mode)
            } catch {
                if !Task.isCancelled { failed = true }
            }
        }
        .onDisappear { audio.stop(); audio.repeatPhrase = false; audio.speed = 1 }
    }

    private func bodyForLesson(_ lesson: Lesson) -> some View {
        ScrollViewReader { reader in
            ScrollView {
                LazyVStack(alignment: .leading, spacing: 20) {
                    PageHeading(title: lesson.title, description: lesson.goal)
                        .id("lesson-top").accessibilityIdentifier("lesson-title")
                    if mode == .study {
                        ForEach(lesson.study) { section in
                            StudySectionView(section: section, lesson: lesson).id(section.id)
                        }
                        Button(learning.text("Practice this lesson", "このレッスンを練習")) { mode = .practice }
                            .buttonStyle(PrimaryButton()).accessibilityIdentifier("go-to-practice")
                    } else {
                        FoundationPracticeView(lesson: lesson)
                    }
                    LessonEndNavigation(lessonID: lesson.id, manifest: manifest, moveToLesson: moveToLesson)
                }
                .scrollTargetLayout()
                .padding(20)
                .frame(maxWidth: 680)
                .frame(maxWidth: .infinity)
            }
            .scrollPosition(id: Binding(
                get: { mode == .study ? readingSection : nil },
                set: { value in
                    guard mode == .study, let value else { return }
                    readingSection = value
                    if value == "lesson-top" || lesson.study.contains(where: { $0.id == value }) {
                        learning.setReadingSection(value, lesson: lesson.id)
                    }
                }
            ), anchor: .top)
            .safeAreaInset(edge: .top, spacing: 0) { modeBar }
            .onChange(of: mode) { _, newMode in
                audio.stop()
                audio.repeatPhrase = false
                audio.speed = 1
                learning.visit(lesson.id, mode: newMode)
                reader.scrollTo(newMode == .study ? (readingSection ?? "lesson-top") : "lesson-top", anchor: .top)
            }
            .sheet(isPresented: $showContents) {
                LessonContentsSheet(lesson: lesson) { id in
                    readingSection = id
                    reader.scrollTo(id, anchor: .top)
                }
            }
        }
    }

    private var modeBar: some View {
        HStack(spacing: 10) {
            Picker(learning.text("Lesson mode", "学習・練習の切り替え"), selection: $mode) {
                Text(learning.text("Study", "学習")).tag(LessonMode.study)
                Text(learning.text("Practice", "練習")).tag(LessonMode.practice)
            }.pickerStyle(.segmented).accessibilityIdentifier("lesson-mode")
            if mode == .study {
                Button { showContents = true } label: {
                    Image(systemName: "list.bullet").frame(width: 44, height: 44).contentShape(Rectangle())
                }
                .accessibilityLabel(learning.text("Lesson contents", "レッスンの目次"))
                .accessibilityIdentifier("lesson-contents")
            }
        }
        .padding(.horizontal, 20)
        .padding(.vertical, 7)
        .frame(maxWidth: 680).frame(maxWidth: .infinity)
        .background(.bar)
    }
}

private struct LessonContentsSheet: View {
    @Environment(LearningStore.self) private var learning
    @Environment(\.dismiss) private var dismiss
    let lesson: Lesson
    let choose: (String) -> Void

    var body: some View {
        NavigationStack {
            List(lesson.study) { section in
                Button {
                    choose(section.id)
                    dismiss()
                } label: {
                    Text(section.title).foregroundStyle(ArticoTheme.ink).padding(.vertical, 8)
                }.accessibilityIdentifier("contents-\(section.id)")
            }
            .navigationTitle(learning.text("In this lesson", "このレッスンの内容")).inlineTitle()
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button(learning.text("Done", "完了")) { dismiss() }
                }
            }
        }.presentationDetents([.medium, .large]).presentationDragIndicator(.visible)
    }
}

struct LessonEndNavigation: View {
    @Environment(LearningStore.self) private var learning
    let lessonID: String
    let manifest: CourseManifest
    let moveToLesson: (String) -> Void
    private var completed: Bool { learning.state.completedLessons.contains(lessonID) }

    var body: some View {
        VStack(alignment: .leading, spacing: 13) {
            Divider()
            Button {
                learning.setCompleted(lessonID, completed: !completed)
            } label: {
                Label(completed ? learning.text("Marked complete", "完了済み") : learning.text("Mark lesson complete", "レッスンを完了"),
                      systemImage: completed ? "checkmark.circle.fill" : "checkmark.circle")
                    .frame(minHeight: 44)
            }
            .accessibilityIdentifier("mark-complete")
            .accessibilityAddTraits(completed ? .isSelected : [])
            if let next = manifest.adjacent(to: lessonID, offset: 1) {
                Button { moveToLesson(next.id) } label: {
                    HStack {
                        VStack(alignment: .leading, spacing: 3) {
                            Text(learning.text("Next lesson", "次のレッスン")).font(.caption)
                            Text(learning.text(next.title, next.titleJa)).font(.headline)
                        }
                        Spacer()
                        Image(systemName: "arrow.right")
                    }
                }.buttonStyle(PrimaryButton()).accessibilityIdentifier("next-lesson")
            } else if Int(lessonID) != nil {
                NavigationLink(value: CourseRoute.vocabulary) {
                    Label(learning.text("Explore vocabulary", "語彙を開く"), systemImage: "character.book.closed")
                }.buttonStyle(PrimaryButton())
            }
            if let previous = manifest.adjacent(to: lessonID, offset: -1) {
                Button { moveToLesson(previous.id) } label: {
                    Label(learning.text(previous.title, previous.titleJa), systemImage: "arrow.left")
                        .font(.subheadline).frame(minHeight: 44)
                }
                .accessibilityLabel(learning.text("Previous lesson", "前のレッスン") + ", " + learning.text(previous.title, previous.titleJa))
                .accessibilityIdentifier("previous-lesson")
            }
            if let error = learning.saveError { Text(error).font(.footnote).foregroundStyle(.red) }
        }.padding(.vertical, 8)
    }
}

extension View {
    @ViewBuilder func lessonChrome() -> some View {
        #if os(iOS)
        toolbar(.hidden, for: .tabBar)
        #else
        self
        #endif
    }
}
