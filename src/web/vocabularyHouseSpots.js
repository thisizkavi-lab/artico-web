// Coordinates belong to the original art in VocabularyHouseArt. All taught
// terms are looked up from the lesson data; unplaced entries stay in the index.
export const HOUSE_TOPIC = 9
export const wholeHouse = [0, 0, 830, 617]
export const entranceHouse = [0, 0, 830, 555]

const point = (x,y,tx=x,ty=y) => ({ x,y,tx,ty })
const cluster = (name, ja, room, bounds, location, points) => ({ name, ja, room, bounds, location, points })
export const exterior = {
  house: point(677,241,632,269),
  'roof': point(403,106,421,129),
  'door': point(372,340,405,364),
  'porch': point(335,428,362,431),
  'balcony (building)': point(542,257,520,254),
  'driveway': point(694,474,655,497),
  'garden': point(130,382,145,411),
  'lawn': point(230,495,252,502),
  'backyard': point(752,339,732,369),
}

export const rooms = {
  attic: cluster('Attic','屋根裏','attic',[204,96,416,158],point(410,194),{}),
  bedroom: cluster('Bedroom','寝室','bedroom',[134,248,257,147],point(255,316),{
    bed: point(250,299,241,340),
    'bedside table': point(177,341,183,343),
    'lamp': point(172,284,182,313),
    closet: point(357,277,342,290),
    dresser: point(321,358,329,346),
    'chest of drawers': point(346,314,363,326),
  }),
  bathroom: cluster('Bathroom','浴室','bathroom',[382,248,185,147],point(467,309),{
    bath: point(408,332,423,348),
    bathtub: point(450,356,448,349),
    shower: point(414,282,433,305),
    toilet: point(527,352,526,347),
    towel: point(480,285,485,308),
    'sink (household fixture)': point(544,291,549,320),
  }),
  study: cluster('Study','書斎','study',[555,248,180,147],point(632,316),{
    bookcase: point(584,294,585,314),
    desk: point(628,340,638,329),
    chair: point(683,347,671,340),
    light: point(663,270,653,275),
  }),
  living: cluster('Living room','居間','living room',[134,373,228,146],point(241,436),{
    'couch / sofa': point(196,435,213,449),
    cushion: point(226,409,234,437),
    armchair: point(302,464,287,455),
    rug: point(212,488,238,486),
    TV: point(320,404,314,421),
  }),
  dining: cluster('Dining room','ダイニング','dining room',[338,373,168,146],point(417,436),{
    table: point(416,439,416,459),
  }),
  kitchen: cluster('Kitchen','台所','kitchen',[481,373,252,146],point(599,431),{
    'refrigerator / fridge (short form)': point(516,417,518,452),
    cabinet: point(565,402,578,411),
    cupboard: point(621,399,624,410),
    stove: point(660,438,652,454),
    dishwasher: point(566,490,567,483),
    'trash can': point(694,479,683,481),
  }),
  basement: cluster('Basement','地下室','basement',[131,493,390,117],point(289,550),{
    freezer: point(220,550,235,566),
  }),
  laundry: cluster('Laundry room','洗濯室','laundry room',[477,493,253,117],point(594,552),{
    bin: point(685,566,671,560),
  }),
}

export const levels = {
  upstairs: point(765,293,718,293),
  downstairs: point(765,455,715,455),
  stairs: point(461,388,475,431),
}

export function locateHouseTerm(term) {
  if (Object.hasOwn(exterior,term)) return { view:'outside', zone:null }
  if (Object.hasOwn(levels,term)) return { view:'inside', zone:null }
  for (const [zone,item] of Object.entries(rooms)) {
    if (item.room === term || Object.hasOwn(item.points,term)) return { view:'inside', zone }
  }
  return null
}
export function lessonHouseRecordingTopic(term) {
  return term === 'bed' || term === 'shower' ? 4 : HOUSE_TOPIC
}
