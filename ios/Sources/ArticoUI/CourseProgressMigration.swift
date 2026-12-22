#if os(iOS)
import Foundation
import ArticoCore

@MainActor
enum CourseProgressMigration {
    private static let checkedKey = "artico.ios.migrationChecked.v1"

    static func script() -> String {
        if UserDefaults.standard.bool(forKey: checkedKey) { return "" }
        let url = LearningStore.defaultURL
        guard FileManager.default.fileExists(atPath: url.path) else {
            UserDefaults.standard.set(true, forKey: checkedKey)
            return ""
        }
        guard let data = try? Data(contentsOf: url),
              let previous = try? JSONDecoder().decode(LearningState.self, from: data) else { return "" }
        let numeric = previous.visitedLessons.compactMap(Int.init).filter { (1...145).contains($0) }
        let completed = previous.sessions.compactMap { id, session in session.completed ? Int(id) : nil }
        let selections = previous.sessions.reduce(into: [String: [String]]()) { values, entry in
            if let number = Int(entry.key), let selected = entry.value.selectedIDs { values[String(number)] = selected }
        }
        let ratings = previous.sessions.values.reduce(into: [String: String]()) { result, session in
            for (id, rating) in session.ratings {
                switch rating {
                case .needsWork: result[id] = "needs-work"
                case .practicing: result[id] = "practicing"
                case .familiar: result[id] = "comfortable"
                }
            }
        }
        let social: [String: Any] = [
            "supportLang": previous.language.rawValue,
            "visitedLessons": numeric,
            "practicedLessons": completed,
            "lastLesson": numeric.first as Any? ?? NSNull(),
            "savedPhraseIds": Array(previous.savedPhrases).sorted(),
            "phraseRatings": ratings,
            "practiceSelectedByLesson": selections,
        ]
        let last = previous.lastLesson.map {
            (Int($0) == nil ? "/foundation/" : "/lesson/") + $0 + "/" + previous.lastMode.rawValue
        }
        let notes = Dictionary(uniqueKeysWithValues: previous.notes.compactMap { id, note in
            id.hasPrefix("reflection-") ? ("foundation-" + id.dropFirst("reflection-".count), note) : nil
        })
        let learning: [String: Any] = [
            "version": 1, "last": last as Any? ?? NSNull(),
            "lastPractice": previous.lastMode == .practice ? (last as Any? ?? NSNull()) : NSNull(),
            "responses": notes,
            "saved": Array(previous.savedPhrases).sorted(),
            "savedDetails": savedDetails(for: previous.savedPhrases),
        ]
        let fields: [String: Any] = [
            "artico.web.chapter34-inserted.v1": "1",
            "artico.web.learning.v1": learning,
            "artico-web-en:v5": social,
            "artico.explanation-language.v1": previous.language.rawValue,
        ]
        guard let encoded = try? JSONSerialization.data(withJSONObject: fields),
              let encodedText = String(data: encoded, encoding: .utf8) else { return "" }
        return """
        try {
          const fields = \(encodedText);
          for (const [key, value] of Object.entries(fields)) {
            if (localStorage.getItem(key) === null)
              localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
          }
        } catch {}
        """
    }

    private static func savedDetails(for saved: Set<String>) -> [String: [String: String]] {
        let ids = saved.filter { $0.hasPrefix("l") }
        let numbers = Set(ids.compactMap { Int($0.dropFirst().prefix(while: \.isNumber)) })
        var details: [String: [String: String]] = [:]
        for number in numbers where (1...145).contains(number) {
            guard let lesson = try? CourseResources.socialLesson(number).lesson else { continue }
            func record(_ id: String, _ english: String, _ meaning: LocalizedText?) {
                guard saved.contains(id) else { return }
                details[id] = ["id": id, "en": english, "ja": meaning?.japanese ?? "", "chapter": String(number)]
            }
            for phrase in lesson.practicePhrases { record(phrase.id, phrase.text, phrase.meaning) }
            for block in lesson.sections.lazy.flatMap(\.blocks) {
                for cluster in block.clusters ?? [] {
                    for phrase in cluster.prompts + cluster.replies { record(phrase.id, phrase.en, phrase.meaning) }
                }
                for turn in block.turns ?? [] { record(turn.id, turn.en, turn.meaning) }
            }
        }
        return details
    }
}
#endif
