// Local explanations of the existing Numbers examples. The quoted English
// remains the target language, not a translation or a new audio request.
const support=['ne','zh','ko']
const intro={
  counting:['मूल्य, उमेर र मितिका लागि यी आधारभूत सङ्ख्या सिक्नुहोस्।','这些是读价格、说年龄和日期时要用的基本数字。','가격, 나이, 날짜를 말할 때 필요한 기본 숫자예요.'],
  tens:['दहाइको शब्दपछि एकाइ जोड्नुहोस्: ३४ लाई thirty-four र ५६ लाई fifty-six भनिन्छ।','把十位和个位连起来，例如 thirty-four（34）和 fifty-six（56）。','십의 자리 뒤에 일의 자리를 붙여요. 예: thirty-four(34), fifty-six(56).'],
  large:['मूल्य, जनसङ्ख्या र समाचारका ठूला सङ्ख्याहरू पढ्न यी एकाइ काम लाग्छन्।','用这些大数单位读价格、人口和新闻里的数字。','가격, 인구, 뉴스에 나오는 큰 수를 읽을 때 쓰는 단위예요.'],
  ordinals:['क्रम, स्थान र मिति बताउन क्रमवाचक सङ्ख्या प्रयोग गर्नुहोस्।','序数词表示顺序，也用来读日期。','순서나 위치를 나타내고 날짜를 읽을 때도 써요.'],
  fractions:['खानाको भाग र दैनिक नापतौल बताउन यी अभिव्यक्ति प्रयोग हुन्छन्।','这些词用于分食物、说分量和日常计量。','음식의 분량이나 일상적인 양을 나타낼 때 쓰는 말이에요.'],
  decimals:['दशमलव बिन्दुलाई point भन्नुहोस्। त्यसपछिका अङ्क एक-एक गरी पढ्नुहोस्।','小数点读 point，小数点后的数字逐位读。','소수점은 point라고 하고, 그 뒤는 한 자리씩 읽어요.'],
  percent:['दर, छुट, परिवर्तन वा अनुमान बताउँदा यी शब्द काम लाग्छन्।','用这些表达说比率、折扣、变化和估计值。','비율, 할인율, 변화, 대략적인 값을 말할 때 써요.'],
  everyday:['मात्रा, मूल्य, फोन नम्बर र ठूलो रकम फरक सन्दर्भमा कसरी भनिन्छ हेर्नुहोस्।','看看数量、价格、电话号码和大额金额在实际情境中怎么说。','양, 가격, 전화번호, 큰 금액을 실제로 어떻게 말하는지 살펴보세요.'],
}
const note={
  tens:['२१ देखि ९९ सम्मका सङ्ख्या लेख्दा दहाइ र एकाइलाई प्रायः हाइफनले जोडिन्छ, जस्तै forty-two।','书写 21 到 99 之间不是整十的数时，通常用连字符，如 forty-two。','21부터 99까지의 수 중 십의 배수가 아닌 수는 보통 forty-two처럼 붙임표를 써요.'],
  large:['यहाँ अमेरिकी एकाइ प्रयोग गरिएको छ। निश्चित सङ्ख्यामा two hundred people भन्नुहोस्; “सयौँ मानिस” भन्नुपर्दा hundreds of people प्रयोग गर्नुहोस्।','这里用美式短数制。确切人数说 two hundred people；不指具体数字时，可以说 hundreds of people。','미국식 큰 수 단위를 써요. 정확히 200명이면 two hundred people, 정확한 수 없이 수백 명을 말할 때는 hundreds of people이라고 해요.'],
  fractions:['whole ले कुनै कुरा सिङ्गो छ भन्ने बताउँछ; full ले भाँडो भरिएको छ भन्ने बताउँछ। a quarter प्रसङ्गअनुसार चौथाइ, १५ मिनेट वा २५ सेन्टको अमेरिकी सिक्का हुन सक्छ।','whole 表示完整，full 表示装满。a quarter 可指四分之一、15 分钟或美国 25 美分硬币，要看语境。','whole은 온전함, full은 가득 참을 뜻해요. a quarter는 문맥에 따라 4분의 1, 15분, 미국의 25센트 동전을 뜻해요.'],
  decimals:['१.२५ लाई one point two five भनिन्छ। अमेरिकी बोलचालमा zero point five सामान्य छ; बेलायती अंग्रेजीमा nought point five पनि सुनिन्छ।','1.25 读 one point two five。美式英语通常说 zero point five；英式英语也说 nought point five。','1.25는 one point two five라고 읽어요. 미국 영어에서는 zero point five가 보통이고, 영국 영어에서는 nought point five도 써요.'],
  everyday:['फोन नम्बरका अङ्क एक-एक गरी पढ्नुहोस्: 555-0102 लाई “five five five, zero one zero two” भनिन्छ। −५ लाई negative five वा minus five भन्न सकिन्छ।','电话号码通常逐位读。555-0102 可以读 five five five, zero one zero two；−5 可以读 negative five 或 minus five。','전화번호는 보통 한 자리씩 읽어요. 555-0102는 five five five, zero one zero two, −5는 negative five 또는 minus five라고 해요.'],
}
const example={
  large:['११५ = one hundred fifteen। १,२३४ = one thousand two hundred thirty-four। कतिपयले one hundred and fifteen पनि भन्छन्।','115 读 one hundred fifteen；1,234 读 one thousand two hundred thirty-four。也有人说 one hundred and fifteen。','115는 one hundred fifteen, 1,234는 one thousand two hundred thirty-four라고 해요. one hundred and fifteen처럼 and를 넣기도 해요.'],
  ordinals:['the first floor = पहिलो तला; my twenty-first birthday = मेरो एक्काइसौँ जन्मदिन; May fifth = मे ५।','the first floor 是一楼，my twenty-first birthday 是我 21 岁的生日，May fifth 是 5 月 5 日。','the first floor는 1층, my twenty-first birthday는 21번째 생일, May fifth는 5월 5일이에요.'],
  everyday:['$19.99 लाई nineteen dollars and ninety-nine cents भन्नुहोस्। मूल्यको कुरा भइरहेको स्पष्ट छ भने nineteen ninety-nine पनि भन्न सकिन्छ।','$19.99 可以读 nineteen dollars and ninety-nine cents；在明确谈价格的场合，也可以说 nineteen ninety-nine。','$19.99는 nineteen dollars and ninety-nine cents라고 읽어요. 가격이라는 게 분명하면 nineteen ninety-nine이라고도 해요.'],
}
const detail={intro,note,example}
export function numberGroupExplanation(group, part, lang) {
  const original=group?.[part]
  if (!original) return null
  if (lang==='ja') return { text:original.ja, lang:'ja' }
  const translated=detail[part]?.[group.id]?.[support.indexOf(lang)]
  return translated ? { text:translated, lang } : { text:original.en, lang:'en' }
}
