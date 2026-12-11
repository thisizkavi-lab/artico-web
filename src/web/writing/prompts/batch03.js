// Batch 3 Writing Lab prompt details:
// t03 (Family, Friendship & Human Connection - 15 prompts)
// t12 (Personal & Practical Letters - 23 prompts, including 10 practical correspondence guides)
// Total: 38 prompts.

export const BATCH_03_PROMPTS = {
  'c03-001': {
    id: 'c03-001',
    intro: 'Every family runs on its own mix of affection, habits, and quiet friction. Instead of listing relatives like a roster, try zooming in on how people actually treat one another on an ordinary day.',
    jaIntro: 'どの家族にも、独自の愛情表現や習慣、ささやかなすれ違いがあります。名簿のように人数を並べるのではなく、普段のやり取りに目を向けて書いてみましょう。',
    styles: ['Personal', 'Reflective', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Closeness & Everyday Affection',
          jaTheme: '親密さと日常の愛情表現',
          items: [
            {
              term: 'close-knit',
              pos: 'adj',
              depth: 'core',
              meaning: 'Connected by strong loyalty, shared habits, and regular contact.',
              example: 'Even though we live in three different time zones, we remain a close-knit family.',
            },
            {
              term: 'confide in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Trust someone enough to share private worries or honest feelings.',
              example: 'When work overwhelms me, my younger sister is still the first person I confide in.',
            },
            {
              term: 'show up for',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Be reliably present when someone genuinely needs support.',
              example: 'We do not talk every day, yet everyone shows up for one another when something matters.',
            },
            {
              term: 'unspoken warmth',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Affection expressed through small actions rather than explicit speeches.',
              example: 'In my father\'s house, unspoken warmth looks like sliced fruit left quietly beside your desk.',
            },
            {
              term: 'carry quiet pride',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Feel deep, understated admiration for someone without bragging loudly.',
              example: 'My mother carries quiet pride in how patiently my brother built his bakery from scratch.',
            },
          ],
        },
        {
          theme: 'Friction, Roles & Boundaries',
          jaTheme: '摩擦・役割・距離感',
          items: [
            {
              term: 'peacemaker',
              pos: 'noun',
              depth: 'core',
              meaning: 'The person who calms arguments and softens tension in a group.',
              example: 'As the middle child, I naturally slipped into the role of family peacemaker.',
            },
            {
              term: 'butt heads',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Disagree sharply because two people share strong wills or clashing habits.',
              example: 'My dad and I butt heads mostly because we inherited the exact same stubborn streak.',
            },
            {
              term: 'walk on eggshells',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Act or speak very carefully to avoid upsetting someone sensitive.',
              example: 'During holiday dinners, we used to walk on eggshells whenever money came up.',
            },
            {
              term: 'shoulder responsibility',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Quietly take on a heavy practical or emotional duty for the household.',
              example: 'After my father retired, my older sister began to shoulder responsibility for family appointments.',
            },
            {
              term: 'draw a line',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Set a clear boundary about what behavior or involvement you will accept.',
              example: 'Moving into my own apartment taught me how to draw a gentle line without starting a fight.',
            },
          ],
        },
        {
          theme: 'How Bonds Shift With Time',
          jaTheme: '時間とともに変わる関係',
          items: [
            {
              term: 'mellow out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Become calmer, gentler, and less quick to judge as years pass.',
              example: 'My father has mellowed out considerably since retiring and listens far more than he used to.',
            },
            {
              term: 'grow apart',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually lose closeness as lives move in different directions.',
              example: 'My cousins and I grew apart in our twenties because of busy schedules rather than conflict.',
            },
            {
              term: 'tease affectionately',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Joke playfully in a way that signals fondness rather than cruelty.',
              example: 'My uncles still tease me affectionately about the summer I tried to cut my own hair.',
            },
            {
              term: 'find a new footing',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Discover a healthier, more balanced way to relate after life changes.',
              example: 'Once I stopped asking permission for every adult choice, my parents and I found a new footing.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Without fanfare, announcement, or dramatic display.',
              example: 'She quietly paid off my lab fees and never mentioned it again.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On the surface, my family might seem ___, but in private ___',
          note: 'Contrasts an outward impression with the warmer or more complex reality inside the home.',
        },
        {
          frame: 'Our affection rarely sounds like ___; instead, it shows up when ___',
          note: 'Moves from abstract praise into concrete, observable family habits.',
        },
        {
          frame: 'Growing up, I saw [person] as ___; only later did I realize ___',
          note: 'Traces how your understanding of a relative matured as you got older.',
        },
      ],
      distinctions: [
        {
          pair: 'close-knit vs. overbearing',
          difference: 'Close-knit describes mutual warmth and chosen loyalty; overbearing describes heavy-handed involvement that crowds out independence.',
        },
        {
          pair: 'distant vs. estranged',
          difference: 'Distant can simply mean reserved or out of touch; estranged signals a serious, lasting break where regular contact has ended.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'Household atmosphere',
          prompt: 'If a guest spent one ordinary evening in your family\'s kitchen or living room, what sound, habit, or mood would they notice first?',
        },
        {
          id: 'w2',
          label: 'Informal roles',
          prompt: 'Who usually plays the planner, the joker, the quiet listener, or the peacemaker in your family, and where do you fit?',
        },
        {
          id: 'w3',
          label: 'Affection in action',
          prompt: 'Name two small, concrete ways members of your family show care (or handle mild conflict) without saying big speeches.',
        },
        {
          id: 'w4',
          label: 'Shift over time',
          prompt: 'How has one relationship inside your family changed since you were a child, and what caused that change?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Quiet Care in an Ordinary Week',
        text: 'My family is small, just my parents, my younger brother, and me, and none of us are very loud about our feelings. We rarely give big speeches or say sentimental things at the dinner table. Still, we are a close-knit group in quieter ways.\n\nMy mother shows care through food. Whenever I visit, she sends me home with labeled containers of soup and an extra bag of fruit I did not ask for. My father talks less, yet he always checks my tires before a long drive and texts me to make sure I arrived safely. My brother and I used to argue over everything as teenagers, especially who had to wash the dishes. Now he is the person I call first when I need honest advice. We are not a dramatic family, but we reliably show up for one another.',
        craftNote: 'Replaces vague praise like "my family is kind" with three concrete habits: labeled soup, checking tires, and calling a brother for advice.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'A Loud Kitchen and a Firm Treaty',
        text: 'If you walked into my family\'s kitchen on a Sunday afternoon, you might assume an argument was halfway through. In reality, that is just our normal volume when five people try to cook one meal in a room built for two. My parents and my two sisters all have strong opinions about garlic, timing, and the proper way to load a dishwasher, so we butt heads constantly over tiny details.\n\nOver the years, everyone fell into a predictable role. My older sister runs the stove like an impatient head chef, my dad offers commentary from the doorway without picking up a knife, and my mom plays peacemaker by quietly handing everyone a glass of iced tea. For a long time, I used to walk on eggshells when the teasing got sharp, taking every joke too personally. Moving out changed that. Once I got some breathing room, I realized the teasing was actually our clumsy version of affection. We still talk over each other and debate nonsense for an hour, but underneath the noise, nobody stays angry past dessert.',
        craftNote: 'Drops the reader directly into a lively Sunday scene and uses a crisp three-word turning sentence ("Moving out changed that.") to shift perspective.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Learning Each Other Again as Adults',
        text: 'Families rarely stay the shape they were in childhood, though it took me until my late twenties to accept that. Growing up, I imagined my parents as fixed figures: my father steady and impenetrable, my mother endlessly patient, holding the household together without ever seeming tired. Between my brother and me sat a polite distance that neither of us quite knew how to cross. We were never estranged, only busy becoming very different people under the same roof.\n\nWhat shifted our relationships was not a single dramatic conversation, but a series of small, ordinary fractures: my father\'s knee surgery, my brother\'s sudden move abroad, and the quiet year my mother finally admitted she hated hosting big holiday dinners. Seeing my parents as finite, slightly fallible adults felt unsettling at first. Yet that honesty stripped away the unspoken rules that used to keep our conversations shallow.\n\nToday, we relate on much more equal footing. My father has mellowed out enough to ask for help without disguising it as a favor, and my brother and I trade voice memos every Sunday night that wander from rent prices to old memories we remember differently. We are still imperfect at saying what we mean directly, but we have traded the neat roles of childhood for something looser, more candid, and far easier to breathe inside.',
        craftNote: 'Builds a three-stage emotional arc from rigid childhood roles, through ordinary disruptions, to looser adult reciprocity without melodrama.',
      },
    ],
  },

  'c03-002': {
    id: 'c03-002',
    intro: 'Relationships with parents and siblings carry decades of shared history, which means warmth and irritation often sit right beside each other. You can explore both ties, or focus on the one that feels most revealing right now.',
    jaIntro: '親やきょうだいとの関係には長い歳月が積み重なっているため、安心感ともどかしさが隣り合わせになりがちです。両方を比べても、いま印象深い一方に絞って書いても構いません。',
    styles: ['Personal', 'Reflective', 'Narrative'],
    lexicon: {
      groups: [
        {
          theme: 'Navigating Parental Ties',
          jaTheme: '親との関係と自立',
          items: [
            {
              term: 'see eye to eye',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Agree fully or share the same viewpoint on an issue.',
              example: 'My mother and I rarely see eye to eye on career risk, yet she still respects my choices.',
            },
            {
              term: 'outgrow',
              pos: 'verb',
              depth: 'core',
              meaning: 'Move past an earlier stage, role, or pattern as you mature.',
              example: 'It took several years for my dad to accept that I had outgrown needing daily reminders.',
            },
            {
              term: 'unsolicited advice',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Suggestions offered when the listener did not ask for them.',
              example: 'I had to learn that my father\'s unsolicited advice is usually his awkward way of worrying.',
            },
            {
              term: 'protective instinct',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A strong automatic urge to shield someone from harm or disappointment.',
              example: 'Even now that I am thirty, my mom\'s protective instinct kicks in the moment I catch a cold.',
            },
            {
              term: 'equal footing',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A balanced relationship where both people treat each other as peers.',
              example: 'Cooking dinner for my parents at my own place finally put us on equal footing.',
            },
          ],
        },
        {
          theme: 'Sibling Rivalries & Alliances',
          jaTheme: 'きょうだいの競争と連帯',
          items: [
            {
              term: 'sibling rivalry',
              pos: 'noun',
              depth: 'core',
              meaning: 'Ongoing competition between brothers or sisters for attention or achievement.',
              example: 'Our childhood sibling rivalry faded the moment we stopped living in the same hallway.',
            },
            {
              term: 'have each other\'s back',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Defend and support one another loyally, especially under pressure.',
              example: 'We argue over petty things, but when outsiders criticize either of us, we always have each other\'s back.',
            },
            {
              term: 'bicker',
              pos: 'verb',
              depth: 'core',
              meaning: 'Argue lightly and repeatedly about minor, unimportant issues.',
              example: 'My brother and I can still bicker for twenty minutes over who gets the front passenger seat.',
            },
            {
              term: 'shared shorthand',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Private jokes, looks, or references that need no explanation between insiders.',
              example: 'Growing up in the same house left us with a shared shorthand that confuses our partners.',
            },
            {
              term: 'only child',
              pos: 'noun',
              depth: 'core',
              meaning: 'A person raised without brothers or sisters.',
              example: 'As an only child, I spent a lot of time talking directly with adults and inventing my own company.',
            },
          ],
        },
        {
          theme: 'Distance, Honesty & Maturity',
          jaTheme: '距離感・率直さ・成熟',
          items: [
            {
              term: 'check in on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Call, text, or visit briefly to make sure someone is doing well.',
              example: 'I call my parents every Sunday evening to check in on them and hear neighborhood news.',
            },
            {
              term: 'patiently',
              pos: 'adv',
              depth: 'core',
              meaning: 'In a calm, steady manner without rushing or showing frustration.',
              example: 'My sister listened patiently while I talked myself out of a bad job offer.',
            },
            {
              term: 'bridge a divide',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Reduce a gap in temperament, values, or life experience.',
              example: 'Taking a weekend road trip together helped bridge a divide that had lingered since college.',
            },
            {
              term: 'hold space for',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Listen attentively without trying to fix, judge, or control the other person.',
              example: 'My dad struggles to hold space for sadness without immediately offering a checklist.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'With my [parents / sister], closeness looks less like ___ and more like ___',
          note: 'Defines the real texture of a relationship rather than comparing it to an idealized movie family.',
        },
        {
          frame: 'As kids, we ___; now that we are adults, ___',
          note: 'Sets up a crisp before-and-after contrast for sibling or parent dynamics.',
        },
        {
          frame: 'We do not always agree on ___, yet ___',
          note: 'Holds honest difference and real loyalty in the same sentence.',
        },
      ],
      distinctions: [
        {
          pair: 'bicker vs. feud',
          difference: 'Bickering is minor, everyday back-and-forth over small annoyances; feuding implies deep resentment and prolonged hostility.',
        },
        {
          pair: 'independent vs. detached',
          difference: 'Independent means making your own choices while staying caring; detached implies emotional coldness or withdrawal.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'Parent rhythm',
          prompt: 'How often and in what way do you connect with your parents now (short texts, long calls, practical favors, quiet visits)?',
        },
        {
          id: 'w2',
          label: 'Sibling contrast (or only-child view)',
          prompt: 'If you have siblings, how do your personalities clash or complement each other? If you are an only child, how did that shape your tie with your parents?',
        },
        {
          id: 'w3',
          label: 'One honest tension',
          prompt: 'What is one recurring topic or habit where you and a parent or sibling still have to be patient with one another?',
        },
        {
          id: 'w4',
          label: 'Adult perspective',
          prompt: 'What do you appreciate about your parents or siblings today that you could not see clearly five or ten years ago?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Two Very Different Kinds of Support',
        text: 'My relationships with my parents and my older sister feel very different, even though we are all close. With my parents, our routine is steady and practical. I call them every Sunday night, and we talk about work, weather, and what they cooked that week. Sometimes my mom still offers unsolicited advice about saving money or sleeping earlier, which used to annoy me. Now I realize she simply wants to know I am safe.\n\nWith my sister, things are lighter and more direct. We used to bicker constantly over clothes and bathroom time when we shared a room. Today she is the one I text when something strange happens at work or when I need a blunt second opinion. My parents give me stability, while my sister gives me honesty and laughter, and I rely on both.',
        craftNote: 'Uses clear structure (paragraph one on parents, paragraph two on a sister) to contrast two distinct roles in adult life.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Growing Into Better Terms',
        text: 'If I am honest, getting along with my father took practice. Throughout high school, we rarely saw eye to eye. He measured care through rules and schedules, while I treated every suggestion like a challenge to my independence. Our conversations often ended with both of us staring quietly at our plates. Moving to another city for work gave us the space we needed. Without daily friction, we slowly discovered we actually enjoy talking about history, baseball, and old neighborhood restaurants.\n\nBecause I am an only child, I never had a sibling to share the spotlight or absorb my parents\' attention. Growing up, I sometimes wished for a brother to trade jokes with in the back seat. Looking back, though, being an only child taught me how to sit comfortably with my parents as individuals rather than just authority figures. Our bond is not effortless, yet it feels genuinely earned.',
        craftNote: 'Addresses the prompt\'s "if you have any" clause naturally from an only-child perspective and tracks an honest shift from teenage friction to adult respect.',
      },
      {
        depth: 'Advanced',
        angle: 'Wry & Observational',
        title: 'Shared History, Separate Maps',
        text: 'One of the oddest discoveries of adulthood is realizing that you and your sibling did not quite grow up in the same family, even though you slept ten feet apart. My younger brother remembers our parents as relaxed and generous; I remember the stricter earlier version who hovered over report cards and curfew clocks. Whenever we compare childhood stories at Thanksgiving, we sound like two witnesses describing different houses.\n\nThat difference used to fuel a quiet sibling rivalry, especially when I felt stuck playing the responsible eldest while he coasted on charm. Time has softened most of that scorekeeping. These days, our shared shorthand kicks in the moment we walk into our parents\' hallway: one raised eyebrow across the room can translate an entire paragraph of affection and exasperation. Meanwhile, my parents have gradually let go of managing our choices, though my mother\'s protective instinct still surfaces whenever either of us drives home in snow. We do not live identical lives or hold identical opinions, yet we keep circling back to the same table with more patience than we had ten years ago.',
        craftNote: 'Opens with a sharp psychological insight about birth order and closes by tying sibling shorthand and parental instinct into one cohesive family portrait.',
      },
    ],
  },

  'c03-003': {
    id: 'c03-003',
    intro: 'A favorite family activity does not have to be an expensive vacation. Sometimes the real magic lives in a modest ritual like cooking, card games, road trips, or walking the dog together after dinner.',
    jaIntro: '家族と過ごす好きな時間は、豪華な旅行である必要はありません。料理やトランプ、ドライブ、食後の散歩など、ささやかな恒例行事にこそ家族らしさが表れます。',
    styles: ['Personal', 'Descriptive', 'Narrative'],
    lexicon: {
      groups: [
        {
          theme: 'Rituals & Shared Traditions',
          jaTheme: '恒例行事とささやかな習慣',
          items: [
            {
              term: 'ritual',
              pos: 'noun',
              depth: 'core',
              meaning: 'A meaningful activity repeated regularly in a familiar way.',
              example: 'Making pancakes together on rainy Saturdays became our favorite weekend ritual.',
            },
            {
              term: 'look forward to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Feel happy anticipation about something coming up.',
              example: 'Even the busiest cousins look forward to our autumn apple-picking trip.',
            },
            {
              term: 'pitch in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Join in and help with part of a shared task.',
              example: 'Holiday cooking goes smoothly because everyone pitches in without being asked.',
            },
            {
              term: 'unhurried pace',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A relaxed rhythm free from rushing or watching the clock.',
              example: 'What I love most about Sunday walks with my parents is the unhurried pace.',
            },
            {
              term: 'pick up where we left off',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Resume an easy, familiar closeness right away after time apart.',
              example: 'The minute the board game comes out, we pick up where we left off.',
            },
          ],
        },
        {
          theme: 'Atmosphere & Sensory Moments',
          jaTheme: 'その場の空気と五感の記憶',
          items: [
            {
              term: 'lively',
              pos: 'adj',
              depth: 'core',
              meaning: 'Full of cheerful energy, movement, and conversation.',
              example: 'Our card table gets lively once my aunt starts keeping score.',
            },
            {
              term: 'friendly rivalry',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Playful competition that adds fun without real bitterness.',
              example: 'A friendly rivalry over Scrabble keeps three generations laughing past midnight.',
            },
            {
              term: 'simmer',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Cook gently just below boiling, filling a room with aroma.',
              example: 'While the broth simmers on the back burner, we trade stories from the past month.',
            },
            {
              term: 'unplug',
              pos: 'verb',
              depth: 'core',
              meaning: 'Step away from phones, screens, and work notifications to be present.',
              example: 'Driving up to the lake forces all of us to unplug for two full days.',
            },
          ],
        },
        {
          theme: 'Why the Activity Matters',
          jaTheme: 'その時間が大切な理由',
          items: [
            {
              term: 'let our guard down',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Relax and stop worrying about appearing polished or formal.',
              example: 'Cooking side by side makes it easier for everyone to let our guard down and talk honestly.',
            },
            {
              term: 'side by side',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Working or walking next to each other, often making conversation easier.',
              example: 'My dad opens up most when we are weeding the garden side by side.',
            },
            {
              term: 'grounding',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Steadying and reassuring when regular life feels hectic.',
              example: 'Folding dumplings at the kitchen table feels deeply grounding after a chaotic week.',
            },
            {
              term: 'effortlessly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Naturally and smoothly without forced conversation.',
              example: 'When our hands are busy chopping vegetables, conversation flows effortlessly.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On paper, [activity] sounds ordinary, yet for us it is ___',
          note: 'Elevates a modest habit by explaining the emotional weight it holds.',
        },
        {
          frame: 'Once [concrete trigger happens], everyone falls into ___',
          note: 'Captures the instant a gathering shifts into its familiar rhythm.',
        },
        {
          frame: 'Because our hands are busy with ___, conversation turns to ___',
          note: 'Highlights why shared activities often produce better talk than formal sit-downs.',
        },
      ],
      distinctions: [
        {
          pair: 'routine vs. ritual',
          difference: 'A routine is a practical habit done for efficiency (taking out the trash); a ritual carries emotional meaning and deliberate togetherness.',
        },
        {
          pair: 'competitive vs. cutthroat',
          difference: 'Competitive can stay warm and energetic during family games; cutthroat suggests ruthless determination to win at everyone else\'s expense.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'The activity itself',
          prompt: 'What specific activity do you love doing with your family, and when does it usually happen?',
        },
        {
          id: 'w2',
          label: 'Sensory snapshot',
          prompt: 'Name two sounds, smells, or small physical details that instantly belong to this activity.',
        },
        {
          id: 'w3',
          label: 'How people act differently',
          prompt: 'How do your relatives act during this time compared to a normal busy weekday?',
        },
        {
          id: 'w4',
          label: 'The deeper draw',
          prompt: 'Why does this particular habit bring you closer than simply sitting across a restaurant table?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Sunday Morning Farmers Market',
        text: 'My favorite activity with my family is going to our neighborhood farmers market on Sunday mornings. We meet near the coffee stand around nine o\'clock, before the crowds get too heavy, and walk slowly from stall to stall.\n\nEach person has an unofficial job. My mother chooses fresh herbs and tomatoes, my dad chats with the baker about sourdough bread, and I carry the heavy canvas bags while sampling peaches. Because nobody is rushing to work or checking emails, the unhurried pace makes conversation feel easy. Afterward, we bring everything back to my parents\' kitchen and pitch in to make a simple lunch. It is an ordinary two-hour ritual, yet it leaves me feeling steadier for the entire week ahead.',
        craftNote: 'Gives each family member one small, memorable role so the walk feels lived-in rather than generic.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'The High-Stakes Card Table',
        text: 'Nothing brings out my family\'s true personalities faster than a worn deck of cards after holiday dinner. The dishes are barely stacked in the sink before my uncle clears the table, announces a "casual" round of hearts, and pulls out a notebook to track points like a tournament referee.\n\nWithin ten minutes, a friendly rivalry takes over the room. My grandmother looks sweet and distracted right up until she ruins someone\'s hand with a quiet smile. My younger brother narrates every play as if we are on television, while my dad insists he is only losing because of "terrible luck." Everyone puts their phones in the other room so nobody misses a turn. Even when we argue over a rule we made up in 2008, the laughter is loud and real, and for two hours nobody worries about Monday.',
        craftNote: 'Balances comedic characterization (grandmother\'s quiet ambush, uncle\'s tournament notebook) with warm affection underneath the jokes.',
      },
      {
        depth: 'Advanced',
        angle: 'Sensory & Descriptive',
        title: 'The Quiet Choreography of Folding Dumplings',
        text: 'On paper, making three hundred dumplings from scratch sounds less like leisure and more like an assembly line. Yet in my family, clearing the dining table on a cold December afternoon and dusting it with flour is the closest thing we have to a sacred ritual. A pot of ginger broth simmers gently in the kitchen, fogging the glass above the sink, while someone puts an old radio station on low in the background.\n\nWhat makes the afternoon precious is how effortlessly it strips away awkwardness. Sitting face-to-face over coffee can sometimes turn stiff, especially when months have passed between visits. Standing side by side with flour on our sleeves changes the temperature of the room. My father, who rarely talks about his childhood unprompted, suddenly remembers winter markets in his hometown while pinching neat crescents along the dough. My sister\'s dumplings always come out lopsided and overstuffed, which earns gentle teasing from my mother before they both laugh and hide the ugliest ones at the back of the tray.\n\nBy early evening, our backs ache slightly and the kitchen smells of scallions and sesame oil. We sit down to eat the first steaming batch straight from the pot, tired in the best possible way, reminded that closeness is often built through our hands long before it reaches our words.',
        craftNote: 'Anchors the piece in winter textures (flour, fogged window, scallion steam) and connects physical side-by-side work to emotional openness.',
      },
    ],
  },

  'x03-001': {
    id: 'x03-001',
    intro: 'Every household develops invisible bylaws: who sits where, what topics stay off-limits, or how different generations think about thrift, rest, or politeness. Naming one of these unspoken codes often reveals a great deal about your family\'s history.',
    jaIntro: 'どの家庭にも、明文化されていない暗黙のルールがあります。席順や触れにくい話題、節約や休息に対する世代間の考え方の違いなど、言葉にされなくても全員が知っている約束事を描いてみましょう。',
    styles: ['Reflective', 'Personal', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'Unwritten Household Codes',
          jaTheme: '家庭内の暗黙の了解',
          items: [
            {
              term: 'unwritten rule',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An accepted family guideline nobody officially stated but everyone follows.',
              example: 'There was an unwritten rule in our house that nobody turned on the TV before dinner was cleared.',
            },
            {
              term: 'take for granted',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Assume something is normal without noticing or questioning it.',
              example: 'I took our household rules for granted until a college roommate laughed at my habit of saving every glass jar.',
            },
            {
              term: 'second nature',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A habit practiced so long that you perform it automatically.',
              example: 'Texting "made it home" after leaving my parents\' driveway is second nature to all of us.',
            },
            {
              term: 'code of politeness',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An implicit set of manners showing respect and avoiding embarrassment.',
              example: 'Our family\'s code of politeness meant refusing a gift twice before finally accepting it.',
            },
            {
              term: 'quietly enforced',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Kept in place through subtle looks or habits rather than strict scolding.',
              example: 'The rule against wasting food was quietly enforced by my grandfather\'s raised eyebrow.',
            },
          ],
        },
        {
          theme: 'Generational Perspectives',
          jaTheme: '世代ごとの価値観の違い',
          items: [
            {
              term: 'generation gap',
              pos: 'noun',
              depth: 'core',
              meaning: 'A difference in attitudes, habits, or values between older and younger family members.',
              example: 'Our biggest generation gap shows up whenever we talk about switching jobs.',
            },
            {
              term: 'scarcity mindset',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A lasting habit of saving or worrying about running out, shaped by earlier hardship.',
              example: 'Understanding my grandmother\'s scarcity mindset helped me see her cupboard of plastic bags with tenderness.',
            },
            {
              term: 'frugality',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Careful, resourceful use of money and materials without waste.',
              example: 'What looked like stubborn frugality to me at sixteen turned out to be how my parents built security.',
            },
            {
              term: 'work ethic',
              pos: 'noun',
              depth: 'core',
              meaning: 'A belief in diligence, reliability, and taking pride in effort.',
              example: 'My parents\' work ethic made resting on a weekday afternoon feel vaguely suspicious.',
            },
          ],
        },
        {
          theme: 'Questioning & Translating Habits',
          jaTheme: '習慣を見つめ直す',
          items: [
            {
              term: 'hand down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Pass a custom, belief, or object from one generation to the next.',
              example: 'Some family habits are handed down with pride, while others linger without anyone noticing.',
            },
            {
              term: 'push back against',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gently or firmly resist an expectation that no longer fits you.',
              example: 'My generation tends to push back against the idea that burnout proves dedication.',
            },
            {
              term: 'with hindsight',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'With the clearer understanding that comes only after time has passed.',
              example: 'With hindsight, my dad\'s insistence on arriving thirty minutes early came from anxiety, not control.',
            },
            {
              term: 'gently',
              pos: 'adv',
              depth: 'core',
              meaning: 'With care and softness so no one feels dismissed.',
              example: 'We gently tease my mom about keeping twenty years of rubber bands in one drawer.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Nobody ever posted a sign saying ___, yet everyone knew ___',
          note: 'A lively, natural way to introduce an unspoken household rule.',
        },
        {
          frame: 'To my parents\' generation, ___ means ___; to mine, it often feels like ___',
          note: 'Frames a generational divide fairly without mocking either side.',
        },
        {
          frame: 'I did not even realize how unusual this was until ___',
          note: 'Uses an outsider\'s reaction to spotlight a habit you once took for granted.',
        },
      ],
      distinctions: [
        {
          pair: 'frugal vs. stingy',
          difference: 'Frugal highlights mindful resourcefulness and avoiding waste; stingy suggests an ungenerous reluctance to share or spend even when needed.',
        },
        {
          pair: 'tradition vs. habit',
          difference: 'Tradition implies deliberate cultural or family pride passed down intentionally; habit can be an unconscious reflex nobody chose explicitly.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'The unspoken rule',
          prompt: 'What quiet rule, reflex, or generational gap exists in your family that nobody ever had to write down?',
        },
        {
          id: 'w2',
          label: 'When you noticed it',
          prompt: 'Describe a moment (perhaps visiting another house or hosting a friend) when you realized not every family operates this way.',
        },
        {
          id: 'w3',
          label: 'Where it came from',
          prompt: 'What history, worry, or cultural value from your parents\' or grandparents\' lives might explain why this habit started?',
        },
        {
          id: 'w4',
          label: 'Keep or revise?',
          prompt: 'As an adult today, which part of that rule do you still carry affectionately, and which part are you quietly letting go?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'The "Text When You Get Home" Rule',
        text: 'Nobody in my family ever wrote down a rule about texting after visits, yet it became second nature to all of us. Whether someone drove ten minutes across town or flew three hours to another state, you are expected to send a short message the moment you unlock your front door.\n\nWhen I was in college, I sometimes thought this habit was slightly overprotective. My friends rarely had to announce their safe arrival after a short bus ride. Still, I noticed that my parents never went to sleep until that little message appeared on their phones. Now I find myself doing the exact same thing with my younger cousin and close friends. What once felt like a mild chore turned out to be a simple, quiet way of saying, "I am still thinking about you until you are safely inside."',
        craftNote: 'Takes a tiny modern habit and reveals the quiet affection underneath it in clean, everyday prose.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'The Great Thermostat Compromise',
        text: 'In our house, there was an unwritten rule about the winter thermostat: touching the dial before putting on a second sweater was practically a minor crime. Nobody announced this law at a family meeting. It was simply quietly enforced by my father\'s uncanny ability to hear the furnace click on from two rooms away, followed by his signature question: "Are your socks on?"\n\nI took this for granted until I stayed at a friend\'s house in high school where everyone wore T-shirts indoors in January. To my parents, shaped by years of watching every utility bill closely, heat was something you earned through layering. To my generation, comfort felt less moral and more practical. Even now, living in my own apartment and paying my own electric bill, I catch myself reaching for a cardigan before I turn up the heat. Apparently some rules move out with you.',
        craftNote: 'Uses specific domestic dialogue ("Are your socks on?") and a crisp closing twist to blend humor with generational empathy.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Two Definitions of Rest',
        text: 'The sharpest generation gap in my family has nothing to do with phones or music; it is about whether an unscheduled afternoon counts as rest or waste. Growing up, I rarely saw my mother sit down in daylight without something useful in her hands: bills to sort, beans to snap, a hem to mend. Nobody ever scolded me directly for lying on the couch with a novel, yet an invisible tension drifted through the room until I got up and found a chore.\n\nWith hindsight, I understand where that restlessness came from. Both of my parents built stability from almost nothing, in an era when slowing down carried real financial risk. For them, staying busy was not merely a work ethic; it was armor against uncertainty. My own adult life looks different. After years of staring at glowing screens, I have had to push back against the quiet guilt that follows me into a free Saturday, reminding myself that exhaustion is not a badge of honor.\n\nLast summer, when my parents visited for a long weekend, I poured two glasses of iced coffee and led my mother out to the porch chairs with nothing planned for two whole hours. For the first ten minutes she kept offering to wipe the table or water the herbs. Then, gradually, she leaned back and listened to the wind in the maples. We did not talk about our different philosophies of work, yet sitting still together felt like a small, generous truce between two generations.',
        craftNote: 'Examines a subtle psychological inheritance (guilt around rest) with fairness toward both generations, ending in an earned concrete scene.',
      },
    ],
  },

  'c03-004': {
    id: 'c03-004',
    intro: 'Great portraits of a best friend rarely sound like a list of virtues. Think about what makes their voice, humor, or presence unmistakably theirs, and what kind of time together makes you feel most like yourself.',
    jaIntro: '親友を描くとき、長所を箇条書きにするだけでは人柄が伝わりにくいものです。その人ならではの話し方やユーモア、一緒にいると自然体になれる時間の過ごし方を思い浮かべてみましょう。',
    styles: ['Personal', 'Conversational', 'Narrative'],
    lexicon: {
      groups: [
        {
          theme: 'Character & Presence',
          jaTheme: '人柄とそばにいる心地よさ',
          items: [
            {
              term: 'down-to-earth',
              pos: 'adj',
              depth: 'core',
              meaning: 'Practical, modest, and easy to be around without pretense.',
              example: 'Despite his success at work, Marcus stays completely down-to-earth.',
            },
            {
              term: 'dry sense of humor',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A witty, understated style of joking delivered with a straight face.',
              example: 'Her dry sense of humor can turn a delayed flight into the funniest hour of the month.',
            },
            {
              term: 'put someone at ease',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Make another person feel relaxed and comfortable quickly.',
              example: 'Hannah has a rare gift for putting shy newcomers at ease within five minutes.',
            },
            {
              term: 'steady presence',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A calm, dependable person who helps anchor you during turbulent moments.',
              example: 'Through two moves and a career change, he has been my steadiest presence.',
            },
            {
              term: 'blunt',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Direct and honest without wrapping the truth in polite excuses.',
              example: 'I love that she is warm yet blunt enough to tell me when I am overthinking.',
            },
          ],
        },
        {
          theme: 'Easy Company & Shared Time',
          jaTheme: '気兼ねない時間と過ごし方',
          items: [
            {
              term: 'hang out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Spend relaxed, unstructured time together.',
              example: 'We do not need fancy plans; we can hang out in a diner for three hours over fries.',
            },
            {
              term: 'comfortable silence',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Quiet moments together that feel natural rather than awkward.',
              example: 'You know a friendship is real when you can share a long drive in comfortable silence.',
            },
            {
              term: 'lose track of time',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Become so absorbed in company or talk that hours pass unnoticed.',
              example: 'We met for a quick coffee and lost track of time until the cafe stacked the chairs.',
            },
            {
              term: 'inside joke',
              pos: 'noun',
              depth: 'core',
              meaning: 'A humorous reference understood only by close friends who share a memory.',
              example: 'Half our text messages are decade-old inside jokes nobody else could decode.',
            },
            {
              term: 'trade stories',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Take turns sharing updates, small mishaps, and memories naturally.',
              example: 'On Saturday mornings we walk along the river and trade stories from the week.',
            },
          ],
        },
        {
          theme: 'Loyalty & Mutual Spark',
          jaTheme: '信頼と互いへの刺激',
          items: [
            {
              term: 'click right away',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Feel an immediate, natural connection when first meeting someone.',
              example: 'We clicked right away during orientation because we were both hiding near the snack table.',
            },
            {
              term: 'bring out the best in',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Encourage another person\'s kindest, bravest, or funniest side to appear.',
              example: 'She brings out the best in me simply by staying curious and refusing to gossip.',
            },
            {
              term: 'unfailingly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Consistently and reliably, without letting someone down.',
              example: 'He is unfailingly generous with his time whenever a friend needs help moving.',
            },
            {
              term: 'ground each other',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Help one another stay balanced, realistic, and calm.',
              example: 'When either of us starts spiraling about the future, we quickly ground each other.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'You can tell a lot about [name] from the way [he/she/they] ___',
          note: 'Introduces character through one vivid behavioral habit instead of abstract adjectives.',
        },
        {
          frame: 'Our favorite afternoons rarely involve ___; more often we ___',
          note: 'Highlights the unpretentious reality of your best times together.',
        },
        {
          frame: 'What I value most is that around [name], I never feel pressure to ___',
          note: 'Captures the emotional relief of true friendship.',
        },
      ],
      distinctions: [
        {
          pair: 'blunt vs. harsh',
          difference: 'Blunt means plainspoken and honest out of care; harsh carries coldness or an intent to sting.',
        },
        {
          pair: 'easygoing vs. indifferent',
          difference: 'Easygoing means relaxed and flexible while still caring; indifferent means not caring enough to engage.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'One signature trait',
          prompt: 'What tiny mannerism, habit, or vocal quirk instantly reminds you of your best friend?',
        },
        {
          id: 'w2',
          label: 'How you spend time',
          prompt: 'Describe a typical, unglamorous afternoon or evening you genuinely love sharing together.',
        },
        {
          id: 'w3',
          label: 'How you balance each other',
          prompt: 'Where are the two of you surprisingly different, and how does that difference make the friendship stronger?',
        },
        {
          id: 'w4',
          label: 'Emotional takeaway',
          prompt: 'How do you feel right after spending two hours with this friend compared to before you met up?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Coffee, Errands, and Easy Company',
        text: 'My best friend is Priya, whom I met six years ago at our first office job. She is one of the most down-to-earth people I know. While I tend to worry about small details and rush through my day, Priya stays calm and makes everyone around her feel welcome. She also has a dry sense of humor that catches me off guard right when I am being too serious.\n\nOur favorite way to spend time together is surprisingly simple. On Sunday afternoons, we grab iced coffee and run ordinary errands together, like browsing a used bookstore or shopping for groceries. We talk about work, books, and family, and we often lose track of time sitting on a park bench afterward. Around Priya, I never have to pretend I have everything figured out, and I always walk home feeling lighter.',
        craftNote: 'Shows friendship through ordinary shared errands and highlights the complementary contrast between the narrator and Priya.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'The Friend Who Always Brings Snacks',
        text: 'You can tell almost everything you need to know about my best friend Sam from his backpack. No matter whether we are hiking a trail or walking three blocks to a movie theater, he somehow pulls out extra water, band-aids, and two kinds of trail mix. He is practically the opposite of me: I am chronically five minutes late and forgetful, while Sam reads train schedules for fun.\n\nWe clicked right away in college after getting paired for a disastrous chemistry lab, and we have kept the same rhythm ever since. These days we love trying tiny neighborhood noodle shops neither of us has visited before, rating the broth with completely unearned authority. Half the time we trade stories about our jobs; the other half we sit in comfortable silence watching rain hit the storefront window. Sam is blunt when I need a reality check, yet unfailingly loyal when a week goes sideways. I cannot imagine navigating adulthood without him.',
        craftNote: 'Uses a memorable physical detail (the overprepared backpack) as an anchor and mixes playful tone with genuine gratitude.',
      },
      {
        depth: 'Advanced',
        angle: 'Narrative',
        title: 'Two Hours in the Used Record Store',
        text: 'Last Saturday, Elena and I walked into a dusty thrift shop to kill fifteen minutes before lunch and walked out nearly two hours later with three chipped bowls, a terrible 1980s cookbook, and sore ribs from laughing. That is essentially the architecture of our friendship: minor detours that turn out to be the whole point.\n\nElena is not loud in a crowded room. She watches people with amused curiosity, notices small details everyone else walks past, and drops a single quiet remark that reframes the entire afternoon. When we first became friends in our early twenties, I admired how effortlessly she put strangers at ease. Over a decade later, what I treasure more is her refusal to perform false cheerfulness. If I am having a bleak month, she does not rush in with bright slogans; she shows up on my porch with hot soup and sits beside me until the room feels livable again.\n\nOur favorite weekends still look almost identical to the ones we had at twenty-two: long walks with no fixed route, coffee gone lukewarm in paper cups, and conversations that leap from rent prices to half-remembered childhood fears. Plenty of people make good company when life is smooth. Elena is the rarer friend who makes ordinary Tuesdays worth remembering.',
        craftNote: 'Opens with an active scene rather than biography, then zooms out to define the quiet emotional standard that makes the friendship rare.',
      },
    ],
  },

  'c03-005': {
    id: 'c03-005',
    intro: 'Being truly known is different from simply being liked. Often the person who knows you best notices the tiny signals you try to hide, like what your silence means or when your cheerfulness is only polite armor.',
    jaIntro: '「好かれていること」と「本当に理解されていること」は少し違います。いちばん自分を知っている人は、沈黙の意味や無理をした笑顔など、他の人が見過ごす小さなサインに気づくものです。',
    styles: ['Personal', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Reading Subtle Signals',
          jaTheme: 'ささやかなサインを読み取る',
          items: [
            {
              term: 'read between the lines',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Understand someone\'s real feelings even when they are not stated directly.',
              example: 'My older brother can read between the lines of a two-word text and know I am stressed.',
            },
            {
              term: 'see right through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Immediately recognize when someone is hiding their true mood or making excuses.',
              example: 'Claire sees right through my polite "everything is fine" within three seconds.',
            },
            {
              term: 'pick up on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Notice a slight change in tone, expression, or energy.',
              example: 'He picks up on my fatigue long before I admit I need a break.',
            },
            {
              term: 'tell',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A small unconscious habit that gives away how a person truly feels.',
              example: 'Cleaning the kitchen at midnight is my quiet tell that something at work is bothering me.',
            },
            {
              term: 'unvarnished',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Plain, honest, and unfiltered, without trying to look impressive.',
              example: 'She is the only person who sees the unvarnished version of me before I edit my feelings.',
            },
          ],
        },
        {
          theme: 'Outer Mask vs. Inner Self',
          jaTheme: '外向きの顔と素の自分',
          items: [
            {
              term: 'composed',
              pos: 'adj',
              depth: 'core',
              meaning: 'Calm and in control on the outside, even under pressure.',
              example: 'Coworkers think I am endlessly composed, not realizing how much I second-guess myself.',
            },
            {
              term: 'second-guess',
              pos: 'verb',
              depth: 'core',
              meaning: 'Doubt or criticize your own decision after making it.',
              example: 'Only my partner knows how often I second-guess a choice that looked confident from outside.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Without calling attention to oneself or asking for reassurance.',
              example: 'When I feel overwhelmed, I quietly pull back instead of complaining aloud.',
            },
            {
              term: 'guarded',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Careful about revealing personal emotions or vulnerabilities.',
              example: 'New acquaintances read my quietness as standoffish, whereas Devon knows I am just guarded at first.',
            },
          ],
        },
        {
          theme: 'The Relief of Being Understood',
          jaTheme: '理解される安堵感',
          items: [
            {
              term: 'without explanation',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Immediately understood without needing a long justification.',
              example: 'She understands without explanation why I need twenty quiet minutes after a big party.',
            },
            {
              term: 'meet someone halfway',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Adjust gently to understand and accommodate another person\'s needs.',
              example: 'Instead of pressuring me to vent right away, he meets me halfway and waits until I am ready.',
            },
            {
              term: 'sense of relief',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A quiet easing of tension when you no longer have to pretend.',
              example: 'Being understood without performing brings a deep sense of relief.',
            },
            {
              term: 'know someone\'s rhythms',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Understand how a person\'s energy, moods, and habits rise and fall.',
              example: 'After fifteen years of friendship, she knows my rhythms better than I do.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Most people assume I am ___, whereas [name] knows ___',
          note: 'Creates an immediate contrast between public perception and private truth.',
        },
        {
          frame: 'When I say ___, [name] hears ___',
          note: 'Shows emotional fluency between two people in one compact line.',
        },
        {
          frame: 'What separates [name] from everyone else is not just what they know, but how they ___',
          note: 'Shifts from observation into care and response.',
        },
      ],
      distinctions: [
        {
          pair: 'reserved vs. cold',
          difference: 'Reserved describes someone who shares feelings slowly or selectively; cold implies a lack of warmth or empathy.',
        },
        {
          pair: 'known vs. exposed',
          difference: 'Being known feels safe, accepted, and seen in full; feeling exposed suggests vulnerability without trust or shelter.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'The person',
          prompt: 'Who knows you best right now, and how long or through what experiences did they come to know you?',
        },
        {
          id: 'w2',
          label: 'Public impression vs. real you',
          prompt: 'What do coworkers, classmates, or casual friends usually assume about you that is only half true?',
        },
        {
          id: 'w3',
          label: 'A small "tell" they catch',
          prompt: 'What tiny clue (a tone of voice, a sudden silence, a joke, a habit) lets this person spot your real mood instantly?',
        },
        {
          id: 'w4',
          label: 'How they respond',
          prompt: 'Once they notice how you really feel, what do they actually do or refrain from doing that helps?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'The Sister Who Hears My Silence',
        text: 'The person who knows me best is my older sister, Nina. At work and in social groups, people usually see me as cheerful and outgoing because I ask questions and keep conversations moving. Most acquaintances do not realize how quickly crowded rooms drain my energy.\n\nNina sees right through my social autopilot. If we leave a family party together, she never asks why I suddenly grew quiet in the car; she simply turns the radio down and lets me stare out the window for ten minutes. She also understands that when I say "I am just busy," it usually means I am worried about letting someone down. Having one person who understands my quiet side without explanation makes everyday life feel much less tiring.',
        craftNote: 'Contrasts an outgoing public mask with a private need for recharge, anchored by a concrete car-ride detail.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Reading the Two-Word Text',
        text: 'My college roommate, Owen, knows me embarrassingly well. For starters, he can pick up on a bad week from a single text message. If I write "Sounds good!" with an exclamation point, everything is normal. If I write "Sounds good." with a period, he calls me within ten minutes pretending he just wanted to ask about a podcast.\n\nWhat Owen understands better than almost anyone else is that my stubborn independence is sometimes just pride wearing a neat jacket. Other friends take me at my word when I insist I do not need help moving a sofa or practicing for a tough interview. Owen ignores the polite refusal, shows up with two coffees, and starts carrying boxes anyway. He never lectures me about opening up; he simply knows my rhythms and leaves the door open until I am ready to talk.',
        craftNote: 'Uses a sharp modern detail (exclamation point vs. period) and an apt metaphor ("pride wearing a neat jacket") without sounding stiff.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Knowing the Room Behind the Door',
        text: 'Most people meet the edited draft of who I am: punctual, composed, quick to volunteer when a project runs behind. I do not dislike that version of myself, and it serves me well enough in offices and polite company. Yet it leaves out the quieter habits underneath, especially how fiercely I second-guess decisions once the room empties.\n\nMy wife, Tessa, knows the unvarnished draft. She knows that when I start reorganizing the spice cabinet at eleven at night, I am not suddenly inspired by neatness; I am trying to outrun an unresolved worry. She knows that my sharp humor gets slightly louder right before I admit I feel hurt. More importantly, she understands the difference between the evenings when I want practical advice and the evenings when a solution would only make me feel smaller.\n\nBeing known that closely could easily feel unsettling if trust were thin. With Tessa, it feels like stepping out of wet winter shoes at the front door. She does not flatter my flaws away or treat my contradictions as mysteries to fix. She simply recognizes the whole person standing in front of her, which quietly gives me permission to stop performing.',
        craftNote: 'Frames self-presentation as "edited vs. unvarnished draft" and lands on a vivid domestic closing image ("stepping out of wet winter shoes").',
      },
    ],
  },


  'c03-006': {
    id: 'c03-006',
    intro: 'Trust is rarely built in one grand promise. More often it grows slowly out of dozens of small moments when someone kept your confidence, told you an uncomfortable truth kindly, or stayed steady when things got messy.',
    jaIntro: '信頼は一度の大きな約束ではなく、秘密を守ってくれたこと、言いにくい真実を思いやりをもって伝えてくれたこと、困ったときに変わらずそばにいてくれたことなど、小さな積み重ねから生まれます。',
    styles: ['Personal', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Foundations of Deep Trust',
          jaTheme: '深い信頼を支える土台',
          items: [
            {
              term: 'dependable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Consistently reliable; doing what you say you will do.',
              example: 'My aunt is the most dependable person I know, whether the request is huge or minor.',
            },
            {
              term: 'keep a confidence',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Hold someone\'s private words safely without repeating them to others.',
              example: 'I know I can tell him anything because he has never once failed to keep a confidence.',
            },
            {
              term: 'follow through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Complete what you promised instead of letting intentions fade.',
              example: 'Trust grew naturally because she always followed through on even the smallest commitments.',
            },
            {
              term: 'steady under pressure',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Remaining calm and fair-minded when a crisis or conflict hits.',
              example: 'Seeing how steady under pressure he stayed during my family emergency sealed my trust.',
            },
            {
              term: 'integrity',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Consistent honesty and fairness even when nobody is watching.',
              example: 'Her integrity shows up in how kindly she speaks about people who are not in the room.',
            },
          ],
        },
        {
          theme: 'Honesty & Psychological Safety',
          jaTheme: '率直さと安心できる関係',
          items: [
            {
              term: 'shoot straight',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Speak plainly and honestly without dodging the real point.',
              example: 'When I am about to make a foolish mistake, my brother always shoots straight with me.',
            },
            {
              term: 'without judgment',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Listening carefully without shaming, mocking, or jumping to blame.',
              example: 'She lets me talk through my worst doubts without judgment.',
            },
            {
              term: 'sugarcoat',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Make an unpleasant truth sound artificially pleasant to avoid discomfort.',
              example: 'I trust her advice precisely because she refuses to sugarcoat hard facts.',
            },
            {
              term: 'count on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Rely on someone with complete confidence.',
              example: 'No matter the hour, I can count on him to pick up the phone if it really matters.',
            },
          ],
        },
        {
          theme: 'How Trust Is Proven Over Time',
          jaTheme: '時間の中で確かめられる信頼',
          items: [
            {
              term: 'earn trust',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Build credibility gradually through consistent actions.',
              example: 'He earned my trust slowly, one kept promise at a time.',
            },
            {
              term: 'hold someone accountable',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Gently expect someone to live up to their own values and choices.',
              example: 'True loyalty includes holding each other accountable when pride gets in the way.',
            },
            {
              term: 'weather a storm',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Get through a difficult season together without turning away.',
              example: 'We weathered a rough year together, and our trust came out stronger on the other side.',
            },
            {
              term: 'consistently',
              pos: 'adv',
              depth: 'core',
              meaning: 'In the same trustworthy way across different moods and circumstances.',
              example: 'What convinces me most is how consistently she treats strangers and close friends alike.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I trust [name] not because [he/she/they] always agree with me, but because ___',
          note: 'Distinguishes real trust from mere flattery or easy agreement.',
        },
        {
          frame: 'The moment I knew I could count on [name] was when ___',
          note: 'Grounds an abstract word like "trust" in one concrete proving moment.',
        },
        {
          frame: 'Even when ___, [name] never ___',
          note: 'Shows reliability by highlighting what the person refuses to do under stress.',
        },
      ],
      distinctions: [
        {
          pair: 'loyal vs. uncritical',
          difference: 'Loyal means standing by someone\'s well-being with care and truth; uncritical means excusing every mistake out of habit or fear.',
        },
        {
          pair: 'trusting vs. naive',
          difference: 'Trusting describes confidence built on real evidence of character; naive suggests believing anyone without paying attention to actions.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'Who stands first',
          prompt: 'If you received jarring news at midnight (good or bad), who is the first person you would call or want beside you?',
        },
        {
          id: 'w2',
          label: 'The proving moment',
          prompt: 'Recall one concrete situation when this person kept your secret, showed up unexpectedly, or handled a delicate truth well.',
        },
        {
          id: 'w3',
          label: 'How they handle hard truth',
          prompt: 'How does this person act when they think you are making a mistake, and why does their honesty build trust instead of hurting it?',
        },
        {
          id: 'w4',
          label: 'How they treat others',
          prompt: 'What do you observe about how this person treats strangers, coworkers, or absent people that reinforces your confidence in them?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'The Quiet Reliability of My Uncle',
        text: 'The person I trust most in my life is my uncle, Carlos. Growing up, he lived ten minutes away from our house and was always the adult who listened without rushing me. Even now, when I face a difficult decision about money, work, or family, he is the first person I ask to meet for coffee.\n\nWhat makes me trust him is his consistency. He never gossips about other relatives, so I know he will always keep a confidence. More than that, he follows through on every promise, no matter how small. When my car broke down on a rainy highway two winters ago, he drove forty minutes to pick me up and did not lecture me once about delaying my brake repair. With Uncle Carlos, I never have to wonder whether his kindness is real.',
        craftNote: 'Backs up a clear claim about consistency with two ordinary proofs: refusing to gossip and helping during a rainy breakdown without lecturing.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Trusting the Person Who Will Disagree',
        text: 'For years, I assumed trusting someone meant finding a friend who always took my side. My longtime friend Leah cured me of that habit. She is the most important sounding board in my life precisely because she will not sugarcoat a bad idea just to spare my feelings for ten minutes.\n\nThree years ago, I was ready to sign an expensive lease on an apartment I could barely afford because I felt pressured to look successful. Most people told me to go for it. Leah sat down with me, wrote my actual monthly expenses on a napkin, and asked quietly whether I wanted a nice view or sleep at night. She did not mock me or talk down to me; she simply shot straight when I needed clarity most. Because she treats my real well-being as more important than my temporary pride, her approval actually means something when she gives it.',
        craftNote: 'Reframes trust around loving honesty rather than flattery, anchored by the vivid napkin-budget scene.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Measured in Small Rooms',
        text: 'It is easy to talk about trust in dramatic terms, as though loyalty is tested only during crises. Yet the reason I trust my grandmother above almost anyone else comes from decades of watching her in ordinary, unguarded rooms. Notice how someone speaks about a neighbor who just walked out the door, or how they handle an awkward debt nobody else remembers, and you learn almost everything about their character.\n\nMy grandmother\'s integrity has never needed an audience. When I made a humiliating mistake in my early twenties and called her in tears, afraid my parents would be disappointed, she did not panic or rush to broadcast the news to the rest of the family. She listened without judgment, asked three calm questions to separate what was broken from what could still be repaired, and quietly held me accountable for the apology I owed. That conversation stayed completely between us.\n\nTrust, I have learned, is less about believing someone is flawless than knowing how they behave when things are inconvenient. My grandmother stays steady under pressure, speaks gently without hiding the truth, and guards other people\'s dignity as carefully as her own. Being loved by someone like that makes you want to become more trustworthy yourself.',
        craftNote: 'Develops an original moral criterion ("watching someone in unguarded rooms") and concludes by showing how deep trust shapes the writer\'s own character.',
      },
    ],
  },

  'c03-017': {
    id: 'c03-017',
    intro: 'Almost everyone carries at least one spoken line they wish they could pull back out of midair. Whether your story leans toward harmless comedy or a genuine sting of regret, notice what happened right after the words landed.',
    jaIntro: '誰にでも「今のひと言をなかったことにしたい」と願った経験が一度はあるはずです。笑い話で済んだ失言でも、本気で後悔した言葉でも、その直後に何が起きたかまで丁寧に振り返ってみましょう。',
    styles: ['Narrative', 'Humorous', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'When Words Slip Out',
          jaTheme: 'うっかり口を滑らせる瞬間',
          items: [
            {
              term: 'put my foot in my mouth',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Accidentally say something tactless, awkward, or embarrassing.',
              example: 'I put my foot in my mouth within five minutes of meeting my boss\'s husband.',
            },
            {
              term: 'blurt out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Say something suddenly without stopping to think first.',
              example: 'Before I could catch myself, I blurted out the secret surprise party date.',
            },
            {
              term: 'slip of the tongue',
              pos: 'noun',
              depth: 'core',
              meaning: 'A small accidental mistake in speech that reveals something unintended.',
              example: 'What started as a harmless slip of the tongue turned the whole table silent.',
            },
            {
              term: 'tone-deaf',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Insensitive to the mood, context, or feelings of the people listening.',
              example: 'Looking back, my joke about layoffs was completely tone-deaf.',
            },
            {
              term: 'land flat',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Fail to get the laugh or reaction you expected, leaving awkward quiet.',
              example: 'My sarcastic comment landed flat, and nobody knew where to look.',
            },
          ],
        },
        {
          theme: 'The Immediate Aftermath',
          jaTheme: '発言直後の気まずさと余韻',
          items: [
            {
              term: 'cringe',
              pos: 'verb',
              depth: 'core',
              meaning: 'Wince inwardly with sharp embarrassment, even years later.',
              example: 'I still cringe in the shower whenever that dinner memory surfaces.',
            },
            {
              term: 'awkward silence',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A heavy, uncomfortable pause right after something strange is said.',
              example: 'An awkward silence settled over the break room while I stared at my coffee cup.',
            },
            {
              term: 'backpedal',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Try clumsily to reverse or soften a statement you just made.',
              example: 'The harder I tried to backpedal, the deeper I dug the hole.',
            },
            {
              term: 'mortified',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Deeply ashamed or intensely embarrassed.',
              example: 'I was mortified when I realized the woman beside me was the architect I had just criticized.',
            },
          ],
        },
        {
          theme: 'Repair, Humility & Perspective',
          jaTheme: '修復・謙虚さ・学び',
          items: [
            {
              term: 'own up to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Admit a mistake openly instead of pretending it did not happen.',
              example: 'The only graceful move left was to own up to my mistake and apologize plainly.',
            },
            {
              term: 'laugh it off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Ease tension by responding to an awkward moment with good humor.',
              example: 'Thankfully, she laughed it off and told me she had made worse blunders herself.',
            },
            {
              term: 'sting',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Cause sharp emotional hurt or lingering regret.',
              example: 'Careless sarcasm can sting far longer than the speaker expects.',
            },
            {
              term: 'instantly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Right away, within a split second.',
              example: 'The moment the words left my mouth, I instantly wished I could rewind the clock.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'In my head, it sounded like ___; out loud, it came across as ___',
          note: 'Captures the classic gap between intention and impact in spoken blunders.',
        },
        {
          frame: 'The silence that followed lasted maybe three seconds, yet it felt like ___',
          note: 'Builds comedic or dramatic pacing right after the unfortunate remark.',
        },
        {
          frame: 'Thankfully, what happened afterward taught me ___',
          note: 'Turns an embarrassing memory into an honest takeaway without preaching.',
        },
      ],
      distinctions: [
        {
          pair: 'silly vs. hurtful',
          difference: 'A silly slip creates temporary embarrassment and eventually becomes a funny story; a hurtful remark wounds someone\'s trust and requires genuine repair.',
        },
        {
          pair: 'apologize vs. over-explain',
          difference: 'Apologizing owns the impact cleanly ("I am sorry, that was thoughtless"); over-explaining circles back to defending your own intentions.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'Setting the trap',
          prompt: 'Where were you, who was listening, and what casual mood made you drop your guard right before speaking?',
        },
        {
          id: 'w2',
          label: 'The exact line',
          prompt: 'What did you actually say (or almost say), and what split-second clue told you it had gone horribly wrong?',
        },
        {
          id: 'w3',
          label: 'The next two minutes',
          prompt: 'How did the other person react, and did you try to backpedal, freeze, laugh, or apologize right away?',
        },
        {
          id: 'w4',
          label: 'How it looks now',
          prompt: 'Looking back today, is this a story you laugh about with friends, or a quieter lesson about how you speak to people?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Quietly Humorous',
        title: 'Congratulating the Wrong Milestone',
        text: 'One of the silliest things I ever said happened at my cousin\'s wedding reception. I walked up to an old family neighbor I had not seen in five years, smiled warmly, and asked loudly, "So, how is retirement treating you?" There was a brief, awkward silence, and then he laughed politely and said, "Well, I am forty-eight, so I hope I have a few working years left."\n\nMy face turned bright red instantly. I had confused him with his older brother, who had retired from the post office the previous spring. Instead of trying to invent an excuse, I owned up to the mix-up right away and apologized. Thankfully, he laughed it off and teased me for the rest of the evening about needing glasses. Even now, whenever I see someone after a long break, I keep my opening questions safely limited to the weather.',
        craftNote: 'Delivers clean comedic timing with direct dialogue and a grounded, self-aware closing line.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'The Joke That Landed Flat',
        text: 'During my second year at a small design firm, I learned the hard way that trying to sound clever can turn cruel without warning. A junior teammate, Ben, had spent all week building a presentation template that turned out slightly cluttered. Right before our afternoon review, trying to ease the pressure with banter, I glanced at his screen and blurted out, "Whoa, did a 1998 website explode in here?"\n\nIn my head, it sounded like light studio teasing. Out loud, in front of three interns, it landed flat and stung immediately. Ben forced a tight smile, minimized the window, and barely spoke during the rest of the meeting. My stomach sank as I watched him pack up early. Instead of pretending nothing had happened, I caught him by the elevator, stopped trying to backpedal with excuses, and told him plainly that my remark had been cheap and unfair. He accepted the apology with more grace than I deserved, and the memory still stops me whenever I am tempted to trade someone\'s dignity for a cheap laugh.',
        craftNote: 'Contrasts private intention with public impact and moves cleanly from sharp embarrassment into genuine repair.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Sentence I Kept Rehearsing Backward',
        text: 'Most of my embarrassing remarks dissolve into harmless anecdotes within a year. One sentence, however, still carries a quiet weight whenever I think of it. At twenty-two, exhausted by months of watching my mother worry over my uncertain post-college plans, I snapped during a kitchen argument and told her, "You have never taken a real risk in your life, so you do not understand what I am trying to do."\n\nThe moment the sentence crossed the counter, the air in the room changed. My mother did not shout back. She simply set down the dishtowel, looked at me for two steady seconds, and said softly, "We can talk tomorrow when you are less tired." Only later that night, lying awake, did the sheer blindness of what I had said catch up with me. This was the woman who had immigrated in her twenties with two suitcases, learned a second language while working night shifts, and held a household together through two recessions so I could even afford to debate creative risks.\n\nThe next morning I made coffee early, sat beside her, and apologized without defending my frustration. She forgave me faster than I forgave myself. What lingered afterward was not guilt alone, but a lasting caution: anger makes us speak as though we have read the whole book of another person\'s life, when we have barely skimmed the chapters we lived through.',
        craftNote: 'Elevates a personal regret into an earned insight about empathy and intergenerational blindness without sentimentality.',
      },
    ],
  },

  'x03-002': {
    id: 'x03-002',
    intro: 'School and early work hand us built-in daily proximity, so friendships often grow almost by accident. Later in life, moves, partners, schedules, and changing priorities turn friendship into a deliberate craft.',
    jaIntro: '学生時代や就職直後は毎日顔を合わせる環境が自然と友情を育ててくれますが、引っ越しや仕事、家族の変化が増えるにつれて、友情を保つこと自体が意識的な選択になっていきます。',
    styles: ['Reflective', 'Personal', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Drifting & Changing Seasons',
          jaTheme: '疎遠になる流れと人生の節目',
          items: [
            {
              term: 'drift apart',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Slowly lose closeness over time without a dramatic fight.',
              example: 'Most college friendships do not end in arguments; people simply drift apart across busy years.',
            },
            {
              term: 'proximity',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Physical closeness or shared daily routine that makes seeing someone effortless.',
              example: 'When you leave the same office, you discover which bonds depended purely on proximity.',
            },
            {
              term: 'different chapters',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Distinct life stages with different routines, priorities, or demands.',
              example: 'Entering different chapters does not mean affection vanished; it just changes your calendar.',
            },
            {
              term: 'fade naturally',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Grow quieter and looser organically without bitterness or blame.',
              example: 'I have made peace with letting certain seasonal friendships fade naturally.',
            },
            {
              term: 'outgrow a rhythm',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Move past the old habits or weekend routines a friendship used to center on.',
              example: 'Once we outgrew the rhythm of staying out until 2:00 a.m., we had to invent new ways to meet.',
            },
          ],
        },
        {
          theme: 'Enduring Bonds Across Distance',
          jaTheme: '距離や変化を越えて続く絆',
          items: [
            {
              term: 'low-maintenance',
              pos: 'adj',
              depth: 'core',
              meaning: 'Warm and secure without demanding constant replies or guilt over delays.',
              example: 'My favorite adult friendships are low-maintenance yet deeply loyal.',
            },
            {
              term: 'withstand distance',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Stay meaningful and sturdy despite living in different cities or time zones.',
              example: 'Shared curiosity about who the other person is becoming helps a bond withstand distance.',
            },
            {
              term: 'pick right back up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Return to natural warmth immediately even after months without talking.',
              example: 'Even when six months slip by, Rachel and I pick right back up over the first cup of tea.',
            },
            {
              term: 'fondly',
              pos: 'adv',
              depth: 'core',
              meaning: 'With warm affection and gentle gratitude.',
              example: 'I still think fondly of coworkers I rarely see anymore.',
            },
          ],
        },
        {
          theme: 'Intentional Care in Adulthood',
          jaTheme: '大人になってからの意識的な手入れ',
          items: [
            {
              term: 'make the effort',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Take active initiative to reach out, schedule, or travel to see someone.',
              example: 'Adult friendship survives when both people keep making the effort without keeping strict score.',
            },
            {
              term: 'keep in touch',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Maintain contact through messages, calls, or occasional visits.',
              example: 'Sending short voice notes turned out to be the easiest way for us to keep in touch.',
            },
            {
              term: 'tend a friendship',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Care for a relationship steadily over time, like a garden needing water.',
              example: 'Learning to tend a friendship deliberately feels less spontaneous than college, yet far sturdier.',
            },
            {
              term: 'mutual grace',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Forgiving busy weeks and late replies without assuming neglect.',
              example: 'Our friendship runs on mutual grace whenever one of us disappears during a brutal deadline.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'In my teens and early twenties, friendship ran on ___; now it requires ___',
          note: 'Contrasts effortless early proximity with deliberate adult maintenance.',
        },
        {
          frame: 'Some friendships fade not because anything broke, but because ___',
          note: 'Offers a compassionate, realistic lens on natural drifting.',
        },
        {
          frame: 'The bonds that survive change usually share one quiet habit: ___',
          note: 'Focuses the reader on what actually sustains lasting closeness.',
        },
      ],
      distinctions: [
        {
          pair: 'fade vs. fall out',
          difference: 'To fade means gradually losing regular contact as life shifts; to fall out means ending a friendship over a conflict or breach of trust.',
        },
        {
          pair: 'low-maintenance vs. neglected',
          difference: 'Low-maintenance means both friends forgive busy gaps while still caring warmly; neglected means one or both stop showing up altogether.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'Then vs. now',
          prompt: 'How did you usually spend time with friends five or ten years ago compared to how friendships fit into your week today?',
        },
        {
          id: 'w2',
          label: 'Why some bonds fade',
          prompt: 'Think of a friendly bond that drifted away without any argument. What changed (routine, city, values, family obligations)?',
        },
        {
          id: 'w3',
          label: 'Why certain bonds endure',
          prompt: 'What allows one or two older friendships to survive long gaps or big personal changes?',
        },
        {
          id: 'w4',
          label: 'Practical upkeep',
          prompt: 'What concrete small habit (voice memos, annual trips, birthday calls, forgiving late texts) actually keeps your closest friendships alive now?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'From Every Day to Intentional Check-Ins',
        text: 'When I was a student, keeping friends felt effortless because we saw each other every afternoon in class or at part-time jobs. Once everyone graduated, moved to different cities, and started busy schedules, I was surprised by how quickly some friendships grew quiet. At first I felt sad and worried I had done something wrong.\n\nOver time, I realized that many friendships fade naturally when daily proximity disappears, and that is not anyone\'s fault. You can still remember those people fondly while accepting that life moved on. The friendships that survived for me are the ones where both people make the effort to stay curious. Now I send short voice messages while walking to the grocery store or schedule a video call once a month. Keeping a friendship alive takes more planning than it used to, yet the closeness feels even more meaningful because we choose it.',
        craftNote: 'Traces a clear emotional shift from guilt over fading bonds to calm appreciation for intentional adult habits.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'The Quiet Economy of Voice Notes',
        text: 'Nobody warns you in college that half of adult friendship is just rescheduling dinner three times and meaning it every single time. Five years ago, my best friends and I lived within walking distance and saw each other twice a week without putting anything on a calendar. Today, between new jobs, toddlers, aging parents, and different time zones, getting three people into one room feels like organizing a small summit.\n\nWhat separated the bonds that drifted apart from the ones that held steady was mutual grace. A couple of friendships stalled simply because missed texts slowly turned into awkward guilt until neither of us reached out. With my closest friends now, we dropped the guilt completely. If someone replies ten days late with a four-minute voice memo recorded in a parking lot, we celebrate it. We may outgrow our old weekend rhythms, yet staying honest about who we are today keeps the thread intact.',
        craftNote: 'Blends relatable humor about adult scheduling with an insightful distinction between awkward guilt and mutual grace.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Friendships Built for Weather',
        text: 'For a long time, I judged the worth of a friendship by its permanence, as though a bond that lasted four rich years and then quietly dissolved was somehow a failure. Moving cities twice broke that habit. Some friends belong genuinely to a specific season: the coworkers who got you through your first bleak winter job, or the neighbors who shared late-night takeout during grad school. When the shared setting disappears, the conversation thins out, not out of betrayal, but because the chapter itself has gently closed.\n\nThe friendships that withstand distance and reinvention tend to share a rarer quality: room to change. It is surprisingly hard to let an old friend become a slightly different person than the twenty-year-old you met. Bonds stall when both sides keep repeating old jokes to avoid noticing that their lives have diverged. The friends I still carry across decades are the ones who ask real questions about my present life instead of clinging only to our archive.\n\nKeeping those ties alive now feels less like spontaneous combustion and more like tending a hearth. It takes unglamorous maintenance: remembering the date of a difficult surgery, booking a train ticket even when a weekend is crowded, and forgiving three months of silence without turning it into a test. Friendship in adulthood loses some of its easy frequency, yet what remains is sturdier, freer, and far more deliberate.',
        craftNote: 'Reframes seasonal friendships without bitterness, then uses exact imagery ("clinging to our archive", "tending a hearth") to define durable closeness.',
      },
    ],
  },

  'c03-007': {
    id: 'c03-007',
    intro: 'The people who change our direction are not always famous leaders or lifelong relatives. Sometimes a coach, coworker, neighbor, or grandparent leaves one habit or standard that quietly guides us for decades.',
    jaIntro: '人生の進路を変えてくれる人は、必ずしも有名な人物やずっとそばにいた家族とは限りません。恩師や同僚、近所の人、祖父母などのひと言や姿勢が、何十年も自分の指針になることがあります。',
    styles: ['Reflective', 'Personal', 'Narrative'],
    lexicon: {
      groups: [
        {
          theme: 'Influence & Guidance',
          jaTheme: '影響力と導き',
          items: [
            {
              term: 'turning point',
              pos: 'noun',
              depth: 'core',
              meaning: 'A decisive moment when your direction, confidence, or mindset shifts.',
              example: 'Working under Ms. Alvarez was the turning point in how I approached difficult problems.',
            },
            {
              term: 'shape my outlook',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Influence the fundamental way you view work, people, or life.',
              example: 'My grandfather\'s calm curiosity shaped my outlook far more than any textbook.',
            },
            {
              term: 'lead by example',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Teach standards through daily behavior rather than long lectures.',
              example: 'He rarely gave speeches; he simply led by example every morning at six.',
            },
            {
              term: 'see potential in',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Recognize someone\'s hidden ability before they believe in it themselves.',
              example: 'She saw potential in my rough drafts long before I dared to call myself a writer.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Without seeking credit, applause, or drama.',
              example: 'The best mentors quietly raise your standard simply by expecting your best.',
            },
          ],
        },
        {
          theme: 'Lessons That Stick',
          jaTheme: '心に残る学び',
          items: [
            {
              term: 'rub off on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually pass a habit, calm tone, or attitude onto someone nearby.',
              example: 'Her patience with difficult customers eventually rubbed off on the whole team.',
            },
            {
              term: 'hold to a high standard',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Expect thorough, honest work while still treating the learner with respect.',
              example: 'My piano teacher held me to a high standard without ever making me feel foolish.',
            },
            {
              term: 'stick with me',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Stay vivid and influential in memory long after the moment passed.',
              example: 'One simple question he asked after my failure has stuck with me for twelve years.',
            },
            {
              term: 'humility',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A grounded willingness to stay curious, admit gaps, and keep learning.',
              example: 'Watching a senior surgeon ask a nurse for feedback taught me real humility.',
            },
          ],
        },
        {
          theme: 'Carrying Their Legacy Forward',
          jaTheme: '受け取ったものを次へ渡す',
          items: [
            {
              term: 'carry forward',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Continue practicing and sharing a value you learned from someone.',
              example: 'I try to carry forward his habit of thanking the support staff by name.',
            },
            {
              term: 'echo in my head',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Return vividly in memory whenever a similar moment arises.',
              example: 'Whenever I rush a tough job, my shop teacher\'s voice still echoes in my head.',
            },
            {
              term: 'pay it forward',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Pass on kindness or mentorship by offering the same care to someone new.',
              example: 'The best way to honor a great mentor is to pay it forward to a nervous beginner.',
            },
            {
              term: 'steady',
              pos: 'adj',
              depth: 'core',
              meaning: 'Calm, patient, and dependable even when progress looks slow.',
              example: 'Her steady encouragement kept me from quitting during my hardest semester.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Before I met [name], I used to think ___; watching [him/her/them] taught me ___',
          note: 'Clearly demonstrates personal transformation rather than just praising the person.',
        },
        {
          frame: '[Name] never lectured about ___; instead, [he/she/they] showed it every time ___',
          note: 'Highlights teaching through concrete lived example.',
        },
        {
          frame: 'Even years later, I catch myself repeating [name]\'s habit of ___',
          note: 'Proves lasting impact in the present tense.',
        },
      ],
      distinctions: [
        {
          pair: 'strict vs. demanding',
          difference: 'Strict emphasizes rigid obedience to rules; demanding can describe a caring mentor who pushes you because they believe in your capability.',
        },
        {
          pair: 'imitate vs. internalize',
          difference: 'To imitate is to copy surface habits temporarily; to internalize is to absorb a principle until it naturally becomes your own judgment.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'Who changed your course',
          prompt: 'Who is one person whose presence, example, or trust meaningfully redirected your habits or choices?',
        },
        {
          id: 'w2',
          label: 'Who you were before',
          prompt: 'What fear, blind spot, or habit did you carry right before this person entered your life?',
        },
        {
          id: 'w3',
          label: 'One vivid teaching moment',
          prompt: 'Describe a single specific afternoon, conversation, or daily habit where you saw their character in action.',
        },
        {
          id: 'w4',
          label: 'Visible ripple today',
          prompt: 'Where does their lesson still show up in how you work, speak, or treat other people right now?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'The Manager Who Refused to Panic',
        text: 'One of the people who had the biggest impact on my life was my first bakery manager, Diane. I started working for her at nineteen, and back then I panicked whenever a small mistake happened. If I dropped a tray of rolls or misread an order ticket, my hands shook and I wanted to hide in the back room.\n\nDiane led by example every single morning. When an oven broke during a holiday rush, she did not yell or blame anyone. She took one calm breath, divided the remaining tasks clearly, and thanked each of us once the line cleared. Watching her stay steady taught me that mistakes are problems to solve, not proof that you are hopeless. Ten years later, in a completely different career, her calm voice still echoes in my head whenever a deadline goes sideways.',
        craftNote: 'Focuses on one specific trait (calmness during chaos) and shows how a teen job lesson still shapes adult behavior.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Red Ink Without Shame',
        text: 'Before I took Mr. Sato\'s eleventh-grade history class, I treated feedback like a verdict. If a teacher marked up my essay, I assumed I was simply bad at writing and stuffed the paper into the bottom of my backpack. Mr. Sato broke that habit in October.\n\nHe handed back my first research paper covered in neat pencil notes, not red ink, and asked me to stay for five minutes after the bell. I braced for disappointment. Instead, he pointed to a single strong paragraph buried on page three and said, "This is your real voice. Everything above it is just warming up. Cut the first half and build from here." He held me to a high standard, yet treated my clumsy draft as raw material rather than personal failure. That distinction rubbed off on almost everything I learned afterward. Whenever I revise my own work today, or review a younger colleague\'s draft, I still try to point first to the sentence that is already alive.',
        craftNote: 'Anchors the mentor\'s impact in a single five-minute after-class scene and ends by passing the method forward.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Discipline of Unhurried Attention',
        text: 'My grandfather never graduated from high school, owned barely twenty books, and never once sat me down to deliver advice about success. Yet nobody has shaped my outlook more deeply than he did during the summers I spent in his narrow garage workshop.\n\nHe repaired old wooden chairs and neighborhood lawnmowers with an unhurried precision that baffled my impatient twelve-year-old self. Whenever I tried to force a rusted bolt or rush a coat of varnish so I could go ride my bike, he would set his hand gently on my wrist and say, "Do not argue with the wood. Look at how the grain actually runs." At the time, I thought he was only talking about furniture. Gradually, watching him fix things other people had thrown away, I absorbed a quieter lesson: good work begins with respecting what is actually in front of you instead of forcing it to match your hurry.\n\nNow that I spend my days managing complex projects rather than sanding oak legs, that principle turns out to be surprisingly portable. When a team stalls or a conversation gets tangled, my first instinct is still to push harder, until I remember the smell of sawdust and my grandfather\'s hand slowing mine down. His humility and attention taught me that patience is not the opposite of ambition; it is what keeps ambition honest.',
        craftNote: 'Translates a tactile childhood workshop detail ("how the grain actually runs") into a mature adult philosophy of attention.',
      },
    ],
  },

  'c03-008': {
    id: 'c03-008',
    intro: 'Admiration tells us a lot about what we quietly value. You might write about a public figure whose discipline or courage inspires you, or someone ordinary in your neighborhood whom you respect from a distance.',
    jaIntro: '誰かを尊敬する気持ちには、自分自身が大切にしている価値観が表れます。著名人やアスリートでも、日常の中で静かに敬意を抱いている身近な人でも構いません。',
    styles: ['Reflective', 'Personal', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Qualities That Earn Respect',
          jaTheme: '敬意を引き出す資質',
          items: [
            {
              term: 'quiet grace',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Dignity, poise, and kindness shown without seeking attention.',
              example: 'What drew my respect was the quiet grace she kept after a heartbreaking defeat.',
            },
            {
              term: 'discipline',
              pos: 'noun',
              depth: 'core',
              meaning: 'Steady daily commitment to craft even when motivation dips.',
              example: 'I admire his discipline far more than his natural talent.',
            },
            {
              term: 'resilience',
              pos: 'noun',
              depth: 'core',
              meaning: 'The strength to recover and keep building after setbacks.',
              example: 'Returning from two major injuries showed a level of resilience I rarely see.',
            },
            {
              term: 'unassuming',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Modest and grounded despite impressive skill or accomplishment.',
              example: 'He is so unassuming that most neighbors have no idea he once played in a symphony.',
            },
            {
              term: 'stand up for',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Defend a fair principle or vulnerable person even when it is unpopular.',
              example: 'I respect public figures who stand up for younger peers behind the scenes.',
            },
          ],
        },
        {
          theme: 'Observing From Afar',
          jaTheme: '少し離れた場所から見つめる敬意',
          items: [
            {
              term: 'from a distance',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Without knowing someone personally or speaking to them often.',
              example: 'I have admired our neighborhood librarian from a distance for nearly five years.',
            },
            {
              term: 'look up to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Respect someone and hope to embody some of their qualities.',
              example: 'As a kid I looked up to flashy stars; now I look up to steady craftspeople.',
            },
            {
              term: 'set the bar',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Establish a high standard of excellence or conduct that inspires others.',
              example: 'Her preparation before every interview sets the bar for the whole field.',
            },
            {
              term: 'stay true to',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Remain faithful to your principles even when fame or pressure invites shortcuts.',
              example: 'He managed to stay true to his own style long after trends shifted elsewhere.',
            },
          ],
        },
        {
          theme: 'Admiration vs. Idealization',
          jaTheme: '盲目的な崇拝ではない尊敬',
          items: [
            {
              term: 'put on a pedestal',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Idealize someone as flawless, ignoring their ordinary human limits.',
              example: 'I try not to put athletes on a pedestal, yet I still admire sheer dedication.',
            },
            {
              term: 'composed',
              pos: 'adj',
              depth: 'core',
              meaning: 'Calm and self-possessed under scrutiny or criticism.',
              example: 'She stayed composed during press questions that were clearly meant to provoke her.',
            },
            {
              term: 'genuinely',
              pos: 'adv',
              depth: 'core',
              meaning: 'Sincerely and without artificial performance.',
              example: 'You can tell he genuinely cares about his craft rather than chasing headlines.',
            },
            {
              term: 'take notes from',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Quietly learn habits or attitudes by studying someone you respect.',
              example: 'Even without speaking to her, I take notes from how patiently she greets every customer.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'What I admire about [person] is less their [fame/title] and more the way they ___',
          note: 'Moves quickly past surface glamour into specific character traits.',
        },
        {
          frame: 'We have barely spoken ten words, yet watching [person] ___ has taught me ___',
          note: 'Ideal for quiet admiration of an everyday neighbor, artisan, or colleague.',
        },
        {
          frame: 'Even without putting [person] on a pedestal, I respect how consistently they ___',
          note: 'Signals mature, clear-eyed admiration rather than fan worship.',
        },
      ],
      distinctions: [
        {
          pair: 'admire vs. idolize',
          difference: 'Admiring appreciates real effort and character while knowing the person is human; idolizing blinds you to flaws and turns a person into a fantasy.',
        },
        {
          pair: 'confident vs. boastful',
          difference: 'Confident people let steady preparation speak for itself; boastful people constantly demand attention for their achievements.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'Who caught your respect',
          prompt: 'Who are you writing about: a public figure (athlete, artist, scientist) or someone ordinary you quietly observe in daily life?',
        },
        {
          id: 'w2',
          label: 'Beyond surface achievement',
          prompt: 'Instead of only naming their awards or talent, what specific habit, attitude, or moment of character actually earned your respect?',
        },
        {
          id: 'w3',
          label: 'One concrete scene',
          prompt: 'Describe one press conference, performance, setback, or everyday interaction where that quality stood out clearly.',
        },
        {
          id: 'w4',
          label: 'What it mirrors in you',
          prompt: 'How does admiring this person quietly influence a standard you want to practice in your own life?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'The Morning Bus Driver on Route 14',
        text: 'When people ask whom I admire, they usually expect the name of a famous athlete or author. Lately, though, the person I quietly admire most is Mr. Morales, who drives the 7:15 a.m. city bus I take to work.\n\nCommuting early in the morning can make everyone grumpy, especially in winter rain. Yet Mr. Morales greets almost every passenger with a calm "Good morning" and waits an extra ten seconds whenever he sees an elderly rider hurrying toward the corner. Once, when an impatient passenger complained loudly about traffic delays, he answered politely and kept his tone completely composed. We have never had a long conversation, yet watching his quiet grace reminds me that dignity has nothing to do with a glamorous job title. He sets the bar for how I want to treat strangers on tiring mornings.',
        craftNote: 'Answers the prompt\'s "quietly or from a distance" angle with an unforgettable everyday portrait.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Respecting the Long Comeback',
        text: 'I try not to put professional athletes on a pedestal, since we only see a small slice of who they really are. Still, I have huge respect for a distance runner I have followed for years who returned to top competition after two brutal knee surgeries and a long stretch of public doubt.\n\nWhat impressed me was not the comeback medal itself, though watching that finish gave me chills. It was the boring middle stretch nobody filmed for commercials: two winters of physical therapy, finishing near the back of small local races, and answering awkward press questions without snapping or making excuses. When reporters tried to frame her bad seasons as humiliation, she stayed unassuming and focused purely on the next month of training. Whenever my own long-term goals hit an embarrassing plateau, I take notes from her willingness to look mediocre in public while quietly rebuilding.',
        craftNote: 'Focuses on the unglamorous middle of resilience rather than the trophy moment, giving admiration real weight.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Quiet Courage of Starting Late',
        text: 'For the past three years, I have quietly admired a woman in my evening pottery class whose last name I did not even learn until last winter. Ruth is in her late sixties, spent four decades working as a hospital bookkeeper, and walked into a studio full of twenty-somethings with zero prior art training and clay immediately smeared across her glasses.\n\nMost adults I know, myself included, grow secretly allergic to looking clumsy once we pass thirty. We stay safely inside skills we already perform well. Ruth ignores that rule completely. During her first semester, half her bowls collapsed on the wheel into lopsided ashtrays, and she laughed harder at them than anyone else in the room. Yet she showed up twenty minutes early every Tuesday, studied the instructor\'s hands with fierce concentration, and stayed after class to wedge extra clay.\n\nLast month, she pulled a tall, pale-blue pitcher from the kiln with a curve so clean the entire studio stopped talking to look at it. What moves me about Ruth is not simply that she mastered a craft late in life; it is that she protected her curiosity from pride. Watching her from the next wheel over has made me braver about being a beginner again.',
        craftNote: 'Builds a tactile portrait around a subtle psychological theme (adult fear of looking clumsy) and lands cleanly on the blue pitcher image.',
      },
    ],
  },

  'c03-015': {
    id: 'c03-015',
    intro: 'Good advice rarely feels dramatic the day you hear it. Usually it sounds almost too simple at first, until real life hands you a messy decision and that single sentence suddenly clicks into focus.',
    jaIntro: '本当に役立つ助言は、聞いた瞬間には地味で当たり前に響くことが多いものです。ところが迷いや壁にぶつかったとき、そのひと言が急に意味を帯びて背中を押してくれます。',
    styles: ['Reflective', 'Personal', 'Narrative'],
    lexicon: {
      groups: [
        {
          theme: 'Receiving & Testing Advice',
          jaTheme: '助言を受け取り、試す',
          items: [
            {
              term: 'sink in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually be understood deeply after initial confusion or dismissal.',
              example: 'My professor\'s comment sounded blunt at first, and it took a year to truly sink in.',
            },
            {
              term: 'put into practice',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Actually apply an idea to real choices rather than merely agreeing with it.',
              example: 'Advice only becomes yours once you put it into practice on a hard day.',
            },
            {
              term: 'rule of thumb',
              pos: 'noun',
              depth: 'core',
              meaning: 'A simple, practical guideline that works reliably in everyday situations.',
              example: 'My father gave me a rule of thumb for big emails: draft angry, sleep once, send calm.',
            },
            {
              term: 'brush off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Dismiss or ignore advice quickly without giving it serious thought.',
              example: 'At eighteen, I brushed off her warning about protecting my sleep.',
            },
            {
              term: 'bear fruit',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Produce real, visible benefits after patience and steady effort.',
              example: 'Following his slow revision routine finally bore fruit during my thesis defense.',
            },
          ],
        },
        {
          theme: 'Qualities of Memorable Counsel',
          jaTheme: '忘れられない助言の特徴',
          items: [
            {
              term: 'practical',
              pos: 'adj',
              depth: 'core',
              meaning: 'Useful in concrete situations rather than vague or abstract.',
              example: 'The best mentors offer practical steps instead of glossy slogans.',
            },
            {
              term: 'cut through the noise',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Bring instant clarity when anxiety or too many opinions confuse you.',
              example: 'One calm question from my aunt cut through the noise of my career panic.',
            },
            {
              term: 'grounding',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Helping you come back to solid reality when stress pulls you off balance.',
              example: 'Her reminder to control only the next hour was deeply grounding.',
            },
            {
              term: 'perspective',
              pos: 'noun',
              depth: 'core',
              meaning: 'A wider, steadier view of what actually matters over time.',
              example: 'Talking with someone twenty years older restores perspective quickly.',
            },
          ],
        },
        {
          theme: 'Using Wisdom in Daily Choices',
          jaTheme: '日々の選択に生かす',
          items: [
            {
              term: 'fall back on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Turn to a reliable habit or principle when unsure what to do.',
              example: 'Whenever an interview makes me nervous, I fall back on my coach\'s breathing cue.',
            },
            {
              term: 'pause before reacting',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Give yourself a brief buffer before answering in haste or anger.',
              example: 'Learning to pause before reacting has saved me from at least a dozen unnecessary arguments.',
            },
            {
              term: 'spare myself',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Avoid needless stress, regret, or wasted effort.',
              example: 'Asking clarifying questions upfront spared me weeks of doing the wrong assignment.',
            },
            {
              term: 'reliably',
              pos: 'adv',
              depth: 'core',
              meaning: 'Consistently well across very different situations.',
              example: 'That single line has guided me reliably through both job offers and personal conflicts.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When [person] first told me "___", it sounded almost too simple to matter.',
          note: 'Sets up a relatable contrast between hearing advice and later discovering its depth.',
        },
        {
          frame: 'I finally understood what [he/she/they] meant the day ___',
          note: 'Transitions smoothly from the quote into a concrete real-life test.',
        },
        {
          frame: 'Whenever I feel tempted to ___, I still fall back on that rule and ___',
          note: 'Shows the advice actively working in your present life.',
        },
      ],
      distinctions: [
        {
          pair: 'advice vs. lecture',
          difference: 'Good advice respects your judgment and offers a clear tool you can test; a lecture talks down and tries to control your decision.',
        },
        {
          pair: 'cliche vs. maxim',
          difference: 'A cliche feels worn out and vague ("just believe in yourself"); a maxim compresses hard-won practical truth into one sharp, testable line.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'The exact advice',
          prompt: 'Who gave you this advice, and what were their actual words (or the clearest one-sentence version of it)?',
        },
        {
          id: 'w2',
          label: 'Your first reaction',
          prompt: 'When you first heard it, did you brush it off, feel confused, or recognize its truth right away?',
        },
        {
          id: 'w3',
          label: 'The real-world test',
          prompt: 'Describe one specific moment (at work, in school, or in a relationship) when you actually put that advice into practice.',
        },
        {
          id: 'w4',
          label: 'How it works for you now',
          prompt: 'How has this guideline changed your habits or spared you from a mistake you used to repeat?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Write the Hard Email, Then Wait Until Morning',
        text: 'The best piece of advice my father ever gave me was a simple rule of thumb: "Never send a frustrated message on the same evening you wrote it." When I started my first office job, I brushed it off because I thought fast replies looked more professional.\n\nA few months later, a coworker took credit for part of a report I had stayed late to finish. Furious, I typed a sharp email at ten o\'clock at night and hovered over the send button. Then my father\'s voice came back to me. I saved the draft, went to sleep, and reread it over coffee the next morning. Half of what I had written sounded petty and defensive. I deleted three paragraphs, walked over to his desk, and calmly clarified our next project roles instead. I still use that overnight rule reliably whenever my pride feels bruised.',
        craftNote: 'Uses a concrete workplace scenario to show exactly how one simple rule prevented a lasting regret.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Ask the Question Before You Pretend',
        text: 'During my first week as a nursing student, my clinical mentor noticed me nodding eagerly while a doctor rattled off unfamiliar abbreviations. After rounds, she pulled me aside and said, "Looking confused for ten seconds is cheap. Pretending you understand gets expensive." That line cut through the noise of my insecurity immediately.\n\nUntil then, I had spent years trying to protect my image by nodding first and Googling frantically later. Putting her advice into practice felt awkward at first. The very next afternoon, when a senior nurse gave fast instructions about an equipment setting I had never seen before, my old instinct screamed at me to stay quiet. Instead, I stopped her and asked her to walk me through it once slowly. Far from seeming annoyed, she smiled and showed me two safety tricks I would never have found online. That single habit has spared me countless quiet mistakes ever since.',
        craftNote: 'Quotes sharp, realistic mentor speech and tracks the uncomfortable physical step of actually applying it.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Judge the Work, Not the Mood',
        text: 'In college, whenever I felt overwhelmed by a blank page or a looming exam, I used to wait for a sudden surge of clarity before starting. One rainy November afternoon, my advisor, Professor Lin, listened to me complain for ten minutes about feeling uninspired and then offered a sentence that took years to fully sink in: "Do not ask how you feel about the task before you have given it twenty honest minutes."\n\nAt nineteen, that sounded almost unromantic, as if good work were merely plumbing. Only after entering adulthood did I see how compassionate the rule actually was. Feelings are notoriously unreliable witnesses at the starting line: fatigue disguises itself as hopelessness, and ordinary fear masquerades as boredom. When I began setting a simple twenty-minute timer without promising myself brilliance, something shifted. Half the time, momentum arrived around minute twelve once the friction of starting wore off. On the rarer days when my brain stayed genuinely foggy after twenty minutes, I stopped without guilt because I had tested reality instead of guessing.\n\nOver the past decade, I have applied Professor Lin\'s principle to hard conversations, morning exercise, and long creative projects. It taught me to separate mood from commitment, and to trust modest action over dramatic bursts of willpower.',
        craftNote: 'Moves thoughtfully from a student\'s dismissal of "unromantic" advice to a nuanced adult insight about friction, mood, and honest action.',
      },
    ],
  },

  'c03-016': {
    id: 'c03-016',
    intro: 'This prompt asks for rare honesty: placing a generous moment right beside a self-centered one without trying to polish either into a fairy tale. Looking closely at both shows how ordinary human decency and human weakness coexist in the same person.',
    jaIntro: 'このテーマは、自分の優しかった一面と身勝手だった一面を飾らず並べて見つめる問いです。立派に見せようとせず両方に向き合うことで、人としてのリアルな輪郭が浮かび上がります。',
    styles: ['Reflective', 'Personal', 'Narrative'],
    lexicon: {
      groups: [
        {
          theme: 'Quiet Generosity & Sacrifice',
          jaTheme: '見返りを求めない優しさ',
          items: [
            {
              term: 'put someone first',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Place another person\'s needs ahead of your own convenience or comfort.',
              example: 'For two exhausting months after her surgery, I put my sister\'s recovery first.',
            },
            {
              term: 'go out of my way',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Make an extra, inconvenient effort specifically to help someone.',
              example: 'He went out of his way to drive me across town in rush-hour traffic.',
            },
            {
              term: 'no strings attached',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Offered freely without expecting praise, favors, or repayment.',
              example: 'True generosity leaves no strings attached and keeps no mental receipt.',
            },
            {
              term: 'step up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Take responsibility willingly when someone else cannot carry a burden alone.',
              example: 'When my aunt broke her ankle, I stepped up to handle her groceries and bills.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Without announcing your kindness or seeking credit.',
              example: 'I quietly covered his bus pass and slipped it back into his coat pocket.',
            },
          ],
        },
        {
          theme: 'Self-Interest & Blind Spots',
          jaTheme: '利己心と自分の死角',
          items: [
            {
              term: 'look out for myself',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Prioritize your own comfort, image, or advantage over others.',
              example: 'In that moment, I was only looking out for myself and ignoring how stressed she felt.',
            },
            {
              term: 'rationalize',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Invent a reasonable-sounding excuse to justify an unfair or selfish act.',
              example: 'It was alarmingly easy to rationalize skipping her goodbye dinner because I felt tired.',
            },
            {
              term: 'inconsiderate',
              pos: 'adj',
              depth: 'core',
              meaning: 'Thoughtless about how your choices affect the people around you.',
              example: 'Canceling at the last minute without a real reason was simply inconsiderate.',
            },
            {
              term: 'keep score',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Mentally track favors so you feel owed something in return.',
              example: 'Generosity loses its warmth the second you start keeping score.',
            },
          ],
        },
        {
          theme: 'Holding Both Truths Honestly',
          jaTheme: '両面を誠実に受け止める',
          items: [
            {
              term: 'reckon with',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Face an uncomfortable personal truth directly instead of dodging it.',
              example: 'Writing down my most selfish act forced me to reckon with how pride shapes my choices.',
            },
            {
              term: 'self-preservation',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The understandable urge to protect your own energy, security, or pride.',
              example: 'Looking closely, what felt like self-preservation at the time crossed into plain selfishness.',
            },
            {
              term: 'make amends',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Repair harm sincerely through honest apology and changed behavior.',
              example: 'I could not undo leaving early, yet I tried to make amends the following week.',
            },
            {
              term: 'humbling',
              pos: 'adj',
              depth: 'core',
              meaning: 'Making you see your own flaws realistically without false pride.',
              example: 'Putting both memories side by side is a humbling reminder of how easily we slip.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When I think of my most selfless choice, it did not feel heroic at the time; it mostly felt like ___',
          note: 'Keeps generosity grounded and avoids sounding self-congratulatory.',
        },
        {
          frame: 'At the time, I rationalized my selfishness by telling myself ___, though the truth was ___',
          note: 'Peels back an honest layer of self-justification.',
        },
        {
          frame: 'Placing those two moments side by side reminds me that ___',
          note: 'Connects both halves of the prompt into a single reflective closing.',
        },
      ],
      distinctions: [
        {
          pair: 'selfish vs. self-protective',
          difference: 'Self-protective sets a healthy boundary when you are genuinely depleted; selfish takes comfort or advantage at someone else\'s clear expense.',
        },
        {
          pair: 'selfless vs. people-pleasing',
          difference: 'Selfless care comes from genuine freedom and empathy; people-pleasing comes from fear of disapproval and often builds hidden resentment.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'The generous act',
          prompt: 'Recall a time you gave up time, money, credit, or comfort for someone else without expecting anything back. What did it actually cost you?',
        },
        {
          id: 'w2',
          label: 'The selfish act',
          prompt: 'Recall a moment when you put your own convenience, pride, or comfort ahead of someone who was counting on you.',
        },
        {
          id: 'w3',
          label: 'The excuse you told yourself',
          prompt: 'During the selfish moment, what story or excuse did you use in your own head to make it feel acceptable?',
        },
        {
          id: 'w4',
          label: 'What the contrast shows',
          prompt: 'When you look at both choices together, what difference in your mood, fear, or attention separated the two versions of you?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Candid & Grounded',
        title: 'Two Choices From the Same Year',
        text: 'The most selfless thing I have done happened three summers ago, when my friend Mateo injured his back right before moving out of his third-floor apartment. I had already booked a weekend train ticket to visit the coast, and I was exhausted from a long month at work. Still, Mateo had no family nearby, so I canceled my trip, borrowed my cousin\'s van, and spent Saturday hauling boxes down narrow stairs with him. It was tiring, yet helping him with no strings attached felt completely right.\n\nMy most selfish moment happened only a few months earlier, and I still feel embarrassed about it. My younger sister called asking if I could help her practice for a major job interview that evening. I told her I was buried under work deadlines, when in truth I just wanted to lie on my couch and watch a show in peace. Placing those two memories next to each other is humbling. Both choices came from the same person, and the main difference was whether I let ordinary tiredness win.',
        craftNote: 'Tells both halves plainly without boasting about the good act or hiding behind excuses for the bad one.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Giving Up the Promotion, Keeping the Silence',
        text: 'A few years ago, my manager offered me the chance to lead a visible client account right as a close teammate, Priya, was returning from family leave. She had built most of the early proposal before stepping away, and I knew taking sole credit would quietly erase months of her work. I told my manager the account belonged to both of us and insisted Priya take the lead seat in the kickoff meeting. Stepping back stung my ambition a little, yet watching her thrive in that room felt far cleaner than a solo win ever could.\n\nIf I am equally honest about my most selfish act, it goes back to college. My roommate was struggling badly through his first semester away from home and kept knocking on my door just to talk. Instead of making half an hour for him, I started wearing headphones even when nothing was playing so he would leave me alone. I rationalized it as protecting my study schedule, though I really just did not want to sit with someone else\'s sadness. I made amends later by inviting him into our weekend meals, yet I have never forgotten how easy it is to dress up coldness as being "busy."',
        craftNote: 'Contrasts an active choice of integrity at work with a passive, relatable form of selfishness (wearing silent headphones).',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Thin Line Between Care and Convenience',
        text: 'People tend to imagine selflessness as something dramatic, like diving into a river, and selfishness as villainy. In my actual life, both have looked far smaller and far more ordinary.\n\nThe most selfless period I have lived through was the autumn my mother recovered from knee replacement surgery while my father was working double shifts to cover medical bills. For six weeks, I shifted my remote job to start at dawn so I could drive her to physical therapy, cook low-sodium lunches, and sit through slow, frustrated afternoons when her mobility barely seemed to budge. Nothing about those weeks was cinematic; mostly I was sleepy, behind on my own errands, and learning how to help without making her feel helpless.\n\nMy most selfish act happened years earlier, and it still makes me wince because nobody even called me out for it. When an old friend went through an ugly breakup right as my own career was taking off, I gradually stopped returning her calls promptly. Her grief felt heavy beside my good news, so I let days stretch into weeks, convincing myself she probably needed space. Looking back, I have had to reckon with the real reason: I did not want her sorrow to interrupt my comfortable season. Seeing both episodes clearly has cured me of thinking I am simply a "good" or "flawed" person. Character is not a permanent trophy; it is decided fresh every time someone else\'s need collides with my convenience.',
        craftNote: 'Strips away theatrical ideas of virtue and vice, revealing how real character is tested in quiet collisions between care and convenience.',
      },
    ],
  },

  'c03-018': {
    id: 'c03-018',
    intro: 'Young people hear plenty of warnings about grades, money, and mistakes. Think instead about the one steady, honest piece of encouragement you wish someone had offered you when you were trying to figure out who you were.',
    jaIntro: '若い世代は成績や進路、失敗への注意なら何度も耳にしています。そうした説教ではなく、迷いながら歩んでいた頃の自分にかけてほしかった、率直で温かい励ましの言葉を考えてみましょう。',
    styles: ['Personal', 'Conversational', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Warm Reassurance & Patience',
          jaTheme: '焦りをほぐす温かい安心感',
          items: [
            {
              term: 'take your time',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Move at an honest pace without letting comparison rush your choices.',
              example: 'You do not have to decide your whole life at nineteen; take your time learning what fits.',
            },
            {
              term: 'figure things out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually discover answers through trial, error, and lived experience.',
              example: 'Most adults who look confident are still figuring things out behind the scenes.',
            },
            {
              term: 'room to grow',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Space to make beginner mistakes, change your mind, and improve.',
              example: 'Give yourself room to grow instead of expecting mastery on day one.',
            },
            {
              term: 'steadying',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Calmly reassuring when pressure or doubt feels loud.',
              example: 'Sometimes a single steadying sentence matters more than a two-hour speech.',
            },
            {
              term: 'at your own pace',
              pos: 'collocation',
              depth: 'core',
              meaning: 'According to your own readiness rather than someone else\'s timetable.',
              example: 'Building a real life at your own pace beats sprinting down the wrong road.',
            },
          ],
        },
        {
          theme: 'Resilience Through Awkward Stages',
          jaTheme: '不器用な時期を越える力',
          items: [
            {
              term: 'stumble',
              pos: 'verb',
              depth: 'core',
              meaning: 'Make an awkward mistake or hit a temporary setback while learning.',
              example: 'Everyone stumbles early on; a bad semester is not a permanent label.',
            },
            {
              term: 'outlast',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Endure longer than an uncomfortable season, doubt, or embarrassment.',
              example: 'You will outlast the awkwardness of feeling like the newest person in the room.',
            },
            {
              term: 'bounce back',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Recover energy and confidence after a disappointment.',
              example: 'You are far tougher than you think, and you will bounce back from closed doors.',
            },
            {
              term: 'detour',
              pos: 'noun',
              depth: 'core',
              meaning: 'An unexpected change in direction that can still lead somewhere worthwhile.',
              example: 'What feels like a wasted detour at twenty often becomes your favorite skill at thirty.',
            },
          ],
        },
        {
          theme: 'Protecting Curiosity & Self-Respect',
          jaTheme: '好奇心と自尊心を守る',
          items: [
            {
              term: 'compare yourself to',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Measure your worth unfairly against other people\'s highlight reels.',
              example: 'Try not to compare your rough draft to someone else\'s finished chapter.',
            },
            {
              term: 'speak up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Share your question, boundary, or idea even when your voice shakes.',
              example: 'Speak up when you are curious; asking honest questions makes you sharper, not weaker.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Without needing applause or instant proof from everyone watching.',
              example: 'Keep showing up quietly for the things that genuinely interest you.',
            },
            {
              term: 'worth listening to',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Deserving of respect and attention, even without years of credentials.',
              example: 'Your instincts are already worth listening to, even while you are still learning.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'People will probably tell you to ___, but I want you to remember ___',
          note: 'Sets your encouragement apart from standard adult advice.',
        },
        {
          frame: 'Right now, [worry] probably feels permanent, yet ___',
          note: 'Offers genuine perspective without dismissing how heavy young anxieties feel.',
        },
        {
          frame: 'You do not have to be ___ in order to deserve ___',
          note: 'Releases perfectionism in one clear, memorable sentence.',
        },
      ],
      distinctions: [
        {
          pair: 'encouraging vs. dismissive',
          difference: 'Encouraging honors that a challenge feels genuinely hard while expressing trust in the person; dismissive brushes feelings away with "oh, you\'ll be fine, it\'s nothing."',
        },
        {
          pair: 'mentor vs. preach',
          difference: 'Mentoring speaks alongside someone with warmth and humility; preaching lectures from above as if you never stumbled yourself.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'Who you are speaking to',
          prompt: 'Picture a real younger sibling, cousin, student, or niece/nephew (or a specific age like 16 or 21). What pressure are they carrying right now?',
        },
        {
          id: 'w2',
          label: 'One core message',
          prompt: 'If you could leave them with just one honest encouraging idea instead of ten rules, what would it be?',
        },
        {
          id: 'w3',
          label: 'Proof from your own life',
          prompt: 'What small detour, mistake, or slow start from your own past makes this message credible rather than hollow?',
        },
        {
          id: 'w4',
          label: 'Tone check',
          prompt: 'How can you sound warm and grounded (like an older friend who is still learning) rather than preachy?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'You Do Not Need the Whole Map Yet',
        text: 'If I could tell my younger brother one encouraging thing right now, it would be this: you do not need to have your entire future figured out at twenty. When I was his age, I felt panicked whenever classmates announced clear five-year plans while I was still unsure what job I even wanted. Every wrong turn felt like falling permanently behind.\n\nLooking back now, almost nobody I know ended up on the straight line they drew in college. My own path included a major switch and a year working at a neighborhood bookshop that felt like a detour at the time, yet taught me how to talk to anyone. I want my brother to take his time, stay curious, and give himself room to grow. Stumbling early does not ruin your story; it simply gives you real experience to build on.',
        craftNote: 'Backs up reassurance with a concrete personal detour (switching majors, working at a bookshop) so it feels earned rather than preachy.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Being Bad at Something First Is Normal',
        text: 'To my sixteen-year-old niece, who is currently terrified of joining her school\'s debate club because the older students already sound polished: please stop waiting until you feel confident before you walk into the room. Nobody starts smooth. The people who look effortless up at the podium spent their first six months mispronouncing words, losing their notes, and sweating through their sleeves.\n\nI used to skip classes, auditions, and conversations whenever I suspected I might look clumsy. All that protected was my pride, while costing me years of fun and friendship. Give yourself permission to be an awkward beginner out loud. Ask the simple question, stumble through your first speech, and laugh when your voice cracks. You will outlast the embarrassment in a week, and six months from now you will be amazed at how steady you sound. Your voice is already worth listening to, even while it is still practicing.',
        craftNote: 'Addresses a realistic teenage fear directly with lively, vivid specifics and warm older-relative candor.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Protect What Makes You Curious',
        text: 'If I were sitting across a diner table from a younger cousin just stepping into adulthood, I would skip the usual speeches about working hard or playing it safe. Plenty of voices will remind them to be practical. Instead, I would tell them to protect the quiet, slightly odd things that genuinely hold their attention, even when those interests do not look impressive on a resume.\n\nAround twenty-two, it is remarkably easy to hand over your compass to comparison. You watch friends announce promotions, graduate programs, or neat milestones online, and you start editing your own curiosity to match what earns quick applause. I fell into that trap for nearly four years, chasing goals that sounded respectable at family dinners while feeling strangely hollow on Monday mornings. What eventually pulled me back was returning to an old, unglamorous habit I had loved at seventeen: drawing maps and studying how neighborhoods are built.\n\nSo here is my encouragement: let yourself build a life at your own pace, and measure your days by whether you feel awake inside them, not solely by how smoothly they explain themselves to strangers. You will bounce back from rejected applications and bruised pride far faster than you think. Stay kind to yourself while you figure things out, and remember that a slower, truer road is never a wasted one.',
        craftNote: 'Offers counter-cultural encouragement ("protect what genuinely holds your attention") grounded in an honest confession about chasing applause.',
      },
    ],
  },

  'x03-003': {
    id: 'x03-003',
    intro: 'We pass hundreds of strangers every week without trading more than a nod. Yet once in a while, a tiny flash of shared humor, generosity, or unspoken recognition breaks through the routine and stays warm in memory for years.',
    jaIntro: '私たちは毎週何百人もの見知らぬ人とすれ違いますが、ごくまれに、ささやかな親切や笑い、言葉少なな共感が日常をふっと照らし、何年も記憶に残ることがあります。',
    styles: ['Narrative', 'Personal', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Fleeting Moments in Public',
          jaTheme: '街角での一瞬の交差',
          items: [
            {
              term: 'passerby',
              pos: 'noun',
              depth: 'core',
              meaning: 'Someone walking past a place by chance at the exact moment something happens.',
              example: 'A kind passerby caught my rolling oranges before they reached the crosswalk.',
            },
            {
              term: 'cross paths',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Meet someone briefly and unexpectedly during ordinary routines.',
              example: 'We crossed paths for barely ninety seconds on a rainy train platform.',
            },
            {
              term: 'knowing smile',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A brief smile showing instant shared understanding without needing words.',
              example: 'The tired parent across the aisle gave me a knowing smile when my grocery bag tore.',
            },
            {
              term: 'break the ice',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Ease quiet stiffness among strangers with a warm comment or joke.',
              example: 'Her dry remark about the broken elevator instantly broke the ice among six commuters.',
            },
            {
              term: 'fleeting',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Lasting only a short moment, yet still striking or memorable.',
              example: 'It was a fleeting exchange, barely four sentences, yet it shifted my whole mood.',
            },
          ],
        },
        {
          theme: 'Unexpected Grace & Humor',
          jaTheme: '思いがけない親切とユーモア',
          items: [
            {
              term: 'catch someone off guard',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Surprise someone pleasantly when they expected indifference or rush.',
              example: 'The cashier\'s genuine concern caught me off guard after a brutal afternoon.',
            },
            {
              term: 'small gesture',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A modest act of thoughtfulness that costs little yet means a lot.',
              example: 'Holding an umbrella over a stranger\'s stroller is a small gesture nobody forgets.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Calm and willing to pause for a second even in a busy place.',
              example: 'His unhurried kindness stood out sharply in the middle of a crowded terminal.',
            },
            {
              term: 'chuckle',
              pos: 'verb',
              depth: 'core',
              meaning: 'Laugh softly and warmly in amusement.',
              example: 'We both chuckled at the sheer absurdity of standing soaked beside a "Sunny Skies" billboard.',
            },
          ],
        },
        {
          theme: 'Why the Memory Lingers',
          jaTheme: '記憶に残り続ける理由',
          items: [
            {
              term: 'linger',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Stay gently present in memory long after the event ended.',
              example: 'I never learned her name, yet her calmness has lingered with me for six winters.',
            },
            {
              term: 'restore my faith',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Gently renew trust in ordinary human warmth when feeling cynical.',
              example: 'Watching three commuters lift a stroller up the subway stairs restored my faith in city life.',
            },
            {
              term: 'briefly',
              pos: 'adv',
              depth: 'core',
              meaning: 'For just a moment or short span of time.',
              example: 'We stood briefly under the bakery awning and talked like old neighbors.',
            },
            {
              term: 'unspoken solidarity',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A sudden sense of being in the same human boat with a stranger.',
              example: 'During the midnight flight delay, an unspoken solidarity grew among everyone at Gate 12.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I never learned [his/her/their] name, yet I still remember ___',
          note: 'Creates an immediate sense of warmth and literary focus for a brief encounter.',
        },
        {
          frame: 'Up until that minute, my day had been ___; then a stranger simply ___',
          note: 'Establishes the emotional backdrop so the small kindness lands with full weight.',
        },
        {
          frame: 'The whole exchange lasted less than a minute, yet it left me feeling ___',
          note: 'Highlights the contrast between brevity and lasting impact.',
        },
      ],
      distinctions: [
        {
          pair: 'polite vs. warm',
          difference: 'Polite follows expected social scripts ("excuse me", "have a nice day"); warm adds real human presence and attention.',
        },
        {
          pair: 'intrusive vs. attentive',
          difference: 'Intrusive pushes past someone\'s comfort with unwanted questions; attentive notices a quiet need and helps lightly without demanding thanks.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性のレンズ',
      steps: [
        {
          id: 'w1',
          label: 'Where and how you felt',
          prompt: 'Set the ordinary public scene (a bus stop, grocery aisle, rainy street, waiting room) and note what mood you were carrying right before it happened.',
        },
        {
          id: 'w2',
          label: 'One vivid detail of the stranger',
          prompt: 'What tiny physical or vocal detail (a bright coat, a tired voice, a grocery cart, a laugh) helps the reader picture this person immediately?',
        },
        {
          id: 'w3',
          label: 'The small moment itself',
          prompt: 'What exact action, gesture, or line passed between you in those few seconds?',
        },
        {
          id: 'w4',
          label: 'Why it stayed with you',
          prompt: 'Why do you think this brief meeting lingered in your mind when thousands of larger days faded away?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Two Quarters at the Laundromat',
        text: 'Three winters ago, I had one of those exhausted weeks where everything minor goes wrong at once. On Friday night, I dragged two heavy bags of wet clothes to the corner laundromat, loaded a dryer, and realized I was fifty cents short and the change machine was out of order. I stood there staring at my pockets, ready to cry over two quarters.\n\nBefore I could even pull my clothes back out, an older woman folding towels at the next table walked over and dropped two quarters into my palm with a warm smile. When I offered to pay her back through a phone app, she shook her head and chuckled. "Just fold them while they are warm," she said, and went right back to her socks. It was such a small gesture, yet it caught me off guard and turned my whole evening around. Even now, I keep a few spare quarters in my coat pocket just in case.',
        craftNote: 'Grounds the kindness in a relatable low moment and closes with a concrete habit the narrator adopted afterward.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Solidarity in the Downpour',
        text: 'Last April, a sudden cloudburst trapped about eight of us under the narrow green awning of a closed dry cleaner on Oak Street. Everyone started out in classic commuter posture: shoulders hunched, eyes glued to weather apps, pretending nobody else existed. Then a city bus splashed straight through a curb puddle, sending a theatrical wave directly over a man in a neat gray suit and right across my canvas sneakers.\n\nFor one frozen second, it could have gone either way. Instead, the soaked businessman looked down at his trousers, looked over at my dripping shoes, and said dryly, "Well, at least the forecast said ten percent chance of rain." That single line broke the ice completely. Three strangers burst out laughing, a woman with a giant golf umbrella offered to escort an elderly neighbor across the corner, and for ten minutes an unspoken solidarity warmed up the whole sidewalk. When the rain finally thinned, we walked off in different directions like reluctant teammates parting ways.',
        craftNote: 'Captures how city frost melts in one shared absurd moment, using crisp dialogue and playful phrasing.',
      },
      {
        depth: 'Advanced',
        angle: 'Sensory & Descriptive',
        title: 'The Tissue Pack on the Late Train',
        text: 'I never learned her name, and I only saw her face reflected faintly in the dark subway window across from me. It was past nine on a Tuesday in November, the evening my family\'s old dog had been put to sleep, and I had managed to stay composed all day until the train rattled onto the bridge. Somewhere over the black water, my eyes began to sting and spill over silently, the humiliating kind of public crying you try to disguise by staring fiercely at a transit map.\n\nThe woman sitting beside me in a worn wool coat did not ask invasive questions or turn to stare. She simply reached into her canvas tote, set a neat unopened pack of tissues quietly onto my knee, and patted the back of my hand once, lightly, before returning her eyes to her paperback. Not a single word crossed between us. Two stops later, she tucked her bookmark in, stood up, and stepped out onto the bright platform without looking back to collect gratitude.\n\nWhat has lingered with me for years is the exact calibration of her kindness. She offered warmth without intruding on my privacy, giving me shelter inside a crowded fluorescent car. Whenever a city feels rushed or impersonal, I still think of that small white pack of tissues and the quiet art of noticing someone without making them perform a story.',
        craftNote: 'Distinguishes attentive grace from intrusive curiosity, using sensory contrast (dark window, fluorescent car, wool coat) to achieve quiet emotional resonance.',
      },
    ],
  },

  'c12-001': {
    id: 'c12-001',
    intro: 'Writing to a friend about an ordinary day is an exercise in noticing what is actually worth telling. Skip the hour-by-hour clock log and pick the two or three small moments, annoyances, or surprises that gave today its real flavor.',
    jaIntro: '友人へ今日あったことを伝える手紙は、時間割を順に書くより「今日という日の味わい」が出た小さな出来事や気づきを2、3選んで語るほうが生き生きとします。',
    styles: ['Personal', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Casual Epistolary Openers & Flow',
          jaTheme: '親しい手紙の書き出しと流れ',
          items: [
            {
              term: 'made me think of you',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Reminded me warmly of a friend during an ordinary moment.',
              example: 'I walked past a bakery selling cardamom buns today, and it immediately made me think of you.',
            },
            {
              term: 'quick update',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A light, friendly summary of recent news without formality.',
              example: 'Just sending a quick update from my desk before I forget half of today.',
            },
            {
              term: 'turns out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Used conversationally to introduce a small surprise or twist.',
              example: 'Turns out the "five-minute errand" took nearly an hour and a half.',
            },
            {
              term: 'by the way',
              pos: 'idiom',
              depth: 'core',
              meaning: 'A casual bridge to add a related side thought naturally.',
              example: 'By the way, did you ever finish that mystery novel you started last week?',
            },
            {
              term: 'wind down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Slowly relax and let go of busy energy at the end of the day.',
              example: 'I am finally winding down with herbal tea while the street outside gets quiet.',
            },
          ],
        },
        {
          theme: 'Describing the Tempo of a Day',
          jaTheme: '一日のテンポや気分を表す',
          items: [
            {
              term: 'hectic',
              pos: 'adj',
              depth: 'core',
              meaning: 'Packed with nonstop motion, errands, or minor interruptions.',
              example: 'The morning was hectic from the moment my alarm failed to ring.',
            },
            {
              term: 'drag on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Continue far longer than expected in a tiring or dull way.',
              example: 'Our afternoon budget call dragged on forty minutes past schedule.',
            },
            {
              term: 'small victory',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A modest win that brightens an otherwise ordinary day.',
              example: 'Catching the express train with ten seconds to spare felt like a genuine small victory.',
            },
            {
              term: 'unusually',
              pos: 'adv',
              depth: 'core',
              meaning: 'More noticeably than on a typical weekday.',
              example: 'The park was unusually still at lunchtime, with crisp light across the pond.',
            },
            {
              term: 'take the edge off',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Soften stress, tiredness, or irritation slightly.',
              example: 'Walking home through the cooler air really took the edge off a long Tuesday.',
            },
          ],
        },
        {
          theme: 'Warm Sign-Offs & Connection',
          jaTheme: '相手を気遣う結びの言葉',
          items: [
            {
              term: 'how is your week shaping up?',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A natural, friendly question turning attention back to the friend.',
              example: 'Enough about my desk drama: how is your week shaping up over there?',
            },
            {
              term: 'catch up properly',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Have an unhurried call or visit soon instead of rushed texts.',
              example: 'Let us catch up properly over coffee this weekend if you have an hour free.',
            },
            {
              term: 'spare you the details',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Playfully skip boring specifics to keep the letter lively.',
              example: 'I will spare you the details of our printer jam, though it nearly defeated three adults.',
            },
            {
              term: 'salvage the evening',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Rescue the rest of a rough day with one pleasant ritual.',
              example: 'Cooking garlic noodles from scratch completely salvaged the evening.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Today started out ___, then took a funny turn when ___',
          note: 'Gives an everyday recap narrative shape instead of a flat list of tasks.',
        },
        {
          frame: 'The highlight of the whole day was honestly something tiny: ___',
          note: 'Invites sensory specificity and conversational warmth.',
        },
        {
          frame: 'Anyway, tell me how ___ went on your end.',
          note: 'Keeps a letter genuinely two-way rather than a diary monologue.',
        },
      ],
      distinctions: [
        {
          pair: 'busy vs. hectic',
          difference: 'Busy can feel productive and steady; hectic specifically implies rushed, scattered motion with little room to breathe.',
        },
        {
          pair: 'chatty vs. rambling',
          difference: 'Chatty sounds lively, personal, and easy to read; rambling loses focus and wanders through dull details without a point.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Personal)',
      jaArchetype: '手紙の組み立て（個人的な手紙）',
      steps: [
        {
          id: 'w1',
          label: 'Who is reading this?',
          prompt: 'Picture one specific friend reading your letter over coffee. What tone fits the two of you (playful, relaxed, reflective)?',
        },
        {
          id: 'w2',
          label: 'Two or three anchors',
          prompt: 'Pick just 2 or 3 moments from today (a small mishap, a funny detail, a quiet pause) rather than reciting every hour from breakfast to bedtime.',
        },
        {
          id: 'w3',
          label: 'The bridge to your friend',
          prompt: 'What moment today reminded you of them, or what inside joke/shared interest can you drop in naturally?',
        },
        {
          id: 'w4',
          label: 'Turning back to them',
          prompt: 'What warm question or casual next-step invitation will close the letter so it feels like a real conversation?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'A Slow Rainy Thursday',
        text: 'Dear Maya,\n\nI hope your week is going smoothly. I am finally winding down at the kitchen table with a mug of tea, and I wanted to send a quick note about my day because a tiny moment this morning made me think of you.\n\nIt rained all morning, so my walk to the train was slower than usual. On the corner near the library, the little corner bakery was testing a fresh batch of cinnamon rolls, and the smell drifted half a block down the wet street. Naturally, I gave in and bought one before work. The office itself was fairly quiet today, which let me finish a report I had been putting off since Monday. That felt like a genuine small victory. On my way home, the rain finally cleared and the sky turned pale orange over the rooftops.\n\nHow is your week shaping up? Let us catch up properly over lunch next Saturday if you are free.\n\nWarmly,\nKenji',
        craftNote: 'Skips dull hour-by-hour reporting and picks three clean sensory beats (rain, cinnamon rolls, orange sky) with a warm closing question.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Surviving the Great Printer Rebellion',
        text: 'Hey Jordan,\n\nYou would have laughed if you had been sitting across from me today. My Tuesday started out fairly ordinary, then turned into a minor comedy almost immediately. First, I left my umbrella on the bus despite checking the forecast twice. Then, right before our eleven o\'clock presentation, the office printer decided to jam so thoroughly that three grown adults spent twenty minutes peering inside it with phone flashlights like amateur mechanics. I will spare you the technical details, except to say my fingers are still slightly gray with toner.\n\nThankfully, the afternoon took a much better turn. Our meeting went smoothly even without printed handouts, and a coworker brought homemade lemon bars to the break room just as my energy crashed. Walking home in cool air really took the edge off, and I salvaged the evening by making a huge bowl of pasta and ignoring my inbox completely.\n\nBy the way, how did your dentist appointment go, and are we still on for trivia Friday night?\n\nTalk soon,\nSam',
        craftNote: 'Uses crisp comic exaggeration ("like amateur mechanics") and conversational transitions ("By the way") that sound genuinely spoken.',
      },
      {
        depth: 'Advanced',
        angle: 'Sensory & Descriptive',
        title: 'Notes From an Unusually Still Afternoon',
        text: 'Dear Claire,\n\nI am writing this from the window seat while the kettle clicks off behind me, trying to catch the strange quiet of today before tomorrow rushes in and erases it.\n\nNothing dramatic happened, which is probably why the day felt so vivid. My morning appointments canceled at the last minute, handing me two unscheduled hours that felt like finding forgotten cash in a winter coat pocket. Instead of filling the gap with errands, I walked over to the botanical conservatory and sat near the ferns while the city hummed softly outside the glass. Turns out an hour of damp green air and zero notifications resets the mind better than three cups of espresso. Later, while picking up groceries on the way back, I watched a toddler carefully inspect every single orange in the bin as though choosing a jewel, and her grandfather waited without hurrying her once. It struck me how rarely I let an ordinary Tuesday unfold at that speed.\n\nNow the streetlamps are buzzing on down the block, and I am about to roast some vegetables and put on that old acoustic record you lent me last autumn. Write back whenever you have a breather and tell me what has been occupying your corner of the world.\n\nAlways,\nHannah',
        craftNote: 'Elevates a quiet, plotless day through sharp noticing (forgotten cash in a coat pocket, toddler picking an orange) without losing intimate letter warmth.',
      },
    ],
  },

  'c12-003': {
    id: 'c12-003',
    intro: 'Writing to a childhood friend bridges two versions of yourself: the kid who shared playgrounds, bikes, or classrooms, and the adult looking back across the years. One vivid shared memory can reconnect you faster than pages of life summaries.',
    jaIntro: '幼なじみへの手紙は、昔一緒に遊んだ子ども時代の自分と、いまの自分とをつなぐ橋のようなものです。近況を詰め込むより、二人だけが覚えている小さな記憶をひとつ添えると、一気に距離が縮まります。',
    styles: ['Personal', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Shared Childhood Memory',
          jaTheme: '子ども時代の共通の記憶',
          items: [
            {
              term: 'way back when',
              pos: 'idiom',
              depth: 'core',
              meaning: 'A warm, conversational way to refer to an earlier chapter long ago.',
              example: 'I still smile thinking about our terrible lemonade stand way back when we were nine.',
            },
            {
              term: 'vividly',
              pos: 'adv',
              depth: 'core',
              meaning: 'With clear, bright detail as if the memory happened recently.',
              example: 'I still vividly remember the squeak of your backyard swing in July.',
            },
            {
              term: 'partner in crime',
              pos: 'idiom',
              depth: 'core',
              meaning: 'A playful close friend who joined in every harmless childhood scheme.',
              example: 'You were my favorite partner in crime during those endless summer afternoons.',
            },
            {
              term: 'time capsule',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An object, smell, or song that instantly brings back an entire past era.',
              example: 'Hearing that old video-game theme felt like opening a time capsule to your living room.',
            },
            {
              term: 'hang out on the curb',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Sit casually outdoors together with nowhere urgent to be.',
              example: 'Half my happiest memories are just hanging out on the curb eating melting popsicles.',
            },
          ],
        },
        {
          theme: 'Reconnecting Across the Years',
          jaTheme: '歳月を越えて再びつながる',
          items: [
            {
              term: 'out of the blue',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Unexpectedly, after a long stretch without regular contact.',
              example: 'I hope this note does not feel too out of the blue after so many quiet years.',
            },
            {
              term: 'cross my mind',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Come into your thoughts gently and unexpectedly.',
              example: 'Whenever autumn smells like dry leaves, our walk home from elementary school crosses my mind.',
            },
            {
              term: 'stay grounded',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Remember who you really are underneath adult roles and pressures.',
              example: 'Talking to someone who knew me at age eight always helps me stay grounded.',
            },
            {
              term: 'no pressure at all',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A gracious way to remove obligation when reaching out after a long gap.',
              example: 'No pressure at all to write a long reply; I just wanted to say hello.',
            },
          ],
        },
        {
          theme: 'Honoring Who You Both Became',
          jaTheme: '成長したお互いを認め合う',
          items: [
            {
              term: 'wonder how you have been',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Express warm, genuine curiosity about an old friend\'s current life.',
              example: 'I have often wondered how you have been since your family moved to Oregon.',
            },
            {
              term: 'shape who I am',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Leave a lasting imprint on your personality, humor, or values.',
              example: 'Those summers riding bikes past sunset quietly shaped who I am today.',
            },
            {
              term: 'bittersweet',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Carrying warm fondness mixed with gentle sadness that time has passed.',
              example: 'Driving past our old elementary school felt strangely bittersweet last month.',
            },
            {
              term: 'rooting for you',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Quietly cheering for someone\'s happiness and success from afar.',
              example: 'Even from across the country, I am still rooting for you.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Something tiny happened this week that sent me straight back to ___',
          note: 'A natural, unforced reason to write to a childhood friend after years apart.',
        },
        {
          frame: 'If you had told our ten-year-old selves that ___, we would have ___',
          note: 'Creates instant charm by linking childhood imagination with adult reality.',
        },
        {
          frame: 'Even though our lives went in different directions, I still appreciate how you ___',
          note: 'Honors the lasting gift of an early friendship without pretending nothing changed.',
        },
      ],
      distinctions: [
        {
          pair: 'nostalgic vs. sentimental',
          difference: 'Nostalgic carries warm, clear-eyed longing for a real past moment; sentimental can tip into overly sugary idealization.',
        },
        {
          pair: 'reach out vs. intrude',
          difference: 'Reaching out offers warm connection with zero pressure; intruding expects immediate closeness or an instant reply after years of silence.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Personal)',
      jaArchetype: '手紙の組み立て（個人的な手紙）',
      steps: [
        {
          id: 'w1',
          label: 'The trigger',
          prompt: 'What small sight, smell, place, or passing season made this childhood friend cross your mind right now?',
        },
        {
          id: 'w2',
          label: 'One shared scene',
          prompt: 'Pick one vivid concrete memory only the two of you share (a bike route, a neighborhood tree, a silly club, a shared school bus).',
        },
        {
          id: 'w3',
          label: 'Brief honest snapshot of now',
          prompt: 'In three or four sentences, what would surprise your ten-year-old selves about your life today?',
        },
        {
          id: 'w4',
          label: 'Warm, no-pressure close',
          prompt: 'What genuine question about their current life (and easy opening to reconnect) feels right for how long it has been?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Walking Past Our Old Corner Store',
        text: 'Dear Leo,\n\nI hope this message does not feel too out of the blue. I was back in our hometown visiting my parents last weekend, and walking past the corner grocery on Maple Street immediately made you cross my mind. They finally repainted the faded blue awning, though the squeaky front door sounds exactly the same.\n\nI still vividly remember riding our bikes there after school to split a bag of pretzels and read comic books on the curb until the streetlights came on. If you had told our eleven-year-old selves that I would end up working as an accountant and baking sourdough bread on weekends, we both would have laughed out loud. I have often wondered how you have been and whether you ever stuck with drawing.\n\nNo pressure at all to write a long reply, yet if you ever pass through Chicago, coffee is on me. I hope life has been treating you kindly.\n\nWarmly,\nDevon',
        craftNote: 'Uses a hometown return as a natural reason to write and keeps the invitation warm and zero-pressure.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Remembering the Worlds Worst Treehouse',
        text: 'Hey Tessa,\n\nA hardware store commercial came on the radio this morning and opened an entire time capsule in my head: suddenly I was remembering the summer we tried to build a "fort" behind your garage using crooked scrap plywood and approximately four hundred bent nails. Honestly, it is a miracle neither of us needed stitches, and an even bigger miracle your dad let that lopsided wooden box stay standing until October.\n\nYou were the best partner in crime a shy kid could have asked for. Back then, I used to follow your lead into every neighborhood adventure because you never worried about looking silly. Weirdly enough, that boldness quietly shaped who I am today. Last month I finally signed up for a community theater class at age thirty-two, and half the reason I did not bolt from the parking lot was thinking, "Tessa would already be volunteering for the loudest part."\n\nHow is Seattle treating you these days? Drop me a line whenever life slows down for five minutes. I am always rooting for you.\n\nBest,\nPriya',
        craftNote: 'Links one hilarious concrete childhood artifact (the crooked plywood fort) directly to an adult act of courage.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'To the Friend Who Knew Me Before I Edited Myself',
        text: 'Dear Daniel,\n\nIt has been almost eight years since we traded more than a quick birthday line, so I hope finding a real letter in your inbox feels like a pleasant surprise rather than an obligation. Yesterday I heard an old piano etude drifting out of an open apartment window on my walk home, and for five full seconds I was twelve years old again, sitting cross-legged on your living room rug while we avoided practicing and invented terrible ghost stories instead.\n\nThe older I get, the more bittersweet and rare childhood friendships seem. Almost everyone I meet now knows only the finished adult version of me: the job title, the careful habits, the practiced stories. You are one of the handful of people alive who knew me before I learned how to edit myself for strangers. You saw my awful haircuts, my stubborn fear of deep swimming pools, and my boundless excitement over finding a single intact arrowhead near the creek.\n\nMy life looks calmer now than I ever predicted back then. I teach middle school science, live in a slightly drafty duplex with a rescued terrier, and still read too late into the night. I hope whatever chapter you are standing in feels spacious and honest. If you ever feel like swapping a longer update over a phone call, I would love to hear your voice again.\n\nWith old fondness,\nNadia',
        craftNote: 'Explores the deeper meaning of childhood witnesses ("who knew me before I learned how to edit myself") with clean sensory grounding.',
      },
    ],
  },

  'c12-004': {
    id: 'c12-004',
    intro: 'Many of the warmest things we feel toward a parent, grandparent, or elder relative stay unspoken during rushed visits and holiday noise. A letter gives you quiet space to say clearly what you notice and appreciate.',
    jaIntro: '親や祖父母、年上の親戚への感謝や敬意は、帰省や電話の慌ただしさの中ではつい言いそびれがちです。手紙という静かな形だからこそ、普段照れくさくて伝えられない思いをまっすぐ届けられます。',
    styles: ['Personal', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Recognizing Quiet Sacrifices',
          jaTheme: '言葉にされなかった支えに気づく',
          items: [
            {
              term: 'sink in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Become fully appreciated only after growing older and gaining experience.',
              example: 'Only after running my own home did the effort behind your daily meals truly sink in.',
            },
            {
              term: 'steady hand',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Calm, dependable care that keeps a family grounded through difficulty.',
              example: 'Your steady hand guided all of us through years we barely realized were hard.',
            },
            {
              term: 'never took credit',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Did generous work quietly without asking for praise or attention.',
              example: 'You handled half the family\'s worries and never took credit for any of it.',
            },
            {
              term: 'patience',
              pos: 'noun',
              depth: 'core',
              meaning: 'Willingness to endure noise, mistakes, or slow growth without losing kindness.',
              example: 'Looking back, I am amazed by the patience you showed during my stubborn teenage years.',
            },
            {
              term: 'carry with me',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Keep a relative\'s values, sayings, or warmth active inside daily life.',
              example: 'I still carry with me the way you always welcomed neighbors with hot tea.',
            },
          ],
        },
        {
          theme: 'Warm Family Details & Heritage',
          jaTheme: '家族の記憶と受け継ぐもの',
          items: [
            {
              term: 'pass down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Hand a skill, recipe, story, or value from an older generation to a younger one.',
              example: 'Thank you for passing down your love of gardening and your terrible puns.',
            },
            {
              term: 'at the time',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Back during an earlier age before you understood the fuller picture.',
              example: 'At the time I was too impatient to notice how early you woke up to drive me to practice.',
            },
            {
              term: 'home-cooked',
              pos: 'adj',
              depth: 'core',
              meaning: 'Prepared with personal care in a family kitchen rather than bought quickly.',
              example: 'Nothing tastes quite as comforting as your home-cooked stew on a gray evening.',
            },
            {
              term: 'deeply',
              pos: 'adv',
              depth: 'core',
              meaning: 'With genuine, lasting feeling rather than surface politeness.',
              example: 'I do not say this aloud often enough, yet I deeply admire your resilience.',
            },
          ],
        },
        {
          theme: 'Saying It Plainly Without Awkwardness',
          jaTheme: '照れずにまっすぐ届ける表現',
          items: [
            {
              term: 'long overdue',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Deserved much earlier and finally being expressed now.',
              example: 'This thank-you note is long overdue, especially for everything you did last winter.',
            },
            {
              term: 'put into words',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Express a strong feeling clearly in speech or writing.',
              example: 'It is easier for me to put my gratitude into words on paper than over a quick phone call.',
            },
            {
              term: 'cherish',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Hold an ordinary memory or relationship close as something precious.',
              example: 'I cherish those slow afternoons we spent sorting old photographs on your porch.',
            },
            {
              term: 'take care of yourself',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A warm closing wish urging an elder relative to rest and stay well.',
              example: 'Please take care of yourself this month and let Uncle Luis help carry the mulch bags.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When I was younger, I thought ___; now I see how much ___ it took.',
          note: 'Honors an elder relative by revealing newly matured understanding.',
        },
        {
          frame: 'I am not always great at saying this aloud, so I wanted to put it on paper: ___',
          note: 'Acknowledge family reserve honestly so warmth feels authentic, never stiff.',
        },
        {
          frame: 'Whenever I [small daily habit], I find myself thinking of how you ___',
          note: 'Shows how their influence lives on concretely in your daily routines.',
        },
      ],
      distinctions: [
        {
          pair: 'grateful vs. indebted',
          difference: 'Grateful feels warm, free, and loving; indebted can sound heavy, transactional, or burdened by a debt you owe.',
        },
        {
          pair: 'respectful vs. formal',
          difference: 'Respectful honors an elder\'s wisdom while staying affectionate; overly formal can feel distant and stiff with your own family.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Personal)',
      jaArchetype: '手紙の組み立て（個人的な手紙）',
      steps: [
        {
          id: 'w1',
          label: 'Who you are writing to',
          prompt: 'Choose one specific elder relative (a mother, father, grandmother, grandfather, aunt, or uncle). What natural greeting fits them?',
        },
        {
          id: 'w2',
          label: 'One remembered detail',
          prompt: 'Pick one concrete habit, meal, piece of work, or kindness of theirs that you barely appreciated as a kid but understand clearly now.',
        },
        {
          id: 'w3',
          label: 'What you inherited from them',
          prompt: 'What phrase, practical skill, humor, or quiet value of theirs still shows up in your own adult life today?',
        },
        {
          id: 'w4',
          label: 'A warm present-day wish',
          prompt: 'Close with a genuine question about their week, a concrete plan to visit or call, or one tender wish for their health and rest.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Remembering Early-Morning Rides',
        text: 'Dear Dad,\n\nI know we just spoke on Sunday, and neither of us is very comfortable with long speeches on the phone, so I wanted to put something into words on paper instead.\n\nThis week I had to wake up at five-thirty for an early airport run, and stepping out into the dark cold driveway suddenly reminded me of high school swim practice. For three entire winters, you woke up before sunrise to warm up the car, pack a thermos of hot chocolate, and drive me across town without complaining once. At the time, I was too sleepy to say more than a mumbled thanks before slamming the door. Now that I manage my own schedule, it has finally sunk in how much quiet love and patience those mornings took.\n\nThank you for showing me what steady care looks like. I will call you this weekend, and please take care of yourself while the weather stays icy.\n\nLove,\nRachel',
        craftNote: 'Explains why a written letter fits a quiet father-daughter dynamic and focuses on one vivid winter habit.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Still Trying to Match Your Soup Recipe',
        text: 'Dear Grandma,\n\nI attempted your ginger chicken soup again last night after catching a stubborn head cold, and I am officially reporting that mine still tastes only about seventy percent as good as yours. I followed every step you told me over the phone, yet I suspect you are still hiding one secret move you do automatically without measuring.\n\nStanding at my stove chopping scallions made me realize how much of my sense of home comes straight from your kitchen. Even when I was a restless teenager rushing through dinner to get back to my friends, you never made me feel hurried or lectured. You simply packed leftovers into recycled butter tubs and sent me off with a gentle reminder to wear a scarf. I carry your unhurried warmth with me now whenever I host friends at my own apartment.\n\nHow are your tomato seedlings holding up on the windowsill? Save me a chair on the porch next month; I am bringing fresh peaches and a notebook so I can finally write down your real recipe.\n\nLove always,\nMei',
        craftNote: 'Weaves playful warmth (the mystery soup step, recycled butter tubs) seamlessly into sincere gratitude.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Seeing Your Courage More Clearly Now',
        text: 'Dear Mom,\n\nThis letter is long overdue, though part of the reason I could not have written it ten years ago is that I did not yet have the life experience to understand what I was thanking you for.\n\nWhen I was growing up, I saw the surface of our home: clean school uniforms ready by Monday, bills paid on time, calm dinners even during lean months. I assumed adulthood simply ran smoothly if you were organized. Living on my own through a few unpredictable years has finally pulled back the curtain. I now understand how much fear you must have absorbed quietly so my brother and I could grow up feeling safe. You worked long shifts, navigated a second language in bank offices and parent meetings, and still sat down at nine o\'clock at night to quiz me on spelling words with a steady hand and zero self-pity.\n\nI notice your habits surfacing in me almost daily now: the way I double-check locks before bed, the way I bring fruit when visiting a sick neighbor, and the refusal to panic when plans break down. You never asked for praise or took credit for the shelter you built for us. I simply want you to know that I see it clearly now, and I cherish both your strength and the softer, funnier side of you I get to know better every year.\n\nPlease rest your knees this week and let me cook dinner when I drive down on Saturday.\n\nWith all my love,\nCarlos',
        craftNote: 'Captures the adult realization that childhood security was actively built through hidden parental labor, closing gently in the present.',
      },
    ],
  },

  'c12-005': {
    id: 'c12-005',
    intro: 'Teachers and mentors rarely get to see what happens years after a student walks out of their classroom or workshop. Sharing one specific habit, phrase, or spark of confidence that stayed with you is one of the rarest gifts you can send them.',
    jaIntro: '恩師やメンターは、教え子が教室や職場を離れたあとにどう育ったかを後から知る機会があまりありません。当時心に残った言葉や、いまも生きている姿勢を具体的に伝える手紙は、何よりの贈り物になります。',
    styles: ['Personal', 'Reflective', 'Practical'],
    lexicon: {
      groups: [
        {
          theme: 'Reconnecting Respectfully',
          jaTheme: '敬意を込めて近況を届ける',
          items: [
            {
              term: 'hope this finds you well',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A warm, courteous opening when writing to someone after time apart.',
              example: 'I hope this note finds you well as another fall semester gets underway.',
            },
            {
              term: 'cross my path',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Enter your life at a meaningful moment and change its course.',
              example: 'I still feel remarkably fortunate that you crossed my path during my junior year.',
            },
            {
              term: 'brief update',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A concise, readable life update that respects a busy mentor\'s time.',
              example: 'I wanted to share a brief update and let you know how often your classes still help me.',
            },
            {
              term: 'lasting impression',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A deep mark left on your thinking or character years later.',
              example: 'Your calm way of questioning easy answers left a lasting impression on me.',
            },
          ],
        },
        {
          theme: 'Naming What Stayed With You',
          jaTheme: 'いまも生きている教えを描く',
          items: [
            {
              term: 'plant a seed',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Introduce an idea or confidence that grows steadily long afterward.',
              example: 'Your margin note on my lab report planted a seed that led straight to my current field.',
            },
            {
              term: 'stay with me',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Remain clear, useful, and vivid through later seasons of life.',
              example: 'Your insistence on listening before arguing has stayed with me in every job since.',
            },
            {
              term: 'rigor',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Careful, thorough standards paired with intellectual honesty.',
              example: 'You paired rigor with kindness in a way that made hard work feel worthwhile.',
            },
            {
              term: 'find my voice',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Gain the clarity and courage to express your own thinking openly.',
              example: 'Your seminar was the first room where I felt brave enough to find my voice.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Without calling attention to the gesture or expecting thanks.',
              example: 'You quietly pushed me toward the fellowship even when I doubted I belonged there.',
            },
          ],
        },
        {
          theme: 'Warm Appreciation & Closure',
          jaTheme: '心からの感謝と結び',
          items: [
            {
              term: 'pass along',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Share a lesson or kindness with new students, colleagues, or juniors.',
              example: 'Whenever I train new hires, I find myself passing along the checklist you taught us.',
            },
            {
              term: 'genuinely',
              pos: 'adv',
              depth: 'core',
              meaning: 'Truly and sincerely, beyond polite convention.',
              example: 'I wanted you to know how genuinely your encouragement mattered during a shaky year.',
            },
            {
              term: 'thoughtful',
              pos: 'adj',
              depth: 'core',
              meaning: 'Attentive, careful, and considerate of another person\'s individual growth.',
              example: 'Few teachers take the time to write such thoughtful responses to rough drafts.',
            },
            {
              term: 'grateful',
              pos: 'adj',
              depth: 'core',
              meaning: 'Warmly thankful for guidance or care received.',
              example: 'I remain deeply grateful for the patience you showed an overly anxious student.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'It has been [number] years since I sat in your [class/studio], yet ___ still comes back to me whenever ___',
          note: 'Bridges the time gap immediately with a specific proof of lasting impact.',
        },
        {
          frame: 'You may not remember [small specific moment], but for me it changed how I ___',
          note: 'Mentors are moved most by small moments they did not realize were life-changing.',
        },
        {
          frame: 'I wanted you to hear directly that the time you invested in your students truly carries on.',
          note: 'A grounded, sincere closing sentiment free of exaggerated flattery.',
        },
      ],
      distinctions: [
        {
          pair: 'appreciation vs. flattery',
          difference: 'Appreciation points to specific moments, habits, or lessons that genuinely helped you; flattery uses big empty superlatives ("the greatest teacher ever").',
        },
        {
          pair: 'cordial vs. stiff',
          difference: 'Cordial blends respectful warmth with natural phrasing; stiff hides genuine feeling behind overly bureaucratic wording.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Personal)',
      jaArchetype: '手紙の組み立て（個人的な手紙）',
      steps: [
        {
          id: 'w1',
          label: 'Remind them gently who you are',
          prompt: 'How should you open so they immediately remember you (the year, class, workshop, or workplace you shared)?',
        },
        {
          id: 'w2',
          label: 'One unforgettable classroom or mentoring moment',
          prompt: 'Name one specific remark, correction, question, or small act of trust from them that they might not even know stayed with you.',
        },
        {
          id: 'w3',
          label: 'Where their lesson lives today',
          prompt: 'Give a crisp update on what you are doing now and connect it directly to something you learned from them.',
        },
        {
          id: 'w4',
          label: 'Warm, unhurried closing',
          prompt: 'Close with sincere gratitude and zero pressure for a lengthy reply (or a modest offer to grab coffee if you live nearby).',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Still Using Your Margin Advice Five Years Later',
        text: 'Dear Ms. Hernandez,\n\nI hope this letter finds you well. It has been five years since I graduated from Oakridge High School and sat in the second row of your senior biology class, so I wanted to send a brief update and thank you for how much your teaching stayed with me.\n\nYou may not remember this, but after I failed my first lab exam, I came to your room ready to drop the course. Instead of lecturing me about grades, you spread my notebook across your desk and showed me how to draw simple diagrams of each process instead of memorizing paragraphs word for word. That single afternoon planted a seed. I stuck with science, finished my degree in environmental studies last spring, and now work at a local water-testing lab.\n\nWhenever I feel overwhelmed by a complicated report, I still reach for a blank sheet of paper and sketch it out first. Thank you for taking those twenty extra minutes with a discouraged teenager.\n\nWarmly,\nOwen Brooks',
        craftNote: 'Orients the teacher cleanly in line two, highlights one concrete 20-minute moment, and shows the direct outcome five years later.',
      },
      {
        depth: 'Developing',
        angle: 'Practical & Grounded',
        title: 'Passing Along Your Workshop Habit',
        text: 'Dear David,\n\nI hope your studio in Portland is thriving this spring. Every time I train a new apprentice in my carpentry shop here in Minneapolis, your voice shows up right on cue, so I figured it was finally time to write and tell you.\n\nDuring the two years I worked as your junior helper, you paired rigor with remarkable patience. I still remember ruining an entire walnut tabletop by rushing the final sanding pass right before a Friday delivery. I braced for a lecture. Instead, you calmly measured the scratch, showed me how to repair the edge cleanly, and said, "Speed comes later; honesty with the joint comes first." That line has stayed with me through every project I have built since.\n\nLast month I opened a small two-person workshop of my own, and I find myself passing along your exact rhythm: check the tools, slow down before the final cut, and never hide a mistake under dark stain. No need to rush a reply, though if you are ever out this way, lunch is entirely on me.\n\nWith genuine gratitude,\nAndre Wilson',
        craftNote: 'Uses craft-specific detail (walnut tabletop, sanding pass, dark stain) to make the mentor\'s influence concrete and unmistakable.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Quiet Courage You Modeled in Seminar',
        text: 'Dear Professor Okafor,\n\nI hope this note reaches you during a calmer stretch of the academic year. Nearly a decade has passed since I took your twentieth-century ethics seminar, yet a habit you modeled every Tuesday afternoon has returned to me repeatedly this winter, and I wanted you to know how far its ripple traveled.\n\nWhen I entered your classroom at twenty, I treated discussion like a contest to sound certain as fast as possible. What left a lasting impression on me was watching how calmly you said, "I am not sure yet; let us sit with that tension for a minute," whenever a student asked a truly hard question. Seeing an accomplished scholar welcome uncertainty without defensiveness quietly rewired how I listen. Your seminar was the first room where I learned to trade cleverness for real curiosity.\n\nToday I mediate workplace and community disputes, a job where almost nobody walks in willing to admit they might be missing half the picture. In tense rooms, I still borrow your posture: slow down, name the real disagreement fairly, and let silence do its honest work. Teachers rarely get to witness what grows long after grades are submitted, so please accept this overdue note as proof that your thoughtfulness keeps working out in the world.\n\nWith lasting respect and warm regards,\nHannah Kim',
        craftNote: 'Captures a subtle intellectual habit (welcoming uncertainty without defensiveness) and traces its evolution into adult professional life.',
      },
    ],
  },

  'c12-006': {
    id: 'c12-006',
    intro: 'Catching up with a once-inseparable friend after several quiet years can feel intimidating: where do you even begin? Skip the exhaustive timeline and share the true headlines, one honest shift in who you are now, and genuine warmth about seeing them again.',
    jaIntro: '何年も会っていない親友への近況報告は、どこから話せばいいか迷うものです。出来事を年表のように並べるより、いまの暮らしの輪郭や自分の変化、また会いたい気持ちを率直に伝えるほうが心に届きます。',
    styles: ['Personal', 'Conversational', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Warmly Bridging a Long Gap',
          jaTheme: '長い空白を温かく埋める',
          items: [
            {
              term: 'way too long',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An honest, friendly acknowledgment that years slipped by fast.',
              example: 'It has been way too long since we sat at the same table and talked for three hours.',
            },
            {
              term: 'fly by',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Pass surprisingly fast while daily life stays busy.',
              example: 'I still cannot believe four whole years flew by since your move to Austin.',
            },
            {
              term: 'short version',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A lively, readable summary of big life updates without rambling.',
              example: 'Here is the short version of the last three years before we get on a real call.',
            },
            {
              term: 'no awkwardness',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Freedom from guilt or stiffness despite a long stretch without talking.',
              example: 'What I love about our friendship is knowing we can jump back in with no awkwardness.',
            },
          ],
        },
        {
          theme: 'Summarizing Real Life Changes',
          jaTheme: '暮らしや自分の変化を語る',
          items: [
            {
              term: 'settle into',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually grow comfortable in a new city, home, or job.',
              example: 'It took a full winter, yet I have finally settled into Denver and even found a favorite diner.',
            },
            {
              term: 'plot twist',
              pos: 'noun',
              depth: 'core',
              meaning: 'An unexpected turn in work, love, or habits that would surprise an old friend.',
              example: 'Biggest plot twist of the past two years: I adopted a senior beagle and learned to garden.',
            },
            {
              term: 'mellow out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Become calmer and less frantic than an earlier younger version of yourself.',
              example: 'You would probably laugh at how much I have mellowed out since our late-night studio days.',
            },
            {
              term: 'ups and downs',
              pos: 'idiom',
              depth: 'core',
              meaning: 'The natural mixture of bright seasons and rough patches.',
              example: 'Like everyone else, I have had my ups and downs, including a tough stretch switching careers.',
            },
            {
              term: 'quietly proud',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Pleased with a personal milestone without bragging loudly.',
              example: 'I am quietly proud that I finally ran a half-marathon after talking about it for a decade.',
            },
          ],
        },
        {
          theme: 'Inviting Genuine Reconnection',
          jaTheme: '再会や対話へつなげる',
          items: [
            {
              term: 'long overdue',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Needed and hoped for after a long wait.',
              example: 'A proper weekend visit is long overdue once our schedules calm down.',
            },
            {
              term: 'bring me up to speed',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Tell me everything important that has happened in your life recently.',
              example: 'Write back whenever you get a quiet night and bring me up to speed on everything.',
            },
            {
              term: 'miss your laugh',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Express specific personal affection rather than a generic "miss you."',
              example: 'Honestly, I miss your laugh and your blunt advice when I overthink simple choices.',
            },
            {
              term: 'unfiltered',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Honest and real rather than polished like a social-media highlight reel.',
              example: 'Skip the polite highlights; I want the real, unfiltered version of how you are doing.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Here is the short version of my life since we last saw each other: ___',
          note: 'Organizes several years of updates into a brisk, readable paragraph.',
        },
        {
          frame: 'The biggest plot twist you would never have guessed back then is ___',
          note: 'Adds charm and bridges who you used to be with who you are today.',
        },
        {
          frame: 'Enough of my highlights and detours - tell me the real version of how ___',
          note: 'Invites deep, honest reciprocity instead of stiff small talk.',
        },
      ],
      distinctions: [
        {
          pair: 'catching up vs. boasting',
          difference: 'Catching up shares both genuine wins and honest bumps with warmth; boasting reads like an annual newsletter designed to impress.',
        },
        {
          pair: 'apologetic vs. warm',
          difference: 'Spending three paragraphs apologizing for not writing makes a letter heavy; one light line ("way too long!") followed by genuine curiosity feels much warmer.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Personal)',
      jaArchetype: '手紙の組み立て（個人的な手紙）',
      steps: [
        {
          id: 'w1',
          label: 'Opening without heavy guilt',
          prompt: 'How will you acknowledge the years since you last met in one warm, natural sentence without drowning the opening in apologies?',
        },
        {
          id: 'w2',
          label: 'Three real headlines',
          prompt: 'Pick 2 or 3 honest chapters from the past few years (a move, a work shift, a surprise new habit, a rough patch you survived).',
        },
        {
          id: 'w3',
          label: 'One specific thing you miss',
          prompt: 'Name one small habit, joke, or quality of theirs you genuinely miss right now.',
        },
        {
          id: 'w4',
          label: 'Next real step',
          prompt: 'Propose an easy next step (a Sunday video coffee, trading voice notes, or planning a visit) alongside two real questions about their world.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Four Years in Two Cups of Coffee',
        text: 'Dear Sofia,\n\nIt has been way too long since we sat across from each other and talked until the cafe closed. I cannot believe four full years have flown by since I moved east for graduate school. Every time I see a yellow raincoat or hear that old band we played nonstop in college, I think of you and promise myself I will write a real letter instead of a hurried holiday text.\n\nHere is the short version of life on my end. After finishing my program, I took a job at a public library here in Boston, and I genuinely love it. My apartment is small and the radiator clanks all winter, yet it is five minutes from a quiet park. The biggest plot twist is that I finally learned to cook decent meals instead of surviving on toast and frozen dumplings. I have had a few lonely months adjusting to a new city, though lately it is starting to feel like home.\n\nI miss your laugh and your steady advice. Write back whenever you have a free evening and bring me up to speed on your family, your photography, and everything in between.\n\nLove,\nGrace',
        craftNote: 'Keeps a four-year update crisp, lively, and honest by balancing small wins with an admission of early loneliness.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Plot Twists, Bad Paint Jobs, and Calling Soon',
        text: 'Hey Marcus,\n\nFive years without seeing your face in person feels slightly ridiculous, especially considering we used to eat Tuesday tacos together like clockwork. I am skipping the dramatic guilt trip about how bad we both are at scheduling and jumping straight into a proper catch-up.\n\nLife over here has had plenty of ups and downs, mostly good once the dust settled. Remember how I swore I would never leave Chicago and never adopt a dog? Well, I now live in a creaky blue bungalow outside Madison with a sixty-pound shelter mutt named Barnaby who snores louder than a lawnmower. Workwise, I left agency consulting last autumn after burning out badly, took two terrifying months off to breathe, and joined a small local architecture studio where nobody emails me on Sundays. I am quietly proud that I actually pulled the plug before completely losing my mind.\n\nEnough of my chaotic recap. I want the real, unfiltered version of how Seattle is treating you, how your dad\'s recovery went, and whether you are still playing rec-league basketball. Are you free for a long phone call some Sunday morning this month?\n\nYour old friend,\nBen',
        craftNote: 'Uses playful self-irony ("swore I would never...") and skips polite gloss to invite an equally candid reply.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Checking In From a Quieter Chapter',
        text: 'Dear Amina,\n\nSix years is a strange stretch of time: long enough for two people to change cities, jobs, and routines completely, yet short enough that I still instinctively save articles and weird street signs in my head to show you before remembering you are three time zones away.\n\nIf I had to describe my past few years honestly, I would say I finally stopped trying to sprint through adulthood. For a while after we last met in New York, I kept chasing bigger titles because momentum felt safer than asking whether I even liked the view. Two years ago, a rough winter forced me to slow down, leave that company, and rebuild a smaller, steadier life near the coast. Today I work four days a week as a freelance editor, grow mostly crooked carrots in a community garden plot, and sleep eight hours without waking up rehearsing Monday\'s meetings. You would probably be amazed at how much I have mellowed out, though I still talk far too fast when I get excited about a good book.\n\nI often wonder what versions of ourselves we have grown into while life stayed busy. Even across years of sparse texts, you remain one of the rare people whose judgment and tenderness feel anchored inside me. Whenever you have an unhurried evening, tell me what brings you joy lately, what has tested you, and whether there is any chance we could meet halfway in the fall for a long overdue weekend.\n\nAlways fondly,\nClaire',
        craftNote: 'Moves past mere logistics to describe an internal shift in pacing, honoring both change and enduring closeness.',
      },
    ],
  },

  'c12-007': {
    id: 'c12-007',
    intro: 'Gratitude becomes genuinely moving the moment it gets specific. Instead of writing "thank you for everything," point to one concrete season, ordinary kindness, or quiet habit that carried you further than your loved one probably realized.',
    jaIntro: '感謝の言葉は、具体的になった瞬間にぐっと胸に響きます。「いつもありがとう」と大きくまとめるのではなく、支えてもらった具体的な場面や、相手が気づいていないさりげない優しさを丁寧に言葉にしてみましょう。',
    styles: ['Personal', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Specific, Grounded Gratitude',
          jaTheme: '具体的でまっすぐな感謝',
          items: [
            {
              term: 'take for granted',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Fail to notice or thank someone for steady care because it happens so reliably.',
              example: 'Because you handle mornings so smoothly, I never want to take your care for granted.',
            },
            {
              term: 'make a world of difference',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Change a difficult situation or mood dramatically for the better.',
              example: 'Your quiet reassurance before my surgery made a world of difference.',
            },
            {
              term: 'go unnoticed',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Happen without anyone pausing to acknowledge the thought behind it.',
              example: 'I wanted you to know that none of your small kindnesses go unnoticed.',
            },
            {
              term: 'thoughtfulness',
              pos: 'noun',
              depth: 'core',
              meaning: 'Attentive care shown by noticing what another person needs before they ask.',
              example: 'Your thoughtfulness shows up in how you always leave the porch light on for me.',
            },
          ],
        },
        {
          theme: 'Steady Support & Presence',
          jaTheme: '揺るがない支えと寄り添い',
          items: [
            {
              term: 'anchor',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A person whose calm steadiness keeps you grounded during rough periods.',
              example: 'Through every move and job scare this year, you have been my anchor.',
            },
            {
              term: 'stand by',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Stay loyal and supportive during someone\'s hardest stretches.',
              example: 'Thank you for standing by me during the months when I was hard to live with.',
            },
            {
              term: 'generous',
              pos: 'adj',
              depth: 'core',
              meaning: 'Giving freely of patience, attention, and warmth without counting costs.',
              example: 'You are so generous with your patience whenever my anxiety spikes.',
            },
            {
              term: 'lift the weight',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Make an emotional or practical burden noticeably lighter to carry.',
              example: 'Simply sitting beside me while I sorted hospital bills helped lift the weight.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Without fanfare or expectation of applause.',
              example: 'You quietly refilled my water glass and kept the apartment calm while I studied.',
            },
          ],
        },
        {
          theme: 'Expressing Deep Affection Cleanly',
          jaTheme: '飾らずに愛着を伝える',
          items: [
            {
              term: 'pause and say',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Intentionally step out of daily rush to voice appreciation clearly.',
              example: 'Before another busy week swallows us up, I wanted to pause and say thank you.',
            },
            {
              term: 'safe harbor',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A relationship where you feel sheltered, accepted, and able to rest.',
              example: 'Coming home to you feels like stepping into a safe harbor after loud days.',
            },
            {
              term: 'grateful beyond measure',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Feeling deep appreciation that ordinary polite phrases barely hold.',
              example: 'I am grateful beyond measure for the life we are building one ordinary day at a time.',
            },
            {
              term: 'never lose sight of',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Keep remembering clearly what matters most, even during routine stress.',
              example: 'Even when we are tired and distracted, I never lose sight of how lucky I am to share life with you.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'In the rush of ordinary weeks, it is easy to let ___ go unnoticed, so I want to say it clearly today:',
          note: 'Explains why you are writing a letter on an ordinary day rather than waiting for a holiday.',
        },
        {
          frame: 'I am grateful not just for the big moments like ___, but for the small Tuesday habits like ___',
          note: 'Pairs milestone loyalty with everyday domestic tenderness.',
        },
        {
          frame: 'Being loved by you has made me ___',
          note: 'Honors how a loved one\'s care actively shapes your better self.',
        },
      ],
      distinctions: [
        {
          pair: 'thankful vs. indebted',
          difference: 'Thankful celebrates shared love and generosity openly; indebted can make kindness sound like a transaction needing repayment.',
        },
        {
          pair: 'tender vs. melodramatic',
          difference: 'Tender speaks calmly and specifically from real life; melodramatic piles up grand clichés that could fit anyone.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Personal)',
      jaArchetype: '手紙の組み立て（個人的な手紙）',
      steps: [
        {
          id: 'w1',
          label: 'Who is holding this letter?',
          prompt: 'Choose one loved one (a partner, parent, sibling, or chosen-family friend). Why write to them today rather than waiting for a birthday?',
        },
        {
          id: 'w2',
          label: 'Three small things they do',
          prompt: 'List 2 or 3 quiet, ordinary things they do regularly that might easily go unnoticed during busy weeks.',
        },
        {
          id: 'w3',
          label: 'One harder season they stood through',
          prompt: 'Recall one stressful, sad, or uncertain period when their steady presence made a real difference.',
        },
        {
          id: 'w4',
          label: 'A sincere, grounded closing',
          prompt: 'End with one honest wish or promise that fits your real daily life together.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'For the Small Things on Ordinary Weeks',
        text: 'Dear Rosa,\n\nIt is not your birthday or our anniversary, yet before another busy week starts, I wanted to pause and say thank you properly.\n\nIn the middle of work schedules, errands, and grocery lists, it is far too easy to let steady kindness go unnoticed. I see all the small ways you take care of us every day: leaving the porch light on when my shift runs late, setting aside the crispest toast in the morning, and listening calmly when I complain about the same office problem three nights in a row. None of those moments look dramatic from the outside, yet together they make our small apartment feel like the safest place I know.\n\nThank you for your patience, your humor, and your daily thoughtfulness. I never want to take you for granted.\n\nLove always,\nLuis',
        craftNote: 'Demonstrates that gratitude lands deepest on an ordinary weekday when tied to three unmistakable household habits.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Thank You for Staying Through a Foggy Year',
        text: 'Dear Hannah,\n\nNow that this difficult year is finally easing up, I wanted to put my gratitude on paper so you know how deeply I felt your support when I barely had the words to thank you in real time.\n\nWhen my father fell ill last autumn and my schedule collapsed into hospital visits and late-night paperwork, I was distracted, exhausted, and probably not very cheerful company. You did not wait for me to ask for help or make me feel guilty for being unavailable. You showed up with hot soup in glass jars, watered my balcony plants while I was out of town, and texted simple check-ins that ended with "no need to reply." Those five words alone lifted a huge weight off my shoulders on the hardest nights.\n\nHaving a friend who stands by you when life is messy rather than fun is rare. Now that the fog is clearing, let me finally cook dinner for you next week and hear everything happening in your life.\n\nGratefully yours,\nKeiko',
        craftNote: 'Zooms in on one exact compassionate phrase ("no need to reply") to show how real care feels during exhaustion.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Architecture of a Shared Life',
        text: 'Dear Caleb,\n\nI was watching you repair the wobbly kitchen chair this morning before work, humming softly off-key with a pencil tucked behind your ear, and it struck me how completely my understanding of love has changed since I met you.\n\nEarlier in my life, I thought devotion belonged mainly to grand declarations and dramatic gestures. Living beside you has taught me something far quieter and far sturdier. You are my anchor not because you try to erase hard days, but because you meet them without panic or resentment. When my career hit a humiliating dead end two winters ago, you did not rush in with hollow pep talks; you made room for my grief, adjusted our budget without a single sigh, and quietly reminded me of the curiosity I still had left.\n\nI am grateful beyond measure for the safe harbor we have built out of ordinary pieces: shared Saturday coffee, honest apologies when either of us snaps out of tiredness, and the unspoken certainty that neither of us has to face bad news alone. Being loved steadily by you has made me braver, gentler, and far more honest with myself. I never want to lose sight of what a gift that is.\n\nWith all my love,\nTessa',
        craftNote: 'Opens with an affectionate domestic image (repairing a chair, humming off-key) and deepens into a mature definition of devotion.',
      },
    ],
  },

  'c12-010': {
    id: 'c12-010',
    intro: 'A genuine apology clears the air only when it puts repair ahead of self-defense. Focus on naming what went wrong cleanly, acknowledging how it felt on your friend\'s side, and leaving space for them to respond in their own time.',
    jaIntro: '誠実な謝罪が関係を修復するのは、言い訳よりも相手の気持ちに目を向けたときです。何がすれ違いを生んだのかを素直に認め、相手にどう響いたかを受け止めたうえで、返事を急かさず余白を残して書いてみましょう。',
    styles: ['Personal', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Owning Your Part Cleanly',
          jaTheme: '自分の非を素直に認める',
          items: [
            {
              term: 'own my part',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Take honest responsibility for your share of a conflict without shifting blame.',
              example: 'I want to own my part in how tense Saturday night became.',
            },
            {
              term: 'handle poorly',
              pos: 'collocation',
              depth: 'core',
              meaning: 'React clumsily, impatiently, or unfairly to a sensitive situation.',
              example: 'Looking back, I handled that conversation poorly and spoke way too sharply.',
            },
            {
              term: 'jump to conclusions',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Assume the worst quickly without checking the full facts first.',
              example: 'Instead of asking what you meant, I jumped to conclusions and got defensive.',
            },
            {
              term: 'no excuse',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Clarify that stress or fatigue explains context without excusing unkindness.',
              example: 'I was exhausted from work, though that is no excuse for brushing you off.',
            },
            {
              term: 'misread',
              pos: 'verb',
              depth: 'core',
              meaning: 'Interpret a friend\'s words, tone, or silence inaccurately.',
              example: 'I completely misread your brief message as annoyance when you were simply overwhelmed.',
            },
          ],
        },
        {
          theme: 'Recognizing the Other Side',
          jaTheme: '相手の立場と痛みを受け止める',
          items: [
            {
              term: 'come across as',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Be experienced or heard in a particular way regardless of intention.',
              example: 'I see now how my silence must have come across as cold and dismissive.',
            },
            {
              term: 'fair enough',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Acknowledge plainly that someone\'s frustration or boundary is reasonable.',
              example: 'If you felt sidelined by how I planned the trip, that is completely fair enough.',
            },
            {
              term: 'put myself in your shoes',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Imagine honestly how the event looked and felt from your friend\'s perspective.',
              example: 'Once I cooled down and put myself in your shoes, I saw why my remark stung.',
            },
            {
              term: 'hurtful',
              pos: 'adj',
              depth: 'core',
              meaning: 'Causing real emotional pain or disappointment.',
              example: 'Making a joke about something you trusted me with was careless and hurtful.',
            },
          ],
        },
        {
          theme: 'Repairing Without Pressure',
          jaTheme: '急かさずに修復を願う',
          items: [
            {
              term: 'clear the air',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Talk honestly so lingering tension or resentment dissolves.',
              example: 'Our friendship matters far too much to me not to reach out and clear the air.',
            },
            {
              term: 'talk it through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Discuss a misunderstanding calmly until both people feel heard.',
              example: 'Whenever you feel ready, I would really like to grab coffee and talk it through.',
            },
            {
              term: 'in your own time',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Whenever the other person feels ready, with zero pressure for instant forgiveness.',
              example: 'Please take space if you need it and reply in your own time.',
            },
            {
              term: 'sincerely',
              pos: 'adv',
              depth: 'core',
              meaning: 'With complete honesty and genuine regret.',
              example: 'I am sincerely sorry for letting pride get in the way of listening to you.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I have been thinking about [day/conversation], and I want to apologize plainly for ___',
          note: 'Opens directly without dodging the issue or hiding behind vague "if you felt bad" wording.',
        },
        {
          frame: 'At the time I misread ___, and instead of asking, I ___',
          note: 'Explains how the misunderstanding happened cleanly without turning into self-defense.',
        },
        {
          frame: 'You do not owe me a quick reply; I just wanted you to know ___',
          note: 'Respects the friend\'s autonomy and emotional pacing.',
        },
      ],
      distinctions: [
        {
          pair: 'apologetic vs. defensive',
          difference: 'Apologetic focuses on the impact on your friend ("I am sorry I cut you off"); defensive sneaks in "but you also..." or "I was just joking."',
        },
        {
          pair: 'explaining vs. excusing',
          difference: 'Brief context clarifies a genuine mix-up ("I thought dinner was Friday"); excusing tries to erase your responsibility for how you reacted.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Personal)',
      jaArchetype: '手紙の組み立て（個人的な手紙）',
      steps: [
        {
          id: 'w1',
          label: 'What actually got crossed',
          prompt: 'Briefly pinpoint the misunderstanding (a misread text, a missed plan, a hasty remark) without blaming your friend.',
        },
        {
          id: 'w2',
          label: 'Your specific share',
          prompt: 'Name clearly what you did or said that made things worse (jumping to conclusions, snapping, going silent) without adding "but you...".',
        },
        {
          id: 'w3',
          label: 'Seeing their side',
          prompt: 'Show in one or two sentences that you understand how the moment must have felt from their chair.',
        },
        {
          id: 'w4',
          label: 'Repair and breathing room',
          prompt: 'Say clearly why the friendship matters to you, and offer an easy, low-pressure way to talk when they are ready.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Owning a Misread Text',
        text: 'Dear Maya,\n\nI have been thinking about our text exchange on Thursday night, and I want to apologize plainly for how sharply I replied. When you wrote that you could not make it to my birthday dinner, I jumped to conclusions and assumed you were simply brushing me off. Instead of asking if everything was okay, I sent a cold one-word answer and stopped replying.\n\nLater, Sam mentioned that you had been dealing with a sudden family emergency all week. Hearing that made me feel awful. Even if I had not known what was going on, I handled my disappointment poorly and should have given a close friend the benefit of the doubt. I can see how cold my message must have come across when you were already stressed.\n\nI am sincerely sorry, and I hope things with your family are settling down. You do not need to rush a reply, yet whenever you have time for a quiet coffee, I would love to catch up and clear the air.\n\nWarmly,\nDevon',
        craftNote: 'Avoids conditional non-apologies ("sorry if you felt hurt") and owns both the assumption and the cold response cleanly.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Sorry for Letting Pride Talk Faster Than I Listened',
        text: 'Hey Carlos,\n\nI hated how awkwardly we ended things outside the restaurant on Saturday, and I did not want another week to go by without writing to own my part in it.\n\nWhen you pushed back on my idea for our summer road trip route, I misread your practical concerns about driving time and budget as criticism of all the planning I had done. I got defensive, cut you off twice, and turned a simple conversation about maps into a stupid standoff. I had had a rough week at work, though that is no excuse for taking it out on you. Putting myself in your shoes afterward, it makes complete sense why you went quiet; you were only trying to make sure the trip worked for everyone.\n\nOur friendship matters way more to me than winning a petty argument over highways. I am truly sorry for being stubborn and not listening. Take whatever space you need, and if you are up for grabbing lunch next week to talk it through and start fresh on the plans, my treat.\n\nBest,\nOwen',
        craftNote: 'Separates context ("rough week") from accountability ("no excuse") and ends with an easy, dignified bridge to repair.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Clearing the Air Without Excuses',
        text: 'Dear Rachel,\n\nI am writing instead of calling because I want to be careful with my words and give you space to read this without feeling cornered into smoothing things over right away.\n\nI am genuinely sorry for what happened after your book launch last Friday. When you did not introduce me to your editor during the reception, an old, foolish insecurity kicked in, and I convinced myself you were keeping our friendship separate from your new circle. Rather than saying anything honest to you, I slipped out early without saying goodbye and sent a chilly text the next afternoon. Looking back with a clearer head, I see how unfair that was. You were hosting sixty people, running on pure adrenaline, and trying to greet everyone in a packed room for two hours straight.\n\nWhat I regret most is letting a private assumption make me treat a loyal friend like an adversary. You deserved celebration and warmth that night, not quiet resentment. I am not asking you to shrug it off instantly, and you are completely welcome to respond in your own time. Whenever you feel ready, I would really like to sit down, listen to your side, and hear all the parts of the evening I missed celebrating with you.\n\nWith real regret and affection,\nNadia',
        craftNote: 'Names the hidden insecurity behind the misunderstanding with mature self-awareness and explicitly protects the friend\'s right to take time.',
      },
    ],
  },

  'c12-011': {
    id: 'c12-011',
    intro: 'Siblings share a private frequency nobody else quite gets: half affection, half gentle teasing, and zero need for polite small talk. Write in the real voice you use with your brother or sister (or imagine a close cousin or chosen sibling if you are an only child).',
    jaIntro: 'きょうだい同士には、よそ行きの挨拶がいらない独特の距離感があります。ちょっとした冗談や近況、家族の小さなニュースを交えながら、気負わない普段着のトーンで書いてみましょう。',
    styles: ['Conversational', 'Personal', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'Playful Sibling Register',
          jaTheme: 'きょうだいならではの気さくな語り口',
          items: [
            {
              term: 'before Mom tells you first',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A classic humorous sibling opener for sharing personal news directly.',
              example: 'Figured I should tell you about the new job myself before Mom tells you first.',
            },
            {
              term: 'give me grief',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Tease someone playfully and persistently about a minor mistake or habit.',
              example: 'You are officially allowed to give me grief for buying yet another houseplant.',
            },
            {
              term: 'hold down the fort',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Take care of everyday responsibilities or family duties while someone is away.',
              example: 'Thanks for holding down the fort at Sunday dinner while I was traveling.',
            },
            {
              term: 'not going to lie',
              pos: 'idiom',
              depth: 'core',
              meaning: 'A casual spoken transition signaling candid honesty.',
              example: 'Not going to lie, assembling that bookshelf alone almost broke my spirit.',
            },
          ],
        },
        {
          theme: 'Everyday Life & Chaos Updates',
          jaTheme: '日常の近況と小さなドタバタ',
          items: [
            {
              term: 'swamped',
              pos: 'adj',
              depth: 'core',
              meaning: 'Completely buried in work, errands, or obligations.',
              example: 'Sorry I missed your call Tuesday; work has had me swamped all month.',
            },
            {
              term: 'survive on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Humorously rely on minimal sleep, coffee, or simple food during busy stretches.',
              example: 'I have been surviving on iced coffee and leftover stir-fry since Monday.',
            },
            {
              term: 'finally got around to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'At last completed a task you kept postponing for weeks.',
              example: 'I finally got around to hanging the framed photos that sat on my floor since April.',
            },
            {
              term: 'sanity check',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A quick honest second opinion from someone who will tell you the truth.',
              example: 'Also, I need a quick sibling sanity check before I sign up for a winter lease.',
            },
          ],
        },
        {
          theme: 'Warmth Underneath the Teasing',
          jaTheme: '冗談の奥にある本音の気遣い',
          items: [
            {
              term: 'seriously though',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A natural shift from playful banter into genuine care or sincerity.',
              example: 'Seriously though, how are you holding up with the new night schedule?',
            },
            {
              term: 'proud of you',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Plainly express admiration for a sibling\'s hard-won progress.',
              example: 'I joke around a lot, yet I am genuinely proud of how smoothly you handled the move.',
            },
            {
              term: 'save me a spot',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Warmly hint at visiting or spending time together soon.',
              example: 'Save me a spot on the couch next month; I am bringing bagels and zero advice.',
            },
            {
              term: 'check in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Reach out casually just to stay connected and make sure they are okay.',
              example: 'Just wanted to check in properly instead of only trading memes in the family group chat.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Figured I should write an actual message instead of only sending ___ in the family chat.',
          note: 'Instantly sounds like real modern sibling communication.',
        },
        {
          frame: 'Quick life update from my corner: the good news is ___, and the mildly ridiculous news is ___',
          note: 'Balances sincere updates with self-deprecating humor.',
        },
        {
          frame: 'Seriously though, tell me how ___ is actually going - not the polite version you give Mom and Dad.',
          note: 'Captures the distinct honesty siblings share privately.',
        },
      ],
      distinctions: [
        {
          pair: 'teasing vs. nagging',
          difference: 'Teasing stays light, mutual, and affectionate; nagging sounds like a parent lecturing a younger sibling on how to live.',
        },
        {
          pair: 'casual vs. careless',
          difference: 'Casual uses warm, spoken rhythm while still noticing details about your sibling\'s life; careless talks only about yourself.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Personal)',
      jaArchetype: '手紙の組み立て（個人的な手紙）',
      steps: [
        {
          id: 'w1',
          label: 'Your sibling dynamic',
          prompt: 'Are you the older or younger sibling, and how do the two of you normally talk (mostly jokes, blunt advice, calm check-ins)?',
        },
        {
          id: 'w2',
          label: 'One real update + one funny mishap',
          prompt: 'Pair one real milestone or busy stretch from your life with one mildly funny everyday failure your sibling would roast you over.',
        },
        {
          id: 'w3',
          label: 'A brief family side-note',
          prompt: 'Drop in one affectionate detail about parents, pets, or an upcoming family gathering that only a sibling would immediately get.',
        },
        {
          id: 'w4',
          label: 'Genuine sibling check-in',
          prompt: 'Pivot ("Seriously though...") to ask how they are really doing and pitch a concrete call or visit.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Catching Up Outside the Family Group Chat',
        text: 'Hey Leo,\n\nI realized our last ten messages were just links and birthday reminders in the family group chat, so I wanted to write a real note to check in properly.\n\nWork has had me pretty swamped since the start of the month, and I have mostly been surviving on takeout noodles and morning runs to keep my head clear. The good news is that our big client project wrapped up yesterday, so my weekends are finally mine again. I also finally got around to fixing the squeaky kitchen cabinet you teased me about last Thanksgiving, which I consider a major adult accomplishment.\n\nMom told me you started coaching weekend soccer for your neighborhood league, and honestly I think that is awesome. Seriously though, how are you holding up with work and everything else? Let us grab a long phone call this Sunday afternoon if you are free.\n\nMiss you,\nMei',
        craftNote: 'Moves smoothly from relatable modern texting habits into warm, ordinary life updates and genuine encouragement.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Telling You Before Mom Does',
        text: 'Hey Claire,\n\nFigured I should give you the real update myself before Mom calls you with a slightly dramatic version. First, no, I did not break anything major; I just tried to carry two bags of potting soil up three flights of stairs in flip-flops and strained my ankle like a complete amateur. Feel free to give me grief about it for the next six months.\n\nOther than hobbling around my living room, life is actually pretty solid. I got moved onto the product research team at work, which means fewer frantic Friday deadlines and much more interesting projects. Not going to lie, the first two weeks felt intimidating, yet I am starting to settle in. Also, I need a quick sibling sanity check: Dad keeps hinting he wants a huge surprise party for his sixty-fifth, while Mom swears he hates surprises. Please tell me your vote before I reserve anything.\n\nSeriously though, how is the new apartment treating you, and did your weird neighbor ever stop vacuuming at midnight? Save me a spot on your balcony next month.\n\nYour favorite brother,\nSam',
        craftNote: 'Nails authentic sibling voice with playful rivalry ("Your favorite brother"), mild chaos, and a shared parent-management dilemma.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Two Quiet Seasons at Once',
        text: 'Dear Hannah,\n\nI am writing from the laundromat while my winter coats tumble around, which somehow feels like the right setting for a real catch-up since half our best conversations used to happen in the hallway outside the bathroom.\n\nThings on my end have been strangely quiet in a good way. After two frantic years of chasing overtime and wondering why I always felt wrung out by Thursday, I finally transferred to a smaller clinic across town. The pay bump was modest, yet walking home in daylight again has completely changed my mood. I even signed up for a neighborhood cooking class, though you can relax: I still burn garlic roughly thirty percent of the time, so your title as the family chef remains completely safe.\n\nMore than anything, I have been thinking about how nice it is to be friends with you as adults. Growing up, we spent so much energy guarding our separate corners that I barely noticed how funny and steady you were until we both moved out. Seriously though, tell me how this spring is actually going for you - not the tidy five-minute summary you give Dad on Sundays. Let us pick a weekend in May so I can drive down, steal your spare pillows, and catch up properly.\n\nLove,\nJordan',
        craftNote: 'Blends gentle humor with genuine adult sibling tenderness, showing how childhood friction matures into chosen friendship.',
      },
    ],
  },

  'c12-002': {
    id: 'c12-002',
    intro: 'A letter to your future self is a small time capsule of your present mind. Rather than handing your future self a rigid checklist of achievements, capture what feels uncertain, funny, or precious today so your older self can remember who you were right now.',
    jaIntro: '未来の自分への手紙は、いまの心の風景を閉じ込めるタイムカプセルです。達成すべき目標リストを並べるより、いま迷っていることや大切にしている感覚をそのまま残しておくと、数年後に読み返したとき胸に響きます。',
    styles: ['Reflective', 'Personal', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Anchoring the Present Moment',
          jaTheme: 'いまこの瞬間を書き留める',
          items: [
            {
              term: 'as I write this',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Grounds the letter cleanly in your exact present day, room, or season.',
              example: 'As I write this, rain is tapping on my tiny studio window and I am thirty-one.',
            },
            {
              term: 'in the thick of',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Right in the middle of a busy, messy, or uncertain chapter.',
              example: 'Right now I am in the thick of changing careers and doubting myself twice a week.',
            },
            {
              term: 'ordinary',
              pos: 'adj',
              depth: 'core',
              meaning: 'Everyday and unremarkable now, yet often precious in hindsight.',
              example: 'I hope you have not forgotten how good these ordinary quiet mornings felt.',
            },
            {
              term: 'still figuring out',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Honestly admitting what remains unresolved today.',
              example: 'At twenty-six, I am still figuring out where I want to plant roots.',
            },
          ],
        },
        {
          theme: 'Hopes, Values & Gentle Reminders',
          jaTheme: '未来の自分への願いと忘れずにいてほしいこと',
          items: [
            {
              term: 'hold onto',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Protect a value, habit, or curiosity as life gets busier.',
              example: 'Whatever job you hold in five years, please hold onto your curiosity about strangers\' stories.',
            },
            {
              term: 'lose sight of',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Accidentally forget what truly matters under daily pressure.',
              example: 'If you feel tempted to measure every week purely by productivity, do not lose sight of rest.',
            },
            {
              term: 'kinder to yourself',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Less harsh and perfectionistic about normal human mistakes.',
              example: 'I hope the five-years-older version of me is a little kinder to herself on slow days.',
            },
            {
              term: 'trade away',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Give up something quietly vital in exchange for status, speed, or comfort.',
              example: 'Promise me you did not trade away your friendships just to look busy.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Spacious, calm, and unpressured by constant urgency.',
              example: 'I hope you have built at least a few unhurried mornings into your week.',
            },
          ],
        },
        {
          theme: 'Embracing Unknown Changes',
          jaTheme: '思い通りにいかない変化も受け入れる',
          items: [
            {
              term: 'pan out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Turn out or succeed in the way you originally hoped.',
              example: 'Even if half of my current five-year plans do not pan out, I trust you found another door.',
            },
            {
              term: 'outgrow',
              pos: 'verb',
              depth: 'core',
              meaning: 'Move gently beyond an old fear, habit, or ambition.',
              example: 'I hope you read my worries from this autumn and smile at how thoroughly you outgrew them.',
            },
            {
              term: 'curiously',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'With open wonder rather than rigid control or anxiety.',
              example: 'Look back curiously at this younger version of us without cringing too hard.',
            },
            {
              term: 'enough',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A grounded sense of sufficiency rather than endless restless striving.',
              example: 'More than promotions or applause, I hope you know what "enough" feels like.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'As I write this, I am [age/season], sitting in ___, and worrying far too much about ___',
          note: 'Captures a concrete time-capsule snapshot your future self will treasure.',
        },
        {
          frame: 'If [current plan] did not pan out the way I imagined, please remember ___',
          note: 'Builds compassion for unexpected turns instead of turning the letter into a harsh report card.',
        },
        {
          frame: 'Most of all, I hope you have held onto ___ and finally let go of ___',
          note: 'Creates a crisp, memorable balance between continuity and growth.',
        },
      ],
      distinctions: [
        {
          pair: 'hope vs. demand',
          difference: 'Writing with hope leaves room for life to surprise your future self; writing with demands ("You better be rich by 35") turns a gift into a guilt trip.',
        },
        {
          pair: 'ambition vs. restlessness',
          difference: 'Ambition builds steadily toward meaningful craft or care; restlessness keeps chasing the next milestone without ever inhabiting the present.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Personal)',
      jaArchetype: '手紙の組み立て（個人的な手紙）',
      steps: [
        {
          id: 'w1',
          label: 'Pick the future date',
          prompt: 'How far ahead are you writing (one year, five years, ten years)? Picture where you might be when you open this.',
        },
        {
          id: 'w2',
          label: 'Time-capsule snapshot of today',
          prompt: 'Jot 3 tiny details about your life right now (your room, a current worry, a favorite daily habit) that you might otherwise forget.',
        },
        {
          id: 'w3',
          label: 'One thing to keep, one to release',
          prompt: 'What quality or joy do you hope your future self protects, and what anxiety or bad habit do you hope you have outgrown?',
        },
        {
          id: 'w4',
          label: 'Permission for surprises',
          prompt: 'What gentle message do you want waiting for your future self if life took an unexpected detour between now and then?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Open Five Novembers From Now',
        text: 'Dear Future Me,\n\nAs I write this, it is a chilly Sunday in November, I am twenty-eight years old, and I am sitting at my tiny kitchen table with a chipped yellow mug and way too many open browser tabs. Right now I am in the thick of trying to decide whether to apply for a new job in another city or stay close to my family and friends here.\n\nBy the time you read this five years from now, you already know which choice we made, and I hope you are smiling at how stressed I felt today. Even if my current plans did not pan out exactly the way I pictured, I hope you are still calling Mom on Sundays, still taking long walks when your mind gets crowded, and still making time to read novels before bed. Most of all, I hope you have become a little kinder to yourself when things move slowly.\n\nTake a breath today and remember how hard you worked to get wherever you are standing.\n\nWarmly,\nMe at 28',
        craftNote: 'Captures vivid present details (chipped mug, browser tabs, a looming decision) so the letter reads like a true time capsule.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'A Check-In From the Messy Middle',
        text: 'Hey Older Me,\n\nFirst question: did we ever actually finish learning to speak decent Spanish, or is that flashcard app still sending passive-aggressive reminders every evening? Second question: did you finally buy a real winter coat instead of layering three thin hoodies like a stubborn college student?\n\nJokes aside, I am writing from a strange, hopeful stretch of my early thirties. This year has been full of big transitions: starting a new role where I still feel slightly out of my depth every Monday, trying to save for a quieter apartment, and learning how to say no to weekend plans without inventing elaborate excuses. Right now it feels messy, yet honestly I like who I am becoming.\n\nWhatever your calendar looks like ten years from today, please hold onto your weird sense of humor and the friends who tell you when you are being ridiculous. Do not trade away slow Saturday breakfasts just to climb one more rung on a ladder you did not even want. And if life threw a plot twist neither of us saw coming, trust that we have survived surprises before and came out wiser.\n\nRooting for you,\nYour Younger Self',
        craftNote: 'Balances lighthearted personal questions with honest reminders about boundaries, humor, and not chasing the wrong ladder.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Notes Left Beside the Window at Thirty-Four',
        text: 'Dear Future Self,\n\nI am not writing to hand you an invoice of accomplishments. By the time you open this ten winters from now, I have no doubt that several ambitions I guard fiercely today will look quaint, and that new loves or losses I cannot even name yet will have reshaped the rooms you walk through.\n\nInstead, I want to leave you a clear pane of glass back into this exact afternoon. Today is late October. The maple outside my apartment is dropping dry amber leaves onto the parked cars, a pot of lentil soup is warming on the stove, and my chest carries that familiar mixture of gratitude and quiet restlessness that seems to mark my mid-thirties. I am finally beginning to understand that happiness rarely arrives as a finished house; it shows up in unhurried hours when I pay full attention to what is already here.\n\nIf you are reading this during an abundant season, pause long enough to taste it without bracing immediately for the next storm. If you are reading it during a lean or grieving year, look back curiously at this afternoon and remember how many prior storms we once thought were permanent. Above all, I hope you have protected a corner of your week that belongs to no employer and no audience, and that you still know what "enough" feels like when the evening light fades.\n\nWith patience and trust,\nMyself, Today',
        craftNote: 'Refuses to turn the future letter into an "invoice of accomplishments," framing it instead as a calm pane of glass into lived presence.',
      },
    ],
  },

  'c12-008': {
    id: 'c12-008',
    intro: 'Writing to your younger self works best when you leave scolding at the door. Instead of handing that kid stock tips or perfectionist warnings, offer the warmth, reassurance, and perspective you quietly needed back then.',
    jaIntro: '子ども時代や若い頃の自分への手紙は、過去の失敗を責めるためのものではありません。当時ひとりきりで抱えていた不安にそっと寄り添い、「大丈夫だよ」と温かく声をかける気持ちで書いてみましょう。',
    styles: ['Personal', 'Reflective', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Tender Reassurance to a Younger Self',
          jaTheme: '過去の自分への優しい声かけ',
          items: [
            {
              term: 'go easy on yourself',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Stop judging yourself so harshly for normal mistakes or awkwardness.',
              example: 'I wish I could tell my thirteen-year-old self to go easy on herself.',
            },
            {
              term: 'shrink yourself',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Hide your excitement, voice, or personality just to avoid standing out.',
              example: 'Stop shrinking yourself to fit rooms that were simply too small for your curiosity.',
            },
            {
              term: 'doing the best you can',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Acknowledge genuine effort given limited age, knowledge, and tools.',
              example: 'You were only ten and doing the best you could with a confusing situation.',
            },
            {
              term: 'outgrow the sting',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Move past an embarrassment or heartbreak that feels huge in youth.',
              example: 'I promise you will outgrow the sting of not getting picked for that team.',
            },
          ],
        },
        {
          theme: 'Honoring Who That Kid Already Was',
          jaTheme: '当時の自分がすでに持っていた良さ',
          items: [
            {
              term: 'soft spot',
              pos: 'noun',
              depth: 'core',
              meaning: 'Gentle tenderness and affection toward an earlier, imperfect version of yourself.',
              example: 'Looking at old school photos now, I have such a soft spot for that shy, serious kid.',
            },
            {
              term: 'imaginative',
              pos: 'adj',
              depth: 'core',
              meaning: 'Rich in private curiosity, stories, and wonder.',
              example: 'The imaginative habits you felt embarrassed about at eleven become your favorite gift later.',
            },
            {
              term: 'hold your ground',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Stay true to what feels kind and right even under peer pressure.',
              example: 'Thank you for holding your ground even when classmates teased you for reading at lunch.',
            },
            {
              term: 'belong',
              pos: 'verb',
              depth: 'core',
              meaning: 'Feel genuinely accepted without having to fake a different personality.',
              example: 'Someday you will walk into rooms where you belong without rehearsing a single joke.',
            },
          ],
        },
        {
          theme: 'Gentle Perspective From Ahead',
          jaTheme: 'いまの自分から届ける見通し',
          items: [
            {
              term: 'turn out okay',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Reassure a worried child that life grows steadier and brighter ahead.',
              example: 'The tests you cried over at midnight fade fast, and we turn out more than okay.',
            },
            {
              term: 'find your people',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Eventually meet friends who appreciate your real humor and quirks.',
              example: 'Hold on a little longer; you are going to find your people in college and beyond.',
            },
            {
              term: 'tenderly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'With warm care and gentleness instead of impatience.',
              example: 'I wish I could fold up that crumpled spelling test and hand it back to you tenderly.',
            },
            {
              term: 'carry you through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Give you the quiet strength needed to survive difficult years.',
              example: 'Your stubborn kindness will carry you through harder seasons than middle school.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Right now, sitting in [specific childhood spot], you are probably convinced that ___',
          note: 'Steps directly into your younger self\'s real sensory world.',
        },
        {
          frame: 'I wish I could tell you that the very thing you try to hide - ___ - will later become ___',
          note: 'Transforms childhood insecurity into adult self-acceptance.',
        },
        {
          frame: 'Thank you for keeping ___ alive long enough for me to grow into it.',
          note: 'Honors the younger self as an active partner rather than a helpless child.',
        },
      ],
      distinctions: [
        {
          pair: 'compassionate vs. patronizing',
          difference: 'Compassionate respects how real a child\'s fears felt at that age; patronizing laughs them off as "silly kid problems."',
        },
        {
          pair: 'nostalgia vs. forgiveness',
          difference: 'Nostalgia remembers bright summers fondly; forgiveness releases shame over clumsy choices you made before you knew better.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Personal)',
      jaArchetype: '手紙の組み立て（個人的な手紙）',
      steps: [
        {
          id: 'w1',
          label: 'Choose one specific age',
          prompt: 'Pick one exact age (like 9, 13, or 17) instead of "childhood in general." Where is that younger version of you sitting right now?',
        },
        {
          id: 'w2',
          label: 'Name the hidden worry',
          prompt: 'What quiet fear, insecurity, or loneliness did that kid carry without telling the adults around them?',
        },
        {
          id: 'w3',
          label: 'One unexpected reassurance',
          prompt: 'What would genuinely surprise and comfort that younger self about the life, friendships, or quiet strengths waiting ahead?',
        },
        {
          id: 'w4',
          label: 'Thanking your younger self',
          prompt: 'What trait from that kid (stubbornness, wonder, sensitivity, humor) helped carry you into adulthood?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'To the Shy Ten-Year-Old in the Back Row',
        text: 'Dear Ten-Year-Old Me,\n\nRight now, sitting near the back window of your fourth-grade classroom with your oversized green jacket zipped up to your chin, you are probably worried that being quiet means something is wrong with you. Whenever the teacher calls on you and your voice comes out softer than everyone else\'s, you shrink into your seat and wish you could be louder and funnier like the kids at the front tables.\n\nPlease go easy on yourself. Nothing is broken inside you. You notice details other people walk right past, and your friends already trust you because you actually listen when they speak. Keep drawing crooked maps in the margins of your notebooks and borrowing thick adventure books from the library. One day, you are going to find your people, and that calm, observant side of you will turn out to be one of your greatest strengths. Everything turns out much better than you think.\n\nWith love,\nYou, All Grown Up',
        craftNote: 'Grounds the letter in a specific visual memory (oversized green jacket, back window) and validates quietness instead of trying to fix it.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Fourteen Is Not the Final Draft',
        text: 'Hey Fourteen-Year-Old Me,\n\nI know this year feels weirdly exhausting. Between changing schools, trying to decode cafeteria politics, and stressing over every algebra quiz as if one bad grade will ruin our entire future, you are walking around with your shoulders practically up around your ears.\n\nHere is a spoiler from fifteen years ahead: almost nothing that feels mortifying this month matters later. You will outgrow the sting of not getting invited to Saturday mall trips, and you will laugh about how seriously you took bad haircuts. More importantly, stop shrinking yourself just to keep the peace with people who only like you when you agree with them. You are going to meet friends in college and adulthood who love your dry jokes, your weird music taste, and your terrible baking experiments.\n\nThank you for staying stubbornly kind even on lonely Tuesdays. Keep your chin up, get more sleep, and stop tearing pages out of your sketchbook when they look clumsy. We are going to turn out okay.\n\nAlways in your corner,\nOlder You',
        craftNote: 'Uses warm, spoken adolescent-friendly candor ("shoulders practically up around your ears") to deliver real adult perspective.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'The Light Left On in the Hallway',
        text: 'Dear Twelve-Year-Old Me,\n\nI have a soft spot for you sitting on the bottom step of the staircase with your knees pulled up to your chest, listening to adult voices rise and fall behind the kitchen door and trying to calculate how to be so neat, quiet, and helpful that nobody will have one more thing to worry about. You learned to read the weather of a room far too young, and you carried responsibilities that were never supposed to fit on twelve-year-old shoulders.\n\nIf I could step quietly into that hallway beside you for five minutes, I would not offer advice about grades or future jobs. I would simply sit on the next step down and tell you that you do not have to earn your place at the table by disappearing. Being small, confused, or occasionally messy does not make you a burden. You were doing the very best you could with a noisy season, and your tenderness did not weaken you; it taught you how to see people cleanly.\n\nToday we live in a bright apartment with tall plants by the window, a kitchen table where laughter comes easily, and people who love us even when we drop our armor. Thank you for keeping your imaginative spirit and your stubborn warmth alive long enough for me to grow into them. You can set down the heavy watch you have been keeping; I have got us from here.\n\nTenderly,\nYour Adult Self',
        craftNote: 'Anchors emotional healing in one precise childhood posture (sitting on the bottom stair) and closes by relieving the younger self of an early burden.',
      },
    ],
  },

  'c12-009': {
    id: 'c12-009',
    intro: 'Writing directly to someone you admire - whether an author, musician, community organizer, coach, or neighbor - works best when you skip grand praise and point to the exact moment their work or example reached you.',
    jaIntro: '作家や音楽家、地域で活動する人、身近な先輩など、尊敬する人へ宛てる手紙では、大げさな賛辞よりも「どの作品や言葉、行動が自分の心にどう届いたか」を具体的に伝えるほうが誠実に響きます。',
    styles: ['Personal', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Specific, Credible Respect',
          jaTheme: '具体的で誠実な敬意',
          items: [
            {
              term: 'resonate with',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Connect deeply with your own feelings, values, or experience.',
              example: 'Your essay about starting over in midlife resonated with me during a hard winter.',
            },
            {
              term: 'craft',
              pos: 'noun',
              depth: 'core',
              meaning: 'Skillful, dedicated mastery developed through patient practice.',
              example: 'What I admire most is your quiet devotion to your craft rather than chasing trends.',
            },
            {
              term: 'struck a chord',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Touched an honest emotional truth that lingered long afterward.',
              example: 'One quiet scene near the end of your film struck a chord I still think about.',
            },
            {
              term: 'thoughtful',
              pos: 'adj',
              depth: 'core',
              meaning: 'Marked by careful attention, nuance, and respect for the audience.',
              example: 'Your interviews stand out because you give thoughtful, unhurried answers.',
            },
          ],
        },
        {
          theme: 'How Their Work or Example Reached You',
          jaTheme: 'その人の存在が自分に与えた影響',
          items: [
            {
              term: 'arrive at the right time',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Reach you during a season when you especially needed that encouragement or clarity.',
              example: 'Your album arrived at the right time during my first lonely autumn away from home.',
            },
            {
              term: 'give me permission to',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Make it feel safe or valid to try something you previously doubted.',
              example: 'Watching you share unfinished sketches gave me permission to stop hiding my own practice work.',
            },
            {
              term: 'stay grounded',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Keep humility and real human warmth despite recognition or pressure.',
              example: 'I respect how you have managed to stay grounded even as your audience grew.',
            },
            {
              term: 'generously',
              pos: 'adv',
              depth: 'core',
              meaning: 'Freely and warmly, giving others real value without ego.',
              example: 'Thank you for sharing your process so generously with beginners.',
            },
          ],
        },
        {
          theme: 'Gracious, Unpressured Epistolary Tone',
          jaTheme: '相手に負担をかけない丁寧な結び',
          items: [
            {
              term: 'no reply needed',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A courteous reassurance that a busy person does not need to write back.',
              example: 'I know your inbox is full, so please know no reply is needed.',
            },
            {
              term: 'from afar',
              pos: 'collocation',
              depth: 'core',
              meaning: 'At a distance, as a reader, listener, or quiet observer.',
              example: 'I have followed your architecture columns from afar for nearly six years.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Without expecting recognition or making a show of thanks.',
              example: 'I simply wanted to thank you quietly for the care you put into your work.',
            },
            {
              term: 'cheer you on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Support someone\'s continuing work with genuine goodwill.',
              example: 'I will keep cheering you on in whatever project you decide to build next.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I first came across your [work/effort] when ___, and one detail in particular struck a chord: ___',
          note: 'Immediately separates a real fan or admirer\'s letter from generic praise.',
        },
        {
          frame: 'You may never see how far [specific action or piece of work] travels, so I wanted to tell you that ___',
          note: 'Explains warmly why you took the time to write.',
        },
        {
          frame: 'Please do not feel any pressure to reply; I simply wanted to send my gratitude.',
          note: 'Shows social grace and respect for the recipient\'s time.',
        },
      ],
      distinctions: [
        {
          pair: 'respectful vs. starstruck',
          difference: 'Respectful treats the admired person as a real human doing meaningful work; starstruck overwhelms the page with breathless worship.',
        },
        {
          pair: 'praise vs. recognition',
          difference: 'Praise tells someone they are wonderful in general; recognition proves you truly paid attention to what they built and why it mattered.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Personal)',
      jaArchetype: '手紙の組み立て（個人的な手紙）',
      steps: [
        {
          id: 'w1',
          label: 'Who is receiving this note?',
          prompt: 'Choose someone you truly admire (a living writer, musician, athlete, community leader, chef, or local mentor). How do you know their work or character?',
        },
        {
          id: 'w2',
          label: 'One exact detail that stayed with you',
          prompt: 'Point to one specific chapter, song, speech, game, or everyday gesture rather than praising them broadly.',
        },
        {
          id: 'w3',
          label: 'How it met your own life',
          prompt: 'Briefly describe the season or moment you were going through when their example or work reached you.',
        },
        {
          id: 'w4',
          label: 'Respectful, zero-pressure close',
          prompt: 'Wish them well in their ongoing work and let them know no reply is expected.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Thank You to a Neighborhood Baker',
        text: 'Dear Ms. Morales,\n\nI am one of the regular morning customers who stops by your bakery every Thursday before catching the commuter train, and I wanted to drop off a short note to tell you how much I admire what you have built on Elm Street.\n\nMoving to a new city two years ago felt lonely at first, and your shop was the first place that made this neighborhood feel human. I admire not only your craft - those rosemary loaves are unmatched - but the calm warmth you bring to every early morning. I have watched you greet nervous delivery drivers by name, save extra pastries for the community fridge down the block, and treat both rushed regulars and slow visitors with the same patience.\n\nRunning a small business takes enormous energy, and much of that effort happens before the rest of us are even awake. Please know that your care does not go unnoticed. No reply needed at all; I will see you Thursday morning as usual.\n\nWarmly,\nOwen',
        craftNote: 'Writes an admiration letter to an ordinary local craftsperson, proving admiration does not require celebrity.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'To an Illustrator Who Shares Rough Drafts',
        text: 'Dear Kenji,\n\nI have followed your comic strips and sketchbook posts from afar for nearly four years, and after finishing your latest book over the weekend, I finally wanted to send a real thank-you note instead of just leaving a quick comment online.\n\nYour work arrived at the right time for me. After college, I put my drawing pens in a drawer for almost five years because everything I drew looked stiff compared to the finished portfolios I saw everywhere. What struck a chord with me about your sketchbook posts was seeing your smudged pencil layers, crossed-out panels, and honest captions about drawings that took four tries to get right. Seeing an artist I deeply respect share messy drafts generously gave me permission to pick up a cheap notebook and draw badly again without quitting.\n\nLast month I finished a twelve-page mini-zine for my friends, something I never would have tried three years ago. I know your inbox must stay busy, so please feel zero pressure to write back. I just wanted you to know that your honesty about the process travels farther than you might guess, and I will keep cheering you on.\n\nAll the best,\nMaya',
        craftNote: 'Points to a specific, non-obvious quality (sharing smudged process sketches) and links it directly to a concrete personal result.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'On Listening Without Rushing to Verdict',
        text: 'Dear Ms. Vance,\n\nI have listened to your radio documentaries for nearly a decade, usually while washing dishes or driving home along the highway in winter, and I wanted to write briefly to thank you for the rare standard you have kept alive in public journalism.\n\nIn a media climate that rewards quick outrage and tidy villains, your reporting consistently slows the room down. I still remember your three-part series on the closed paper mill in Maine. What resonated with me most was not only your research, but the restraint in your interviews: the way you left two or three quiet seconds after someone finished speaking so they had space to say the truer, harder sentence that came next. You never talked over your subjects or flattened complicated neighbors into symbols.\n\nThat habit has quietly shaped how I run community listening sessions in my own town. Whenever a room grows heated over housing or school budgets, I remind myself of your calm cadence and try to ask one genuinely curious question instead of defending a prepared script. Thank you for honoring your craft and trusting your listeners with nuance. Please do not worry about replying; I simply wanted to send genuine appreciation from one grateful listener.\n\nWith respect and warm regards,\nRachel Chen',
        craftNote: 'Demonstrates deep attentive recognition by analyzing one technical habit (leaving two quiet seconds after an answer) and showing its civic ripple.',
      },
    ],
  },

  'c12-012': {
    id: 'c12-012',
    intro: 'Writing to a historical figure invites you to step across centuries and speak to them as a real human being, not a marble statue. Ask the candid questions a textbook left out, or tell them honestly how the world they helped shape looks today.',
    jaIntro: '歴史上の人物への手紙では、教科書の中の偉人としてではなく、生身のひとりの人間として語りかけてみましょう。史料に残らなかった素朴な疑問を尋ねたり、その人の仕事がいまの時代にどう受け継がれているかを伝えたりすると奥行きが出ます。',
    styles: ['Reflective', 'Philosophical', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Speaking Across Centuries',
          jaTheme: '時代を越えて語りかける',
          items: [
            {
              term: 'hindsight',
              pos: 'noun',
              depth: 'core',
              meaning: 'Knowledge of how events turned out, visible only to people living later.',
              example: 'Writing with two centuries of hindsight, I wish I could tell you how right your instincts were.',
            },
            {
              term: 'outlive',
              pos: 'verb',
              depth: 'core',
              meaning: 'Endure longer than a person\'s lifetime, critics, or era.',
              example: 'Your quiet notebooks outlived every critic who dismissed your work as minor.',
            },
            {
              term: 'ahead of your time',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Thinking or creating in ways your own century was not yet ready to accept.',
              example: 'It must have been lonely being so far ahead of your time with few peers who understood.',
            },
            {
              term: 'history books',
              pos: 'noun',
              depth: 'core',
              meaning: 'Standard summaries of the past that often compress real human lives into short entries.',
              example: 'The history books list your discoveries neatly, yet they barely mention your daily fatigue.',
            },
          ],
        },
        {
          theme: 'Curiosity, Doubt & Human Reality',
          jaTheme: '偉人伝の奥にある素顔への問い',
          items: [
            {
              term: 'wonder',
              pos: 'verb',
              depth: 'core',
              meaning: 'Ask curiously and imaginatively about how someone actually felt.',
              example: 'I often wonder whether you felt exhilarated or quietly terrified the night before takeoff.',
            },
            {
              term: 'uncredited',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Not publicly recognized or named for work you genuinely performed.',
              example: 'Watching scholars publish findings from fossils you unearthed while leaving you uncredited must have stung.',
            },
            {
              term: 'persistence',
              pos: 'noun',
              depth: 'core',
              meaning: 'Stubborn, steady continuation despite skepticism, poverty, or closed doors.',
              example: 'Your persistence along those slippery winter cliffs remains astonishing.',
            },
            {
              term: 'behind the legend',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The ordinary, flawed, living person underneath later fame or mythology.',
              example: 'What interests me most is the real voice behind the legend.',
            },
          ],
        },
        {
          theme: 'Reporting Back From the Present',
          jaTheme: '現代からのささやかな報告',
          items: [
            {
              term: 'if you could see',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Invites a historical figure to picture a concrete scene from modern life.',
              example: 'If you could see a crowded modern airport today, you might laugh at how casual flight has become.',
            },
            {
              term: 'still wrestle with',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Continue struggling honestly with an old unsolved human problem.',
              example: 'Even with pocket computers, we still wrestle with the exact same envy and impatience you observed.',
            },
            {
              term: 'belatedly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Arriving much later than deserved, yet still offered sincerely.',
              example: 'Museums now display your name prominently, belatedly honoring what your own era overlooked.',
            },
            {
              term: 'enduring',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Staying fresh, true, and alive across many generations.',
              example: 'Your brief lists of ordinary delights remain surprisingly enduring a thousand years later.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'The textbooks remember you mainly for ___, yet what I really want to ask you is ___',
          note: 'Moves cleanly past encyclopedia summary into genuine human dialogue.',
        },
        {
          frame: 'If you could walk down a street in my century for one afternoon, I think ___ would amuse you most.',
          note: 'Creates a lively bridge between historical and modern life.',
        },
        {
          frame: 'I wish you could have known that [outcome or recognition] eventually came to pass.',
          note: 'Brings emotional warmth by sharing hindsight with someone who worked without seeing the harvest.',
        },
      ],
      distinctions: [
        {
          pair: 'historical vs. mythic',
          difference: 'Treating someone as historical keeps them grounded in concrete weather, money worries, and limits; mythic turns them into an unreal hero.',
        },
        {
          pair: 'questioning vs. lecturing',
          difference: 'Questioning stays curious about how the past actually felt; lecturing judges past people smugly from modern comfort.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Personal)',
      jaArchetype: '手紙の組み立て（個人的な手紙）',
      steps: [
        {
          id: 'w1',
          label: 'Choose a real historical figure',
          prompt: 'Pick one specific person from history (a scientist, writer, explorer, artist, reformer, or inventor) whose life genuinely intrigues you.',
        },
        {
          id: 'w2',
          label: 'Beyond the textbook paragraph',
          prompt: 'What everyday struggle, doubt, or private detail about their life gets skipped in short biographies?',
        },
        {
          id: 'w3',
          label: 'Your candid questions',
          prompt: 'Write 2 specific questions you would genuinely love to ask them over tea if time allowed.',
        },
        {
          id: 'w4',
          label: 'News from our century',
          prompt: 'Tell them one surprising thing about the modern world - either a recognition they finally received, or a human habit that has barely changed.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'A Note to Amelia Earhart From Seat 24A',
        text: 'Dear Ms. Earhart,\n\nI am writing this letter while sitting in a quiet window seat thirty thousand feet above the Atlantic Ocean, sipping lukewarm coffee and looking down at a blanket of white clouds. Every time I board an airplane, I think of your solo crossing from Newfoundland to Northern Ireland in 1932, sitting alone in a small red Vega through ice and mechanical trouble.\n\nIf you could see a modern passenger cabin today, you might laugh. Half the people around me are complaining about slow Wi-Fi or pulling the window shades shut so they can watch movies, barely glancing at the sky you risked everything to cross. I often wonder what kept you calm in the darkest hours of that flight when your instruments began to fail. Were you mostly afraid, or too busy solving one problem at a time to panic?\n\nEven though your final journey ended in mystery, your courage still nudges ordinary travelers like me to look out the window and feel grateful for the sky.\n\nRespectfully,\nA Grateful Passenger',
        craftNote: 'Anchors the imagined letter in an immediate modern setting (seat 24A) that contrasts sharply with 1932 solo flight.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'To Mary Anning, Along the Cliffs of Lyme Regis',
        text: 'Dear Miss Anning,\n\nI wish you could walk into London\'s Natural History Museum today and see school groups crowding around the marine fossils you pulled from the collapsing blue cliffs of Dorset after winter storms. In your lifetime, gentlemen scholars bought your specimens, built famous reputations on your anatomy notes, and often left your name uncredited in the journals of a society that refused to admit women. Belatedly, history has set the record straight: everyone now knows it was your eye, your hammer, and your persistence that uncovered the first complete Plesiosaurus and changed how humanity understood deep time.\n\nStill, the history books rarely talk about what it felt like to scramble across wet rock in heavy skirts during January gales because your family needed to pay rent. I want to ask you: on days when the mud was freezing and the geologists talked down to you, what kept your curiosity sharper than your bitterness? Did holding a fossilized backbone from a vanished ocean make human snobbery look small by comparison?\n\nThank you for refusing to stop looking down at the shoreline.\n\nWith lasting admiration,\nPriya',
        craftNote: 'Uses verified historical context (Lyme Regis, Plesiosaurus, Geological Society exclusion) to ask a deeply human question about curiosity vs. bitterness.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'To Sei Shonagon, Across a Thousand Autumns',
        text: 'Dear Sei Shonagon,\n\nI hope you will forgive a stranger from the twenty-first century addressing you without proper court etiquette or seasonal stationery. Yet after reading your Pillow Book again this week, I felt an irresistible urge to report back that your sharpest lists have outlived palaces, dynasties, and a thousand winters.\n\nMost writing from ten centuries ago arrives feeling solemn, as if everyone in the past spoke only in decrees and prayers. Your notebooks feel startlingly awake. You noticed the exact irritation of a visitor who lingers after the conversation has died, the clean delight of shaved ice in a metal bowl, and the brief melancholy of hearing a carriage roll away at dawn. Behind the legend of a brilliant Heian courtier stands a person with zero patience for dullness and a fierce affection for fleeting beauty.\n\nIf you could spend one afternoon in my glass-and-steel city, I suspect our airplanes and pocket lamps would amaze you for barely twenty minutes before your pen turned straight to our social absurdities: commuters staring silently into glowing rectangles, endless meetings where nobody says what they mean, and people photographing autumn leaves instead of looking at them. Tell me honestly: when the court gossip grew exhausting and rivals mocked your sharp tongue, did making those small lists of "things that make one\'s heart beat faster" keep your own spirit breathable? Even now, in a world louder than you could ever have imagined, you still teach us how to pay attention.\n\nWith enduring fondness,\nHannah',
        craftNote: 'Engages directly with Sei Shonagon\'s real documented sensibility (observation of manners and fleeting beauty) to draw a witty, timeless bridge across a millennium.',
      },
    ],
  },

  'x11-001': {
    id: 'x11-001',
    intro: 'Some letters exist purely to set down what you have been carrying in silence. Because this letter will never be mailed or answered, you are free to drop diplomacy, speak with plain honesty, and leave whatever feels unfinished cleanly on the page.',
    jaIntro: '投函しない手紙は、返事を求めるためではなく、胸の奥にしまい続けてきた言葉を静かに下ろすために書くものです。相手にどう思われるかを気にせず、言い残したことや終わらせたい思いを正直に綴ってみましょう。',
    styles: ['Personal', 'Reflective', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Unfinished Business & Silence',
          jaTheme: '言い残したことと沈黙の重み',
          items: [
            {
              term: 'go unsaid',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Remain unspoken, even though the feeling lingered long afterward.',
              example: 'Too many honest things went unsaid between us during that final autumn.',
            },
            {
              term: 'closure',
              pos: 'noun',
              depth: 'core',
              meaning: 'A quiet internal sense that a painful or unfinished chapter can finally rest.',
              example: 'I stopped waiting for an apology to hand me closure and began building my own.',
            },
            {
              term: 'loose ends',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Unresolved questions, hurt feelings, or incomplete goodbyes.',
              example: 'Writing this is my way of tying up loose ends that only live in my head now.',
            },
            {
              term: 'absence',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The felt empty space left after someone dies or exits your life.',
              example: 'Your absence still catches me off guard at the oddest moments, like grocery aisles.',
            },
          ],
        },
        {
          theme: 'Speaking Without Expecting a Reply',
          jaTheme: '返事を求めずに本音を語る',
          items: [
            {
              term: 'get off my chest',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Release a heavy unspoken thought so you stop carrying it alone.',
              example: 'Even knowing you will never read this, I needed to get these words off my chest.',
            },
            {
              term: 'clear-eyed',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Honest and realistic without romanticizing or exaggerating the past.',
              example: 'Time finally let me look back at our friendship with clear-eyed calm.',
            },
            {
              term: 'both things can be true',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Hold affection and hurt together without erasing either one.',
              example: 'I have learned that both things can be true: you helped me grow, and leaving was right.',
            },
            {
              term: 'grieve',
              pos: 'verb',
              depth: 'core',
              meaning: 'Mourn honestly for a person, or for a living bond that ended.',
              example: 'It took months to admit I was allowed to grieve a friendship that ended quietly.',
            },
          ],
        },
        {
          theme: 'Setting Down & Moving Forward',
          jaTheme: '荷物を下ろし、前へ進む',
          items: [
            {
              term: 'make peace with',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Accept an unchangeable reality calmly so it stops hurting daily.',
              example: 'I have finally made peace with the fact that we never got a neat last conversation.',
            },
            {
              term: 'wish you well',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Offer quiet goodwill from a safe distance without reopening the door.',
              example: 'From far away, I genuinely wish you well, even though I will not reach out.',
            },
            {
              term: 'let go of',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Release lingering resentment, rehearsal, or longing.',
              example: 'Folding this page feels like letting go of an argument I kept replaying at midnight.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Without drama, confrontation, or needing the final word.',
              example: 'I am closing this chapter quietly and keeping only what actually helped me grow.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I am writing this knowing you will never read it, which somehow makes it easier to say ___',
          note: 'Names the unsent frame immediately and invites real candor.',
        },
        {
          frame: 'For a long time I kept rehearsing what I would tell you if ___, but the simpler truth is ___',
          note: 'Releases the exhausting habit of imaginary arguments.',
        },
        {
          frame: 'I can hold gratitude for ___ while still accepting that ___',
          note: 'Allows emotional complexity without collapsing into bitterness or false nostalgia.',
        },
      ],
      distinctions: [
        {
          pair: 'forgiveness vs. reconciliation',
          difference: 'Forgiveness releases heavy bitterness for your own peace; reconciliation actually brings the person back into your active life.',
        },
        {
          pair: 'venting vs. releasing',
          difference: 'Venting repeats anger in circles without moving; releasing names the exact truth once so you can set it down and walk forward.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Personal)',
      jaArchetype: '手紙の組み立て（個人的な手紙）',
      steps: [
        {
          id: 'w1',
          label: 'Who and why unsent',
          prompt: 'Who are you addressing (someone who passed away, an estranged friend, an ex-partner, a former boss)? Why will this letter stay in your drawer?',
        },
        {
          id: 'w2',
          label: 'The unfinished sentence',
          prompt: 'What honest truth, grief, boundary, or unspoken thank-you never got said aloud when you still spoke?',
        },
        {
          id: 'w3',
          label: 'Both sides of the memory',
          prompt: 'If relevant, what small good memory and what clear hurt or regret still sit side by side in your mind?',
        },
        {
          id: 'w4',
          label: 'Setting the page down',
          prompt: 'What single closing sentence lets you fold this letter cleanly and leave it behind without expecting any reply?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'All the Ordinary News You Missed',
        text: 'Dear Grandpa,\n\nIt has been three years since we said goodbye at the hospital, and I still sometimes reach for my phone on Sunday mornings before remembering nobody will answer your landline. Writing this to you in a notebook feels strange, yet I needed to put a few ordinary updates somewhere.\n\nFirst, I finally fixed the old wooden desk you left me, and it sits right beneath my bedroom window where the morning sun hits it. Second, I passed my licensing exam last month, the one I was so nervous about the last time we talked on your porch. You would have smiled quietly and insisted on taking everyone out for pie afterward. Your absence still catches me off guard whenever baseball season starts or when I smell freshly cut cedar.\n\nThank you for never rushing me when I was small and for showing me what steady kindness looks like. I do not need a reply; I just wanted to tell you that we are doing okay down here, and we still talk about you every week.\n\nLove always,\nSam',
        craftNote: 'Writes an unsent letter to a deceased grandparent using concrete domestic updates that feel tender and grounded.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Setting Down an Old Friendship',
        text: 'Dear Jordan,\n\nI am not going to send this, because reopening contact would only pull both of us back into a cycle we spent years trying to leave. Still, I have kept rehearsing a final conversation with you in my head for nearly eighteen months, and it is time to get it off my chest and stop carrying it.\n\nFor a long time, I tried to pretend our falling-out did not hurt because I wanted to look mature. The simpler truth is that losing a ten-year friendship hurt deeply. What broke things was not one big betrayal, but the slow exhaustion of feeling like every crisis in your life demanded my whole weekend while my own struggles barely earned a five-minute text. When I finally tried to draw a small boundary, you treated it like disloyalty, and I realize now I stayed silent far too long before speaking up.\n\nWith clear-eyed distance, I can see that both things are true: we shared wonderful years I genuinely treasure, and stepping away was the healthiest choice I could make. I am letting go of waiting for an apology that is not coming. From a quiet distance, I truly wish you steadier days ahead.\n\nGoodbye,\nClaire',
        craftNote: 'Models emotional maturity: names the boundary failure honestly, owns delaying speaking up, and closes with goodwill from a firm distance.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Folded Into the Back of a Notebook',
        text: 'To You,\n\nFor two winters after we stopped speaking, I composed sharp, airtight versions of this letter while walking home from work - sentences designed to make you finally see the exact week things fractured and admit your share of the silence. Every version sounded triumphant in the cold air and hollow the moment I unlocked my front door. Tonight I realize I do not want to win an old trial anymore; I only want to set down the loose ends and leave this room quieter than I found it.\n\nHere is what went unsaid when it still mattered: I was terrified of disappointing you, so I kept agreeing to terms that slowly hollowed me out, and then resented you for not noticing what I never had the courage to name. You were careless with trust that had been handed to you freely, and I was careless with my own self-respect. Neither of us was a villain, and neither of us was innocent, which is perhaps why closure took so long to arrive. It is much easier to slam a door on a cartoon monster than to walk away from someone complicated whom you once loved sincerely.\n\nI will fold this page and leave it in the back of my drawer, unmailed and unedited. Keeping a quiet distance does not mean erasing what was good between us; it only means I am no longer building my present house out of unfinished conversations. May whatever life you are living now be kinder to you, and may I walk out tomorrow morning with lighter hands.\n\nQuietly,\nM.',
        craftNote: 'Moves beyond winning an imaginary argument into clear-eyed mutual accountability, closing on a resonant physical metaphor ("with lighter hands").',
      },
    ],
  },

  'c12-013': {
    id: 'c12-013',
    intro: 'A strong cover letter never repeats your resume line by line. Instead, connect two specific achievements to the real problems this team is trying to solve, using clear, confident General American business English.',
    jaIntro: '伝わる応募レター（カバーレター）は履歴書の丸写しではありません。応募先のチームが抱える課題や求める役割に対して、自分の具体的な実績2つを簡潔に結びつけ、落ち着いた実務英語で示しましょう。',
    styles: ['Practical', 'Persuasive', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Opening With Clear Fit & Interest',
          jaTheme: '志望動機と適性を簡潔に示す',
          items: [
            {
              term: 'drawn to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Attracted genuinely to a company\'s mission, product, or team approach.',
              example: 'I was drawn to Northstar Health because of your focus on accessible patient education.',
            },
            {
              term: 'bring to the role',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Offer specific skills, habits, or results directly useful in the new position.',
              example: 'I bring five years of client operations experience and calm troubleshooting to the role.',
            },
            {
              term: 'hands-on experience',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Direct practical work doing a task yourself rather than studying it in theory.',
              example: 'I have hands-on experience managing seasonal inventory across three regional warehouses.',
            },
            {
              term: 'align well with',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Match naturally with a team\'s stated priorities or upcoming work.',
              example: 'My background in bilingual user research aligns well with your planned Tokyo launch.',
            },
          ],
        },
        {
          theme: 'Proving Value With Concrete Evidence',
          jaTheme: '具体的な成果で裏づける',
          items: [
            {
              term: 'streamline',
              pos: 'verb',
              depth: 'core',
              meaning: 'Simplify a slow or cluttered process so it runs faster with fewer errors.',
              example: 'Last year, I redesigned our onboarding checklist to streamline training from three weeks to ten days.',
            },
            {
              term: 'track record',
              pos: 'noun',
              depth: 'core',
              meaning: 'A proven history of consistent performance and measurable results.',
              example: 'I have a solid track record of delivering complex redesigns on schedule.',
            },
            {
              term: 'cross-functional',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Working smoothly across different departments such as design, engineering, and support.',
              example: 'I regularly coordinate cross-functional reviews between product managers and customer support.',
            },
            {
              term: 'measurable impact',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Concrete, observable results expressed through numbers, time saved, or quality gains.',
              example: 'That documentation overhaul had an immediate measurable impact, cutting repeat tickets by 28 percent.',
            },
            {
              term: 'proactively',
              pos: 'adv',
              depth: 'core',
              meaning: 'Spotting and solving issues early before they grow into emergencies.',
              example: 'I proactively built a shared FAQ guide once I noticed three clients asking the same setup question.',
            },
          ],
        },
        {
          theme: 'Confident, Courteous Closing',
          jaTheme: '自信と礼儀を備えた結び',
          items: [
            {
              term: 'welcome the opportunity',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Polite, confident way to ask for an interview conversation.',
              example: 'I would welcome the opportunity to discuss how my operations background can support your team.',
            },
            {
              term: 'hit the ground running',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Contribute productively right away with minimal hand-holding.',
              example: 'Having used the exact same ticketing tools, I could hit the ground running in week one.',
            },
            {
              term: 'thank you for your consideration',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Standard, gracious closing appreciation for a hiring reader\'s time.',
              example: 'Thank you for your time and consideration, and I look forward to hearing from you.',
            },
            {
              term: 'tailored',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Carefully adapted to a specific audience or company rather than mass-sent.',
              example: 'My approach focuses on tailored customer training rather than generic slide decks.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I am applying for the [Job Title] position at [Company], where my background in ___ can directly support ___.',
          note: 'Replaces tired Victorian openings ("I am writing to humbly apply") with immediate relevance.',
        },
        {
          frame: 'In my current role at [Company], I [action verb + concrete project], which resulted in [measurable outcome].',
          note: 'Proves capability through evidence instead of empty self-praise ("I am hardworking").',
        },
        {
          frame: 'I would welcome the chance to discuss how I can contribute to [specific team goal].',
          note: 'Closes cleanly on peer-level confidence.',
        },
      ],
      distinctions: [
        {
          pair: 'confident vs. boastful',
          difference: 'Confident lets concrete actions and numbers speak plainly; boastful relies on inflated self-labels ("visionary", "world-class", "passionate guru").',
        },
        {
          pair: 'tailored vs. generic',
          difference: 'Tailored connects your real stories to one specific team\'s work; generic could be mailed to fifty different companies unchanged.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Practical)',
      jaArchetype: '実用文の組み立て（目的と礼儀）',
      steps: [
        {
          id: 'w1',
          label: 'Target role & company hook',
          prompt: 'Name the exact job title and organization, plus one real reason (product, mission, problem they solve) you actually want to work there.',
        },
        {
          id: 'w2',
          label: 'Evidence story #1',
          prompt: 'Choose one concrete project or daily responsibility from your past work or study, including what you did and the measurable result.',
        },
        {
          id: 'w3',
          label: 'Evidence story #2 (or transferable fit)',
          prompt: 'Pick a second distinct strength (collaboration, communication, problem-solving, or domain skill) backed by a real example.',
        },
        {
          id: 'w4',
          label: 'Clean interview ask',
          prompt: 'Close concisely in 2 sentences thanking the hiring reader and inviting an interview conversation.',
        },
      ],
    },
    correspondenceGuide: {
      toneTarget: 'Confident, grounded, and peer-to-peer: treat the hiring manager as a busy colleague looking for a capable teammate, avoiding stiff humility ("humbly beg to apply") and hype.',
      moves: [
        '1. Crisp header & opening line: State the exact role, where you fit, and one authentic link to the company in 2 sentences.',
        '2. First proof paragraph: Share one concrete result (action + outcome) tied directly to a core requirement in the job description.',
        '3. Second proof / team-fit paragraph: Highlight collaboration, adaptability, or a second complementary strength with a brief real example.',
        '4. Courteous close: Thank the reader for their time, express clear interest in interviewing, and include clean contact info.',
      ],
      reusableFrames: [
        'Subject: Application for [Job Title] - [Your Full Name]',
        'Dear [Hiring Manager Name] / Dear [Team Name] Hiring Team,',
        'I am writing to apply for the [Job Title] role at [Company]. Your recent work on [specific initiative] stood out to me because...',
        'At [Previous Employer], I led [specific project], which reduced/improved [concrete outcome].',
        'I would welcome the opportunity to discuss how my background in [skill area] can support [Company]\'s goals this year.',
        'Best regards, / Sincerely, [Full Name] | [Phone] | [Email / Portfolio]',
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Direct & Polite',
        title: 'Customer Support Specialist Application',
        text: 'Subject: Application for Customer Support Specialist - Kenji Takahashi\n\nDear Hiring Team,\n\nI am writing to apply for the Customer Support Specialist position at Brightleaf Books. As a longtime customer who relies on your online catalog, I was drawn to this role because your team is known for friendly, accurate service.\n\nFor the past three years, I have worked at the front desk of a busy neighborhood clinic, answering 40 to 60 calls and emails each day. In that role, I learned how to stay calm with frustrated callers, explain billing details clearly, and keep accurate records under tight deadlines. Last autumn, I also created a simple shared guide for common insurance questions, which helped new staff answer routine requests faster.\n\nI bring steady communication, careful attention to detail, and hands-on experience helping people solve practical problems. Thank you for your time and consideration. I would welcome the opportunity to speak with you about joining the Brightleaf team.\n\nSincerely,\nKenji Takahashi',
        craftNote: 'Translates transferable front-desk clinic experience cleanly into customer support evidence using plain, dignified American English.',
      },
      {
        depth: 'Developing',
        angle: 'Warm & Specific',
        title: 'Project Coordinator Application (Career Pivot)',
        text: 'Subject: Application for Project Coordinator - Rosa Delgado\n\nDear Ms. Morales,\n\nI was excited to see the Project Coordinator opening at Harbor Civic Design. After following your team\'s community park renovations over the past year, I would love to bring my scheduling, budgeting, and cross-functional communication skills to your upcoming municipal projects.\n\nOver the past four years as an Operations Lead at a mid-sized catering company, I managed logistics for up to twelve simultaneous events per week, coordinating vendors, kitchen schedules, and strict client budgets. When late supplier changes repeatedly threatened weekend timelines, I built a shared tracking sheet and a 48-hour confirmation checklist that cut last-minute errors by more than half. While the setting was hospitality, the daily core of the work - keeping multiple teams aligned calmly when plans shift - translates directly to project coordination.\n\nI am eager to apply that practical discipline to public-space work that genuinely serves our neighborhoods. Thank you for reviewing my application and resume. I would welcome the chance to talk about how I can help your team hit the ground running this quarter.\n\nBest regards,\nRosa Delgado',
        craftNote: 'Bridges a realistic career transition explicitly instead of apologizing for coming from another industry.',
      },
      {
        depth: 'Advanced',
        angle: 'Formal & Analytical',
        title: 'Senior UX Researcher Cover Letter',
        text: 'Subject: Application for Senior UX Researcher - Devon Park\n\nDear Hiring Committee,\n\nI am applying for the Senior UX Researcher role on your Core Productivity team at Meridian Labs. Your recent move to simplify onboarding for small-business teams aligns closely with the work I care about most: turning messy customer friction into crisp, testable product decisions.\n\nAt Cobalt Financial, I lead mixed-methods research across a three-squad billing group serving 180,000 small merchants. Last year, when churn spiked during the first thirty days after signup, quantitative funnels showed where users dropped off but could not explain why. I ran twenty-four contextual interviews with bookkeepers and shop owners, uncovering a mismatch between our accounting labels and how small owners actually group invoices. Partnering closely with design and engineering to reframe three setup screens had an immediate measurable impact: 30-day activation rose by 14 percentage points and onboarding support tickets fell by 26 percent.\n\nBeyond individual studies, I focus on making research easy for non-researchers to act on. I built a searchable insight library and instituted brief biweekly debriefs that engineers actually attend, strengthening our track record of shipping user-validated updates without slowing release cycles.\n\nThank you for your consideration. I would welcome the opportunity to discuss how my hands-on research and cross-functional approach could support Meridian\'s roadmap this year.\n\nSincerely,\nDevon Park',
        craftNote: 'Leads with sharp problem framing, quantifies real product impact credibly, and speaks as an experienced peer.',
      },
    ],
  },

  'c12-014': {
    id: 'c12-014',
    intro: 'The most effective complaint letters are the calmest ones. Customer-service teams resolve clear, documented requests far faster than angry rants, so state the facts, dates, impact, and exact remedy you expect.',
    jaIntro: '実際に問題解決へつながる苦情メールは、感情をぶつける文面ではなく、事実と希望する対応が整理された冷静な文面です。購入日や注文番号、不具合の状況、求める対応（返金・交換など）を簡潔かつ毅然と伝えましょう。',
    styles: ['Practical', 'Analytical', 'Persuasive'],
    lexicon: {
      groups: [
        {
          theme: 'Stating Facts & Order Details',
          jaTheme: '事実関係と注文情報を明確に示す',
          items: [
            {
              term: 'order number',
              pos: 'noun',
              depth: 'core',
              meaning: 'The unique purchase or account reference needed to locate a transaction.',
              example: 'I am writing regarding Order Number #48219, purchased on October 4.',
            },
            {
              term: 'defective',
              pos: 'adj',
              depth: 'core',
              meaning: 'Broken, faulty, or failing to work as advertised upon arrival or early use.',
              example: 'The espresso grinder arrived defective and shut off after ten seconds of use.',
            },
            {
              term: 'fall short of',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Fail to meet the standard, delivery window, or quality promised.',
              example: 'Unfortunately, this delivery fell far short of the service I usually expect from your company.',
            },
            {
              term: 'supporting documentation',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Receipts, photos, confirmation emails, or ticket numbers attached as proof.',
              example: 'I have attached photos of the damaged hinge along with my receipt as supporting documentation.',
            },
          ],
        },
        {
          theme: 'Explaining Impact Without Venting',
          jaTheme: '感情的にならず影響を伝える',
          items: [
            {
              term: 'inconvenience',
              pos: 'noun',
              depth: 'core',
              meaning: 'Practical disruption, wasted time, or difficulty caused by an error.',
              example: 'Missing two scheduled delivery windows caused significant inconvenience during a busy workweek.',
            },
            {
              term: 'unresolved',
              pos: 'adj',
              depth: 'core',
              meaning: 'Still not fixed after an earlier attempt to contact support.',
              example: 'Despite two phone calls earlier this week, the billing error remains unresolved.',
            },
            {
              term: 'disappointing',
              pos: 'adj',
              depth: 'core',
              meaning: 'Measured, polite way to express dissatisfaction without hostility.',
              example: 'As a loyal subscriber for four years, this delay has been genuinely disappointing.',
            },
            {
              term: 'overcharge',
              pos: 'verb',
              depth: 'core',
              meaning: 'Bill a customer more than the agreed or quoted price.',
              example: 'My October statement overcharged me by $65 for a service tier I canceled in September.',
            },
          ],
        },
        {
          theme: 'Requesting a Concrete Remedy',
          jaTheme: '具体的な対応と期限を求める',
          items: [
            {
              term: 'full refund',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Return of the entire amount paid, including shipping when the seller is at fault.',
              example: 'At this point, I would like to request a full refund to my original payment method.',
            },
            {
              term: 'prompt resolution',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A timely, fair fix handled without further delays.',
              example: 'I appreciate your help in arranging a prompt resolution by Friday, November 15.',
            },
            {
              term: 'prepaid return label',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A shipping label paid by the company so the customer does not pay to return a faulty item.',
              example: 'Please send a prepaid return label so I can ship the damaged kettle back immediately.',
            },
            {
              term: 'in writing',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Confirmed via email or letter so both sides hold a clear record.',
              example: 'Could you please confirm the adjusted invoice in writing within three business days?',
            },
            {
              term: 'promptly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Quickly and reliably without repeated follow-ups.',
              example: 'I hope we can resolve this promptly so I can continue ordering with confidence.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I am writing regarding [Order # / Account #] from [date], which arrived [problem].',
          note: 'Gives the support agent every lookup detail in sentence one.',
        },
        {
          frame: 'To resolve this matter fairly, I am requesting [exact remedy: refund / replacement / billing credit].',
          note: 'Prevents back-and-forth delays by naming the exact outcome you want.',
        },
        {
          frame: 'Please let me know by [date] how you plan to proceed; I have attached [receipt/photos] for reference.',
          note: 'Sets a calm, reasonable deadline without sounding threatening.',
        },
      ],
      distinctions: [
        {
          pair: 'firm vs. hostile',
          difference: 'Firm states facts, dates, and reasonable remedies calmly; hostile uses sarcasm, insults, or threats, which slows down cooperation.',
        },
        {
          pair: 'remedy vs. venting',
          difference: 'A remedy tells the company the exact fix you want (replacement, refund, waived fee); venting only expresses anger and leaves the agent guessing.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Practical)',
      jaArchetype: '実用文の組み立て（目的と礼儀）',
      steps: [
        {
          id: 'w1',
          label: 'Transaction identifiers',
          prompt: 'Note the product or service, company name, date of purchase/incident, and order, invoice, or ticket number.',
        },
        {
          id: 'w2',
          label: 'Factual description of the issue',
          prompt: 'Describe exactly what broke, arrived wrong, or was misbilled in 2 or 3 objective sentences (and note any prior contact attempts).',
        },
        {
          id: 'w3',
          label: 'Exact remedy requested',
          prompt: 'Choose one crystal-clear outcome: full refund, replacement with prepaid return shipping, fee waiver, or repair visit.',
        },
        {
          id: 'w4',
          label: 'Reasonable deadline & tone check',
          prompt: 'Give a fair response window (e.g., 3 to 5 business days) and strip out any sarcasm so your paper trail stays spotless.',
        },
      ],
    },
    correspondenceGuide: {
      toneTarget: 'Calm, factual, and politely firm: assume the individual agent reading your email wants to solve the problem quickly if you hand them clean facts.',
      moves: [
        '1. Specific subject line & sentence-one identification: Include order/account number, date, and core issue immediately.',
        '2. Objective summary & evidence: Describe what went wrong factually (noting attachments like photos or receipts and any prior ticket numbers).',
        '3. Explicit requested resolution: State plainly whether you want a replacement, refund, billing adjustment, or service redo.',
        '4. Courteous deadline & closing: Ask for written confirmation within a reasonable timeframe (e.g., 5 business days) and sign with contact details.',
      ],
      reusableFrames: [
        'Subject: Order #[Number] - Request for [Replacement / Refund / Billing Adjustment]',
        'Dear Customer Support Team, / Dear [Company] Billing Support,',
        'On [date], I purchased [item/service] (Order #[Number]). Unfortunately, [factual description of issue].',
        'I have attached [photos / receipt / prior chat transcript] for your review.',
        'To resolve this, I would appreciate a [full refund / replacement and prepaid return label] processed by [date].',
        'Thank you for your prompt attention to this matter. Sincerely, [Full Name] | [Email / Phone]',
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Direct & Polite',
        title: 'Damaged Online Order Replacement',
        text: 'Subject: Order #78412 - Request for Replacement (Damaged Kettle)\n\nDear Customer Support Team,\n\nI am writing regarding Order #78412, an electric gooseneck kettle I purchased on October 8. The package arrived yesterday, October 12, and although the outer box looked fine, the kettle arrived defective. The lid latch is cracked, and the base does not heat up when plugged into two different working outlets.\n\nI have attached three photos showing the cracked lid along with a copy of my order confirmation. Since I bought this kettle for daily use, I would appreciate a replacement unit shipped promptly, along with a prepaid return label so I can send the faulty item back.\n\nPlease reply within three business days to confirm next steps. Thank you for your help in sorting this out.\n\nSincerely,\nMarcus Lee\nmarcus.lee@example.com',
        craftNote: 'Includes order number, exact dates, proof of basic troubleshooting ("two different working outlets"), and a crystal-clear requested fix.',
      },
      {
        depth: 'Developing',
        angle: 'Warm & Diplomatic',
        title: 'Billing Error From a Longtime Service Provider',
        text: 'Subject: Account #309418 - Billing Discrepancy on November Statement\n\nDear ClearWave Internet Billing Team,\n\nI have been a satisfied ClearWave customer for nearly four years, so I am hoping we can clear up a billing error on my November statement quickly. On October 2, I called customer service (Reference #CW-9921) to switch from the Gigabit Plan ($89/month) to the Standard 300 Plan ($55/month), and the representative confirmed the lower rate would take effect on my next billing cycle.\n\nHowever, my November 1 invoice still billed me $89, plus an unexpected $15 "plan change fee" that was never mentioned during our call. I reached out via live chat on November 3 and was told an adjustment would appear within 48 hours, yet the issue remains unresolved as of today.\n\nTo resolve this fairly, please credit the $49 difference ($34 plan overcharge plus the $15 fee) back to my account and confirm in writing that my monthly rate going forward is $55. I appreciate your help in getting this straightened out by Friday, November 14.\n\nBest regards,\nPriya Nair\nAccount #309418',
        craftNote: 'Breaks down the exact dollar math calmly and pairs loyalty ("satisfied customer for nearly four years") with documented reference numbers.',
      },
      {
        depth: 'Advanced',
        angle: 'Formal & Thorough',
        title: 'Escalated Follow-Up on Delayed Appliance Repair',
        text: 'Subject: Escalation Request - Unresolved Refrigerator Repair (Ticket #55104)\n\nDear Customer Relations Manager,\n\nI am writing to request a prompt resolution regarding an ongoing warranty repair for our NorthCrest Model 440 refrigerator (Serial #NC-884120, purchased March 18 under your two-year manufacturer warranty).\n\nThe compressor failed on October 15, leaving the unit unable to maintain safe food temperatures. Under Ticket #55104, a technician inspected the appliance on October 18 and ordered a replacement control board. Since then, two scheduled return appointments (October 25 and November 1) have been canceled on the morning of service with no revised part delivery date provided. Living without a functioning refrigerator for three full weeks has caused substantial inconvenience and repeated grocery spoilage for our household.\n\nBecause the repair window has now stretched well past the five-to-seven-day turnaround outlined in your warranty terms, I am requesting one of two remedies by Wednesday, November 12: either a guaranteed technician installation date within the next four business days, or an authorized replacement unit under warranty. I have attached my original invoice, warranty document, and prior ticket confirmations for your review.\n\nI have always respected NorthCrest\'s product quality and would gladly resolve this directly with your team. Please confirm in writing how you would like to proceed.\n\nSincerely,\nHannah Brooks\n(555) 214-8890',
        craftNote: 'Maintains complete executive composure during a frustrating escalation, citing exact warranty terms and offering two clear remedies.',
      },
    ],
  },

  'c12-015': {
    id: 'c12-015',
    intro: 'A formal thank-you letter to a professor or teacher bridges professional courtesy and genuine human warmth. Avoid empty flattery; name the exact recommendation, course insight, or favor and let them know what it enabled you to do.',
    jaIntro: '教授や講師へのお礼状では、形式的な美辞麗句よりも、丁寧な敬意と具体的な感謝のバランスが大切です。推薦状や授業での指導など、何をありがたく思ったのか、それが次のステップにどう生きたのかを簡潔に伝えましょう。',
    styles: ['Practical', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Respectful Academic & Formal Opening',
          jaTheme: '丁寧な書き出しと敬意の表現',
          items: [
            {
              term: 'sincere thanks',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Genuine, respectful gratitude suited to an educator or advisor.',
              example: 'I am writing to offer my sincere thanks for writing my graduate-school recommendation.',
            },
            {
              term: 'generous with your time',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Willing to spend valuable office hours or extra effort helping a student.',
              example: 'Thank you for being so generous with your time during office hours this semester.',
            },
            {
              term: 'guidance',
              pos: 'noun',
              depth: 'core',
              meaning: 'Thoughtful advice and direction offered by an experienced teacher.',
              example: 'Your guidance on narrowing my research topic saved me weeks of dead ends.',
            },
            {
              term: 'on short notice',
              pos: 'collocation',
              depth: 'core',
              meaning: 'With very little advance time before a deadline.',
              example: 'I especially appreciate your willingness to submit the reference letter on short notice.',
            },
          ],
        },
        {
          theme: 'Pointing to Specific Course or Favor Value',
          jaTheme: '授業や支援の具体的な価値を伝える',
          items: [
            {
              term: 'sharpen my thinking',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Make your analysis, writing, or questions clearer and more rigorous.',
              example: 'Your weekly seminar critiques truly sharpened my thinking about statistical claims.',
            },
            {
              term: 'constructive feedback',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Specific, fair comments aimed at helping a learner improve.',
              example: 'Your constructive feedback on my midterm draft gave me a much clearer way to organize arguments.',
            },
            {
              term: 'stand out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Be unusually memorable or valuable compared to typical classes.',
              example: 'Among all my undergraduate courses, your urban economics class stood out immediately.',
            },
            {
              term: 'invaluable',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Extremely helpful in a way that cannot easily be measured or replaced.',
              example: 'Your introduction to Dr. Sato proved invaluable as I prepared my fellowship proposal.',
            },
          ],
        },
        {
          theme: 'Sharing Outcomes & Closing Professionally',
          jaTheme: '結果報告と品のある結び',
          items: [
            {
              term: 'keep you posted',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Share the outcome politely once admission, hiring, or grant news arrives.',
              example: 'I will be sure to keep you posted once the committee releases its final decisions in March.',
            },
            {
              term: 'apply what I learned',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Use skills or habits from a class in real work or further study.',
              example: 'I am already applying what I learned in your data-visualization lab at my summer internship.',
            },
            {
              term: 'warm regards',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A polished, friendly sign-off ideal for teachers and academic mentors.',
              example: 'Wishing you a restful winter break. Warm regards, Mei.',
            },
            {
              term: 'truly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Sincerely and unmistakably, without exaggeration.',
              example: 'I truly appreciate your confidence in my work.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Thank you so much for [writing my recommendation / taking time to review ___ / teaching ___ this term].',
          note: 'Opens directly with the exact reason for writing.',
        },
        {
          frame: 'One moment from your course that stayed with me was ___, which helped me ___.',
          note: 'Replaces generic praise with concrete proof that you paid attention.',
        },
        {
          frame: 'I will be sure to keep you updated once [result/milestone], and I wish you a wonderful [upcoming term/break].',
          note: 'Closes courteously and respects faculty etiquette (especially after recommendation letters).',
        },
      ],
      distinctions: [
        {
          pair: 'respectful vs. stiff',
          difference: 'Respectful uses proper titles ("Dear Professor Lin,") and clear prose; stiff piles on archaic expressions ("I wish to convey my utmost gratitude").',
        },
        {
          pair: 'specific thanks vs. generic flattery',
          difference: 'Specific thanks names one lecture, comment, or favor and how you used it; generic flattery ("You are the best professor ever!") feels impersonal.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Practical)',
      jaArchetype: '実用文の組み立て（目的と礼儀）',
      steps: [
        {
          id: 'w1',
          label: 'Exact reason for writing',
          prompt: 'Are you thanking them for a finished course, a letter of recommendation, an introduction, or extra help on a paper? State it upfront.',
        },
        {
          id: 'w2',
          label: 'One concrete memory or benefit',
          prompt: 'Name one specific assignment, discussion, or piece of advice from them that genuinely changed how you think or work.',
        },
        {
          id: 'w3',
          label: 'Where you are heading next',
          prompt: 'Share a 1-to-2 sentence update on the outcome (e.g., application submitted, job accepted, next semester plan) so they see the result of their help.',
        },
        {
          id: 'w4',
          label: 'Proper academic title & closing',
          prompt: 'Check the salutation (Dear Professor [Last Name], or Dear Dr. [Last Name],) and close warmly and concisely.',
        },
      ],
    },
    correspondenceGuide: {
      toneTarget: 'Warm, respectful, and concise (120-200 words): professors read hundreds of emails a week, so genuine specificity beats long essays.',
      moves: [
        '1. Proper title & clear subject line: Use "Dear Professor [Last Name]," (unless invited to use first names) and identify your course or favor in the subject.',
        '2. Immediate, direct thanks: Name the exact favor, recommendation, or course in sentence one.',
        '3. Specific impact detail: Mention one concrete skill, class moment, or outcome their help made possible.',
        '4. Outcome follow-up & crisp sign-off: Promise to share final results (if a recommendation) and wish them well in the coming term or break.',
      ],
      reusableFrames: [
        'Subject: Thank You - [Course Name / Fellowship Recommendation]',
        'Dear Professor [Last Name], / Dear Dr. [Last Name],',
        'Thank you so much for taking the time to [write my recommendation / guide my capstone draft] this semester.',
        'Your feedback on [specific paper/topic] helped me [concrete improvement or insight].',
        'I will be sure to keep you updated once [results arrive / the program begins].',
        'Wishing you a restful [break / productive spring term]. Warm regards, [Full Name]',
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Direct & Polite',
        title: 'Thank You After a Recommendation Letter',
        text: 'Subject: Thank You - Graduate Program Recommendation Letter\n\nDear Professor Miller,\n\nThank you very much for taking the time to write and submit my letter of recommendation for the Master of Public Policy program at State University. I know how busy finals week is, so I truly appreciate you being so generous with your time.\n\nTaking your Local Government seminar last fall was what first made me want to study housing policy seriously. Your constructive feedback on my final paper also gave me a much stronger writing sample to include with my application.\n\nI have submitted all of my materials now, and I will be sure to keep you posted when admissions decisions come out in March. Wishing you a restful winter break.\n\nSincerely,\nLuis Romero',
        craftNote: 'Short, courteous, and hits every essential etiquette point for a recommendation follow-up: specific thanks, course tie-in, and promise to share the outcome.',
      },
      {
        depth: 'Developing',
        angle: 'Warm & Specific',
        title: 'End-of-Semester Thank-You Note',
        text: 'Subject: Thank You for Environmental Economics (ECON 312)\n\nDear Dr. Patel,\n\nNow that final grades are in and the semester has wrapped up, I wanted to send a quick note of sincere thanks for an unforgettable term in Environmental Economics.\n\nBefore this course, I mostly avoided quantitative policy classes because I worried I would get lost in the models. The way you walked through real municipal water-pricing cases before introducing the equations changed how I approached the subject completely. In particular, your suggestion during October office hours to compare two neighboring counties turned my final project from a vague summary into something I am genuinely proud of.\n\nI am starting a summer research internship with the regional transit authority in June, and I am already excited to apply what I learned in your classroom. Thank you again for your patience, humor, and high standards this semester. Have a wonderful summer.\n\nWarm regards,\nGrace Chen',
        craftNote: 'Waits cleanly until after grades are posted (avoiding any hint of grade-chasing) and highlights one exact office-hours tip.',
      },
      {
        depth: 'Advanced',
        angle: 'Formal & Thorough',
        title: 'Thanking a Thesis Advisor After Program Acceptance',
        text: 'Subject: Wonderful News and Sincere Thanks - Research Fellowship\n\nDear Professor Alvarez,\n\nI am thrilled to share some good news that would not have happened without your support: this morning I received an offer to join the Biomedical Ethics Research Fellowship in Boston this September. I wanted you to be one of the first people to know, and to offer my deepest thanks for both your recommendation letter and your steady guidance throughout my senior thesis.\n\nOver the past year, your willingness to question my early assumptions - especially when I wanted to rush past inconvenient counterexamples in Chapter Two - sharpened my thinking far more than any single textbook could. During my fellowship interview last month, one of the panelists actually asked me how I reconciled two conflicting hospital studies, and I found myself drawing directly on the framework we sketched on your office whiteboard in November.\n\nI know faculty rarely have spare hours during grant season, and your investment in my drafts and references has been invaluable. Once I settle into Boston this autumn, I would love to send a brief update on the research group, and if you are ever attending a conference nearby, coffee is on me.\n\nWith lasting gratitude and warm regards,\nClaire Brooks',
        craftNote: 'Closes the feedback loop cleanly by announcing the acceptance first, then connecting a specific mentoring moment directly to interview success.',
      },
    ],
  },

  'c12-016': {
    id: 'c12-016',
    intro: 'A persuasive letter of recommendation trades generic adjectives ("smart, hardworking, nice") for two brief, observable stories showing how the candidate actually thinks, collaborates, and handles pressure.',
    jaIntro: '説得力のある推薦状では、「優秀で誠実」といった抽象的な褒め言葉を並べるよりも、その人の判断力や協調性がよく表れた具体的なエピソードを2つ挙げるほうが、審査担当者や採用側の信頼をぐっと高めます。',
    styles: ['Practical', 'Persuasive', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Establishing Authority & Context',
          jaTheme: '推薦者としての立場と関係を示す',
          items: [
            {
              term: 'pleasure to recommend',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Standard, warm professional opening expressing strong endorsement.',
              example: 'It is my pleasure to recommend Mateo Silva for the Operations Analyst role.',
            },
            {
              term: 'in my capacity as',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Clarifies the exact supervisory or teaching role in which you observed the candidate.',
              example: 'In my capacity as Lab Supervisor, I worked closely with Nadia for two full years.',
            },
            {
              term: 'firsthand',
              pos: 'adv',
              depth: 'core',
              meaning: 'Observed directly through working side by side rather than heard secondhand.',
              example: 'I saw firsthand how calmly she guided junior volunteers during a chaotic fundraiser.',
            },
            {
              term: 'without hesitation',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Wholeheartedly and confidently, with zero reservations.',
              example: 'I recommend Owen without hesitation for graduate study in urban planning.',
            },
          ],
        },
        {
          theme: 'Concrete Behavioral Strengths',
          jaTheme: '観察に基づく具体的な強み',
          items: [
            {
              term: 'take initiative',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Spot problems and step forward constructively without waiting to be told.',
              example: 'Rather than waiting for instructions, she took initiative to reorganize our archive system.',
            },
            {
              term: 'sound judgment',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Reliable, clear-headed decision-making when rules or priorities compete.',
              example: 'What sets him apart is his sound judgment when a client makes an unexpected request.',
            },
            {
              term: 'follow-through',
              pos: 'noun',
              depth: 'core',
              meaning: 'Consistent ability to finish projects thoroughly down to the final details.',
              example: 'Her follow-through is exceptional; once she owns a deliverable, it arrives early and clean.',
            },
            {
              term: 'collaborative',
              pos: 'adj',
              depth: 'core',
              meaning: 'Generous, open-minded, and effective when working with teammates.',
              example: 'He is genuinely collaborative, sharing credit freely while stepping in when peers fall behind.',
            },
            {
              term: 'articulate',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Able to explain complex ideas clearly and persuasively in speech or writing.',
              example: 'She is an articulate presenter who adjusts effortlessly for non-technical listeners.',
            },
          ],
        },
        {
          theme: 'Credible Endorsement & Contact Offer',
          jaTheme: '説得力ある推薦の結びと連絡先提示',
          items: [
            {
              term: 'asset to',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Someone whose skills and character actively strengthen a team or program.',
              example: 'Elena will be an immediate asset to any research group she joins.',
            },
            {
              term: 'rare combination',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Two valuable qualities that seldom appear together in one person.',
              example: 'He brings a rare combination of analytical speed and genuine empathy for customers.',
            },
            {
              term: 'please feel free to contact me',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Standard professional offer to verify or expand on the endorsement.',
              example: 'Please feel free to contact me by phone or email if any additional details would be helpful.',
            },
            {
              term: 'consistently',
              pos: 'adv',
              depth: 'core',
              meaning: 'Reliably over months or years, not just on one lucky occasion.',
              example: 'Across six consecutive quarters, he consistently ranked among our strongest contributors.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I have known [Name] for [duration] in my role as [title], during which time I observed firsthand [core strength].',
          note: 'Immediately gives the reader credibility and context.',
        },
        {
          frame: 'A clear example of this came when [specific situation]; [Name] responded by [concrete action], which led to [outcome].',
          note: 'Turns an abstract claim into believable behavioral proof.',
        },
        {
          frame: 'I recommend [Name] wholeheartedly and would be glad to speak further at [email/phone].',
          note: 'Closes cleanly with unmistakable confidence.',
        },
      ],
      distinctions: [
        {
          pair: 'specific endorsement vs. faint praise',
          difference: 'Specific endorsement backs clear strengths with real examples ("cut onboarding errors by half"); faint praise ("always punctual and polite") inadvertently signals doubts.',
        },
        {
          pair: 'authoritative vs. exaggerated',
          difference: 'Authoritative stays measured, factual, and deeply believable; exaggerated ("a once-in-a-century genius") makes committees skeptical.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Practical)',
      jaArchetype: '実用文の組み立て（目的と礼儀）',
      steps: [
        {
          id: 'w1',
          label: 'Who, for what, and how you know them',
          prompt: 'Name the candidate, the job/scholarship/program they are applying for, how long you worked with or taught them, and your own title.',
        },
        {
          id: 'w2',
          label: 'Concrete proof story #1 (Competence)',
          prompt: 'Recall one real project, paper, crisis, or responsibility where the candidate showed strong skill or sound judgment.',
        },
        {
          id: 'w3',
          label: 'Concrete proof story #2 (Character & Teamwork)',
          prompt: 'Describe how they treat teammates, handle feedback, or take initiative in everyday settings.',
        },
        {
          id: 'w4',
          label: 'Clear endorsement & contact details',
          prompt: 'State your level of recommendation plainly ("without hesitation") and offer your email/phone for follow-up questions.',
        },
      ],
    },
    correspondenceGuide: {
      toneTarget: 'Credible, specific, and authoritative: write like a thoughtful supervisor or colleague whose reputation stands behind every claim.',
      moves: [
        '1. Credibility & endorsement opener: State who you are recommending, for which role/program, how you know them, and for how long.',
        '2. Evidence paragraph #1 (core capability): Back one major strength with a brief concrete situation, action, and result.',
        '3. Evidence paragraph #2 (character & collaboration): Show how they work with others, respond to challenge, or raise team standards.',
        '4. Unambiguous endorsement & contact offer: Reaffirm your strong recommendation and provide direct contact info for follow-up.',
      ],
      reusableFrames: [
        'Dear Hiring Committee, / Dear Admissions Committee,',
        'It is a genuine pleasure to recommend [Full Name] for [position / program]. I have worked closely with [Name] for [duration] as [your role].',
        'What stands out most about [Name] is [rare combination / core strength]. For example, when [brief situation]...',
        'Equally impressive is [his/her/their] approach to teamwork and feedback.',
        'I recommend [Name] without hesitation. Please feel free to reach out to me at [email/phone] if I can provide any further context.',
        'Sincerely, [Your Full Name], [Title], [Organization]',
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Direct & Polite',
        title: 'Manager Recommendation for a Library Assistant',
        text: 'Dear Hiring Manager,\n\nIt is my pleasure to recommend Samira Hassan for the Library Assistant position at Oakwood Public Library. I have supervised Samira for the past two years in my role as Manager at Maple Street Books, and I have seen firsthand how dependable and thoughtful she is.\n\nSamira combines strong organization with genuine warmth toward visitors. Last autumn, when our store reorganized its children\'s section, she took initiative to label shelves more clearly and build a simple recommendation display for young readers. Customers immediately noticed the change, and several parents asked for her by name whenever they needed book suggestions. She is also remarkably collaborative, always willing to cover an evening shift or help train new part-time clerks patiently.\n\nSamira has consistently shown reliability, care, and follow-through. She will be an immediate asset to your library team, and I recommend her without hesitation. Please feel free to contact me at (555) 301-4421 if you have any questions.\n\nSincerely,\nDiane Foster\nStore Manager, Maple Street Books',
        craftNote: 'Uses clear, accessible business English anchored by one tangible initiative (reorganizing the children\'s section) rather than empty adjectives.',
      },
      {
        depth: 'Developing',
        angle: 'Warm & Specific',
        title: 'Colleague Reference for a Community Program Coordinator',
        text: 'Dear Selection Committee,\n\nI am writing to wholeheartedly recommend Ben Ortiz for the Community Program Coordinator position with Riverfront Youth Alliance. Over the past three years, Ben and I co-led weekend literacy workshops for middle-school families at Lincoln Community Center, giving me daily insight into both his planning rigor and his rapport with families.\n\nWhat distinguishes Ben is a rare combination of calm logistics and genuine human warmth. During our spring reading festival last year, a sudden downpour forced us to relocate fourteen outdoor stations into a single gymnasium thirty minutes before doors opened. While several volunteers froze, Ben sketched a clean indoor floor plan on a whiteboard, delegated setup clearly, and greeted arriving families at the entrance with complete composure. The event ran smoothly and drew our highest attendance to date.\n\nBeyond crises, Ben is the teammate everyone relies on for steady follow-through. He tracks attendance accurately, welcomes feedback without ego, and makes sure quieter parents feel heard during planning meetings. I recommend Ben without reservation and would gladly speak further at r.chen@lincolncenter.org.\n\nWarm regards,\nRachel Chen\nProgram Lead, Lincoln Community Center',
        craftNote: 'Proves composure under pressure through a vivid 30-minute rain-relocation story instead of simply calling Ben "calm under pressure."',
      },
      {
        depth: 'Advanced',
        angle: 'Formal & Authoritative',
        title: 'Academic Recommendation for Graduate Research',
        text: 'Dear Graduate Admissions Committee,\n\nI write with strong conviction to recommend Keiko Sato for admission to your Master of Science program in Environmental Engineering. In my capacity as Associate Professor of Civil Systems at Pacific State University, I taught Keiko in two upper-division hydrology seminars and supervised her senior honors thesis over the past eighteen months.\n\nAmong roughly sixty undergraduates I have advised over the last five years, Keiko stands out for her intellectual independence and disciplined experimental design. For her thesis examining stormwater runoff across older urban culverts, early field sensors produced noisy readings that could easily have stalled the project. Rather than asking for a quick fix or discarding awkward data points, Keiko audited calibration logs across three municipal stations, identified a seasonal silt bias, and redesigned her sampling protocol from scratch. Her final analysis was articulate, mathematically sound, and clear enough that a city water engineer requested her appendix for local review.\n\nEqually notable is her generosity as a lab peer. She mentored two sophomores through statistical coding without ever taking over their work, modeling the exact patience and rigor that make graduate cohorts thrive. Keiko brings mature sound judgment, technical curiosity, and the persistence required for original research. I give her my highest recommendation and invite you to contact me at d.okafor@pacificstate.edu with any inquiries.\n\nSincerely,\nDr. Daniel Okafor\nAssociate Professor of Civil Systems, Pacific State University',
        craftNote: 'Includes calibrated comparative framing ("among roughly sixty undergraduates"), an authentic research-troubleshooting proof, and zero hype.',
      },
    ],
  },

  'c12-017': {
    id: 'c12-017',
    intro: 'A landlord repair message works best when it reads as cooperative, factual, and easy to act on. Name your apartment number, the exact issue, when you noticed it, and realistic entry windows so maintenance can get scheduled right away.',
    jaIntro: '大家さんや管理会社への修理依頼は、感情的にならず、かつ遠慮しすぎない落ち着いた実務トーンが効果的です。部屋番号、不具合の内容と気づいた日時、立ち入り可能な時間帯を整理して伝えましょう。',
    styles: ['Practical', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Naming the Maintenance Issue Clearly',
          jaTheme: '不具合の内容を正確に伝える',
          items: [
            {
              term: 'persistent leak',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Water dripping or seeping steadily rather than once by accident.',
              example: 'There is a persistent leak beneath the kitchen sink in Apartment 4B.',
            },
            {
              term: 'wear and tear',
              pos: 'noun',
              depth: 'core',
              meaning: 'Normal aging and minor damage from everyday household use.',
              example: 'The hallway carpet shows normal wear and tear, whereas the broken lock needs immediate repair.',
            },
            {
              term: 'malfunction',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Stop operating properly or behave erratically.',
              example: 'The bathroom exhaust fan began to malfunction loudly on Tuesday evening.',
            },
            {
              term: 'water damage',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Swollen wood, staining, or mold risk caused by trapped moisture.',
              example: 'I wanted to report the pipe quickly so we can prevent water damage to the cabinet floor.',
            },
            {
              term: 'noticeably worse',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Clearly growing more severe over recent days.',
              example: 'The draft around the bedroom window has grown noticeably worse since temperatures dropped.',
            },
          ],
        },
        {
          theme: 'Urgency, Safety & Daily Impact',
          jaTheme: '緊急性・安全性・生活への影響',
          items: [
            {
              term: 'safety hazard',
              pos: 'noun',
              depth: 'core',
              meaning: 'A faulty fixture, loose step, or electrical flaw that could injure someone.',
              example: 'The sparking hallway outlet poses a clear safety hazard and should be checked soon.',
            },
            {
              term: 'prompt attention',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Quick inspection and repair without unnecessary postponement.',
              example: 'Because indoor temperatures dropped below 60 degrees, the heater needs prompt attention.',
            },
            {
              term: 'unusable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Unable to be operated safely or normally.',
              example: 'Until the drain clears, the kitchen sink is completely unusable.',
            },
            {
              term: 'prevent further damage',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Stop a small issue from turning into a costly repair for the property.',
              example: 'I placed a bucket underneath to catch the drips and help prevent further damage.',
            },
          ],
        },
        {
          theme: 'Scheduling Access & Written Follow-Through',
          jaTheme: '立ち入り調整と記録の残し方',
          items: [
            {
              term: 'schedule a repair',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Set a confirmed day and time window for a technician to visit.',
              example: 'Could we schedule a repair with a plumber sometime within the next two days?',
            },
            {
              term: 'grant permission to enter',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Formally allow management or a technician inside with a spare key if you are away.',
              example: 'If I am at work, I grant permission to enter with 24 hours of advance notice.',
            },
            {
              term: 'follow up on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Check politely on an earlier request that has not yet been resolved.',
              example: 'I am writing to follow up on the maintenance request I submitted last Monday.',
            },
            {
              term: 'in writing',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Documented by email or letter so both tenant and landlord share clear dates.',
              example: 'Please confirm the technician\'s visit window in writing so I can plan around it.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I am writing to report [issue] in [Unit #], which I first noticed on [date].',
          note: 'Gives the landlord or property manager immediate address, problem, and timeline.',
        },
        {
          frame: 'To prevent [damage/risk], could we arrange for a technician to inspect it by [day]?',
          note: 'Frames urgency cooperatively around protecting both your home and the landlord\'s property.',
        },
        {
          frame: 'I am available at home [days/hours], or maintenance may enter with a spare key if you notify me in advance.',
          note: 'Eliminates slow back-and-forth scheduling emails.',
        },
      ],
      distinctions: [
        {
          pair: 'urgent vs. inconvenient',
          difference: 'Urgent applies to leaks, broken locks, no heat, or electrical hazards needing fast action; inconvenient fits minor wear (a squeaky closet hinge) where flexible timing is reasonable.',
        },
        {
          pair: 'courteous vs. over-apologetic',
          difference: 'Courteous stays friendly and respectful ("Thank you for your help"); over-apologetic ("So sorry to bother you!") treats routine legal maintenance like a personal favor.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Practical)',
      jaArchetype: '実用文の組み立て（目的と礼儀）',
      steps: [
        {
          id: 'w1',
          label: 'Unit, landlord, and tone',
          prompt: 'Are you writing to an individual landlord you know by first name or a management company? Include your building address and apartment number.',
        },
        {
          id: 'w2',
          label: 'Exact problem & date noticed',
          prompt: 'Describe what stopped working, when it started, and whether it is getting worse (plus any photos attached).',
        },
        {
          id: 'w3',
          label: 'Impact & temporary steps',
          prompt: 'Note how it affects daily use or property safety, and mention any careful step you already took (bucket under leak, flipping a breaker).',
        },
        {
          id: 'w4',
          label: 'Access times & confirmation request',
          prompt: 'Give 2 or 3 clear entry windows (or spare-key permission with notice) and ask them to reply with a confirmed repair date.',
        },
      ],
    },
    correspondenceGuide: {
      toneTarget: 'Calm, factual, courteous, and documented: keep the relationship constructive while building a clear dated paper trail.',
      moves: [
        '1. Scannable subject line & unit opener: Put unit number and problem in the subject, then state the issue and date noticed in line one.',
        '2. Impact & property care: Note safety/habitability impact, photos attached, and any temporary mitigation step you took.',
        '3. Repair window & entry access: Propose preferred appointment times or clearly state entry permission with advance notice.',
        '4. Polite confirmation nudge: Thank the landlord and ask for a brief written reply confirming when a technician will arrive.',
      ],
      reusableFrames: [
        'Subject: Repair Request - [Issue] in Apt. [Number] ([Address])',
        'Dear [Ms. Alvarez / Oakview Property Management], / Hello [First Name],',
        'I am writing to report [issue] in Apartment [Number], which I first noticed on [date].',
        'I have attached two photos for reference and placed [temporary step] to prevent further damage.',
        'Could we schedule a technician to inspect this within [timeframe]? I am available [days/times], or you may enter with 24 hours\' notice.',
        'Thank you for your prompt attention. Please reply to confirm the scheduled date and time. Best regards, [Full Name]',
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Direct & Polite',
        title: 'Reporting a Kitchen Sink Leak',
        text: 'Subject: Repair Request - Kitchen Sink Leak (Apt. 4B)\n\nHello David,\n\nI am writing to report a persistent leak under the kitchen sink in Apartment 4B, which I first noticed yesterday evening, November 10. Water drips steadily from the main drain pipe whenever the faucet runs, and the cabinet floor is starting to swell slightly.\n\nI placed a plastic bucket underneath and have avoided using the sink as much as possible to prevent further water damage. I have also attached two photos showing where the pipe is dripping.\n\nCould we schedule a plumber to look at it within the next two days? I work from home on Tuesday and Thursday afternoons after 1:00 p.m., or you are welcome to let a technician in with the spare key if you text me in advance.\n\nThank you for your help. Please reply to confirm when someone can stop by.\n\nBest regards,\nOwen Park\nApt. 4B | (555) 482-1903',
        craftNote: 'Includes unit number, exact date, careful mitigation (bucket, photos), and friction-free entry options in plain, courteous English.',
      },
      {
        depth: 'Developing',
        angle: 'Warm & Diplomatic',
        title: 'Heating Issue in Early Winter',
        text: 'Subject: Maintenance Needed - Living Room Radiator Not Heating (Unit 204)\n\nDear Ms. Alvarez,\n\nI hope your week is going well. I am reaching out because the radiator in the living room of Unit 204 stopped producing heat on Monday morning, November 18, and the bedroom radiator has been clanking loudly without warming past lukewarm. With overnight temperatures dipping into the thirties this week, indoor temperatures dropped to 59 degrees last night.\n\nI checked that the radiator valves are fully open and that the thermostat battery is fresh, so the issue appears to be in the building line or valve mechanism itself. Since cold weather is expected through the weekend, I would really appreciate prompt attention so we can get the heat running reliably again.\n\nI can be home any morning before 11:00 a.m. this week, or maintenance has my permission to enter during business hours with a quick email or text heads-up beforehand. Thank you for taking care of this, and please let me know when a heating technician is scheduled.\n\nWarm regards,\nNadia Hassan\nUnit 204, 118 Cedar Avenue',
        craftNote: 'Shows practical diligence (checked valves and batteries) and pairs warm civility with concrete temperature numbers that clarify urgency.',
      },
      {
        depth: 'Advanced',
        angle: 'Formal & Documented',
        title: 'Second Follow-Up on Broken Entryway Lock',
        text: 'Subject: Second Follow-Up - Urgent Front Entry Lock Repair (Apt. 3C, 420 Maple St.)\n\nDear Oakview Property Management,\n\nI am writing to follow up on my maintenance ticket submitted on October 28 (Request #10492) regarding the exterior deadbolt on Apartment 3C. Although I received an automated confirmation that day, no technician has contacted me yet, and the lock has grown noticeably worse.\n\nAs of this morning, November 4, the deadbolt jams completely from the outside and fails to latch securely unless lifted and forced repeatedly. Because this is the primary exterior entry door, a malfunctioning deadbolt creates an immediate safety hazard and leaves the apartment unable to be secured reliably when I leave for work. I have attached a brief video clip demonstrating the sticking mechanism.\n\nGiven the security nature of this repair, please arrange for a locksmith or maintenance technician to inspect and replace the lock no later than Wednesday, November 6. I can be present between 8:00 a.m. and 10:30 a.m. on Tuesday or Wednesday, or I grant permission to enter with advance written notice so long as updated keys are coordinated with me the same day.\n\nThank you for prioritizing this issue. Please confirm the appointment window in writing by the end of business today.\n\nSincerely,\nClaire Brooks\nApartment 3C, 420 Maple St.\n(555) 791-3340',
        craftNote: 'Escalates an overdue security repair firmly without losing composure, creating an airtight written record with dates, ticket number, and clear deadline.',
      },
    ],
  },

  'c12-018': {
    id: 'c12-018',
    intro: 'Small businesses and service teams love inquiries that are easy to answer in two minutes. Give one brief sentence of context, group your exact questions cleanly (availability, pricing, timeline), and make replying effortless.',
    jaIntro: '企業や店舗への問い合わせでは、担当者が一目で要件を把握してすぐ返信できる構成が喜ばれます。簡単な背景を1文で添えたあと、在庫・料金・納期などの具体的な質問を整理して尋ねましょう。',
    styles: ['Practical', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Asking About Stock & Availability',
          jaTheme: '在庫や対応可否を尋ねる',
          items: [
            {
              term: 'in stock',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Currently available for immediate purchase or pickup.',
              example: 'Could you let me know whether the 24-inch oak desk lamp is currently in stock?',
            },
            {
              term: 'restock',
              pos: 'verb',
              depth: 'core',
              meaning: 'Receive a fresh shipment of an item that is temporarily sold out.',
              example: 'If the medium size is sold out, do you expect to restock it before December?',
            },
            {
              term: 'lead time',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The time required between placing an order and receiving delivery or completion.',
              example: 'What is your typical lead time for custom-framed prints?',
            },
            {
              term: 'availability',
              pos: 'noun',
              depth: 'core',
              meaning: 'Whether a product is ready to buy or a service slot is open.',
              example: 'I am writing to check your availability for a residential window cleaning in mid-May.',
            },
          ],
        },
        {
          theme: 'Clarifying Specs, Pricing & Options',
          jaTheme: '仕様・料金・条件を確認する',
          items: [
            {
              term: 'price quote',
              pos: 'noun',
              depth: 'core',
              meaning: 'An estimated total cost for a specific product order or service job.',
              example: 'Could you share a brief price quote for catering lunch for thirty guests?',
            },
            {
              term: 'accommodate',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Adjust a service or order to meet a specific dietary, sizing, or scheduling need.',
              example: 'Are you able to accommodate two gluten-free guests within the standard menu?',
            },
            {
              term: 'compatible with',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Designed to work smoothly with another model, attachment, or device.',
              example: 'Before ordering, could you confirm whether this filter is compatible with the 2021 model?',
            },
            {
              term: 'minimum order',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The smallest quantity required to qualify for wholesale, delivery, or custom service.',
              example: 'Is there a minimum order requirement for custom tote bag printing?',
            },
          ],
        },
        {
          theme: 'Crisp, Easy-to-Answer Closing',
          jaTheme: '返信しやすい簡潔な結び',
          items: [
            {
              term: 'at your convenience',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Whenever it fits smoothly into the recipient\'s workday.',
              example: 'Thank you in advance, and please reply at your convenience.',
            },
            {
              term: 'place an order',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Complete a purchase once details are confirmed.',
              example: 'As soon as I confirm sizing, I would love to place an order for two pairs.',
            },
            {
              term: 'hold an item',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Set aside an in-stock product temporarily until a customer arrives.',
              example: 'If you have one copy left, would you be able to hold it until 4:00 p.m. today?',
            },
            {
              term: 'briefly',
              pos: 'adv',
              depth: 'core',
              meaning: 'In just a few lines, keeping the exchange quick and respectful.',
              example: 'Could you briefly confirm your return policy on opened kitchenware?',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I am interested in [product/service] for [brief context/date] and have two quick questions:',
          note: 'Gets straight to the point and tells the business owner how fast the email is to answer.',
        },
        {
          frame: 'First, is [item/service] currently available for [date/delivery]? Second, could you confirm [price/detail]?',
          note: 'Separates questions cleanly so none of them get missed in a hurried reply.',
        },
        {
          frame: 'If helpful, I can also share [measurements/specs/guest count] to narrow down a quote.',
          note: 'Makes the seller\'s job easier and speeds up an accurate answer.',
        },
      ],
      distinctions: [
        {
          pair: 'inquiry vs. demand',
          difference: 'An inquiry asks politely for facts and options ("Could you let me know..."); a demand sounds abrupt ("Send me prices ASAP").',
        },
        {
          pair: 'concise vs. vague',
          difference: 'Concise leaves out unnecessary backstory while keeping exact sizes, dates, and model numbers; vague omits the specifics needed to answer.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Practical)',
      jaArchetype: '実用文の組み立て（目的と礼儀）',
      steps: [
        {
          id: 'w1',
          label: 'Business & exact product/service',
          prompt: 'Name the business and the exact item (model, size, color) or service (event date, location, scope) you are asking about.',
        },
        {
          id: 'w2',
          label: 'Your 2 to 3 focused questions',
          prompt: 'List the exact questions you need answered (stock/availability, price or fees, shipping/lead time, compatibility, or customization).',
        },
        {
          id: 'w3',
          label: 'Helpful context in one line',
          prompt: 'Include any relevant timeline or quantity (e.g., "for an event on June 14", "ordering 25 boxes") so they can give an accurate reply the first time.',
        },
        {
          id: 'w4',
          label: 'Simple next step',
          prompt: 'Close briefly thanking them and mentioning how you plan to move forward once confirmed (stop by, call, or order online).',
        },
      ],
    },
    correspondenceGuide: {
      toneTarget: 'Crisp, friendly, and organized: skip long backstory and make your exact questions visually effortless to scan and answer.',
      moves: [
        '1. Specific subject line: Name the product, service, or target date right in the subject.',
        '2. One-line context: State what you are looking for and when you need it.',
        '3. Distinct questions (numbered or separated cleanly): Ask about availability, pricing, specs, or turnaround without burying questions inside a wall of text.',
        '4. Courteous reply prompt: Thank the team and mention your preferred contact method or next step.',
      ],
      reusableFrames: [
        'Subject: Availability Inquiry - [Product Name / Service for Date]',
        'Hello [Business Name] Team, / Dear [Owner Name],',
        'I am interested in [product/service] for [target date or use] and hoped you could clarify a few quick details:',
        '1. Is [item/service] currently in stock / available on [date]?',
        '2. What is the estimated total cost and typical lead time?',
        'Thank you for your help. Once confirmed, I would be glad to place an order. Best regards, [Full Name]',
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Direct & Polite',
        title: 'Checking Local Bookstore Availability',
        text: 'Subject: Availability Inquiry - "Field Guide to Pacific Trees"\n\nHello Harbor Street Books Team,\n\nI am hoping to pick up a gift this weekend and wanted to check whether you currently have "Field Guide to Pacific Trees" (paperback edition by Elena Ruiz) in stock at your downtown shop.\n\nIf you have a copy available, would you be able to hold it behind the counter until Saturday afternoon around 2:00 p.m.? If it is currently sold out, could you let me know whether you expect to restock it within the next week, or if I can place a special order by phone?\n\nThank you very much for your time, and I look forward to hearing from you.\n\nBest regards,\nBen Martinez\n(555) 612-8044',
        craftNote: 'Gives exact title, edition, author, and pickup time so a clerk can check inventory and answer in thirty seconds.',
      },
      {
        depth: 'Developing',
        angle: 'Warm & Organized',
        title: 'Catering & Dietary Inquiry for a Workshop',
        text: 'Subject: Catering Availability & Quote Inquiry - May 16 (35 Guests)\n\nHello Sunnyside Kitchen Team,\n\nOur nonprofit is hosting a one-day community workshop near downtown on Friday, May 16, and we loved the boxed lunches you catered for a neighbor\'s event last fall. Could you let me know whether you have availability for a lunchtime delivery of about 35 meals around 11:45 a.m.?\n\nIf that date is open, I would also appreciate a few quick details:\n- What is your per-person price quote (including delivery and napkins/utensils)?\n- Are you able to accommodate four vegan guests and two gluten-free guests within the same order?\n- By what date would you need our final headcount and deposit?\n\nThank you in advance for your help. Once I review the details with our director, we hope to confirm our booking early next week.\n\nWarm regards,\nPriya Nair\nCivic Learning Network',
        craftNote: 'Uses three clean bulleted questions and supplies guest count, date, and delivery window upfront so the caterer can quote immediately.',
      },
      {
        depth: 'Advanced',
        angle: 'Formal & Thorough',
        title: 'Custom Equipment Specs & Bulk Order Inquiry',
        text: 'Subject: Product Specifications & Lead Time Inquiry - Model C4 Ceramic Kiln Shelves\n\nDear Northwind Ceramics Sales Team,\n\nOur community art studio is expanding its glaze-firing capacity this summer and is considering ordering twenty-four of your 18-inch octagonal silicon carbide kiln shelves (Item #NW-18SC). Before submitting a purchase order, could you please confirm three details?\n\n1. Stock and lead time: Are all twenty-four shelves currently in stock for freight shipping to Minneapolis (ZIP 55404), or what is the current lead time if they ship in split batches?\n2. Compatibility and rating: Can you confirm that Item #NW-18SC is rated for regular Cone 10 reduction firing without warping, and is compatible with standard three-point 1-inch alumina posts?\n3. Pricing and volume discount: Do you offer educational or nonprofit volume pricing on orders of twenty or more units, and could you share an estimated freight quote?\n\nIf it is helpful to speak briefly by phone, I am reachable Tuesday through Thursday between 10:00 a.m. and 3:00 p.m. Central Time. Thank you for your assistance.\n\nSincerely,\nRachel Chen\nStudio Operations Manager, Twin Cities Clay Collective',
        craftNote: 'Structures complex technical and shipping inquiries into three numbered categories that elicit a fast, complete vendor quote.',
      },
    ],
  },

  'c12-019': {
    id: 'c12-019',
    intro: 'Local officials pay closest attention to letters that sound like real neighbors, not copied form campaigns. Identify where you live, describe one concrete community issue you witness firsthand, and suggest a practical step within that office\'s authority.',
    jaIntro: '議員や行政担当者への手紙は、定型文のコピーよりも「地域で暮らす住民自身の具体的な声」がいちばん届きます。居住地区を明記したうえで、身近に見ている課題と実現可能な改善策を落ち着いたトーンで提案しましょう。',
    styles: ['Practical', 'Persuasive', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Civic Identity & Community Context',
          jaTheme: '住民としての立場と地域の現状',
          items: [
            {
              term: 'constituent',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A resident living inside the district represented by an elected official.',
              example: 'I am writing as a District 4 constituent and daily pedestrian along Pine Avenue.',
            },
            {
              term: 'resident',
              pos: 'noun',
              depth: 'core',
              meaning: 'Someone who lives regularly in a neighborhood, town, or ward.',
              example: 'As a twelve-year resident of Westside, I deeply value our neighborhood parks.',
            },
            {
              term: 'public safety',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The everyday physical safety of pedestrians, drivers, families, and neighbors.',
              example: 'The broken crosswalk signals outside Lincoln Elementary are an urgent public safety concern.',
            },
            {
              term: 'firsthand',
              pos: 'adv',
              depth: 'core',
              meaning: 'Witnessed directly in daily neighborhood life rather than read secondhand.',
              example: 'Walking my kids to school each morning, I have seen firsthand how fast cut-through traffic moves.',
            },
          ],
        },
        {
          theme: 'Proposing Realistic Local Action',
          jaTheme: '実現可能な解決策を提案する',
          items: [
            {
              term: 'practical step',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A realistic, modest improvement a city office can actually fund or implement.',
              example: 'Adding reflective paint and a leading pedestrian interval would be an affordable practical step.',
            },
            {
              term: 'allocate funding',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Set aside public budget money specifically for a needed local project.',
              example: 'I urge the council to allocate funding for extended evening hours at branch libraries.',
            },
            {
              term: 'address',
              pos: 'verb',
              depth: 'core',
              meaning: 'Take concrete steps to investigate, repair, or resolve a community issue.',
              example: 'Neighbors would greatly appreciate a clear timeline to address the repeated storm-drain flooding.',
            },
            {
              term: 'long overdue',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Needed for a long time and well past the point for action.',
              example: 'Basic curb ramps along Oak Street are long overdue for older residents and stroller users.',
            },
          ],
        },
        {
          theme: 'Constructive Civic Engagement',
          jaTheme: '建設的な対話とフォローアップ',
          items: [
            {
              term: 'urge you to',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Politely yet firmly encourage an official to take a specific position or action.',
              example: 'I urge you to support the traffic-calming study on next month\'s council agenda.',
            },
            {
              term: 'update',
              pos: 'noun',
              depth: 'core',
              meaning: 'Clear status information on whether an issue is under review or scheduled.',
              example: 'Could your office share an update on when the Department of Transportation will inspect the intersection?',
            },
            {
              term: 'public comment',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Formal input shared by residents during council hearings or budget reviews.',
              example: 'Several neighbors and I plan to attend Thursday\'s meeting to share brief public comment.',
            },
            {
              term: 'constructively',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'In a solution-focused, collaborative spirit rather than purely criticizing.',
              example: 'Our neighborhood association is eager to work constructively with city planners.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I am writing as a [neighborhood/district] resident regarding [specific local issue at exact location].',
          note: 'Immediately verifies that you are a real constituent raising a jurisdiction-appropriate concern.',
        },
        {
          frame: 'Over the past [timeframe], my neighbors and I have seen firsthand how [concrete impact].',
          note: 'Grounds policy in visible everyday life rather than abstract complaints.',
        },
        {
          frame: 'I respectfully urge your office to [1-2 concrete steps], and I would appreciate an update on how the city plans to proceed.',
          note: 'Gives staff a clear action item they can route to the right department.',
        },
      ],
      distinctions: [
        {
          pair: 'civic advocacy vs. venting',
          difference: 'Civic advocacy pairs lived local evidence with concrete requests inside the official\'s jurisdiction; venting airs broad anger without an actionable ask.',
        },
        {
          pair: 'respectful vs. deferential',
          difference: 'Respectful speaks as an engaged equal citizen ("Thank you for your service; I urge you to..."); overly deferential sounds apologetic for speaking up.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Practical)',
      jaArchetype: '実用文の組み立て（目的と礼儀）',
      steps: [
        {
          id: 'w1',
          label: 'Official & your local tie',
          prompt: 'Who is the right local official (city councilmember, mayor, school board member, parks director), and what is your street, ward, or district?',
        },
        {
          id: 'w2',
          label: 'One specific community problem',
          prompt: 'Pinpoint one exact intersection, park, transit route, library service, or neighborhood hazard with concrete dates or observations.',
        },
        {
          id: 'w3',
          label: 'Who is affected daily',
          prompt: 'Describe briefly how real neighbors (children walking to school, seniors, commuters, local shops) experience the problem.',
        },
        {
          id: 'w4',
          label: 'One or two realistic asks',
          prompt: 'State one or two practical steps the official can actually take (an inspection, budget vote, signal fix, public hearing) and ask for a brief status update.',
        },
      ],
    },
    correspondenceGuide: {
      toneTarget: 'Constructive, grounded, and civic-minded: speak calmly as an engaged local constituent presenting real neighborhood evidence and practical asks.',
      moves: [
        '1. Constituent identification & topic: State your name, neighborhood/district, and the exact local issue (with street/park name) in line one.',
        '2. Concrete neighborhood impact: Share 2-3 sentences of firsthand observation showing who is affected and why it matters now.',
        '3. Specific, feasible request: Ask for 1-2 realistic actions within that office\'s actual authority (site review, funding vote, inter-agency referral).',
        '4. Gracious close & contact info: Thank the official for their attention, request a brief status update, and include your residential address or ZIP code.',
      ],
      reusableFrames: [
        'Subject: Constituent Request - [Specific Local Issue, e.g., Crosswalk Safety at 5th & Elm]',
        'Dear Councilmember [Last Name], / Dear Mayor [Last Name],',
        'As a [District/Ward] resident living near [street/neighborhood], I am writing to share a growing concern regarding [specific issue].',
        'Over the past [months], I have witnessed firsthand [concrete impact on families/seniors/commuters].',
        'I respectfully urge your office to [practical step 1] and [practical step 2].',
        'Thank you for your time and service to our community. I would appreciate an update from your office. Sincerely, [Full Name] | [Street Address / ZIP]',
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Direct & Polite',
        title: 'Requesting Crosswalk Repair Near an Elementary School',
        text: 'Subject: Constituent Request - Faded Crosswalk at Maple Ave. and 4th Street\n\nDear Councilmember Alvarez,\n\nI am writing as a District 3 resident who lives two blocks from Cedar Elementary School to ask for your help with a public safety issue at the intersection of Maple Avenue and 4th Street.\n\nOver the past year, the white crosswalk stripes on the north side of Maple Avenue have faded almost completely, and the pedestrian crossing sign is partly blocked by overgrown tree branches. Walking my nephew to school each morning, I have seen firsthand how often turning drivers fail to notice families waiting on the curb, especially on dark rainy mornings.\n\nRepainting the crosswalk lines and trimming the branches around the sign would be an affordable, practical step to keep students and older neighbors safer. Could your office ask Public Works to inspect this corner and let me know when repairs might be scheduled?\n\nThank you for your time and your work for our neighborhood.\n\nSincerely,\nMarcus Lee\n412 Maple Avenue, District 3',
        craftNote: 'Pinpoints an exact corner, gives clear morning observations, and proposes two low-cost steps Public Works can act on immediately.',
      },
      {
        depth: 'Developing',
        angle: 'Warm & Civic-Minded',
        title: 'Supporting Extended Evening Hours at a Branch Library',
        text: 'Subject: Budget Comment - Restoring Evening Hours at Westside Branch Library\n\nDear Councilmember Park,\n\nThank you for hosting last week\'s District 6 town hall and for listening patiently to residents ahead of the upcoming city budget vote. I am writing as a longtime Westside resident and regular library patron to urge you to support allocating funding to restore Tuesday and Thursday evening hours at the Westside Branch Library.\n\nSince evening hours were cut to 5:00 p.m. two years ago, working families, high school students, and residents without reliable home internet have lost access to our neighborhood\'s most welcoming indoor public space. Last month, I watched several middle-school students sitting on the exterior concrete bench after closing just to finish homework on the building\'s Wi-Fi signal before dark.\n\nStaying open until 8:00 p.m. even two nights a week delivers remarkable value for a modest staffing cost: safe study space, job-application access, and community connection for neighbors of every age. I urge you to back the Library Board\'s modest funding restoration in next Tuesday\'s vote, and I would appreciate an update on your position.\n\nRespectfully yours,\nSofia Romero\n819 Birch Street, ZIP 97209',
        craftNote: 'Anchors a city budget vote in one vivid, humane observation (students finishing homework on the outdoor bench) without partisan rhetoric.',
      },
      {
        depth: 'Advanced',
        angle: 'Formal & Analytical',
        title: 'Addressing Recurring Storm-Drain Flooding on River Road',
        text: 'Subject: Infrastructure Review Request - Chronic Storm-Drain Flooding on 200 Block of River Road\n\nDear Representative Morales,\n\nI am writing as a District 2 constituent and member of the Riverside Neighborhood Association regarding chronic stormwater flooding along the 200 block of River Road. While minor pooling used to happen only during rare autumn storms, moderate rainfall now regularly submerges both bicycle lanes and backs water onto adjacent sidewalks and basement stairwells.\n\nBetween April and October of this year, neighbors documented six separate flooding incidents through the city\'s 311 portal (most recently Reference #311-88241 on October 14). Each time, crews cleared surface leaves promptly, yet water returned during the very next rain, strongly suggesting a collapsed or undersized subsurface culvert between Elm and Grant Streets. Beyond property damage to older ground-floor apartments, standing water forces bus commuters and wheelchair users directly into active traffic lanes.\n\nRather than continuing repeated emergency cleanouts, I respectfully urge your office to coordinate with Water Resources and Transportation to: (1) schedule a full camera inspection of the subsurface drain line before winter freeze-thaw cycles worsen the collapse, and (2) evaluate installing permeable curb inlets during the repaving already slated for River Road next spring. Pairing drainage repair with planned paving would spare taxpayers the cost of digging up new asphalt twice.\n\nOur neighborhood association would welcome the chance to walk the block with a member of your staff constructively. Please share any update on next steps at your convenience.\n\nSincerely,\nDevon Park\n214 River Road, Apt. 2A, ZIP 55414',
        craftNote: 'Combines 311 documentation, physical root-cause analysis, and fiscal common sense ("sparing taxpayers digging up new asphalt twice").',
      },
    ],
  },

  'c12-020': {
    id: 'c12-020',
    intro: 'A considerate meeting request respects the other person\'s calendar from the very first sentence. State why you want to meet, how long it will take, and two or three concrete time options (with time zone) so they can reply in ten seconds.',
    jaIntro: '面談やアポイント依頼メールで最も大切なのは、相手のスケジュールへの配慮です。1文目で目的を明示し、所要時間と2〜3つの具体的な候補日時（必要ならタイムゾーンも）を添えることで、相手がすぐ返信できる文面になります。',
    styles: ['Practical', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Opening With Clear Purpose & Duration',
          jaTheme: '目的と所要時間を最初に伝える',
          items: [
            {
              term: 'brief meeting',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A focused, time-bounded conversation (often 15-30 minutes) that respects busy calendars.',
              example: 'Would you have time for a brief 20-minute meeting next week to review our summer timeline?',
            },
            {
              term: 'touch base',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Check in briefly to align on progress, questions, or next steps.',
              example: 'I would love to touch base for fifteen minutes before Friday\'s client presentation.',
            },
            {
              term: 'walk through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Go over a document, plan, or decision step by step together.',
              example: 'I hoped we could meet briefly so I can walk through two draft layout options with you.',
            },
            {
              term: 'agenda',
              pos: 'noun',
              depth: 'core',
              meaning: 'A short list of the exact topics to cover so a meeting stays crisp.',
              example: 'I kept our agenda to two focused items so we can finish right on time.',
            },
          ],
        },
        {
          theme: 'Proposing Times & Flexibility',
          jaTheme: '候補日時と柔軟な調整を示す',
          items: [
            {
              term: 'time slot',
              pos: 'noun',
              depth: 'core',
              meaning: 'A specific open window offered on a calendar.',
              example: 'Do any of the following 30-minute time slots work on your end?',
            },
            {
              term: 'work around your schedule',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Adjust your own availability to suit a busier guest, advisor, or client.',
              example: 'If none of those windows fit, I am happy to work around your schedule the following week.',
            },
            {
              term: 'by video or in person',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Clarifies meeting format upfront so there is no confusion.',
              example: 'We can meet by video or in person at your office, whichever is easiest for you.',
            },
            {
              term: 'confirm',
              pos: 'verb',
              depth: 'core',
              meaning: 'Lock in a mutually agreed date, time, and calendar invite.',
              example: 'Once you pick a window, I will send over a calendar invite to confirm.',
            },
          ],
        },
        {
          theme: 'Low-Friction Etiquette & Sign-Off',
          jaTheme: '負担をかけない礼儀と結び',
          items: [
            {
              term: 'no rush at all',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Signals warmth and patience when the conversation is not an emergency.',
              example: 'There is no rush at all on this; even late next week would work nicely.',
            },
            {
              term: 'send ahead',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Share brief notes or slides beforehand so the meeting stays productive.',
              example: 'I will send ahead a one-page summary the day before so you do not need any prep.',
            },
            {
              term: 'mindful of your time',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Consciously protecting a busy recipient\'s calendar and keeping talk focused.',
              example: 'I am very mindful of your time and promise to keep our chat to twenty minutes.',
            },
            {
              term: 'convene',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Bring several stakeholders together formally for a coordinated discussion.',
              example: 'I would like to convene our three project leads next Thursday to finalize launch roles.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Would you have [15 / 30] minutes next week to discuss [exact topic]?',
          note: 'Replaces vague "Are you free sometime?" messages with instant clarity.',
        },
        {
          frame: 'Here are three windows that work on my end (all [Time Zone]): [Option 1], [Option 2], or [Option 3].',
          note: 'Prevents tedious four-email scheduling ping-pong.',
        },
        {
          frame: 'If none of those fit, please feel free to suggest a time that works better for you.',
          note: 'Offers easy flexibility while keeping scheduling momentum.',
        },
      ],
      distinctions: [
        {
          pair: 'organized vs. pushy',
          difference: 'Organized proposes 2-3 clear options while inviting alternatives; pushy sends an unannounced calendar invite without asking first.',
        },
        {
          pair: 'informational chat vs. sales pitch',
          difference: 'An informational chat asks sincerely for brief perspective with zero hidden agenda; disguising a pitch as a "quick coffee" breaks trust fast.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Practical)',
      jaArchetype: '実用文の組み立て（目的と礼儀）',
      steps: [
        {
          id: 'w1',
          label: 'Who & exact purpose',
          prompt: 'Who are you requesting time from (a professor, colleague, potential mentor, clinic, or client), and what is the 1-sentence reason for meeting?',
        },
        {
          id: 'w2',
          label: 'Duration & format',
          prompt: 'How long do you genuinely need (15, 20, 30 minutes), and will it be in person, by phone, or via video call?',
        },
        {
          id: 'w3',
          label: '2 to 3 concrete time options',
          prompt: 'Write 2 or 3 specific days and time windows (including time zone if remote) plus a graceful fallback option.',
        },
        {
          id: 'w4',
          label: 'Prep or easy exit',
          prompt: 'Note briefly whether any prep is needed (or reassure them "no prep needed") and state who will send the calendar invite.',
        },
      ],
    },
    correspondenceGuide: {
      toneTarget: 'Considerate, concise, and easy to say yes to: give purpose, duration, format, and concrete time slots inside 100-170 words.',
      moves: [
        '1. Crisp subject line: Include the topic and "Meeting Request" or "Quick Chat" so it stands out cleanly.',
        '2. Purpose + duration upfront: Explain why you want to meet and exactly how many minutes you are asking for in the first two lines.',
        '3. Concrete scheduling options: Offer 2-3 specific time slots (with day of week and time zone) and clarify format (in person/video/phone).',
        '4. Graceful flexibility & next step: Invite alternative times if busy, and offer to send the calendar invite once confirmed.',
      ],
      reusableFrames: [
        'Subject: Meeting Request - [Specific Topic] (20 mins)',
        'Dear [Dr. Lin / Ms. Brooks], / Hi [First Name],',
        'Would you have [20/30] minutes next week to discuss [specific topic or decision]?',
        'If helpful, we can meet [by video / at your office]. Here are a few windows that work on my end ([Time Zone]):',
        '- Tuesday, [Date], between [Time] and [Time]',
        'If none of these fit, I am happy to work around your schedule. Once confirmed, I will send a calendar invite. Best regards, [Full Name]',
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Direct & Polite',
        title: 'Requesting Office Hours With an Academic Advisor',
        text: 'Subject: Advising Appointment Request - Spring Course Plan\n\nDear Dr. Sato,\n\nI hope your week is going well. I am a sophomore biology major in your advising group, and I would love to schedule a brief 20-minute appointment next week to review my spring course plan and ask one question about summer lab credits.\n\nI can meet either in person at your office or by video call, whichever you prefer. Here are three time slots that work with my class schedule:\n- Tuesday, November 12, between 1:30 p.m. and 3:30 p.m.\n- Wednesday, November 13, between 10:00 a.m. and 11:30 a.m.\n- Thursday, November 14, after 2:00 p.m.\n\nIf none of those fit, I am happy to work around your schedule. I will bring a draft list of my courses so we can keep our meeting quick. Thank you for your time.\n\nBest regards,\nSam Rivera\nStudent ID #44182',
        craftNote: 'States major, purpose, duration, format, and three clear time windows while promising to arrive prepared.',
      },
      {
        depth: 'Developing',
        angle: 'Warm & Collegial',
        title: 'Asking an Industry Peer for an Informational Coffee Chat',
        text: 'Subject: Quick 20-Minute Chat? - Fellow Northwood Alum\n\nHi Tessa,\n\nI hope your fall has been treating you well. We met briefly at the Northwood alumni mixer in September, and I really enjoyed hearing your perspective on transitioning from classroom teaching into instructional design.\n\nI am exploring a similar move over the next year and would be grateful for 20 minutes of your time - either over coffee near downtown or on a quick video call - to ask two or three focused questions about how you built your first portfolio. I am very mindful of your time, so there is no prep needed on your end and zero rush at all.\n\nIf your calendar allows sometime in the next two weeks, I am generally open:\n- Tuesday or Thursday mornings before 10:00 a.m. PT\n- Friday afternoons between 1:00 p.m. and 4:00 p.m. PT\n\nOf course, if work is swamped right now, I completely understand. Thanks so much either way, and I hope to stay in touch.\n\nWarmly,\nKenji',
        craftNote: 'Models gold-standard networking etiquette: brief shared link, 20-minute cap, concrete slots, and a zero-guilt opt-out.',
      },
      {
        depth: 'Advanced',
        angle: 'Formal & Structured',
        title: 'Coordinating a Cross-Team Kickoff Alignment Call',
        text: 'Subject: Meeting Request - Q1 Packaging Rollout Alignment (30 mins)\n\nHello Diane and Marcus,\n\nAhead of our vendor deadline next Friday, I would like to convene a focused 30-minute alignment call early next week so operations, design, and supplier purchasing are working from the same launch dates.\n\nTo keep our conversation tight, I have narrowed the agenda to three items:\n1. Finalizing carton dimensions for the two updated gift sets.\n2. Confirming print proof sign-off dates with Harbor Press.\n3. Identifying any storage bottlenecks before the January 10 shipment.\n\nI will send ahead a one-page timeline draft twenty-four hours beforehand so we can spend the full half hour making decisions rather than reading slides. Looking across calendars, three windows appear open (all Eastern Time):\n- Monday, November 18, 10:30 a.m. - 11:00 a.m. ET\n- Monday, November 18, 2:00 p.m. - 2:30 p.m. ET\n- Tuesday, November 19, 9:30 a.m. - 10:00 a.m. ET\n\nPlease reply with your top preference by Thursday afternoon, and I will send the calendar invite and video link immediately.\n\nBest regards,\nHannah Brooks\nOperations Coordinator',
        craftNote: 'Demonstrates high-trust workplace clarity: explicit 3-item agenda, pre-read promise, exact ET time slots, and clear ownership of the invite.',
      },
    ],
  },

  'c12-021': {
    id: 'c12-021',
    intro: 'Cancellation messages fail most often when writers hedge ("I was thinking I might pause soon..."). Be polite, brief, and unmistakable: give your account details, state the exact cancellation request and effective date, and ask for written confirmation that recurring billing has stopped.',
    jaIntro: '解約依頼のメールで最も多い失敗は、「そろそろやめようかと思っていて…」と曖昧にぼかしてしまうことです。礼儀正しく簡潔に、会員番号・解約希望日・今後の請求停止を書面（メール）で確認してほしい旨を明確に伝えましょう。',
    styles: ['Practical', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Clear Account & Cancellation Language',
          jaTheme: '契約情報と解約意思を明確に伝える',
          items: [
            {
              term: 'cancel my subscription',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Explicitly end an ongoing paid membership, magazine, or software plan.',
              example: 'I am writing to cancel my monthly subscription to Summit Fitness, effective immediately.',
            },
            {
              term: 'effective date',
              pos: 'noun',
              depth: 'core',
              meaning: 'The exact date on which a cancellation or policy change takes effect.',
              example: 'Please process this cancellation with an effective date of November 30.',
            },
            {
              term: 'billing cycle',
              pos: 'noun',
              depth: 'core',
              meaning: 'The recurring monthly or annual period covered by each payment.',
              example: 'I would like the plan to end at the close of my current billing cycle on December 14.',
            },
            {
              term: 'auto-renewal',
              pos: 'noun',
              depth: 'core',
              meaning: 'Automatic charging of a saved card unless the subscriber opts out.',
              example: 'Please disable auto-renewal immediately so no additional annual charges occur.',
            },
          ],
        },
        {
          theme: 'Preventing Accidental Future Charges',
          jaTheme: '誤請求を防ぐための確認表現',
          items: [
            {
              term: 'written confirmation',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An official email reply verifying cancellation date and zero upcoming charges.',
              example: 'Please send written confirmation once the cancellation has been processed.',
            },
            {
              term: 'further charges',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Any additional recurring fees billed after your cancellation notice.',
              example: 'Please confirm that no further charges will be billed to my card on file.',
            },
            {
              term: 'advance notice',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Cancellation submitted ahead of the cutoff window specified in membership terms.',
              example: 'I am sending this more than thirty days ahead to meet your advance notice requirement.',
            },
            {
              term: 'pro-rated refund',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A partial refund covering only the unused portion of a prepaid period.',
              example: 'If your policy includes a pro-rated refund for unused months, please let me know.',
            },
          ],
        },
        {
          theme: 'Courteous, Unmistakable Closure',
          jaTheme: '丁寧かつ迷いのない結び',
          items: [
            {
              term: 'no longer need',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A polite, sufficient reason for canceling without over-explaining personal finances.',
              example: 'While I enjoyed your reporting this year, I no longer need a print subscription.',
            },
            {
              term: 'relocating',
              pos: 'verb',
              depth: 'core',
              meaning: 'Moving to a new city or area outside a local business\'s service area.',
              example: 'I am relocating out of state next month and will need to end my studio membership.',
            },
            {
              term: 'promptly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Quickly and cleanly before the next payment date arrives.',
              example: 'Thank you for processing this request promptly.',
            },
            {
              term: 'retaining my data',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Asking clearly about account export or deletion after software cancellation.',
              example: 'Could you also let me know how long I can export my saved files before account closure?',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I am writing to request the cancellation of my [Plan/Membership] (Account #[Number]), effective [date].',
          note: 'Leaves zero ambiguity for billing staff or automated ticketing systems.',
        },
        {
          frame: 'Please ensure auto-renewal is turned off and that no further charges are billed after [date].',
          note: 'Protects your card cleanly in plain, courteous language.',
        },
        {
          frame: 'Please reply with written confirmation of my cancellation and final access date.',
          note: 'Gives you a dated receipt in case a billing error happens later.',
        },
      ],
      distinctions: [
        {
          pair: 'cancel vs. pause',
          difference: 'Cancel permanently ends recurring billing until you deliberately rejoin; pause freezes billing temporarily and resumes charging automatically later.',
        },
        {
          pair: 'direct vs. rude',
          difference: 'Direct states your decision plainly without hedging or inviting retention sales calls; rude attacks the service when a simple neutral line suffices.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Practical)',
      jaArchetype: '実用文の組み立て（目的と礼儀）',
      steps: [
        {
          id: 'w1',
          label: 'Account identifiers',
          prompt: 'List the exact company/service, your full name on the account, account/member ID, and the email address linked to billing.',
        },
        {
          id: 'w2',
          label: 'Explicit request & effective date',
          prompt: 'State clearly that you are canceling (not pausing) and name the exact effective date or end of the current billing cycle.',
        },
        {
          id: 'w3',
          label: 'Optional 1-sentence reason (or none)',
          prompt: 'Decide if a brief neutral note helps ("relocating", "trimming expenses", "no longer using regularly") without inviting pushy retention debates.',
        },
        {
          id: 'w4',
          label: 'Written confirmation & data/equipment check',
          prompt: 'Ask for email confirmation that auto-renewal is off and no further charges will post (plus any return or export steps if relevant).',
        },
      ],
    },
    correspondenceGuide: {
      toneTarget: 'Direct, polite, and unmistakable: never hedge a cancellation request, and always request written confirmation of your final billing date.',
      moves: [
        '1. Unmistakable subject line: Put "Cancellation Request" plus account/membership number right in the subject.',
        '2. Clear directive & identifiers: State your full name, account number, billing email, exact plan, and desired effective date in paragraph one.',
        '3. Billing & logistics line: Confirm auto-renewal is disabled with no further charges (and ask about equipment return or data export if needed).',
        '4. Written receipt ask: Request an email confirmation with a cancellation reference number and close courteously.',
      ],
      reusableFrames: [
        'Subject: Subscription Cancellation Request - Account #[Number]',
        'Dear [Company] Billing Support, / Hello Membership Team,',
        'Please cancel my [Plan Name] subscription under [Full Name] (Account #[Number], billing email: [email]), effective [date / end of current billing cycle].',
        'Please disable auto-renewal so no further charges are billed after [date].',
        'Could you please send written confirmation once the cancellation is complete, including a confirmation number?',
        'Thank you for your assistance. Sincerely, [Full Name]',
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Direct & Polite',
        title: 'Canceling a Monthly Digital Magazine Subscription',
        text: 'Subject: Subscription Cancellation Request - Account #902418\n\nDear Customer Support Team,\n\nI am writing to cancel my monthly digital subscription to Pacific Reader under the name Luis Romero (Account #902418, billing email: luis.romero@example.com). Please end my subscription at the close of my current billing cycle on November 30.\n\nI have enjoyed your essays over the past year, though I am currently cutting back on recurring subscriptions. Please make sure auto-renewal is turned off so that no further charges are billed to my card after November 30.\n\nPlease reply with written confirmation once my cancellation has been processed. Thank you for your help.\n\nSincerely,\nLuis Romero',
        craftNote: 'Completely unambiguous, includes account ID and billing email, and stays warm without leaving room for confusion.',
      },
      {
        depth: 'Developing',
        angle: 'Warm & Organized',
        title: 'Ending a Local Gym Membership With 30-Day Notice',
        text: 'Subject: Membership Cancellation Notice - Member #44810 (Effective Dec. 31)\n\nHello Cedar Creek Fitness Team,\n\nI am relocating out of town at the end of December, so I am writing to provide the required 30-day advance notice to cancel my All-Access Monthly Membership (Member #44810, under Maya Patel). Please set December 31 as my final day of membership and ensure that my December 1 payment is the last charge billed to my account.\n\nI truly appreciate how welcoming the instructors and front-desk staff have been over the past two years. Before my final date, could you let me know whether I need to return my plastic key fob at the front desk or sign any final form in person?\n\nPlease send written confirmation of my cancellation and final billing date for my records. Thanks so much for your help.\n\nBest regards,\nMaya Patel\n(555) 390-2214',
        craftNote: 'Anticipates real-world gym rules (30-day advance notice, final billing cycle, key fob return) while keeping a friendly local tone.',
      },
      {
        depth: 'Advanced',
        angle: 'Formal & Thorough',
        title: 'Canceling an Annual Software Plan Ahead of Auto-Renewal',
        text: 'Subject: Notice of Non-Renewal and Subscription Cancellation - Workspace ID #CT-7719\n\nDear CloudTask Billing Support,\n\nPlease process the cancellation of our annual CloudTask Pro subscription for Harbor Design Studio (Workspace ID #CT-7719, account owner: Claire Brooks, billing email: billing@harbordesign.example). Our current annual term concludes on January 15, and we do not wish to renew for the upcoming year.\n\nTo avoid any billing overlap, please disable auto-renewal immediately and confirm that no further charges will be posted to the corporate card on file on or after January 15. Before our workspace closes, could you also confirm two quick logistics:\n1. Will our team retain read-only access through January 15 so we can finish exporting archived project files?\n2. Once exported, how do we request permanent removal of our stored billing card and workspace data?\n\nThank you for your team\'s support over the past two years. Please reply with written confirmation of cancellation along with a reference number by Friday, December 20.\n\nSincerely,\nClaire Brooks\nOperations Manager, Harbor Design Studio',
        craftNote: 'Handles B2B annual software cancellation cleanly, addressing auto-renewal timing, data export window, and billing-record deletion.',
      },
    ],
  },

  'x11-002': {
    id: 'x11-002',
    intro: 'Saying no cleanly is a social skill almost everyone has to practice. Over-apologizing or inventing shaky excuses actually creates more awkwardness; brief warmth, a clear decline, and genuine goodwill preserve both your energy and the relationship.',
    jaIntro: '角を立てずにきちんと断ることは、誰もが練習して身につける大切なコミュニケーション技術です。言い訳を重ねたり必要以上に謝ったりするよりも、感謝を添えて簡潔に断り、相手への敬意を残すほうが結果的に信頼を守れます。',
    styles: ['Practical', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Warm, Clear Boundary Language',
          jaTheme: '温かさと明確さを両立する断り方',
          items: [
            {
              term: 'at capacity',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Completely full in terms of time, energy, or workload right now.',
              example: 'I am genuinely at capacity this month and cannot take on another project responsibly.',
            },
            {
              term: 'pass on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Decline an invitation or opportunity politely without drama.',
              example: 'Thank you for thinking of me, though I will have to pass on joining the committee this fall.',
            },
            {
              term: 'stretched thin',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Spread across too many obligations to give each one proper care.',
              example: 'With two deadlines overlapping, I am stretched thin and would not be able to give this my best.',
            },
            {
              term: 'do it justice',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Give a task or role the real attention and quality it deserves.',
              example: 'I love what you are building, yet I do not have the bandwidth to do the role justice right now.',
            },
          ],
        },
        {
          theme: 'Preserving Warmth Without Over-Explaining',
          jaTheme: '言い訳しすぎず敬意を守る',
          items: [
            {
              term: 'appreciate you thinking of me',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Acknowledge the warmth or honor of an invitation before declining.',
              example: 'I really appreciate you thinking of me for Saturday\'s dinner.',
            },
            {
              term: 'sit this one out',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Skip a particular outing or event casually without weakening the friendship.',
              example: 'I am running low on energy after a long week, so I am going to sit this one out.',
            },
            {
              term: 'protect my bandwidth',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Guard mental focus and schedule space intentionally to avoid burnout.',
              example: 'I am working hard to protect my bandwidth this quarter so I can finish my core deliverables well.',
            },
            {
              term: 'transparent',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Honest and upfront early rather than saying yes reluctantly and canceling later.',
              example: 'I wanted to be transparent upfront so you have plenty of time to ask someone else.',
            },
          ],
        },
        {
          theme: 'Offering Goodwill or Modest Alternatives',
          jaTheme: '代案や応援の気持ちを添える',
          items: [
            {
              term: 'rain check',
              pos: 'noun',
              depth: 'core',
              meaning: 'A warm promise to reconnect at a later, less crowded time (only if genuine).',
              example: 'Can I take a rain check and buy you coffee next Thursday instead?',
            },
            {
              term: 'point you toward',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Helpfully suggest another capable contact or resource when you must say no.',
              example: 'While I cannot edit the handbook myself, I would be happy to point you toward two great freelancers.',
            },
            {
              term: 'wish you a wonderful',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Close warmly with genuine enthusiasm for the other person\'s event or project.',
              example: 'I wish you a wonderful celebration and cannot wait to hear how it goes.',
            },
            {
              term: 'gracefully',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'With calm dignity, warmth, and zero defensiveness.',
              example: 'Declining early and gracefully respects everyone\'s calendar far more than stalling.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Thank you so much for [inviting me / thinking of me for ___]. Unfortunately, I am at capacity right now and will have to pass.',
          note: 'The classic two-part warm-yet-clear decline: gratitude first, unambiguous no second.',
        },
        {
          frame: 'I wanted to let you know right away rather than overpromising and letting you down later.',
          note: 'Frames a boundary as an act of reliability and respect.',
        },
        {
          frame: 'While I cannot take on [full request], I would be glad to [small realistic alternative, if you truly want to].',
          note: 'Optional bridge when you want to help modestly without breaking your boundary.',
        },
      ],
      distinctions: [
        {
          pair: 'clear boundary vs. cold rejection',
          difference: 'A clear boundary declines a specific commitment while expressing warm respect for the person; cold rejection leaves the other person wondering if you are angry.',
        },
        {
          pair: 'honest decline vs. shaky excuse',
          difference: 'An honest decline ("I do not have the capacity this month") cannot be argued with; a shaky excuse ("I might have errands Tuesday") invites people to keep pushing alternative days.',
        },
      ],
    },
    worksheet: {
      archetype: 'Epistolary Framing (Practical)',
      jaArchetype: '実用文の組み立て（目的と礼儀）',
      steps: [
        {
          id: 'w1',
          label: 'Who asked & what you are declining',
          prompt: 'Identify the situation (a friend\'s weekend trip, an unpaid extra work committee, or a personal favor) and your genuine feeling toward the person.',
        },
        {
          id: 'w2',
          label: 'The clear, unmistakable "no"',
          prompt: 'Draft one polite sentence that says no unambiguously without hiding behind "maybe later" if you truly cannot do it.',
        },
        {
          id: 'w3',
          label: 'Skip the over-explaining trap',
          prompt: 'Keep your reason to one honest phrase ("at capacity this quarter", "need a quiet weekend") instead of listing five defensive excuses.',
        },
        {
          id: 'w4',
          label: 'Warmth, goodwill, or real alternative',
          prompt: 'Close with sincere enthusiasm for their event/project - or offer one small alternative ONLY if you genuinely have space for it.',
        },
      ],
    },
    correspondenceGuide: {
      toneTarget: 'Warm, unambiguous, and guilt-free: express genuine appreciation, state the no plainly without over-explaining, and end with authentic goodwill.',
      moves: [
        '1. Genuine appreciation first: Thank the person warmly for the invitation, trust, or thought.',
        '2. Unmistakable decline (early, not buried): State plainly that you cannot attend, join, or help this time, keeping the reason brief and steady.',
        '3. Optional helpful bridge (only if sincere): Offer a smaller alternative, a referral, or a later coffee - never promise a vague "next time" you do not mean.',
        '4. Warm close: Wish them well on the project or gathering so the relationship stays relaxed and intact.',
      ],
      reusableFrames: [
        'Thank you so much for thinking of me for [event/project] - I really appreciate the invitation.',
        'I am at capacity right now and need to sit this one out / pass on taking this on so I do not overcommit.',
        'I wanted to let you know right away so you have plenty of time to plan.',
        'While I cannot [full favor], I would be happy to [small concrete alternative / introduce you to someone who might fit].',
        'I hope [the event / project] goes wonderfully, and let us catch up properly soon.',
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Warm & Direct',
        title: 'Declining a Friend\'s Weekend Group Trip',
        text: 'Hey Sofia,\n\nThank you so much for thinking of me and organizing the cabin trip for next month! It sounds like such a fun weekend, and I love that everyone is getting together.\n\nI checked my calendar and my energy levels, and I am going to have to sit this one out. Work has been unusually intense this month, and I really need a quiet weekend at home to catch up on rest and budget carefully right now. I wanted to tell you upfront before you book the larger house so you have an accurate headcount.\n\nI hope you all have a wonderful time by the lake, and please send photos! Could I take a rain check and treat you to coffee once you are back so I can hear all about it?\n\nWarmly,\nMei',
        craftNote: 'Declines promptly before money is spent, states an honest need for rest without inventing fake illness, and preserves full warmth.',
      },
      {
        depth: 'Developing',
        angle: 'Diplomatic & Professional',
        title: 'Turning Down an Extra Workplace Committee',
        text: 'Subject: Re: Volunteer Opportunity - Fall Wellness Committee\n\nHi Marcus,\n\nThank you for thinking of me for the Fall Wellness Committee. I really value what the group put together last year, especially the lunchtime walking challenge, and I appreciate you reaching out.\n\nAfter looking closely at my Q3 workload, I will have to pass on joining this term. Between leading the database migration and onboarding two new analysts in October, I am stretched thin and would not have the bandwidth to do the committee justice. I would rather be transparent now than sign up and miss planning meetings later.\n\nIf you are still looking for another representative from our floor, Devon Park mentioned recently that he was hoping to get more involved in cross-team events and might be a terrific fit. Wishing you and the committee a great kickoff next month.\n\nBest,\nHannah',
        craftNote: 'Protects focus around core deliverables without sounding uncooperative, and helpfully suggests a willing colleague.',
      },
      {
        depth: 'Advanced',
        angle: 'Candid & Gracious',
        title: 'Setting a Clear Boundary on Unpaid Consulting Work',
        text: 'Subject: Re: Quick Favor on Your Website Redesign\n\nDear Owen,\n\nIt was great hearing from you, and congratulations on launching your consulting practice this spring - you have talked about building this for years, and I am genuinely excited to see it taking shape.\n\nI am flattered that you thought of me to review your site copy and rebuild your landing page layout. However, I am completely at capacity with paid client commitments and family responsibilities this quarter, so I am not able to take on extra design or editing work on the side right now.\n\nWhile I cannot jump into the redesign myself, I would be happy to point you toward two thoughtful freelancers in my network whose rates are reasonable for early-stage businesses, or share a short checklist of the three page elements I always tell new founders to prioritize first. Just let me know if either would be useful.\n\nWishing you a smooth, strong launch month ahead, and let us grab lunch purely as friends once the dust settles.\n\nWarm regards,\nPriya',
        craftNote: 'Declines a delicate friend-favor boundary with total grace: celebrates Owen\'s launch, states the no without apologizing for valuing her time, and separates friendship cleanly from unpaid labor.',
      },
    ],
  },
};
