import { countries, placeWords, placePhrases } from './vocabularyLesson01'
import { numberGroups } from './vocabularyLesson02'

// The same authored English strings and IDs that select the Study/Practice
// cards; these display glosses are independent of pronunciation assets.
// [Country name in ne, zh, ko; its demonym in ne, zh, ko]
const countryLocale = {
  ar: ['अर्जेन्टिना','阿根廷','아르헨티나','अर्जेन्टिनी','阿根廷人','아르헨티나 사람'],
  au: ['अस्ट्रेलिया','澳大利亚','호주','अस्ट्रेलियाली','澳大利亚人','호주 사람'],
  br: ['ब्राजिल','巴西','브라질','ब्राजिली','巴西人','브라질 사람'],
  ca: ['क्यानडा','加拿大','캐나다','क्यानडाली','加拿大人','캐나다 사람'],
  cn: ['चीन','中国','중국','चिनियाँ','中国人','중국 사람'],
  cz: ['चेकिया','捷克','체코','चेक नागरिक','捷克人','체코 사람'],
  eg: ['इजिप्ट','埃及','이집트','इजिप्टका नागरिक','埃及人','이집트 사람'],
  fr: ['फ्रान्स','法国','프랑스','फ्रान्सेली','法国人','프랑스 사람'],
  de: ['जर्मनी','德国','독일','जर्मन','德国人','독일 사람'],
  gr: ['ग्रिस','希腊','그리스','ग्रिक','希腊人','그리스 사람'],
  in: ['भारत','印度','인도','भारतीय','印度人','인도 사람'],
  id: ['इन्डोनेसिया','印度尼西亚','인도네시아','इन्डोनेसियाली','印度尼西亚人','인도네시아 사람'],
  jp: ['जापान','日本','일본','जापानी','日本人','일본 사람'],
  mx: ['मेक्सिको','墨西哥','멕시코','मेक्सिकन','墨西哥人','멕시코 사람'],
  mn: ['मङ्गोलिया','蒙古国','몽골','मङ्गोलियाली','蒙古国人','몽골 사람'],
  np: ['नेपाल','尼泊尔','네팔','नेपाली','尼泊尔人','네팔 사람'],
  nl: ['नेदरल्यान्ड्स','荷兰','네덜란드','डच','荷兰人','네덜란드 사람'],
  nz: ['न्युजिल्यान्ड','新西兰','뉴질랜드','न्युजिल्यान्डका नागरिक','新西兰人','뉴질랜드 사람'],
  pk: ['पाकिस्तान','巴基斯坦','파키스탄','पाकिस्तानी','巴基斯坦人','파키스탄 사람'],
  ph: ['फिलिपिन्स','菲律宾','필리핀','फिलिपिनो','菲律宾人','필리핀 사람'],
  pl: ['पोल्यान्ड','波兰','폴란드','पोल्यान्डका नागरिक','波兰人','폴란드 사람'],
  pt: ['पोर्चुगल','葡萄牙','포르투갈','पोर्चुगाली','葡萄牙人','포르투갈 사람'],
  ie: ['आयरल्यान्ड गणतन्त्र','爱尔兰共和国','아일랜드 공화국','आइरिस','爱尔兰人','아일랜드 사람'],
  ru: ['रुस','俄罗斯','러시아','रुसी','俄罗斯人','러시아 사람'],
  sg: ['सिङ्गापुर','新加坡','싱가포르','सिङ्गापुरका नागरिक','新加坡人','싱가포르 사람'],
  sk: ['स्लोभाकिया','斯洛伐克','슬로바키아','स्लोभाकियाली','斯洛伐克人','슬로바키아 사람'],
  za: ['दक्षिण अफ्रिका','南非','남아프리카 공화국','दक्षिण अफ्रिकी','南非人','남아프리카 공화국 사람'],
  kr: ['दक्षिण कोरिया','韩国','대한민국','दक्षिण कोरियाली','韩国人','한국 사람'],
  es: ['स्पेन','西班牙','스페인','स्पेनी','西班牙人','스페인 사람'],
  th: ['थाइल्यान्ड','泰国','태국','थाई','泰国人','태국 사람'],
  tr: ['टर्की','土耳其','튀르키예','टर्केली','土耳其人','튀르키예 사람'],
  ae: ['संयुक्त अरब इमिरेट्स','阿拉伯联合酋长国','아랍에미리트','संयुक्त अरब इमिरेट्सका नागरिक','阿联酋人','아랍에미리트 사람'],
  gb: ['संयुक्त अधिराज्य','英国','영국','बेलायती','英国人','영국 사람'],
  us: ['संयुक्त राज्य अमेरिका','美国','미국','अमेरिकी','美国人','미국 사람'],
}

const exactPlaces = {
  'country / countries': ['देश / देशहरू','国家（单数／复数）','나라 (단수／복수)'],
  'nationality / nationalities': ['राष्ट्रियता / राष्ट्रियताहरू','国籍（单数／复数）','국적 (단수／복수)'],
  city: ['सहर','城市','도시'],
  hometown: ['गृहनगर','家乡','고향'],
  state: ['राज्य (जस्तै अमेरिकाको एउटा राज्य)','州（如美国的州）','주 (미국의 행정 구역 등)'],
  'zip code': ['अमेरिकाको हुलाक कोड','美国邮政编码','미국 우편번호'],
  'where are you from?': ['तपाईं कहाँबाट आउनुभएको हो?','你是哪里人？','어디 출신이세요?'],
  "i'm from ...": ['म … बाट आएको हुँ।','我来自……。','저는 …에서 왔어요.'],
}

const introPlaces = new Map(Object.entries(exactPlaces))
const introPlacesJA = new Map()
const normalize = word => word.toLowerCase().trim()

function withAuthoredVariants(map, term, translations) {
  map.set(normalize(term), translations)
  for (const part of term.split(' / ')) map.set(normalize(part),translations)
}
for (const { code, country, nationality, ja, nationalityJa } of countries) {
  withAuthoredVariants(introPlacesJA,country,[ja])
  withAuthoredVariants(introPlacesJA,nationality,[nationalityJa])
  const row = countryLocale[code]
  if (!row) continue
  withAuthoredVariants(introPlaces, country, row.slice(0,3))
  withAuthoredVariants(introPlaces, nationality, row.slice(3))
}
for (const [word,row] of Object.entries(exactPlaces)) withAuthoredVariants(introPlaces, word,row)
for (const { en,ja } of [...placeWords,...placePhrases]) withAuthoredVariants(introPlacesJA,en,[ja])

// Read figures as English in the course. The teaching language explains the
// value; it furnishes no synthetic substitute for the English recording.
const neutralDigits = value => String(value).replace(/[0-9]/g, n => '०१२३४५६७८९'[n])
const nepaliCardinal = {
  0:'शून्य',1:'एक',2:'दुई',3:'तीन',4:'चार',5:'पाँच',6:'छ',7:'सात',8:'आठ',9:'नौ',10:'दस',
  11:'एघार',12:'बाह्र',13:'तेह्र',14:'चौध',15:'पन्ध्र',16:'सोह्र',17:'सत्र',18:'अठार',19:'उन्नाइस',20:'बीस',
  21:'एक्काइस',22:'बाइस',30:'तीस',34:'चौँतीस',40:'चालीस',50:'पचास',56:'छपन्न',60:'साठी',
  70:'सत्तरी',80:'असी',90:'नब्बे',99:'उनान्सय',100:'एक सय',200:'दुई सय',1000:'एक हजार',
  10000:'दस हजार',100000:'एक लाख',1000000:'दस लाख',10000000:'एक करोड',100000000:'दस करोड',
  1000000000:'एक अर्ब',10000000000:'दस अर्ब',100000000000:'एक खर्ब',
  1000000000000:'दस खर्ब',10000000000000:'एक सय खर्ब',100000000000000:'एक हजार खर्ब',1000000000000000:'दस हजार खर्ब',
}
const chineseDigit='零一二三四五六七八九'
const koreanDigit='영일이삼사오육칠팔구'
function unitsUnderTenThousand(n, chinese) {
  const units = chinese ? ' 十百千' : ' 십백천'
  let s = '', gap = false
  for (let p=3;p>=0;p--) {
    const d=Math.floor(n/10**p)%10
    if (!d) { if (s) gap=true; continue }
    if (chinese && gap) s+='零'
    const omit = d===1 && (chinese ? p===1 && !s : p>0)
    if (!omit) s+=(chinese?chineseDigit:koreanDigit)[d]
    if (p) s+=units[p]
    gap=false
  }
  return s
}
function eastAsianCardinal(value,chinese) {
  if (value===0) return chinese ? chineseDigit[0] : koreanDigit[0]
  let s='', gap=false
  const units=chinese?['','万','亿','万亿']:['','만','억','조']
  for(let i=3;i>=0;i--) {
    const part=Math.floor(value/10000**i)%10000
    if (!part) { if(s) gap=true; continue }
    if (chinese && s && (gap || part<1000)) s+='零'
    let name = unitsUnderTenThousand(part,chinese)
    if(chinese && part >= 10 && part < 20 && s) name='一'+name
    s+=name+units[i]
    gap=false
  }
  return s
}
const numberGlosses = new Map()
const numberGlossesJA = new Map()
for (const group of numberGroups) for (const item of group.items) {
  const {term,cue,ja} = item
  withAuthoredVariants(numberGlossesJA,term,[ja])
  const value = Number(cue.replace(/[a-z,]/g,''))
  if (['counting','tens','large'].includes(group.id) && Number.isSafeInteger(value)) {
    withAuthoredVariants(numberGlosses,term,[
      nepaliCardinal[value] || neutralDigits(cue),
      eastAsianCardinal(value,true),
      eastAsianCardinal(value,false),
    ])
  } else if (group.id==='ordinals' && Number.isSafeInteger(value)) {
    const first=['पहिलो','दोस्रो','तेस्रो','चौथो','पाँचौँ','छैटौँ','सातौँ','आठौँ','नवौँ','दसौँ']
    const native=['첫째','둘째','셋째','넷째','다섯째','여섯째','일곱째','여덟째','아홉째','열째']
    withAuthoredVariants(numberGlosses,term,[first[value-1]||neutralDigits(value)+'औँ','第'+eastAsianCardinal(value,true),native[value-1]||value+'번째'])
  }
}

const numberPhrases = {
  'whole / a whole': ['सिङ्गो / पूरै','整体／整个','전체／온전한 것'],
  full: ['भरिएको','满的','가득 찬'],
  'fractions / a fraction': ['भिन्न / एउटा भिन्न','分数','분수'],
  'half / a half / one half': ['आधा / दुईमध्ये एक भाग','一半／二分之一','절반／2분의 1'],
  'a third / one third': ['तीनमध्ये एक भाग','三分之一','3분의 1'],
  'two thirds': ['तीनमध्ये दुई भाग','三分之二','3분의 2'],
  'quarter / a quarter / one quarter / one fourth': ['चौथाइ / चारमध्ये एक भाग','四分之一','4분의 1'],
  'three quarters / three fourths': ['चारमध्ये तीन भाग','四分之三','4분의 3'],
  'one and a half': ['डेढ','一又二分之一','하나 반'],
  'two and a half': ['अढाइ','二又二分之一','둘 반'],
  'dozen / a dozen': ['एक दर्जन (१२ वटा)','一打（十二个）','한 다스 (12개)'],
  'half a dozen': ['आधा दर्जन (६ वटा)','半打（六个）','반 다스 (6개)'],
  'decimals / a decimal': ['दशमलव सङ्ख्या','小数','소수'],
  'decimal point': ['दशमलव बिन्दु','小数点','소수점'],
  'zero point five / point five': ['शून्य दशमलव पाँच','零点五','영 점 오'],
  'one point seven': ['एक दशमलव सात','一点七','일 점 칠'],
  'one point two five': ['एक दशमलव दुई पाँच','一点二五','일 점 이 오'],
  'two point zero five': ['दुई दशमलव शून्य पाँच','二点零五','이 점 영 오'],
  'percentages / percentage / percent': ['प्रतिशत','百分比／百分之……','백분율／퍼센트'],
  'one percent': ['एक प्रतिशत','百分之一','1퍼센트'],
  'fifty percent': ['पचास प्रतिशत','百分之五十','50퍼센트'],
  'ninety-nine percent': ['उनान्सय प्रतिशत','百分之九十九','99퍼센트'],
  'zero point five percent': ['शून्य दशमलव पाँच प्रतिशत','百分之零点五','0.5퍼센트'],
  'about / around / approximately': ['करिब / लगभग','大约／大概','약／대략'],
  'more than': ['भन्दा बढी','多于／超过','초과／…보다 많은'],
  'less than': ['भन्दा कम','少于／不到','미만／…보다 적은'],
  'at least': ['कम्तीमा','至少','적어도／이상'],
  'no more than': ['बढीमा','至多／不超过','최대／이하'],
  'numbers / a number': ['सङ्ख्याहरू / एउटा सङ्ख्या','数字／一个数','수／숫자'],
  digit: ['अङ्क (० देखि ९ सम्म)','数字（零到九中的一位）','숫자 한 자리 (0~9)'],
  amount: ['मात्रा / रकम','数量／金额','양／금액'],
  price: ['मूल्य','价格','가격'],
  'negative / minus': ['ऋणात्मक / ऋण चिह्न','负数／负号','음수／마이너스'],
  'phone number': ['फोन नम्बर','电话号码','전화번호'],
  'nineteen dollars and ninety-nine cents / nineteen ninety-nine': ['१९ डलर ९९ सेन्ट','十九美元九十九美分','19달러 99센트'],
  '1.2 million': ['बाह्र लाख','一百二十万','120만'],
  '3.5 billion dollars': ['साढे तीन अर्ब डलर','三十五亿美元','35억 달러'],
}
for (const [term,gloss] of Object.entries(numberPhrases)) withAuthoredVariants(numberGlosses,term,gloss)

export function vocabularyIntroGloss(term,topic,index) {
  if(index==='ja') return (topic===1 ? introPlacesJA : topic===2 ? numberGlossesJA : null)?.get(normalize(term))?.[0] ?? null
  const map = topic===1 ? introPlaces : topic===2 ? numberGlosses : null
  return map?.get(normalize(term))?.[index] || null
}
