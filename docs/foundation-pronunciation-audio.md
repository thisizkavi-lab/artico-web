# Level Zero pronunciation audio

The alphabet board and recognition exercises share the 26 American English letter names in `public/audio/alphabet/ga-v1/`. Each case uses the same file. For example, both Z and z play `z.mp3` (zee).

The IPA chart has separate controls for the isolated sound and for each whole word. The word files in `public/audio/ipa-words-ga/` use the lowercase English letters in each word as the key, without punctuation or markup. The same words in practice reuse those files. The existing Pages build generates a second set of Piper WAV files for playback failures. The IPA symbols retain the original reference audio.

The packaged MP3s are locally synthesized examples using Kokoro-82M, American voice af_heart, with explicit pronunciation inputs. They are mono at 24 kHz. The less common sounds have additional editing. The two vowels in “uh-oh” and “a’a” were synthesized separately to preserve the break. The consonant in “loch” and “challah” uses eSpeak NG /x/ with the American voice for the rest of the word. These demonstrate particular pronunciations of loanwords. Many American speakers use other pronunciations.

When editing the chart, check both the symbol and word controls by ear. Check the target sound in context, particularly for loanwords and words with more than one pronunciation. The automated tests check asset coverage and file headers. They cannot judge phonetic accuracy.
