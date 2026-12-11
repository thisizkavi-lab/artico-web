import XCTest
@testable import ArticoCore

final class CourseTests: XCTestCase {
    func testFoundationLessonsDecodeInBothLanguages() throws {
        let manifest = try CourseResources.manifest()
        let orientation = manifest.lessons.filter { $0.stage == "orientation" }
        XCTAssertEqual(orientation.map(\.id), ["orientation", "how-it-works", "letters", "write", "sounds", "tongue-intro"])
        for language in ExplanationLanguage.allCases {
            for summary in orientation {
                let lesson = try CourseResources.lesson(summary.id, language: language)
                XCTAssertFalse(lesson.title.isEmpty, summary.id)
                XCTAssertFalse(lesson.study.isEmpty, summary.id)
            }
        }
        XCTAssertFalse(try CourseResources.ipa().flatMap(\.sounds).isEmpty)
    }

    func testEverySocialLessonAndSceneHasPlayableAssets() throws {
        let catalog = try CourseResources.socialCatalog()
        let search = try CourseResources.socialSearch()
        XCTAssertEqual(catalog.units.count, 5)
        XCTAssertEqual(catalog.units.flatMap(\.subunits).count, 35)
        let titles = catalog.units.flatMap(\.subunits).flatMap(\.lessons)
        XCTAssertEqual(titles.count, 145)
        XCTAssertEqual(search.count, titles.count)
        XCTAssertEqual(Set(titles.map(\.id)), Set(1...145))
        var scenes = 0

        for summary in titles {
            let content = try CourseResources.socialLesson(summary.id)
            let lesson = content.lesson
            let recordings = content.recordings
            XCTAssertEqual(lesson.id, summary.lessonID)
            XCTAssertTrue(recordings.complete)
            XCTAssertFalse(lesson.practicePhrases.isEmpty)
            XCTAssertEqual(Set(lesson.practicePhrases.map(\.id)).count, lesson.practicePhrases.count)
            for phrase in lesson.practicePhrases {
                let clip = try XCTUnwrap(recordings.clips["practice-" + phrase.id])
                XCTAssertNotNil(CourseResources.audio(clip.source), phrase.id)
            }
            for item in lesson.situationalQuestions {
                XCTAssertTrue(item.options.indices.contains(item.correctIndex))
                let clip = try XCTUnwrap(recordings.clips["quiz-" + item.id])
                XCTAssertNotNil(CourseResources.audio(clip.source), item.id)
            }
            for block in lesson.sections.flatMap(\.blocks) where block.kind == .conversation {
                let scene = try XCTUnwrap(recordings.scenes[block.id])
                XCTAssertGreaterThan(scene.duration, 0)
                let lines = block.isEmail ? (block.emails ?? []).map(\.id) : (block.turns ?? []).map(\.id)
                XCTAssertEqual(lines, scene.lines)
                XCTAssertEqual(lines, scene.turns.map(\.turnId))
                for line in lines {
                    let clip = try XCTUnwrap(recordings.clips[line])
                    XCTAssertNotNil(CourseResources.audio(clip.source), line)
                }
                scenes += 1
            }
            for clip in recordings.clips.values {
                XCTAssertNotNil(CourseResources.audio(clip.source))
            }
        }
        XCTAssertEqual(scenes, 290)
    }

    func testVocabularyContainsAllTopicsAndPreservesAlternateReadings() throws {
        let topics = try CourseResources.vocabularyCatalog()
        XCTAssertEqual(topics.map(\.id), Array(1...78))
        for topic in topics {
            let lesson = try CourseResources.vocabulary(topic.id)
            let entries = lesson.groups.flatMap(\.entries)
            XCTAssertFalse(entries.isEmpty)
            XCTAssertEqual(entries.count, topic.count)
            XCTAssertEqual(Set(entries.map(\.id)).count, entries.count)
            for entry in entries { XCTAssertNotNil(CourseResources.audio(entry.source), entry.label) }
        }
        let morning = try XCTUnwrap(CourseResources.vocabulary(3).groups.flatMap(\.entries).first { $0.label == "morning / in the morning" })
        XCTAssertNotNil(CourseResources.audio(morning.source))
        XCTAssertTrue(try CourseResources.vocabulary(4).groups.flatMap(\.entries).contains {
            $0.label == "take a bath / have a bath (also common in UK)"
        })
    }

    func testLessonNeighborsGoFromOrientationToFinalSocialChapter() throws {
        let manifest = try CourseResources.manifest()
        XCTAssertEqual(manifest.lessons.count, 151)
        XCTAssertEqual(Set(manifest.lessons.map(\.id)).count, 151)
        XCTAssertNil(manifest.adjacent(to: "orientation", offset: -1))
        XCTAssertEqual(manifest.adjacent(to: "how-it-works", offset: 1)?.id, "letters")
        XCTAssertEqual(manifest.adjacent(to: "tongue-intro", offset: 1)?.id, "01")
        XCTAssertEqual(manifest.adjacent(to: "01", offset: -1)?.id, "tongue-intro")
        XCTAssertNil(manifest.adjacent(to: "145", offset: 1))
        XCTAssertEqual(manifest.adjacent(to: "144", offset: 1)?.id, "145")
    }

    func testTongueTwistersKeepFullChoppedAndTransferRecordings() throws {
        let twisters = try CourseResources.twisters()
        XCTAssertEqual(twisters.count, 24)
        for item in twisters {
            XCTAssertNotNil(CourseResources.audio(item.audio))
            XCTAssertNotNil(CourseResources.audio(item.naturalAudio))
            XCTAssertEqual(item.buildSteps.count, item.chunkAudio.compactMap { $0 }.count)
            XCTAssertEqual(item.transfer.count, item.transferAudio.count)
            for source in item.chunkAudio.compactMap({ $0 }) + item.focus.map(\.audio) + item.transferAudio {
                XCTAssertNotNil(CourseResources.audio(source), source)
            }
        }
    }

    func testFinitePracticePreservesOrderAndDoesNotChangeSelection() {
        var session = PracticeSession()
        session.selectedIDs = ["c"]
        session.start(["b", "a", "b", "missing"], validIDs: ["a", "b", "c"])
        XCTAssertEqual(session.queue, ["b", "a"])
        XCTAssertEqual(session.selectedIDs, ["c"])
        session.previous()
        XCTAssertEqual(session.index, 0)
        session.next()
        XCTAssertEqual(session.currentID, "a")
        session.next()
        XCTAssertTrue(session.completed)
        XCTAssertEqual(session.currentID, "a")
    }

    func testReconcileKeepsCurrentItemAndAnExplicitlyEmptySelection() {
        var session = PracticeSession()
        session.selectedIDs = []
        session.start(["old", "b", "c"], validIDs: ["old", "b", "c"])
        session.next()
        session.reconcile(validIDs: ["b", "c"])
        XCTAssertEqual(session.currentID, "b")
        XCTAssertEqual(session.selectedIDs, [])
    }

    @MainActor func testProgressRoundTripAndCorruptRecovery() throws {
        let dir = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString)
        defer { try? FileManager.default.removeItem(at: dir) }
        let url = dir.appendingPathComponent("progress.json")
        let store = LearningStore(fileURL: url)
        XCTAssertEqual(store.language, .japanese)
        store.setLanguage(.english)
        store.visit("01", mode: .practice)
        store.setNote("Morning", id: "01-q1")
        store.toggleSaved("hello")
        store.setCompleted("01", completed: true)
        store.updateSession("01") { session in
            session.selectedIDs = []
            session.start(["hi"], validIDs: ["hi"])
            session.ratings["hi"] = .familiar
            session.next()
        }
        let restored = LearningStore(fileURL: url)
        XCTAssertEqual(restored.language, .english)
        XCTAssertEqual(restored.state.lastMode, .practice)
        XCTAssertEqual(restored.state.notes["01-q1"], "Morning")
        XCTAssertTrue(restored.state.savedPhrases.contains("hello"))
        XCTAssertTrue(restored.session(for: "01").completed)
        XCTAssertEqual(restored.session(for: "01").selectedIDs, [])
        try Data("broken".utf8).write(to: url)
        let recovered = LearningStore(fileURL: url)
        XCTAssertTrue(recovered.recoveryNotice)
        XCTAssertTrue(try FileManager.default.contentsOfDirectory(atPath: dir.path).contains { $0.contains("recovery-") })
    }
}
