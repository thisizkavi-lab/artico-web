import SwiftUI
import ArticoCore

struct SocialLessonScreen: View {
    @Environment(LearningStore.self) private var learning
    @Environment(AudioController.self) private var audio
    let number: Int
    let route: LessonRoute
    let manifest: CourseManifest
    let next: (String) -> Void
    @State private var content: SocialLessonContent?
    @State private var failed = false
    @State private var reload = 0
    @State private var mode: LessonMode
    @State private var studyPosition: String?
    @State private var showContents = false

    init(number: Int, route: LessonRoute, manifest: CourseManifest, next: @escaping (String) -> Void) {
        self.number = number
        self.route = route
        self.manifest = manifest
        self.next = next
        _mode = State(initialValue: route.mode)
    }

    var body: some View {
        Group {
            if let content {
                lessonBody(content)
            } else if failed {
                ContentUnavailableView {
                    Label(learning.text("This lesson could not be opened", "レッスンを開けませんでした"), systemImage: "book.closed")
                } actions: {
                    Button(learning.text("Try again", "もう一度試す")) { reload += 1 }
                }
            } else {
                ProgressView(learning.text("Opening lesson…", "レッスンを開いています…"))
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .readingCanvas()
        .navigationTitle(learning.text("Lesson \(number)", "第\(number)章"))
        .inlineTitle()
        .lessonChrome()
        .task(id: reload) {
            failed = false
            do {
                let loaded = try await Task.detached(priority: .userInitiated) { try CourseResources.socialLesson(number) }.value
                guard !Task.isCancelled else { return }
                let anchor = route.section ?? learning.state.readingSections[route.id]
                studyPosition = anchor.flatMap { studyAnchor($0, existsIn: loaded.lesson) ? $0 : nil }
                content = loaded
                learning.visit(route.id, mode: mode)
            } catch {
                if !Task.isCancelled { failed = true }
            }
        }
        .onDisappear {
            audio.stop()
            audio.speed = 1
            audio.repeatPhrase = false
        }
    }

    private func lessonBody(_ content: SocialLessonContent) -> some View {
        ScrollViewReader { reader in
            ScrollView {
                LazyVStack(alignment: .leading, spacing: 22) {
                    header(content.lesson).id("lesson-top")
                    if mode == .study {
                        study(content) { reader.scrollTo($0, anchor: .top) }
                    } else {
                        SocialPracticeView(content: content, jumpTo: { id in
                            reader.scrollTo(id, anchor: .top)
                        })
                    }
                    LessonEndNavigation(lessonID: route.id, manifest: manifest, moveToLesson: next)
                        .id("lesson-end")
                }
                .scrollTargetLayout()
                .padding(.horizontal, 20)
                .padding(.top, 18)
                .padding(.bottom, 28)
                .frame(maxWidth: 680)
                .frame(maxWidth: .infinity)
            }
            .scrollPosition(id: Binding(
                get: { mode == .study ? studyPosition : nil },
                set: { position in
                    guard mode == .study, let position else { return }
                    studyPosition = position
                    if studyAnchor(position, existsIn: content.lesson) {
                        learning.setReadingSection(position, lesson: route.id)
                    }
                }
            ), anchor: .top)
            .safeAreaInset(edge: .top, spacing: 0) { modeBar }
            .safeAreaInset(edge: .bottom, spacing: 0) {
                if mode == .practice && learning.session(for: route.id).isActive {
                    PracticeStepBar(lessonID: route.id) { reader.scrollTo("practice-set", anchor: .top) }
                }
            }
            .onChange(of: mode) { _, selected in
                audio.stop()
                audio.repeatPhrase = false
                audio.speed = 1
                learning.visit(route.id, mode: selected)
                reader.scrollTo(selected == .study ? (studyPosition ?? "lesson-top") : "lesson-top", anchor: .top)
            }
            .sheet(isPresented: $showContents) {
                SocialContentsSheet(lesson: content.lesson) { id in
                    studyPosition = id
                    reader.scrollTo(id, anchor: .top)
                }
            }
        }
    }

    private func header(_ lesson: SocialLesson) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            Kicker(text: lesson.localizedSubunitTitle?.text(learning.language, fallback: lesson.subunitTitle) ?? lesson.subunitTitle)
            PageHeading(
                title: lesson.localizedTitle?.text(learning.language, fallback: lesson.title) ?? lesson.title,
                description: lesson.goal.text(learning.language)
            )
            .accessibilityIdentifier("lesson-title")
        }
    }

    private var modeBar: some View {
        HStack(spacing: 12) {
            Picker(learning.text("Lesson mode", "学習・練習の切り替え"), selection: $mode) {
                Text(learning.text("Study", "学習")).tag(LessonMode.study)
                Text(learning.text("Practice", "練習")).tag(LessonMode.practice)
            }
            .pickerStyle(.segmented)
            .accessibilityIdentifier("lesson-mode")
            if mode == .study {
                Button { showContents = true } label: {
                    Image(systemName: "list.bullet")
                        .frame(width: 44, height: 44)
                        .contentShape(Rectangle())
                }
                .accessibilityLabel(learning.text("Lesson contents", "レッスンの目次"))
                .accessibilityIdentifier("lesson-contents")
            }
        }
        .padding(.horizontal, 20)
        .padding(.vertical, 7)
        .frame(maxWidth: 680)
        .frame(maxWidth: .infinity)
        .background(.bar)
    }

    private func studyAnchor(_ id: String, existsIn lesson: SocialLesson) -> Bool {
        id == "lesson-top" || lesson.sections.contains { section in
            section.id == id || section.blocks.contains { $0.id == id }
        }
    }

    @ViewBuilder private func study(_ content: SocialLessonContent, jumpTo: @escaping (String) -> Void) -> some View {
        let introduction = content.lesson.sectionZero
        ArticoCard(color: ArticoTheme.blueWash) {
            VStack(alignment: .leading, spacing: 11) {
                Text(introduction.title.text(learning.language))
                    .font(.headline).accessibilityAddTraits(.isHeader)
                ForEach(Array(introduction.paragraphs.enumerated()), id: \.offset) { _, text in
                    Text(text.text(learning.language)).font(.subheadline).lineSpacing(4)
                }
                if let reassurance = introduction.reassurance {
                    Text(reassurance.text(learning.language)).font(.footnote).foregroundStyle(ArticoTheme.muted)
                }
            }
        }
        if let scene = content.lesson.sections.lazy.flatMap(\.blocks).first(where: { $0.kind == .conversation }) {
            Button {
                jumpTo(scene.id)
            } label: {
                Label(learning.text("Jump to conversation", "会話へ移動"), systemImage: "waveform")
                    .font(.subheadline.weight(.semibold)).frame(minHeight: 42)
            }
            .buttonStyle(.bordered)
            .accessibilityIdentifier("first-conversation")
        }
        ForEach(content.lesson.sections) { section in
            VStack(alignment: .leading, spacing: 8) {
                Divider()
                Text(section.title.text(learning.language)).font(.title2.weight(.semibold))
                    .accessibilityAddTraits(.isHeader)
                Text(section.lead.text(learning.language)).font(.subheadline).foregroundStyle(ArticoTheme.muted)
            }.id(section.id)
            ForEach(section.blocks) { block in
                SocialStudyBlock(block: block, recordings: content.recordings, lesson: number).id(block.id)
            }
        }
        Button { mode = .practice } label: {
            Label(learning.text("Practice this lesson", "このレッスンを練習"), systemImage: "arrow.right")
        }.buttonStyle(PrimaryButton()).accessibilityIdentifier("go-to-practice")
    }
}

private struct SocialContentsSheet: View {
    @Environment(LearningStore.self) private var learning
    @Environment(\.dismiss) private var dismiss
    let lesson: SocialLesson
    let select: (String) -> Void

    var body: some View {
        NavigationStack {
            List {
                Button {
                    select("lesson-top")
                    dismiss()
                } label: {
                    Label(learning.text("Overview", "概要"), systemImage: "text.alignleft")
                }
                ForEach(lesson.sections) { item in
                    Section {
                        Button {
                            select(item.id)
                            dismiss()
                        } label: {
                            Label(item.shortTitle.text(learning.language), systemImage: "text.bubble")
                                .padding(.vertical, 5)
                        }.accessibilityIdentifier("contents-\(item.id)")
                        ForEach(item.blocks.filter { $0.kind == .conversation }) { scene in
                            Button {
                                select(scene.id)
                                dismiss()
                            } label: {
                                Label(scene.title.text(learning.language), systemImage: "waveform")
                                    .font(.subheadline).padding(.vertical, 4)
                            }.accessibilityIdentifier("contents-\(scene.id)")
                        }
                    }
                }
            }
            .navigationTitle(learning.text("In this lesson", "このレッスンの内容"))
            .inlineTitle()
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button(learning.text("Done", "完了")) { dismiss() }
                }
            }
        }
        .presentationDetents([.medium, .large])
        .presentationDragIndicator(.visible)
    }
}
