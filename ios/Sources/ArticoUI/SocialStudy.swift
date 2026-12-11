import SwiftUI
import ArticoCore

struct SocialStudyBlock: View {
    @Environment(LearningStore.self) private var learning
    let block: SocialBlock
    let recordings: RecordingIndex
    let lesson: Int

    var body: some View {
        switch block.kind {
        case .conversation: SceneCard(block: block, recordings: recordings, lesson: lesson)
        case .exchange: exchange(block)
        case .vocabulary: vocabulary(block)
        }
    }

    private func exchange(_ block: SocialBlock) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            Text(block.title.text(learning.language)).font(.headline).accessibilityAddTraits(.isHeader)
            ForEach(block.clusters ?? []) { cluster in
                ArticoCard {
                    VStack(alignment: .leading, spacing: 12) {
                        Text(cluster.situation.text(learning.language)).font(.headline)
                        phraseGroup(cluster.promptRole, phrases: cluster.prompts)
                        phraseGroup(cluster.replyRole, phrases: cluster.replies)
                        if let tip = cluster.tip { tipText(tip) }
                    }
                }
            }
            if let words = block.inlineVocab, !words.isEmpty {
                DisclosureGroup(learning.text("Words from this scene", "場面の語彙")) {
                    VStack(spacing: 10) { ForEach(words) { word in wordRow(word) } }.padding(.top, 10)
                }
            }
            if let note = block.note { tipText(note) }
        }
    }

    @ViewBuilder private func phraseGroup(_ name: LocalizedText?, phrases: [SocialPhrase]) -> some View {
        if !phrases.isEmpty {
            VStack(alignment: .leading, spacing: 4) {
                if let name { Kicker(text: name.text(learning.language)) }
                ForEach(phrases) { phrase in
                    HStack(alignment: .top, spacing: 5) {
                        VStack(alignment: .leading, spacing: 4) {
                            if let tag = phrase.tag {
                                Text(tag.text(learning.language)).font(.caption.weight(.medium))
                                    .foregroundStyle(ArticoTheme.muted)
                            }
                            Text(phrase.en).font(.body.weight(.semibold)).fixedSize(horizontal: false, vertical: true)
                            if learning.language == .japanese, let meaning = phrase.meaning {
                                Text(meaning.text(learning.language)).font(.subheadline).foregroundStyle(ArticoTheme.muted)
                            }
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)
                        ClipButton(source: recordings.clips[phrase.id]?.source, title: phrase.en, identity: phrase.id)
                        SaveExpressionButton(id: phrase.id)
                    }
                    .padding(.vertical, 5)
                }
            }
        }
    }

    private func vocabulary(_ block: SocialBlock) -> some View {
        VStack(alignment: .leading, spacing: 9) {
            Text(block.title.text(learning.language)).font(.headline).accessibilityAddTraits(.isHeader)
            ForEach(block.groups ?? []) { group in
                DisclosureGroup(group.title.text(learning.language)) {
                    VStack(spacing: 10) {
                        ForEach(group.items) { word in wordRow(word) }
                    }.padding(.top, 10)
                }
                .padding(14)
                .background(ArticoTheme.surface, in: RoundedRectangle(cornerRadius: 15))
            }
            if let note = block.note { tipText(note) }
        }
    }

    private func wordRow(_ word: SocialVocabItem) -> some View {
        VStack(alignment: .leading, spacing: 7) {
            HStack {
                VStack(alignment: .leading, spacing: 4) {
                    Text(word.en).font(.headline)
                    Text(word.meaning.text(learning.language)).font(.subheadline).foregroundStyle(ArticoTheme.muted)
                }.frame(maxWidth: .infinity, alignment: .leading)
                ClipButton(source: recordings.clips[word.id + "-word"]?.source, title: word.en, identity: word.id + "-word")
            }
            if let example = word.example {
                HStack {
                    highlighted(example, [word.exampleUnderline].compactMap { $0 })
                        .font(.subheadline)
                        .frame(maxWidth: .infinity, alignment: .leading)
                    ClipButton(source: recordings.clips[word.id + "-example"]?.source, title: example, identity: word.id + "-example")
                }
            }
            if let note = word.usageNote { tipText(note) }
        }.padding(10)
    }

    private func tipText(_ tip: LocalizedText) -> some View {
        Text(tip.text(learning.language)).font(.footnote).foregroundStyle(ArticoTheme.muted)
            .lineSpacing(3).fixedSize(horizontal: false, vertical: true)
    }
}

private struct SceneCard: View {
    @Environment(LearningStore.self) private var learning
    @Environment(AudioController.self) private var audio
    let block: SocialBlock
    let recordings: RecordingIndex
    let lesson: Int
    @State private var showMeanings = false

    private var playback: [PlaybackLine] {
        guard let scene = recordings.scenes[block.id] else { return [] }
        return scene.turns.compactMap { turn in
            guard let clip = recordings.clips[turn.turnId] else { return nil }
            return PlaybackLine(id: turn.turnId, source: clip.source, title: block.title.text(learning.language), gap: scene.gap(after: turn))
        }
    }

    private var running: Bool { audio.activeID == block.id && audio.playing }

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            sceneHeader
            if block.isEmail {
                ForEach(block.emails ?? []) { email in emailRow(email) }
            } else {
                ForEach(block.turns ?? []) { turn in turnRow(turn) }
            }
            if let note = block.note ?? block.reassurance {
                Text(note.text(learning.language)).font(.footnote).lineSpacing(3).foregroundStyle(ArticoTheme.muted)
            }
        }
        .padding(15)
        .background(ArticoTheme.sage.opacity(0.56), in: RoundedRectangle(cornerRadius: 20))
        .accessibilityElement(children: .contain)
        .accessibilityIdentifier("scene-\(block.id)")
    }

    private var sceneHeader: some View {
        VStack(alignment: .leading, spacing: 10) {
            if lesson == 1 {
                CourseArtwork(name: block.id.hasSuffix("-1") ? "greetings.png" : "reunion.png")
                    .frame(maxWidth: .infinity, maxHeight: 150)
            }
            if let storyPart = block.storyPart {
                Kicker(text: storyPart.text(learning.language))
            }
            Text(block.title.text(learning.language)).font(.title3.weight(.semibold))
                .accessibilityAddTraits(.isHeader)
            if let setting = block.setting {
                Text(setting.text(learning.language)).font(.subheadline).foregroundStyle(ArticoTheme.muted).lineSpacing(4)
            }
            if !playback.isEmpty {
                Button { audio.playSequence(playback, identity: block.id) } label: {
                    Label(
                        running ? learning.text("Pause", "一時停止") : learning.text("Play conversation", "会話を再生"),
                        systemImage: running ? "pause.fill" : "play.fill"
                    )
                }
                .buttonStyle(PrimaryButton())
                .accessibilityIdentifier("play-scene-\(block.id)")
            }
            if learning.language == .japanese {
                Button {
                    showMeanings.toggle()
                } label: {
                    Label(showMeanings ? "日本語訳を隠す" : "日本語訳を表示", systemImage: "character.bubble")
                        .font(.footnote.weight(.semibold)).frame(minHeight: 44)
                }.buttonStyle(.plain).foregroundStyle(ArticoTheme.blue)
            }
        }.padding(.bottom, 3)
    }

    private func turnRow(_ turn: SocialTurn) -> some View {
        let active = audio.playing && audio.activeLine == turn.id
        return HStack(alignment: .top, spacing: 9) {
            Text(turn.who.prefix(1).uppercased())
                .font(.caption.weight(.bold))
                .frame(width: 28, height: 28)
                .background(turn.side == "left" ? ArticoTheme.sage : ArticoTheme.lilac, in: Circle())
                .accessibilityHidden(true)
            VStack(alignment: .leading, spacing: 5) {
                Text(turn.who).font(.caption.weight(.semibold)).foregroundStyle(ArticoTheme.muted)
                highlighted(turn.en, turn.highlights ?? []).font(.body)
                    .fixedSize(horizontal: false, vertical: true)
                if showMeanings, let meaning = turn.meaning {
                    Text(meaning.text(learning.language)).font(.subheadline).foregroundStyle(ArticoTheme.muted)
                }
            }.frame(maxWidth: .infinity, alignment: .leading)
            ClipButton(source: recordings.clips[turn.id]?.source, title: turn.en, identity: turn.id)
        }
        .padding(10)
        .background(active ? ArticoTheme.blueWash : ArticoTheme.surface, in: RoundedRectangle(cornerRadius: 14))
        .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(active ? ArticoTheme.blue : Color.clear))
    }

    private func emailRow(_ email: SocialEmail) -> some View {
        let active = audio.playing && audio.activeLine == email.id
        return ArticoCard(color: active ? ArticoTheme.blueWash : ArticoTheme.surface) {
            VStack(alignment: .leading, spacing: 8) {
                Text(email.to.map { "\(email.from) → \($0)" } ?? email.from)
                    .font(.caption.weight(.semibold)).foregroundStyle(ArticoTheme.muted)
                Text(email.subject).font(.headline)
                highlighted(email.body, email.highlights ?? []).font(.subheadline)
                ClipButton(source: recordings.clips[email.id]?.source, title: email.subject, identity: email.id)
                if showMeanings, let meaning = email.meaning {
                    Text(meaning.text(learning.language)).font(.subheadline).foregroundStyle(ArticoTheme.muted)
                }
            }
        }
    }
}

private func highlighted(_ text: String, _ segments: [String]) -> Text {
    var styled = AttributedString(text)
    for segment in segments where !segment.isEmpty {
        if let range = styled.range(of: segment, options: .caseInsensitive) {
            styled[range].inlinePresentationIntent = .stronglyEmphasized
        }
    }
    return Text(styled)
}
