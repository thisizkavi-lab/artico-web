import SwiftUI
import ArticoCore

struct VocabularyDirectory: View {
    @Environment(LearningStore.self) private var learning
    @State private var topics: [VocabularyTopic] = []
    @State private var failed = false
    @State private var query = ""

    private var matches: [VocabularyTopic] {
        let search = query.trimmingCharacters(in: .whitespacesAndNewlines)
        return search.isEmpty ? topics : topics.filter {
            $0.title.english?.localizedCaseInsensitiveContains(search) == true ||
                $0.title.japanese?.localizedCaseInsensitiveContains(search) == true || String($0.id) == search
        }
    }

    var body: some View {
        ArticoPage {
            if query.isEmpty {
                PageHeading(title: learning.text("Vocabulary", "語彙"),
                            description: learning.text("Find the words for a situation and hear them in American English.", "場面ごとの語彙を探し、アメリカ英語の発音を聞きましょう。"))
            }
            if failed {
                ContentUnavailableView(learning.text("Vocabulary could not be opened", "語彙を開けませんでした"), systemImage: "character.book.closed")
            } else if topics.isEmpty {
                ProgressView()
            } else if matches.isEmpty {
                ContentUnavailableView.search(text: query)
            } else {
                ForEach(matches) { topic in
                    NavigationLink(value: CourseRoute.topic(topic.id)) {
                        DirectoryRow(icon: "character.book.closed", tint: ArticoTheme.blueWash,
                                     title: topic.title.text(learning.language),
                                     detail: learning.text("Topic \(topic.id) · \(topic.count) expressions", "テーマ\(topic.id) · \(topic.count)表現"))
                    }.buttonStyle(.plain).accessibilityIdentifier("vocabulary-topic-\(topic.id)")
                }
            }
        }
        .navigationTitle(learning.text("Vocabulary", "語彙")).inlineTitle()
        .courseSearch(text: $query, prompt: learning.text("Find a vocabulary topic", "語彙テーマを探す"))
        .task {
            do {
                let result = try await Task.detached(priority: .userInitiated) { try CourseResources.vocabularyCatalog() }.value
                if !Task.isCancelled { topics = result }
            } catch {
                if !Task.isCancelled { failed = true }
            }
        }
    }
}

struct VocabularyScreen: View {
    @Environment(LearningStore.self) private var learning
    @Environment(AudioController.self) private var audio
    let topic: Int
    @State private var lesson: VocabularyLesson?
    @State private var failed = false
    @State private var recall = false
    @State private var revealed: Set<String> = []

    var body: some View {
        ArticoPage {
            if let lesson {
                PageHeading(title: lesson.title.text(learning.language))
                    .accessibilityIdentifier("vocabulary-title")
                HStack(spacing: 12) {
                    Picker(learning.text("Vocabulary mode", "語彙のモード"), selection: $recall) {
                        Text(learning.text("Study", "学習")).tag(false)
                        Text(learning.text("Recall", "思い出す")).tag(true)
                    }.pickerStyle(.segmented).accessibilityIdentifier("vocabulary-mode")
                    ClipButton(source: lesson.source,
                               title: lesson.title.text(.english), identity: "vocabulary-title-\(topic)")
                }
                ForEach(lesson.groups) { group in
                    VStack(alignment: .leading, spacing: 10) {
                        HStack {
                            Text(group.title.text(learning.language)).font(.title3.weight(.semibold))
                                .accessibilityAddTraits(.isHeader)
                            Spacer()
                            ClipButton(source: group.source, title: group.title.text(.english), identity: "vocab-group-\(group.id)")
                        }
                        if let note = group.note {
                            Text(note.text(learning.language)).font(.footnote).foregroundStyle(ArticoTheme.muted)
                        }
                        ForEach(group.entries) { item in vocabularyRow(item) }
                    }
                }
            } else if failed {
                ContentUnavailableView(learning.text("This topic could not be opened", "テーマを開けませんでした"), systemImage: "character.book.closed")
            } else {
                ProgressView()
            }
        }
        .navigationTitle(learning.text("Topic \(topic)", "テーマ\(topic)"))
        .inlineTitle()
        .lessonChrome()
        .task(id: topic) {
            do {
                let result = try await Task.detached(priority: .userInitiated) { try CourseResources.vocabulary(topic) }.value
                if !Task.isCancelled { lesson = result }
            } catch {
                if !Task.isCancelled { failed = true }
            }
        }
        .onChange(of: recall) { _, _ in revealed.removeAll(); audio.stop() }
        .onDisappear { audio.stop() }
    }

    private func vocabularyRow(_ item: VocabularyEntry) -> some View {
        let support = item.cue ?? item.ja ?? item.note
        let hideAnswer = recall && support != nil && !revealed.contains(item.id)
        return ArticoCard {
            HStack(alignment: .center, spacing: 11) {
                VStack(alignment: .leading, spacing: 6) {
                    if hideAnswer {
                        Text(support ?? "").font(.headline)
                        Button(learning.text("Reveal English", "英語を表示")) {
                            revealed.insert(item.id)
                        }.buttonStyle(.bordered).font(.footnote)
                    } else {
                        Text(item.label).font(.headline)
                            .fixedSize(horizontal: false, vertical: true)
                        if learning.language == .japanese, let ja = item.ja {
                            Text(ja).font(.subheadline).foregroundStyle(ArticoTheme.muted)
                        }
                        if let note = item.note, !note.isEmpty {
                            Text(note).font(.subheadline).foregroundStyle(ArticoTheme.muted)
                        }
                    }
                }.frame(maxWidth: .infinity, alignment: .leading)
                if !hideAnswer {
                    ClipButton(source: item.source, title: item.label, identity: item.id)
                }
            }
        }
    }
}
