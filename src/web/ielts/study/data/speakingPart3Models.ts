import type { SpeakingPart3Set } from '../types'

export const SPEAKING_PART3_SETS: SpeakingPart3Set[] = [
  {
    id: 'p3-mentors',
    theme: 'Role Models, Teachers & Learning',
    questions: [
      {
        id: 'p3-mentors-q1',
        question: 'Why do certain teachers leave a lasting mark on students while others are quickly forgotten?',
        thinkingMove: 'Direct claim -> emotional & cognitive mechanism -> classroom example -> realistic caveat',
        model: {
          audioId: 'sp3-01-q1',
          text: "I think it comes down to whether a teacher changes how you see your own mind rather than just handing over exam notes. Most people forget the exact formulas they copied down at fifteen, because passive memorisation fades fast. What sticks is the moment someone takes your half-formed question seriously. For instance, a science teacher who lets students test a flawed prediction in the lab builds genuine curiosity. Mind you, even inspiring teachers struggle to reach every pupil when classes are overcrowded and packed with administrative targets.",
          annotations: [
            {
              phrase: 'changes how you see your own mind',
              tag: 'lr',
              note: 'Clear, human way to frame deep mentorship without stiff educational jargon.',
            },
            {
              phrase: 'What sticks is the moment someone takes your half-formed question seriously.',
              tag: 'gra',
              note: 'Spoken wh-cleft puts sharp focus on the psychological mechanism behind memorable teaching.',
            },
            {
              phrase: 'Mind you,',
              tag: 'pr',
              note: 'Conversational hedge with light rising pitch smoothly opens the realistic closing caveat.',
            },
          ],
          phrases: [
            { phrase: 'comes down to', note: 'Ultimately hinges on one decisive factor.' },
            { phrase: 'half-formed question', note: 'An early, imperfect thought still taking shape.' },
            { phrase: 'administrative targets', note: 'Bureaucratic quotas and paperwork pressures.' },
          ],
        },
      },
      {
        id: 'p3-mentors-q2',
        question: 'Can online courses and AI tutors ever fully replace face-to-face mentors?',
        thinkingMove: 'Nuanced stance -> separate information delivery from human coaching -> example -> conclusion',
        model: {
          audioId: 'sp3-01-q2',
          text: "For transmitting facts and drilling basic skills, digital tools are already remarkably effective, and they're far more accessible for people in remote areas. Where they fall short is the subtle human judgement that real mentoring relies on. An algorithm can flag a grammar error, yet it rarely senses when a learner is quietly losing confidence or playing it too safe. Think of an apprentice carpenter watching an experienced maker adjust wood by feel. Technology works best as a tireless assistant, not a complete stand-in for a live mentor.",
          annotations: [
            {
              phrase: 'Where they fall short is the subtle human judgement',
              tag: 'gra',
              note: 'Clean fronting with "Where they fall short is..." contrasts strengths and limits fluently.',
            },
            {
              phrase: 'playing it too safe',
              tag: 'lr',
              note: 'Natural spoken idiom for avoiding stretch and creative risk while learning.',
            },
            {
              phrase: 'a tireless assistant, not a complete stand-in',
              tag: 'pr',
              note: 'Contrastive stress on "assistant" versus "stand-in" gives the closing verdict crisp rhythm.',
            },
          ],
          phrases: [
            { phrase: 'fall short', note: 'Fail to meet a deeper standard or need.' },
            { phrase: 'by feel', note: 'Through trained physical intuition rather than fixed rules.' },
            { phrase: 'a complete stand-in', note: 'A full replacement for the real person.' },
          ],
        },
      },
      {
        id: 'p3-mentors-q3',
        question: 'Do young people today look up to different kinds of role models than previous generations did?',
        thinkingMove: 'Compare past vs present -> explain media shift -> give example -> weigh upside & downside',
        model: {
          audioId: 'sp3-01-q3',
          text: "Quite noticeably, yes. Earlier generations mostly looked up to nearby adults, like family members, coaches, or local professionals whose everyday habits they could actually observe. Today, social platforms put self-made creators and niche specialists right in front of teenagers every morning. That has a clear upside: a rural student interested in robotics or illustration can suddenly find relatable voices worldwide. The catch is that online personas are heavily curated, so young people often compare their messy reality against someone else's polished highlight reel.",
          annotations: [
            {
              phrase: 'whose everyday habits they could actually observe',
              tag: 'gra',
              note: 'Possessive relative clause concisely explains why local role models felt grounded.',
            },
            {
              phrase: 'The catch is that online personas are heavily curated,',
              tag: 'fc',
              note: 'Effortless conversational transition moves from benefit to drawback without essay signposts.',
            },
            {
              phrase: "compare their messy reality against someone else's polished highlight reel",
              tag: 'lr',
              note: 'Sharp modern contrast capturing the distortion of social media admiration.',
            },
          ],
          phrases: [
            { phrase: 'self-made creators', note: 'Independent online voices who built their own audience.' },
            { phrase: 'heavily curated', note: 'Carefully filtered to show only flattering moments.' },
            { phrase: 'polished highlight reel', note: 'An edited stream of only best achievements.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p3-cinema',
    theme: 'Cinema, Streaming & Cultural Storytelling',
    questions: [
      {
        id: 'p3-cinema-q1',
        question: 'How has on-demand streaming changed the way people experience films as a culture?',
        thinkingMove: 'Identify cultural shift -> explain attention & social mechanism -> contrast example -> qualify',
        model: {
          audioId: 'sp3-02-q1',
          text: "Streaming has widened access massively, yet it has also chipped away at the feeling of films being shared cultural events. When everyone watches different releases on separate evenings, you get fewer of those Monday-morning conversations where a whole office is debating the same ending. At home, viewers also treat movies much more casually, glancing at messages or pausing halfway through a tense scene. That said, streaming has rescued smaller foreign-language documentaries that local multiplexes would never have risked booking for more than three days.",
          annotations: [
            {
              phrase: 'chipped away at the feeling of films being shared cultural events',
              tag: 'lr',
              note: 'Natural phrasal verb "chipped away at" accurately captures gradual erosion rather than sudden collapse.',
            },
            {
              phrase: 'That said, streaming has rescued smaller foreign-language documentaries',
              tag: 'fc',
              note: 'Smooth oral pivot balances cultural loss with genuine gains for independent cinema.',
            },
            {
              phrase: 'would never have risked booking',
              tag: 'gra',
              note: 'Past counterfactual modal accurately describes how traditional cinema economics worked.',
            },
          ],
          phrases: [
            { phrase: 'chipped away at', note: 'Gradually weakened something over time.' },
            { phrase: 'shared cultural events', note: 'Experiences many people go through together at once.' },
            { phrase: 'risked booking', note: 'Taken a financial gamble by scheduling a niche film.' },
          ],
        },
      },
      {
        id: 'p3-cinema-q2',
        question: 'Why do audiences sometimes connect more deeply with a local story than a global blockbuster?',
        thinkingMove: 'State core paradox -> explain specificity mechanism -> concrete example -> nuance',
        model: {
          audioId: 'sp3-02-q2',
          text: "Oddly enough, the more specific a story is to one place, the more universal it tends to feel. Huge franchise films often sand down local quirks so they test safely across fifty markets, which can leave the dialogue feeling oddly weightless. By contrast, a modest drama set in a cramped family bakery in Naples or Seoul gives you real texture: crowded tables, unspoken pride, and neighbourhood gossip. Even if you've never set foot in that country, the human dynamics ring true straightaway, provided the subtitles preserve the tone.",
          annotations: [
            {
              phrase: 'the more specific a story is to one place, the more universal it tends to feel',
              tag: 'gra',
              note: 'Double comparative concisely states an insightful paradox right at the start.',
            },
            {
              phrase: 'sand down local quirks',
              tag: 'lr',
              note: 'Fresh tactile metaphor for smoothing away distinctive cultural details.',
            },
            {
              phrase: 'ring true straightaway,',
              tag: 'pr',
              note: 'Firm stress on "ring true" reinforces emotional authenticity before the soft conditional close.',
            },
          ],
          phrases: [
            { phrase: 'sand down local quirks', note: 'Remove distinctive regional character to appeal broadly.' },
            { phrase: 'oddly weightless', note: 'Lacking emotional depth or real-world texture.' },
            { phrase: 'ring true', note: 'Feel unmistakably honest and recognizable.' },
          ],
        },
      },
      {
        id: 'p3-cinema-q3',
        question: 'Should governments subsidise independent cinema, or should films succeed purely on ticket sales?',
        thinkingMove: 'Take balanced stance -> explain market blind spot -> example -> accountability qualifier',
        model: {
          audioId: 'sp3-02-q3',
          text: "I think modest public backing makes real sense, because pure box-office economics heavily favour sequels and loud spectacles over experimental work. If every film had to guarantee quick profit before filming began, first-time directors and regional-language storytellers would barely get a look-in. Look at countries with healthy film funds: several internationally acclaimed dramas started out as low-budget public grants. Of course, public money shouldn't become a blank cheque for vanity projects; transparent selection panels and co-funding with private distributors help keep standards grounded.",
          annotations: [
            {
              phrase: 'If every film had to guarantee quick profit before filming began,',
              tag: 'gra',
              note: 'Second conditional sets up a sharp thought experiment about pure market funding.',
            },
            {
              phrase: 'would barely get a look-in',
              tag: 'lr',
              note: 'Natural spoken idiom meaning would have almost no realistic chance.',
            },
            {
              phrase: "shouldn't become a blank cheque for vanity projects",
              tag: 'fc',
              note: 'Candid idiomatic qualifier demonstrates balanced policy reasoning without sounding wooden.',
            },
          ],
          phrases: [
            { phrase: 'modest public backing', note: 'Reasonable government grants rather than massive subsidies.' },
            { phrase: 'get a look-in', note: 'Have a fair opportunity to participate or compete.' },
            { phrase: 'a blank cheque', note: 'Unlimited money granted without strict oversight.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p3-gifts',
    theme: 'Gift-Giving, Traditions & Consumerism',
    questions: [
      {
        id: 'p3-gifts-q1',
        question: 'Do you think commercial holidays have made gift-giving feel more like an obligation than a gesture of care?',
        thinkingMove: 'Confirm trend -> trace retail pressure -> contrast example -> rescue personal agency',
        model: {
          audioId: 'sp3-03-q1',
          text: "To a large extent, yes. Retailers start pushing countdown campaigns weeks in advance, which subtly turns generosity into a deadline-driven chore. People end up panic-buying generic candles or novelty mugs simply because arriving empty-handed feels awkward, even when nobody actually wants more clutter. You see that clearly around major winter holidays, where mountains of unopened boxes get returned in January. Even so, plenty of families are pushing back by setting modest spending caps or swapping physical presents for shared meals, which brings the warmth back.",
          annotations: [
            {
              phrase: 'turns generosity into a deadline-driven chore',
              tag: 'lr',
              note: 'Crisp phrasing diagnoses how marketing distorts a warm social habit.',
            },
            {
              phrase: 'even when nobody actually wants more clutter',
              tag: 'pr',
              note: 'Natural stress on "nobody" and "clutter" captures mild everyday exasperation.',
            },
            {
              phrase: 'pushing back by setting modest spending caps',
              tag: 'fc',
              note: 'Concrete counter-trend ends the answer on a nuanced, constructive note.',
            },
          ],
          phrases: [
            { phrase: 'panic-buying', note: 'Purchasing gifts hastily at the last minute out of stress.' },
            { phrase: 'arriving empty-handed', note: 'Turning up to a gathering without bringing a gift.' },
            { phrase: 'modest spending caps', note: 'Agreed upper limits on how much to spend on gifts.' },
          ],
        },
      },
      {
        id: 'p3-gifts-q2',
        question: 'Why do gift-giving customs differ so sharply from one culture to another?',
        thinkingMove: 'Root cause in social values -> explain mechanics -> cross-cultural example -> closing takeaway',
        model: {
          audioId: 'sp3-03-q2',
          text: "Mostly because gifts carry unspoken messages about status, gratitude, and reciprocity, and societies weigh those signals differently. In some cultures, presenting a gift with both hands and waiting to open it privately shows respect by keeping focus off the material price tag. Elsewhere, tearing off the wrapping immediately in front of the giver is how you display genuine delight. Even small details like flowers or numbers can signal celebration in one country and mourning in another. Ultimately, the ritual matters as much as the item itself.",
          annotations: [
            {
              phrase: 'carry unspoken messages about status, gratitude, and reciprocity',
              tag: 'lr',
              note: 'Accurate sociological vocabulary woven smoothly into conversational speech.',
            },
            {
              phrase: 'keeping focus off the material price tag',
              tag: 'fc',
              note: 'Plain, clear explanation of why etiquette rules exist beneath surface politeness.',
            },
            {
              phrase: 'celebration in one country and mourning in another',
              tag: 'pr',
              note: 'Clean rhythmic pairing lets contrastive pitch fall naturally on "celebration" and "mourning".',
            },
          ],
          phrases: [
            { phrase: 'unspoken messages', note: 'Implicit social signals understood without stating them aloud.' },
            { phrase: 'material price tag', note: 'The monetary cost of an object.' },
            { phrase: 'genuine delight', note: 'Real, unforced happiness and appreciation.' },
          ],
        },
      },
      {
        id: 'p3-gifts-q3',
        question: 'Why are more adults choosing to give experiences rather than physical objects nowadays?',
        thinkingMove: 'Connect to living space & values -> explain memory advantage -> example -> slight caveat',
        model: {
          audioId: 'sp3-03-q3',
          text: "I'd say two shifts are driving that: smaller urban homes and a growing fatigue with owning too much stuff. Once your shelves are already full, another sweater rarely feels exciting for longer than a week. An experience like a pottery class, concert tickets, or a cooking afternoon creates an anticipation beforehand and a shared memory long afterwards. Plus, younger adults tend to be more conscious of environmental waste. The only downside is scheduling; an unbooked voucher that expires in a drawer can feel less personal than a thoughtful object.",
          annotations: [
            {
              phrase: 'a growing fatigue with owning too much stuff',
              tag: 'lr',
              note: 'Relaxed spoken blend of precise noun ("fatigue") and natural informal word ("stuff").',
            },
            {
              phrase: 'creates an anticipation beforehand and a shared memory long afterwards',
              tag: 'gra',
              note: 'Parallel noun phrases concisely explain why experiences feel longer-lasting.',
            },
            {
              phrase: 'The only downside is scheduling;',
              tag: 'fc',
              note: 'Brief, realistic caveat prevents the answer from sounding like a marketing slogan.',
            },
          ],
          phrases: [
            { phrase: 'driving that', note: 'Acting as the main cause behind a social trend.' },
            { phrase: 'conscious of environmental waste', note: 'Aware of the ecological impact of excess goods.' },
            { phrase: 'expires in a drawer', note: 'Goes unused until the validity date passes.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p3-travel',
    theme: 'International Travel & Cultural Exchange',
    questions: [
      {
        id: 'p3-travel-q1',
        question: 'Does international travel always make people more open-minded, or does it depend on how they travel?',
        thinkingMove: 'Challenge assumption -> contrast bubble tourism vs immersion -> example -> conclusion',
        model: {
          audioId: 'sp3-04-q1',
          text: "It definitely depends on how someone travels rather than how many passport stamps they collect. If you fly into an all-inclusive resort, eat familiar food, and only step off a tour bus for ten-minute photo stops, your assumptions barely get tested at all. Travel expands your outlook when you stay long enough to feel slightly out of your depth, negotiate a local market, or listen to residents talk about everyday concerns. Even a short trip can shift your perspective if you approach it with curiosity instead of a checklist.",
          annotations: [
            {
              phrase: 'rather than how many passport stamps they collect',
              tag: 'lr',
              note: 'Crisp, idiomatic image contrasting shallow tourism with genuine curiosity.',
            },
            {
              phrase: 'barely get tested at all',
              tag: 'pr',
              note: 'Light emphasis on "barely" gives conversational punch to the critique of resort bubbles.',
            },
            {
              phrase: 'stay long enough to feel slightly out of your depth,',
              tag: 'gra',
              note: 'Clean "enough to" structure paired with natural idiom "out of your depth".',
            },
          ],
          phrases: [
            { phrase: 'passport stamps', note: 'Count of countries visited, often used for superficial travel.' },
            { phrase: 'out of your depth', note: 'Slightly unfamiliar and challenged by a new environment.' },
            { phrase: 'shift your perspective', note: 'Change the way you interpret everyday life.' },
          ],
        },
      },
      {
        id: 'p3-travel-q2',
        question: 'How should popular historic cities deal with the strain of overtourism?',
        thinkingMove: 'Acknowledge economic bind -> propose smart demand tools -> city example -> qualify fairness',
        model: {
          audioId: 'sp3-04-q2',
          text: "Cities are caught in a tricky bind, because visitor spending supports local jobs while unchecked crowds price residents out of their own neighbourhoods. Simply building bigger airports only feeds the bottleneck. More practical measures include capping short-term holiday rentals, using timed entry slots for fragile districts, and encouraging off-season rail routes to lesser-known towns nearby. Cities like Venice and Amsterdam have started testing visitor levies to fund street upkeep. Still, policies have to avoid turning historic centres into gated playgrounds reserved exclusively for wealthy tourists.",
          annotations: [
            {
              phrase: 'caught in a tricky bind,',
              tag: 'fc',
              note: 'Natural spoken framing immediately signals a balanced policy analysis.',
            },
            {
              phrase: 'price residents out of their own neighbourhoods',
              tag: 'lr',
              note: 'Exact urban-economics phrasal verb explaining housing displacement concisely.',
            },
            {
              phrase: 'turning historic centres into gated playgrounds reserved exclusively for wealthy tourists',
              tag: 'gra',
              note: 'Compact gerund phrase with passive participle lands a strong social-equity warning.',
            },
          ],
          phrases: [
            { phrase: 'in a tricky bind', note: 'Stuck between two conflicting pressures.' },
            { phrase: 'price residents out', note: 'Push rents so high that locals can no longer afford to stay.' },
            { phrase: 'visitor levies', note: 'Small local taxes charged to overnight or day-trip tourists.' },
          ],
        },
      },
      {
        id: 'p3-travel-q3',
        question: 'Do you think rising concern about climate change will reshape long-distance tourism in the coming decades?',
        thinkingMove: 'Predict gradual behavioural shift -> explain cost & norm drivers -> concrete example -> nuance',
        model: {
          audioId: 'sp3-04-q3',
          text: "I suspect it will reshape habits gradually rather than stopping travel altogether. People aren't suddenly going to give up seeing the world, yet quick weekend flights for a forty-eight-hour city break are already starting to look harder to justify, both environmentally and financially. Over the next twenty years, we'll likely see higher aviation taxes nudging travellers toward fewer, longer stays combined with high-speed sleeper trains where geography allows. Of course, for island nations or families split across oceans, flying will remain essential until cleaner fuels scale up.",
          annotations: [
            {
              phrase: 'gradually rather than stopping travel altogether',
              tag: 'pr',
              note: 'Calm pacing and contrast between "gradually" and "altogether" establish realistic forecasting.',
            },
            {
              phrase: 'nudging travellers toward fewer, longer stays',
              tag: 'lr',
              note: 'Precise behavioural verb "nudging" captures how tax incentives steer choices gently.',
            },
            {
              phrase: 'until cleaner fuels scale up',
              tag: 'gra',
              note: 'Concise time clause anchors the realistic exception for long-haul family travel.',
            },
          ],
          phrases: [
            { phrase: 'harder to justify', note: 'More difficult to defend ethically or financially.' },
            { phrase: 'nudging travellers toward', note: 'Gently steering people toward better habits.' },
            { phrase: 'scale up', note: 'Expand from small trials to wide commercial production.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p3-decisions',
    theme: 'Risk-Taking & Major Life Decisions',
    questions: [
      {
        id: 'p3-decisions-q1',
        question: 'Why do people often stay in an unfulfilling job or course even when they know it is not right for them?',
        thinkingMove: 'Name psychological friction -> explain sunk-cost & social pressure -> example -> nuance',
        model: {
          audioId: 'sp3-05-q1',
          text: "A huge part of it is our dislike of feeling that past effort has gone to waste. Once someone has spent four years qualifying as an accountant or climbing to middle management, walking away feels like admitting defeat, even when the day-to-day work drains them. Family expectations and fixed bills amplify that fear, because a known discomfort feels safer than an uncertain jump. Take someone with a steady salary and a mortgage: changing direction isn't purely an emotional choice. Sometimes hesitation reflects sensible caution rather than simple cowardice.",
          annotations: [
            {
              phrase: 'a known discomfort feels safer than an uncertain jump',
              tag: 'lr',
              note: 'Memorable, understated contrast that explains loss aversion in plain spoken English.',
            },
            {
              phrase: 'Take someone with a steady salary and a mortgage:',
              tag: 'fc',
              note: 'Natural spoken example marker ("Take...") grounds an abstract psychological point immediately.',
            },
            {
              phrase: 'sensible caution rather than simple cowardice',
              tag: 'pr',
              note: 'Crisp alliteration and paired stress lend calm authority to the closing nuance.',
            },
          ],
          phrases: [
            { phrase: 'gone to waste', note: 'Produced no lasting payoff despite real effort.' },
            { phrase: 'admitting defeat', note: 'Feeling forced to acknowledge that a path failed.' },
            { phrase: 'sensible caution', note: 'Practical prudence when real obligations are involved.' },
          ],
        },
      },
      {
        id: 'p3-decisions-q2',
        question: 'Is there a difference between taking calculated risks and simply acting impulsively?',
        thinkingMove: 'Draw clear boundary -> specify preparation mechanism -> contrasting example -> insight',
        model: {
          audioId: 'sp3-05-q2',
          text: "Yes, the real boundary isn't how bold the move looks from the outside; it's whether you've thought through the worst-case scenario. A calculated risk means testing assumptions in small ways, building a financial buffer, and knowing how you'd recover if plans stall. Impulse is quitting your job on Friday afternoon after one bad meeting with zero savings lined up. Plenty of successful small business founders look fearless in hindsight, yet most of them spent months quietly checking supplier costs and speaking to potential customers before ever signing a lease.",
          annotations: [
            {
              phrase: "isn't how bold the move looks from the outside; it's whether you've thought through",
              tag: 'gra',
              note: 'Clean "not X; it\'s Y" cleft clarifies a nuanced conceptual distinction effortlessly.',
            },
            {
              phrase: 'knowing how you\'d recover if plans stall',
              tag: 'gra',
              note: 'Mixed spoken conditional captures realistic contingency planning.',
            },
            {
              phrase: 'look fearless in hindsight,',
              tag: 'lr',
              note: 'Sharp everyday phrase explaining why careful preparation often gets misread as pure luck.',
            },
          ],
          phrases: [
            { phrase: 'thought through', note: 'Considered consequences carefully from start to finish.' },
            { phrase: 'a financial buffer', note: 'Emergency savings set aside to absorb setbacks.' },
            { phrase: 'in hindsight', note: 'When looking back after the outcome is already known.' },
          ],
        },
      },
      {
        id: 'p3-decisions-q3',
        question: 'Do people have too many choices when making major life decisions today?',
        thinkingMove: 'Affirm paradox of choice -> explain paralysis mechanism -> concrete example -> balanced close',
        model: {
          audioId: 'sp3-05-q3',
          text: "In some ways, yes. Having wide freedom over where to live, what to study, and whom to work for is obviously a privilege earlier generations lacked. Still, endless choice carries a subtle tax: decision fatigue and nagging regret. When you pick one university degree out of three hundred options, it's easy to keep wondering whether another path might have been slightly better. A student forty years ago had fewer doors open, yet often committed more fully once they stepped through one. Setting clear personal priorities helps narrow the noise.",
          annotations: [
            {
              phrase: 'carries a subtle tax: decision fatigue and nagging regret',
              tag: 'lr',
              note: 'Concise metaphor ("subtle tax") paired with natural collocations expresses choice overload cleanly.',
            },
            {
              phrase: 'whether another path might have been slightly better',
              tag: 'gra',
              note: 'Past modal speculation accurately reflects the psychology of constant second-guessing.',
            },
            {
              phrase: 'Setting clear personal priorities helps narrow the noise.',
              tag: 'fc',
              note: 'Grounded one-line resolution rounds off the argument cleanly without preaching.',
            },
          ],
          phrases: [
            { phrase: 'decision fatigue', note: 'Mental exhaustion caused by weighing too many choices.' },
            { phrase: 'nagging regret', note: 'A persistent background worry that you chose wrongly.' },
            { phrase: 'narrow the noise', note: 'Filter out distracting options to focus on what matters.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p3-advice',
    theme: 'Seeking Advice Across Generations',
    questions: [
      {
        id: 'p3-advice-q1',
        question: 'Why do young adults sometimes hesitate to follow advice from their parents or grandparents?',
        thinkingMove: 'Validate gap -> separate fast-changing tactics from timeless judgement -> example -> bridge',
        model: {
          audioId: 'sp3-06-q1',
          text: "Partly because the practical landscape has shifted so fast that older relatives' playbooks can sound out of touch. If a parent bought their first flat at twenty-five on a single income, their advice to just work hard and avoid renting can rub a twenty-something the wrong way. Young people also want space to make their own mistakes rather than feeling managed. Yet I think many adults discover in their thirties that while older generations' technical tips may age, their instincts about character, patience, and relationships often hold up surprisingly well.",
          annotations: [
            {
              phrase: 'rub a twenty-something the wrong way',
              tag: 'lr',
              note: 'Natural colloquial idiom for unintentionally irritating someone.',
            },
            {
              phrase: "while older generations' technical tips may age, their instincts about character, patience, and relationships",
              tag: 'gra',
              note: 'Well-paced concessive sentence separates outdated mechanics from durable wisdom.',
            },
            {
              phrase: 'hold up surprisingly well',
              tag: 'pr',
              note: 'Gentle stress on "surprisingly" delivers a warm, mature finish to the generation contrast.',
            },
          ],
          phrases: [
            { phrase: 'out of touch', note: 'No longer aligned with current economic or social reality.' },
            { phrase: 'rub someone the wrong way', note: 'Annoy or alienate someone unintentionally.' },
            { phrase: 'hold up', note: 'Remain valid and useful despite changing times.' },
          ],
        },
      },
      {
        id: 'p3-advice-q2',
        question: 'Is it wiser to ask friends for advice or pay a neutral professional when facing a tough problem?',
        thinkingMove: 'Match advisor to stakes -> contrast emotional loyalty vs impartiality -> example -> blend',
        model: {
          audioId: 'sp3-06-q2',
          text: "It really depends on whether you need emotional backing or uncomfortable objectivity. Close friends know your history and quirks, which helps when you're weighing a personal relationship or a messy creative choice. The drawback is that people who love you often tell you what keeps you comfortable, or project their own fears onto your situation. For high-stakes medical, legal, or career-transition issues, a neutral specialist earns their fee precisely because they have no personal stake in pleasing you. Ideally, you gather honest technical input first, then talk it over with trusted friends.",
          annotations: [
            {
              phrase: 'emotional backing or uncomfortable objectivity',
              tag: 'pr',
              note: 'Clear stressed contrast frames the whole answer in six memorable words.',
            },
            {
              phrase: 'project their own fears onto your situation',
              tag: 'lr',
              note: 'Accurate everyday psychological phrasing explaining why well-meaning friends mislead us.',
            },
            {
              phrase: 'have no personal stake in pleasing you',
              tag: 'fc',
              note: 'Crisp explanation of professional impartiality that flows effortlessly in speech.',
            },
          ],
          phrases: [
            { phrase: 'uncomfortable objectivity', note: 'Honest, neutral feedback that may be hard to hear.' },
            { phrase: 'project their own fears', note: 'Apply their own anxieties to your decision.' },
            { phrase: 'no personal stake in', note: 'No emotional or financial bias affecting their judgement.' },
          ],
        },
      },
      {
        id: 'p3-advice-q3',
        question: 'What are the risks of turning to anonymous online forums for life advice?',
        thinkingMove: 'Acknowledge appeal -> identify structural bias -> concrete example -> sensible filter',
        model: {
          audioId: 'sp3-06-q3',
          text: "Online forums feel comforting because you can ask embarrassing questions at midnight and hear from dozens of people who've been through similar situations. The real risk is that strangers only see a three-paragraph snapshot written from one biased angle. Because commenters face zero consequences if things go badly, advice threads routinely skew toward dramatic extremes: quit tomorrow, break up immediately, cut everyone off. For troubleshooting a leaky tap or comparing laptops, crowdsourced wisdom is brilliant; for delicate human relationships, it's usually wiser to treat internet verdicts with a pinch of scepticism.",
          annotations: [
            {
              phrase: 'only see a three-paragraph snapshot written from one biased angle',
              tag: 'lr',
              note: 'Concrete image explains the exact information gap of anonymous forums.',
            },
            {
              phrase: 'quit tomorrow, break up immediately, cut everyone off',
              tag: 'pr',
              note: 'Rapid-fire three-part cadence mimics the exaggerated tone of internet comment sections.',
            },
            {
              phrase: 'crowdsourced wisdom is brilliant; for delicate human relationships,',
              tag: 'gra',
              note: 'Parallel semicolon contrast cleanly separates practical fixes from complex life choices.',
            },
          ],
          phrases: [
            { phrase: 'skew toward dramatic extremes', note: 'Lean unrealistically toward drastic actions.' },
            { phrase: 'crowdsourced wisdom', note: 'Collective practical tips gathered from many online users.' },
            { phrase: 'a pinch of scepticism', note: 'Healthy, measured doubt before accepting advice.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p3-wildlife',
    theme: 'Wildlife Conservation & Urban Ethics',
    questions: [
      {
        id: 'p3-wildlife-q1',
        question: 'Can dense modern cities genuinely make space for wild animals, or are the two always in conflict?',
        thinkingMove: 'Reframe conflict as design choice -> explain urban-ecology mechanism -> example -> caveat',
        model: {
          audioId: 'sp3-07-q1',
          text: "They don't have to be in constant conflict if planners treat green corridors as real infrastructure rather than decorative lawn grass. Wildlife rarely needs untouched wilderness to survive; it mostly needs connected pockets of shelter, native plants, and safe crossings away from fast traffic. Look at cities that have restored urban wetlands or planted wildflower verges along train lines: pollinators, frogs, and even birds of prey return remarkably fast. Of course, coexistence takes practical boundaries too, like secure waste bins so urban foxes or raccoons don't become a neighbourhood nuisance.",
          annotations: [
            {
              phrase: 'treat green corridors as real infrastructure rather than decorative lawn grass',
              tag: 'lr',
              note: 'Sharp urban-planning framing contrasts functional ecosystems with cosmetic parks.',
            },
            {
              phrase: 'Wildlife rarely needs untouched wilderness to survive; it mostly needs',
              tag: 'gra',
              note: 'Balanced parallel clause strips away false extremes cleanly.',
            },
            {
              phrase: 'Of course, coexistence takes practical boundaries too,',
              tag: 'fc',
              note: 'Grounded concession anticipates real-world urban friction without losing momentum.',
            },
          ],
          phrases: [
            { phrase: 'green corridors', note: 'Linked strips of trees and plants allowing wildlife to move safely.' },
            { phrase: 'wildflower verges', note: 'Unmown strips of native flowers bordering roads or tracks.' },
            { phrase: 'practical boundaries', note: 'Sensible everyday rules that prevent friction with animals.' },
          ],
        },
      },
      {
        id: 'p3-wildlife-q2',
        question: 'Why do conservation campaigns attract so much more funding for large charismatic animals than for insects or plants?',
        thinkingMove: 'Identify empathy bias -> explain storytelling & fundraising -> ecological example -> consequence',
        model: {
          audioId: 'sp3-07-q2',
          text: "It's largely basic human psychology: people instinctively connect with creatures that have expressive faces and warm eyes. Putting a giant panda or a snow leopard on a charity appeal triggers immediate empathy in a way a rare peat moss or dung beetle never quite will. Charities know that, so they use flagship species as fundraising ambassadors to protect whole habitats underneath them. The problem arises when funding focuses narrowly on captive breeding for famous mammals while the quieter insect populations that actually hold local food webs together keep slipping unnoticed.",
          annotations: [
            {
              phrase: 'triggers immediate empathy in a way a rare peat moss or dung beetle never quite will',
              tag: 'lr',
              note: 'Memorable, concrete comparison shows clear ecological awareness with light spoken humour.',
            },
            {
              phrase: 'flagship species as fundraising ambassadors',
              tag: 'lr',
              note: 'Accurate conservation terminology delivered naturally without textbook stiffness.',
            },
            {
              phrase: 'hold local food webs together keep slipping unnoticed',
              tag: 'gra',
              note: 'Embedded relative clause neatly contrasts silent ecosystem collapse with visible headline campaigns.',
            },
          ],
          phrases: [
            { phrase: 'triggers immediate empathy', note: 'Sparks quick emotional care and willingness to help.' },
            { phrase: 'flagship species', note: 'Famous animals used to rally support for wider conservation.' },
            { phrase: 'slipping unnoticed', note: 'Declining steadily without public attention.' },
          ],
        },
      },
      {
        id: 'p3-wildlife-q3',
        question: 'When urban development clashes with protecting a local habitat, how should communities decide what comes first?',
        thinkingMove: 'Acknowledge genuine trade-off -> lay out transparent criteria -> example -> realistic stance',
        model: {
          audioId: 'sp3-07-q3',
          text: "It's never an easy call, because affordable housing and transit links are genuine human needs too, not frivolous luxuries. The worst outcomes usually happen when councils rubber-stamp sprawl onto sensitive wetlands simply because open land looks cheaper to build on. A fairer process starts by prioritising brownfield sites and denser transport hubs first, reserving greenfield development only when no realistic alternative exists. Even then, independent ecological surveys should carry real legal weight rather than acting as box-ticking paperwork after the concrete mixers have already been booked.",
          annotations: [
            {
              phrase: 'rubber-stamp sprawl onto sensitive wetlands',
              tag: 'lr',
              note: 'Crisp, idiomatic policy verbs and nouns ("rubber-stamp", "sprawl") convey sharp critique concisely.',
            },
            {
              phrase: 'prioritising brownfield sites and denser transport hubs first,',
              tag: 'fc',
              note: 'Constructive urban-planning solution elevates the reply beyond vague "balance both sides" talk.',
            },
            {
              phrase: 'acting as box-ticking paperwork',
              tag: 'pr',
              note: 'Firm stress on "box-ticking" lands a natural, sceptical critique of token consultations.',
            },
          ],
          phrases: [
            { phrase: 'rubber-stamp', note: 'Approve a proposal automatically without real scrutiny.' },
            { phrase: 'brownfield sites', note: 'Previously built-on industrial or urban land ready for reuse.' },
            { phrase: 'box-ticking paperwork', note: 'Reports done merely to satisfy a formality rather than guide action.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p3-art',
    theme: 'Public Art Funding & Creativity in Schools',
    questions: [
      {
        id: 'p3-art-q1',
        question: 'When city budgets are tight, should councils still spend money on public art and cultural spaces?',
        thinkingMove: 'Address fiscal objection -> show civic & economic return -> example -> proportional limit',
        model: {
          audioId: 'sp3-08-q1',
          text: "Nobody would argue for commissioning pricey sculptures while hospitals or basic water pipes are failing, yet treating culture as an optional frill is short-sighted too. Modest investment in free libraries, neighbourhood murals, and outdoor performance spaces pays back in civic pride, foot traffic for nearby shops, and everyday mental wellbeing. Consider how a rundown canal basin often comes alive once a community arts centre opens its doors. As long as spending stays transparent and reaches working neighbourhoods rather than only prestige city-centre venues, it's money well spent.",
          annotations: [
            {
              phrase: 'treating culture as an optional frill is short-sighted too',
              tag: 'lr',
              note: 'Natural spoken noun "frill" captures the misconception cleanly without academic jargon.',
            },
            {
              phrase: 'civic pride, foot traffic for nearby shops, and everyday mental wellbeing',
              tag: 'pr',
              note: 'Three-part spoken rhythm lays out social, economic, and health returns clearly.',
            },
            {
              phrase: 'As long as spending stays transparent and reaches working neighbourhoods',
              tag: 'gra',
              note: 'Conditional qualifier introduces fairness and accountability effortlessly.',
            },
          ],
          phrases: [
            { phrase: 'an optional frill', note: 'A decorative extra seen as unnecessary during tight budgets.' },
            { phrase: 'foot traffic', note: 'Everyday visitors walking past and supporting local businesses.' },
            { phrase: 'prestige venues', note: 'High-profile flagship institutions mainly serving central districts.' },
          ],
        },
      },
      {
        id: 'p3-art-q2',
        question: 'Why do many schools cut back on art, music, and drama as students approach major exams?',
        thinkingMove: 'Point to measurement incentives -> show hidden cognitive cost -> example -> balanced view',
        model: {
          audioId: 'sp3-08-q2',
          text: "It mostly boils down to what league tables can measure easily. Maths scores and science grades turn neatly into percentages that schools can showcase to parents and ministries, whereas creative confidence is far harder to grade on a spreadsheet. So once exams loom, creative periods are the first thing squeezed off the timetable. That's a real pity, because subjects like drama, design, and music train patience, collaboration, and comfort with ambiguity. Even students aiming for engineering or medicine end up stronger problem-solvers when they keep a creative outlet alive.",
          annotations: [
            {
              phrase: 'It mostly boils down to what league tables can measure easily.',
              tag: 'fc',
              note: 'Crisp spoken idiom "boils down to" immediately identifies the structural root cause.',
            },
            {
              phrase: 'the first thing squeezed off the timetable',
              tag: 'lr',
              note: 'Vivid everyday passive phrasing mirrors how school schedules actually get compressed.',
            },
            {
              phrase: 'comfort with ambiguity',
              tag: 'lr',
              note: 'Precise, thoughtful phrase naming a key workplace skill that rigid tests rarely teach.',
            },
          ],
          phrases: [
            { phrase: 'boils down to', note: 'Reduces fundamentally to one core cause.' },
            { phrase: 'squeezed off the timetable', note: 'Pushed out of the weekly schedule due to competing demands.' },
            { phrase: 'comfort with ambiguity', note: 'Ability to work calmly when there is no single fixed answer.' },
          ],
        },
      },
      {
        id: 'p3-art-q3',
        question: 'How might generative AI tools affect the value people place on human-made art and craft?',
        thinkingMove: 'Predict split market -> explain friction & story mechanism -> example -> nuance',
        model: {
          audioId: 'sp3-08-q3',
          text: "Interestingly, I think it could split the market into two very different worlds. For quick commercial visuals like stock banners or rough mock-ups, automated tools will obviously absorb huge amounts of routine work. Paradoxically, though, the flood of instant, frictionless imagery might make genuinely handmade work feel even more precious. People don't buy a hand-thrown ceramic mug or attend a live acoustic gig purely for flawless output; they care about the human intention and slight imperfections behind it. Provenance and personal story will probably matter more than ever.",
          annotations: [
            {
              phrase: 'Paradoxically, though,',
              tag: 'pr',
              note: 'Deliberate pause after "Paradoxically, though" highlights the counter-intuitive shift in value.',
            },
            {
              phrase: 'the flood of instant, frictionless imagery',
              tag: 'lr',
              note: 'Exact descriptive pairing ("instant, frictionless") captures what distinguishes AI output from craft.',
            },
            {
              phrase: 'they care about the human intention and slight imperfections behind it',
              tag: 'fc',
              note: 'Clear, human insight closes the thought smoothly without technophobia or hype.',
            },
          ],
          phrases: [
            { phrase: 'split the market', note: 'Divide an industry sharply into two distinct segments.' },
            { phrase: 'frictionless imagery', note: 'Pictures generated effortlessly in seconds without physical craft.' },
            { phrase: 'provenance and personal story', note: 'Where an object came from and the human maker behind it.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p3-ambition',
    theme: 'Youth Ambition & Changing Careers',
    questions: [
      {
        id: 'p3-ambition-q1',
        question: 'Why do so few adults end up doing the exact job they dreamed of as children?',
        thinkingMove: 'Normalise the gap -> explain discovery & exposure -> example -> positive reframe',
        model: {
          audioId: 'sp3-09-q1',
          text: "Mainly because children only know about a tiny slice of the working world, usually visible jobs like pilots, vets, firefighters, or athletes. Nobody grows up at nine dreaming of becoming a supply-chain analyst or an accessibility designer, simply because they've never heard those roles exist. As you get older, you also discover what kind of daily rhythm actually suits your temperament, not just which title sounds glamorous. That shift isn't a sign of giving up; more often, people carry the core spark of a childhood dream into a far better-fitting adult niche.",
          annotations: [
            {
              phrase: 'only know about a tiny slice of the working world,',
              tag: 'lr',
              note: 'Clear, vivid metaphor explains why early ambitions cluster around visible jobs.',
            },
            {
              phrase: 'Nobody grows up at nine dreaming of becoming a supply-chain analyst',
              tag: 'fc',
              note: 'Light, relatable humour makes the abstract point instantly convincing.',
            },
            {
              phrase: 'carry the core spark of a childhood dream into a far better-fitting adult niche',
              tag: 'gra',
              note: 'Smooth concluding contrast with compound modifier "better-fitting" reframes change positively.',
            },
          ],
          phrases: [
            { phrase: 'a tiny slice of', note: 'A very narrow fraction of a much larger reality.' },
            { phrase: 'suits your temperament', note: 'Matches your natural personality and energy style.' },
            { phrase: 'a better-fitting niche', note: 'A specialised role that aligns closely with your strengths.' },
          ],
        },
      },
      {
        id: 'p3-ambition-q2',
        question: 'Is switching careers two or three times during adulthood becoming the new normal?',
        thinkingMove: 'Confirm structural shift -> link longevity & industry change -> example -> note support needed',
        model: {
          audioId: 'sp3-09-q2',
          text: "It really does look that way. People are living and working far longer than their grandparents did, while entire industries can reinvent themselves within a single decade. Expecting a nineteen-year-old to pick one occupation that stays rewarding for forty-five years was always a stretch. Nowadays, you regularly meet former teachers moving into user research or journalists retraining in data analysis, carrying strong communication habits across fields. For that flexibility to stay fair, though, societies need affordable mid-career training rather than making retraining a luxury only wealthy households can afford.",
          annotations: [
            {
              phrase: 'was always a stretch',
              tag: 'lr',
              note: 'Natural spoken understatement meaning was always an unrealistic expectation.',
            },
            {
              phrase: 'carrying strong communication habits across fields',
              tag: 'gra',
              note: 'Participle phrase highlights transferable skills smoothly without clunky listing.',
            },
            {
              phrase: 'For that flexibility to stay fair, though,',
              tag: 'pr',
              note: 'Clear pausing around "though" pivots naturally from trend observation to social equity.',
            },
          ],
          phrases: [
            { phrase: 'reinvent themselves', note: 'Transform completely in response to new technology or demand.' },
            { phrase: 'was always a stretch', note: 'Was never a very realistic assumption.' },
            { phrase: 'mid-career training', note: 'Structured reskilling aimed at experienced working adults.' },
          ],
        },
      },
      {
        id: 'p3-ambition-q3',
        question: 'How does parental pressure shape the career choices young people make?',
        thinkingMove: 'Acknowledge protective motive -> trace unintended strain -> example -> balanced dynamic',
        model: {
          audioId: 'sp3-09-q3',
          text: "Most parental pressure comes from genuine care rather than control: parents remember tough economic spells and naturally steer their children toward secure, respected professions. The snag is that pushing too hard toward medicine, law, or engineering can leave young adults measuring success entirely through someone else's checklist. I've seen plenty of talented graduates burn out by twenty-eight in prestigious jobs they never actually chose for themselves. The healthiest families stay candid about financial realities while still letting young adults test their own footing and own the outcome.",
          annotations: [
            {
              phrase: 'comes from genuine care rather than control:',
              tag: 'fc',
              note: 'Empathetic opening avoids caricature and shows balanced Band 9 reasoning.',
            },
            {
              phrase: "measuring success entirely through someone else's checklist",
              tag: 'lr',
              note: 'Clear, natural phrasing captures borrowed ambition vividly.',
            },
            {
              phrase: 'test their own footing and own the outcome',
              tag: 'pr',
              note: 'Tight rhythmic pairing ("test their own footing" / "own the outcome") closes with memorable poise.',
            },
          ],
          phrases: [
            { phrase: 'tough economic spells', note: 'Periods of financial uncertainty or downturn.' },
            { phrase: 'burn out', note: 'Become deeply exhausted from sustained, unrewarding stress.' },
            { phrase: 'test their own footing', note: 'Explore independence and learn their own balance.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p3-growth',
    theme: 'Personal Growth & Stepping Beyond Comfort Zones',
    questions: [
      {
        id: 'p3-growth-q1',
        question: 'Why do many adults become more reluctant to try completely unfamiliar skills as they get older?',
        thinkingMove: 'Identify ego barrier -> explain competence-trap mechanism -> example -> hopeful note',
        model: {
          audioId: 'sp3-10-q1',
          text: "A big reason is that once you're competent at your job and daily routines, feeling clumsy again stings your pride. Children expect to wobble on a bicycle or mispronounce new words, because being a beginner is simply their default state. Adults, by contrast, get used to looking capable, so signing up for a beginner dance class or learning a fresh instrument feels strangely exposing. Add tight schedules on top, and most people stick to hobbies they already know they won't embarrass themselves in, which quietly shrinks their world over time.",
          annotations: [
            {
              phrase: 'feeling clumsy again stings your pride',
              tag: 'lr',
              note: 'Direct, vivid everyday language explaining adult hesitation without dry psychological labels.',
            },
            {
              phrase: 'being a beginner is simply their default state',
              tag: 'fc',
              note: 'Crisp insight contrasting childhood learning norms with adult self-consciousness.',
            },
            {
              phrase: 'which quietly shrinks their world over time',
              tag: 'gra',
              note: 'Sentential relative clause ("which...") sums up the long-term consequence gracefully.',
            },
          ],
          phrases: [
            { phrase: 'stings your pride', note: 'Hurts your ego or sense of competence.' },
            { phrase: 'default state', note: 'Normal baseline condition you take for granted.' },
            { phrase: 'strangely exposing', note: 'Uncomfortably vulnerable to being seen making mistakes.' },
          ],
        },
      },
      {
        id: 'p3-growth-q2',
        question: 'Does pushing yourself into uncomfortable situations always lead to personal growth?',
        thinkingMove: 'Reject extreme slogan -> distinguish healthy stretch vs overwhelm -> example -> wrap-up',
        model: {
          audioId: 'sp3-10-q2',
          text: "Not automatically, no. Popular self-help slogans make it sound as though sheer discomfort magically builds character, yet there's a huge line between a healthy stretch and genuine overwhelm. Growth happens when a challenge makes you slightly nervous while you still have enough support and skill to adapt, like chairing a small team meeting before addressing a whole conference. Throwing someone straight into the deep end without preparation often just reinforces fear instead of confidence. Steady, repeatable steps almost always beat dramatic sink-or-swim stunts.",
          annotations: [
            {
              phrase: 'make it sound as though sheer discomfort magically builds character,',
              tag: 'gra',
              note: 'Natural "as though" comparative clause critiques shallow advice effortlessly.',
            },
            {
              phrase: 'a huge line between a healthy stretch and genuine overwhelm',
              tag: 'pr',
              note: 'Clear contrasting stress on "healthy stretch" and "genuine overwhelm" defines the core distinction.',
            },
            {
              phrase: 'Steady, repeatable steps almost always beat dramatic sink-or-swim stunts.',
              tag: 'lr',
              note: 'Punchy, idiomatic closing principle summarises the practical takeaway.',
            },
          ],
          phrases: [
            { phrase: 'a healthy stretch', note: 'A manageable challenge just beyond current comfort.' },
            { phrase: 'into the deep end', note: 'Straight into a demanding task without gradual preparation.' },
            { phrase: 'sink-or-swim stunts', note: 'Extreme, unsupported tests where failure is harsh.' },
          ],
        },
      },
      {
        id: 'p3-growth-q3',
        question: 'How can workplaces or communities encourage people to take healthy creative risks without fear of embarrassment?',
        thinkingMove: 'Pinpoint culture driver -> describe leader & design habits -> example -> practical caveat',
        model: {
          audioId: 'sp3-10-q3',
          text: "Culture starts with how small failures are treated when nobody's job is on the line. If leaders openly talk through their own early missteps instead of pretending every project ran smoothly, junior colleagues realise curiosity isn't punished. At a neighbourhood level, low-stakes spaces like drop-in repair cafes, open-mic nights, or no-audition sports clubs remove the pressure to perform like a semi-professional on day one. Of course, psychological safety doesn't mean lowering standards altogether; it simply separates honest learning mistakes from careless work.",
          annotations: [
            {
              phrase: "when nobody's job is on the line",
              tag: 'lr',
              note: 'Idiomatic spoken expression setting the exact low-stakes context where learning thrives.',
            },
            {
              phrase: 'drop-in repair cafes, open-mic nights, or no-audition sports clubs',
              tag: 'fc',
              note: 'Concrete everyday community examples keep an abstract question grounded and believable.',
            },
            {
              phrase: "doesn't mean lowering standards altogether; it simply separates honest learning mistakes from careless work",
              tag: 'gra',
              note: 'Sharp closing clarification shows mature nuance about accountability alongside safety.',
            },
          ],
          phrases: [
            { phrase: 'on the line', note: 'At serious risk of being lost.' },
            { phrase: 'low-stakes spaces', note: 'Welcoming settings where mistakes carry no harsh penalty.' },
            { phrase: 'honest learning mistakes', note: 'Errors made while genuinely stretching into something new.' },
          ],
        },
      },
    ],
  },
]
