import Foundation

public struct LocalizedText: Decodable, Sendable {
    public let english: String?
    public let japanese: String?

    public init(from decoder: Decoder) throws {
        let value = try decoder.singleValueContainer()
        if let plain = try? value.decode(String.self) {
            english = plain
            japanese = nil
        } else {
            let translations = try value.decode([String: String].self)
            english = translations["en"]
            japanese = translations["ja"]
        }
    }

    public func text(_ language: ExplanationLanguage, fallback: String = "") -> String {
        if language == .japanese, let japanese, !japanese.isEmpty { return japanese }
        return english ?? japanese ?? fallback
    }
}

public struct SocialCatalog: Decodable, Sendable {
    public let totalLessons: Int
    public let totalPhrases: Int
    public let units: [SocialUnit]
}

public struct SocialUnit: Decodable, Identifiable, Sendable {
    public let roman: String
    public let title: String
    public let localizedTitle: LocalizedText?
    public let summary: String
    public let localizedSummary: LocalizedText?
    public let subunits: [SocialSubunit]
    public var id: String { roman }
    public var lessonCount: Int { subunits.reduce(0) { $0 + $1.lessons.count } }
}

public struct SocialSubunit: Decodable, Identifiable, Sendable {
    public let letter: String
    public let title: String
    public let localizedTitle: LocalizedText?
    public let canDo: String
    public let localizedCanDo: LocalizedText?
    public let lessons: [SocialSummary]
    public var id: String { letter }
}

public struct SocialSummary: Decodable, Identifiable, Sendable {
    public let lessonNumber: Int
    public let title: String
    public let localizedTitle: LocalizedText?
    public let goal: String
    public let localizedGoal: LocalizedText?
    public let phraseCount: Int
    public var id: Int { lessonNumber }
    public var lessonID: String { Self.lessonID(lessonNumber) }
    public static func lessonID(_ number: Int) -> String { String(format: "%02d", number) }
}

public struct SocialSearchEntry: Decodable, Identifiable, Sendable {
    public let lessonNumber: Int
    public let lessonTitle: String
    public let localizedTitle: LocalizedText?
    public let sectionTitles: [String]
    public let localizedSectionTitles: [LocalizedText]?
    public let samplePhrases: [String]
    public var id: Int { lessonNumber }
    public var lessonID: String { SocialSummary.lessonID(lessonNumber) }
    public func matches(_ query: String) -> Bool {
        ([lessonTitle, localizedTitle?.japanese ?? "", String(lessonNumber)] + sectionTitles
            + (localizedSectionTitles ?? []).compactMap(\.japanese) + samplePhrases)
            .contains { $0.localizedCaseInsensitiveContains(query) }
    }
}

public struct SocialLesson: Decodable, Sendable {
    public let lessonNumber: Int
    public let title: String
    public let localizedTitle: LocalizedText?
    public let unitRoman: String
    public let subunitTitle: String
    public let localizedSubunitTitle: LocalizedText?
    public let goal: LocalizedText
    public let sectionZero: SocialIntroduction
    public let sections: [SocialSection]
    public let practicePhrases: [SocialPracticePhrase]
    public let situationalQuestions: [SocialQuestion]
    public var id: String { SocialSummary.lessonID(lessonNumber) }
}

public struct SocialIntroduction: Decodable, Sendable {
    public let title: LocalizedText
    public let paragraphs: [LocalizedText]
    public let reassurance: LocalizedText?
}

public struct SocialSection: Decodable, Identifiable, Sendable {
    public let id: String
    public let title: LocalizedText
    public let shortTitle: LocalizedText
    public let lead: LocalizedText
    public let accent: String
    public let blocks: [SocialBlock]
}

public struct SocialBlock: Decodable, Identifiable, Sendable {
    public enum Kind: String, Decodable, Sendable {
        case exchange = "phrase-clusters", conversation, vocabulary = "vocab-prep"
    }
    public let id: String
    public let kind: Kind
    public let title: LocalizedText
    public let storyPart: LocalizedText?
    public let setting: LocalizedText?
    public let scene: String?
    public let note: LocalizedText?
    public let reassurance: LocalizedText?
    public let clusters: [PhraseCluster]?
    public let inlineVocab: [SocialVocabItem]?
    public let turns: [SocialTurn]?
    public let emails: [SocialEmail]?
    public let groups: [SocialVocabGroup]?
    public var isEmail: Bool { !(emails ?? []).isEmpty }
}

public struct PhraseCluster: Decodable, Identifiable, Sendable {
    public let id: String
    public let situation: LocalizedText
    public let promptRole: LocalizedText?
    public let replyRole: LocalizedText?
    public let prompts: [SocialPhrase]
    public let replies: [SocialPhrase]
    public let tip: LocalizedText?
}

public struct SocialPhrase: Decodable, Identifiable, Sendable {
    public let id: String
    public let en: String
    public let meaning: LocalizedText?
    public let tag: LocalizedText?
}

public struct SocialTurn: Decodable, Identifiable, Sendable {
    public let id: String
    public let who: String
    public let avatar: String?
    public let side: String
    public let en: String
    public let highlights: [String]?
    public let meaning: LocalizedText?
}

public struct SocialEmail: Decodable, Identifiable, Sendable {
    public let id: String
    public let from: String
    public let to: String?
    public let subject: String
    public let body: String
    public let highlights: [String]?
    public let meaning: LocalizedText?
}

public struct SocialVocabGroup: Decodable, Identifiable, Sendable {
    public let id: String
    public let title: LocalizedText
    public let items: [SocialVocabItem]
}

public struct SocialVocabItem: Decodable, Identifiable, Sendable {
    public let id: String
    public let en: String
    public let meaning: LocalizedText
    public let shortGloss: LocalizedText?
    public let usageNote: LocalizedText?
    public let example: String?
    public let exampleUnderline: String?
}

public struct SocialPracticePhrase: Decodable, Identifiable, Sendable {
    public struct Reply: Decodable, Sendable { public let en: String }

    public let id: String
    public let en: String
    public let practiceKind: String?
    public let vocabWord: String?
    public let vocabShortGloss: LocalizedText?
    public let sectionLabel: LocalizedText
    public let contextCue: LocalizedText
    public let meaning: LocalizedText?
    public let isCoreStarter: Bool
    public let coupledReply: Reply?
    public var text: String { practiceKind == "vocab" ? (vocabWord ?? en) : en }
}

public struct SocialQuestion: Decodable, Identifiable, Sendable {
    public let id: String
    public let prompt: LocalizedText
    public let options: [String]
    public let correctIndex: Int
    public let explanation: LocalizedText
}

public struct Recording: Decodable, Sendable {
    public let transcript: String
    public let asset: String
    public let seconds: Double
    public var source: String { "course/" + asset }

    public init(from decoder: Decoder) throws {
        var fields = try decoder.unkeyedContainer()
        transcript = try fields.decode(String.self)
        asset = try fields.decode(String.self)
        seconds = try fields.decode(Double.self)
    }
}

public struct RecordingIndex: Decodable, Sendable {
    public let complete: Bool
    public let clips: [String: Recording]
    public let scenes: [String: RecordedScene]
}

public struct RecordedScene: Decodable, Sendable {
    public let sampleRate: Double
    public let frames: Int
    public let lines: [String]
    public let turns: [RecordedTurn]
    public var duration: Double { Double(frames) / sampleRate }

    public func gap(after turn: RecordedTurn) -> Double { Double(turn.gapAfterFrames) / sampleRate }
}

public struct RecordedTurn: Decodable, Sendable {
    public let turnId: String
    public let startFrame: Int
    public let endFrame: Int
    public let gapAfterFrames: Int
}

public struct SocialLessonContent: Sendable {
    public let lesson: SocialLesson
    public let recordings: RecordingIndex
}

public struct VocabularyTopic: Decodable, Identifiable, Sendable {
    public let id: Int
    public let title: LocalizedText
    public let count: Int
}

public struct VocabularyLesson: Decodable, Identifiable, Sendable {
    public let id: Int
    public let title: LocalizedText
    public let groups: [VocabularyGroup]
    public let source: String?
}

public struct VocabularyGroup: Decodable, Identifiable, Sendable {
    public let id: String
    public let title: LocalizedText
    public let entries: [VocabularyEntry]
    public let note: LocalizedText?
    public let source: String?
}

public struct VocabularyEntry: Decodable, Identifiable, Sendable {
    public let id: String
    public let label: String
    public let ja: String?
    public let note: String?
    public let cue: String?
    public let source: String
}

public struct IPASoundGroup: Decodable, Identifiable, Sendable {
    public let id: String
    public let title: LocalizedText
    public let sounds: [IPASound]
}

public struct IPASound: Decodable, Identifiable, Sendable {
    public let ipa: String
    public let cue: LocalizedText
    public let words: [String]
    public var id: String { ipa }
}
