/**
 * Elementary Stage: Bands 4, 5, 6, and 7 (Cumulative NGSL-GR 1,000 / 2,000 / 3,000 / 5,000 headwords).
 * As vocabulary grows, the reading experience evolves organically from illustrated spreads
 * to rich multi-chapter storybooks with occasional painterly plates.
 */

export const ELEMENTARY_STORIES_B = [
  /* ========================================================================
     BAND 4 (First 1,000 Words): Bridge Illustrated Spreads (Lexend typography)
     ======================================================================== */
  {
    id: 'sima-guang',
    stage: 'elementary',
    band: 1000,
    bandLabel: 'First 1,000 words',
    jaBandLabel: '基礎1,000語',
    layoutMode: 'bridge-spread',
    culture: 'chinese',
    cultureLabel: 'Chinese Classic · 司马光砸缸',
    jaCultureLabel: '中国の故事・司馬光（しばこう）の瓶割り',
    title: 'Sima Guang Breaks the Vat',
    jaTitle: '司馬光の瓶（かめ）割り',
    subtitle: 'When everyone else panics, one calm boy looks at the problem upside down.',
    jaSubtitle: 'みんながパニックになる中、ひとりの少年が冷静にひらめいた解決策。',
    cover: 'assets/reading/stories/sima-guang/p01.png',
    readingMinutes: 4,
    grammarFocus: 'Past continuous vs. past simple, problem solving, turning a goal around',
    glossary: {
      vat: { en: 'A very large, deep ceramic jar used to store rainwater or garden water.', ja: '大きな水瓶（みずがめ）', pos: 'noun', ipa: '/væt/', newWord: true },
      'hide-and-seek': { en: 'A children’s game where one player searches while others hide.', ja: 'かくれんぼ', pos: 'noun', newWord: true },
      slippery: { en: 'Wet or smooth and very easy to slide off.', ja: 'すべりやすい', pos: 'adjective', ipa: '/ˈslɪp.ər.i/', newWord: true },
      panicked: { en: 'Felt sudden overwhelming fear and stopped thinking clearly.', ja: 'パニックになった、うろたえた', pos: 'verb', ipa: '/ˈpæn.ɪkt/', newWord: true },
      rim: { en: 'The top circular edge of a bowl, cup, or jar.', ja: 'ふち（縁）', pos: 'noun', ipa: '/rɪm/', newWord: true },
      steady: { en: 'Calm, balanced, and controlled.', ja: '落ち着いた、ぶれない', pos: 'adjective', ipa: '/ˈstɛd.i/' },
      smashed: { en: 'Hit something hard so it broke open.', ja: '打ち砕いた、割った', pos: 'verb', ipa: '/smæʃt/', newWord: true },
      gushed: { en: 'Poured out suddenly in a strong fast stream.', ja: 'どっと噴き出した', pos: 'verb', ipa: '/ɡʌʃt/', newWord: true },
      praised: { en: 'Spoke warmly about someone’s wise or brave action.', ja: '称賛した、ほめたたえた', pos: 'verb', ipa: '/preɪzd/' },
    },
    pages: [
      {
        image: 'assets/reading/stories/sima-guang/p01.png',
        alt: 'Children playing hide-and-seek in a Song Dynasty garden courtyard beside a huge tall ceramic water vat as one child slips in.',
        paragraphs: [
          'Nearly a thousand years ago in China, a seven-year-old boy named Sima Guang was playing hide-and-seek with his friends in a peaceful courtyard garden. Beside a shaded stone wall stood an enormous ceramic water vat, taller than any of the children and filled almost to the top with rainwater.',
          'Trying to find the cleverest hiding spot, one boy climbed onto the mossy rockery next to the vat and leaned across its rim. His foot hit a slippery patch of moss. With a startled cry, he tumbled headfirst into the deep water.',
        ],
      },
      {
        image: 'assets/reading/stories/sima-guang/p02.png',
        alt: 'While other children scatter crying for adults, calm young Sima Guang lifts a heavy smooth garden stone with both hands.',
        paragraphs: [
          'The boy thrashed and gasped, unable to reach the high curved edge. Instantly, the other children panicked. Some froze and wept; others sprinted down the lane shouting for grown-ups. Yet the nearest adults were several courtyards away, and every second counted.',
          'Only Sima Guang stood completely still for one clear heartbeat. He looked at the tall heavy jar, then looked down at the garden path. He knew he was far too small to pull his friend up out of the water. So instead of lifting the boy away from the water, he thought, how do I let the water leave the boy?',
        ],
      },
      {
        image: 'assets/reading/stories/sima-guang/p03.png',
        alt: 'Clear water gushes out of a wide crack at the base of the vat as the drenched boy climbs out safely into Sima Guang’s arms.',
        paragraphs: [
          'With steady determination, Sima Guang wrapped both arms around a heavy garden stone, staggered forward, and hurled it squarely against the lower wall of the ceramic vat. Again and again he struck until, with a sharp crack, a wide hole smashed open near the base.',
          'Water gushed out across the courtyard stones in a roaring flood. Within moments, the water inside dropped to the bottom, and his soaked, coughing friend climbed safely onto dry ground. When the adults rushed in, nobody scolded Sima Guang for breaking the expensive jar. Instead, the whole town praised the calm boy who thought clearly when it mattered most. Years later, Sima Guang grew up to become one of China’s greatest historians and statesmen.',
        ],
      },
    ],
    reflection: {
      prompt: 'When a direct solution is impossible, reversing the problem often reveals a path.',
      jaPrompt: '「子どもを水から引き上げる」のではなく「水を子どもから逃がす」という発想の転換が光ります。',
      questions: [
        {
          q: 'Why did Sima Guang choose to break the jar instead of pulling his friend out?',
          options: [
            'He wanted to show everyone how strong he was.',
            'He was too small to lift his friend over the tall rim, and waiting for adults would take too long.',
            'He thought the jar was already cracked.',
          ],
          answer: 1,
          why: 'Sima Guang quickly judged the height of the vat and the urgency, realizing draining the water was faster and possible.',
        },
        {
          q: 'How did the adults react to the broken water vat?',
          options: [
            'They praised Sima Guang’s quick thinking because a human life mattered far more than a jar.',
            'They asked the children never to play in the courtyard again.',
            'They told him he should have waited quietly for help.',
          ],
          answer: 0,
          why: 'Nobody blamed him for the jar; his calm presence of mind saved his friend’s life.',
        },
      ],
    },
  },

  {
    id: 'tortoise-hare',
    stage: 'elementary',
    band: 1000,
    bandLabel: 'First 1,000 words',
    jaBandLabel: '基礎1,000語',
    layoutMode: 'bridge-spread',
    culture: 'english',
    cultureLabel: 'Aesop · English Tradition',
    jaCultureLabel: 'イソップ寓話・うさぎとかめ',
    title: 'The Tortoise and the Hare',
    jaTitle: 'うさぎとかめ',
    subtitle: 'Natural talent loves applause, while steady focus quietly finishes the race.',
    jaSubtitle: '速さを自慢するうさぎと、一歩ずつ進み続けるかめ。',
    cover: 'assets/reading/stories/tortoise-hare/p01.png',
    readingMinutes: 4,
    grammarFocus: 'Character traits, contrast words (however, meanwhile, although), adverbs of manner',
    glossary: {
      hare: { en: 'A large, very fast wild rabbit with long ears and strong back legs.', ja: '野うさぎ', pos: 'noun', ipa: '/hɛr/', newWord: true },
      tortoise: { en: 'A slow-moving land turtle with a heavy protective shell.', ja: 'リクガメ', pos: 'noun', ipa: '/ˈtɔːr.t̬əs/', newWord: true },
      boasted: { en: 'Talked proudly about oneself in a way that annoys others.', ja: '自慢した、ほらを吹いた', pos: 'verb', ipa: '/ˈboʊs.tɪd/', newWord: true },
      challenged: { en: 'Invited someone to a test or contest.', ja: '勝負を挑んだ', pos: 'verb', ipa: '/ˈtʃæl.ɪndʒd/', newWord: true },
      dashed: { en: 'Ran off suddenly at full speed.', ja: '猛スピードで駆け出した', pos: 'verb', ipa: '/dæʃt/' },
      willow: { en: 'A graceful tree with long drooping green branches near water.', ja: 'やなぎ（柳）', pos: 'noun', ipa: '/ˈwɪl.oʊ/', newWord: true },
      steadily: { en: 'At a calm, regular pace without stopping.', ja: '着実に、たゆまず', pos: 'adverb', ipa: '/ˈstɛd.əl.i/', newWord: true },
      ribbon: { en: 'A long strip of cloth stretched across a race finish line.', ja: 'ゴールテープ、リボン', pos: 'noun', ipa: '/ˈrɪb.ən/' },
    },
    pages: [
      {
        image: 'assets/reading/stories/tortoise-hare/p01.png',
        alt: 'A proud hare stretches dramatically at a sunny clover-meadow starting line while a calm tortoise waits peacefully beside a fox referee.',
        paragraphs: [
          'Every morning in the green meadow, a swift young hare boasted about his speed. “Nobody in the valley can catch me!” he laughed, teasing a quiet old tortoise who was carrying berries slowly along the dirt road.',
          'The tortoise did not lose his temper. Instead, he looked up with calm, bright eyes and said, “Speed is wonderful, friend, yet speed alone does not win every race. If you like, let us race to the old oak tree beyond the bridge.”',
          'The hare burst out laughing, and half the woodland animals gathered to watch. A wise red fox drew a chalk line across the clover and called, “Ready, set, go!”',
        ],
      },
      {
        image: 'assets/reading/stories/tortoise-hare/p02.png',
        alt: 'The confident hare naps deeply under a shady willow tree while the tortoise walks steadily right past him along the dusty trail.',
        paragraphs: [
          'In three giant bounds, the hare dashed out of sight, kicking up a small cloud of dust. Halfway along the river bend, he glanced back over his shoulder. The tortoise was barely a tiny brown speck near the starting hill.',
          '“Why rush on such a warm afternoon?” yawned the hare. “I have plenty of time for a quick nap in the shade.” He curled up in the soft clover under a weeping willow tree and drifted into a deep, dreamless sleep.',
          'Meanwhile, the tortoise never paused to look back or complain about the heat. Step after patient step, left foot and then right, he moved steadily past the willow tree, past the sleeping hare, and across the wooden footbridge.',
        ],
      },
      {
        image: 'assets/reading/stories/tortoise-hare/p03.png',
        alt: 'Cheering woodland animals celebrate as the smiling tortoise crosses the finish ribbon just ahead of the sprinting, astonished hare.',
        paragraphs: [
          'A sudden roar of cheering snapped the hare awake. The afternoon sun hung low over the ridge. Far ahead near the old oak tree, squirrels, birds, and hedgehogs were clapping wildly as the tortoise approached the red finish ribbon.',
          'The hare leaped up and sprinted faster than he had ever run in his life. Although he flew across the grass like the wind, he arrived two seconds too late. With quiet dignity, the tortoise stepped across the line first. The hare stood catching his breath, finally learning what the quiet meadow had known all along: slow and steady wins the race.',
        ],
      },
    ],
    reflection: {
      prompt: 'Notice how the tortoise never competes with the hare’s pace; he keeps his attention strictly on his own steps.',
      jaPrompt: 'かめはうさぎの速さに焦らず、自分の歩幅だけに集中し続けました。',
      questions: [
        {
          q: 'What mistake caused the faster hare to lose the race?',
          options: [
            'He took the wrong turn at the wooden bridge.',
            'He became overconfident and fell deeply asleep halfway through.',
            'He stopped to gather berries with the fox.',
          ],
          answer: 1,
          why: 'Certain he could not lose, the hare stopped to nap under the willow tree and overslept.',
        },
        {
          q: 'How did the tortoise respond when the hare teased him at the start?',
          options: [
            'He stayed calm and calmly suggested a fair race.',
            'He shouted angrily and walked away.',
            'He asked the fox to slow the hare down.',
          ],
          answer: 0,
          why: 'Rather than losing his temper, the tortoise quietly proposed the race to test what really wins.',
        },
      ],
    },
  },

  /* ========================================================================
     BAND 5 (First 2,000 Words): Illustrated Picture-Chapter Books (Literata)
     ======================================================================== */
  {
    id: 'momotaro',
    stage: 'elementary',
    band: 2000,
    bandLabel: 'First 2,000 words',
    jaBandLabel: '基礎2,000語',
    layoutMode: 'bridge-spread',
    culture: 'japanese',
    cultureLabel: 'Japanese Classic · 桃太郎',
    jaCultureLabel: '日本の昔話・桃太郎',
    title: 'Momotaro, the Peach Boy',
    jaTitle: '桃太郎',
    subtitle: 'A boy born from a river peach builds an unlikely team to protect his village.',
    jaSubtitle: '川から流れてきた大きな桃から生まれた少年と、きびだんごで結ばれた仲間たち。',
    cover: 'assets/reading/stories/momotaro/p01.png',
    readingMinutes: 6,
    grammarFocus: 'Complex narrative arcs, motives, teamwork & negotiation',
    glossary: {
      orchard: { en: 'A grove of fruit trees.', ja: '果樹園', pos: 'noun', ipa: '/ˈɔːr.tʃərd/' },
      upstream: { en: 'Toward the higher part of a river where the water comes from.', ja: '川上から', pos: 'adverb', ipa: '/ˌʌpˈstriːm/', newWord: true },
      dumplings: { en: 'Small round balls of dough or millet grain (Japanese kibi-dango).', ja: 'きびだんご、団子', pos: 'noun', ipa: '/ˈdʌm.plɪŋz/', newWord: true },
      ogres: { en: 'Fierce horned mythical giants (Japanese oni).', ja: '鬼（おに）', pos: 'noun', ipa: '/ˈoʊ.ɡərz/', newWord: true },
      companion: { en: 'A trusted partner who travels alongside you.', ja: '仲間、道連れ', pos: 'noun', ipa: '/kəmˈpæn.jən/', newWord: true },
      pheasant: { en: 'A colorful long-tailed bird known for sharp eyesight and strong wings.', ja: 'キジ（雉）', pos: 'noun', ipa: '/ˈfɛz.ənt/', newWord: true },
      fortress: { en: 'A heavily guarded stone stronghold with high walls and iron gates.', ja: '要塞、城砦', pos: 'noun', ipa: '/ˈfɔːr.trəs/', newWord: true },
      surrendered: { en: 'Admitted defeat and agreed to stop fighting.', ja: '降参した', pos: 'verb', ipa: '/səˈrɛn.dərd/', newWord: true },
    },
    pages: [
      {
        image: 'assets/reading/stories/momotaro/p01.png',
        alt: 'A huge rosy glowing peach floats down a clear mountain river toward a surprised elderly Japanese grandmother washing clothes.',
        paragraphs: [
          'Long ago in a quiet Japanese valley lived an elderly woodcutter and his wife. They had worked hard all their lives and had only one quiet sorrow: they had no children to share their home.',
          'One bright spring morning, while the old woman was washing linen by the mountain stream, an astonishing sight drifted downstream: a giant rosy peach, larger than a wooden washbucket, bobbing steadily toward the bank. She carried it carefully home to wait for her husband.',
          'When they placed the peach on the table and lifted a knife to slice it, the fruit split gently open on its own. Nestled inside was a bright-eyed, laughing baby boy. Overjoyed, the couple named him Momotaro, the Peach Boy, and raised him with warmth and devotion.',
        ],
      },
      {
        image: 'assets/reading/stories/momotaro/p02.png',
        alt: 'Young heroic Momotaro in a headband shares millet dumplings on a misty mountain path with a spotted dog, a clever monkey, and a colorful pheasant.',
        paragraphs: [
          'Momotaro grew swiftly into a courageous, generous young man. Around that time, word spread through neighboring villages that fierce ogres from a distant rocky island called Onigashima had been raiding coastal farms and stealing people’s harvests and heirlooms.',
          '“I cannot stand by while our neighbors live in fear,” Momotaro told his parents. Though their hearts ached with worry, they respected his resolve. His mother packed a pouch of her finest millet dumplings, known across the valley for giving travelers remarkable strength.',
          'Along the mountain trail toward the sea, Momotaro met three unexpected travelers: a spotted dog, a quick-witted monkey, and a proud green pheasant. Each asked where he was headed, and each agreed to join his journey after Momotaro gladly shared his millet dumplings with them. What could have been a lonely quest became a fellowship of four distinct strengths.',
        ],
      },
      {
        image: 'assets/reading/stories/momotaro/p03.png',
        alt: 'Momotaro and his loyal dog, monkey, and pheasant sail bravely in a wooden boat across misty sea waves toward rocky Onigashima island.',
        paragraphs: [
          'They found a sturdy wooden boat on the shore and rowed across the misty strait until the iron gates of Onigashima rose out of the sea fog. Working in perfect harmony, the pheasant flew high over the fortress walls to scout the courtyard, the monkey scaled the stone parapet to unlatch the iron bolt from within, and the dog charged beside Momotaro through the open gate.',
          'Caught completely off guard by a team that fought with trust rather than fear, the ogre chieftain soon knelt and surrendered, promising never to trouble the mainland villages again. Momotaro and his companions loaded their boat with the stolen treasures so every family could reclaim what was theirs, and sailed back to the cheering shores where the elderly couple waited with tears of joy.',
        ],
      },
    ],
    reflection: {
      prompt: 'Notice how Momotaro succeeds not by brute force alone, but by sharing generously and combining each companion’s unique gift.',
      jaPrompt: '桃太郎の強さは一人だけの力ではなく、きびだんごを分け合ってそれぞれの長所を活かすチームワークにあります。',
      questions: [
        {
          q: 'How did Momotaro’s three animal companions help enter the ogre fortress?',
          options: [
            'The pheasant scouted from the air, the monkey unlatched the gate, and the dog charged beside Momotaro.',
            'They dug a tunnel under the sea.',
            'They dressed up as ogres to trick the guards.',
          ],
          answer: 0,
          why: 'Each animal used its natural strength so the team could open the locked fortress together.',
        },
        {
          q: 'What did Momotaro do with the treasures on Onigashima?',
          options: [
            'He hid them on a secret mountain.',
            'He brought them home to restore what had been stolen from the villages.',
            'He left them inside the fortress.',
          ],
          answer: 1,
          why: 'The ogres had raided local villages, and Momotaro set out to protect his neighbors and return their goods.',
        },
      ],
    },
  },

  {
    id: 'heungbu-nolbu',
    stage: 'elementary',
    band: 2000,
    bandLabel: 'First 2,000 words',
    jaBandLabel: '基礎2,000語',
    layoutMode: 'bridge-spread',
    culture: 'korean',
    cultureLabel: 'Korean Classic · 흥부와 놀부',
    jaCultureLabel: '韓国の昔話・フンブとノルブ',
    title: 'Heungbu and Nolbu',
    jaTitle: 'フンブとノルブ',
    subtitle: 'Two brothers plant the exact same gourd seed, yet harvest completely different worlds.',
    jaSubtitle: '同じひょうたんの種から生まれた、やさしさと欲深さの対照的な結末。',
    cover: 'assets/reading/stories/heungbu-nolbu/p01.png',
    readingMinutes: 6,
    grammarFocus: 'Parallel character contrast, cause & consequence, moral irony',
    glossary: {
      inheritance: { en: 'Money, land, or property passed down from parents after they die.', ja: '遺産', pos: 'noun', ipa: '/ɪnˈhɛr.ɪ.təns/', newWord: true },
      swallow: { en: 'A small swift bird with pointed wings that builds mud nests under roofs.', ja: 'ツバメ（燕）', pos: 'noun', ipa: '/ˈswɑː.loʊ/', newWord: true },
      eaves: { en: 'The overhanging lower edge of a roof that shelters a wall.', ja: '軒下（のきした）', pos: 'noun', ipa: '/iːvz/', newWord: true },
      splint: { en: 'A small strip of wood or bamboo tied gently to hold a broken bone straight.', ja: '添え木', pos: 'noun', ipa: '/splɪnt/', newWord: true },
      gourd: { en: 'A large round hard-shelled squash or pumpkin-like fruit.', ja: 'ひょうたん、ふくべ', pos: 'noun', ipa: '/ɡɔːrd/', newWord: true },
      envious: { en: 'Feeling bitter jealousy over someone else’s good fortune.', ja: 'ねたんで、うらやましがって', pos: 'adjective', ipa: '/ˈɛn.vi.əs/', newWord: true },
      deliberately: { en: 'Done on purpose rather than by accident.', ja: 'わざと、故意に', pos: 'adverb', ipa: '/dɪˈlɪb.ər.ət.li/', newWord: true },
      repented: { en: 'Felt deep regret for past wrongs and promised to change.', ja: '悔い改めた、反省した', pos: 'verb', ipa: '/rɪˈpɛn.tɪd/', newWord: true },
    },
    pages: [
      {
        image: 'assets/reading/stories/heungbu-nolbu/p01.png',
        alt: 'Kind poor Heungbu gently wraps a tiny bamboo splint around an injured swallow’s leg beneath the thatched eaves of his Korean cottage.',
        paragraphs: [
          'Long ago in Korea lived two brothers whose hearts could not have been more different. The older brother, Nolbu, was wealthy, sharp-tempered, and endlessly greedy. The younger brother, Heungbu, was gentle, honest, and quick to share whatever little he had.',
          'After their father passed away, Nolbu seized the entire family inheritance and turned Heungbu and his family out with nothing. Heungbu built a humble thatched hut on the edge of the village and worked tirelessly to feed his children without ever speaking bitterly of his brother.',
          'One spring afternoon, a baby swallow tumbled from its mud nest under Heungbu’s eaves and snapped its delicate leg. Filled with compassion, Heungbu gently bound the tiny leg with a thread and a sliver of bamboo, cared for the bird until it could fly, and sent it south for winter.',
        ],
      },
      {
        image: 'assets/reading/stories/heungbu-nolbu/p02.png',
        alt: 'Outside Heungbu’s humble thatched cottage, giant cream gourds split open to reveal gleaming sacks of rice, rolled silk, and warm gold.',
        paragraphs: [
          'When warm spring winds returned the next year, that very same swallow swooped down onto Heungbu’s porch and dropped a single shining gourd seed at his feet. Heungbu planted it beside the fence. Within weeks, vigorous green vines climbed across the thatched roof and grew enormous pale gourds the size of storage jars.',
          'In autumn, Heungbu and his wife sawed open the first giant gourd expecting only a pot of simple soup. Instead, out poured gleaming mounds of polished rice, fine silk bolts, and gold coins, followed by skilled carpenters who built them a warm, sturdy tile-roofed home. True to his nature, Heungbu immediately shared rice with struggling neighbors throughout the village.',
        ],
      },
      {
        image: 'assets/reading/stories/heungbu-nolbu/p03.png',
        alt: 'Greedy Nolbu leaps backward in comical alarm as mischievous colorful folk goblins spring out of his split gourd in his courtyard.',
        paragraphs: [
          'Hearing of his younger brother’s sudden fortune, envious Nolbu marched over and demanded the secret. When Heungbu innocently explained about the injured swallow, Nolbu hurried home, climbed up to a nest under his own eaves, and deliberately injured a healthy young swallow just so he could bandage it and claim a magic seed.',
          'The next spring, the swallow dropped a seed in Nolbu’s yard, and giant gourds soon covered his tiled roof too. Rubbing his hands eagerly, Nolbu sawed them open one by one. Yet instead of gold, out burst comical bands of mischievous goblins, loud drummers, and rushing floodwaters that carried away his entire estate. Left penniless and humbled, Nolbu knocked tearfully on Heungbu’s door. Without hesitation, Heungbu welcomed his brother inside; moved by such quiet grace, Nolbu finally repented and became a kinder man.',
        ],
      },
    ],
    reflection: {
      prompt: 'The exact same outer action (bandaging a bird) produced opposite harvests because the inner intention was opposite.',
      jaPrompt: '「ツバメの手当てをする」という行動は同じでも、思いやりと欲深さという動機の違いが結末を分けました。',
      questions: [
        {
          q: 'Why did Nolbu’s gourds bring ruin instead of treasure?',
          options: [
            'He planted his seed in the wrong season.',
            'He cruelly harmed a healthy bird on purpose out of greed rather than genuine kindness.',
            'He forgot to water the vines.',
          ],
          answer: 1,
          why: 'Nolbu tried to copy the reward without the compassion, injuring a bird purely to profit from it.',
        },
        {
          q: 'How did Heungbu treat Nolbu at the end of the story?',
          options: [
            'He turned Nolbu away just as Nolbu had done to him.',
            'He welcomed Nolbu kindly and shared his home, helping Nolbu change his heart.',
            'He sent Nolbu to live in another province.',
          ],
          answer: 1,
          why: 'Heungbu’s forgiveness completed the moral arc and finally softened Nolbu’s heart.',
        },
      ],
    },
  },

  /* ========================================================================
     BAND 6 (First 3,000 Words): Illustrated Storybook (Literata serif dominates)
     ======================================================================== */
  {
    id: 'dhon-cholecha',
    stage: 'elementary',
    band: 3000,
    bandLabel: 'First 3,000 words',
    jaBandLabel: '基礎3,000語',
    layoutMode: 'chapter-book',
    culture: 'nepalese',
    cultureLabel: 'Nepalese Newar Classic · धों च्वलेचा',
    jaCultureLabel: 'ネパール・ネワール族の民話',
    title: 'Dhon Cholechā and the Old Nanny Goat',
    jaTitle: '老いたヤギ「ドン・チョレチャ」',
    subtitle: 'A beloved Kathmandu Valley tale of a gentle orphan girl, a devoted old goat, and quiet courage.',
    jaSubtitle: 'カトマンズ盆地で親しまれてきた、心やさしい少女プンタク・マインチャと老ヤギの物語。',
    cover: 'assets/reading/stories/dhon-cholecha/p01.png',
    readingMinutes: 8,
    grammarFocus: 'Extended literary narration, emotional nuance, foreshadowing & narrative symmetry',
    glossary: {
      courtyard: { en: 'An enclosed brick square at the heart of a traditional Newar home.', ja: '中庭（ネワール建築のチョーク）', pos: 'noun', ipa: '/ˈkɔːrt.jɑːrd/' },
      grazing: { en: 'Feeding quietly on wild grass and leaves in a pasture.', ja: '草をはむこと', pos: 'verb', ipa: '/ˈɡreɪ.zɪŋ/', newWord: true },
      stepmother: { en: 'A woman who marries someone’s father after the birth mother is gone.', ja: '継母（ままはは）', pos: 'noun', ipa: '/ˈstɛpˌmʌð.ər/' },
      suspicious: { en: 'Quietly distrustful and looking for a hidden secret.', ja: '疑い深い', pos: 'adjective', ipa: '/səˈspɪʃ.əs/', newWord: true },
      buried: { en: 'Placed gently beneath the earth and covered with soil.', ja: '埋めた', pos: 'verb', ipa: '/ˈbɛr.id/', newWord: true },
      sprouted: { en: 'Began to grow upward from the earth with fresh shoots.', ja: '芽吹いた', pos: 'verb', ipa: '/ˈspraʊ.tɪd/', newWord: true },
      yomari: { en: 'Traditional steamed Newar sweet rice-flour dumplings filled with molasses and sesame.', ja: 'ヨマリ（ネワール伝統の甘い蒸し団子）', pos: 'noun', newWord: true },
      lair: { en: 'A hidden mountain cave or den where mythical creatures dwell.', ja: 'すみか、洞窟', pos: 'noun', ipa: '/lɛr/', newWord: true },
      resilience: { en: 'Quiet strength to endure hardship without losing kindness.', ja: 'しなやかな強さ、立ち直る力', pos: 'noun', ipa: '/rɪˈzɪl.jəns/', newWord: true },
    },
    pages: [
      {
        chapter: 'Chapter I · The Secret of the Pasture',
        image: 'assets/reading/stories/dhon-cholecha/p01.png',
        alt: 'Kind Newar girl Punthakhu Maincha sits affectionately beside her gentle elderly white-and-brown nanny goat Dhon Cholecha in a lush Kathmandu Valley pasture beneath distant snow-capped Himalayan peaks.',
        paragraphs: [
          'In an old brick courtyard of the Kathmandu Valley lived a gentle young girl named Punthakhu Maincha. Her mother had died when she was small, and after her father remarried, life inside the house grew cold and unfair. While her stepmother lavished warm rice, lentils, and festive sweets upon her own daughter, Maincha was left with heavy chores from sunrise to dusk and little more than dry scraps to eat.',
          'Her one true comfort was Dhon Cholechā, the family’s elderly nanny goat. Every morning Maincha led the slow, affectionate old goat up the terraced green hillside outside town to graze beneath the pine trees. Seeing how tired and thin the girl looked, Dhon Cholechā revealed a quiet miracle: whenever they reached a sheltered clearing beyond prying eyes, the devoted old goat magically conjured a warm, nourishing feast for Maincha to eat.',
          'Week after week, despite endless chores and meager scraps at home, Maincha remained healthy, rosy-cheeked, and calm. Growing deeply suspicious, her stepmother ordered the stepsister to follow Maincha into the hills. Hiding behind a mossy stone wall, the stepsister spied their secret meal and hurried straight home to report it. Consumed by jealousy, the stepmother announced that Dhon Cholechā would be slaughtered for a family feast the very next morning.',
        ],
      },
      {
        chapter: 'Chapter II · The Tree from the Garden',
        image: 'assets/reading/stories/dhon-cholecha/p02.png',
        alt: 'Punthakhu Maincha sits peacefully high in the branches of a radiant flowering tree heavy with sweet fruit and yomari dumplings overlooking the terracotta roofs of the Kathmandu Valley.',
        paragraphs: [
          'Heartbroken, Maincha crept into the courtyard shed at twilight and wept with her arms around the old goat’s neck. Yet Dhon Cholechā spoke to her with steady calm. “Do not grieve too deeply, child,” the goat whispered. “Tomorrow, pretend to be too unwell to touch a bite of the feast. When evening falls, gather my bones quietly and bury them in the quiet corner of the garden. From that earth, a wondrous tree will rise to watch over you.”',
          'Maincha obeyed every word with quiet tears. Within days, a tall, luminous fig tree sprouted from the garden soil, its branches miraculously heavy not only with sweet ripe fruit, but with warm steamed yomari dumplings. Whenever hunger pressed upon her, Maincha climbed into the sunlit canopy and ate in peace, feeling as though her dear friend were still sheltering her.',
          'One bright afternoon, while Maincha sat perched high among the leaves, a pair of roaming mountain Lakheys, towering, wild-haired forest demons of Kathmandu legend, spotted the fragrance of sweet dumplings drifting through the breeze. “Throw some down to us!” they called. Kind-hearted Maincha tossed down two plump yomari, yet the cunning Lakheys refused to touch anything that hit the dust. “Climb down and hand them to us cleanly,” they insisted. Trusting and polite, Maincha climbed down, and in a flash, the Lakheys seized her and carried her off to their misty mountain lair.',
        ],
      },
      {
        chapter: 'Chapter III · The Grateful Mouse',
        image: 'assets/reading/stories/dhon-cholecha/p03.png',
        alt: 'By warm firelight inside a stone mountain cave, Punthakhu Maincha shares warm bread with a tiny helpful mouse beside a gleaming carved brass treasure chest.',
        paragraphs: [
          'Inside the dark stone cave, the Lakheys set Maincha to work baking flat rice bread over a clay stove while they wandered out into the hills. She did not panic or give in to despair. As she kneaded the dough, a small bright-eyed cave mouse scurried out from behind a water jug. “Dear girl,” squeaked the mouse softly, “if you spare me a warm piece of bread, I will show you how to escape before nightfall.”',
          'Even in captivity, Maincha’s generous nature never wavered. She broke off a generous warm piece and fed the hungry little creature. True to its promise, once the heavy footsteps of the Lakheys faded down the gorge, the grateful mouse guided Maincha through a narrow sunlit back passage, and helped her carry away a modest carved brass chest filled with shimmering gold coins and jewels the demons had hoarded.',
          'Maincha returned safely to the Kathmandu Valley, no longer powerless or hungry. When her greedy stepsister demanded the secret and deliberately marched to the magical tree hoping to be captured and win an even larger fortune, her arrogance and refusal to share even a crumb with the cave mouse sealed her own unhappy fate. Across Nepal, families still tell the tale of Dhon Cholechā to remember that genuine compassion, toward an aging animal or the smallest mouse, builds a quiet resilience that greed can never imitate.',
        ],
      },
    ],
    reflection: {
      prompt: 'Notice how Maincha’s kindness is tested twice: first with Dhon Cholechā, and again with the tiny cave mouse when she herself is in danger.',
      jaPrompt: 'マインチャのやさしさは、老ヤギへの深い愛情だけでなく、洞窟で囚われた極限状態でも小さなネズミにパンを分けた場面で本物だと証明されます。',
      questions: [
        {
          q: 'How did Dhon Cholechā continue protecting Punthakhu Maincha even after the feast?',
          options: [
            'The goat escaped into the mountains before the feast.',
            'From the buried bones grew a magical tree that nourished Maincha with sweet fruit and yomari.',
            'The goat warned the village elders to arrest the stepmother.',
          ],
          answer: 1,
          why: 'Following the goat’s parting instruction, Maincha buried its bones and received the miraculous tree.',
        },
        {
          q: 'What turned Maincha’s escape from the Lakheys’ cave into a triumph while her stepsister failed?',
          options: [
            'Maincha generously shared bread with a small mouse, earning its help, whereas her greedy stepsister refused to show kindness.',
            'Maincha brought a rope ladder from home.',
            'The stepsister could not find the magical tree.',
          ],
          answer: 0,
          why: 'In classic folk symmetry, kindness unlocks help in unexpected places while greed closes every door.',
        },
      ],
    },
  },

  {
    id: 'ma-liang',
    stage: 'elementary',
    band: 3000,
    bandLabel: 'First 3,000 words',
    jaBandLabel: '基礎3,000語',
    layoutMode: 'chapter-book',
    culture: 'chinese',
    cultureLabel: 'Chinese Classic · 神笔马良',
    jaCultureLabel: '中国の民話・神筆馬良（まほうのふで）',
    title: 'Ma Liang and the Magic Paintbrush',
    jaTitle: 'まほうの筆（神筆馬良）',
    subtitle: 'A boy who practiced drawing with twigs in the dirt receives a brush that brings art to life.',
    jaSubtitle: '木の枝で地面に絵を描き続けた少年が授かった、描いたものが本物になる魔法の筆。',
    cover: 'assets/reading/stories/ma-liang/p01.png',
    readingMinutes: 8,
    grammarFocus: 'Perseverance, power vs. integrity, clever ironic reversal',
    glossary: {
      artisan: { en: 'A skilled craftsperson or artist who makes fine things by hand.', ja: '職人、芸術家', pos: 'noun', ipa: '/ˈɑːr.t̬ə.zən/', newWord: true },
      charcoal: { en: 'Black charred wood sticks used for drawing or burning.', ja: '木炭', pos: 'noun', ipa: '/ˈtʃɑːr.koʊl/', newWord: true },
      drought: { en: 'A long dry season with almost no rain, threatening crops.', ja: '干ばつ（かんばつ）', pos: 'noun', ipa: '/draʊt/', newWord: true },
      irrigation: { en: 'Bringing fresh water through channels to dry farm fields.', ja: 'かんがい（灌漑・水を引くこと）', pos: 'noun', ipa: '/ˌɪr.əˈɡeɪ.ʃən/', newWord: true },
      magistrate: { en: 'A powerful local government official and judge in old China.', ja: '地方長官、代官', pos: 'noun', ipa: '/ˈmædʒ.ɪ.streɪt/', newWord: true },
      dungeon: { en: 'A dark underground prison room beneath a palace or manor.', ja: '地下牢', pos: 'noun', ipa: '/ˈdʌn.dʒən/', newWord: true },
      tempest: { en: 'A violent ocean storm with roaring winds and towering waves.', ja: '激しい嵐', pos: 'noun', ipa: '/ˈtɛm.pɪst/', newWord: true },
    },
    pages: [
      {
        chapter: 'Chapter I · Drawing with Twigs and Water',
        image: 'assets/reading/stories/ma-liang/p01.png',
        alt: 'Young peasant boy Ma Liang raises a glowing ink paintbrush as a luminous painted white crane lifts right off the stone village wall into the morning sky.',
        paragraphs: [
          'In a hillside farming village lived a poor orphan boy named Ma Liang who dreamed of only one thing: painting. He gathered firewood in the mountains each morning to earn his daily bowl of rice, and he could never afford ink or even a single brush. When he timidly asked a wealthy painter in town to lend him an old worn brush, the man sneered and chased him away.',
          'Yet Ma Liang refused to give up. When he cut reeds by the stream, he dipped a wet twig into the water and practiced drawing swift darting fish on smooth flat stones. When he gathered firewood in the hills, he sketched soaring hawks in the sandy dust with charred charcoal. Year after year, his hand grew so steady and observant that the birds he drew in the dirt looked ready to beat their wings.',
          'One autumn night, after falling asleep exhausted on his straw mat, Ma Liang dreamed of a kindly white-bearded sage who placed a slender bamboo brush into his palm. “Use this brush only to lift up those who suffer,” the sage whispered. When Ma Liang woke at dawn, the cool bamboo brush still rested in his hand. He stroked a quick white crane onto the courtyard wall, and before his astonished eyes, the painted bird shook its feathers, cried softly, and soared straight up into the clear morning sky.',
        ],
      },
      {
        chapter: 'Chapter II · Water for the Dry Fields',
        image: 'assets/reading/stories/ma-liang/p02.png',
        alt: 'Ma Liang paints with broad luminous ink strokes as a sparkling silver irrigation river flows onto dry terraced farmland while smiling villagers celebrate.',
        paragraphs: [
          'Ma Liang remembered the sage’s promise. Moving quietly from cottage to cottage, he painted sturdy iron plows for farmers whose tools had snapped, warm padded coats for elderly widows facing winter frost, and lanterns for families working after dark. When a punishing summer drought cracked the valley rice paddies, Ma Liang painted a curving wooden waterwheel and a cool silver irrigation stream that flowed shimmering across the fields, saving the entire village harvest.',
          'Inevitably, rumors of a miraculous brush reached the ears of the county’s cruel and greedy magistrate. Determined to claim endless wealth for himself, the official sent armed guards to arrest Ma Liang and lock him in a damp stone dungeon. “Paint me a tree hung heavy with gold coins!” the magistrate barked. Ma Liang shook his head firmly. When the guards left him hungry in the cold, Ma Liang painted a warm stove and fresh steamed buns on the prison wall, then sketched a tall wooden ladder and slipped quietly out through the high barred window to help poor villagers further down the river.',
        ],
      },
      {
        chapter: 'Chapter III · The Golden Island',
        image: 'assets/reading/stories/ma-liang/p03.png',
        alt: 'Ma Liang sweeps fierce dark ink strokes across a courtyard wall as towering stormy turquoise waves swallow the greedy magistrate’s ship sailing toward a distant golden mountain.',
        paragraphs: [
          'Months later, soldiers tracked Ma Liang down again and dragged him before the furious magistrate. This time, the official tried seizing the brush himself and painting mountains of silver, yet in his greedy hand, the silver bricks turned into crawling snakes and cold river stones. Realizing only Ma Liang could command the magic, the magistrate threatened the entire village unless the boy painted a vast treasure right then and there.',
          'Ma Liang studied the greedy official calmly and nodded. “Very well,” he said. With wide, sweeping strokes, he painted a glittering blue ocean stretching across the grand hall wall. “Where is my gold?” roared the magistrate. In the very center of the painted sea, Ma Liang added a gleaming island crowned by a mountain of solid gold. “Good! Now paint me a grand ship to sail there at once!” the magistrate shouted, climbing aboard with his guards the instant the painted vessel floated to life.',
          '“Faster! Give us wind!” ordered the official from the deck. Ma Liang dipped his brush deeply into dark ink and painted a howling gale across the sails, followed by a towering tempest of turquoise waves. Too late, the terrified magistrate shouted for him to stop. With one final arc of the brush, a foaming crest swept the greedy ship far out beyond the horizon, never to return. Free at last, Ma Liang walked back along the quiet valley roads, painting fresh water, sturdy tools, and bright birds wherever ordinary people needed a hand.',
        ],
      },
    ],
    reflection: {
      prompt: 'Notice how the brush did not work for the magistrate; skill and moral purpose cannot simply be stolen.',
      jaPrompt: '魔法の筆は、代官が奪って描いても宝を生み出しませんでした。技術と善意は他人の手から奪うことはできないという象徴です。',
      questions: [
        {
          q: 'How did Ma Liang become a skilled artist before receiving the magic paintbrush?',
          options: [
            'He studied in the magistrate’s palace school.',
            'He practiced relentlessly every day using twigs, river water, and charcoal in the dirt and on stones.',
            'He copied paintings from his neighbors’ walls.',
          ],
          answer: 1,
          why: 'Years of humble, daily practice trained his eye and hand long before the magic brush ever arrived.',
        },
        {
          q: 'How did Ma Liang defeat the greedy magistrate without breaking his vow to protect the innocent?',
          options: [
            'He gave the magistrate what he demanded, a golden island across a painted sea, and let the official’s own greed sail him into the storm.',
            'He painted an army of iron soldiers to fight the guards.',
            'He broke the magic paintbrush in half.',
          ],
          answer: 0,
          why: 'Ma Liang used intelligence rather than hatred, turning the magistrate’s demand for faster wind into his undoing.',
        },
      ],
    },
  },

  /* ========================================================================
     BAND 7 (First 5,000 Words): Conventional Illustrated Literary Storybooks
     ======================================================================== */
  {
    id: 'sunkeshari-maiya',
    stage: 'elementary',
    band: 5000,
    bandLabel: 'First 5,000 words',
    jaBandLabel: '基礎5,000語',
    layoutMode: 'chapter-book',
    culture: 'nepalese',
    cultureLabel: 'Nepalese Dantya Katha · सुनकेसरी मैया',
    jaCultureLabel: 'ネパールの代表的民話・スンケサリ・マイヤ',
    title: 'Sunkeshari Maiya: The Golden-Haired Princess',
    jaTitle: '黄金の髪の姫（スンケサリ・マイヤ）',
    subtitle: 'One of Nepal’s most poignant oral classics, exploring pride, hasty vows, and the quiet power of dignity.',
    jaSubtitle: 'ネパールで語り継がれる名作民話。軽率な誓いが生んだ試練と、気高い姫の対話。',
    cover: 'assets/reading/stories/sunkeshari-maiya/p01.png',
    readingMinutes: 10,
    grammarFocus: 'Literary prose, conditionals, dramatic irony, emotional restraint & poetic refrain',
    glossary: {
      strand: { en: 'A single thin thread or hair.', ja: '一本の髪・糸', pos: 'noun', ipa: '/strænd/', newWord: true },
      vow: { en: 'A solemn, binding promise spoken aloud.', ja: '固い誓い', pos: 'noun', ipa: '/vaʊ/', newWord: true },
      reckless: { en: 'Acting hastily without thinking through the serious consequences.', ja: '無謀な、軽率な', pos: 'adjective', ipa: '/ˈrɛk.ləs/', newWord: true },
      dilemma: { en: 'A painful situation where every choice carries a heavy cost.', ja: '板挟み、ジレンマ', pos: 'noun', ipa: '/dɪˈlɛm.ə/', newWord: true },
      refuge: { en: 'A safe shelter away from danger or sorrow.', ja: '避難場所、心のよりどころ', pos: 'noun', ipa: '/ˈrɛf.juːdʒ/', newWord: true },
      banyan: { en: 'A vast sacred South Asian fig tree with sweeping aerial roots and deep shade.', ja: 'バニヤン樹（菩提樹の仲間）', pos: 'noun', ipa: '/ˈbæn.jən/', newWord: true },
      refrain: { en: 'A repeated poetic line or verse carried across generations of oral storytelling.', ja: '繰り返し歌われる詩句', pos: 'noun', ipa: '/rɪˈfreɪn/', newWord: true },
      remorse: { en: 'Deep, aching regret for a wrong one has caused.', ja: '深い悔恨、後悔', pos: 'noun', ipa: '/rɪˈmɔːrs/', newWord: true },
    },
    pages: [
      {
        chapter: 'Chapter I · A Single Golden Strand on the River',
        image: 'assets/reading/stories/sunkeshari-maiya/p01.png',
        alt: 'Princess Sunkeshari Maiya in traditional Nepalese crimson-and-gold dress combs her radiant golden hair beside a clear Himalayan mountain river as one shimmering strand drifts downstream.',
        paragraphs: [
          'High among the mist-wrapped ridges of Nepal, where snow-fed rivers carve silver ribbons between terraced rice hills, lived a princess whose name still echoes across generations of bedtime storytelling: Sunkeshari Maiya. Her name meant “the maiden with hair of spun gold,” for her long gleaming hair caught the mountain sunlight like liquid brass, and her voice carried the calm grace of someone both gentle and remarkably wise.',
          'One crisp autumn morning after bathing beside the river bend, Sunkeshari combed her hair on a smooth mossy boulder. Without noticing, she let a single luminous strand drift off on the swift emerald current. Miles downstream, her own older brother, a proud young prince who had been away hunting in the lower valleys for years, paused by the water to drink. Seeing the gleaming thread tangled around a river pebble, he lifted it in disbelief.',
          'Dazzled by its impossible beauty and unaware that the hair belonged to his own sister, the impulsive prince swore a reckless royal vow before his entire hunting party: “Whoever owns this strand of golden hair, I will search every valley in the kingdom until I find her and marry her!” His companions warned him never to bind himself to a promise made in haste, yet pride made him laugh off their caution.',
        ],
      },
      {
        chapter: 'Chapter II · The Refuge in the Banyan Tree',
        image: 'assets/reading/stories/sunkeshari-maiya/p02.png',
        alt: 'Sunkeshari Maiya sits with quiet dignity high among the blossoms and sweeping branches of a towering sacred banyan tree overlooking terraced Himalayan hillsides.',
        paragraphs: [
          'When the prince returned to the palace and matched the shimmering strand against the hair of every maiden in the court, the terrible truth fell over the hall like winter frost: the golden hair belonged to Sunkeshari Maiya herself. Horrified by the fateful dilemma his careless pride had created, caught between a sacred broken vow and an unthinkable breach of family bond, the palace fell into turmoil.',
          'Rather than surrender her dignity or bring shame upon her family’s hearth, Sunkeshari Maiya chose quiet exile. Before dawn broke over the eastern ridges, she slipped out through the palace courtyard gates, walked past the terraced fields, and climbed high into the sweeping, blossom-laden canopy of an ancient sacred banyan tree standing at the edge of the forest. From those lofty branches, looking out across the valley she loved, she made her refuge.',
          'Soon, her anxious family discovered where she had gone. One by one (first her weeping mother, then her father the king, and finally her humbled brother), they walked beneath the broad shade of the banyan tree, pleading for her to climb down and return to the warmth of the palace.',
        ],
      },
      {
        chapter: 'Chapter III · The Poetic Dialogue at Twilight',
        image: 'assets/reading/stories/sunkeshari-maiya/p03.png',
        alt: 'At golden Himalayan twilight, grieving family members and villagers gather beneath the glowing banyan tree looking upward in solemn conversation with Sunkeshari Maiya.',
        paragraphs: [
          'In the traditional Nepalese oral retellings of Sunkeshari Maiya, this twilight conversation beneath the banyan tree is the beating heart of the entire story: a rhythmic, sung dialogue that children memorize word for word. From the earth below, her family offered silver, fine silks, and apologies, promising to undo the foolish decree if only she would descend.',
          'Yet from the high branches above, Sunkeshari answered with luminous clarity and poise. Her poetic refrain gently reminded them that a spoken vow cannot simply be brushed away like dust once pride has wounded trust, nor can jewelry mend a heart forced to choose between honor and home. Listening to her calm, sorrowful verses echoing through the cooling mountain air, her brother finally dropped his pride in true remorse and publicly renounced his reckless oath before the gathered villagers.',
          'Whether told in villages as a bittersweet meditation on fate or as a tale of hard-won reconciliation, Sunkeshari Maiya endures across Nepal because it refuses to treat young listeners as incapable of depth. It teaches something every reader eventually discovers: words spoken lightly out of vanity can reshape entire lives, while quiet dignity and truth hold a power taller than any throne.',
        ],
      },
    ],
    reflection: {
      prompt: 'Notice how this Nepalese classic uses dialogue and silence, not violence or magic spells, to resolve a deeply human moral crisis.',
      jaPrompt: '魔法や戦いではなく、木の上と下での静かで気高い「対話」によって人間の誇りと後悔を描く、ネパール民話の奥深さが光ります。',
      questions: [
        {
          q: 'What mistake set the central crisis of Sunkeshari Maiya in motion?',
          options: [
            'Sunkeshari lost a royal crown in the river.',
            'Her brother swore a reckless, proud vow to marry the owner of a golden hair before knowing whose it was.',
            'A rival kingdom invaded the mountain palace.',
          ],
          answer: 1,
          why: 'The prince’s hasty oath, spoken out of vanity without knowing the truth, created the painful family dilemma.',
        },
        {
          q: 'Why does the banyan-tree dialogue remain the most memorable scene in Nepalese tradition?',
          options: [
            'Because Sunkeshari’s calm, poetic answers confront pride with dignity and force her brother to recognize the weight of careless words.',
            'Because the banyan tree turns into a ship.',
            'Because a wizard appears in the branches.',
          ],
          answer: 0,
          why: 'The poetic refrain beneath the tree expresses sorrow, dignity, and moral clarity that generations remember by heart.',
        },
      ],
    },
  },

  {
    id: 'gift-of-the-magi',
    stage: 'elementary',
    band: 5000,
    bandLabel: 'First 5,000 words',
    jaBandLabel: '基礎5,000語',
    layoutMode: 'chapter-book',
    culture: 'english',
    cultureLabel: 'American Classic · O. Henry (1905)',
    jaCultureLabel: 'アメリカ文学の名作・O・ヘンリー『賢者の贈り物』',
    title: 'The Gift of the Magi',
    jaTitle: '賢者の贈り物',
    subtitle: 'A young New York couple on Christmas Eve sacrifices what each treasures most for the other.',
    jaSubtitle: 'クリスマスイブのニューヨーク。貧しくも愛し合う若い夫婦が、互いのために最も大切な宝を手放す名作。',
    cover: 'assets/reading/stories/gift-of-the-magi/p01.png',
    readingMinutes: 10,
    grammarFocus: 'Situational irony, American literary voice, emotional contrast & symbolism',
    glossary: {
      pennies: { en: 'American one-cent copper coins; the smallest unit of US currency.', ja: '1セント硬貨、わずかな小銭', pos: 'noun', ipa: '/ˈpɛn.iz/' },
      furnishings: { en: 'Furniture and simple household goods inside a rented apartment.', ja: '家具・調度品', pos: 'noun', ipa: '/ˈfɜːr.nɪ.ʃɪŋz/', newWord: true },
      heirloom: { en: 'A treasured object handed down across generations of a family.', ja: '家宝、先祖伝来の品', pos: 'noun', ipa: '/ˈɛr.luːm/', newWord: true },
      rippling: { en: 'Falling in soft gleaming waves like moving water.', ja: '波打つように流れる', pos: 'adjective', ipa: '/ˈrɪp.əl.ɪŋ/', newWord: true },
      platinum: { en: 'A rare, lustrous silver-white precious metal.', ja: 'プラチナ（白金）', pos: 'noun', ipa: '/ˈplæt.nəm/', newWord: true },
      'fob chain': { en: 'A short chain clipped to a pocket watch so it sits securely in a vest pocket.', ja: '懐中時計の鎖', pos: 'noun', newWord: true },
      tortoiseshell: { en: 'Warm amber-and-brown mottled material used for fine hair combs.', ja: 'べっ甲（鼈甲）', pos: 'noun', ipa: '/ˈtɔːr.t̬əs.ʃɛl/', newWord: true },
      irony: { en: 'A twist where the outcome is the sharp, poignant opposite of what was expected.', ja: '皮肉、運命のいたずら', pos: 'noun', ipa: '/ˈaɪ.rə.ni/', newWord: true },
    },
    pages: [
      {
        chapter: 'Chapter I · One Dollar and Eighty-Seven Cents',
        image: 'assets/reading/stories/gift-of-the-magi/p01.png',
        alt: 'Young Della sits by a frosted 1905 New York apartment window on Christmas Eve counting small coins while her long gleaming chestnut hair cascades down past her knees.',
        paragraphs: [
          'One dollar and eighty-seven cents. That was all. And sixty cents of it was in pennies. Pennies saved one and two at a time by bargaining quietly with the grocer, the vegetable seller, and the butcher until one’s cheeks burned at the silent accusation of thrift. Three times Della counted it. One dollar and eighty-seven cents. And the next day would be Christmas.',
          'She stood beside the narrow window of their modest eight-dollar-a-week New York apartment and watched a gray cat walking along a gray fence in a gray backyard. Tomorrow was Christmas Day, and she had only one dollar and eighty-seven cents with which to buy Jim a present. She had spent many happy hours imagining something fine and rare, something almost worthy of belonging to Jim.',
          'Now, there were two possessions in the James Dillingham Young household in which both of them took quiet, towering pride. One was Jim’s gold pocket watch, an heirloom that had been his father’s and his grandfather’s before him. The other was Della’s hair. Suddenly she turned from the window, stood before the narrow pier-glass mirror between the windows, and let her chestnut hair fall down to its full shimmering length. It rippled and shone like a cascade of brown waters, reaching below her knees and wrapping around her almost like a garment.',
        ],
      },
      {
        chapter: 'Chapter II · The Platinum Watch Chain',
        image: 'assets/reading/stories/gift-of-the-magi/p02.png',
        alt: 'On a snowy lantern-lit New York street at dusk, short-haired Della smiles warmly holding a small velvet jeweler’s box containing a sleek platinum pocket-watch chain.',
        paragraphs: [
          'She hesitated for a single minute, standing still while two quiet tears splashed onto the worn red carpet. Then she pulled on her old brown jacket, tied her brown hat, and fluttered down the stairs into the crisp December street. A few blocks away, she paused before a sign that read “Mme. Sofronie. Hair Goods of All Kinds.” Catching her breath, Della climbed the stairs. “Will you buy my hair?” she asked. “Twenty dollars,” said Madame, lifting the heavy gleaming mass in her hand. “Give it to me quick,” said Della.',
          'Oh, and the next two hours tripped by on rosy wings! She ransacked the shops of New York looking for Jim’s present, and at last she found it: a platinum fob chain, simple and chaste in design, announcing its worth by substance alone rather than loud ornament. It was even worthy of The Watch. Quietness and value: the description applied equally to the chain and to Jim. For twenty-one dollars it was hers, and she hurried home with eighty-seven cents left in her purse and her head covered in tiny close-lying curls that made her look wonderfully like a mischievous schoolboy.',
        ],
      },
      {
        chapter: 'Chapter III · The Wisest Givers',
        image: 'assets/reading/stories/gift-of-the-magi/p03.png',
        alt: 'Inside their warm lamp-lit New York apartment, Jim stands gently amazed holding a parcel of gleaming tortoiseshell hair combs while Della holds out the platinum watch chain with a tender smile.',
        paragraphs: [
          'At seven o’clock, the coffee was brewed and the frying pan sat hot on the back of the stove. Jim was never late. Della doubled the platinum chain in her palm and whispered a small prayer as his footsteps sounded on the stair. The door opened, and Jim stepped inside looking thin, serious, and twenty-two, wearing an overcoat too worn for the winter wind. His eyes fixed upon Della, not with anger, not with disapproval, simply with a strange, unreadable stillness.',
          '“Jim, darling,” she cried, rushing to him, “don’t look at me that way. I had my hair cut off and sold because I couldn’t live through Christmas without giving you a present. It’ll grow out again; you won’t mind, will you?” Slowly, as if waking from a dream, Jim folded her in his arms, drew a wrapped package from his coat pocket, and placed it on the table. Della tore away the paper and let out an ecstatic cry that swiftly turned into tender tears. There lay The Combs, the set of pure tortoiseshell combs with jeweled rims that she had admired for months in a Broadway shop window.',
          'Hugging them to her chest, she looked up through smiling tears and held out the gleaming platinum chain in her open palm. “Isn’t it a dandy, Jim? Give me your watch. I want to see how it looks on it.” Instead of obeying, Jim dropped gently onto the couch, tucked his hands behind his head, and smiled. “Dell,” he said softly, “let’s put our Christmas presents away and keep them awhile. They’re too nice to use just at present. I sold the watch to get the money to buy your combs. And now suppose you put the chops on.”',
          'To a hurried observer, two young people in a flat who foolishly sacrificed their greatest treasures for each other might seem unwise. Yet as O. Henry gently reminds every reader who reaches this closing line, of all who give and receive gifts, such as they are the wisest. Everywhere they are wisest. They are the magi.',
        ],
      },
    ],
    reflection: {
      prompt: 'You have just crossed the bridge from Elementary storybooks into true American literature! Notice how O. Henry turns situational irony into warmth rather than cynicism.',
      jaPrompt: 'ここで基礎の物語から本格的なアメリカ文学への橋を渡りました。O・ヘンリーは「すれ違いの皮肉」を冷笑ではなく、深い愛情の証として描いています。',
      questions: [
        {
          q: 'Why was Jim strangely silent when he first saw Della’s short hair?',
          options: [
            'He disliked short hair and was angry with her.',
            'He had just sold his prized gold watch to buy jeweled combs for the very hair she had just sold.',
            'He forgot what day it was.',
          ],
          answer: 1,
          why: 'Jim wasn’t angry at all; he was stunned by the tender irony that he had bought combs for her long hair by selling his watch.',
        },
        {
          q: 'Why does the narrator call Della and Jim “the wisest” givers at the end?',
          options: [
            'Because they managed to save eighty-seven cents.',
            'Because their gifts proved that love mattered far more to them than the most valuable objects they owned.',
            'Because the gifts could be exchanged for cash the next day.',
          ],
          answer: 1,
          why: 'Even though neither gift could be used right away, the sacrifice behind both gifts revealed a devotion beyond material value.',
        },
      ],
    },
  },
]
