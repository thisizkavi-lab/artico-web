# Vocabulary release checks

The release target is English vocabulary; Japanese, Nepali, Simplified Chinese and Korean explain it. A build that loads is not a word-by-word editorial pass. Record those separately. Keep the author's original word IDs and clips; mark missing media explicitly rather than substituting another sense or a synthetic voice.

| Topics | Acceptance | Evidence and limits |
| --- | --- | --- |
| 01 Countries & nationalities | Guided Practice cue now tells the learner whether to answer with the country name or the nationality. The nationality card can use the country as a hint without revealing the answer. The existing map and recordings remain. | 76 exact Practice entries (34 + 34 + 6 + 2); all indexed media paths exist, and the paired country–nationality audio keys are unchanged. The revised example distinguishes “I’m from Japan” from “I’m Japanese.” Browser checks on phone and desktop in all five UI languages; no claim that all place names are recorded. |
| 02 Numbers | Numerals, quantities and prices use examples, not unrelated mathematical symbols. Study introductions, examples and notes are translated. The localized chooser fits narrow screens and preserves all sections. | All 110 exact targets and original indexed audio paths; 16 explanation fields × five supported locales checked. Browser tested group choosing via keyboard and restored All; original numerical SVGs retained. |
| 03 onward | Use the same standard, in order. | Release-candidate route inventory covers 78 chapters and 4,139 selectable entries; pending work is semantic/editorial, not caused by routes disappearing. |

For scoped source/recording/link checks, run `node --test src/web/vocabulary*.test.js src/web/learning.test.js`. Browser checks cover actual rendered headings, blur/reveal, no overlap at 320px, locale switching, and test playback. Index/file presence is separate from listening quality.

**Release scope:** The previous release candidate was viable for an explicitly English-first web release. Complete localization cannot be claimed: per-word meaning coverage in Nepali, Simplified Chinese and Korean is partial outside the reviewed groups. Banking **PIN** has no approved original recording. Weekday and weekend use exact original Artico bytes from Lesson 16. Nothing here authorizes web publication, App Store release, or physical installation.
