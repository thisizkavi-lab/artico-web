// Screen-front coordinates on the original human plate, and higher-resolution
// close-ups for words that cannot be physically distinguished at full scale.
const term = (id, word, zone, x, y, note, ja, close) => ({ id, word, zone, x, y, note, ja, close })
export const bodyTerms = [
  term('head','head','head',310,57,'Your head includes your face and the back of your skull.','head は顔と頭の後ろ側を含む「頭」全体です。'),
  term('face','face','head',307,114,'Your face is the front of your head.','face は頭の前側にある「顔」です。'),
  term('forehead','forehead','head',311,79,'The flat area above your eyebrows.','眉より上の「額」です。'),
  term('eyes','eyes','head',330,101,'Use eye for one and eyes for both.','片目は eye、両目は eyes と言います。',['eye',430,383]),
  term('eyebrow','eyebrow','head',329,89,'The line of hair above each eye.','目の上にある毛の列、「眉」です。',['eye',259,274]),
  term('eyelashes','eyelashes','head',292,98,'The small hairs that grow along the edge of the eyelid.','まぶたの縁に生えている細い毛です。',['eye',407,324]),
  term('eyelid','eyelid','head',332,98,'The skin that moves when you close your eye.','目を閉じるときに動く皮膚です。',['eye',212,316]),
  term('pupil','pupil','head',331.5,101,'The dark opening at the centre of the eye.','目の中央にある黒い開口部です。',['eye',310,373]),
  term('iris','iris','head',334,101,'The coloured ring around the pupil.','瞳孔の周りの色のついた環です。',['eye',351,400]),
  term('ear','ear','head',358,105,'One ear is on each side of your head.','耳は頭の両側に一つずつあります。'),
  term('nose','nose','head',310,112,'The nose is above the mouth and between the eyes.','鼻は口の上、両目の間にあります。'),
  term('nostrils','nostrils','head',309,120,'The two openings under your nose.','鼻の下に二つある穴です。'),
  term('cheek','cheek','head',284,119,'The soft area beside your nose and below your eye.','目の下、鼻の横の柔らかい部分です。'),
  term('mouth','mouth','head',310,132,'The opening you use to speak and eat.','話すときや食べるときに使う口です。',['mouth',336,417]),
  term('lips','lips','head',317,131,'The upper and lower edges of the mouth.','口の上側と下側の縁、「唇」です。',['mouth',361,448]),
  term('chin','chin','head',310,148,'The part of the face just below the mouth.','口のすぐ下にある部分です。'),
  term('teeth','tooth / teeth (plural)','head',310,132,'One tooth; two or more teeth.','一つは tooth、複数は teeth と言います。',['mouth',286,388]),
  term('neck','neck','upper',310,164,'The neck connects your head to your body.','首は頭と胴体をつなぎます。'),
  term('shoulder','shoulder (body)','upper',373,187,'Your shoulder is where your arm meets your upper body.','肩は腕と胴体の上部がつながるところです。'),
  term('chest','chest','upper',306,219,'The front of your upper body, above your stomach.','胸はお腹より上にある胴体の前側です。'),
  term('stomach','stomach','upper',313,273,'In everyday speech, stomach can mean the front of your belly.','日常会話では stomach は「お腹」も指します。'),
  term('waist','waist','upper',343,304,'The narrower area between your ribs and hips.','肋骨と腰の間の、胴体が細くなるあたりです。'),
  term('hip','hip','upper',356,367,'The side of your body just below the waist.','ウエストのすぐ下、体の左右の部分です。'),
  term('arm','arm','upper',220,267,'Your arm goes from the shoulder to the wrist.','腕は肩から手首までです。'),
  term('elbow','elbow','upper',217,306,'The joint in the middle of your arm.','腕の中ほどにある曲がる関節です。'),
  term('wrist','wrist','hand',205,389,'The joint between your arm and your hand.','腕と手の間の関節です。',['hand',310,605]),
  term('hand','hand','hand',197,420,'The part of your body below your wrist.','手首から先の部分です。',['hand',320,488]),
  term('finger','finger','hand',186,439,'Your fingers can bend and help you grip.','指を曲げると、ものをつかむことができます。',['hand',301,236]),
  term('thumb','thumb','hand',174,430,'The short, movable digit at the side of your hand.','手の横にある短い指、「親指」です。',['hand',188,388]),
  term('leg','leg','lower',279,443,'Your leg goes from your hip towards your ankle.','脚は腰から足首にかけての部分です。'),
  term('thigh','thigh','lower',344,459,'The top part of the leg, above the knee.','ひざより上の、脚の上部です。'),
  term('knee','knee','lower',342,518,'The joint between your thigh and lower leg.','太ももとすねの間にある関節です。'),
  term('shin','shin','lower',273,578,'The front of your lower leg, below your knee.','ひざより下にある脚の前側です。'),
  term('ankle','ankle','lower',350,676,'The joint where your lower leg meets your foot.','脚と足のつながる関節です。',['foot',210,330]),
  term('foot','foot','lower',252,698,'One foot; two feet.','片足は foot、両足は feet と言います。',['foot',278,428]),
  term('toe','toe','lower',231,706,'The small parts at the front of your foot.','足の先についている指です。',['foot',436,454]),
]

const section = (id, bounds, markers) => ({ id, bounds, markers })
export const bodyAreas = [
  section('overview',null,['head','shoulder','chest','hand','leg','knee','foot']),
  section('head',[254,22,364,163],['head','forehead','ear','cheek','chin','nose','eyes','mouth']),
  section('upper',[200,149,415,396],['neck','shoulder','chest','stomach','waist','arm','elbow','hip']),
  section('hand',null,['wrist','hand','finger','thumb']),
  section('lower',[228,344,395,719],['leg','thigh','knee','shin','ankle','foot','toe']),
]
export const bodyCloseUps = [
  section('eye',null,['eyebrow','eyelashes','eyelid','iris','pupil']),
  section('mouth',null,['mouth','lips','teeth']),
  section('foot',null,['ankle','foot','toe']),
]
// Separate touch targets keep nearby anatomical targets exact. On the eye
// plate the pupil and iris can be millimetres apart, but their tags are not.
export const bodyCloseTags = Object.freeze({
  eye: Object.freeze({eyebrow:[145,183], eyes:[474,190], eyelid:[124,350], eyelashes:[488,333], pupil:[140,527], iris:[485,530]}),
  mouth: Object.freeze({mouth:[151,279], lips:[477,477], teeth:[149,527]}),
  hand: Object.freeze({thumb:[121,379], wrist:[461,615], hand:[454,448], finger:[454,222]}),
  foot: Object.freeze({ankle:[127,286], foot:[143,549], toe:[476,533]}),
})
export const bodyGroups = ['head','upper','lower']

export function availableBodyTerms(groups) {
  const words = new Map(groups.slice(0,3).flatMap(group => group.items))
  // The source rows have one or two cells. Keep their exact IDs and any notes.
  return {
    mapped: bodyTerms.filter(item => words.has(item.word)).map(item => ({...item, sourceNote:words.get(item.word)})),
    extra: [...words].filter(([word]) => !bodyTerms.some(row => row.word === word)),
  }
}

const labels = {
  title: ['The body atlas','からだのアトラス','인체 지도','शरीरको नक्सा','人体图谱'],
  description: [
    'Pick a point or a word. Zoom in to see how the parts fit together.',
    '図の点や単語を選びましょう。拡大すると、それぞれの部位の位置関係がわかります。',
    '점이나 단어를 선택하세요. 확대해서 각 부위가 어떻게 이어지는지 살펴보세요.',
    'बिन्दु वा शब्द छान्नुहोस्। भागहरू कहाँ जोडिन्छन् भनेर हेर्न ठूलो पार्नुहोस्।',
    '选择一个点或单词，放大查看各部位如何相连。',
  ],
  overview: ['Whole body','全身','전신','पूरा शरीर','全身'],
  head: ['Head & face','頭と顔','머리와 얼굴','टाउको र अनुहार','头部和面部'],
  upper: ['Torso & arms','胴体と腕','몸통과 팔','धड र पाखुरा','躯干和手臂'],
  hand: ['Hands','手','손','हात','手部'],
  lower: ['Legs & feet','脚と足','다리와 발','खुट्टा','腿部和脚部'],
  eye: ['Eye detail','目の拡大図','눈 확대','आँखाको नजिकको चित्र','眼部特写'],
  mouth: ['Mouth detail','口の拡大図','입 확대','मुखको नजिकको चित्र','口部特写'],
  foot: ['Foot detail','足の拡大図','발 확대','पैतालाको नजिकको चित्र','脚部特写'],
  select: ['Select a point','点を選ぶ','점 선택','बिन्दु छान्नुहोस्','选择一个点'],
  meanings: ['Words on this plate','この図の単語','이 그림의 단어','यस चित्रका शब्द','图中的词汇'],
  readMore: ['More body words','ほかの体の単語','다른 신체 단어','शरीरका अरू शब्द','更多身体词汇'],
  enlarge: ['Zoom in','拡大','확대','ठूलो पार्नुहोस्','放大'],
  shrink: ['Zoom out','縮小','축소','सानो पार्नुहोस्','缩小'],
  reset: ['Reset view','表示を戻す','보기 초기화','दृश्य रिसेट गर्नुहोस्','重置视图'],
  move: ['Move map','図を動かす','지도 이동','नक्सा सार्नुहोस्','移动图谱'],
  done: ['Done moving','移動を終了','이동 완료','सार्न सकियो','完成移动'],
  help: [
    'Drag to pan. Use +/− to zoom, or arrow keys when focused. On touch, choose Move map to drag or pinch.',
    'ドラッグで移動、＋／−で拡大・縮小。図にフォーカスすると矢印キーでも移動できます。タッチ画面では「図を動かす」を選ぶとドラッグやピンチができます。',
    '끌어서 이동하고 +/−로 확대·축소하세요. 지도에 초점이 있을 때는 방향키도 됩니다. 터치 화면에서는 지도 이동을 선택하면 끌거나 두 손가락으로 확대할 수 있어요.',
    'तान्दै सार्नुहोस् र +/− ले ठूलो वा सानो पार्नुहोस्। फोकस गर्दा तीर कुञ्जीले सार्नुहोस्। टचमा नक्सा सार्नुहोस् छानेर तान्न वा दुई औँलाले ठूलो पार्न सकिन्छ।',
    '拖动可平移，按 +/− 可缩放。图谱获得焦点时也可用方向键。触屏选择“移动图谱”后可以拖动或双指缩放。',
  ],
  closeups: ['Closer views','拡大図','자세히 보기','नजिकबाट','局部特写'],
  seeCloser: ['See this part close up','この部位を拡大して見る','이 부위 확대하기','यो भाग नजिकबाट हेर्नुहोस्','查看该部位特写'],
  turn: ['Choose a region','部位を選ぶ','부위 선택','भाग छान्नुहोस्','选择身体部位'],
  motionTitle: ['The body in motion','からだの動き','몸의 움직임','शरीरको चाल','身体的动作'],
  motionHelp: [
    'Choose an expression or action to compare it in the same viewer.',
    '表情や動きを選んで、同じ画面で見比べましょう。',
    '표정이나 동작을 선택해 같은 화면에서 비교해 보세요.',
    'एउटै दृश्यमा तुलना गर्न भाव वा चाल छान्नुहोस्।',
    '选择一个表情或动作，在同一个视图中对比。',
  ],
  gestures: ['Expressions & gestures','表情と身振り','표정과 몸짓','भाव र इशारा','表情和手势'],
  functions: ['Body functions','からだのはたらき','몸의 기능','शरीरका काम','身体机能'],
  symptoms: ['Minor injuries & symptoms','小さなけがと症状','가벼운 부상과 증상','साना चोट र लक्षण','轻伤和症状'],
}
const langs = ['en','ja','ko','ne','zh']
export function atlasCopy(language) {
  const i = Math.max(0, langs.indexOf(language))
  return Object.fromEntries(Object.entries(labels).map(([key, values]) => [key, values[i]]))
}

export const displayBodyTerm = item => ({
  shoulder:'shoulder', teeth:'tooth / teeth',
})[item.id] || item.word
