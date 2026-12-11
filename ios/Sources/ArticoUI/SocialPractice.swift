import SwiftUI
import ArticoCore

struct SocialPracticeView: View {
    @Environment(LearningStore.self) private var learning
    @Environment(AudioController.self) private var audio
    let content: SocialLessonContent
    let jumpTo: (String) -> Void
    @State private var showPicker = false
    @State private var showAnswer = false

    private var lesson: SocialLesson { content.lesson }
    private var session: PracticeSession { learning.session(for: lesson.id) }
    private var starters: [String] { lesson.practicePhrases.filter(\.isCoreStarter).map(\.id) }
    private var validIDs: Set<String> { Set(lesson.practicePhrases.map(\.id)) }

    var body: some View {
        VStack(alignment: .leading, spacing: 24) {
            VStack(alignment: .leading, spacing: 13) {
                if session.isActive, let phrase = lesson.practicePhrases.first(where: { $0.id == session.currentID }) {
                    exercise(phrase)
                } else {
                    startCard
                }
            }.id("practice-set")
            SituationCheck(questions: lesson.situationalQuestions, recordings: content.recordings).id("situations")
        }
        .sheet(isPresented: $showPicker) {
            PhraseSelectionSheet(
                phrases: lesson.practicePhrases,
                selection: session.selectedIDs ?? starters
            ) { items, start in
                learning.updateSession(lesson.id) {
                    $0.selectedIDs = items
                    if start { $0.start(items, validIDs: validIDs) }
                }
                if start { jumpTo("practice-set") }
            }
        }
        .onAppear { learning.updateSession(lesson.id) { $0.reconcile(validIDs: validIDs) } }
        .onChange(of: session.currentID) { _, _ in
            showAnswer = false
            audio.stop()
        }
        .onChange(of: session.completed) { _, _ in showAnswer = false }
        .onDisappear {
            audio.repeatPhrase = false
            audio.stop()
        }
    }

    private var startCard: some View {
        ArticoCard(color: ArticoTheme.blueWash) {
            VStack(alignment: .leading, spacing: 12) {
                Text(session.completed ? learning.text("Practice set complete", "練習完了") : learning.text("Listen and say it", "聞いて、声に出す"))
                    .font(.title2.weight(.semibold))
                    .accessibilityAddTraits(.isHeader)
                Text(learning.text("Listen to the recording, then try the phrase aloud.", "音声を聞いて、同じフレーズを声に出してみましょう。"))
                    .font(.subheadline).foregroundStyle(ArticoTheme.muted)
                let startIDs = session.selectedIDs ?? (starters.isEmpty ? lesson.practicePhrases.prefix(6).map(\.id) : starters)
                Button(session.completed ? learning.text("Practice again", "もう一度練習する") : learning.text("Start practice", "練習を始める")) {
                    learning.updateSession(lesson.id) { $0.start(startIDs, validIDs: validIDs) }
                    jumpTo("practice-set")
                }.buttonStyle(PrimaryButton()).disabled(startIDs.isEmpty).accessibilityIdentifier("start-practice")
                Button {
                    showPicker = true
                } label: {
                    Label(learning.text("Choose expressions", "練習する表現を選ぶ"), systemImage: "list.bullet")
                        .font(.subheadline.weight(.semibold)).frame(minHeight: 44)
                }.accessibilityIdentifier("select-practice-phrases")
            }
        }
    }

    private func exercise(_ phrase: SocialPracticePhrase) -> some View {
        VStack(alignment: .leading, spacing: 13) {
            HStack {
                Text(learning.text("Expression \(session.index + 1) of \(session.queue.count)", "\(session.queue.count)件中 \(session.index + 1)件目"))
                    .font(.subheadline.weight(.medium)).monospacedDigit()
                    .accessibilityIdentifier("practice-position")
                Spacer()
                Button {
                    audio.stop()
                    showPicker = true
                } label: {
                    Image(systemName: "list.bullet").frame(width: 44, height: 44)
                }.accessibilityLabel(learning.text("Choose expressions", "練習する表現を選ぶ"))
            }
            ProgressView(value: Double(session.index + 1), total: Double(session.queue.count)).accessibilityHidden(true)
            ArticoCard {
                VStack(alignment: .leading, spacing: 11) {
                    HStack(alignment: .top) {
                        Text(phrase.text).font(.system(.title, design: .serif).weight(.semibold))
                            .fixedSize(horizontal: false, vertical: true)
                            .frame(maxWidth: .infinity, alignment: .leading)
                        SaveExpressionButton(id: phrase.id)
                    }
                    Text(phrase.contextCue.text(learning.language)).font(.subheadline).foregroundStyle(ArticoTheme.muted)
                    AudioControls(source: content.recordings.clips["practice-" + phrase.id]?.source,
                                  phrase: phrase.text, identity: "practice-" + phrase.id)
                    if let meaning = phrase.meaning ?? phrase.vocabShortGloss {
                        DisclosureGroup(learning.text("Meaning and reply", "意味と返答"), isExpanded: $showAnswer) {
                            VStack(alignment: .leading, spacing: 7) {
                                Text(meaning.text(learning.language)).font(.subheadline).foregroundStyle(ArticoTheme.muted)
                                if let reply = phrase.coupledReply {
                                    Text(reply.en).font(.headline)
                                } else if phrase.practiceKind == "vocab" {
                                    Text(phrase.en).font(.headline)
                                }
                            }.padding(.top, 7)
                        }
                    }
                }
            }
            DisclosureGroup(learning.text("Playback settings", "再生設定")) {
                AudioPracticeSettings().padding(.top, 12)
            }.padding(.vertical, 7)
            VStack(alignment: .leading, spacing: 8) {
                Text(learning.text("How familiar is this phrase?", "この表現にどれくらい慣れましたか？"))
                    .font(.subheadline).foregroundStyle(ArticoTheme.muted)
                ViewThatFits(in: .horizontal) {
                    HStack { ratingButtons(phrase.id) }
                    VStack(alignment: .leading) { ratingButtons(phrase.id) }
                }
            }
        }
    }

    @ViewBuilder private func ratingButtons(_ id: String) -> some View {
        ForEach(Familiarity.allCases, id: \.self) { rating in
            let chosen = session.ratings[id] == rating
            Button {
                learning.updateSession(lesson.id) { $0.ratings[id] = rating }
            } label: {
                Label(label(rating), systemImage: chosen ? "checkmark.circle.fill" : "circle")
                    .font(.caption.weight(.semibold)).padding(.vertical, 5)
            }
            .buttonStyle(.bordered)
            .accessibilityAddTraits(chosen ? .isSelected : [])
        }
    }

    private func label(_ rating: Familiarity) -> String {
        switch rating {
        case .needsWork: return learning.text("New", "初めて")
        case .practicing: return learning.text("Practicing", "練習中")
        case .familiar: return learning.text("Familiar", "慣れた")
        }
    }
}

struct PracticeStepBar: View {
    @Environment(LearningStore.self) private var learning
    @Environment(AudioController.self) private var audio
    let lessonID: String
    let returnToExercise: () -> Void
    private var session: PracticeSession { learning.session(for: lessonID) }

    var body: some View {
        HStack(spacing: 10) {
            Button {
                audio.stop()
                learning.updateSession(lessonID) { $0.previous() }
                returnToExercise()
            } label: {
                Image(systemName: "arrow.left").frame(width: 42, height: 42)
            }.buttonStyle(.bordered).disabled(session.index == 0)
                .accessibilityLabel(learning.text("Previous expression", "前の表現"))
            Button(session.index + 1 == session.queue.count ? learning.text("Finish practice", "練習を終える") : learning.text("Next expression", "次の表現")) {
                audio.stop()
                learning.updateSession(lessonID) { $0.next() }
                returnToExercise()
            }.buttonStyle(PrimaryButton()).accessibilityIdentifier("next-practice-phrase")
        }
        .padding(.horizontal, 20)
        .padding(.vertical, 9)
        .frame(maxWidth: 680)
        .frame(maxWidth: .infinity)
        .background(.bar)
    }
}

private struct PhraseSelectionSheet: View {
    @Environment(LearningStore.self) private var learning
    @Environment(\.dismiss) private var dismiss
    let phrases: [SocialPracticePhrase]
    @State var selection: [String]
    let save: ([String], Bool) -> Void

    var body: some View {
        NavigationStack {
            List(phrases) { phrase in
                Button {
                    if selection.contains(phrase.id) { selection.removeAll { $0 == phrase.id } }
                    else { selection.append(phrase.id) }
                } label: {
                    HStack {
                        VStack(alignment: .leading, spacing: 4) {
                            Text(phrase.text).font(.body.weight(.semibold)).foregroundStyle(ArticoTheme.ink)
                            Text(phrase.sectionLabel.text(learning.language)).font(.footnote).foregroundStyle(ArticoTheme.muted)
                        }
                        Spacer()
                        Image(systemName: selection.contains(phrase.id) ? "checkmark.circle.fill" : "circle")
                            .accessibilityHidden(true)
                    }.frame(minHeight: 44)
                }
                .buttonStyle(.plain)
                .accessibilityAddTraits(selection.contains(phrase.id) ? .isSelected : [])
            }
            .navigationTitle(learning.text("Choose expressions", "表現を選ぶ")).inlineTitle()
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button(learning.text("Cancel", "キャンセル")) { dismiss() }
                }
                ToolbarItem(placement: .confirmationAction) {
                    Button(learning.text("Save", "保存")) { save(selection, false); dismiss() }
                }
            }
            .safeAreaInset(edge: .bottom) {
                Button(learning.text("Practice \(selection.count) expressions", "\(selection.count)件の表現を練習")) {
                    save(selection, true)
                    dismiss()
                }
                .buttonStyle(PrimaryButton())
                .disabled(selection.isEmpty)
                .padding(14).background(.bar)
            }
        }.presentationDragIndicator(.visible)
    }
}

private struct SituationCheck: View {
    @Environment(LearningStore.self) private var learning
    @Environment(AudioController.self) private var audio
    let questions: [SocialQuestion]
    let recordings: RecordingIndex
    @State private var index = 0
    @State private var answers: [String: Int] = [:]
    @State private var finished = false
    @State private var opened = false

    var body: some View {
        if !questions.isEmpty {
            ArticoCard {
                VStack(alignment: .leading, spacing: 13) {
                    Text(learning.text("Situation check", "場面に合う表現")).font(.title2.weight(.semibold))
                        .accessibilityAddTraits(.isHeader)
                    if finished {
                        Text(learning.text("You reviewed \(questions.count) situations.", "\(questions.count)つの場面を確認しました。"))
                        Button(learning.text("Try again", "もう一度")) { answers = [:]; index = 0; finished = false }
                            .buttonStyle(.bordered)
                    } else if opened {
                        questionView(questions[index])
                    } else {
                        Text(learning.text("Choose a reply that fits the situation.", "場面に合う返答を選びましょう。")).foregroundStyle(ArticoTheme.muted)
                        Button(learning.text("Start situation check", "場面の確認を始める")) { opened = true }
                            .buttonStyle(.bordered).accessibilityIdentifier("start-situations")
                    }
                }
            }
        }
    }

    private func questionView(_ question: SocialQuestion) -> some View {
        VStack(alignment: .leading, spacing: 9) {
            Kicker(text: "\(index + 1) / \(questions.count)")
            HStack(alignment: .top) {
                Text(question.prompt.text(learning.language)).font(.headline)
                    .frame(maxWidth: .infinity, alignment: .leading)
                ClipButton(source: recordings.clips["quiz-" + question.id]?.source,
                           title: question.prompt.text(learning.language), identity: "quiz-" + question.id)
            }
            ForEach(Array(question.options.enumerated()), id: \.offset) { option, text in
                let chosen = answers[question.id]
                let correct = option == question.correctIndex
                Button {
                    answers[question.id] = option
                } label: {
                    HStack(alignment: .top, spacing: 8) {
                        Image(systemName: chosen == nil ? "circle" : correct ? "checkmark.circle.fill"
                              : chosen == option ? "xmark.circle.fill" : "circle")
                            .accessibilityHidden(true)
                        Text(text).fixedSize(horizontal: false, vertical: true)
                        Spacer(minLength: 0)
                    }
                    .padding(10)
                    .frame(minHeight: 44)
                    .foregroundStyle(ArticoTheme.ink)
                    .background(chosen != nil && correct ? ArticoTheme.sage
                                : chosen == option ? ArticoTheme.yellow : ArticoTheme.paper,
                                in: RoundedRectangle(cornerRadius: 11))
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .disabled(chosen != nil)
                .accessibilityValue(chosen != nil && correct ? learning.text("Best reply", "最適な返答") : "")
                .accessibilityIdentifier("scenario-option-\(option)")
            }
            if answers[question.id] != nil {
                Text(question.explanation.text(learning.language))
                    .font(.subheadline).foregroundStyle(ArticoTheme.muted).accessibilityIdentifier("scenario-feedback")
                Button(index + 1 == questions.count ? learning.text("Finish check", "確認を終える") : learning.text("Next situation", "次の場面")) {
                    audio.stop()
                    if index + 1 < questions.count { index += 1 } else { finished = true }
                }.buttonStyle(.bordered)
            }
        }
    }
}
