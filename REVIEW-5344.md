# Artico 5344 web review snapshot

Review branch only. Not a deployment or a release-ready authorization or billing system. It reproduces the local 5344 app interface and course flows, including the exact TOEIC Part 2 illustration and route structure, IELTS, Home, Social Fluency with the drawn-scene default, and Chapter 146. The complete local preview is unchanged.

Audio exceptions:

- The 155 new TOEIC draft tracks generated with macOS system voices were not added to this repository. The Diagnostic, pilot and expansion practice, and Mock Forms 02/03 keep their questions, navigation, and existing visuals. The review indicates when draft audio is unavailable and does not request withheld files.
- Also held back: the separate batch of 266 new Voice/Ambience assets and six draft Social Fluency audio indexes. Existing approved Social Fluency recordings and their index remain; the player checks the clip text before using an existing recording. Unchanged IELTS recordings and the previously public TOEIC Form 01 recordings were not replaced.
- Twenty new TOEIC photographs retain individual credit and source links in [photo credits](public/assets/toeic/part1/photos/ATTRIBUTIONS.md). System-voice restrictions do not concern the TOEIC hero image.

This branch includes 5344's local demo roles; they are simulated review fixtures, not real paid account access. Review only; do not deploy the fixtures as production authentication. No learner profile data, secrets, or build output are part of this snapshot.
