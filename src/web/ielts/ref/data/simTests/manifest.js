/**
 * Master Catalog and Lazy Loader for Artico IELTS Flagship Simulated Tests 4 to 10.
 *
 * Paired with Test 1 (Core Reference) and Tests 2 to 3 (Baseline & Post-Study Forms),
 * this forms a curated 10-test Flagship Mock Series (equivalent to 2.5 official
 * Cambridge IELTS volumes) covering every official Academic & GT visual, letter tone,
 * essay archetype, Reading format, and Listening Part 2 map with studio multi-accent audio.
 *
 * Mirrors real IELTS exam architecture:
 * - Listening (40 Qs, 4 parts) & Speaking (3 parts) are shared across Academic
 *   and General Training per test number (`tXX-shared.js`).
 * - Academic Reading (3 full passages, 40 Qs) & Academic Writing (Task 1 visual
 *   + Task 2 essay) live in `tXX-ac.js`.
 * - General Training Reading (3 full GT sections, 40 Qs) & General Training
 *   Writing (Task 1 letter + distinct Task 2 essay) live in `tXX-gt.js`.
 *
 * Every test loads lazily on click via dynamic import so initial app load stays
 * fast and lean.
 */

export const SIM25_SPECS = [
  {
    num: 4,
    id: 'sim-04',
    lTopic: 'Cycle workshop repair, Heritage railway tour, Solar kiln project, Deep-sea hydrothermal vents',
    lHasMap: false,
    acReading: 'Early Navigation Instruments · Urban Pollinator Corridors · The Economics of Repair',
    gtReading: 'Town Tool Library & Parcel Lockers · Warehouse Forklift Safety & Shift Handover · How Salt Built Coastal Towns',
    acW1Kind: 'line',
    acW1Topic: 'Household electricity use by heating source (1995-2025)',
    acW2Type: 'Opinion (Agree or Disagree)',
    gtW1Tone: 'Formal Letter',
    gtW2Type: 'Opinion (Agree or Disagree)',
    spTopic: 'Morning routines · A skill you learned from an older person · Intergenerational learning',
  },
  {
    num: 5,
    id: 'sim-05',
    lTopic: 'Community allotment plot, Riverside Eco-Park map, Textile dye study, History of public clocks',
    lHasMap: true,
    acReading: 'Subterranean Aqueducts · Birdsong in Noisy Cities · Rethinking Memory Palaces',
    gtReading: 'Regional Rail Passes & Night Bus Routes · Office Ergonomics & Remote Equipment Policy · The Rise of Repair Cafes',
    acW1Kind: 'bar',
    acW1Topic: 'Graduate employment by sector across four regions',
    acW2Type: 'Discuss Both Views',
    gtW1Tone: 'Semi-Formal Letter',
    gtW2Type: 'Discuss Both Views',
    spTopic: 'Public parks · A local market or street you enjoy visiting · Urban commerce and public space',
  },
  {
    num: 6,
    id: 'sim-06',
    lTopic: 'Evening language course, Harbour ferry briefing, Urban heat island survey, Ancient glassmaking',
    lHasMap: false,
    acReading: 'Mycorrhizal Forest Networks · Measuring Architectural Acoustics · Why Maps Distort Space',
    gtReading: 'Municipal Recycling Guide & Bulky Waste · Hospitality Hygiene & Allergen Rules · A Brief History of Postcards',
    acW1Kind: 'pie',
    acW1Topic: 'City transport budget allocation in 2005 and 2025',
    acW2Type: 'Advantages & Disadvantages',
    gtW1Tone: 'Informal Letter',
    gtW2Type: 'Advantages & Disadvantages',
    spTopic: 'Music and listening habits · A live performance or concert · Live culture in the digital era',
  },
  {
    num: 7,
    id: 'sim-07',
    lTopic: 'Dental clinic registration, Maritime Museum floorplan, Microplastic river audit, Polar ice cores',
    lHasMap: true,
    acReading: 'Tidal Barrages and Estuaries · Cognitive Load in Wayfinding · The Invention of Standardised Screw Threads',
    gtReading: 'Adult Swimming Timetables & Pool Rules · Retail Stockroom Inventory & Returns · Living Aboard Narrowboats',
    acW1Kind: 'table',
    acW1Topic: 'Commuter travel times, costs, and satisfaction in five cities',
    acW2Type: 'Problem & Solution',
    gtW1Tone: 'Formal Letter',
    gtW2Type: 'Problem & Solution',
    spTopic: 'Weather and seasons · A journey delayed by unexpected weather · Transport resilience and climate',
  },
  {
    num: 8,
    id: 'sim-08',
    lTopic: 'Pet boarding kennel, Regional book festival, Battery recycling lab, Migration of monarch butterflies',
    lHasMap: false,
    acReading: 'Dry-Stone Walling Traditions · Sleep Architecture in Adolescents · The Paradox of Choice in Museums',
    gtReading: 'Community Hall Hire & Noise Rules · Staff First-Aid & Incident Reporting · Why Paper Maps Still Matter',
    acW1Kind: 'process',
    acW1Topic: 'Closed-loop glass bottle collection and remanufacturing',
    acW2Type: 'Direct Double-Question',
    gtW1Tone: 'Semi-Formal Letter',
    gtW2Type: 'Direct Double-Question',
    spTopic: 'Reading habits · A book or article that changed your view · Reading culture and attention',
  },
  {
    num: 9,
    id: 'sim-09',
    lTopic: 'Musical instrument hire, Arboretum visitor grounds map, Acoustic drone trial, Early printing presses',
    lHasMap: true,
    acReading: 'Salt-Tolerant Crops · How Bridges Handle Resonance · The Social Life of Public Benches',
    gtReading: 'Evening Photography Clubs & Gallery Hours · Laboratory Safety & Chemical Storage · Restoring Vintage Bicycles',
    acW1Kind: 'map',
    acW1Topic: 'Redevelopment of Northfield Rail Yard (1990 vs Today)',
    acW2Type: 'Opinion (Agree or Disagree)',
    gtW1Tone: 'Informal Letter',
    gtW2Type: 'Opinion (Agree or Disagree)',
    spTopic: 'Cooking at home · A traditional dish you prepared or shared · Food heritage and modern diets',
  },
  {
    num: 10,
    id: 'sim-10',
    lTopic: 'Holiday cottage rental, Volunteer trail maintenance, Soil carbon experiment, Origins of zero',
    lHasMap: false,
    acReading: 'Bioluminescent Marine Life · Typography and Reading Speed · Geothermal Heating in Cold Climates',
    gtReading: 'Local Clinic Appointments & Prescription Renewals · Onboarding New Kitchen Staff · The Art of Dry-Land Rowing',
    acW1Kind: 'mixed',
    acW1Topic: 'Library book loans (line) and membership by age group (pie)',
    acW2Type: 'Discuss Both Views',
    gtW1Tone: 'Formal Letter',
    gtW2Type: 'Discuss Both Views',
    spTopic: 'Daily travel · A quiet place where you can concentrate · Noise and solitude in modern life',
  },
]

const SHARED_LOADERS = {
  '04': () => import('./t04-shared.js'),
  '05': () => import('./t05-shared.js'),
  '06': () => import('./t06-shared.js'),
  '07': () => import('./t07-shared.js'),
  '08': () => import('./t08-shared.js'),
  '09': () => import('./t09-shared.js'),
  '10': () => import('./t10-shared.js'),
}

const AC_LOADERS = {
  '04': () => import('./t04-ac.js'),
  '05': () => import('./t05-ac.js'),
  '06': () => import('./t06-ac.js'),
  '07': () => import('./t07-ac.js'),
  '08': () => import('./t08-ac.js'),
  '09': () => import('./t09-ac.js'),
  '10': () => import('./t10-ac.js'),
}

const GT_LOADERS = {
  '04': () => import('./t04-gt.js'),
  '05': () => import('./t05-gt.js'),
  '06': () => import('./t06-gt.js'),
  '07': () => import('./t07-gt.js'),
  '08': () => import('./t08-gt.js'),
  '09': () => import('./t09-gt.js'),
  '10': () => import('./t10-gt.js'),
}

export function getSim25CatalogEntries(isGt = false) {
  return SIM25_SPECS.map((spec) => ({
    id: spec.id,
    number: spec.num,
    title: `Simulated test · ${spec.num}`,
    subtitle: isGt
      ? '40 Listening · 40 General Training Reading · GT Letter + Essay · 3-Part Speaking'
      : '40 Listening · 40 Academic Reading · Academic Report + Essay · 3-Part Speaking',
    durationLabel: 'About 2 h 42 min',
    source: 'sim25',
    isLazy: true,
    spec,
  }))
}

export async function loadSim25Form(setId, isGt = false) {
  const spec = SIM25_SPECS.find((s) => s.id === setId)
  if (!spec) return null
  const pad = String(spec.num).padStart(2, '0')
  const loadShared = SHARED_LOADERS[pad]
  const loadTrack = (isGt ? GT_LOADERS : AC_LOADERS)[pad]
  if (!loadShared || !loadTrack) {
    throw new Error(`Simulated test ${spec.num} loader not found`)
  }

  const [sharedMod, trackMod, timingsMod] = await Promise.all([
    loadShared(),
    loadTrack(),
    import('./audioTimingsSim25.js'),
  ])

  const shared = sharedMod.default || sharedMod[`SIM_${pad}_SHARED`]
  const trackData = trackMod.default || trackMod[isGt ? `SIM_${pad}_GT` : `SIM_${pad}_AC`]
  const timings = timingsMod.AUDIO_TIMINGS_SIM25 || {}

  return {
    form: {
      id: spec.id,
      track: isGt ? 'gt' : 'academic',
      title: `Simulated test · ${spec.num}`,
      subtitle: isGt
        ? '40 Listening · 40 General Training Reading · GT Letter + Essay · 3-Part Speaking'
        : '40 Listening · 40 Academic Reading · Academic Report + Essay · 3-Part Speaking',
      listening: shared.listening,
      speaking: shared.speaking,
      reading: trackData.reading,
      writing: trackData.writing,
    },
    number: spec.num,
    timings,
  }
}
