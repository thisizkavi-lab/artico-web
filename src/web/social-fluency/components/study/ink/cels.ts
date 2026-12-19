import type { Look, Pose } from './direction';

export type ArtImage = HTMLImageElement | ImageBitmap;
export type Art = Record<string, ArtImage>;
type Pen = CanvasRenderingContext2D;

const pathCache = new Map<string, Path2D>();
function cachedPath(d: string): Path2D {
  let p = pathCache.get(d);
  if (!p) {
    p = new Path2D(d);
    pathCache.set(d, p);
  }
  return p;
}
export type Atlas =
  | 'ted-pair' | 'ted-emma' | 'ted-emma-box' | 'ted-sakura' | 'ted-sakura-extra' | 'ted-sakura-coffee'
  | 'ted-sakura-seat' | 'ted-emma-seat' | 'ted-jisoo' | 'ted-wei'
  | 'ted-sam-seat' | 'ted-raju-seat' | 'ted-hannah-seat' | 'ted-kenji-seat'
  | 'ted-hannah-stand' | 'ted-kenji-stand' | 'ted-raju-stand' | 'ted-sam-stand'
  | 'ted-asha-stand' | 'ted-asha-seat' | 'ted-wei-stand'
  | 'ted-jake-stand' | 'ted-jake-seat' | 'ted-sabina-stand' | 'ted-sabina-seat'
  | 'ted-minho-stand' | 'ted-momo-stand' | 'ted-rohan-stand' | 'ted-rohan-seat'
  | 'ted-jisoo-stand' | 'ted-shopper-stand' | 'ted-mei-stand'
  | 'ted-minho-seat' | 'ted-momo-seat' | 'ted-mei-seat' | 'ted-sara-stand' | 'ted-luke-stand'
  | 'ted-staff-stand' | 'ted-agent-stand' | 'ted-clinician-stand' | 'ted-senior-seat'
  | 'ted-props' | 'ted-work-props' | 'ted-call-props';

export interface Cel {
  atlas: Atlas;
  // Source x extents, registration x, crown and sole y, in original pixels.
  box: [number, number, number, number, number];
  // Mouth centre, width, tilt. Mark the two eye centres only for open eyes.
  lips: [number, number, number, number];
  eyes?: [number, number, number, number];
  skin: string;
  glasses?: boolean;
  beard?: boolean;
  /** Mirror cel horizontally around its registration origin so any 1-sided sheet is bilateral. */
  flipX?: boolean;
}

// De-polished flat-matte Denys Spolitak / TED-Ed character cels.
// Registered on planted shoes or chair legs so gestures never shift or rescale chairs/bodies.
export const cels: Record<Pose, Cel> = {
  // Standing Neighbor & Emma (ted-pair + ted-emma)
  wait:     { atlas:'ted-pair', box:[110,342,260,83,704],  lips:[266.5,196.2,22,0],     eyes:[251.3,155.4,282.8,155.2], skin:'#f1c09b', glasses:true, beard:true },
  explain:  { atlas:'ted-pair', box:[392,704,540,83,704],  lips:[547.7,196.3,22,.02],   eyes:[532.2,156.1,563.3,156.2], skin:'#f0c29f', glasses:true, beard:true },
  wave:     { atlas:'ted-pair', box:[710,984,838,97,697],  lips:[847.6,194.3,28,.12],   eyes:[838.8,163.2,868.2,163.2], skin:'#f7cbab' },
  wave_mid: { atlas:'ted-pair', box:[1016,1248,1125,97,697], lips:[1145.8,194.9,28,.12], eyes:[1137.8,163.4,1167.2,163.5], skin:'#f6caaa' },
  pass:     { atlas:'ted-pair', box:[1016,1248,1125,97,697], lips:[1145.8,194.9,28,.12], eyes:[1137.8,163.4,1167.2,163.5], skin:'#f6caaa' },
  pocket:   { atlas:'ted-emma', box:[136,340,249,99,706],  lips:[262.3,201.4,28,.12],   eyes:[254.1,170.5,283.6,170.6], skin:'#fbcdac' },
  lean:     { atlas:'ted-emma', box:[430,634,545,99,706],  lips:[573.6,199.0,28,.14],   eyes:[569.5,167.7,599.2,171.2], skin:'#f9cbac' },
  ask:      { atlas:'ted-emma', box:[722,1008,835,99,706], lips:[845.9,194.8,28,.12],   eyes:[837.9,164.2,867.3,164.2], skin:'#f9ccac' },
  busy:     { atlas:'ted-emma', box:[1024,1234,1134,99,706], lips:[1145.9,195.3,28,.12], skin:'#f9cbaa' },
  // Standing Emma holding Wei's top cardboard delivery box (ted-emma-box, l5-conv-2 T3-T4)
  emma_stand_box_hold: { atlas:'ted-emma-box', box:[222,458,324,99,706],  lips:[336.5,197.0,28,.12], eyes:[327.0,166.0,357.5,166.0], skin:'#fbcdab' },
  emma_stand_box_door: { atlas:'ted-emma-box', box:[828,1133,960,99,706], lips:[972.5,197.0,28,.12], eyes:[963.0,166.0,993.5,166.0], skin:'#fbceac' },

  // Standing Sakura (ted-sakura + ted-sakura-extra)
  stride:   { atlas:'ted-sakura', box:[120,366,235,117,693],  lips:[230.5,222.3,23,-.04], eyes:[210.0,191.7,242.6,192.1], skin:'#f7c9a6' },
  land:     { atlas:'ted-sakura', box:[742,930,820,117,701],  lips:[818.2,217.5,27,-.10], eyes:[797.9,188.8,830.7,187.6], skin:'#f6caa6' },
  queue:    { atlas:'ted-sakura', box:[438,634,550,117,701],  lips:[513.3,224.5,22,.02],  eyes:[496.4,193.3,527.9,194.1], skin:'#f8cca9' },
  turn:     { atlas:'ted-sakura', box:[742,930,820,117,701],  lips:[818.2,217.5,27,-.10], eyes:[797.9,188.8,830.7,187.6], skin:'#f6caa6' },
  listen:   { atlas:'ted-sakura', box:[1042,1218,1114,117,701], lips:[1112.4,218.1,27,-.08], eyes:[1091.7,188.2,1125.2,188.4], skin:'#f5c9a6' },
  warm:     { atlas:'ted-sakura-extra', box:[100,336,232,118,701], lips:[232.3,221.8,28,-.10], skin:'#f7caa8' },
  settle:   { atlas:'ted-sakura-extra', box:[100,336,232,118,701], lips:[232.3,221.8,28,-.10], skin:'#f7caa8' },
  hesitate: { atlas:'ted-sakura-extra', box:[414,630,526,118,701], lips:[527.5,222.3,24,-.10], eyes:[500.9,191.7,534.9,190.5], skin:'#f6c9a3' },
  soften:   { atlas:'ted-sakura-extra', box:[668,922,820,118,701], lips:[817.1,218.3,24,-.05], eyes:[797.7,189.2,831.3,189.2], skin:'#f7caa6' },
  sheepish: { atlas:'ted-sakura-extra', box:[970,1258,1113,118,701], lips:[1116.7,216.9,28,-.12], eyes:[1091.5,188.9,1124.9,188.9], skin:'#f6cba9' },
  // Standing Sakura holding a takeaway coffee cup (ted-sakura-coffee, l1-conv-2)
  sakura_stand_coffee_hold: { atlas:'ted-sakura-coffee', box:[252,430,330,117,701],  lips:[330.0,219.5,26,-.08],  eyes:[310.0,189.0,343.5,190.0],   skin:'#fbcea7' },
  sakura_stand_coffee_show: { atlas:'ted-sakura-coffee', box:[918,1131,1028,117,701], lips:[1026.5,219.5,27,-.08], eyes:[1008.0,189.0,1041.5,189.0], skin:'#f9cda7' },

  // Seated Sakura (ted-sakura-seat, unified chair scale top=125, sole=701)
  think:        { atlas:'ted-sakura-seat', box:[95,364,228,125,701],   lips:[188,258,22,.04],       eyes:[169.3,235.3,204.0,234.6], skin:'#fbcdac' },
  notice:       { atlas:'ted-sakura-seat', box:[672,972,836,125,701],  lips:[837.0,230.6,28,-.10],  eyes:[815.7,201.2,850.0,201.0], skin:'#fbcdab' },
  offer:        { atlas:'ted-sakura-seat', box:[672,972,836,125,701],  lips:[837.0,230.6,28,-.10],  eyes:[815.7,201.2,850.0,201.0], skin:'#fbcdab' },
  sakura_reach: { atlas:'ted-sakura-seat', box:[672,972,836,125,701],  lips:[837.0,230.6,28,-.10],  eyes:[815.7,201.2,850.0,201.0], skin:'#fbcdab' },
  rest:         { atlas:'ted-sakura-seat', box:[390,660,525,125,701],  lips:[525.8,230.9,26,-.08],  eyes:[504.3,199.5,538.9,198.9], skin:'#f9ccab' },
  cup:          { atlas:'ted-sakura-seat', box:[1000,1272,1135,125,701], lips:[1137.9,230.8,27,-.08], eyes:[1116.0,199.6,1151.1,199.6], skin:'#f9cdab' },

  // Seated Emma (ted-emma-seat, unified chair scale top=128, sole=701)
  emma_seat_listen:        { atlas:'ted-emma-seat', box:[35,305,169,128,701],    lips:[181.7,234.0,28,.12],   eyes:[168.8,203.3,201.6,203.2], skin:'#fcccac' },
  emma_seat_ask:           { atlas:'ted-emma-seat', box:[340,634,474,128,701],   lips:[475.3,230.9,28,.10],   eyes:[462.2,199.8,495.9,200.2], skin:'#fbccad' },
  emma_seat_cup:           { atlas:'ted-emma-seat', box:[669,939,804,128,701],   lips:[804.9,230.8,28,.10],   eyes:[791.0,199.5,824.9,199.8], skin:'#fbccac' },
  emma_seat_left_listen:   { atlas:'ted-emma-seat', box:[974,1244,1109,128,701], lips:[1097.3,234.0,28,-.12], eyes:[1077.4,203.2,1110.2,203.3], skin:'#fbccac' },
  emma_seat_left_reassure: { atlas:'ted-emma-seat', box:[1279,1550,1414,128,701], lips:[1415.8,230.5,28,-.12], eyes:[1395.4,199.6,1429.0,199.3], skin:'#fbcdad' },

  // Seated Jisoo (ted-jisoo, unified chair scale top=128, sole=701)
  jisoo_bag_bump:  { atlas:'ted-jisoo', box:[35,364,169,128,701],    lips:[206.5,258.5,28,.14], eyes:[199.0,225.8,230.8,231.8], skin:'#f5c6a0' },
  jisoo_apologize: { atlas:'ted-jisoo', box:[399,666,533,128,701],   lips:[534.1,229.8,28,.06], eyes:[520.2,198.9,553.6,198.9], skin:'#f5c79f' },
  jisoo_listen:    { atlas:'ted-jisoo', box:[701,969,836,128,701],   lips:[838.0,229.6,28,.10], eyes:[823.8,198.3,857.4,198.9], skin:'#f4c69d' },
  jisoo_yield:     { atlas:'ted-jisoo', box:[1004,1305,1139,128,701], lips:[1139.6,229.4,28,.12], eyes:[1126.1,198.0,1159.1,198.9], skin:'#f6c7a0' },

  // Seated Wei (ted-wei, unified chair scale top=129, sole=702, glasses-safe patches)
  wei_listen:     { atlas:'ted-wei', box:[89,364,228,129,702],   lips:[224.7,232.5,26,0],    eyes:[207.1,197.0,240.1,197.3], skin:'#f7c59b', glasses:true },
  wei_wraps:      { atlas:'ted-wei', box:[387,660,525,129,702],  lips:[524.7,230.9,28,-.10], eyes:[504.5,197.1,537.6,197.1], skin:'#f6c69c', glasses:true },
  wei_good_news:  { atlas:'ted-wei', box:[668,972,837,129,702],  lips:[836.2,230.7,28,-.12], eyes:[816.0,197.0,848.7,197.2], skin:'#f5c49a', glasses:true },
  wei_appreciate: { atlas:'ted-wei', box:[998,1272,1136,129,702], lips:[1131.3,237.9,28,-.11], eyes:[1110.0,205.0,1142.3,203.4], skin:'#f6c499', glasses:true },

  // Seated Sam (ted-sam-seat: 4 right-facing left-seat poses + 2 left-facing right-seat poses)
  sam_seat_listen:      { atlas:'ted-sam-seat', box:[37,337,199,100,702],    lips:[198.5,200.5,27,.08],  eyes:[182.5,169.6,212.1,169.7], skin:'#f4bb93' },
  sam_seat_ask:         { atlas:'ted-sam-seat', box:[376,670,521,133,702],   lips:[520.0,231.0,27,.10],  eyes:[504.5,201.0,533.1,201.2], skin:'#f5bc95' },
  sam_seat_realize:     { atlas:'ted-sam-seat', box:[710,982,852,134,702],   lips:[851.5,230.5,27,.10],  eyes:[836.5,202.0,865.3,201.9], skin:'#f7bb94' },
  sam_seat_reassure:    { atlas:'ted-sam-seat', box:[1020,1293,1164,135,702], lips:[1163.5,232.0,27,.10], eyes:[1147.9,203.1,1176.5,203.1], skin:'#f6bb93' },
  sam_seat_left_listen: { atlas:'ted-sam-seat', box:[1331,1632,1470,100,702], lips:[1469.0,200.5,27,-.08], eyes:[1456.2,169.8,1486.0,169.6], skin:'#f4bb93' },
  sam_seat_left_ask:    { atlas:'ted-sam-seat', box:[1670,1963,1820,133,702], lips:[1819.0,230.5,27,-.10], eyes:[1807.5,201.0,1835.9,200.7], skin:'#f5bc95' },

  // Seated Raju (ted-raju-seat: 4 left-facing right-seat poses, beard-safe mouth patches)
  raju_seat_listen:  { atlas:'ted-raju-seat', box:[91,363,225,129,702],   lips:[225.0,232.0,25,0],    eyes:[207.6,197.8,240.9,197.7], skin:'#eab283', beard:true },
  raju_seat_search:  { atlas:'ted-raju-seat', box:[389,660,521,129,702],  lips:[519.5,232.5,23,-.02], eyes:[504.6,197.9,536.9,197.8], skin:'#edb484', beard:true },
  raju_seat_snap:    { atlas:'ted-raju-seat', box:[669,971,833,130,702],  lips:[835.5,231.6,26,-.10], eyes:[816.1,197.2,849.0,196.9], skin:'#eab283', beard:true },
  raju_seat_explain: { atlas:'ted-raju-seat', box:[999,1270,1127,133,702], lips:[1132.5,237.2,26,-.10], eyes:[1110.4,205.4,1142.9,203.6], skin:'#eab386', beard:true },

  // Seated Hannah (ted-hannah-seat: poses 0..3 face LEFT for right seat, poses 4..7 face RIGHT for left seat)
  hannah_seat_left_listen:   { atlas:'ted-hannah-seat', box:[35,306,167,140,702],    lips:[167.5,235.5,26,0],    eyes:[151.1,205.6,182.0,205.5], skin:'#c98b62' },
  hannah_seat_left_story:    { atlas:'ted-hannah-seat', box:[343,619,480,140,702],   lips:[481.0,235.5,26,-.06], eyes:[464.5,206.4,494.7,206.5], skin:'#c68860' },
  hannah_seat_left_ask:      { atlas:'ted-hannah-seat', box:[656,957,818,140,702],   lips:[819.0,235.0,27,-.08], eyes:[803.0,205.3,833.4,205.3], skin:'#c88962' },
  hannah_seat_left_reassure: { atlas:'ted-hannah-seat', box:[994,1265,1125,140,702], lips:[1125.5,235.0,27,-.08], eyes:[1109.2,205.4,1140.2,205.4], skin:'#c88a61' },
  hannah_seat_listen:        { atlas:'ted-hannah-seat', box:[1303,1574,1442,140,702], lips:[1441.0,235.5,26,0],   eyes:[1426.4,205.4,1457.3,205.5], skin:'#c98b62' },
  hannah_seat_story:         { atlas:'ted-hannah-seat', box:[1611,1886,1750,140,702], lips:[1748.5,235.5,26,.06], eyes:[1734.6,206.3,1765.3,206.3], skin:'#c6885f' },
  hannah_seat_ask:           { atlas:'ted-hannah-seat', box:[1923,2225,2062,140,702], lips:[2061.5,235.0,27,.08], eyes:[2047.1,205.3,2077.7,205.4], skin:'#c88962' },
  hannah_seat_reassure:      { atlas:'ted-hannah-seat', box:[2261,2531,2402,140,702], lips:[2400.5,235.0,27,.08], eyes:[2386.2,205.4,2417.2,205.5], skin:'#c88a61' },

  // Seated Kenji (ted-kenji-seat: poses 0..3 face LEFT for right seat, poses 4..7 face RIGHT for left seat)
  kenji_seat_listen:         { atlas:'ted-kenji-seat', box:[35,307,168,131,702],    lips:[169.0,233.0,26,0],    eyes:[151.1,198.9,184.9,198.9], skin:'#f8c598' },
  kenji_seat_think:          { atlas:'ted-kenji-seat', box:[344,614,475,131,702],   lips:[478.5,232.5,25,-.04], eyes:[458.7,199.7,491.8,199.8], skin:'#f7c597' },
  kenji_seat_explain:        { atlas:'ted-kenji-seat', box:[651,952,813,131,702],   lips:[817.0,231.5,27,-.08], eyes:[796.8,199.0,829.5,198.9], skin:'#f8c698' },
  kenji_seat_reassure:       { atlas:'ted-kenji-seat', box:[989,1260,1117,132,702], lips:[1121.0,233.5,27,-.08], eyes:[1100.8,202.0,1133.5,201.0], skin:'#f7c698' },
  kenji_seat_right_listen:   { atlas:'ted-kenji-seat', box:[1298,1569,1437,131,702], lips:[1436.0,233.0,26,0],   eyes:[1419.7,198.8,1453.4,198.9], skin:'#f8c598' },
  kenji_seat_right_think:    { atlas:'ted-kenji-seat', box:[1606,1877,1745,131,702], lips:[1742.0,232.5,25,.04], eyes:[1728.5,199.6,1761.7,199.7], skin:'#f7c597' },
  kenji_seat_right_explain:  { atlas:'ted-kenji-seat', box:[1914,2215,2052,131,702], lips:[2048.5,231.5,27,.08], eyes:[2036.3,199.0,2068.4,199.2], skin:'#f8c698' },
  kenji_seat_right_reassure: { atlas:'ted-kenji-seat', box:[2251,2522,2394,132,702], lips:[2390.0,233.5,27,.08], eyes:[2377.9,201.0,2410.3,202.0], skin:'#f7c699' },

  // Standing Hannah (ted-hannah-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side)
  hannah_stand_left_listen: { atlas:'ted-hannah-stand', box:[35,214,104,114,699],    lips:[105.0,204.0,25,0],    eyes:[89.0,176.5,118.3,176.0],   skin:'#c78a61' },
  hannah_stand_left_ask:    { atlas:'ted-hannah-stand', box:[251,500,390,114,699],   lips:[391.0,203.0,26,-.06], eyes:[376.3,176.4,404.0,175.9],  skin:'#c88b63' },
  hannah_stand_left_hip:    { atlas:'ted-hannah-stand', box:[537,804,671,114,699],   lips:[672.5,203.5,26,-.06], eyes:[656.5,176.6,685.0,176.5],  skin:'#ca8d64' },
  hannah_stand_left_warm:   { atlas:'ted-hannah-stand', box:[841,1022,912,114,699],  lips:[913.0,203.0,26,-.08], eyes:[897.5,176.7,926.3,176.5],  skin:'#c88c63' },
  hannah_stand_listen:      { atlas:'ted-hannah-stand', box:[1059,1238,1170,114,699], lips:[1168.0,204.0,25,0],   eyes:[1155.0,176.1,1184.5,176.2], skin:'#c78a61' },
  hannah_stand_ask:         { atlas:'ted-hannah-stand', box:[1276,1524,1385,114,699], lips:[1384.0,203.0,26,.06], eyes:[1371.1,175.9,1399.6,176.0], skin:'#c88b63' },
  hannah_stand_hip:         { atlas:'ted-hannah-stand', box:[1561,1828,1694,114,699], lips:[1693.5,203.5,26,.06], eyes:[1680.1,176.3,1708.8,176.6], skin:'#ca8d64' },
  hannah_stand_warm:        { atlas:'ted-hannah-stand', box:[1866,2046,1976,114,699], lips:[1974.0,203.0,26,.08], eyes:[1961.2,176.5,1990.0,176.6], skin:'#c88c62' },

  // Standing Kenji (ted-kenji-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side)
  kenji_stand_listen:        { atlas:'ted-kenji-stand', box:[35,220,103,123,703],    lips:[103.5,220.5,26,0],    eyes:[86.2,187.9,118.8,187.7],   skin:'#f9c697' },
  kenji_stand_think:         { atlas:'ted-kenji-stand', box:[257,454,337,123,703],   lips:[340.0,219.5,25,-.04], eyes:[321.5,188.8,353.0,188.6],  skin:'#f8c493' },
  kenji_stand_explain:       { atlas:'ted-kenji-stand', box:[491,760,648,123,703],   lips:[651.5,218.5,26,-.08], eyes:[632.9,187.9,663.3,187.8],  skin:'#f8c696' },
  kenji_stand_mug:           { atlas:'ted-kenji-stand', box:[797,1046,925,123,703],  lips:[928.5,219.5,26,-.08], eyes:[909.7,188.7,940.6,188.1],  skin:'#f8c597' },
  kenji_stand_right_listen:  { atlas:'ted-kenji-stand', box:[1084,1269,1201,123,703], lips:[1200.0,220.5,26,0],   eyes:[1184.9,187.6,1216.7,187.8], skin:'#f9c697' },
  kenji_stand_right_think:   { atlas:'ted-kenji-stand', box:[1305,1502,1422,123,703], lips:[1419.5,220.0,25,.04], eyes:[1406.6,188.6,1437.9,188.6], skin:'#f8c493' },
  kenji_stand_right_explain: { atlas:'ted-kenji-stand', box:[1540,1807,1651,123,703], lips:[1648.0,218.5,26,.08], eyes:[1635.9,187.7,1666.7,187.9], skin:'#f8c796' },
  kenji_stand_right_mug:     { atlas:'ted-kenji-stand', box:[1846,2094,1966,123,703], lips:[1963.5,219.5,26,.08], eyes:[1950.3,188.3,1981.8,188.7], skin:'#f8c597' },

  // Standing Raju (ted-raju-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left/mid side)
  raju_stand_listen:         { atlas:'ted-raju-stand', box:[35,234,111,100,702],    lips:[113.0,197.0,25,0],    eyes:[95.3,166.2,125.9,166.0],   skin:'#da9c70', beard:true },
  raju_stand_wave:           { atlas:'ted-raju-stand', box:[271,489,346,100,702],   lips:[349.5,196.0,25,-.06], eyes:[331.1,166.1,361.7,166.0],  skin:'#da9b6f', beard:true },
  raju_stand_explain:        { atlas:'ted-raju-stand', box:[526,797,679,100,702],   lips:[682.0,196.5,25,-.06], eyes:[664.0,166.2,694.8,166.0],  skin:'#d99a6d', beard:true },
  raju_stand_warm:           { atlas:'ted-raju-stand', box:[834,1034,915,100,702],  lips:[917.5,196.5,25,-.06], eyes:[900.2,166.1,930.4,166.2],  skin:'#da9d72', beard:true },
  raju_stand_r_listen:       { atlas:'ted-raju-stand', box:[1072,1269,1195,100,702], lips:[1192.5,197.0,25,0],   eyes:[1179.6,165.9,1210.0,166.1], skin:'#da9c6f', beard:true },
  raju_stand_r_wave:         { atlas:'ted-raju-stand', box:[1308,1525,1450,100,702], lips:[1447.0,196.0,25,.06], eyes:[1434.8,166.0,1465.4,166.1], skin:'#da9b6f', beard:true },
  raju_stand_r_explain:      { atlas:'ted-raju-stand', box:[1562,1834,1680,100,702], lips:[1677.5,196.0,25,.06], eyes:[1665.2,166.3,1695.0,166.2], skin:'#d99b6d', beard:true },
  raju_stand_r_warm:         { atlas:'ted-raju-stand', box:[1871,2069,1989,100,702], lips:[1986.5,196.0,25,.06], eyes:[1973.3,166.0,2004.0,166.2], skin:'#da9d72', beard:true },

  // Standing Sam (ted-sam-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side)
  sam_stand_listen:          { atlas:'ted-sam-stand', box:[35,239,110,83,699],     lips:[112.5,178.5,25,0],    eyes:[95.2,150.1,124.2,149.9],   skin:'#f4c198' },
  sam_stand_ask:             { atlas:'ted-sam-stand', box:[275,542,420,84,701],    lips:[421.0,181.5,25,-.06], eyes:[404.7,152.3,434.4,151.6],  skin:'#f5bf96' },
  sam_stand_gesture:         { atlas:'ted-sam-stand', box:[579,840,718,84,701],    lips:[719.5,182.5,25,-.06], eyes:[703.4,152.2,732.3,152.2],  skin:'#f5c299' },
  sam_stand_warm:            { atlas:'ted-sam-stand', box:[877,1135,1010,83,699],  lips:[1013.0,178.5,25,-.06], eyes:[995.7,150.1,1024.6,150.0], skin:'#f5c097' },
  sam_stand_r_listen:        { atlas:'ted-sam-stand', box:[1172,1375,1301,83,699], lips:[1298.5,178.5,25,0],   eyes:[1286.8,149.9,1315.8,150.1], skin:'#f4c198' },
  sam_stand_r_ask:           { atlas:'ted-sam-stand', box:[1412,1679,1534,84,701], lips:[1533.0,181.5,25,.06], eyes:[1519.6,151.6,1549.3,152.3], skin:'#f5bf96' },
  sam_stand_r_gesture:       { atlas:'ted-sam-stand', box:[1716,1977,1838,84,701], lips:[1836.5,182.5,25,.06], eyes:[1823.7,152.2,1852.6,152.2], skin:'#f5c299' },
  sam_stand_r_warm:          { atlas:'ted-sam-stand', box:[2015,2271,2140,83,699], lips:[2137.0,178.5,25,.06], eyes:[2125.4,150.0,2154.3,150.1], skin:'#f5c097' },

  // Standing Asha / Maya (ted-asha-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side)
  asha_stand_listen:         { atlas:'ted-asha-stand', box:[35,231,110,86,700],     lips:[113.0,179.0,25,0],    eyes:[94.1,150.8,125.3,150.3],   skin:'#d4966a' },
  asha_stand_ask:            { atlas:'ted-asha-stand', box:[269,511,398,91,701],    lips:[400.5,185.0,25,-.06], eyes:[383.3,155.8,413.6,155.6],  skin:'#d09268' },
  asha_stand_warm:           { atlas:'ted-asha-stand', box:[548,784,674,86,701],    lips:[676.5,179.5,25,-.06], eyes:[658.0,151.1,689.6,151.0],  skin:'#d29468' },
  asha_stand_umbrella:       { atlas:'ted-asha-stand', box:[821,1049,928,86,700],   lips:[929.5,178.0,25,-.06], eyes:[912.1,149.2,943.7,149.1],  skin:'#d39267' },
  asha_stand_r_listen:       { atlas:'ted-asha-stand', box:[1086,1282,1207,86,700], lips:[1204.0,179.0,25,0],   eyes:[1191.7,150.3,1222.9,150.8], skin:'#d4966a' },
  asha_stand_r_ask:          { atlas:'ted-asha-stand', box:[1319,1562,1432,91,701], lips:[1429.5,185.0,25,.06], eyes:[1416.4,155.6,1446.7,155.8], skin:'#d09268' },
  asha_stand_r_warm:         { atlas:'ted-asha-stand', box:[1599,1835,1709,86,701], lips:[1706.5,179.5,25,.06], eyes:[1693.4,151.0,1725.0,151.1], skin:'#d29468' },
  asha_stand_r_umbrella:     { atlas:'ted-asha-stand', box:[1872,2101,1993,86,700], lips:[1991.5,178.0,25,.06], eyes:[1977.3,149.1,2008.9,149.2], skin:'#d39267' },

  // Seated Asha / Maya (ted-asha-seat: poses 0..3 face LEFT for right seat, poses 4..7 face RIGHT for left seat)
  asha_seat_listen:          { atlas:'ted-asha-seat', box:[35,313,169,122,701],     lips:[171.5,219.0,25,0],    eyes:[152.7,189.0,185.9,188.6],   skin:'#db9a6d' },
  asha_seat_point:           { atlas:'ted-asha-seat', box:[350,642,500,122,701],    lips:[501.5,219.0,25,-.06], eyes:[483.3,188.8,515.9,188.5],   skin:'#dd9b6d' },
  asha_seat_ask:             { atlas:'ted-asha-seat', box:[679,963,820,122,701],    lips:[822.5,219.0,25,-.06], eyes:[803.6,189.0,836.4,188.5],   skin:'#dfa075' },
  asha_seat_warm:            { atlas:'ted-asha-seat', box:[1001,1279,1135,122,701], lips:[1137.5,219.0,25,-.06], eyes:[1118.5,188.9,1151.7,188.5], skin:'#de976a' },
  asha_seat_r_listen:        { atlas:'ted-asha-seat', box:[1316,1594,1460,122,701], lips:[1457.5,219.0,25,0],   eyes:[1443.1,188.6,1476.3,189.0], skin:'#db9a6d' },
  asha_seat_r_point:         { atlas:'ted-asha-seat', box:[1631,1923,1773,122,701], lips:[1771.5,219.0,25,.06], eyes:[1757.1,188.5,1789.7,188.8], skin:'#dd9b6d' },
  asha_seat_r_ask:           { atlas:'ted-asha-seat', box:[1960,2244,2103,122,701], lips:[2100.5,219.0,25,.06], eyes:[2086.6,188.5,2119.4,189.0], skin:'#dfa075' },
  asha_seat_r_warm:          { atlas:'ted-asha-seat', box:[2281,2559,2425,122,701], lips:[2422.5,219.0,25,.06], eyes:[2408.3,188.5,2441.5,188.9], skin:'#de976a' },

  // Standing Wei (ted-wei-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side, glasses-safe)
  wei_stand_listen:          { atlas:'ted-wei-stand', box:[35,245,118,66,701],      lips:[121.5,158.5,25,0],    eyes:[103.8,129.8,131.4,129.6],   skin:'#f4c49b', glasses:true },
  wei_stand_ask:             { atlas:'ted-wei-stand', box:[283,569,444,73,702],     lips:[446.0,165.5,25,-.06], eyes:[430.2,135.9,457.7,135.5],   skin:'#f3c7a1', glasses:true },
  wei_stand_boxes_hold:      { atlas:'ted-wei-stand', box:[606,837,719,68,702],     lips:[722.0,159.0,25,-.06], eyes:[704.6,130.2,732.7,130.3],   skin:'#f3c49f', glasses:true },
  wei_stand_boxes_thanks:    { atlas:'ted-wei-stand', box:[875,1097,949,66,701],    lips:[951.5,159.0,25,-.06], eyes:[934.1,130.1,963.0,129.7],   skin:'#f4c6a1', glasses:true },
  wei_stand_r_listen:        { atlas:'ted-wei-stand', box:[1134,1344,1261,66,701],  lips:[1257.5,158.5,25,0],   eyes:[1247.6,129.6,1275.2,129.8], skin:'#f4c49b', glasses:true },
  wei_stand_r_ask:           { atlas:'ted-wei-stand', box:[1381,1669,1506,73,702],  lips:[1504.0,165.5,25,.06], eyes:[1492.3,135.5,1519.8,135.9], skin:'#f3c7a1', glasses:true },
  wei_stand_r_boxes_hold:    { atlas:'ted-wei-stand', box:[1706,1936,1824,68,702],  lips:[1821.0,159.0,25,.06], eyes:[1810.3,130.3,1838.4,130.2], skin:'#f3c49f', glasses:true },
  wei_stand_r_boxes_thanks:  { atlas:'ted-wei-stand', box:[1973,2195,2121,66,701],  lips:[2118.5,159.0,25,.06], eyes:[2107.0,129.7,2135.9,130.1], skin:'#f4c6a1', glasses:true },

  // Standing Jake / Ben (ted-jake-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side)
  jake_stand_listen:         { atlas:'ted-jake-stand', box:[35,248,115,65,701],     lips:[118.0,159.0,25,0],    eyes:[100.1,131.0,129.2,130.7],   skin:'#f7c49d' },
  jake_stand_explain:        { atlas:'ted-jake-stand', box:[285,545,427,65,701],    lips:[429.0,161.5,25,-.06], eyes:[412.4,131.8,441.8,131.4],   skin:'#f8c49f' },
  jake_stand_iced_coffee:    { atlas:'ted-jake-stand', box:[582,839,719,65,701],    lips:[720.0,160.5,25,-.06], eyes:[704.5,131.7,734.0,131.6],   skin:'#f7c099' },
  jake_stand_watch:          { atlas:'ted-jake-stand', box:[875,1080,953,65,701],   lips:[956.0,155.5,25,-.06], eyes:[938.7,128.5,966.6,127.8],   skin:'#f8c29c' },
  jake_stand_r_listen:       { atlas:'ted-jake-stand', box:[1118,1329,1251,65,701], lips:[1248.0,159.0,25,0],   eyes:[1236.8,130.7,1265.9,131.0], skin:'#f7c49d' },
  jake_stand_r_explain:      { atlas:'ted-jake-stand', box:[1367,1627,1485,65,701], lips:[1483.0,161.5,25,.06], eyes:[1470.2,131.4,1499.6,131.8], skin:'#f8c49f' },
  jake_stand_r_iced_coffee:  { atlas:'ted-jake-stand', box:[1664,1921,1784,65,701], lips:[1783.0,160.5,25,.06], eyes:[1769.0,131.6,1798.5,131.7], skin:'#f7c099' },
  jake_stand_r_watch:        { atlas:'ted-jake-stand', box:[1959,2164,2086,65,701], lips:[2083.0,155.5,25,.06], eyes:[2072.4,127.8,2100.3,128.5], skin:'#f8c29c' },

  // Seated Jake (ted-jake-seat: poses 0..3 face LEFT for right seat, poses 4..7 face RIGHT for left seat)
  jake_seat_listen:          { atlas:'ted-jake-seat', box:[35,315,171,123,701],     lips:[174.5,215.0,25,0],    eyes:[157.2,187.2,185.3,186.6],   skin:'#fbceab' },
  jake_seat_ask:             { atlas:'ted-jake-seat', box:[352,643,500,123,701],    lips:[502.5,215.0,25,-.06], eyes:[485.3,187.3,514.6,187.1],   skin:'#f9ceaa' },
  jake_seat_explain:         { atlas:'ted-jake-seat', box:[680,991,848,122,701],    lips:[850.0,214.5,25,-.06], eyes:[832.9,186.0,862.3,185.7],   skin:'#facdaa' },
  jake_seat_warm:            { atlas:'ted-jake-seat', box:[1028,1325,1180,123,701], lips:[1183.0,215.0,25,-.06], eyes:[1165.7,187.2,1194.5,186.7], skin:'#faceaa' },
  jake_seat_r_listen:        { atlas:'ted-jake-seat', box:[1362,1642,1506,123,701], lips:[1502.5,215.0,25,0],   eyes:[1491.7,186.6,1519.8,187.2], skin:'#fbceab' },
  jake_seat_r_ask:           { atlas:'ted-jake-seat', box:[1679,1970,1822,123,701], lips:[1819.5,215.0,25,.06], eyes:[1807.4,187.1,1836.7,187.3], skin:'#f9ceaa' },
  jake_seat_r_explain:       { atlas:'ted-jake-seat', box:[2007,2318,2150,122,701], lips:[2148.0,214.5,25,.06], eyes:[2135.7,185.7,2165.1,186.0], skin:'#facdaa' },
  jake_seat_r_warm:          { atlas:'ted-jake-seat', box:[2355,2652,2500,123,701], lips:[2497.0,215.0,25,.06], eyes:[2485.5,186.7,2514.3,187.2], skin:'#faceaa' },

  // Standing Sabina (ted-sabina-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side)
  sabina_stand_listen:       { atlas:'ted-sabina-stand', box:[35,227,111,92,701],     lips:[113.0,187.5,25,0],    eyes:[95.4,158.1,127.2,158.2],    skin:'#ebb07c' },
  sabina_stand_clarify:      { atlas:'ted-sabina-stand', box:[264,454,336,92,701],    lips:[338.0,188.5,25,-.06], eyes:[320.3,157.9,352.6,157.8],   skin:'#eaad79' },
  sabina_stand_ask:          { atlas:'ted-sabina-stand', box:[491,759,647,86,701],    lips:[648.5,181.5,25,-.06], eyes:[631.0,152.0,663.9,152.0],   skin:'#ebaf79' },
  sabina_stand_warm:         { atlas:'ted-sabina-stand', box:[796,1034,922,87,701],   lips:[923.0,182.5,25,-.06], eyes:[906.1,152.5,937.9,152.5],   skin:'#eaae77' },
  sabina_stand_r_listen:     { atlas:'ted-sabina-stand', box:[1072,1263,1188,92,701], lips:[1186.0,187.5,25,0],   eyes:[1171.8,158.2,1203.6,158.1], skin:'#ebb07c' },
  sabina_stand_r_clarify:    { atlas:'ted-sabina-stand', box:[1301,1491,1419,92,701], lips:[1417.0,188.5,25,.06], eyes:[1402.4,157.8,1434.7,157.9], skin:'#eaad79' },
  sabina_stand_r_ask:        { atlas:'ted-sabina-stand', box:[1527,1795,1639,86,701], lips:[1637.5,181.5,25,.06], eyes:[1622.1,152.0,1655.0,152.0], skin:'#ebaf79' },
  sabina_stand_r_warm:       { atlas:'ted-sabina-stand', box:[1832,2071,1944,87,701], lips:[1943.0,182.5,25,.06], eyes:[1928.1,152.5,1959.9,152.5], skin:'#eaae77' },

  // Seated Sabina (ted-sabina-seat: poses 0..3 face LEFT for right seat, poses 4..7 face RIGHT for left seat)
  sabina_seat_listen:        { atlas:'ted-sabina-seat', box:[35,314,175,122,701],     lips:[176.0,219.5,25,0],    eyes:[158.6,189.8,191.3,189.7],   skin:'#e5a972' },
  sabina_seat_ask:           { atlas:'ted-sabina-seat', box:[351,643,506,122,701],    lips:[507.0,219.5,25,-.06], eyes:[490.0,190.4,522.7,190.4],   skin:'#e4a771' },
  sabina_seat_suggest:       { atlas:'ted-sabina-seat', box:[680,974,838,122,701],    lips:[839.5,219.5,25,-.06], eyes:[821.8,190.2,854.6,190.4],   skin:'#e5a770' },
  sabina_seat_warm:          { atlas:'ted-sabina-seat', box:[1011,1289,1150,122,701], lips:[1152.0,219.0,25,-.06], eyes:[1133.4,190.0,1167.3,190.1], skin:'#e6a876' },
  sabina_seat_r_listen:      { atlas:'ted-sabina-seat', box:[1326,1604,1465,122,701], lips:[1464.0,219.5,25,0],   eyes:[1448.7,189.7,1481.4,189.8], skin:'#e5a972' },
  sabina_seat_r_ask:         { atlas:'ted-sabina-seat', box:[1641,1933,1778,122,701], lips:[1777.0,219.5,25,.06], eyes:[1761.3,190.4,1794.0,190.4], skin:'#e4a771' },
  sabina_seat_r_suggest:     { atlas:'ted-sabina-seat', box:[1970,2264,2106,122,701], lips:[2104.5,219.5,25,.06], eyes:[2089.4,190.4,2122.2,190.2], skin:'#e5a770' },
  sabina_seat_r_warm:        { atlas:'ted-sabina-seat', box:[2301,2579,2440,122,701], lips:[2438.0,219.0,25,.06], eyes:[2422.7,190.1,2456.6,190.0], skin:'#e6a876' },

  // Standing Minho (ted-minho-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side)
  minho_stand_listen:        { atlas:'ted-minho-stand', box:[35,247,113,63,701],      lips:[115.5,157.0,25,0],    eyes:[97.7,128.3,127.5,128.1],    skin:'#f0c096' },
  minho_stand_not_huge:      { atlas:'ted-minho-stand', box:[285,492,365,71,702],     lips:[366.0,164.5,25,-.06], eyes:[350.1,135.6,379.6,135.2],   skin:'#f1c094' },
  minho_stand_enthuse:       { atlas:'ted-minho-stand', box:[529,832,696,64,702],     lips:[699.0,155.0,25,-.06], eyes:[681.7,127.8,710.8,127.2],   skin:'#f0be93' },
  minho_stand_easy:          { atlas:'ted-minho-stand', box:[869,1152,1026,63,701],   lips:[1023.5,157.5,25,-.06], eyes:[1011.5,128.6,1041.1,128.1], skin:'#f1c197' },
  minho_stand_r_listen:      { atlas:'ted-minho-stand', box:[1189,1401,1323,63,701],  lips:[1320.5,157.0,25,0],   eyes:[1308.5,128.1,1338.3,128.3], skin:'#f0c096' },
  minho_stand_r_not_huge:    { atlas:'ted-minho-stand', box:[1438,1646,1565,71,702],  lips:[1564.0,164.5,25,.06], eyes:[1550.4,135.2,1579.9,135.6], skin:'#f1c094' },
  minho_stand_r_enthuse:     { atlas:'ted-minho-stand', box:[1682,1986,1818,64,702],  lips:[1815.0,155.0,25,.06], eyes:[1803.2,127.2,1832.3,127.8], skin:'#f0be93' },
  minho_stand_r_easy:        { atlas:'ted-minho-stand', box:[2023,2306,2149,63,701],  lips:[2151.5,157.5,25,.06], eyes:[2133.9,128.1,2163.5,128.6], skin:'#f1c197' },

  // Standing Momo (ted-momo-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side)
  momo_stand_listen:         { atlas:'ted-momo-stand', box:[36,213,104,85,698],       lips:[104.0,174.0,25,0],    eyes:[88.9,147.6,118.2,147.1],    skin:'#f5caa5' },
  momo_stand_tired:          { atlas:'ted-momo-stand', box:[250,431,309,88,701],      lips:[312.5,181.5,25,-.06], eyes:[293.9,155.1,323.7,152.5],   skin:'#f5c9a6' },
  momo_stand_ask:            { atlas:'ted-momo-stand', box:[468,650,540,87,698],      lips:[541.5,176.5,25,-.06], eyes:[525.7,148.2,554.5,148.6],   skin:'#f5cba7' },
  momo_stand_warm:           { atlas:'ted-momo-stand', box:[687,946,838,88,701],      lips:[839.5,176.5,25,-.06], eyes:[822.8,149.7,852.3,150.0],   skin:'#f5cba7' },
  momo_stand_r_listen:       { atlas:'ted-momo-stand', box:[983,1160,1092,85,698],    lips:[1092.0,174.0,25,0],   eyes:[1077.8,147.1,1107.1,147.6], skin:'#f5caa5' },
  momo_stand_r_tired:        { atlas:'ted-momo-stand', box:[1198,1378,1320,88,701],   lips:[1316.5,181.5,25,.06], eyes:[1305.3,152.5,1335.1,155.1], skin:'#f5c9a6' },
  momo_stand_r_ask:          { atlas:'ted-momo-stand', box:[1415,1597,1525,87,698],   lips:[1523.5,176.5,25,.06], eyes:[1510.5,148.6,1539.3,148.2], skin:'#f5cba7' },
  momo_stand_r_warm:         { atlas:'ted-momo-stand', box:[1634,1893,1742,88,701],   lips:[1740.5,176.5,25,.06], eyes:[1727.7,150.0,1757.2,149.7], skin:'#f5cba7' },

  // Standing Rohan (ted-rohan-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side, glasses-safe)
  rohan_stand_listen:        { atlas:'ted-rohan-stand', box:[36,242,114,64,701],      lips:[114.5,162.0,25,0],    eyes:[97.6,131.1,129.6,130.9],    skin:'#ca8f69', glasses:true },
  rohan_stand_modest:        { atlas:'ted-rohan-stand', box:[278,489,367,63,701],     lips:[367.5,163.0,25,-.06], eyes:[350.9,131.9,383.4,131.7],   skin:'#c68f6a', glasses:true },
  rohan_stand_explain:       { atlas:'ted-rohan-stand', box:[526,806,689,63,701],     lips:[689.5,163.0,25,-.06], eyes:[673.2,131.8,705.6,131.5],   skin:'#c68b63', glasses:true },
  rohan_stand_warm:          { atlas:'ted-rohan-stand', box:[843,1049,920,67,701],    lips:[920.0,163.5,25,-.06], eyes:[904.5,132.7,935.1,132.8],   skin:'#c88e68', glasses:true },
  rohan_stand_r_listen:      { atlas:'ted-rohan-stand', box:[1086,1292,1214,64,701],  lips:[1213.5,162.0,25,0],   eyes:[1198.4,130.9,1230.4,131.1], skin:'#ca8f69', glasses:true },
  rohan_stand_r_modest:      { atlas:'ted-rohan-stand', box:[1329,1540,1451,63,701],  lips:[1450.5,163.0,25,.06], eyes:[1434.6,131.7,1467.1,131.9], skin:'#c68f6a', glasses:true },
  rohan_stand_r_explain:     { atlas:'ted-rohan-stand', box:[1577,1857,1694,63,701],  lips:[1693.5,163.0,25,.06], eyes:[1677.4,131.5,1709.8,131.8], skin:'#c68b63', glasses:true },
  rohan_stand_r_warm:        { atlas:'ted-rohan-stand', box:[1894,2101,2023,67,701],  lips:[2023.0,163.5,25,.06], eyes:[2007.9,132.8,2038.5,132.7], skin:'#c88e68', glasses:true },

  // Seated Rohan (ted-rohan-seat: poses 0..3 face LEFT for right seat, poses 4..7 face RIGHT for left seat, glasses-safe)
  rohan_seat_listen:           { atlas:'ted-rohan-seat', box:[35,314,173,122,701],     lips:[173.5,223.5,25,0],    eyes:[156.5,190.9,189.0,190.7],   skin:'#d29c6c', glasses:true },
  rohan_seat_surprised_thanks: { atlas:'ted-rohan-seat', box:[351,629,488,122,701],    lips:[488.0,223.5,25,-.06], eyes:[471.6,190.5,504.0,190.6],   skin:'#d49869', glasses:true },
  rohan_seat_reach:            { atlas:'ted-rohan-seat', box:[666,972,831,122,701],    lips:[832.0,223.5,25,-.06], eyes:[815.2,190.7,847.1,190.5],   skin:'#d59a6d', glasses:true },
  rohan_seat_appreciate:       { atlas:'ted-rohan-seat', box:[1009,1289,1142,122,701], lips:[1143.5,225.5,25,-.06], eyes:[1124.9,193.3,1158.7,191.6], skin:'#d2986b', glasses:true },
  rohan_seat_r_listen:         { atlas:'ted-rohan-seat', box:[1326,1605,1467,122,701], lips:[1466.5,223.5,25,0],   eyes:[1451.0,190.7,1483.5,190.9], skin:'#d29c6c', glasses:true },
  rohan_seat_r_surprised_thanks: { atlas:'ted-rohan-seat', box:[1642,1920,1783,122,701], lips:[1783.0,223.5,25,.06], eyes:[1767.0,190.6,1799.4,190.5], skin:'#d49869', glasses:true },
  rohan_seat_r_reach:          { atlas:'ted-rohan-seat', box:[1957,2263,2098,122,701], lips:[2097.0,223.5,25,.06], eyes:[2081.9,190.5,2113.8,190.7], skin:'#d59a6d', glasses:true },
  rohan_seat_r_appreciate:     { atlas:'ted-rohan-seat', box:[2300,2580,2447,122,701], lips:[2445.5,225.5,25,.06], eyes:[2430.3,191.6,2464.1,193.3], skin:'#d2986b', glasses:true },

  // Standing Jisoo (ted-jisoo-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side)
  jisoo_stand_listen:        { atlas:'ted-jisoo-stand', box:[35,222,103,78,701],      lips:[105.5,168.0,25,0],    eyes:[88.8,139.7,117.9,139.6],    skin:'#f7cca5' },
  jisoo_stand_sneak_past:    { atlas:'ted-jisoo-stand', box:[259,528,409,83,702],     lips:[411.5,173.5,25,-.06], eyes:[394.2,145.2,424.2,145.2],   skin:'#f5cda7' },
  jisoo_stand_point_glove:   { atlas:'ted-jisoo-stand', box:[564,849,733,79,702],     lips:[735.0,169.0,25,-.06], eyes:[718.1,141.2,748.3,141.0],   skin:'#f7cca7' },
  jisoo_stand_warm:          { atlas:'ted-jisoo-stand', box:[887,1153,1039,78,701],   lips:[1040.5,167.0,25,-.06], eyes:[1023.9,139.3,1053.2,139.1], skin:'#f6cba7' },
  jisoo_stand_r_listen:      { atlas:'ted-jisoo-stand', box:[1190,1377,1309,78,701],  lips:[1306.5,168.0,25,0],   eyes:[1294.1,139.6,1323.2,139.7], skin:'#f7cca5' },
  jisoo_stand_r_sneak_past:  { atlas:'ted-jisoo-stand', box:[1414,1682,1533,83,702],  lips:[1530.5,173.5,25,.06], eyes:[1517.8,145.2,1547.8,145.2], skin:'#f5cda7' },
  jisoo_stand_r_point_glove: { atlas:'ted-jisoo-stand', box:[1720,2005,1836,79,702],  lips:[1834.0,169.0,25,.06], eyes:[1820.7,141.0,1850.9,141.2], skin:'#f7cca7' },
  jisoo_stand_r_warm:        { atlas:'ted-jisoo-stand', box:[2042,2308,2156,78,701],  lips:[2154.5,167.0,25,.06], eyes:[2141.8,139.1,2171.1,139.3], skin:'#f6cba7' },

  // Standing Grocery Shopper (ted-shopper-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side)
  shopper_stand_basket:      { atlas:'ted-shopper-stand', box:[35,262,150,122,700],    lips:[152.0,222.0,25,0],    eyes:[133.4,190.3,167.5,190.3],   skin:'#f1be96' },
  shopper_stand_yield:       { atlas:'ted-shopper-stand', box:[299,515,415,122,700],   lips:[417.0,221.5,25,-.06], eyes:[398.5,190.2,431.6,190.3],   skin:'#f0bc93' },
  shopper_stand_surprised:   { atlas:'ted-shopper-stand', box:[552,782,667,118,700],   lips:[668.5,219.5,25,-.06], eyes:[650.4,189.2,683.0,188.8],   skin:'#f0bd94' },
  shopper_stand_thank:       { atlas:'ted-shopper-stand', box:[819,1051,934,118,700],  lips:[935.5,218.0,25,-.06], eyes:[917.6,187.0,951.1,186.8],   skin:'#f4c299' },
  shopper_stand_r_basket:    { atlas:'ted-shopper-stand', box:[1089,1316,1201,122,700], lips:[1199.0,222.0,25,0],  eyes:[1183.5,190.3,1217.6,190.3], skin:'#f1be96' },
  shopper_stand_r_yield:     { atlas:'ted-shopper-stand', box:[1352,1567,1452,122,700], lips:[1450.0,221.5,25,.06], eyes:[1435.4,190.3,1468.5,190.2], skin:'#f0bc93' },
  shopper_stand_r_surprised: { atlas:'ted-shopper-stand', box:[1605,1835,1720,118,700], lips:[1718.5,219.5,25,.06], eyes:[1704.0,188.8,1736.6,189.2], skin:'#f0bd94' },
  shopper_stand_r_thank:     { atlas:'ted-shopper-stand', box:[1872,2105,1989,118,700], lips:[1987.5,218.0,25,.06], eyes:[1971.9,186.8,2005.4,187.0], skin:'#f4c299' },

  // Standing Mei (ted-mei-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side)
  mei_stand_listen:          { atlas:'ted-mei-stand', box:[35,212,103,65,701],        lips:[101.0,158.0,25,0],    eyes:[87.5,129.5,118.5,128.9],    skin:'#f6cba5' },
  mei_stand_wrap_up:         { atlas:'ted-mei-stand', box:[249,522,402,73,702],       lips:[404.5,165.0,25,-.06], eyes:[387.4,136.9,417.5,136.0],   skin:'#f4c9a1' },
  mei_stand_wave:            { atlas:'ted-mei-stand', box:[559,793,677,66,702],       lips:[680.0,157.0,25,-.06], eyes:[661.7,128.7,692.2,128.4],   skin:'#f5c9a2' },
  mei_stand_head_out:        { atlas:'ted-mei-stand', box:[830,1090,975,65,701],      lips:[973.5,158.0,25,-.06], eyes:[960.5,128.9,990.5,128.4],   skin:'#f5ca9e' },
  mei_stand_r_listen:        { atlas:'ted-mei-stand', box:[1127,1303,1236,65,701],    lips:[1238.0,158.0,25,0],   eyes:[1220.5,128.9,1251.5,129.5], skin:'#f6cba5' },
  mei_stand_r_wrap_up:       { atlas:'ted-mei-stand', box:[1340,1613,1460,73,702],    lips:[1457.5,165.0,25,.06], eyes:[1444.5,136.0,1474.6,136.9], skin:'#f4c9a1' },
  mei_stand_r_wave:          { atlas:'ted-mei-stand', box:[1650,1884,1766,66,702],    lips:[1763.0,157.0,25,.06], eyes:[1750.8,128.4,1781.3,128.7], skin:'#f5c9a2' },
  mei_stand_r_head_out:      { atlas:'ted-mei-stand', box:[1921,2181,2036,65,701],    lips:[2037.5,158.0,25,.06], eyes:[2020.5,128.4,2050.5,128.9], skin:'#f5ca9e' },

  // Zero-byte GPU-mirrored (flipX: true) bilateral counterparts for legacy 1-sided sheets:
  // Standing Senior/Neighbor facing LEFT (for right side)
  senior_stand_wait:         { atlas:'ted-pair', box:[110,342,260,83,704],  lips:[266.5,196.2,22,0],     eyes:[251.3,155.4,282.8,155.2], skin:'#f1c09b', glasses:true, beard:true, flipX:true },
  senior_stand_explain:      { atlas:'ted-pair', box:[392,704,540,83,704],  lips:[547.7,196.3,22,.02],   eyes:[532.2,156.1,563.3,156.2], skin:'#f0c29f', glasses:true, beard:true, flipX:true },
  // Standing Emma facing LEFT (for right side)
  emma_stand_l_wave:         { atlas:'ted-pair', box:[710,984,838,97,697],  lips:[847.6,194.3,28,.12],   eyes:[838.8,163.2,868.2,163.2], skin:'#f7cbab', flipX:true },
  emma_stand_l_pocket:       { atlas:'ted-emma', box:[136,340,249,99,706],  lips:[262.3,201.4,28,.12],   eyes:[254.1,170.5,283.6,170.6], skin:'#fbcdac', flipX:true },
  emma_stand_l_lean:         { atlas:'ted-emma', box:[430,634,545,99,706],  lips:[573.6,199.0,28,.14],   eyes:[569.5,167.7,599.2,171.2], skin:'#f9cbac', flipX:true },
  emma_stand_l_ask:          { atlas:'ted-emma', box:[722,1008,835,99,706], lips:[845.9,194.8,28,.12],   eyes:[837.9,164.2,867.3,164.2], skin:'#f9ccac', flipX:true },
  emma_stand_l_busy:         { atlas:'ted-emma', box:[1024,1234,1134,99,706], lips:[1145.9,195.3,28,.12], skin:'#f9cbaa', flipX:true },
  // Standing Sakura facing RIGHT (for left side)
  sakura_stand_r_stride:     { atlas:'ted-sakura', box:[120,366,235,117,693],  lips:[230.5,222.3,23,-.04], eyes:[210.0,191.7,242.6,192.1], skin:'#f7c9a6', flipX:true },
  sakura_stand_r_land:       { atlas:'ted-sakura', box:[742,930,820,117,701],  lips:[818.2,217.5,27,-.10], eyes:[797.9,188.8,830.7,187.6], skin:'#f6caa6', flipX:true },
  sakura_stand_r_queue:      { atlas:'ted-sakura', box:[438,634,550,117,701],  lips:[513.3,224.5,22,.02],  eyes:[496.4,193.3,527.9,194.1], skin:'#f8cca9', flipX:true },
  sakura_stand_r_listen:     { atlas:'ted-sakura', box:[1042,1218,1114,117,701], lips:[1112.4,218.1,27,-.08], eyes:[1091.7,188.2,1125.2,188.4], skin:'#f5c9a6', flipX:true },
  sakura_stand_r_warm:       { atlas:'ted-sakura-extra', box:[100,336,232,118,701], lips:[232.3,221.8,28,-.10], skin:'#f7caa8', flipX:true },
  sakura_stand_r_hesitate:   { atlas:'ted-sakura-extra', box:[414,630,526,118,701], lips:[527.5,222.3,24,-.10], eyes:[500.9,191.7,534.9,190.5], skin:'#f6c9a3', flipX:true },
  sakura_stand_r_soften:     { atlas:'ted-sakura-extra', box:[668,922,820,118,701], lips:[817.1,218.3,24,-.05], eyes:[797.7,189.2,831.3,189.2], skin:'#f7caa6', flipX:true },
  sakura_stand_r_sheepish:   { atlas:'ted-sakura-extra', box:[970,1258,1113,118,701], lips:[1116.7,216.9,28,-.12], eyes:[1091.5,188.9,1124.9,188.9], skin:'#f6cba9', flipX:true },
  // Seated Sakura facing RIGHT (for left seat)
  sakura_seat_r_think:       { atlas:'ted-sakura-seat', box:[95,364,228,125,701],   lips:[188,258,22,.04],       eyes:[169.3,235.3,204.0,234.6], skin:'#fbcdac', flipX:true },
  sakura_seat_r_notice:      { atlas:'ted-sakura-seat', box:[672,972,836,125,701],  lips:[837.0,230.6,28,-.10],  eyes:[815.7,201.2,850.0,201.0], skin:'#fbcdab', flipX:true },
  sakura_seat_r_rest:        { atlas:'ted-sakura-seat', box:[390,660,525,125,701],  lips:[525.8,230.9,26,-.08],  eyes:[504.3,199.5,538.9,198.9], skin:'#f9ccab', flipX:true },
  sakura_seat_r_cup:         { atlas:'ted-sakura-seat', box:[1000,1272,1135,125,701], lips:[1137.9,230.8,27,-.08], eyes:[1116.0,199.6,1151.1,199.6], skin:'#f9cdab', flipX:true },
  // Seated Emma facing LEFT extras (ask, cup)
  emma_seat_left_ask:        { atlas:'ted-emma-seat', box:[340,634,474,128,701],   lips:[475.3,230.9,28,.10],   eyes:[462.2,199.8,495.9,200.2], skin:'#fbccad', flipX:true },
  emma_seat_left_cup:        { atlas:'ted-emma-seat', box:[669,939,804,128,701],   lips:[804.9,230.8,28,.10],   eyes:[791.0,199.5,824.9,199.8], skin:'#fbccac', flipX:true },
  // Seated Jisoo facing LEFT (for right seat)
  jisoo_seat_l_bag_bump:     { atlas:'ted-jisoo', box:[35,364,169,128,701],    lips:[206.5,258.5,28,.14], eyes:[199.0,225.8,230.8,231.8], skin:'#f5c6a0', flipX:true },
  jisoo_seat_l_apologize:    { atlas:'ted-jisoo', box:[399,666,533,128,701],   lips:[534.1,229.8,28,.06], eyes:[520.2,198.9,553.6,198.9], skin:'#f5c79f', flipX:true },
  jisoo_seat_l_listen:       { atlas:'ted-jisoo', box:[701,969,836,128,701],   lips:[838.0,229.6,28,.10], eyes:[823.8,198.3,857.4,198.9], skin:'#f4c69d', flipX:true },
  jisoo_seat_l_yield:        { atlas:'ted-jisoo', box:[1004,1305,1139,128,701], lips:[1139.6,229.4,28,.12], eyes:[1126.1,198.0,1159.1,198.9], skin:'#f6c7a0', flipX:true },
  // Seated Wei facing RIGHT (for left seat)
  wei_seat_r_listen:         { atlas:'ted-wei', box:[89,364,228,129,702],   lips:[224.7,232.5,26,0],    eyes:[207.1,197.0,240.1,197.3], skin:'#f7c59b', glasses:true, flipX:true },
  wei_seat_r_wraps:          { atlas:'ted-wei', box:[387,660,525,129,702],  lips:[524.7,230.9,28,-.10], eyes:[504.5,197.1,537.6,197.1], skin:'#f6c69c', glasses:true, flipX:true },
  wei_seat_r_good_news:      { atlas:'ted-wei', box:[668,972,837,129,702],  lips:[836.2,230.7,28,-.12], eyes:[816.0,197.0,848.7,197.2], skin:'#f5c49a', glasses:true, flipX:true },
  wei_seat_r_appreciate:     { atlas:'ted-wei', box:[998,1272,1136,129,702], lips:[1131.3,237.9,28,-.11], eyes:[1110.0,205.0,1142.3,203.4], skin:'#f6c499', glasses:true, flipX:true },
  // Seated Sam facing LEFT extras
  sam_seat_left_realize:     { atlas:'ted-sam-seat', box:[710,982,852,134,702],   lips:[851.5,230.5,27,.10], eyes:[836.5,202.0,865.3,201.9], skin:'#f7bb94', flipX:true },
  sam_seat_left_reassure:    { atlas:'ted-sam-seat', box:[1020,1293,1164,135,702], lips:[1163.5,232.0,27,.10], eyes:[1147.9,203.1,1176.5,203.1], skin:'#f6bb93', flipX:true },
  // Seated Raju facing RIGHT (for left seat)
  raju_seat_r_listen:        { atlas:'ted-raju-seat', box:[91,363,225,129,702],   lips:[225.0,232.0,25,0],    eyes:[207.6,197.8,240.9,197.7], skin:'#eab283', beard:true, flipX:true },
  raju_seat_r_search:        { atlas:'ted-raju-seat', box:[389,660,521,129,702],  lips:[519.5,232.5,23,-.02], eyes:[504.6,197.9,536.9,197.8], skin:'#edb484', beard:true, flipX:true },
  raju_seat_r_snap:          { atlas:'ted-raju-seat', box:[669,971,833,130,702],  lips:[835.5,231.6,26,-.10], eyes:[816.1,197.2,849.0,196.9], skin:'#eab283', beard:true, flipX:true },
  raju_seat_r_explain:       { atlas:'ted-raju-seat', box:[999,1270,1127,133,702], lips:[1132.5,237.2,26,-.10], eyes:[1110.4,205.4,1142.9,203.6], skin:'#eab386', beard:true, flipX:true },

  // Seated Minho (ted-minho-seat: poses 0..3 face LEFT for right seat, poses 4..7 face RIGHT for left seat)
  minho_seat_listen:         { atlas:'ted-minho-seat', box:[35,314,172,114,701],     lips:[173.5,220.0,25,0],    eyes:[155.6,186.7,188.2,186.3], skin:'#fcc89e' },
  minho_seat_ask:            { atlas:'ted-minho-seat', box:[351,648,507,114,701],    lips:[508.0,219.0,25,-.06], eyes:[489.9,186.5,523.1,186.1], skin:'#fbc596' },
  minho_seat_enthuse:        { atlas:'ted-minho-seat', box:[685,985,841,114,701],    lips:[842.5,220.0,25,-.06], eyes:[824.9,187.2,858.0,186.7], skin:'#fac69a' },
  minho_seat_warm:           { atlas:'ted-minho-seat', box:[1022,1300,1153,115,701], lips:[1154.0,221.0,25,-.06], eyes:[1135.9,188.2,1169.9,187.2], skin:'#fac89d' },
  minho_seat_r_listen:       { atlas:'ted-minho-seat', box:[1338,1616,1480,114,701], lips:[1478.5,220.0,25,0],   eyes:[1463.8,186.3,1496.4,186.7], skin:'#fcc89e' },
  minho_seat_r_ask:          { atlas:'ted-minho-seat', box:[1654,1951,1795,114,701], lips:[1794.0,219.0,25,.06], eyes:[1778.9,186.1,1812.1,186.5], skin:'#fbc596' },
  minho_seat_r_enthuse:      { atlas:'ted-minho-seat', box:[1988,2287,2132,114,701], lips:[2130.5,220.0,25,.06], eyes:[2115.0,186.7,2148.1,187.2], skin:'#fac69a' },
  minho_seat_r_warm:         { atlas:'ted-minho-seat', box:[2325,2603,2472,115,701], lips:[2471.0,221.0,25,.06], eyes:[2455.1,187.2,2489.1,188.2], skin:'#fac89d' },

  // Seated Momo (ted-momo-seat: poses 0..3 face LEFT for right seat, poses 4..7 face RIGHT for left seat)
  momo_seat_listen:          { atlas:'ted-momo-seat', box:[35,332,182,73,701],       lips:[184.5,176.5,25,0],    eyes:[165.9,145.6,198.4,145.6], skin:'#f6cba4' },
  momo_seat_tired:           { atlas:'ted-momo-seat', box:[369,673,527,73,701],      lips:[498.5,185.0,25,-.06], eyes:[475.5,155.0,510.5,148.5], skin:'#f5c9a5' },
  momo_seat_ask:             { atlas:'ted-momo-seat', box:[710,1029,881,73,701],     lips:[882.0,176.5,25,-.06], eyes:[863.5,145.0,898.0,145.1], skin:'#f6cca7' },
  momo_seat_warm:            { atlas:'ted-momo-seat', box:[1066,1363,1214,73,701],   lips:[1217.5,177.0,25,-.06], eyes:[1196.7,146.0,1231.3,145.8], skin:'#f5caa2' },
  momo_seat_r_listen:        { atlas:'ted-momo-seat', box:[1400,1697,1550,73,701],   lips:[1547.5,176.5,25,0],   eyes:[1533.6,145.6,1566.1,145.6], skin:'#f6cba4' },
  momo_seat_r_tired:         { atlas:'ted-momo-seat', box:[1734,2038,1880,73,701],   lips:[1908.5,185.0,25,.06], eyes:[1896.5,148.5,1931.5,155.0], skin:'#f5c9a5' },
  momo_seat_r_ask:           { atlas:'ted-momo-seat', box:[2075,2394,2223,73,701],   lips:[2222.0,176.5,25,.06], eyes:[2206.0,145.1,2240.5,145.0], skin:'#f6cca7' },
  momo_seat_r_warm:          { atlas:'ted-momo-seat', box:[2431,2728,2580,73,701],   lips:[2576.5,177.0,25,.06], eyes:[2562.7,145.8,2597.3,146.0], skin:'#f5caa2' },

  // Seated Mei (ted-mei-seat: poses 0..3 face LEFT for right seat, poses 4..7 face RIGHT for left seat)
  mei_seat_listen:           { atlas:'ted-mei-seat', box:[35,328,180,89,696],        lips:[181.5,191.0,25,0],    eyes:[163.2,159.6,197.2,159.2], skin:'#f9d3af' },
  mei_seat_clarify:          { atlas:'ted-mei-seat', box:[365,658,517,90,697],       lips:[517.0,190.0,25,-.06], eyes:[499.8,158.3,533.8,160.1], skin:'#f9caa1' },
  mei_seat_explain:          { atlas:'ted-mei-seat', box:[695,1008,858,89,696],      lips:[860.0,191.0,25,-.06], eyes:[841.4,160.2,875.4,159.4], skin:'#fad2af' },
  mei_seat_warm:             { atlas:'ted-mei-seat', box:[1045,1336,1189,90,697],    lips:[1190.0,191.0,25,-.06], eyes:[1172.2,159.7,1205.2,159.2], skin:'#f8cfa8' },
  mei_seat_r_listen:         { atlas:'ted-mei-seat', box:[1374,1666,1522,89,696],    lips:[1520.5,191.0,25,0],   eyes:[1504.8,159.2,1538.8,159.6], skin:'#f9d3af' },
  mei_seat_r_clarify:        { atlas:'ted-mei-seat', box:[1704,1996,1845,90,697],    lips:[1845.0,190.0,25,.06], eyes:[1828.2,160.1,1862.2,158.3], skin:'#f9caa1' },
  mei_seat_r_explain:        { atlas:'ted-mei-seat', box:[2033,2347,2183,89,696],    lips:[2181.0,191.0,25,.06], eyes:[2165.6,159.4,2199.6,160.2], skin:'#fad2af' },
  mei_seat_r_warm:           { atlas:'ted-mei-seat', box:[2383,2675,2530,90,697],    lips:[2529.0,191.0,25,.06], eyes:[2513.8,159.2,2546.8,159.7], skin:'#f8cfa8' },

  // Standing Sara + Rescue Terrier Penny (ted-sara-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side)
  sara_stand_listen:         { atlas:'ted-sara-stand', box:[35,228,113,54,701],      lips:[114.5,152.5,25,0],    eyes:[95.6,121.6,129.6,121.4],   skin:'#f4c097' },
  sara_stand_ask:            { atlas:'ted-sara-stand', box:[265,542,427,54,701],     lips:[427.5,152.5,25,-.06], eyes:[409.9,121.9,443.7,121.7],  skin:'#f3c399' },
  sara_stand_warm:           { atlas:'ted-sara-stand', box:[579,781,666,54,701],     lips:[667.0,152.5,25,-.06], eyes:[649.1,121.6,682.9,121.6],  skin:'#f3c49a' },
  sara_stand_dog:            { atlas:'ted-sara-stand', box:[818,1119,1003,54,701],   lips:[1003.5,152.5,25,-.06],eyes:[986.2,121.9,1019.8,121.6], skin:'#f3c097' },
  sara_stand_r_listen:       { atlas:'ted-sara-stand', box:[1156,1349,1271,54,701],  lips:[1269.5,152.5,25,0],   eyes:[1254.4,121.4,1288.4,121.6],skin:'#f4c097' },
  sara_stand_r_ask:          { atlas:'ted-sara-stand', box:[1386,1662,1501,54,701],  lips:[1500.5,152.5,25,.06], eyes:[1484.3,121.7,1518.1,121.9],skin:'#f3c399' },
  sara_stand_r_warm:         { atlas:'ted-sara-stand', box:[1699,1902,1814,54,701],  lips:[1813.0,152.5,25,.06], eyes:[1797.1,121.6,1830.9,121.6],skin:'#f3c49a' },
  sara_stand_r_dog:          { atlas:'ted-sara-stand', box:[1939,2239,2055,54,701],  lips:[2054.5,152.5,25,.06], eyes:[2038.2,121.6,2071.8,121.9],skin:'#f3c097' },

  // Standing Luke / Casual Male Guest (ted-luke-stand: poses 0..3 face LEFT for right side, poses 4..7 face RIGHT for left side)
  luke_stand_listen:         { atlas:'ted-luke-stand', box:[35,244,113,55,701],      lips:[114.5,153.0,25,0],    eyes:[97.5,123.3,127.6,123.0],   skin:'#f8c098' },
  luke_stand_explain:        { atlas:'ted-luke-stand', box:[281,563,438,54,701],     lips:[439.5,154.0,25,-.06], eyes:[422.2,123.3,453.3,123.0],  skin:'#f7c198' },
  luke_stand_ask:            { atlas:'ted-luke-stand', box:[601,873,748,54,701],     lips:[749.5,154.5,25,-.06], eyes:[732.4,123.8,763.1,123.8],  skin:'#f6c097' },
  luke_stand_warm:           { atlas:'ted-luke-stand', box:[910,1175,1049,54,701],   lips:[1050.0,153.0,25,-.06],eyes:[1033.6,122.8,1064.2,122.9],skin:'#f7c197' },
  luke_stand_r_listen:       { atlas:'ted-luke-stand', box:[1212,1420,1343,54,701],  lips:[1341.5,153.0,25,0],   eyes:[1328.4,123.0,1358.5,123.3],skin:'#f8c098' },
  luke_stand_r_explain:      { atlas:'ted-luke-stand', box:[1457,1741,1582,54,701],  lips:[1580.5,154.0,25,.06], eyes:[1566.7,123.0,1597.8,123.3],skin:'#f7c198' },
  luke_stand_r_ask:          { atlas:'ted-luke-stand', box:[1778,2050,1903,54,701],  lips:[1901.5,154.5,25,.06], eyes:[1887.9,123.8,1918.6,123.8],skin:'#f6c097' },
  luke_stand_r_warm:         { atlas:'ted-luke-stand', box:[2087,2351,2213,54,701],  lips:[2212.0,153.0,25,.06], eyes:[2197.8,122.9,2228.4,122.8],skin:'#f7c197' },

  // Standing Service Staff #18 (ted-staff-stand: Barista, Server, Cashier, Host, Bartender, Associate, Deli, Stylist, Barber, Vendor)
  staff_stand_listen:        { atlas:'ted-staff-stand', box:[35,230,111,85,697],     lips:[111.5,175.5,25,0],    eyes:[95.9,146.0,125.5,146.2],   skin:'#f7b88b' },
  staff_stand_welcome:       { atlas:'ted-staff-stand', box:[267,540,418,83,697],    lips:[419.5,175.5,25,-.06], eyes:[402.8,146.0,432.3,145.8],  skin:'#f5b78a' },
  staff_stand_explain:       { atlas:'ted-staff-stand', box:[577,832,705,83,697],    lips:[705.5,175.5,25,-.06], eyes:[690.3,146.5,719.6,146.1],  skin:'#f5b688' },
  staff_stand_warm:          { atlas:'ted-staff-stand', box:[869,1080,953,83,697],   lips:[955.0,175.5,25,-.06], eyes:[938.7,146.3,967.9,146.0],  skin:'#f7ba8d' },
  staff_stand_r_listen:      { atlas:'ted-staff-stand', box:[1118,1313,1237,85,697], lips:[1236.5,175.5,25,0],   eyes:[1222.5,146.2,1252.1,146.0],skin:'#f7b88b' },
  staff_stand_r_welcome:     { atlas:'ted-staff-stand', box:[1348,1621,1470,83,697], lips:[1468.5,175.5,25,.06], eyes:[1455.7,145.8,1485.2,146.0],skin:'#f5b78a' },
  staff_stand_r_explain:     { atlas:'ted-staff-stand', box:[1660,1912,1787,83,697], lips:[1786.5,175.5,25,.06], eyes:[1772.4,146.1,1801.7,146.5],skin:'#f5b688' },
  staff_stand_r_warm:        { atlas:'ted-staff-stand', box:[1950,2162,2077,83,697], lips:[2075.0,175.5,25,.06], eyes:[2062.1,146.0,2091.3,146.3],skin:'#f7ba8d' },

  // Standing Desk & Transit Agent #21 (ted-agent-stand: Agent, Front Desk, Gate Agent, Banker, Clerk, Officer, DMV Clerk, Coordinator, Lobby Desk)
  agent_stand_listen:        { atlas:'ted-agent-stand', box:[35,216,112,84,700],     lips:[113.5,174.0,25,0],    eyes:[98.0,145.7,126.7,145.4],   skin:'#f1c196' },
  agent_stand_check:         { atlas:'ted-agent-stand', box:[253,500,385,84,700],    lips:[386.5,174.5,25,-.06], eyes:[370.8,145.7,399.7,145.4],  skin:'#f1bd92' },
  agent_stand_direct:        { atlas:'ted-agent-stand', box:[536,790,677,84,700],    lips:[677.5,175.0,25,-.06], eyes:[661.8,145.6,691.5,145.5],  skin:'#f0bf94' },
  agent_stand_warm:          { atlas:'ted-agent-stand', box:[827,1020,906,84,700],   lips:[906.5,174.0,25,-.06], eyes:[890.9,145.5,920.5,145.1],  skin:'#f0c096' },
  agent_stand_r_listen:      { atlas:'ted-agent-stand', box:[1058,1238,1162,84,700], lips:[1160.5,174.0,25,0],   eyes:[1147.3,145.4,1176.0,145.7],skin:'#f1c196' },
  agent_stand_r_check:       { atlas:'ted-agent-stand', box:[1276,1522,1391,84,700], lips:[1389.5,174.5,25,.06], eyes:[1376.3,145.4,1405.2,145.7],skin:'#f1bd92' },
  agent_stand_r_direct:      { atlas:'ted-agent-stand', box:[1559,1812,1672,84,700], lips:[1671.5,175.0,25,.06], eyes:[1657.5,145.5,1687.2,145.6],skin:'#f0bf94' },
  agent_stand_r_warm:        { atlas:'ted-agent-stand', box:[1850,2042,1964,84,700], lips:[1963.5,174.0,25,.06], eyes:[1949.5,145.1,1979.1,145.5],skin:'#f0c096' },

  // Standing Clinician #20 (ted-clinician-stand: Doctor, Nurse, Pharmacist, Pharmacy Tech, Therapist)
  clinician_stand_listen:    { atlas:'ted-clinician-stand', box:[35,227,114,99,699],     lips:[115.0,189.0,25,0],    eyes:[99.2,162.8,129.8,162.2],   skin:'#a97353' },
  clinician_stand_ask:       { atlas:'ted-clinician-stand', box:[264,534,422,99,698],    lips:[422.0,190.5,25,-.06], eyes:[406.5,162.9,436.8,162.5],  skin:'#aa7352' },
  clinician_stand_explain:   { atlas:'ted-clinician-stand', box:[571,829,720,101,699],   lips:[720.0,191.0,25,-.06], eyes:[705.0,165.0,734.9,164.7],  skin:'#a97353' },
  clinician_stand_warm:      { atlas:'ted-clinician-stand', box:[866,1059,945,98,699],   lips:[945.5,188.0,25,-.06], eyes:[930.2,162.1,960.8,161.7],  skin:'#aa7352' },
  clinician_stand_r_listen:  { atlas:'ted-clinician-stand', box:[1097,1289,1210,99,699], lips:[1209.0,189.0,25,0],   eyes:[1194.2,162.2,1224.8,162.8],skin:'#a97353' },
  clinician_stand_r_ask:     { atlas:'ted-clinician-stand', box:[1326,1596,1438,99,698], lips:[1438.0,190.5,25,.06], eyes:[1423.2,162.5,1453.5,162.9],skin:'#aa7352' },
  clinician_stand_r_explain: { atlas:'ted-clinician-stand', box:[1632,1890,1741,101,698],lips:[1741.0,191.0,25,.06], eyes:[1726.1,164.7,1756.0,165.0],skin:'#a97353' },
  clinician_stand_r_warm:    { atlas:'ted-clinician-stand', box:[1927,2121,2041,98,699], lips:[2040.5,188.0,25,.06], eyes:[2025.2,161.7,2055.8,162.1],skin:'#aa7352' },

  // Seated Senior Manager / Professor / Interviewer #19 (ted-senior-seat: glasses + beard safe)
  senior_seat_listen:        { atlas:'ted-senior-seat', box:[35,316,174,109,700],     lips:[173.5,214.5,25,0],    eyes:[158.3,182.1,189.3,181.7],   skin:'#efbf95', glasses:true, beard:true },
  senior_seat_ask:           { atlas:'ted-senior-seat', box:[353,654,512,109,701],    lips:[511.5,214.5,25,-.06], eyes:[496.1,181.6,527.2,181.7],   skin:'#f1bc94', glasses:true, beard:true },
  senior_seat_explain:       { atlas:'ted-senior-seat', box:[691,971,828,109,701],    lips:[827.5,215.0,25,-.06], eyes:[812.0,182.0,843.3,181.9],   skin:'#f1bd94', glasses:true, beard:true },
  senior_seat_warm:          { atlas:'ted-senior-seat', box:[1008,1290,1145,109,701], lips:[1145.5,214.5,25,-.06],eyes:[1129.6,182.1,1160.7,182.0], skin:'#f4c29a', glasses:true, beard:true },
  senior_seat_r_listen:      { atlas:'ted-senior-seat', box:[1327,1608,1469,109,700], lips:[1469.5,214.5,25,0],   eyes:[1453.7,181.7,1484.7,182.1], skin:'#efbf95', glasses:true, beard:true },
  senior_seat_r_ask:         { atlas:'ted-senior-seat', box:[1645,1946,1787,109,701], lips:[1787.5,214.5,25,.06], eyes:[1771.8,181.7,1802.9,181.6], skin:'#f1bc94', glasses:true, beard:true },
  senior_seat_r_explain:     { atlas:'ted-senior-seat', box:[1983,2262,2126,109,701], lips:[2126.5,215.0,25,.06], eyes:[2110.7,181.9,2142.0,182.0], skin:'#f1bd94', glasses:true, beard:true },
  senior_seat_r_warm:        { atlas:'ted-senior-seat', box:[2299,2581,2444,109,701], lips:[2443.5,214.5,25,.06], eyes:[2428.3,182.0,2459.4,182.1], skin:'#f4c29a', glasses:true, beard:true },
};

const mouths: Record<string, [string, string?, string?]> = {
  EH: ['M-14 -3 Q-1 0 14 -4 Q10 6 2 6.5 Q-9 6.5 -14 -3Z','M-12 -2 Q-1 1 12 -3 L9 1 Q-1 4.5 -9 1Z'],
  AA: ['M-12.5 -4 Q0 -6.5 12.5 -4 Q10.5 8.5 1 9.5 Q-9.5 9.5 -12.5 -4Z','M-11 -4 Q0 -5.5 11 -4 L10 -1 Q-1 1 -10 -1Z','M-7.5 5 Q0 .5 7.5 5.5 Q1 11 -7.5 5Z'],
  OH: ['M-7.5 0 Q-7.5 -5.5 0 -5.5 Q8.5 -5.5 7.5 1 Q7.5 8.5 0 8.5 Q-7.5 8.5 -7.5 0Z', '', 'M-5.5 4.5 Q-2 1 5.5 4.5 Q0 9 -5.5 4.5Z'],
  OO: ['M-4.8 0 Q-4.8 -4.8 0 -4.8 Q4.8 -4.8 4.8 0 Q4.8 5.5 0 5.5 Q-4.8 5.5 -4.8 0Z'],
  DD: ['M-12.5 -2 Q0 0 12.5 -3 Q8.5 4 1 4 Q-7.5 4.5 -12.5 -2Z', 'M-9.5 -1 Q0 .5 10.5 -2 Q4 4.5 -9.5 -1Z'],
  FF: ['M-10.5 -3 Q0 -1 10.5 -3 Q7.5 2.8 0 2 Q-7.5 2 -10.5 -3Z','M-9.5 -2 Q0 0 9.5 -2 L6.5 1 L-6.5 1Z'],
  TH: ['M-11.5 -2 Q0 -3.8 11.5 -2 Q6.5 4.8 0 4.8 Q-6.5 4.8 -11.5 -2Z','M-9.5 -2 Q0 -2.8 9.5 -2 L7.5 0 L-7.5 0Z','M-5.5 2.8 Q0 0 5.5 2.8 Q0 6.5 -5.5 2.8Z'],
  CH: ['M-7.5 -2 Q0 -3.8 7.5 -2 Q7.5 3.8 1 4.8 Q-7.5 3.8 -7.5 -2Z','M-6.5 -2 Q0 -2.8 6.5 -2 L5.5 1 L-5.5 1Z'],
};
const ink = '#24201e';

function patch(g: Pen, x: number, y: number, w: number, h: number, tone: string, feather = 1) {
  g.save();
  g.fillStyle = tone;
  const steps = feather === 1 ? [1, 0] : [2, 1, 0];
  for (const extra of steps) {
    g.globalAlpha = extra === 0 ? 1 : .34;
    g.beginPath();
    g.roundRect(x - w/2 - extra, y - h/2 - extra, w + extra*2, h + extra*2, 3 + extra);
    g.fill();
  }
  g.restore();
}

function face(g: Pen, cel: Cel, look: Look, viseme: string) {
  const glasses = Boolean(cel.glasses);
  const skin = cel.skin;

  if (cel.eyes && look !== 'normal') {
    for (const index of [0, 2]) {
      g.save();
      g.translate(cel.eyes[index]!, cel.eyes[index + 1]!);
      const radius = glasses ? 4.4 : 5.4;
      const patchW = glasses ? 7.4 : 10.4;
      patch(g, 0, -.3, patchW, radius * 2 + .6, skin, 1);
      if (look === 'blink') {
        g.lineWidth = 2.0;
        g.lineCap = 'round';
        g.strokeStyle = ink;
        g.stroke(cachedPath(glasses ? 'M-4.3 .5 Q0 2.4 4.3 0' : 'M-5.2 .6 Q0 2.8 5.2 0'));
      } else {
        const dxMax = glasses ? 1.9 : 2.5;
        const dyMax = glasses ? 1.7 : 2.3;
        const dx = look === 'left' ? -dxMax : look === 'right' ? dxMax : 0;
        const dy = look === 'up' ? -dyMax : look === 'down' ? dyMax : 0;
        // Preserve the signature deadpan TED-Ed horizontal upper-eyelid bar above the pupil!
        const lidY = -radius * 0.58 + Math.min(0.6, dy * 0.35);
        g.save();
        g.beginPath();
        g.rect(-6, lidY, 12, radius * 2 + 3);
        g.clip();
        g.fillStyle = ink;
        g.beginPath();
        g.ellipse(dx, dy + .4, glasses ? 2.6 : 3.0, radius - .7, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
        g.lineWidth = 1.85;
        g.lineCap = 'round';
        g.strokeStyle = ink;
        g.beginPath();
        g.moveTo(glasses ? -4.1 : -5.0, lidY);
        g.lineTo(glasses ? 4.1 : 5.0, lidY);
        g.stroke();
      }
      g.restore();
    }
  }

  if (viseme === 'sil' || viseme === 'PP') return;
  const [x, y, w, angle] = cel.lips;
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  g.scale(w / 30, cel.beard ? .76 : w / 30);
  const mouthPatchH = cel.beard ? 7.8 : cel === cels.jisoo_bag_bump ? 14.5 : 11;
  patch(g, 0, .6, cel.beard ? 28 : 32.5, mouthPatchH, skin, 1);
  const [outline, teeth, tongue] = mouths[viseme] ?? mouths.DD!;
  const pen = cachedPath(outline);
  g.fillStyle = '#572520';
  g.fill(pen);
  g.save();
  g.clip(pen);
  if (teeth) { g.fillStyle = '#faf2e3'; g.fill(cachedPath(teeth)); }
  if (tongue) { g.fillStyle = '#d47c6e'; g.fill(cachedPath(tongue)); }
  g.restore();
  g.lineJoin = 'round';
  g.lineWidth = 1.65;
  g.strokeStyle = ink;
  g.stroke(pen);
  g.restore();
}

// Subtle 3-phase 8fps hand-traced ink registration boil during active motion.
const BOIL_OFFSETS: readonly [number, number, number][] = [
  [0, 0, 0],
  [0.42, -0.28, 0.0011],
  [-0.36, 0.32, -0.0009],
];

export function actor(
  g: Pen,
  art: Art,
  pose: Pose,
  x: number,
  foot: number,
  height: number,
  look: Look,
  viseme: string,
  boilPhase = 0,
): number {
  const cel = cels[pose];
  const [a, b, origin, top, sole] = cel.box;
  const img = art[cel.atlas]!;
  // All cel coordinates are authored in 768p logical space while 2x Retina atlases are 1536p.
  const r = img.height / 768;
  const k = height / (sole - top);
  const [bx, by, brot] = BOIL_OFFSETS[boilPhase % 3]!;
  g.save();
  g.translate(x + bx, foot + by);
  if (brot !== 0) g.rotate(brot);
  if (cel.flipX) g.scale(-1, 1);
  g.translate(-origin * k, -sole * k);
  g.scale(k, k);
  g.drawImage(img, a * r, 0, (b - a) * r, img.height, a, 0, b - a, 768);
  const effLook: Look = cel.flipX
    ? (look === 'left' ? 'right' : look === 'right' ? 'left' : look)
    : look;
  face(g, cel, effLook, viseme);
  g.restore();
  const dx = ((cel.eyes ? (cel.eyes[0] + cel.eyes[2]) * .5 : cel.lips[0]) - origin) * k;
  return x + (cel.flipX ? -dx : dx);
}
