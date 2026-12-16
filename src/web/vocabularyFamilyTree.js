// One fictional extended family. Coordinates only place the nodes; household
// links below determine which people the connectors actually join.
export const familyTerms = {
  families: ['families', 'families', '家族', 'परिवारहरू', '家庭', '가족들'],
  parent: ['parent', 'parent', '親', 'अभिभावक', '父母之一', '부모 중 한 명'],
  father: ['father / dad (informal)', 'father / dad', '父・お父さん', 'बुबा', '父亲／爸爸', '아버지／아빠'],
  mother: ['mother / mom (informal US)', 'mother / mom', '母・お母さん', 'आमा', '母亲／妈妈', '어머니／엄마'],
  stepmother: ['stepmom / stepmum (informal UK) / stepmother (neutral)', 'stepmother / stepmom / stepmum', '継母', 'सौतेनी आमा', '继母', '새어머니'],
  children: ['child / children (plural)', 'child / children', '子ども（単数／複数）', 'सन्तान (एक / धेरै)', '孩子（单数／复数）', '자녀 (단수／복수)'],
  son: ['son', 'son', '息子', 'छोरा', '儿子', '아들'],
  daughter: ['daughter', 'daughter', '娘', 'छोरी', '女儿', '딸'],
  grandparent: ['grandparent', 'grandparent', '祖父か祖母', 'हजुरबा वा हजुरआमा', '祖父母或外祖父母之一', '조부모 중 한 명'],
  grandchildren: ['grandchildren', 'grandchildren', '孫たち', 'नातिनातिनाहरू', '孙辈', '손주들'],
  granddaughter: ['granddaughter', 'granddaughter', '孫娘', 'नातिनी', '孙女／外孙女', '손녀'],
  grandson: ['grandson', 'grandson', '孫息子', 'नाति', '孙子／外孙', '손자'],
  onlyChild: ['only child', 'only child', '一人っ子', 'एक्लो सन्तान', '独生子女', '외동'],
  twins: ['twins', 'twins', '双子', 'जुम्ल्याहा', '双胞胎', '쌍둥이'],
  triplets: ['triplets', 'triplets', '三つ子', 'तिम्ल्याहा', '三胞胎', '세쌍둥이'],
  sibling: ['sibling', 'sibling', 'きょうだいの一人', 'दाजुभाइ वा दिदीबहिनीमध्ये एक', '兄弟姐妹之一', '형제자매 중 한 명'],
  brother: ['brother', 'brother', '兄・弟', 'दाजु वा भाइ', '哥哥／弟弟', '형／오빠／남동생'],
  sister: ['sister', 'sister', '姉・妹', 'दिदी वा बहिनी', '姐姐／妹妹', '누나／언니／여동생'],
  stepbrother: ['stepbrother', 'stepbrother', '親の再婚相手の息子', 'आमा वा बुबाको नयाँ जीवनसाथीको छोरा', '继父或继母的儿子', '부모가 재혼한 상대의 아들'],
  stepsister: ['stepsister', 'stepsister', '親の再婚相手の娘', 'आमा वा बुबाको नयाँ जीवनसाथीकी छोरी', '继父或继母的女儿', '부모가 재혼한 상대의 딸'],
  aunt: ['aunt', 'aunt', 'おば', 'फुपू', '姑姑（这里指父亲的姐妹）', '고모 (여기서는 아버지의 자매)'],
  uncle: ['uncle', 'uncle', 'おじ', 'फुपाजु', '姑父（这里指姑姑的丈夫）', '고모부 (여기서는 고모의 남편)'],
  cousin: ['cousin', 'cousin', 'いとこ', 'फुपूको छोरी', '表姐妹（这里指姑姑的女儿）', '사촌'],
  nephew: ['nephew', 'nephew', 'おい', 'भतिजो', '侄子（这里指兄弟的儿子）', '조카 (남자)'],
  niece: ['niece', 'niece', 'めい', 'भतिजी', '侄女（这里指兄弟的女儿）', '조카 (여자)'],
  brotherInLaw: ['brother-in-law', 'brother-in-law', '義理の兄弟', 'नाताले पर्ने दाजुभाइ', '姻亲中的兄弟', '인척 관계의 남자 형제'],
  sisterInLaw: ['sister-in-law', 'sister-in-law', '義理の姉妹', 'दाजु वा भाइकी श्रीमती', '嫂子／弟媳（按这里的关系）', '형제의 배우자 (이 가족에서)'],
  boyfriend: ['boyfriend', 'boyfriend', '男性の恋人', 'प्रेमी', '男朋友', '남자 친구 (연인)'],
  girlfriend: ['girlfriend', 'girlfriend', '女性の恋人', 'प्रेमिका', '女朋友', '여자 친구 (연인)'],
  husband: ['husband', 'husband', '夫', 'श्रीमान्', '丈夫', '남편'],
  partner: ['partner', 'partner', 'パートナー・恋人', 'जीवनसाथी', '伴侣', '연인／동반자'],
  spouse: ['spouse', 'spouse', '配偶者', 'पति वा पत्नी', '配偶', '배우자'],
  wife: ['wife', 'wife', '妻', 'श्रीमती', '妻子', '아내'],
  adults: ['adults', 'adults', '大人', 'वयस्कहरू', '成年人', '성인들'],
  baby: ['baby', 'baby', '赤ちゃん', 'शिशु', '婴儿', '아기'],
  boy: ['boy', 'boy', '男の子', 'केटा', '男孩', '남자아이'],
  female: ['female', 'female', '女性の・雌の', 'महिला / पोथी', '女性的／雌性的', '여성의／암컷의'],
  girl: ['girl', 'girl', '女の子', 'केटी', '女孩', '여자아이'],
  male: ['male', 'male', '男性の・雄の', 'पुरुष / भाले', '男性的／雄性的', '남성의／수컷의'],
  teenagers: ['teenagers', 'teenagers', '13〜19歳の若者', '१३–१९ वर्षका किशोरकिशोरी', '十三至十九岁的人', '13~19세 청소년'],
  toddler: ['toddler', 'toddler', 'よちよち歩きの幼児', 'हिँड्न सिक्दै गरेको सानो बच्चा', '学步幼儿', '걸음마를 하는 아이'],
}

const member = (id, name, x, row, term, terms, example) => ({ id,name,x,row,term,terms,example })
export const familyMembers = [
  member('noor','Noor',422,0,'grandparent', ['grandparent'], 'Noor is my grandparent and Ken’s parent.'),
  member('zara','Zara',78,1,'stepmother', ['stepmother'], 'Zara is married to my dad. Sam and Lina are her children.'),
  member('ken','Ken',194,1,'father', ['father','parent'], 'Ken is my dad. He and Hana are my parents.'),
  member('hana','Hana',310,1,'mother', ['mother','parent'], 'Hana is my mom. Ravi and I are her children.'),
  member('rosa','Rosa',656,1,'aunt', ['aunt','sister'], 'Rosa is my aunt. She’s my dad’s sister.'),
  member('omar','Omar',772,1,'uncle', ['uncle','husband'], 'Omar is my uncle. He’s my aunt Rosa’s husband.'),
  member('sam','Sam',78,2,'stepbrother', ['stepbrother'], 'Sam is Zara’s son. My dad and Zara got married, so Sam is my stepbrother.'),
  member('lina','Lina',194,2,'stepsister', ['stepsister'], 'Lina is Zara’s daughter, so she’s my stepsister.'),
  member('mira','Mira',310,2,'', ['families'], 'This is my family. The words next to each name say how they’re related to me.'),
  member('ari','Ari',426,2,'partner', ['partner','spouse'], 'Ari is my partner. We’re married, so Ari is also my spouse.'),
  member('ravi','Ravi',542,2,'brother', ['brother','sibling'], 'Ravi is my brother. We have the same parents.'),
  member('tess','Tess',656,2,'sisterInLaw', ['sisterInLaw','wife'], 'Tess is my sister-in-law. She’s my brother Ravi’s wife.'),
  member('sora','Sora',772,2,'cousin', ['cousin','onlyChild'], 'Sora is my cousin and Rosa and Omar’s only child.'),
  member('mika','Mika',308,3,'daughter', ['daughter','twins','teenagers'], 'Mika is my daughter. She and Lou are twins.'),
  member('lou','Lou',426,3,'son', ['son','twins','teenagers'], 'Lou is my son. He and Mika are twins.'),
  member('zoe','Zoe',542,3,'niece', ['niece','toddler'], 'Zoe is my niece. She’s Ravi and Tess’s daughter.'),
  member('eli','Eli',656,3,'nephew', ['nephew','baby'], 'Eli is my nephew. He’s Ravi and Tess’s son.'),
]

export const familyHouseholds = [
  { parents:['noor'], children:['ken','rosa'] },
  { parents:['zara'], children:['sam','lina'], track:13 },
  { parents:['ken','hana'], children:['mira','ravi'], track:-9 },
  { parents:['rosa','omar'], children:['sora'] },
  { parents:['mira','ari'], children:['mika','lou'] },
  { parents:['ravi','tess'], children:['zoe','eli'] },
]

export const familyCouples = [
  ['zara','ken'], ['rosa','omar'], ['mira','ari'], ['ravi','tess'],
]

export function familyConnections(id) {
  return {
    parents: familyHouseholds.find(group=>group.children.includes(id))?.parents ?? [],
    children: familyHouseholds.find(group=>group.parents.includes(id))?.children ?? [],
    partner: familyCouples.find(group=>group.includes(id))?.find(key=>key!==id) ?? '',
  }
}

export const familyFieldNotes = [
  { id:'perspective', terms:['children','grandchildren','granddaughter','grandson'],
    example:'To Mira, Mika and Lou are her children. To Ken, they’re his grandchildren.' },
  { id:'age', terms:['twins','teenagers','toddler','baby','triplets'],
    example:'Mika and Lou are 13-year-old twins. Zoe is a toddler; Eli is a baby. Three children from the same birth are triplets.' },
  { id:'partner', terms:['partner','spouse','boyfriend','girlfriend'],
    example:'“Partner” doesn’t tell you someone’s gender or whether they’re married. A spouse is someone you’re married to.' },
  { id:'inLaw', terms:['brotherInLaw','sisterInLaw'],
    example:'Ari married Mira. To Ari, Mira’s brother Ravi is a brother-in-law. To Mira, Ravi’s wife Tess is a sister-in-law.' },
  { id:'people', terms:['adults','boy','girl','male','female'],
    example:'Mira is an adult. Mika is a girl and Lou is a boy. “Male” and “female” are also used in more formal descriptions, such as on forms.' },
]
