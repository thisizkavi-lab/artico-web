# artico for iPhone and iPad

Universal iPhone and iPad app (**artico**, with Light, Dark, and Tinted iOS 18+ app icons, adaptive Paper/Ink launch screen, all 4 iPad multitasking orientations, Home Screen Quick Actions, and an App Store `PrivacyInfo.xcprivacy` manifest). On iPhone and narrow iPad Split View / Slide Over, the native SwiftUI shell shows a spring-sliding floating bottom tab bar (**Home**, **Learn**, **Account**); on regular-width iPad screens, it adapts seamlessly to the collapsible left sidebar (`212px <-> 68px`, `⌘B` shortcut) and top-right Account sheet. Both share dynamic 6-theme chrome, calibrated Taptic haptics, Lock Screen & AirPods `MediaPlayer` controls, idle keep-awake during playback, `AVAudioSession` silent-switch & call-interruption recovery, local `UNUserNotificationCenter` weekly study reminders, microphone recording permission, native `PDFKit` worksheet preview with iPad-anchored AirPrint and Share, and YouTube sheet playback over the shared offline course interface in an embedded WebKit view.

## This build

- **Orientation and Level Zero:** Illustrated articles, offline alphabet audio and sing-along video, all 58 printable A4 handwriting worksheets (opened natively in PDFKit with one-tap AirPrint and Share, plus ZIP Share sheet), IPA sound guide, and 24 tongue twisters with practice art and milestone celebrations.
- **Five explanation languages:** English, Japanese, Simplified Chinese, Korean, and Nepali across Orientation, Level Zero, Social Fluency, and Vocabulary flip-back examples.
- **Native 6-theme chrome:** Paper, Mist, Sage, **Ink (dark mode)**, Sand, and Lilac sync live between Account settings and the native SwiftUI status bar, launch screen, and bottom tab bar (persisted across launches with zero white flash).
- **Social Fluency (145 chapters, 290 scenes):** Full Ink Stage illustrated conversations with synchronized word-by-word highlight timings, ambient beds, Option C whole-sentence Nuance pop-ups, Focus Mode, Practice Shadowing with native microphone recording, 3D Rehearsal Studio, and Situational Quizzes.
- **Vocabulary (78 topics, 3,950 illustrated cards):** Unified crisp animated SVG artwork across Lessons 03–78, 3D flip-back cards with conversational spoken sentences in all 5 languages, and 7,900 dual-voice Female/Male studio sentence MP3s.
- **Application:** **English Tests (IELTS & TOEIC Listening & Reading)** are fully released offline with studio audio, visual method decks, practice sets, and mock exams; the remaining Application tracks (Business English, Interviews, Academic & Research Writing, Presentations & Public Speaking, Reading & Understanding, Writing, and Ideas & Expression) remain visible in Coming soon.
- **Offline bundle:** Course text, local fonts, Ink Stage art/timings, Rehearsal 3D models, 58 handwriting worksheets, and **39,068** studio recordings are bundled once and shared locally.

## Build in Xcode

From the repository root:

~~~sh
npm ci
node scripts/export-ios-content.mjs
node scripts/build-ios-course.mjs
open ios/Artico.xcodeproj
~~~

Choose the **Artico** scheme and an iPhone simulator (deployment target iOS 17). A physical iPhone uses your development team in Signing & Capabilities.

## Verification

~~~sh
swift test --package-path ios --scratch-path /tmp/artico-ios-core-tests

xcodebuild -project ios/Artico.xcodeproj -scheme Artico \
  -destination 'platform=iOS Simulator,name=iPhone 18 Pro' \
  -derivedDataPath /tmp/artico-ios-parity \
  -parallel-testing-enabled NO CODE_SIGNING_ALLOWED=NO test
~~~
