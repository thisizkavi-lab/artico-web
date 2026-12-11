import SwiftUI
import ArticoCore

struct AlphabetBoard: View {
    @Environment(LearningStore.self) private var learning
    @Environment(AudioController.self) private var audio
    @State private var selected: String?
    private let letters = Array("ABCDEFGHIJKLMNOPQRSTUVWXYZ").map(String.init)

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            LazyVGrid(columns: [GridItem(.adaptive(minimum: 58), spacing: 9)], spacing: 9) {
                ForEach(letters, id: \.self) { letter in
                    Button {
                        selected = letter
                        audio.speakLetter(letter)
                    } label: {
                        Text("\(letter) \(letter.lowercased())")
                            .font(.title3.weight(.medium))
                            .frame(maxWidth: .infinity, minHeight: 52)
                            .background(selected == letter ? ArticoTheme.blueWash : ArticoTheme.surface, in: RoundedRectangle(cornerRadius: 12))
                            .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(ArticoTheme.line))
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel(learning.text("Hear the letter \(letter)", "\(letter)の名前を聞く"))
                }
            }
            Text(learning.text("Letter names use your device’s American English voice.", "文字の名前は端末のアメリカ英語音声で再生します。"))
                .font(.footnote).foregroundStyle(ArticoTheme.muted)
        }
    }
}

struct FoundationPracticeView: View {
    @Environment(LearningStore.self) private var learning
    let lesson: Lesson

    var body: some View {
        VStack(alignment: .leading, spacing: 17) {
            if let guidance = lesson.practiceGuidance, !guidance.isEmpty {
                DisclosureGroup(learning.text("How to practice", "練習の進め方")) {
                    VStack(alignment: .leading, spacing: 10) {
                        ForEach(guidance) { block in StudyBlockView(block: block, lesson: lesson, examples: false) }
                    }.padding(.top, 10)
                }
            }
            switch lesson.id {
            case "letters":
                Text(learning.text("Listen, then say the name.", "聞いてから、文字の名前を言いましょう。"))
                    .font(.title2.weight(.semibold))
                AlphabetBoard()
            case "write": LetterTracing()
            case "sounds": SoundGuide()
            case "tongue-intro": TwisterPracticeView()
            default:
                let prompt = lesson.id == "orientation"
                    ? learning.text("What would you like to do in English?", "英語で何ができるようになりたいですか？")
                    : learning.text("When will you make time for practice?", "いつ練習する時間を作りますか？")
                ReflectionNote(key: "reflection-\(lesson.id)", prompt: prompt)
            }
        }
    }
}

private struct ReflectionNote: View {
    @Environment(LearningStore.self) private var learning
    let key: String
    let prompt: String
    @State private var note = ""

    var body: some View {
        ArticoCard {
            VStack(alignment: .leading, spacing: 10) {
                Text(prompt).font(.headline)
                TextField(learning.text("Your note", "メモ"), text: $note, axis: .vertical)
                    .lineLimit(3...6)
                    .textFieldStyle(.roundedBorder)
                    .accessibilityIdentifier("orientation-note")
            }
        }
        .onAppear { note = learning.state.notes[key] ?? "" }
        .task(id: note) {
            do { try await Task.sleep(for: .milliseconds(350)) } catch { return }
            if learning.state.notes[key] != note { learning.setNote(note, id: key) }
        }
        .onDisappear {
            if learning.state.notes[key] != note { learning.setNote(note, id: key) }
        }
    }
}

struct LetterTracing: View {
    @Environment(LearningStore.self) private var learning
    @State private var letter = "A"
    @State private var upper = true
    @State private var strokes: [[CGPoint]] = []
    @State private var stroke: [CGPoint] = []

    var body: some View {
        ArticoCard {
            VStack(alignment: .leading, spacing: 12) {
                Text(learning.text("Trace the letter", "文字をなぞる")).font(.headline)
                HStack {
                    Picker(learning.text("Letter", "文字"), selection: $letter) {
                        ForEach(Array("ABCDEFGHIJKLMNOPQRSTUVWXYZ").map(String.init), id: \.self) { Text($0).tag($0) }
                    }
                    Spacer()
                    Picker(learning.text("Letter case", "大文字・小文字"), selection: $upper) {
                        Text("ABC").tag(true)
                        Text("abc").tag(false)
                    }.pickerStyle(.segmented).frame(maxWidth: 180)
                }
                ZStack {
                    Text(upper ? letter : letter.lowercased())
                        .font(.system(size: 120, design: .monospaced).weight(.medium))
                        .foregroundStyle(ArticoTheme.line)
                        .accessibilityHidden(true)
                    Canvas { context, _ in
                        for line in strokes + [stroke] where !line.isEmpty {
                            var path = Path()
                            path.addLines(line)
                            context.stroke(path, with: .color(ArticoTheme.blue),
                                           style: StrokeStyle(lineWidth: 4, lineCap: .round, lineJoin: .round))
                        }
                    }
                }
                .frame(height: 175)
                .frame(maxWidth: .infinity)
                .background(ArticoTheme.paper, in: RoundedRectangle(cornerRadius: 14))
                .contentShape(Rectangle())
                .gesture(DragGesture(minimumDistance: 0, coordinateSpace: .local)
                    .onChanged { event in stroke.append(event.location) }
                    .onEnded { _ in strokes.append(stroke); stroke = [] })
                .accessibilityLabel(learning.text("Drawing area for \(letter)", "\(letter)のなぞり書き領域"))
                Button(learning.text("Clear drawing", "書いた文字を消す")) { strokes = []; stroke = [] }
                    .buttonStyle(.bordered).disabled(strokes.isEmpty)
            }
        }
        .onChange(of: letter) { _, _ in strokes = []; stroke = [] }
        .onChange(of: upper) { _, _ in strokes = []; stroke = [] }
    }
}

struct SoundGuide: View {
    @Environment(LearningStore.self) private var learning
    @Environment(AudioController.self) private var audio
    @State private var groups: [IPASoundGroup] = []

    var body: some View {
        VStack(alignment: .leading, spacing: 9) {
            Text(learning.text("Choose a sound and listen to an example word.", "音を選び、例の単語を聞きましょう。"))
                .font(.subheadline).foregroundStyle(ArticoTheme.muted)
            ForEach(groups) { group in
                DisclosureGroup(group.title.text(learning.language)) {
                    VStack(alignment: .leading, spacing: 12) {
                        ForEach(group.sounds) { sound in
                            VStack(alignment: .leading, spacing: 4) {
                                Text("/\(sound.ipa)/").font(.headline)
                                Text(sound.cue.text(learning.language)).font(.footnote).foregroundStyle(ArticoTheme.muted)
                                ScrollView(.horizontal) {
                                    HStack(spacing: 8) {
                                        ForEach(sound.words, id: \.self) { word in
                                            let plain = word.replacingOccurrences(of: "[", with: "").replacingOccurrences(of: "]", with: "")
                                            Button {
                                                let filename = "ipa/" + plain.lowercased() + ".wav"
                                                if CourseResources.audio(filename) != nil { audio.play(filename, title: plain) }
                                                else { audio.pronounce(plain) }
                                            } label: {
                                                Label(plain, systemImage: "speaker.wave.2").font(.subheadline)
                                                    .frame(minHeight: 35)
                                            }.buttonStyle(.bordered)
                                        }
                                    }
                                }.scrollIndicators(.hidden)
                            }
                        }
                    }.padding(.top, 10)
                }.padding(14).background(ArticoTheme.surface, in: RoundedRectangle(cornerRadius: 14))
            }
        }
        .task { groups = (try? CourseResources.ipa()) ?? [] }
    }
}

struct TwisterReferenceView: View {
    let id: String
    var body: some View { TwisterCollection(initialID: id) }
}

struct TwisterCollection: View {
    @Environment(LearningStore.self) private var learning
    let initialID: String?
    @State private var items: [TongueTwister] = []
    @State private var level = 1

    init(initialID: String? = nil) { self.initialID = initialID }

    private var visible: [TongueTwister] {
        if let initialID { return items.filter { initialID == $0.id || initialID.hasSuffix($0.id) } }
        return items.filter { $0.level == level }
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 13) {
            if initialID == nil {
                Picker(learning.text("Level", "レベル"), selection: $level) {
                    ForEach(Array(Set(items.map(\.level))).sorted(), id: \.self) { value in
                        Text(learning.text("Level \(value)", "レベル\(value)")).tag(value)
                    }
                }.pickerStyle(.menu).accessibilityIdentifier("twister-level")
            }
            ForEach(visible) { item in
                ArticoCard {
                    VStack(alignment: .leading, spacing: 9) {
                        Text(item.title).font(.caption.weight(.semibold)).foregroundStyle(ArticoTheme.muted)
                        Text(item.phrase).font(.system(.title3, design: .serif).weight(.semibold))
                        if learning.language == .japanese { Text(item.meaningJa).font(.subheadline) }
                        Text(learning.text(item.guidance, item.tipJa)).font(.footnote).foregroundStyle(ArticoTheme.muted)
                        AudioControls(source: item.audio, phrase: item.phrase, identity: "twister-" + item.id)
                    }
                }
            }
        }.task { items = (try? CourseResources.twisters()) ?? [] }
    }
}

struct TwisterPracticeView: View {
    @Environment(LearningStore.self) private var learning
    @Environment(AudioController.self) private var audio
    @State private var items: [TongueTwister] = []
    @State private var choice = ""
    @State private var step = 0
    @State private var transfer = false

    var body: some View {
        VStack(alignment: .leading, spacing: 13) {
            Text(learning.text("Build the tongue twister", "早口言葉を少しずつ組み立てる")).font(.title2.weight(.semibold))
            Picker(learning.text("Sound exercise", "音の練習"), selection: $choice) {
                ForEach(items) { Text($0.title).tag($0.id) }
            }.pickerStyle(.menu).accessibilityIdentifier("twister-picker")
            if let item = items.first(where: { $0.id == choice }), !item.buildSteps.isEmpty {
                exercise(item)
            }
        }
        .task {
            items = (try? CourseResources.twisters()) ?? []
            let previous = learning.state.notes["twister-choice"]
            choice = items.first(where: { $0.id == previous })?.id ?? items.first?.id ?? ""
        }
        .onChange(of: choice) { _, new in
            step = 0
            transfer = false
            audio.stop()
            if !new.isEmpty { learning.setNote(new, id: "twister-choice") }
        }
        .onDisappear { audio.stop(); audio.repeatPhrase = false }
    }

    private func exercise(_ item: TongueTwister) -> some View {
        let index = min(step, item.buildSteps.count - 1)
        return VStack(alignment: .leading, spacing: 13) {
            if transfer {
                ArticoCard(color: ArticoTheme.blueWash) {
                    VStack(alignment: .leading, spacing: 9) {
                        Text(learning.text("Try it in everyday phrases", "日常の表現で試す")).font(.headline)
                        ForEach(Array(item.transfer.enumerated()), id: \.offset) { offset, text in
                            HStack {
                                Text(text).frame(maxWidth: .infinity, alignment: .leading)
                                ClipButton(source: item.transferAudio[offset], title: text, identity: "transfer-\(item.id)-\(offset)")
                            }
                        }
                        Button(learning.text("Start over", "最初から")) { audio.stop(); step = 0; transfer = false }
                            .buttonStyle(.bordered)
                    }
                }
            } else {
                ArticoCard {
                    VStack(alignment: .leading, spacing: 9) {
                        Kicker(text: learning.text("Step \(index + 1) of \(item.buildSteps.count)", "\(item.buildSteps.count)ステップ中 \(index + 1)"))
                        Text(item.buildSteps[index]).font(.system(.title2, design: .serif).weight(.semibold))
                        Text(learning.text(item.guidance, item.tipJa)).font(.subheadline).foregroundStyle(ArticoTheme.muted)
                        AudioControls(source: item.chunkAudio[index], phrase: item.buildSteps[index],
                                      identity: "twister-step-\(item.id)-\(index)")
                        if index + 1 == item.buildSteps.count {
                            HStack {
                                Text(learning.text("Natural speed", "自然な速さ"))
                                ClipButton(source: item.naturalAudio, title: item.phrase, identity: "twister-natural-\(item.id)")
                            }
                        }
                    }
                }
                if !item.focus.isEmpty {
                    DisclosureGroup(learning.text("Focus sounds", "注目する音")) {
                        ForEach(Array(item.focus.enumerated()), id: \.offset) { offset, focus in
                            HStack {
                                Text(focus.text)
                                Spacer()
                                ClipButton(source: focus.audio, title: focus.text, identity: "focus-\(item.id)-\(offset)")
                            }
                        }
                    }
                }
                DisclosureGroup(learning.text("Playback settings", "再生設定")) { AudioPracticeSettings().padding(.top, 10) }
                HStack(spacing: 8) {
                    Button { audio.stop(); step = max(0, step - 1) } label: {
                        Image(systemName: "arrow.left").frame(width: 42, height: 42)
                    }.buttonStyle(.bordered).disabled(index == 0)
                        .accessibilityLabel(learning.text("Previous chunk", "前の部分"))
                    Button(index + 1 == item.buildSteps.count ? learning.text("Try everyday phrases", "日常の表現で試す") : learning.text("Next chunk", "次の部分")) {
                        audio.stop()
                        if index + 1 == item.buildSteps.count { transfer = true } else { step += 1 }
                    }.buttonStyle(PrimaryButton()).accessibilityIdentifier("twister-next")
                }
            }
        }
    }
}

struct AudioPracticeSettings: View {
    @Environment(AudioController.self) private var audio
    @Environment(LearningStore.self) private var learning

    var body: some View {
        @Bindable var audio = audio
        VStack(alignment: .leading, spacing: 11) {
            Text(learning.text("Playback speed", "再生速度")).font(.subheadline.weight(.medium))
            Picker(learning.text("Playback speed", "再生速度"), selection: $audio.speed) {
                Text("0.75×").tag(Float(0.75))
                Text("1×").tag(Float(1))
                Text("1.1×").tag(Float(1.1))
            }.pickerStyle(.segmented)
            Toggle(learning.text("Repeat with a pause", "間をあけて繰り返す"), isOn: $audio.repeatPhrase)
            if audio.repeatPhrase {
                Slider(value: $audio.responsePause, in: 1...8, step: 1) {
                    Text(learning.text("Pause between repetitions", "繰り返しの間隔"))
                }
                Text(learning.text("\(Int(audio.responsePause)) seconds to speak", "話す時間 \(Int(audio.responsePause))秒"))
                    .font(.caption).foregroundStyle(ArticoTheme.muted)
            }
        }
    }
}
