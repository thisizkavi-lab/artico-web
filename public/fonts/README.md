# Artico typefaces

These WOFF2 files are unmodified subsets served by the [Google Fonts CSS API](https://developers.google.com/fonts/docs/css2). Each family’s SIL Open Font License and copyright notice is included here. The license files come from the corresponding [Google Fonts family folders](https://github.com/google/fonts/tree/main/ofl).

The English interface uses Hanken Grotesk and Newsreader. Poppins is used on the landing page. Andika, Lexend and Literata are available for reading. The browser selects faces and Unicode ranges on demand from `src/web/fonts.css`. Hanken Grotesk also includes the extended Latin subset for phonetic notation.

To refresh the Latin files, request [these family, weight and optical size settings](https://fonts.googleapis.com/css2?family=Andika:ital,wght@0,400;0,700;1,400&family=Hanken+Grotesk:wght@400..800&family=Lexend:wght@300..600&family=Literata:ital,opsz,wght@0,7..72,400..600;1,7..72,400&family=Newsreader:ital,opsz,wght@0,6..72,400..500;1,6..72,400&family=Poppins:wght@400;500;600;700;800&display=swap) with a WOFF2-capable browser.

The four small label files use weight 600 and the API’s `text` parameter. Each file holds just the relevant language name. Update its subset if a label changes.

| File family | Text |
| --- | --- |
| Noto Sans JP | 日本語 |
| Noto Sans KR | 한국어 |
| Noto Sans SC | 中文 |
| Mukta | नेपाली |

For full lessons, `src/web/languageFonts.js` lists the active language stylesheets. The web app loads the selected script after rendering. The native build collects them all for offline use.
