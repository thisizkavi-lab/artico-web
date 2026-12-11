/**
 * Elementary Stage: Bands 1, 2, and 3 (Cumulative NGSL-GR 100 / 300 / 500 headwords).
 * Classic children's literature adapted into clear, warm contemporary American English.
 * Every story preserves its authentic characters, cultural setting, and emotional arc.
 */

export const ELEMENTARY_STORIES_A = [
  /* ========================================================================
     BAND 1 (First 100 Words): Picture Book I: One picture, one simple idea
     ======================================================================== */
  {
    id: 'lion-and-mouse',
    stage: 'elementary',
    band: 100,
    bandLabel: 'First 100 words',
    jaBandLabel: '基礎100語',
    layoutMode: 'picture-book',
    culture: 'english',
    cultureLabel: 'Aesop · English Tradition',
    jaCultureLabel: 'イソップ寓話・英語圏の定番',
    title: 'The Lion and the Mouse',
    jaTitle: 'ライオンとねずみ',
    subtitle: 'A tiny friend keeps a big promise.',
    jaSubtitle: '小さなともだちが、大きな約束をはたします。',
    cover: 'assets/reading/stories/lion-and-mouse/p01.png',
    readingMinutes: 2,
    grammarFocus: 'Present tense actions, big/little contrasts, direct speech',
    glossary: {
      lion: { en: 'A very large wild cat with golden fur.', ja: 'ライオン', pos: 'noun', ipa: '/ˈlaɪ.ən/', newWord: true },
      mouse: { en: 'A very small animal with round ears and a long tail.', ja: 'ねずみ', pos: 'noun', ipa: '/maʊs/', newWord: true },
      paw: { en: 'The soft foot of an animal like a lion or a cat.', ja: '（動物の）足、前足', pos: 'noun', ipa: '/pɔː/', newWord: true },
      wakes: { en: 'Stops sleeping and opens his eyes.', ja: '目をさます', pos: 'verb', ipa: '/weɪks/' },
      'wakes up': { en: 'Stops sleeping and becomes awake.', ja: '目をさます', pos: 'phrasal verb', ipa: '/weɪks ʌp/' },
      grabs: { en: 'Takes hold of something quickly and tightly.', ja: 'つかむ', pos: 'verb', ipa: '/ɡræbz/', newWord: true },
      'let me go': { en: 'Open your hand or paw and allow me to leave.', ja: 'はなして、逃がして', pos: 'phrase' },
      laughs: { en: 'Makes a happy sound when something seems funny.', ja: '声を出して笑う', pos: 'verb', ipa: '/læfs/' },
      net: { en: 'A trap made of crossed ropes with holes between them.', ja: 'あみ（網）', pos: 'noun', ipa: '/nɛt/', newWord: true },
      roars: { en: 'Makes a very deep, loud lion sound.', ja: 'ほえる', pos: 'verb', ipa: '/rɔːrz/', newWord: true },
      bites: { en: 'Cuts or chews with teeth.', ja: 'かむ、かじる', pos: 'verb', ipa: '/baɪts/' },
      rope: { en: 'Thick, strong twisted string.', ja: 'ロープ、つな', pos: 'noun', ipa: '/roʊp/', newWord: true },
      free: { en: 'Not trapped; able to move anywhere.', ja: '自由な、解放された', pos: 'adjective', ipa: '/friː/' },
    },
    pages: [
      {
        image: 'assets/reading/stories/lion-and-mouse/p01.png',
        alt: 'A big golden lion sleeping peacefully under a shady savanna tree.',
        paragraphs: ['A big lion sleeps under a tree.'],
      },
      {
        image: 'assets/reading/stories/lion-and-mouse/p02.png',
        alt: 'A tiny brown mouse runs across the sleeping lion’s huge paw.',
        paragraphs: ['A little mouse runs over his paw.'],
      },
      {
        image: 'assets/reading/stories/lion-and-mouse/p03.png',
        alt: 'The lion wakes up and traps the little mouse under his paw.',
        paragraphs: ['The lion wakes up. He grabs the little mouse.'],
      },
      {
        image: 'assets/reading/stories/lion-and-mouse/p04.png',
        alt: 'The tiny mouse stands up bravely and pleads with the big lion.',
        paragraphs: ['“Please let me go!” says the mouse. “One day I can help you.”'],
      },
      {
        image: 'assets/reading/stories/lion-and-mouse/p05.png',
        alt: 'The lion laughs warmly and lifts his paw so the mouse can run away.',
        paragraphs: ['The big lion laughs. He lets the little mouse go.'],
      },
      {
        image: 'assets/reading/stories/lion-and-mouse/p06.png',
        alt: 'Later, the big lion walks through tall golden savanna grass.',
        paragraphs: ['One day, the lion walks in the tall grass.'],
      },
      {
        image: 'assets/reading/stories/lion-and-mouse/p07.png',
        alt: 'A heavy rope net drops down over the surprised lion.',
        paragraphs: ['Oh no! A big rope net falls on the lion.'],
      },
      {
        image: 'assets/reading/stories/lion-and-mouse/p08.png',
        alt: 'The trapped lion lifts his head and roars loudly.',
        paragraphs: ['The lion roars loudly. He cannot get out.'],
      },
      {
        image: 'assets/reading/stories/lion-and-mouse/p09.png',
        alt: 'The tiny mouse chews bravely through the thick rope net.',
        paragraphs: ['The little mouse hears him. She runs to the net and bites the rope.'],
      },
      {
        image: 'assets/reading/stories/lion-and-mouse/p10.png',
        alt: 'The freed lion smiles softly as the tiny mouse sits happily on his paw.',
        paragraphs: ['The lion is free! Now the big lion and the little mouse are friends.'],
      },
    ],
    reflection: {
      prompt: 'Even the smallest friend can help in a big way.',
      jaPrompt: 'どんなに小さな相手でも、大きな助けになることがあります。',
      questions: [
        {
          q: 'Why does the lion laugh at the mouse?',
          options: [
            'He does not think a tiny mouse can help a big lion.',
            'The mouse tells a funny joke about a tree.',
            'The lion wants to take a nap with the mouse.',
          ],
          answer: 0,
          why: 'The lion is huge and strong, so the mouse’s promise to help him sounds funny at first.',
        },
        {
          q: 'How does the little mouse save the lion?',
          options: [
            'She calls other lions for help.',
            'She bites through the rope net.',
            'She pulls the tree down.',
          ],
          answer: 1,
          why: 'Her small sharp teeth cut through the thick rope so the lion can escape.',
        },
      ],
    },
  },

  {
    id: 'omusubi-kororin',
    stage: 'elementary',
    band: 100,
    bandLabel: 'First 100 words',
    jaBandLabel: '基礎100語',
    layoutMode: 'picture-book',
    culture: 'japanese',
    cultureLabel: 'Japanese Folktale · おむすびころりん',
    jaCultureLabel: '日本の昔話・おむすびころりん',
    title: 'The Rolling Rice Ball',
    jaTitle: 'おむすびころりん',
    subtitle: 'A kind old man follows his lunch into a singing mouse village.',
    jaSubtitle: 'やさしいおじいさんが、転がったおむすびを追ってねずみの国へ。',
    cover: 'assets/reading/stories/omusubi-kororin/p01.png',
    readingMinutes: 2,
    grammarFocus: 'Simple actions, direction words (down, into, inside), kindness & choice',
    glossary: {
      woods: { en: 'A quiet area filled with many trees; a small forest.', ja: '森、林', pos: 'noun', ipa: '/wʊdz/', newWord: true },
      'rice ball': { en: 'Cooked rice shaped into a triangle (Japanese omusubi).', ja: 'おむすび、おにぎり', pos: 'noun', newWord: true },
      slips: { en: 'Slides out of your hand by accident.', ja: 'すべり落ちる', pos: 'verb', ipa: '/slɪps/', newWord: true },
      rolls: { en: 'Moves by turning over and over like a ball.', ja: 'ころがる', pos: 'verb', ipa: '/roʊlz/', newWord: true },
      hole: { en: 'An opening or empty space going down into the ground.', ja: 'あな（穴）', pos: 'noun', ipa: '/hoʊl/', newWord: true },
      tumbles: { en: 'Falls or rolls gently over and over.', ja: 'ころがり落ちる', pos: 'verb', ipa: '/ˈtʌm.bəlz/', newWord: true },
      mice: { en: 'More than one mouse (plural of mouse).', ja: 'ねずみたち（mouseの複数形）', pos: 'noun', ipa: '/maɪs/', note: 'One mouse, many mice.' },
      share: { en: 'Give part of what you have to someone else.', ja: '分け合う', pos: 'verb', ipa: '/ʃɛr/' },
      gold: { en: 'Bright yellow treasure metal.', ja: '金（きん）、小判', pos: 'noun', ipa: '/ɡoʊld/' },
      shines: { en: 'Gives off a bright, warm light.', ja: 'かがやく', pos: 'verb', ipa: '/ʃaɪnz/' },
    },
    pages: [
      {
        image: 'assets/reading/stories/omusubi-kororin/p01.png',
        alt: 'A kind elderly Japanese woodcutter sits on a mossy stump opening his cloth lunch wrap of rice balls.',
        paragraphs: ['A kind old man sits in the quiet woods. He opens his lunch.'],
      },
      {
        image: 'assets/reading/stories/omusubi-kororin/p02.png',
        alt: 'One white triangular rice ball rolls down the grassy slope while the old man reaches out in surprise.',
        paragraphs: ['One rice ball slips from his hand. It rolls down the hill.'],
      },
      {
        image: 'assets/reading/stories/omusubi-kororin/p03.png',
        alt: 'The white rice ball tumbles right into a mossy round hole beneath tree roots.',
        paragraphs: ['The rice ball falls into a small round hole in the ground.'],
      },
      {
        image: 'assets/reading/stories/omusubi-kororin/p04.png',
        alt: 'The old man kneels by the mossy hole and listens happily to gentle music rising from inside.',
        paragraphs: ['The old man looks into the hole. He hears happy singing inside.'],
      },
      {
        image: 'assets/reading/stories/omusubi-kororin/p05.png',
        alt: 'The old woodcutter tumbles gently down into the warm sunlit earthen tunnel.',
        paragraphs: ['He leans too far and tumbles softly into the warm hole.'],
      },
      {
        image: 'assets/reading/stories/omusubi-kororin/p06.png',
        alt: 'Friendly white mice in festive vests dance joyfully around the rice ball by lantern light.',
        paragraphs: ['Little white mice dance and sing around his rice ball.'],
      },
      {
        image: 'assets/reading/stories/omusubi-kororin/p07.png',
        alt: 'The old man sits happily drinking green tea and eating rice cakes with the mice.',
        paragraphs: ['The mice share warm tea and sweet rice cakes with the kind old man.'],
      },
      {
        image: 'assets/reading/stories/omusubi-kororin/p08.png',
        alt: 'Two mice offer a big chest and a small wooden box; the modest old man points to the small box.',
        paragraphs: ['The mice offer him a big box or a small box. He picks the small box.'],
      },
      {
        image: 'assets/reading/stories/omusubi-kororin/p09.png',
        alt: 'At home in their cozy cottage, the old man and his wife open the small box glowing with gold.',
        paragraphs: ['At home, the old man and his wife open the small box. It shines with gold!'],
      },
      {
        image: 'assets/reading/stories/omusubi-kororin/p10.png',
        alt: 'The smiling elderly couple shares a warm dinner together beside their hearth.',
        paragraphs: ['The kind couple shares a warm meal and smiles together.'],
      },
    ],
    reflection: {
      prompt: 'Modesty and kindness often bring the warmest rewards.',
      jaPrompt: '欲ばらずやさしい心で選ぶと、あたたかな恵みが返ってきます。',
      questions: [
        {
          q: 'What falls into the small round hole?',
          options: ['The old man’s hat.', 'His rice ball.', 'A gold coin.'],
          answer: 1,
          why: 'One of his triangular rice balls slips out of his hand and rolls into the hole.',
        },
        {
          q: 'Which box does the kind old man choose?',
          options: ['The small box.', 'The giant box.', 'Both boxes.'],
          answer: 0,
          why: 'Because he is gentle and not greedy, he chooses the small box.',
        },
      ],
    },
  },

  /* ========================================================================
     BAND 2 (First 300 Words): Picture Book II: 1-2 sentences, rhythm & dialogue
     ======================================================================== */
  {
    id: 'three-little-pigs',
    stage: 'elementary',
    band: 300,
    bandLabel: 'First 300 words',
    jaBandLabel: '基礎300語',
    layoutMode: 'picture-book',
    culture: 'english',
    cultureLabel: 'English Classic',
    jaCultureLabel: '英語圏の定番童話',
    title: 'The Three Little Pigs',
    jaTitle: '三びきのこぶた',
    subtitle: 'Fast work looks easy, until a hungry wolf arrives at the door.',
    jaSubtitle: '急いで建てた家と、ていねいに建てたレンガの家。',
    cover: 'assets/reading/stories/three-little-pigs/p01.png',
    readingMinutes: 3,
    grammarFocus: 'Past tense basics, materials, repeated dialogue patterns',
    glossary: {
      straw: { en: 'Dry yellow stalks left after cutting wheat or grain.', ja: 'わら（藁）', pos: 'noun', ipa: '/strɔː/', newWord: true },
      sticks: { en: 'Thin wooden branches from trees.', ja: '木の枝', pos: 'noun', ipa: '/stɪks/', newWord: true },
      bricks: { en: 'Hard rectangular blocks of baked clay used to build strong walls.', ja: 'レンガ', pos: 'noun', ipa: '/brɪks/', newWord: true },
      wolf: { en: 'A large wild dog-like animal that lives in forests.', ja: 'オオカミ', pos: 'noun', ipa: '/wʊlf/', newWord: true },
      huffed: { en: 'Blew out air loudly with effort.', ja: 'ふーっと大きく息を吸い込んだ', pos: 'verb', ipa: '/hʌft/', newWord: true },
      puffed: { en: 'Blew a strong burst of air.', ja: 'ぷーっと強く息をふいた', pos: 'verb', ipa: '/pʌft/' },
      sturdy: { en: 'Strong and well-built; hard to knock down.', ja: 'じょうぶな、しっかりした', pos: 'adjective', ipa: '/ˈstɜːr.di/', newWord: true },
      safe: { en: 'Protected from danger.', ja: '安全な', pos: 'adjective', ipa: '/seɪf/' },
      fireplace: { en: 'A brick opening in a house where a warm fire burns.', ja: 'だんろ（暖炉）', pos: 'noun', ipa: '/ˈfaɪr.pleɪs/' },
    },
    pages: [
      {
        image: 'assets/reading/stories/three-little-pigs/p01.png',
        alt: 'Three cheerful little pigs walking down a sunny country lane carrying bundles to build their own homes.',
        paragraphs: [
          'Three little pigs left home to build houses of their own.',
          'The sun was bright, and the road through the meadow was wide.',
        ],
      },
      {
        image: 'assets/reading/stories/three-little-pigs/p02.png',
        alt: 'The first pig builds a yellow straw house quickly while the second pig ties wooden sticks together.',
        paragraphs: [
          'The first pig built a house of straw. He finished fast and went to play.',
          'The second pig built a house of sticks. It took only one afternoon.',
        ],
      },
      {
        image: 'assets/reading/stories/three-little-pigs/p03.png',
        alt: 'The third pig carefully lays heavy red bricks one by one with steady patience.',
        paragraphs: [
          'The third pig worked all day long. She built a sturdy house out of heavy red bricks.',
          '“Take your time,” she said. “A strong house keeps us safe.”',
        ],
      },
      {
        image: 'assets/reading/stories/three-little-pigs/p04.png',
        alt: 'A big gray wolf blows hard and sends the golden straw house swirling into the wind.',
        paragraphs: [
          'The next morning, a hungry wolf knocked on the straw door. “Little pig, let me come in!”',
          '“Not by the hair on my chin!” cried the pig. So the wolf huffed and puffed and blew the straw house down.',
        ],
      },
      {
        image: 'assets/reading/stories/three-little-pigs/p05.png',
        alt: 'The wolf blows the stick cottage apart while the two scared pigs sprint toward the red brick house.',
        paragraphs: [
          'The first pig ran to his brother’s stick house. The wolf followed right behind.',
          'He huffed and puffed again, and the sticks flew away! Both pigs ran to their sister’s brick house.',
        ],
      },
      {
        image: 'assets/reading/stories/three-little-pigs/p06.png',
        alt: 'Outside the solid brick house the tired wolf gives up while all three pigs sip warm tea by the glowing hearth.',
        paragraphs: [
          'The wolf huffed and puffed at the brick walls, but not one brick moved.',
          'At last, the tired wolf gave up and walked away. Inside, the three pigs drank warm tea by the fireplace, safe and happy.',
        ],
      },
    ],
    reflection: {
      prompt: 'Careful work takes longer today, but protects you tomorrow.',
      jaPrompt: 'ていねいな準備には時間がかかりますが、いざというときに守ってくれます。',
      questions: [
        {
          q: 'Why did the wolf fail to blow down the third house?',
          options: [
            'It was made of heavy, sturdy bricks.',
            'It was hidden inside a deep cave.',
            'The wolf forgot where the house was.',
          ],
          answer: 0,
          why: 'The third pig spent the whole day building solid brick walls that the wind could not move.',
        },
        {
          q: 'Where did the first two pigs go when their houses fell?',
          options: [
            'Back to their mother’s farm.',
            'To their sister’s brick house.',
            'Into the deep forest.',
          ],
          answer: 1,
          why: 'Both pigs ran safely inside the strong brick house together.',
        },
      ],
    },
  },

  {
    id: 'kong-rong-pears',
    stage: 'elementary',
    band: 300,
    bandLabel: 'First 300 words',
    jaBandLabel: '基礎300語',
    layoutMode: 'picture-book',
    culture: 'chinese',
    cultureLabel: 'Chinese Classic · 孔融让梨',
    jaCultureLabel: '中国の故事・孔融譲梨',
    title: 'Kong Rong Shares the Pears',
    jaTitle: '孔融（こうゆう）と梨',
    subtitle: 'A four-year-old boy surprises his whole family with one small choice.',
    jaSubtitle: 'いちばん小さな梨を選んだ4歳の少年の、やさしい理由。',
    cover: 'assets/reading/stories/kong-rong-pears/p01.png',
    readingMinutes: 3,
    grammarFocus: 'Comparatives & superlatives (bigger, older, youngest, smallest), polite reasons',
    glossary: {
      pear: { en: 'A sweet, juicy fruit that is wide at the bottom and narrow at the top.', ja: '梨（なし）', pos: 'noun', ipa: '/pɛr/', newWord: true },
      basket: { en: 'A woven container used to carry fruit or food.', ja: 'かご（籠）', pos: 'noun', ipa: '/ˈbæs.kɪt/' },
      courtyard: { en: 'An open garden yard surrounded by the rooms of a house.', ja: '中庭', pos: 'noun', ipa: '/ˈkɔːrt.jɑːrd/', newWord: true },
      choose: { en: 'Pick one thing from several options.', ja: '選ぶ', pos: 'verb', ipa: '/tʃuːz/' },
      smallest: { en: 'More small than every other one in the group.', ja: 'いちばん小さい', pos: 'adjective', ipa: '/ˈsmɔːl.ɪst/' },
      older: { en: 'Born earlier; having lived more years.', ja: '年上の', pos: 'adjective', ipa: '/ˈoʊl.dər/' },
      younger: { en: 'Born later; smaller and newer in the family.', ja: '年下の', pos: 'adjective', ipa: '/ˈjʌŋ.ɡər/' },
      proud: { en: 'Feeling deep happiness and respect for someone’s good action.', ja: '誇らしい', pos: 'adjective', ipa: '/praʊd/', newWord: true },
    },
    pages: [
      {
        image: 'assets/reading/stories/kong-rong-pears/p01.png',
        alt: 'Young Kong Rong and his brothers gather around their father in a sunlit Chinese courtyard with a woven basket of golden pears.',
        paragraphs: [
          'Long ago in China, a boy named Kong Rong lived with five older brothers and one little brother.',
          'One warm afternoon, his father brought home a basket of fresh, sweet pears.',
        ],
      },
      {
        image: 'assets/reading/stories/kong-rong-pears/p02.png',
        alt: 'Four-year-old Kong Rong looks past the largest pears and picks up the smallest pear in the basket.',
        paragraphs: [
          '“Kong Rong, you may choose first,” his father said with a smile.',
          'Kong Rong looked at the big golden pears. Then he picked the very smallest pear in the basket.',
        ],
      },
      {
        image: 'assets/reading/stories/kong-rong-pears/p03.png',
        alt: 'Kong Rong’s father kneels beside him kindly, holding a big pear and asking why he took the tiny one.',
        paragraphs: [
          'His father was surprised. “Why did you take the smallest pear?” he asked.',
          '“Don’t you want a big, juicy one?”',
        ],
      },
      {
        image: 'assets/reading/stories/kong-rong-pears/p04.png',
        alt: 'Kong Rong happily hands big golden pears to his smiling older brothers.',
        paragraphs: [
          '“I am only four years old,” Kong Rong answered calmly.',
          '“My older brothers are bigger than I am, so they should have the big pears.”',
        ],
      },
      {
        image: 'assets/reading/stories/kong-rong-pears/p05.png',
        alt: 'Kong Rong lovingly passes a ripe pear to his tiny toddler younger brother.',
        paragraphs: [
          '“What about your baby brother?” asked his father. “He is even younger than you!”',
          '“Yes,” said Kong Rong. “I am his older brother, so I should take care of him and give him a good pear too.”',
        ],
      },
      {
        image: 'assets/reading/stories/kong-rong-pears/p06.png',
        alt: 'The entire family smiles and shares pears together beneath a sunlit courtyard pear tree.',
        paragraphs: [
          'His father laughed softly and felt deeply proud of his kind young son.',
          'Together under the courtyard tree, all the brothers shared the sweet pears in peace.',
        ],
      },
    ],
    reflection: {
      prompt: 'Generosity makes even a small gift taste sweeter.',
      jaPrompt: '相手を思いやる気持ちは、年齢に関係なくまわりの心を温めます。',
      questions: [
        {
          q: 'Why did Kong Rong give big pears to his older brothers?',
          options: [
            'He did not like eating pears.',
            'He respected that they were older and bigger.',
            'His father told him to pick the smallest one.',
          ],
          answer: 1,
          why: 'Kong Rong chose the small pear willingly to show respect for his older brothers.',
        },
        {
          q: 'Why did Kong Rong also save a good pear for his baby brother?',
          options: [
            'Because he felt responsible as an older brother to care for the youngest child.',
            'Because the baby brother asked loudly for two pears.',
            'Because the smallest pear was sour.',
          ],
          answer: 0,
          why: 'Kong Rong thought carefully about both his older brothers and his younger brother.',
        },
      ],
    },
  },

  /* ========================================================================
     BAND 3 (First 500 Words): Early Storybook: Connected scenes, cause & humor
     ======================================================================== */
  {
    id: 'tiger-persimmon',
    stage: 'elementary',
    band: 500,
    bandLabel: 'First 500 words',
    jaBandLabel: '基礎500語',
    layoutMode: 'early-storybook',
    culture: 'korean',
    cultureLabel: 'Korean Folktale · 호랑이와 곶감',
    jaCultureLabel: '韓国の昔話・トラと干し柿',
    title: 'The Tiger and the Dried Persimmon',
    jaTitle: 'トラと干し柿',
    subtitle: 'A fierce mountain tiger meets the scariest monster he has ever heard of.',
    jaSubtitle: 'こわいトラが一番おそれた「干し柿」の正体とは？',
    cover: 'assets/reading/stories/tiger-persimmon/p01.png',
    readingMinutes: 4,
    grammarFocus: 'Cause and effect (because, so), feelings, humorous misunderstanding',
    glossary: {
      fierce: { en: 'Strong, wild, and frightening.', ja: 'どうもうな、恐ろしい', pos: 'adjective', ipa: '/fɪrs/', newWord: true },
      persimmon: { en: 'A sweet orange fruit often dried in winter in Korea (gotgam).', ja: '柿（かき）', pos: 'noun', ipa: '/pərˈsɪm.ən/', newWord: true },
      cottage: { en: 'A small, cozy countryside home.', ja: '小さな家、わらぶき屋根の家', pos: 'noun', ipa: '/ˈkɑː.t̬ɪdʒ/' },
      shivered: { en: 'Shook slightly because of cold or fear.', ja: 'ぶるぶる震えた', pos: 'verb', ipa: '/ˈʃɪv.ərd/', newWord: true },
      monster: { en: 'A huge, scary imaginary creature.', ja: '化け物、怪物', pos: 'noun', ipa: '/ˈmɑːn.stər/' },
      thief: { en: 'A person who steals things secretly.', ja: 'どろぼう', pos: 'noun', ipa: '/θiːf/', newWord: true },
      leaped: { en: 'Jumped suddenly a long distance.', ja: '飛び乗った、跳ねた', pos: 'verb', ipa: '/liːpt/', newWord: true },
      bolted: { en: 'Ran away very fast in sudden panic.', ja: '一目散に逃げ出した', pos: 'verb', ipa: '/ˈboʊl.tɪd/', newWord: true },
    },
    pages: [
      {
        image: 'assets/reading/stories/tiger-persimmon/p01.png',
        alt: 'A striped Korean mountain tiger creeps quietly into a snowy village at dusk toward a glowing cottage.',
        paragraphs: [
          'One freezing winter night, a huge, fierce tiger crept down from the snowy mountains. He was very hungry and came into a quiet village to look for a cow.',
          'Outside a small cottage with warm glowing windows, the tiger heard a baby crying loudly inside.',
        ],
      },
      {
        image: 'assets/reading/stories/tiger-persimmon/p02.png',
        alt: 'Inside the cottage, a mother tries to calm her crying baby while the tiger listens outside the door.',
        paragraphs: [
          '“Stop crying, little one!” the mother said softly. “Look, a fox is outside!” Still, the baby cried louder.',
          '“Hush now, or a big tiger will hear you!” she warned. Outside the door, the tiger puffed out his chest proudly. Yet the baby did not stop crying for even one second.',
        ],
      },
      {
        image: 'assets/reading/stories/tiger-persimmon/p03.png',
        alt: 'The mother offers a sweet orange dried persimmon and the baby smiles right away; outside, the tiger stares in panic.',
        paragraphs: [
          'Then the mother reached into a jar. “Look,” she said gently. “Here is a dried persimmon!”',
          'At once, the baby stopped crying and smiled happily. Outside in the snow, the tiger froze in shock. “That baby was not afraid of me!” he whispered. “A dried persimmon must be a monster ten times scarier than a tiger!”',
        ],
      },
      {
        image: 'assets/reading/stories/tiger-persimmon/p04.png',
        alt: 'In the dark snowy yard, a sneaky cow thief mistakes the shivering tiger for a cow and jumps onto his back.',
        paragraphs: [
          'Shivering with fear, the tiger hid quietly in the dark barn shadows next door.',
          'At that exact moment, a thief crept into the dark yard to steal a cow. He saw a large warm shape crouching in the corner and leaped right onto its back!',
        ],
      },
      {
        image: 'assets/reading/stories/tiger-persimmon/p05.png',
        alt: 'The terrified tiger races wildly up a moonlit snowy hill while the clinging thief hangs on in panic.',
        paragraphs: [
          '“Help! The dried persimmon has caught me!” thought the tiger, and he bolted out of the village as fast as his legs could carry him.',
          '“Wait, this cow has stripes and huge claws!” gasped the thief, holding on tightly for his life. All night long, the tiger ran to shake off the monster, and the thief held on so he would not fall.',
        ],
      },
      {
        image: 'assets/reading/stories/tiger-persimmon/p06.png',
        alt: 'At golden sunrise, the exhausted tiger sprints safely back to the highest snowy pine ridge.',
        paragraphs: [
          'When morning light finally touched the pine trees, the thief rolled safely into a bush and ran home empty-handed.',
          'The tiger raced all the way back to the highest mountain peak. Never again did he come near the village, because he was sure the mighty Dried Persimmon lived there.',
        ],
      },
    ],
    reflection: {
      prompt: 'Imagination can turn even a sweet piece of fruit into a terrifying monster when we jump to conclusions.',
      jaPrompt: '思い込みだけで決めつけると、甘い干し柿でさえ恐ろしい怪物に見えてしまいます。',
      questions: [
        {
          q: 'Why did the baby actually stop crying?',
          options: [
            'The baby was scared of the tiger outside.',
            'The baby loved eating sweet dried persimmons.',
            'The baby fell asleep when the thief arrived.',
          ],
          answer: 1,
          why: 'The mother offered a sweet snack (a dried persimmon), not a threat! The tiger misread the whole situation.',
        },
        {
          q: 'Why did the thief jump onto the tiger’s back?',
          options: [
            'He wanted to ride a wild tiger up the mountain.',
            'It was dark, so he mistook the hiding tiger for a cow.',
            'He was trying to rescue the baby.',
          ],
          answer: 1,
          why: 'In the dark barn shadows, the cow thief could not see the tiger’s stripes until the tiger started running.',
        },
      ],
    },
  },

  {
    id: 'goldilocks',
    stage: 'elementary',
    band: 500,
    bandLabel: 'First 500 words',
    jaBandLabel: '基礎500語',
    layoutMode: 'early-storybook',
    culture: 'english',
    cultureLabel: 'English Classic',
    jaCultureLabel: '英語圏の定番童話',
    title: 'Goldilocks and the Three Bears',
    jaTitle: '三びきのくま',
    subtitle: 'Too hot, too cold, and just right inside a quiet forest cottage.',
    jaSubtitle: '熱すぎず、冷たすぎず、「ちょうどいい」を探す森の物語。',
    cover: 'assets/reading/stories/goldilocks/p01.png',
    readingMinutes: 4,
    grammarFocus: 'Too + adjective vs. just right, sequence words (first, next, upstairs)',
    glossary: {
      porridge: { en: 'A warm breakfast food made by cooking oats in milk or water.', ja: 'おかゆ、オートミール', pos: 'noun', ipa: '/ˈpɔːr.ɪdʒ/', newWord: true },
      'cool down': { en: 'Become less hot so it is comfortable to eat.', ja: '冷める', pos: 'phrasal verb' },
      curious: { en: 'Eager to look closely and learn about something.', ja: '好奇心が強い', pos: 'adjective', ipa: '/ˈkjʊr.i.əs/', newWord: true },
      'just right': { en: 'Neither too much nor too little; exactly comfortable.', ja: 'ちょうどいい', pos: 'phrase' },
      creaked: { en: 'Made a long, sharp sound when wooden pieces bend.', ja: 'ギシッと鳴った', pos: 'verb', ipa: '/kriːkt/', newWord: true },
      quilt: { en: 'A warm blanket stitched together from colorful fabric squares.', ja: 'キルト、掛け布団', pos: 'noun', ipa: '/kwɪlt/', newWord: true },
      upstairs: { en: 'On the upper floor of a house.', ja: '二階へ、二階に', pos: 'adverb', ipa: '/ˌʌpˈstɛrz/' },
      startled: { en: 'Suddenly surprised or frightened.', ja: 'ハッと驚いた', pos: 'adjective', ipa: '/ˈstɑːr.t̬əld/', newWord: true },
    },
    pages: [
      {
        image: 'assets/reading/stories/goldilocks/p01.png',
        alt: 'Papa Bear, Mama Bear, and Baby Bear leave their cozy forest cottage for a morning walk while porridge cools.',
        paragraphs: [
          'Deep in a sunny green forest lived three bears: a big Papa Bear, a medium Mama Bear, and a little Baby Bear.',
          'One morning, Mama Bear made a pot of warm porridge. Because it was too hot to eat, the three bears went for a walk in the woods to let it cool down.',
        ],
      },
      {
        image: 'assets/reading/stories/goldilocks/p02.png',
        alt: 'Golden-haired Goldilocks peeks curiously through the cottage doorway and sees three bowls on the wooden table.',
        paragraphs: [
          'Soon, a curious girl named Goldilocks wandered past the cottage. She knocked politely, but nobody answered.',
          'The door was unlocked, so she peeked inside. On the kitchen table sat three bowls of sweet-smelling porridge.',
        ],
      },
      {
        image: 'assets/reading/stories/goldilocks/p03.png',
        alt: 'Goldilocks tastes from the big, medium, and small bowls of porridge at the wooden kitchen table.',
        paragraphs: [
          'Goldilocks tasted the big bowl first. “Ouch! This is too hot!” she said. Next, she tried the medium bowl. “Brrr, this one is too cold.”',
          'Then she tasted the little bowl. “Mmm, this is just right!” she smiled, and she ate every last spoonful.',
        ],
      },
      {
        image: 'assets/reading/stories/goldilocks/p04.png',
        alt: 'Goldilocks tumbles lightly onto the rug as Baby Bear’s tiny wooden chair breaks underneath her.',
        paragraphs: [
          'Feeling full, Goldilocks walked into the living room to sit down. The big chair was too hard, and the medium chair was too soft.',
          'The tiny chair felt just right, until it creaked, cracked, and broke into pieces! Goldilocks tumbled softly onto the rug.',
        ],
      },
      {
        image: 'assets/reading/stories/goldilocks/p05.png',
        alt: 'Goldilocks sleeps peacefully tucked under a warm patchwork quilt in Baby Bear’s little wooden bed.',
        paragraphs: [
          'Now Goldilocks felt sleepy, so she climbed upstairs to the bedroom. The first bed was too firm, and the second bed was too bouncy.',
          'Baby Bear’s little bed felt just right. She pulled up the cozy quilt and fell fast asleep.',
        ],
      },
      {
        image: 'assets/reading/stories/goldilocks/p06.png',
        alt: 'The three bears look surprised beside Baby Bear’s bed as startled Goldilocks runs back down the sunlit forest path.',
        paragraphs: [
          'When the three bears returned home, they saw the empty bowl and the broken chair. Upstairs, Baby Bear cried, “Someone is sleeping in my bed, and she is still here!”',
          'Startled by their voices, Goldilocks opened her eyes, jumped out of bed, and hurried all the way home through the sunlit woods, promising never to walk into a stranger’s home again.',
        ],
      },
    ],
    reflection: {
      prompt: 'Notice how the story repeats a pattern of three (bowls, chairs, beds) to build memory and rhythm.',
      jaPrompt: '「熱すぎ・冷たすぎ・ちょうどいい」の3回のくり返しで、自然な英語のリズムが身につきます。',
      questions: [
        {
          q: 'Why did the three bears leave their cottage before breakfast?',
          options: [
            'They forgot to buy spoons at the market.',
            'The porridge was too hot, so they went for a walk while it cooled down.',
            'They heard Goldilocks knocking on the door.',
          ],
          answer: 1,
          why: 'They walked in the woods specifically to give their hot porridge time to cool.',
        },
        {
          q: 'What happened when Goldilocks sat in Baby Bear’s little chair?',
          options: [
            'She fell asleep in it.',
            'It was too hard to sit on.',
            'It creaked and broke beneath her.',
          ],
          answer: 2,
          why: 'The tiny chair felt comfortable at first, but it was not built for her weight and broke.',
        },
      ],
    },
  },
]
