// Atlas examples teach English as written and spoken. Support-language lines
// explain those same examples and are never passed to the English audio.
export const oceanNepaliNames = Object.freeze({
  'water-pacific':'प्रशान्त महासागर',
  'water-atlantic':'अटलान्टिक महासागर',
  'water-indian':'हिन्द महासागर',
  'water-arctic':'आर्कटिक महासागर',
  'water-southern':'दक्षिणी महासागर',
})
const examples = {
 'We flew across the Pacific overnight.': {
  ja:'一晩かけて飛行機で太平洋を渡りました。',
  ne:'रातभरि उडेर हामीले प्रशान्त महासागर पार गर्‍यौँ।',
  zh:'我们连夜乘飞机飞越了太平洋。',
  ko:'우리는 밤새 비행기로 태평양을 건넜어요.',
 },
 'The hotel looks out over the Pacific.': {
  ja:'ホテルから太平洋を見渡せます。',
  ne:'होटलबाट प्रशान्त महासागर देखिन्छ।',
  zh:'这家酒店可以俯瞰太平洋。',
  ko:'호텔에서 태평양이 내다보여요.',
 },
 'They live on the Atlantic coast.': {
  ja:'彼らは大西洋沿岸に住んでいます。',
  ne:'उनीहरू अटलान्टिक महासागरको तटमा बस्छन्।',
  zh:'他们住在大西洋沿岸。',
  ko:'그들은 대서양 연안에 살아요.',
 },
 'She’s crossing the Atlantic by ship.': {
  ja:'彼女は船で大西洋を渡っているところです。',
  ne:'उनी जहाजमा अटलान्टिक महासागर पार गर्दै छिन्।',
  zh:'她正在乘船横渡大西洋。',
  ko:'그녀는 배를 타고 대서양을 건너고 있어요.',
 },
 'Our flight went over the Indian Ocean.': {
  ja:'私たちの飛行機はインド洋の上空を飛びました。',
  ne:'हाम्रो विमान हिन्द महासागरमाथिबाट गयो।',
  zh:'我们的航班飞过了印度洋上空。',
  ko:'우리 비행기는 인도양 상공을 지나갔어요.',
 },
 'They tracked drifting ice in the Arctic Ocean.': {
  ja:'彼らは北極海を漂う氷の動きを追跡しました。',
  ne:'उनीहरूले आर्कटिक महासागरमा बग्दै गरेको बरफको चाल पछ्याए।',
  zh:'他们追踪了北冰洋中漂浮的海冰。',
  ko:'그들은 북극해에서 떠다니는 얼음의 움직임을 추적했어요.',
 },
 'The ship crossed the Southern Ocean on its way to Antarctica.': {
  ja:'船は南極大陸へ向かう途中で南極海を横断しました。',
  ne:'अन्टार्कटिका जाने बाटोमा जहाजले दक्षिणी महासागर पार गर्‍यो।',
  zh:'这艘船在前往南极洲的途中横渡了南冰洋。',
  ko:'그 배는 남극 대륙으로 가는 길에 남극해를 건넜어요.',
 },
}
export function oceanExampleGloss(example, lang) { return examples[example]?.[lang] ?? null }
