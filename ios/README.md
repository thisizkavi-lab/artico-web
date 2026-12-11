# artico for iPhone

The iPhone Home Screen displays the app as **artico**. The app uses a SwiftUI shell for Home, Learn, and Progress. The lessons use the shared course interface in an embedded WebKit view. The build packages the interface and its resources into the app bundle.

## This build

- Orientation and Level Zero use the original illustrated articles, lesson contents, exercises, and tongue-twister player. Practice includes all 24 original images from `public/assets/illustrations/twisters`.
- Orientation and Level Zero use the selected explanation language across Study and Practice. English, Japanese, Simplified Chinese, Korean, and Nepali are available. The English examples and recordings are shared across languages.
- On narrow screens, Social Fluency shows five color-coded units, a topic picker, short English and Japanese chapter labels, and a Vocabulary shortcut. Search also accepts full chapter titles and chapter numbers. The lesson toolbar has previous and next controls that carry Study or Practice across chapters. The wide-screen course map uses the original branch layout.
- Social Fluency includes all 145 chapters, the illustrated expression picker, full Practice controls, and all 290 authored scenes. The shared player loads the same 3D characters and movements when the lesson and device support them.
- Vocabulary uses the original 78 topics, visuals, and controls. The recorded text bindings preserve the existing treatment of alternatives and editorial notes.
- Application is visible and locked in the course directory. A direct Application URL opens that same directory.
- Course text, authored fonts and illustrations, 3D models, and 11,891 course recordings are bundled. External videos and resource links use their existing online sources. Language and progress persist on the device. The app imports compatible preferences, saved phrases, and practice history from the earlier iPhone build on first use.

## YouTube in Orientation

The video opens in its own iOS WebKit view when the learner taps **Play video**. The request uses the app’s bundle ID as its HTTPS referrer and includes the lesson’s start time. The Alphabet Song opens at 0:20. The lesson and the player both offer **Watch on YouTube** at the same timestamp. [YouTube’s embedded player requirements](https://developers.google.com/youtube/terms/required-minimum-functionality)

## Performance

- The iOS entry loads Home, Learn, and Progress with the app shell. The build groups the declarations for each local variable font file and Unicode range.
- Social Fluency loads a chapter’s text and recording index in parallel and prefetches the next chapter. The recent chapter cache holds eight chapters.
- Conversation cards show the illustration immediately. The 3D renderer starts near the viewport after scrolling settles. The first recording begins loading as the card approaches the viewport, and audio startup takes priority over renderer initialization.

The iPhone 18 Pro simulator measurements below use the same script on both builds. Each of the five runs had a separate WebKit storage host. The script opened Home, opened the Social Fluency map, selected lesson 1, scrolled to its first conversation over 75 animation frames, played the first line, opened lesson 2, and switched to Practice. It recorded page readiness after two animation frames and the audio start at the media element’s playing event.

| Median measurement | Before | After |
| --- | ---: | ---: |
| WebKit navigation to Home content | 419 ms | 100 ms |
| Open Social Fluency map | 350 ms | 50 ms |
| Open the first Study chapter from the map | 444 ms | 420 ms |
| Open the next Study chapter | 800 ms | 81 ms |
| Switch from Study to Practice | 83 ms | 100 ms |
| Play tap to audio start | 206 ms | 74 ms |
| 95th-percentile scroll frame interval | 68 ms | 19 ms |

In three separate launches per route, the median was 506 ms for lesson 19, 413 ms for Tongue Twisters Practice, and 502 ms for Vocabulary topic 11. The local font stylesheet is 322 KB, down from 1.51 MB.

## Build in Xcode

From the repository root:

~~~sh
npm ci
node scripts/export-ios-content.mjs
node scripts/build-ios-course.mjs
open ios/Artico.xcodeproj
~~~

Choose the **Artico** scheme and an iPhone simulator. The deployment target is iOS 17. A physical iPhone uses the project’s development team in Signing & Capabilities.

The build uses the existing lesson files under `public/social-fluency` and the local recording release under `public/audio/artico-course/v1`. Keep this release with the checkout when building elsewhere. The first build downloads the site’s existing Google Fonts and four Open Doodles from their original sources. Later builds reuse the cache. Font licenses are included alongside the fonts in the app bundle. The same recordings are stored once and reused by the course views and the Swift development preview.

## Verification

~~~sh
swift test --package-path ios --scratch-path /tmp/artico-ios-core-tests

xcodebuild -project ios/Artico.xcodeproj -scheme Artico \
  -destination 'platform=iOS Simulator,name=iPhone 18 Pro' \
  -derivedDataPath /tmp/artico-ios-parity \
  -parallel-testing-enabled NO CODE_SIGNING_ALLOWED=NO test
~~~
