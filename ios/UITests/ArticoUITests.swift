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
            let safeBottom = app.buttons["artico-tab-home"].exists ? course.frame.maxY - 84 : course.frame.maxY
            if item.exists && item.isHittable && item.frame.maxY <= safeBottom { return }
            course.swipeUp()
        }
        XCTAssertTrue(item.exists && item.isHittable, "Could not reach \(item)")
    }

    private func tapHomeNav() {
        let nativeTab = app.buttons["artico-tab-home"]
        if nativeTab.exists && nativeTab.isHittable {
            nativeTab.tap()
            return
        }
        let sidebarHome = course.links.matching(NSPredicate(format: "label == %@", "Home")).firstMatch
        XCTAssertTrue(sidebarHome.waitForExistence(timeout: 6))
        sidebarHome.tap()
    }

    private func tapLearnNav() {
        let nativeTab = app.buttons["artico-tab-courses"]
        if nativeTab.exists && nativeTab.isHittable {
            nativeTab.tap()
            return
        }
        let sidebarLearn = course.links.matching(NSPredicate(format: "label == %@", "Learn")).firstMatch
        XCTAssertTrue(sidebarLearn.waitForExistence(timeout: 6))
        sidebarLearn.tap()
    }

    private func tapAccountNav() {
        let nativeTab = app.buttons["artico-tab-account"]
        if nativeTab.exists && nativeTab.isHittable {
            nativeTab.tap()
            return
        }
        let accountButton = course.descendants(matching: .any)
            .matching(NSPredicate(format: "label == %@", "Account"))
            .firstMatch
        XCTAssertTrue(accountButton.waitForExistence(timeout: 6))
        accountButton.tap()
    }

    func testOriginalHomeArticleAndNativeTabs() {
        launch()
        let orientation = labeled(course.links, "Orientation")
        XCTAssertTrue(orientation.waitForExistence(timeout: 10))
        capture("Artico Home")
        let collapseSidebar = course.buttons["Collapse sidebar"]
        let expandSidebar = course.buttons["Expand sidebar"]
        if collapseSidebar.exists && collapseSidebar.isHittable {
            collapseSidebar.tap()
            XCTAssertTrue(expandSidebar.waitForExistence(timeout: 4))
            capture("Artico iPad Sidebar Collapsed")
            expandSidebar.tap()
            XCTAssertTrue(collapseSidebar.waitForExistence(timeout: 4))
            capture("Artico iPad Sidebar Expanded")
        } else if expandSidebar.exists && expandSidebar.isHittable {
            expandSidebar.tap()
            XCTAssertTrue(collapseSidebar.waitForExistence(timeout: 4))
            capture("Artico iPad Sidebar Expanded")
            collapseSidebar.tap()
            XCTAssertTrue(expandSidebar.waitForExistence(timeout: 4))
        }
        orientation.tap()
        XCTAssertTrue(text("Before you begin").waitForExistence(timeout: 10))
        let frictionHead = text("Why friction matters")
        reveal(frictionHead, swipes: 6)
        course.swipeUp()
        capture("Artico Orientation Friction")
        let accentHead = text("There is no single English")
        reveal(accentHead, swipes: 6)
        course.swipeUp()
        capture("Artico Orientation World Map")
        let howHead = text("How artico works")
        reveal(howHead, swipes: 6)
        XCTAssertTrue(text("Where everything lives").waitForExistence(timeout: 8))
        course.swipeUp()
        // Wait briefly for the live sandboxed demo iframe to render its Home screen
        _ = text("Welcome to artico.").waitForExistence(timeout: 8)
        capture("Artico Orientation Visual Guide")
        let practicePill = labeled(course.buttons, "Practice")
        if practicePill.exists && practicePill.isHittable {
            practicePill.tap()
            usleep(1_200_000)
            capture("Artico Orientation Practice Guide")
        }
        let markComplete = labeled(course.buttons, "Mark as complete")
        reveal(markComplete, swipes: 18)
        XCTAssertTrue(markComplete.waitForExistence(timeout: 6))
        capture("Artico Orientation End")
        tapLearnNav()
        let social = labeled(course.links, "Social Fluency")
        XCTAssertTrue(social.waitForExistence(timeout: 8))
        social.tap()
        XCTAssertTrue(labeled(course.links, "Greetings").waitForExistence(timeout: 8))
        capture("Artico Course Map")
        tapAccountNav()
        XCTAssertTrue(text("Explanation language").waitForExistence(timeout: 8))
        capture("Artico Account Tab")
    }

    func testAccountTabThemesAndInkDarkMode() {
        launch("/account")
        XCTAssertTrue(text("Theme").waitForExistence(timeout: 10))
        let ink = labeled(course.otherElements, "Ink")
        reveal(ink, swipes: 4)
        ink.tap()
        tapHomeNav()
        XCTAssertTrue(labeled(course.links, "Orientation").waitForExistence(timeout: 8))
        capture("Artico Ink Dark Mode")
        tapAccountNav()
        let paper = labeled(course.otherElements, "Paper")
        reveal(paper, swipes: 4)
        paper.tap()
    }

    func testFoundationFollowsTheSelectedExplanationLanguage() {
        launch("/foundation/orientation/study")
        XCTAssertTrue(text("Before you begin").waitForExistence(timeout: 10))

        let selections = [
            ("中文", "开始之前"),
            ("한국어", "시작하기 전에"),
            ("नेपाली", "सुरु गर्नुअघि"),
        ]
        for (language, heading) in selections {
            tapAccountNav()
            let option = text(language)
            XCTAssertTrue(option.waitForExistence(timeout: 6), course.debugDescription)
            option.tap()
            XCTAssertTrue(labeled(course.switches, language).waitForExistence(timeout: 5), course.debugDescription)
            usleep(400_000)
            app.terminate()
            launch("/foundation/orientation/study", language: nil)
            XCTAssertTrue(text(heading).waitForExistence(timeout: 8))
        }

        app.terminate()
        launch("/foundation/letters/study", language: nil)
        XCTAssertTrue(text("अंग्रेजी वर्णमाला").waitForExistence(timeout: 8))
        labeled(course.links, "अभ्यास").tap()
        XCTAssertTrue(text("अक्षर पहिचान").waitForExistence(timeout: 6))
    }

    func testOriginalIllustratedPickerAndPracticeControls() {
        launch("/lesson/135/practice")
        XCTAssertTrue(text("Personal Values").waitForExistence(timeout: 12))
        XCTAssertTrue(item("Choose expressions to practice").waitForExistence(timeout: 6))
        XCTAssertTrue(item("Essential").exists)
        XCTAssertTrue(item("All").exists)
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

    func testAlphabetVideoLoadsOfflineFromTheLesson() {
        launch("/foundation/letters/study")
        let contents = item("In this lesson")
        reveal(contents, swipes: 2)
        contents.tap()
        labeled(course.buttons, "Watch. Say. Write.").tap()
        let title = text("ABC sing-along")
        XCTAssertTrue(title.waitForExistence(timeout: 8))
        let caption = text("Sing on your own in the last round")
        XCTAssertTrue(caption.waitForExistence(timeout: 6))
        capture("Artico Alphabet Video")
    }

    func testPrintableWorksheetsOpenNativeQuickLook() {
        launch("/foundation/write/practice")
        let openSheet = labeled(course.links, "Open / Print A–Z")
        XCTAssertTrue(openSheet.waitForExistence(timeout: 10))
        openSheet.tap()
        let done = app.buttons["Done"]
        XCTAssertTrue(done.waitForExistence(timeout: 8))
        capture("Artico Worksheet QuickLook")
        done.tap()
        XCTAssertTrue(openSheet.waitForExistence(timeout: 6))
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
        let picker = item("Part 1 Daily Life")
        XCTAssertTrue(picker.waitForExistence(timeout: 8), course.debugDescription)
        picker.tap()
        let part5 = item("Part 5")
        XCTAssertTrue(part5.waitForExistence(timeout: 6), course.debugDescription)
        part5.tap()
        let first = labeled(course.links, "Social Battery")
        XCTAssertTrue(first.waitForExistence(timeout: 6))
        XCTAssertFalse(labeled(course.links, "Greetings").exists)
        capture("Artico Part 5")

        first.tap()
        XCTAssertTrue(text("Social Battery").waitForExistence(timeout: 10))
        let next = labeled(course.links, "Next lesson")
        reveal(next, swipes: 6)
        capture("Artico Phone Lesson Navigation")
        next.tap()
        XCTAssertTrue(text("Bilingual Identity").waitForExistence(timeout: 10))
        let previous = labeled(course.links, "Previous lesson")
        reveal(previous, swipes: 6)
        previous.tap()
        XCTAssertTrue(text("Social Battery").waitForExistence(timeout: 10))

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
        XCTAssertTrue(text("Authentic Voice").waitForExistence(timeout: 10))
    }

    func testSharedConversationPlaysAndPauses() {
        launch("/lesson/1/study")
        XCTAssertTrue(text("Greetings").waitForExistence(timeout: 14))
        let skipGuide = labeled(course.buttons, "Skip")
        if skipGuide.waitForExistence(timeout: 3) { skipGuide.tap() }
        let play = item("Play all: Morning in the Apartment Elevator")
        XCTAssertTrue(play.waitForExistence(timeout: 8), course.debugDescription)
        let transcript = item("Full transcript")
        for _ in 0..<8 {
            if play.isHittable && transcript.exists && transcript.isHittable &&
                course.frame.contains(CGPoint(x: play.frame.midX, y: play.frame.midY)) &&
                course.frame.contains(CGPoint(x: transcript.frame.midX, y: transcript.frame.midY)) {
                break
            }
            course.swipeUp()
        }
        capture("Artico Conversation")
        XCTAssertTrue(play.isHittable, "Scene header play button should be visible")
        XCTAssertTrue(transcript.exists && transcript.isHittable, "Scene bottom Full transcript bar should fit in the same viewport without scrolling")
        play.tap()
        let pause = item("Pause: Morning in the Apartment Elevator")
        XCTAssertTrue(pause.waitForExistence(timeout: 7))
        pause.tap()
        XCTAssertTrue(item("Continue: Morning in the Apartment Elevator").waitForExistence(timeout: 5))
        let nextLine = labeled(course.buttons, "Next line")
        XCTAssertTrue(nextLine.waitForExistence(timeout: 5))
        nextLine.tap()
        XCTAssertTrue(text("2 / 4").waitForExistence(timeout: 5))
        sleep(1)
        capture("Artico Conversation Turn 2 Closeup")
    }

    func testApplicationDeepRoutesStayLocked() {
        launch("/courses?application")
        XCTAssertTrue(text("Work & study").waitForExistence(timeout: 10))
        XCTAssertTrue(text("Reading & expression").exists)
        let englishTests = labeled(course.links, "English Tests")
        XCTAssertTrue(englishTests.waitForExistence(timeout: 8))
        XCTAssertTrue(text("Interviews").exists)
        XCTAssertTrue(text("Coming soon").exists)
        XCTAssertFalse(labeled(course.links, "Interviews").exists)
        XCTAssertFalse(labeled(course.links, "Business English").exists)
        XCTAssertFalse(text("These courses are available on the web.").exists)
        capture("Artico Application Gallery")

        englishTests.tap()
        let ieltsLink = labeled(course.links, "IELTS")
        let toeicLink = labeled(course.links, "TOEIC Listening & Reading")
        XCTAssertTrue(ieltsLink.waitForExistence(timeout: 8))
        XCTAssertTrue(toeicLink.exists)
        capture("Artico English Tests Released")

        ieltsLink.tap()
        XCTAssertTrue(text("Everything about IELTS").waitForExistence(timeout: 10))
        capture("Artico IELTS Hub")

        launch("/application/tests/toeic/home")
        XCTAssertTrue(text("Everything about TOEIC").waitForExistence(timeout: 10))
        XCTAssertTrue(labeled(course.links, "Listening").exists)
        capture("Artico TOEIC Hub")

        launch("/application/reading")
        XCTAssertTrue(text("Work & study").waitForExistence(timeout: 10))
        XCTAssertFalse(labeled(course.links, "Reading & Understanding").exists)

        launch("/application/interviews")
        XCTAssertTrue(text("Work & study").waitForExistence(timeout: 10))
        XCTAssertFalse(labeled(course.links, "Interviews").exists)
    }

    func testVocabularyFlipBackAndLanguageSurviveRelaunch() {
        launch("/lesson/146/study/04")
        XCTAssertTrue(text("Daily routines").waitForExistence(timeout: 12))
        let wakeUp = labeled(course.switches, "wake up · Show spoken example")
        XCTAssertTrue(wakeUp.waitForExistence(timeout: 8))
        reveal(wakeUp, swipes: 2)
        wakeUp.tap()
        let wakeUpBack = labeled(course.switches, "wake up · Back to word card")
        XCTAssertTrue(wakeUpBack.waitForExistence(timeout: 6))
        capture("Artico Vocabulary Flip")

        launch("/lesson/146/study/03")
        XCTAssertTrue(text("Time expressions").waitForExistence(timeout: 12))
        XCTAssertTrue(item("morning / in the morning").exists)
        let language = item("日本語")
        reveal(language)
        language.tap()
        XCTAssertTrue(text("時を表す言葉").waitForExistence(timeout: 8))
        app.terminate()
        launch("/lesson/146/study/03", language: nil)
        XCTAssertTrue(text("時を表す言葉").waitForExistence(timeout: 10))
        capture("Artico Vocabulary")
    }

    func testFocusModeHidesNativeTabBarAndStudyPlanShowsIOSReminders() {
        launch("/lesson/1/study")
        XCTAssertTrue(text("Greetings").waitForExistence(timeout: 14))
        let skipGuide = labeled(course.buttons, "Skip")
        if skipGuide.waitForExistence(timeout: 3) { skipGuide.tap() }

        let homeTab = app.buttons["artico-tab-home"]
        XCTAssertTrue(homeTab.exists)

        let focusBtn = labeled(course.switches, "Focus mode")
        XCTAssertTrue(focusBtn.waitForExistence(timeout: 8))
        focusBtn.tap()

        let exitFocus = labeled(course.buttons, "Exit focus")
        XCTAssertTrue(exitFocus.waitForExistence(timeout: 8))
        XCTAssertFalse(homeTab.exists, "Native bottom tab bar should auto-hide while Focus Mode is active")
        capture("Artico Focus Mode Fullscreen")

        exitFocus.tap()
        XCTAssertTrue(homeTab.waitForExistence(timeout: 6), "Native bottom tab bar should reappear after exiting Focus Mode")

        launch("/progress")
        XCTAssertTrue(text("Your study plan").waitForExistence(timeout: 12))
        let levelChoice = item("I answered in a few words.")
        reveal(levelChoice, swipes: 3)
        levelChoice.tap()
        let continueBtn = labeled(course.buttons, "Continue")
        reveal(continueBtn, swipes: 3)
        continueBtn.tap()
        let goalChoice = item("Handle everyday errands")
        XCTAssertTrue(goalChoice.waitForExistence(timeout: 6))
        reveal(goalChoice, swipes: 3)
        goalChoice.tap()
        reveal(continueBtn, swipes: 3)
        continueBtn.tap()
        let saveBtn = labeled(course.buttons, "Save plan")
        XCTAssertTrue(saveBtn.waitForExistence(timeout: 6))
        reveal(saveBtn, swipes: 8)
        saveBtn.tap()
        let iosReminders = labeled(course.buttons, "Set iPhone reminders")
        XCTAssertTrue(iosReminders.waitForExistence(timeout: 8))
        reveal(iosReminders, swipes: 6)
        XCTAssertFalse(labeled(course.links, "Open in Google Calendar").exists)
        capture("Artico iPhone Study Reminders")
    }

    func testLessonFooterMarkCompleteAndCelebration() {
        launch("/lesson/3/study")
        XCTAssertTrue(text("Listening Signals").waitForExistence(timeout: 14))
        let skipGuide = labeled(course.buttons, "Skip")
        if skipGuide.waitForExistence(timeout: 3) { skipGuide.tap() }

        let markBtn = labeled(course.buttons, "Mark as complete")
        reveal(markBtn, swipes: 18)
        let prevLink = labeled(course.links, "Introductions")
        reveal(prevLink, swipes: 4)
        XCTAssertTrue(prevLink.waitForExistence(timeout: 5))
        XCTAssertFalse(markBtn.frame.intersects(prevLink.frame), "Mark as complete must never collide with Previous lesson")
        capture("Artico Lesson 3 Footer Clean")

        markBtn.tap()
        let nextCta = labeled(course.links, "Continue to Lesson 4")
        XCTAssertTrue(nextCta.waitForExistence(timeout: 6))
        XCTAssertFalse(app.buttons["artico-tab-home"].exists, "Tab bar should hide while celebration modal is open")
        usleep(350_000)
        capture("Artico Celebration Modal")
    }

    func testThemesScrollResetAndLegalPages() {
        launch("/lesson/1/study")
        XCTAssertTrue(text("Greetings").waitForExistence(timeout: 14))
        let skipGuide = labeled(course.buttons, "Skip")
        if skipGuide.waitForExistence(timeout: 3) { skipGuide.tap() }

        // Scroll all the way down to the bottom of Greetings, tap Next lesson -> Introductions must open at the TOP.
        let next = labeled(course.links, "Next lesson")
        reveal(next, swipes: 18)
        XCTAssertTrue(next.waitForExistence(timeout: 6))
        next.tap()

        let introHeading = text("Introductions")
        XCTAssertTrue(introHeading.waitForExistence(timeout: 12))
        XCTAssertLessThan(introHeading.frame.minY, course.frame.midY, "Next lesson must open scrolled to the top")

        // Go back to Social Fluency directory, re-open Greetings -> must open at the TOP (never stale bottom).
        app.buttons["artico-tab-courses"].tap()
        let socialLink = labeled(course.links, "Social Fluency")
        if socialLink.waitForExistence(timeout: 5) { socialLink.tap() }
        let greetingsLink = labeled(course.links, "Greetings")
        XCTAssertTrue(greetingsLink.waitForExistence(timeout: 10))
        greetingsLink.tap()
        let greetingsHeading = text("Greetings")
        XCTAssertTrue(greetingsHeading.waitForExistence(timeout: 12))
        XCTAssertLessThan(greetingsHeading.frame.minY, course.frame.midY, "Re-opening Greetings from Learn must start at the top")

        // Verify Privacy Policy & Terms from Account and capture upgraded themes visually.
        app.buttons["artico-tab-account"].tap()
        let privacyLink = labeled(course.links, "Privacy Policy")
        reveal(privacyLink, swipes: 8)
        XCTAssertTrue(privacyLink.waitForExistence(timeout: 6))
        privacyLink.tap()
        XCTAssertTrue(text("Voice recordings stay on your device").waitForExistence(timeout: 8))
        capture("Artico Privacy Policy")

        app.buttons["artico-tab-account"].tap()
        XCTAssertTrue(text("Theme").waitForExistence(timeout: 8))
        capture("Artico Account Swatches")
        for themeName in ["Mist", "Sage", "Sand", "Lilac", "Ink"] {
            let swatch = labeled(course.otherElements, themeName)
            reveal(swatch, swipes: 4)
            XCTAssertTrue(swatch.waitForExistence(timeout: 6), "Missing theme \(themeName)")
            swatch.tap()
            usleep(250_000)
            app.buttons["artico-tab-home"].tap()
            XCTAssertTrue(text("Memory review").waitForExistence(timeout: 8))
            capture("Theme-\(themeName)-Home")

            if themeName == "Sage" || themeName == "Sand" || themeName == "Ink" {
                app.buttons["artico-tab-courses"].tap()
                let sf = labeled(course.links, "Social Fluency")
                if sf.waitForExistence(timeout: 4) { sf.tap() }
                let g = labeled(course.links, "Greetings")
                if g.waitForExistence(timeout: 6) {
                    g.tap()
                    XCTAssertTrue(text("Greetings").waitForExistence(timeout: 10))
                    let play = item("Play all: Morning in the Apartment Elevator")
                    reveal(play, swipes: 6)
                    capture("Theme-\(themeName)-Lesson1")
                }
            }
            app.buttons["artico-tab-account"].tap()
            XCTAssertTrue(text("Theme").waitForExistence(timeout: 8))
        }
    }

    func testFirstTimeOnboardingAndReturnReviewPrompt() {
        // 1. First-time iOS Onboarding (4 steps, hiding tab bar cleanly, landing on Orientation)
        app = XCUIApplication()
        app.launchArguments = ["--course-test-id", testID, "--course-start", "/home", "--course-show-onboarding"]
        app.launch()
        XCTAssertTrue(app.webViews.firstMatch.waitForExistence(timeout: 12))
        XCTAssertTrue(text("Which language do you speak?").waitForExistence(timeout: 10))
        XCTAssertFalse(app.buttons["artico-tab-home"].exists, "Tab bar should hide during iOS onboarding")
        capture("Artico iOS Onboarding Step 1")

        let enOption = labeled(course.otherElements, "English")
        XCTAssertTrue(enOption.waitForExistence(timeout: 5))
        enOption.tap()
        labeled(course.buttons, "Continue").tap()

        XCTAssertTrue(text("Choose your primary voice").waitForExistence(timeout: 6))
        capture("Artico iOS Onboarding Step 2")
        labeled(course.buttons, "Continue").tap()

        XCTAssertTrue(text("Pick your study theme").waitForExistence(timeout: 6))
        capture("Artico iOS Onboarding Step 3")
        labeled(course.buttons, "Continue").tap()

        XCTAssertTrue(text("You’re all set!").waitForExistence(timeout: 6))
        capture("Artico iOS Onboarding Step 4")
        labeled(course.buttons, "Start Orientation").tap()
        XCTAssertTrue(text("Before you begin").waitForExistence(timeout: 10))
        XCTAssertTrue(app.buttons["artico-tab-home"].waitForExistence(timeout: 6))

        // 2. Returning-learner Review Prompt on launch & Skip for now / Review now
        app.terminate()
        let reviewTestID = UUID().uuidString
        app = XCUIApplication()
        app.launchArguments = ["--course-test-id", reviewTestID, "--course-start", "/home", "--course-language", "en", "--course-seed-review"]
        app.launch()
        XCTAssertTrue(app.webViews.firstMatch.waitForExistence(timeout: 12))
        XCTAssertTrue(text("Ready for a quick review?").waitForExistence(timeout: 10))
        XCTAssertFalse(app.buttons["artico-tab-home"].exists, "Tab bar should hide while Return Review sheet is open")
        capture("Artico iOS Return Review Prompt")

        // Skip for now dismisses cleanly and restores tab bar
        labeled(course.buttons, "Skip for now").tap()
        XCTAssertTrue(app.buttons["artico-tab-home"].waitForExistence(timeout: 6))
        XCTAssertFalse(text("Ready for a quick review?").exists)

        // Relaunching brings the review prompt back; tapping Review now opens Memory Focus Review
        app.terminate()
        app = XCUIApplication()
        app.launchArguments = ["--course-test-id", reviewTestID, "--course-start", "/home", "--course-language", "en", "--course-seed-review"]
        app.launch()
        XCTAssertTrue(app.webViews.firstMatch.waitForExistence(timeout: 12))
        XCTAssertTrue(text("Ready for a quick review?").waitForExistence(timeout: 10))
        labeled(course.buttons, "Review now").tap()
        XCTAssertTrue(labeled(course.buttons, "Show answer").waitForExistence(timeout: 10) || text("1 /").waitForExistence(timeout: 10))
        capture("Artico iOS Memory Focus Review Launched")
    }
}
