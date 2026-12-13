// A variable weight range uses one file per script subset across the UI's weights.
// These same stylesheets are collected at build time for the offline iOS app.
const api = 'https://fonts.googleapis.com/css2?family='
export const languageFonts = {
  ja: api + 'Noto+Sans+JP:wght@300..700&display=swap',
  ko: api + 'Noto+Sans+KR:wght@300..700&display=swap',
  zh: api + 'Noto+Sans+SC:wght@300..700&display=swap',
  ne: api + 'Mukta:wght@300;400;500;600;700&display=swap',
}
