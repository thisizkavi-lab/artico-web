// Exactly one editorial decision per Vocabulary topic. Source entries and
// original audio manifests stay independent of Study presentation.
const files = import.meta.glob('./vocabularyStudyUnits[0-9]*.js', { eager:true, import:'default' })
export const vocabularyStudyInventory = Object.assign({}, ...Object.values(files))
export function vocabularyStudyPlan(topic) {
  return vocabularyStudyInventory[topic] ?? null
}
