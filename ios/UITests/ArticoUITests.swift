import XCTest

final class ArticoUITests: XCTestCase {
    private var app: XCUIApplication!
    private var testID = UUID().uuidString

    override func setUp() {
        super.setUp()
        continueAfterFailure = false
        testID = UUID().uuidString
    }

    private func launch(_ route: String = "/home", language: String? = "en") {
        app = XCUIApplication()
        app.launchArguments = ["--course-test-id", testID, "--course-start", route]
        if let language { app.launchArguments += ["--course-language", language] }
        app.launch()
        XCTAssertTrue(app.webViews.firstMatch.waitForExistence(timeout: 12))
    }

    private var course: XCUIElement { app.webViews.firstMatch }

    private func text(_ title: String) -> XCUIElement {
        course.staticTexts.matching(NSPredicate(format: "label CONTAINS[c] %@", title)).firstMatch
    }

    private func labeled(_ elements: XCUIElementQuery, _ title: String) -> XCUIElement {
        elements.matching(NSPredicate(format: "label CONTAINS[c] %@", title)).firstMatch
    }

    private func item(_ title: String) -> XCUIElement {
        labeled(course.descendants(matching: .any), title)
    }

    private func capture(_ name: String) {
        let item = XCTAttachment(screenshot: app.screenshot())
        item.name = name
        item.lifetime = .keepAlways
        add(item)
    }

    private func reveal(_ item: XCUIElement, swipes: Int = 9) {
        for _ in 0..<swipes {
            if item.exists && item.isHittable { return }
            course.swipeUp()
        }
        XCTAssertTrue(item.exists && item.isHittable, "Could not reach \(item)")
    }

    func testOriginalHomeArticleAndNativeTabs() {
        launch()
        XCTAssertTrue(text("Pick your starting point.").waitForExistence(timeout: 10))
        capture("Artico Home")
        labeled(course.links, "Orientation").tap()
        XCTAssertTrue(text("The big picture").waitForExistence(timeout: 10))
        XCTAssertTrue(text("Why does language matter?").exists)
        let figure = labeled(course.images, "Illustration of a person reading")
        XCTAssertTrue(figure.waitForExistence(timeout: 6))
        capture("Artico Orientation Article")
        let learn = app.buttons["artico-tab-courses"]
        learn.tap()
        XCTAssertTrue(text("Choose your next step.").waitForExistence(timeout: 8))
        let social = labeled(course.buttons, "Social Fluency")
        XCTAssertTrue(social.exists)
        social.tap()
        XCTAssertTrue(labeled(course.links, "Greetings").waitForExistence(timeout: 8))
        capture("Artico Course Map")
    }

    func testFoundationFollowsTheSelectedExplanationLanguage() {
        launch("/foundation/orientation/study")
        XCTAssertTrue(text("Why does language matter?").waitForExistence(timeout: 10))

        let selections = [
            ("Your guest profile", "中文", "关闭", "语言为什么重要？"),
            ("访客个人资料", "한국어", "닫기", "언어는 왜 중요할까요?"),
            ("게스트 프로필", "नेपाली", "बन्द गर्नुहोस्", "भाषा किन महत्त्वपूर्ण छ?"),
        ]
        for (profile, language, closeLabel, heading) in selections {
            labeled(course.buttons, profile).tap()
            let option = labeled(course.otherElements, language)
            XCTAssertTrue(option.waitForExistence(timeout: 5), course.debugDescription)
            option.tap()
            labeled(course.buttons, closeLabel).tap()
            XCTAssertTrue(text(heading).waitForExistence(timeout: 5))
        }

        labeled(course.links, "अभ्यास").tap()
        XCTAssertTrue(text("तपाईं कुन परिस्थितिमा अंग्रेजी बोल्न चाहनुहुन्छ?").waitForExistence(timeout: 5))

        app.terminate()
        launch("/foundation/letters/study", language: nil)
        XCTAssertTrue(text("अंग्रेजी वर्णमाला").waitForExistence(timeout: 8))
        labeled(course.links, "अभ्यास").tap()
        XCTAssertTrue(text("अक्षर पहिचान").waitForExistence(timeout: 5))
    }

    func testOriginalIllustratedPickerAndPracticeControls() {
        launch("/lesson/135/practice")
        XCTAssertTrue(text("Priorities, Gray Areas & Family Value Differences").waitForExistence(timeout: 12))
        XCTAssertTrue(item("Choose expressions to practice").waitForExistence(timeout: 6))
        XCTAssertTrue(item("Essential").exists)
        XCTAssertTrue(item("All 26").exists || item("All").exists)
        XCTAssertTrue(item("Clear all").exists)
        capture("Artico Practice Picker")
        let start = labeled(course.buttons, "Practice selected")
        reveal(start)
        start.tap()
        XCTAssertTrue(item("Hide English").waitForExistence(timeout: 10))
        XCTAssertTrue(item("Loop").exists)
        XCTAssertTrue(item("Playback speed").exists || item("Speed").exists)
        capture("Artico Practice Focus")
        let hide = item("Hide English")
        reveal(hide)
        hide.tap()
        XCTAssertTrue(item("Show English").waitForExistence(timeout: 5))
    }

    func testAlphabetVideoOpensFromTheLesson() {
        launch("/foundation/letters/study")
        let contents = item("In this lesson")
        reveal(contents, swipes: 2)
        contents.tap()
        labeled(course.buttons, "Watch. Say. Write.").tap()
        let play = labeled(course.buttons, "Play video")
        reveal(play, swipes: 3)
        XCTAssertTrue(labeled(course.links, "Watch on YouTube").exists)
        play.tap()

        let close = app.buttons["Close video"]
        XCTAssertTrue(close.waitForExistence(timeout: 8))
        let player = app.webViews["artico-youtube-player"]
        XCTAssertTrue(player.waitForExistence(timeout: 6))
        XCTAssertTrue(labeled(app.links, "Watch on YouTube").exists)
        XCTAssertTrue(app.staticTexts.containing(NSPredicate(format: "label CONTAINS[c] %@", "The Alphabet Song")).firstMatch.exists)
        close.tap()
        XCTAssertTrue(play.waitForExistence(timeout: 5))
    }

    func testTongueTwisterPracticeShowsItsIllustrations() {
        launch("/foundation/tongue-intro/practice")
        let iceCream = labeled(course.images, "Illustration of Ice cream")
        XCTAssertTrue(iceCream.waitForExistence(timeout: 10))
        XCTAssertTrue(course.frame.intersects(iceCream.frame))
        capture("Artico Ice Cream Practice")
        let next = course.buttons.matching(NSPredicate(format: "label CONTAINS[c] %@", "Next")).firstMatch
        XCTAssertTrue(next.isHittable)
        next.tap()
        let beetle = labeled(course.images, "Illustration of Big black bug")
        XCTAssertTrue(beetle.waitForExistence(timeout: 6))
        XCTAssertFalse(iceCream.exists)
        capture("Artico Big Black Bug Practice")
    }

    func testPhoneMapAndAdjacentLessons() {
        launch("/courses?social")
        let unitV = labeled(course.switches, "Unit V · Self-Expression")
        XCTAssertTrue(unitV.waitForExistence(timeout: 8), course.debugDescription)
        unitV.tap()
        let first = labeled(course.links, "Social Battery")
        XCTAssertTrue(first.waitForExistence(timeout: 6))
        XCTAssertFalse(labeled(course.links, "Greetings").exists)
        capture("Artico Unit V")

        first.tap()
        XCTAssertTrue(text("Temperament, Quirks & Your Social Battery").waitForExistence(timeout: 10))
        let next = labeled(course.links, "Next lesson")
        reveal(next, swipes: 3)
        capture("Artico Phone Lesson Navigation")
        next.tap()
        XCTAssertTrue(text("Upbringing, Personal Growth & Bilingual Identity").waitForExistence(timeout: 10))
        let previous = labeled(course.links, "Previous lesson")
        reveal(previous, swipes: 3)
        previous.tap()
        XCTAssertTrue(text("Temperament, Quirks & Your Social Battery").waitForExistence(timeout: 10))

        labeled(course.links, "Social Fluency").tap()
        XCTAssertTrue(first.waitForExistence(timeout: 8))
        let search = course.searchFields.firstMatch
        reveal(search, swipes: 2)
        search.tap()
        search.typeText("145")
        let last = labeled(course.links, "Authentic Voice")
        reveal(last, swipes: 3)
        XCTAssertFalse(first.exists)
        last.tap()
        XCTAssertTrue(text("Recovering Mid-Sentence & Owning Your Authentic Voice").waitForExistence(timeout: 10))

        reveal(next, swipes: 3)
        next.tap()
        XCTAssertTrue(text("Vocabulary").waitForExistence(timeout: 10))
    }

    func testSharedConversationPlaysAndPauses() {
        launch("/lesson/1/study?line=l1-c1-t1")
        XCTAssertTrue(text("Saying Hello & Quick Check-Ins").waitForExistence(timeout: 14))
        let play = item("Play all: Morning in the Apartment Elevator")
        XCTAssertTrue(play.waitForExistence(timeout: 8), course.debugDescription)
        reveal(play, swipes: 4)
        capture("Artico Conversation")
        play.tap()
        let pause = item("Pause: Morning in the Apartment Elevator")
        XCTAssertTrue(pause.waitForExistence(timeout: 7))
        pause.tap()
        XCTAssertTrue(item("Continue: Morning in the Apartment Elevator").waitForExistence(timeout: 5))
    }

    func testApplicationDeepRoutesStayLocked() {
        launch("/application/tests/toeic/home")
        XCTAssertTrue(text("These courses are available on the web.").waitForExistence(timeout: 10))
        XCTAssertTrue(text("English Tests").waitForExistence(timeout: 8))
        XCTAssertTrue(text("Reading & expression").exists)
        XCTAssertTrue(text("Locked").exists)
        XCTAssertFalse(labeled(course.links, "English Tests").exists)
        XCTAssertFalse(labeled(course.links, "Listening").exists)
        capture("Artico Locked Application")
    }

    func testVocabularyAndLanguageSurviveRelaunch() {
        launch("/lesson/146/study/03")
        XCTAssertTrue(text("Time expressions").waitForExistence(timeout: 12))
        XCTAssertTrue(text("morning / in the morning").exists)
        let language = item("日本語")
        reveal(language)
        language.tap()
        XCTAssertTrue(text("時を表す言葉").waitForExistence(timeout: 8))
        app.terminate()
        launch("/lesson/146/study/03", language: nil)
        XCTAssertTrue(text("時を表す言葉").waitForExistence(timeout: 10))
        capture("Artico Vocabulary")
    }
}
