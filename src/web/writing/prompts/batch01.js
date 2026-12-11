// Batch 1 prompt study guides for Artico Writing Lab.
// Covers Category t01 (Identity, Personality & Self-Knowledge, 16 prompts)
// and Category t06 (Emotions, Inner Life & Well-Being, 18 prompts).

export const BATCH_01_PROMPTS = {
  // =========================================================================
  // t01-a: Self-Portrait & Personality (6 prompts)
  // =========================================================================

  'c01-001': {
    id: 'c01-001',
    intro: 'A memorable introduction rarely sounds like a resume. Think about the small habits, curiosities, or ways of spending a Sunday afternoon that give a new acquaintance a real feel for who you are.',
    jaIntro: '心に残る自己紹介は履歴書の暗唱とは違います。休日の過ごし方やふとした関心事など、相手があなたの人柄を自然に感じ取れる輪郭を選んでみましょう。',
    styles: ['Personal', 'Conversational', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'First Impressions & Social Warmth',
          jaTheme: '第一印象と人との距離感',
          items: [
            {
              term: 'warm up to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually become more relaxed and friendly with someone new.',
              example: 'I am quiet in big groups at first, though I warm up quickly in one-on-one conversations.',
            },
            {
              term: 'easygoing',
              pos: 'adj',
              depth: 'core',
              meaning: 'Relaxed, calm, and not easily stressed by minor changes.',
              example: 'Friends usually describe me as easygoing until someone tries to skip lunch on a road trip.',
            },
            {
              term: 'break the ice',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Say or do something light that eases awkwardness when meeting someone new.',
              example: 'Asking about a person\'s favorite neighborhood spot is my easiest way to break the ice.',
            },
            {
              term: 'quietly observant',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Noticing small details in people or rooms without calling attention to yourself.',
              example: 'Most people realize after a week that I am quietly observant rather than shy.',
            },
            {
              term: 'put people at ease',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Make others feel comfortable and welcome around you.',
              example: 'I like to think my dry humor helps put people at ease during stiff office introductions.',
            },
          ],
        },
        {
          theme: 'Everyday Interests & Personal Texture',
          jaTheme: '日々の関心と暮らしの手触り',
          items: [
            {
              term: 'gravitate toward',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Naturally feel drawn to a particular kind of place, activity, or conversation.',
              example: 'Whenever I visit a new city, I gravitate toward old hardware stores and corner bakeries.',
            },
            {
              term: 'creature of habit',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Someone who likes familiar routines and tends to do things the same way.',
              example: 'I am a creature of habit on weekdays, ordering the exact same oat latte every morning.',
            },
            {
              term: 'curiosity',
              pos: 'noun',
              depth: 'core',
              meaning: 'An active desire to learn how things work or hear unfamiliar stories.',
              example: 'More than any job title, curiosity explains how I ended up taking night classes in woodworking.',
            },
            {
              term: 'lose track of time',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Become so absorbed in an activity that hours pass without notice.',
              example: 'Give me a stack of city maps or a slow Sunday recipe, and I will lose track of time completely.',
            },
            {
              term: 'at heart',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'In your truest, most consistent nature underneath outward roles.',
              example: 'I work in finance, but at heart I am still the kid who collected odd postcards.',
            },
          ],
        },
        {
          theme: 'Background, Roots & Current Chapter',
          jaTheme: 'これまでの歩みと今の自分',
          items: [
            {
              term: 'wear a few hats',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Handle several different roles or responsibilities in work or daily life.',
              example: 'At my small design studio, I wear a few hats, from sketching layouts to answering client calls.',
            },
            {
              term: 'settle into',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Begin to feel comfortable and established in a new place or stage of life.',
              example: 'After moving across the country last fall, I am finally starting to settle into this neighborhood.',
            },
            {
              term: 'grounded',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Practical, steady, and sensible in how you approach daily life.',
              example: 'Growing up in a noisy, practical household kept me fairly grounded.',
            },
            {
              term: 'fairly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Moderately or reasonably, useful for avoiding exaggerated self-descriptions.',
              example: 'I am fairly organized at work, even if my kitchen counter tells another story.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On paper, I am [job or basic fact], though you would learn more about me by seeing [specific habit].',
          note: 'Moves smoothly past dry resume facts into lived personality.',
        },
        {
          frame: 'At first I can seem [initial impression], but once [situation], I usually [real trait].',
          note: 'Offers honest contrast that helps a new acquaintance read you accurately.',
        },
        {
          frame: 'If you want to start an easy conversation with me, just mention [topic or interest].',
          note: 'Gives the reader a warm, conversational bridge into connecting with you.',
        },
      ],
      distinctions: [
        {
          pair: 'reserved vs. standoffish',
          difference: 'Reserved describes someone who is naturally quiet and takes time to open up; standoffish implies deliberate coldness or a wish to keep others away.',
        },
        {
          pair: 'acquaintance vs. friend',
          difference: 'An acquaintance is someone you recognize and chat with casually (a neighbor, a coworker from another floor); a friend shares deeper trust and chosen time.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Beyond the Resume Line',
          prompt: 'If you could not mention your job title, school, or age in the first sentence, what everyday detail would introduce you best?',
        },
        {
          id: 'w2',
          label: 'First Impression vs. Reality',
          prompt: 'What do new acquaintances often assume about you in the first ten minutes, and what becomes clearer after a few conversations?',
        },
        {
          id: 'w3',
          label: 'Two Anchors of Your Week',
          prompt: 'Name one routine that keeps you steady and one curiosity or pastime that reliably lights you up.',
        },
        {
          id: 'w4',
          label: 'An Easy Doorway In',
          prompt: 'What topic, food, place, or question instantly makes you glad someone brought it up?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'A Quick Hello Over Coffee',
        text: 'Hi, I am Kenji. I grew up near the coast, and even though I have lived in a busy inland city for five years, I still feel calmer whenever I am near water. During the week, I work as a software tester, which suits me because I like spotting small problems before they grow into big ones.\n\nOutside of work, I am a bit of a creature of habit. I walk to the same neighborhood bakery on Saturday mornings, bring a paperback book, and take my time over coffee. I am fairly quiet when I first meet people, especially in loud rooms, so I warm up faster over a simple meal or a walk. If you ever want to break the ice with me, ask about good local noodles or what I am reading this month.',
        craftNote: 'Uses clear, natural everyday language while skipping a stiff list of facts. Anchors personality in specific Saturday habits and gives the listener an inviting conversation starter.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'What My Backpack Gives Away',
        text: 'If you met me for the first time at a community workshop, the quickest way to understand me would probably be to look at my backpack. Inside, there is always a slightly bent sketchbook, a thermos of green tea, and an extra phone charger I carry mostly for other people. On paper, I am an elementary school librarian, which makes people imagine someone hushed and orderly. I do love quiet rooms, yet I also spend half my weekends at loud neighborhood soccer games cheering for my nephew.\n\nI tend to be quietly observant at first, listening more than I talk until I get a sense of the room. Once I settle into a conversation, though, I will happily lose track of time swapping stories about strange old buildings, favorite train routes, or recipes that went slightly wrong. I am not great at polished small talk, but I remember what people tell me, and I will almost certainly ask how your week actually went the next time we cross paths.',
        craftNote: 'Uses a concrete physical detail (the contents of a backpack) to reveal kindness and curiosity without boasting, and contrasts an outward stereotype with lived habits.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Honest Version, Without the Pitch',
        text: 'Introductions are odd little performances. Most of us hand over a tidy summary of our job, our city, and two respectable hobbies, then hope the other person fills in the rest generously. Put more honestly, I live happily between order and curiosity. By trade, I manage logistics for a small bookstore warehouse, a job that rewards neat spreadsheets and calm nerves when a shipment goes missing. At heart, though, I gravitate toward detours: the unmarked trail, the faded restaurant with four tables, the friend-of-a-friend whose career makes no logical sense.\n\nAt first meeting, I can come across as reserved, mostly because I prefer listening long enough to ask a real question rather than filling silence for its own sake. What I appreciate most in new connections is the moment the polite script drops away and both people admit what they are actually thinking about lately. Give me ten minutes of unhurried conversation, ideally somewhere with decent coffee and a window seat, and I am usually glad we met.',
        craftNote: 'Opens with a sharp observation about the ritual of introductions itself, then builds a nuanced portrait around a believable human tension (order versus detours) using clean, unpretentious diction.',
      },
    ],
  },

  'c01-002': {
    id: 'c01-002',
    intro: 'Real self-description looks at both sides of a trait: the very quality that helps you shine at work or with friends often casts a shadow when pushed too far. What are your steadier strengths, and where do your sharp edges still show?',
    jaIntro: '性格の強みと弱みは、実は同じ性質の裏表であることも少なくありません。自分の支えになっている長所と、いま向き合っている癖の両方を率直に見つめてみましょう。',
    styles: ['Personal', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Dependable Strengths & Temperament',
          jaTheme: '持ち味と信頼される気質',
          items: [
            {
              term: 'levelheaded',
              pos: 'adj',
              depth: 'core',
              meaning: 'Calm and sensible when making decisions under pressure.',
              example: 'Coworkers come to me during deadlines because I tend to stay levelheaded when plans fall apart.',
            },
            {
              term: 'follow through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Finish what you promised or started, even after the initial excitement fades.',
              example: 'I may not be the loudest person in a meeting, but I reliably follow through on every commitment.',
            },
            {
              term: 'steady presence',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A calm, reliable person who helps stabilize a stressed group.',
              example: 'My sister tells me I bring a steady presence whenever our family plans get chaotic.',
            },
            {
              term: 'pick up on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Notice subtle moods, clues, or unspoken shifts quickly.',
              example: 'I usually pick up on a friend\'s hesitation before they even admit something is bothering them.',
            },
            {
              term: 'resourceful',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Good at finding practical solutions with whatever time or tools are available.',
              example: 'Years of living on a tight budget made me surprisingly resourceful when unexpected repairs pop up.',
            },
          ],
        },
        {
          theme: 'Rough Edges & Blind Spots',
          jaTheme: 'つまずきやすい癖と弱点',
          items: [
            {
              term: 'overthink',
              pos: 'verb',
              depth: 'core',
              meaning: 'Analyze a choice or remark so heavily that you create unnecessary doubt.',
              example: 'I can overthink a two-sentence email for twenty minutes if I am afraid of sounding abrupt.',
            },
            {
              term: 'bottleneck',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A point where progress slows down because too much passes through one place.',
              example: 'My reluctance to delegate turns me into the bottleneck on group projects.',
            },
            {
              term: 'spread myself too thin',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Take on too many commitments at once, leaving less energy for each one.',
              example: 'Because I hate saying no, I regularly spread myself too thin by mid-October.',
            },
            {
              term: 'defensive',
              pos: 'adj',
              depth: 'core',
              meaning: 'Quick to protect yourself or make excuses when someone points out a flaw.',
              example: 'Even when feedback is fair, my first instinct is to get slightly defensive before I really listen.',
            },
            {
              term: 'impatiently',
              pos: 'adv',
              depth: 'core',
              meaning: 'With restless frustration when something moves slowly.',
              example: 'When I already see a solution, I sometimes jump in impatiently instead of letting others finish.',
            },
          ],
        },
        {
          theme: 'Working on Growth Without Self-Punishment',
          jaTheme: '無理なく整えていく工夫',
          items: [
            {
              term: 'work in progress',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Something or someone still actively developing rather than finished.',
              example: 'Setting clear boundaries is still a work in progress, though I am better at it than I was at twenty-five.',
            },
            {
              term: 'catch myself',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Notice an automatic habit in the middle of doing it so you can pause.',
              example: 'Now I usually catch myself halfway through rehearsing an argument that has not even happened.',
            },
            {
              term: 'course-correct',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Make a small practical adjustment once you realize you have drifted off track.',
              example: 'A weekly check-in with a blunt friend helps me course-correct before burnout sets in.',
            },
            {
              term: 'give myself room to',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Allow yourself space or permission to behave in a healthier, less rigid way.',
              example: 'Leaving one evening unscheduled each week gives me room to recharge without guilt.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'My biggest strength is probably [trait], though the flip side of that is [weakness].',
          note: 'Connects strength and weakness honestly instead of treating them like unrelated bullet points.',
        },
        {
          frame: 'What actually helps me improve is not telling myself to [vague goal], but [concrete habit].',
          note: 'Shifts from abstract resolutions to practical, believable self-knowledge.',
        },
        {
          frame: 'When I am at my best, I [behavior]; when I am tired or rushed, I slip into [habit].',
          note: 'Shows mature awareness of how context shapes personality.',
        },
      ],
      distinctions: [
        {
          pair: 'stubborn vs. determined',
          difference: 'Determined describes staying committed to a worthwhile goal despite obstacles; stubborn implies clinging to a position even when new evidence suggests you should adjust.',
        },
        {
          pair: 'assertive vs. pushy',
          difference: 'Assertive means stating your needs or boundaries clearly and respectfully; pushy means pressuring others while ignoring their comfort or limits.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Your Most Reliable Strength',
          prompt: 'Think of a recent week when someone counted on you. Which specific quality of yours made that moment go better?',
        },
        {
          id: 'w2',
          label: 'The Shadow Side',
          prompt: 'When that same strength goes into overdrive, or when you are tired, what frustrating habit shows up?',
        },
        {
          id: 'w3',
          label: 'A Real-Life Example of the Edge',
          prompt: 'Recall one ordinary situation (a conversation, a deadline, a favor) where your weakness recently tripped you up.',
        },
        {
          id: 'w4',
          label: 'One Small Practical Lever',
          prompt: 'Skip grand self-improvement slogans. What single small rule, pause, or outside reminder genuinely helps you handle this weakness better?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Steady Hands, Busy Mind',
        text: 'If I had to sum up my personality, I would say I am patient, dependable, and much more organized on the outside than I feel on the inside. Friends often tell me I am levelheaded during stressful moments. When a travel plan gets canceled or a project runs late, I rarely panic; I just look for the next practical step and follow through.\n\nMy main weakness is that I overthink small social moments. After a casual dinner, I sometimes replay a harmless joke I made and worry it sounded rude. That habit wastes a lot of quiet energy. What helps me most is setting a simple rule: if something still bothers me the next morning, I will address it directly; if not, I let it go. It is still a work in progress, yet that pause saves me hours of pointless worry.',
        craftNote: 'Balances a clear self-assessment with one vivid everyday habit (replaying a dinner joke) and a realistic personal rule rather than a generic resolution.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'The Flip Side of Being Helpful',
        text: 'People who work with me usually notice two things first: I pick up on details quickly, and I almost always say yes when someone needs a hand. Being resourceful and attentive has opened good doors for me. It means I catch mistakes early, remember colleagues\' busy weeks, and bring a steady presence when a team feels rattled.\n\nThe flip side, though, is that I spread myself too thin and then grow quietly resentful. Last spring, I agreed to organize a charity book sale, cover two extra shifts, and help my cousin move apartments all in the same month. Nobody forced me; I simply hated the discomfort of declining. By the third week, I was snapping impatiently at people I genuinely care about. Lately, I have been practicing a tiny buffer: whenever someone asks for a favor, I say I need to check my calendar first. Even a twenty-minute delay lets me answer from reality instead of reflex.',
        craftNote: 'Ties strength and weakness to the same root impulse, supports the claim with a concrete spring episode, and closes with a crisp, believable behavioral adjustment.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Learning to Leave a Rough Edge Unfinished',
        text: 'For years, I treated personality traits like furniture you could rearrange if you simply read enough advice. I am proud of my endurance: give me a tangled problem, a stubborn repair, or a long stretch of dull preparation, and I will stay with it long after novelty wears off. That persistence has carried me through career shifts and difficult family seasons without losing my footing.\n\nYet the same quality that makes me dependable also makes me slow to ask for help. Somewhere along the way, I confused self-reliance with never inconveniencing anyone. In group work, I quietly absorb loose ends until I become my own bottleneck; in friendships, I listen closely to everyone else\'s worries while offering only edited headlines about my own. When someone points this out, I still feel a brief flash of defensiveness before recognizing they are right.\n\nWhat helps me course-correct is less about willpower and more about small experiments in trust: delegating a task before I am exhausted, or answering "How are you?" with one honest sentence instead of an automatic "Great." Growth, I am learning, is rarely about erasing a trait. It is about giving myself room to use it with a lighter grip.',
        craftNote: 'Reframes a classic personality question through an insight about self-reliance becoming isolation, closing on an exact metaphor ("a lighter grip") without inflated language.',
      },
    ],
  },

  'c01-003': {
    id: 'c01-003',
    intro: 'Compressing a whole human life into a single word is delightfully impossible, which is what makes the choice revealing. Pick a word that actually fits your contradictions, not just the neatest compliment on a trophy.',
    jaIntro: 'ひとりの人間をたった一語に収めるのは不可能だからこそ、選んだ言葉にその人の見方が表れます。綺麗な褒め言葉だけでなく、自分の癖や矛盾まで映す一語を探してみましょう。',
    styles: ['Personal', 'Reflective', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'Choosing & Testing a Label',
          jaTheme: '言葉を選び、当てはめてみる',
          items: [
            {
              term: 'fit the bill',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Match a need or description accurately.',
              example: 'Flashy words like "fearless" never fit the bill for me, so I usually land on "curious."',
            },
            {
              term: 'shorthand',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A brief word or symbol used to summarize something much more complex.',
              example: 'Calling myself "restless" is useful shorthand for both my best travels and my worst focus.',
            },
            {
              term: 'tell the whole story',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Capture every important side of a situation or person.',
              example: 'No single adjective can tell the whole story, yet "persistent" comes close.',
            },
            {
              term: 'lean toward',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Tend to favor or choose one option over others.',
              example: 'Whenever people ask this question, I lean toward an ordinary word rather than a grand one.',
            },
          ],
        },
        {
          theme: 'Nuanced Self-Descriptors',
          jaTheme: '人柄を言い表す微妙な語感',
          items: [
            {
              term: 'inquisitive',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Eager to ask questions, inspect details, and understand how things work.',
              example: 'Being inquisitive made me a joyful reader and an occasionally exhausting movie companion.',
            },
            {
              term: 'adaptable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Able to adjust comfortably when circumstances or plans shift.',
              example: 'Moving three times before college taught me to be adaptable without losing my center.',
            },
            {
              term: 'tenacious',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Holding firmly to an aim and refusing to quit lightly.',
              example: 'I prefer "tenacious" to "ambitious" because I care more about finishing well than winning fast.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Moving with calm patience rather than frantic rush.',
              example: 'My friends joke that "unhurried" is just a polite way of saying I take forty minutes to eat breakfast.',
            },
            {
              term: 'contradiction',
              pos: 'noun',
              depth: 'core',
              meaning: 'Two traits or facts that seem opposite yet exist side by side.',
              example: 'The word "anchored" captures my love of home, even with the contradiction of my wanderlust.',
            },
          ],
        },
        {
          theme: 'Playful Understatement & Voice',
          jaTheme: '控えめなユーモアと率直な語り口',
          items: [
            {
              term: 'in a good way',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Used playfully to show an unusual or slightly blunt word is meant positively.',
              example: 'I would pick "stubborn," mostly in a good way, like a houseplant that survives neglect.',
            },
            {
              term: 'own up to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Admit honestly to a quirk, habit, or flaw.',
              example: 'If I am being honest, I should own up to "nosy" before I dress it up as "observant."',
            },
            {
              term: 'unflattering',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Showing flaws plainly rather than making someone look idealized.',
              example: 'A slightly unflattering word often rings truer than a shiny interview adjective.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'In an understated way without drama or loud announcement.',
              example: 'The word "loyal" fits me best because I tend to show care quietly over years.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'If I had to pick just one word, I would skip [expected word] and choose [chosen word].',
          note: 'Creates immediate intrigue by pushing past a predictable first answer.',
        },
        {
          frame: '[Chosen word] sounds [first impression], yet in my daily life it looks like [concrete example].',
          note: 'Grounds an abstract adjective in real behavior right away.',
        },
        {
          frame: 'Of course, that same word also explains why I [humorous or honest drawback].',
          note: 'Adds self-awareness and warmth by showing the word\'s comic or messy edge.',
        },
      ],
      distinctions: [
        {
          pair: 'curious vs. nosy',
          difference: 'Curious suggests genuine interest in ideas, places, or stories; nosy implies poking into private business that does not concern you.',
        },
        {
          pair: 'thorough vs. fussy',
          difference: 'Thorough praises careful, complete attention to meaningful details; fussy suggests getting tangled up in minor details that rarely matter.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Reject the First Cliché',
          prompt: 'Which safe, polite word ("kind," "hardworking," "friendly") comes to mind first, and why does it feel too broad?',
        },
        {
          id: 'w2',
          label: 'Your Sharper Word',
          prompt: 'Choose one specific word (an adjective, noun, or even a verb) that captures your temperament more accurately.',
        },
        {
          id: 'w3',
          label: 'Two Scenes That Prove It',
          prompt: 'Jot down two ordinary moments from your life where someone watching you would immediately think of that word.',
        },
        {
          id: 'w4',
          label: 'Where the Word Gets You in Trouble',
          prompt: 'How does this exact quality occasionally slow you down, amuse your friends, or create a small complication?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Steady',
        text: 'If I had to choose one word to describe myself, I would pick "steady." It is not a glamorous word, and nobody prints it on an inspiring poster, yet it fits the way I actually move through life. I am rarely the fastest learner in a room, and I do not chase sudden bursts of motivation. Instead, I show up every day and keep going.\n\nWhen I decided to learn acoustic guitar two years ago, I sounded terrible for months. Still, I practiced for fifteen minutes after dinner almost every night until my fingers stopped hurting and real songs began to appear. My friends also seem to lean on that steadiness when life gets loud. I may not always know the smartest thing to say, but I stay in the room and listen.',
        craftNote: 'Elevates an understated everyday word ("steady") by contrasting it with louder ideals and proving it with one specific fifteen-minute habit.',
      },
      {
        depth: 'Developing',
        angle: 'Humorous',
        title: 'Prepared (Perhaps Slightly Too Much)',
        text: 'If I am going to own up to one honest word, it has to be "prepared." My friends have less generous synonyms for it, usually involving the phrase "human hardware store," because I am the person who brings blister bandages, a tiny sewing kit, and two backup pens to a two-hour picnic in the park.\n\nAt work, this trait makes me look remarkably competent. When a projector cable dies five minutes before a meeting, I calmly pull an adapter out of my tote bag like a minor magician. Away from work, though, being prepared occasionally steals the fun out of a surprise. Last summer I researched a beach town so thoroughly that I already knew which ice cream shop closed at eight before we even unpacked the car. Still, I have made peace with my word. Life throws enough genuine surprises our way; having an extra umbrella in the trunk just lets me enjoy the rain without shivering.',
        craftNote: 'Turns a mild personal quirk into a lively portrait with crisp comic timing ("human hardware store," "minor magician") while ending on genuine warmth.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Porous',
        text: 'Most one-word self-portraits aim for solid architecture: resilient, focused, dependable. If I look more closely at how I actually move through a day, the truer word is "porous." I take things in easily. A stranger\'s sharp sigh on the commuter train can linger in my shoulders for an hour; a single paragraph from a novel read before breakfast can color the way I notice light on brick walls until evening.\n\nFor a long time, I treated that openness as an unflattering flaw, a sign that my skin was simply too thin for adult life. I envied people who seemed sealed off from the mood of a room, gliding through chaotic weeks untouched. Only recently have I noticed what porousness gives back. It is the exact reason I remember the small stories people trust me with, why travel alters me even on brief weekend trips, and why ordinary afternoons rarely feel flat.\n\nBeing porous does require maintenance. Like clay left out in heavy rain, I need quiet stretches to dry out and remember which feelings are mine and which I merely picked up along the way. Still, I would not trade it for armor.',
        craftNote: 'Selects an unexpected, physically resonant adjective ("porous") and develops both its vulnerability and its quiet gift, closing with an earned concrete simile.',
      },
    ],
  },

  'c01-004': {
    id: 'c01-004',
    intro: 'Almost everyone lives in the slight gap between the person they hope to project and the rougher, more complicated person they meet in private. Where do those two portraits line up, and where do they quietly drift apart?',
    jaIntro: '周囲からこう見られたいという理想と、自分自身が内側で感じている等身大の姿とのあいだには、誰にでも少しの隔たりがあります。重なる部分とズレている部分を丁寧に見比べてみましょう。',
    styles: ['Reflective', 'Personal', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Outward Image & Reputation',
          jaTheme: '外からの見え方と印象',
          items: [
            {
              term: 'come across as',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Give other people a particular impression through your tone or behavior.',
              example: 'I want to come across as calm and generous, even on weeks when I feel frayed.',
            },
            {
              term: 'put-together',
              pos: 'adj',
              depth: 'core',
              meaning: 'Appearing organized, capable, and in control of your life.',
              example: 'Colleagues assume I am endlessly put-together because my desk stays neat.',
            },
            {
              term: 'approachable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Friendly and easy to talk to without feeling intimidated.',
              example: 'More than looking impressive, I want to seem approachable to newer team members.',
            },
            {
              term: 'polish',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Smooth, practiced poise that can sometimes hide real effort or uncertainty.',
              example: 'Too much polish can make people admire you from a distance without really knowing you.',
            },
          ],
        },
        {
          theme: 'The Gap Between Seen & Felt',
          jaTheme: '理想像と実感のあいだのズレ',
          items: [
            {
              term: 'measure up to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Be as good as a standard or expectation.',
              example: 'In private, I often wonder whether I measure up to the kindness people assume I have.',
            },
            {
              term: 'under the surface',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Hidden beneath a calm or simple outward appearance.',
              example: 'Under the surface, my confident tone is often backed by three pages of nervous notes.',
            },
            {
              term: 'impostor feeling',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The private doubt that others overestimate your competence or character.',
              example: 'Compliments can trigger an odd impostor feeling when you know how much you hesitated.',
            },
            {
              term: 'unfiltered',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Honest and unedited, without trying to manage how it looks.',
              example: 'Only my brother sees the unfiltered version of me when a plan falls apart.',
            },
            {
              term: 'discrepancy',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A noticeable mismatch between two versions or accounts of something.',
              example: 'I used to worry about the discrepancy between my calm emails and my racing thoughts.',
            },
          ],
        },
        {
          theme: 'Closing the Distance Honestly',
          jaTheme: '肩の力を抜いて一致させていく',
          items: [
            {
              term: 'let my guard down',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Stop protecting your image and allow yourself to be candid with others.',
              example: 'Friendships deepen the day you finally let your guard down and admit you are unsure.',
            },
            {
              term: 'live into',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Gradually grow to match an ideal through repeated small actions.',
              example: 'Maybe the image we hope for is not fake; sometimes it is a shape we are trying to live into.',
            },
            {
              term: 'keep up appearances',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Work hard to look fine or successful even when things are difficult.',
              example: 'Trying to keep up appearances around close friends only made me feel lonelier.',
            },
            {
              term: 'genuinely',
              pos: 'adv',
              depth: 'core',
              meaning: 'Truly and sincerely, without pretense.',
              example: 'When I drop the effort to look impressive, I actually listen much more genuinely.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I hope people see me as [desired trait], partly because [why it matters to you].',
          note: 'Explores the value behind the image rather than treating image as mere vanity.',
        },
        {
          frame: 'What others rarely see is how often I [private reality].',
          note: 'Creates a crisp, candid pivot from external perception to inner truth.',
        },
        {
          frame: 'Over time, I have stopped seeing that gap as hypocrisy and started seeing it as [reframe].',
          note: 'Helps conclude with mature perspective rather than harsh self-criticism.',
        },
      ],
      distinctions: [
        {
          pair: 'confident vs. composed',
          difference: 'Confident means inwardly sure of your judgment or ability; composed means staying calm and steady on the outside even while you still feel nervous inside.',
        },
        {
          pair: 'humble vs. self-deprecating',
          difference: 'Humble means holding a realistic, grounded view of your strengths without bragging; self-deprecating means actively downplaying or joking about your flaws.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'The Portrait You Hope For',
          prompt: 'When someone mentions your name after you leave a room, what two qualities do you genuinely hope they associate with you?',
        },
        {
          id: 'w2',
          label: 'The Private Counter-Evidence',
          prompt: 'In your own eyes, what everyday doubts, moods, or messy habits seem to contradict that outward portrait?',
        },
        {
          id: 'w3',
          label: 'Where Both Versions Match',
          prompt: 'In what quiet moments do you notice that your private self actually lives up to the person you want to be?',
        },
        {
          id: 'w4',
          label: 'The Cost of Polishing',
          prompt: 'Where could you stop trying to look put-together and let people meet the slightly more human version of you?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Calmer on the Outside',
        text: 'I want people to see me as warm, trustworthy, and approachable. More than looking smart or successful, I hope friends feel they can tell me the truth without being judged. At work, I also like to come across as organized and calm so nobody has to worry about my part of a project.\n\nWhen I look at myself honestly, though, I feel much messier than that picture. Inside, I worry a lot about small mistakes, and I am not always as patient as I appear. Sometimes I smile politely even when I am exhausted and simply want to go home. Still, I do not think my outward side is fake. I genuinely care about people, and acting calm often helps me become a little calmer for real.',
        craftNote: 'Expresses a subtle psychological truth (calm outward behavior can actually steady inner feeling) in clean, unforced prose.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'Two Versions of the Same Tuesday',
        text: 'Last month, a new coworker told me she admired how put-together I seemed during a chaotic product launch. I thanked her politely, then walked back to my desk laughing quietly at the gap between us. What she saw was a neatly color-coded checklist and an unhurried tone on video calls. What I knew was that I had spent twenty minutes that morning staring at my closet wondering if I was completely out of my depth.\n\nI want others to see someone fair, capable, and generous with her time. In private, I am much quicker to notice my shortcuts, my occasional envy, and the evenings when I ignore messages simply because my social battery is flat. For a long time, that discrepancy made me feel like a mild fraud. Lately, I have started letting my guard down a little sooner, admitting when a task intimidates me. Strangely, people seem to trust me more when they see the effort under the surface.',
        craftNote: 'Anchors the abstract theme in a specific workplace compliment and contrasts visible composure with private hesitation.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'An Ideal Worth Living Into',
        text: 'There is a quiet version of me I hope travels ahead of my name: someone attentive, unhurried, and fair even when a conversation turns tense. If a friend leaves dinner feeling genuinely heard, or a student feels respected rather than rushed, I feel close to that hope. The irony is that the person I know from the inside often feels far less graceful. Inside my own head, I catch flashes of pettiness, sudden impatience in grocery lines, and a stubborn desire to win small arguments that do not matter.\n\nIn my twenties, I assumed any distance between how others saw me and how I saw myself meant I was merely keeping up appearances. Now I read the gap more gently. Other people judge us mostly by what crosses the boundary into action: the tone we choose after taking a breath, the apology we actually send, the impulse we decide not to obey. We judge ourselves by every unfiltered draft that passes through our minds.\n\nSeen that way, the gentler portrait others hold of me is not a disguise to protect; it is an invitation to live into. I do not need to hide the rough drafts, only keep editing toward the person I hope they already recognize.',
        craftNote: 'Draws an original distinction between action (what others witness) and unfiltered thought (what we witness), turning a familiar prompt into a sharp personal insight.',
      },
    ],
  },

  'c01-005': {
    id: 'c01-005',
    intro: 'Most mornings we glance at a mirror only to fix our hair or check for toothpaste, rarely looking as closely as a portrait painter would. Pause long enough to study the light, the small lines, and the unspoken mood resting in your face today.',
    jaIntro: 'ふだん鏡を見るときは身だしなみを整えるだけで、肖像画家のようにじっくり顔を観察することは少ないものです。光や小さな線、今の表情に滲んでいる気分を静かに見つめてみましょう。',
    styles: ['Descriptive', 'Personal', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Facial Details & Traces of Time',
          jaTheme: '顔の細部と時間の痕跡',
          items: [
            {
              term: 'creases',
              pos: 'noun',
              depth: 'core',
              meaning: 'Small, fine lines in the skin, especially around the eyes or forehead.',
              example: 'The faint creases beside my eyes look deeper after a week of squinting at bright snow.',
            },
            {
              term: 'tousled',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Slightly messy and rumpled, especially hair after sleep or wind.',
              example: 'One side of my hair stayed stubbornly tousled no matter how much water I smoothed over it.',
            },
            {
              term: 'weather-worn',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Showing gentle marks of sun, wind, or years spent outdoors.',
              example: 'My cheeks look slightly weather-worn from walking to the train all winter.',
            },
            {
              term: 'set of the jaw',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The tight or relaxed position in which someone holds their lower face.',
              example: 'I did not realize I was bracing for Monday until I noticed the tight set of my jaw.',
            },
            {
              term: 'resting expression',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The natural look on your face when you are not trying to smile or react.',
              example: 'My resting expression looks more serious than I actually feel.',
            },
          ],
        },
        {
          theme: 'Reading Subtle Mood in the Eyes',
          jaTheme: '目元や表情から読み取る気分',
          items: [
            {
              term: 'guarded',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Cautious and slightly held back, not revealing emotion freely.',
              example: 'At first glance, the eyes looking back seemed guarded, almost waiting to be judged.',
            },
            {
              term: 'soften',
              pos: 'verb',
              depth: 'core',
              meaning: 'Relax from tension into a gentler, warmer look.',
              example: 'The moment I stopped frowning at my reflection, the corners of my mouth began to soften.',
            },
            {
              term: 'give away',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Reveal a hidden feeling or condition without meaning to.',
              example: 'Dark shadows under my eyes always give away a late night faster than my voice does.',
            },
            {
              term: 'hint of',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A very small, faint trace of an emotion or quality.',
              example: 'Even under the tiredness, there is a quiet hint of relief in my face today.',
            },
            {
              term: 'unmistakably',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Clearly and without any doubt.',
              example: 'When I tilt my chin slightly, I see my grandmother\'s eyebrows unmistakably.',
            },
          ],
        },
        {
          theme: 'Mirror Light & Self-Recognition',
          jaTheme: '鏡の中の光と自分へのまなざし',
          items: [
            {
              term: 'harsh lighting',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Bright overhead light that exaggerates shadows and small flaws.',
              example: 'Bathroom mirrors have a talent for harsh lighting that turns a normal morning into an audit.',
            },
            {
              term: 'take stock of',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Pause to inspect and assess how things really stand.',
              example: 'Looking closely for a full minute felt less like vanity and more like taking stock of my week.',
            },
            {
              term: 'catch sight of',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Notice someone or something suddenly for a brief moment.',
              example: 'Whenever I catch sight of myself in a shop window, I am surprised by how quickly I walk.',
            },
            {
              term: 'resemblance',
              pos: 'noun',
              depth: 'core',
              meaning: 'A visible likeness between two people, often across generations.',
              example: 'Every year, the resemblance to my father\'s calm expression grows a little stronger.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'At first glance, I only notice [surface detail], yet looking a few seconds longer reveals [deeper emotion].',
          note: 'Models the slow visual shift from quick grooming check to honest observation.',
        },
        {
          frame: 'Around my [feature: eyes, mouth, forehead], I can see the traces of [recent week or life habit].',
          note: 'Connects physical details cleanly to lived experience.',
        },
        {
          frame: 'When I drop the automatic mirror smile, the face looking back seems [adjective].',
          note: 'Invites genuine candor instead of a posed reflection.',
        },
      ],
      distinctions: [
        {
          pair: 'glance vs. gaze',
          difference: 'A glance is a quick, passing look (checking your collar); a gaze is steady, lingering attention that notices quiet detail.',
        },
        {
          pair: 'tired vs. worn-out',
          difference: 'Tired describes ordinary low energy after a long day; worn-out suggests deeper physical or emotional depletion built up over weeks.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'The Light and the Room',
          prompt: 'Where is the mirror you are imagining, and what kind of light (morning window, bright bathroom bulb, dim hallway) falls on your face?',
        },
        {
          id: 'w2',
          label: 'Three Concrete Physical Details',
          prompt: 'Skip overall judgments like "good" or "bad." Name three specific visual details (eyes, eyebrows, hair, jaw, skin, posture) you notice right now.',
        },
        {
          id: 'w3',
          label: 'The Emotion Sitting Underneath',
          prompt: 'When you relax your face completely, what mood shows up in your eyes or mouth (quiet curiosity, fatigue, relief, focus, restlessness)?',
        },
        {
          id: 'w4',
          label: 'Who Else Appears There',
          prompt: 'Do you see a trace of your younger self, a parent, or the season of life you are currently living through?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'An Unhurried Look Before Dinner',
        text: 'When I look in the bathroom mirror tonight, the first thing I notice is how tired my eyes look. I spent most of the day staring at a laptop screen, and faint gray shadows under my lower lids always give away a long week. My hair is slightly messy near my ears, and one collar of my gray sweater is folded under.\n\nIf I stay for another ten seconds, though, my face looks softer than I expected. My resting expression is usually serious, yet tonight there is a hint of relief around my mouth because the hardest task of my week is finally finished. I also notice small smile creases near the corners of my eyes that were not there five years ago. I do not mind them at all. They look like proof that I have been laughing with people I love.',
        craftNote: 'Moves gently from surface fatigue to quiet self-acceptance using concrete visual anchors (folded collar, gray shadows, smile creases).',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Harsh Bulb, Honest Face',
        text: 'The mirror above my kitchen sink sits under an unforgiving white bulb, the kind of harsh lighting that usually makes me glance away in two seconds. Tonight I forced myself to stay still and actually look. My forehead carries two shallow horizontal lines whenever I concentrate, and they were still sitting there even though I was doing nothing at all. My cheeks looked slightly flushed from walking home against an October wind, and my eyebrows were pulled just a fraction closer together than necessary.\n\nSeeing that tight set of the jaw surprised me. I thought I had left work stress on the subway, yet my face was still quietly bracing for the next email. When I let my shoulders drop and exhaled slowly, the reflection shifted right away. The guarded sharpness around my eyes began to soften into simple curiosity. It was a strange little check-in: sometimes your own expression tells you how your day really felt before your mind catches up.',
        craftNote: 'Uses strong observational details (shallow horizontal lines, flushed cheeks, tight jaw) and captures a physical transformation inside the scene itself.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Meeting a Familiar Stranger',
        text: 'Most mornings I treat the mirror like a quick inspection station: comb the stubborn cowlick, check for a stray button, move on. Looking for a full minute in late afternoon window light is another matter entirely. Without the habit of putting on a polite smile for myself, the face looking back belongs to someone older and steadier than the voice inside my head still assumes I am. There is a faint silver thread near my left temple, a familiar unevenness in how one eyebrow lifts higher than the other, and unmistakably my mother\'s shape around the cheekbones.\n\nWhat catches me most is the mixed emotion sitting in the eyes. There is ordinary fatigue from an unfinished month, yes, yet underneath it rests a quiet, durable patience that was absent ten years ago. At twenty-two, my reflection always seemed to be asking whether I was doing enough, leaning forward into some invisible test. Today the gaze feels less hurried, almost conversational, as if taking stock of an old friend after a long train ride. I step back from the glass feeling unexpectedly less critical, reminded that a face is not an audition; it is simply a record of having lived.',
        craftNote: 'Weaves family resemblance, aging, and emotional history into a single unhurried mirror scene, ending on a spare, resonant line.',
      },
    ],
  },

  'c01-006': {
    id: 'c01-006',
    intro: 'Talking about what you value in yourself can feel awkward if you confuse quiet appreciation with bragging. Think of one grounded habit, steadiness, or hard-won action you genuinely respect in yourself.',
    jaIntro: '自分の長所を語ることは、自慢と混同すると気恥ずかしくなりがちです。大げさな成功談ではなく、自分でも密かに信頼している習慣や誠実な行動をひとつ選んで言葉にしてみましょう。',
    styles: ['Personal', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Quiet Pride & Self-Respect',
          jaTheme: '静かな誇りと自己肯定',
          items: [
            {
              term: 'take quiet pride in',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Feel deep, understated satisfaction in a quality or effort without boasting.',
              example: 'I take quiet pride in keeping my promises, especially the small ones nobody writes down.',
            },
            {
              term: 'hold my own',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Perform well and stay capable even in a challenging situation.',
              example: 'Looking back, I appreciate how I held my own during my first year living abroad.',
            },
            {
              term: 'integrity',
              pos: 'noun',
              depth: 'core',
              meaning: 'Honesty and consistent moral standards, especially when nobody is watching.',
              example: 'What I respect most in myself is the integrity to admit an error before someone else finds it.',
            },
            {
              term: 'hard-won',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Earned slowly through patience, mistakes, and steady effort.',
              example: 'My calm temper is not natural; it is a hard-won habit built over ten years.',
            },
          ],
        },
        {
          theme: 'Qualities Others Notice & Trust',
          jaTheme: '周囲から信頼される資質',
          items: [
            {
              term: 'follow through on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Carry out a plan or promise all the way to completion.',
              example: 'People know they can relax once I take a task, because I follow through on the details.',
            },
            {
              term: 'give someone the floor',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Step back attentively so another person has space to speak.',
              example: 'In meetings, I try to notice who got interrupted and quietly give them the floor again.',
            },
            {
              term: 'dependable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Consistently trustworthy and able to be counted on.',
              example: 'Being dependable may sound ordinary, yet it is the backbone of every friendship I treasure.',
            },
            {
              term: 'show grace under pressure',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Remain polite, fair, and composed when a situation becomes tense.',
              example: 'When a client lost his temper over a shipping delay, I managed to show grace under pressure.',
            },
            {
              term: 'attentively',
              pos: 'adv',
              depth: 'core',
              meaning: 'With focused care and genuine interest.',
              example: 'One quality I value in myself is listening attentively without waiting for my turn to talk.',
            },
          ],
        },
        {
          theme: 'Owning Strengths Without Boasting',
          jaTheme: '誇張せずに長所を認める言い回し',
          items: [
            {
              term: 'give myself credit for',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Acknowledge your own genuine effort or progress fairly.',
              example: 'It took me years to give myself credit for rebuilding my career from scratch.',
            },
            {
              term: 'stand by',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Remain loyal and supportive to someone during trouble.',
              example: 'I appreciate that I stand by friends when their lives get messy, not only when things are fun.',
            },
            {
              term: 'earnest',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Sincere, serious, and wholehearted rather than cynical.',
              example: 'Even when sarcasm is fashionable, I like staying earnest about the work I care about.',
            },
            {
              term: 'consistency',
              pos: 'noun',
              depth: 'core',
              meaning: 'Steady, reliable behavior over a long stretch of time.',
              example: 'Talent fades fast without consistency, and consistency is one area where I show up.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I am not always comfortable praising myself, yet one thing I genuinely appreciate is [quality or habit].',
          note: 'Acknowledges natural modesty cleanly before naming a real strength.',
        },
        {
          frame: 'It did not come effortlessly; I learned it when [brief backstory].',
          note: 'Turns self-appreciation into an authentic story of growth rather than bragging.',
        },
        {
          frame: 'If others respect one thing about how I move through the world, I hope it is [specific behavior].',
          note: 'Connects inner self-respect to visible conduct toward others.',
        },
      ],
      distinctions: [
        {
          pair: 'proud vs. arrogant',
          difference: 'Proud (in a healthy sense) reflects earned satisfaction in honest work or character; arrogant implies looking down on others or exaggerating your importance.',
        },
        {
          pair: 'modest vs. insecure',
          difference: 'Modest means not showing off while still knowing your worth; insecure means genuinely doubting whether you have value at all.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'One Underrated Quality',
          prompt: 'Pick one trait or habit you appreciate in yourself that does not always win applause (patience, fairness, humor in hard times, loyalty, starting over).',
        },
        {
          id: 'w2',
          label: 'Proof in Action',
          prompt: 'Describe one specific moment when you actually lived out that quality, especially when it would have been easier not to.',
        },
        {
          id: 'w3',
          label: 'How You Earned It',
          prompt: 'Did this quality come naturally from childhood, or is it hard-won through a mistake or difficult season?',
        },
        {
          id: 'w4',
          label: 'Why It Matters to Others',
          prompt: 'How does this quality make a room, a friendship, or a workplace slightly better for the people around you?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Showing Up When It Is Inconvenient',
        text: 'It always feels a little awkward to talk about my own good qualities, yet one thing I genuinely appreciate about myself is that I am dependable. When I tell a friend I will help them pack on a rainy Sunday or pick them up from the airport at midnight, I actually show up, and I try to arrive without complaining.\n\nI learned the value of consistency from my grandfather, who kept a small notebook of every favor he promised a neighbor. Being reliable is not flashy, and nobody gives out medals for arriving on time. Still, I think people respect someone whose word actually means something. In a busy world where plans get canceled by text five minutes before dinner, I take quiet pride in being a person friends can count on.',
        craftNote: 'Models grounded modesty in accessible language, pairing an ordinary everyday virtue with a warm family origin.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'The Willingness to Be a Beginner Again',
        text: 'If I give myself credit for one thing as an adult, it is my willingness to look clumsy while learning something new. At thirty-one, after seven years in administrative work, I enrolled in an evening graphic design program where half the students were ten years younger and twice as fast with the software. For the first two months, my layouts looked stiff and dated, and plenty of evenings I wanted to quietly stop attending.\n\nInstead, I kept asking plain questions in class, took notes on every critique without taking it personally, and practiced on weekends until my eye sharpened. I did not become the top student, yet I held my own and eventually shifted into work I truly enjoy. I think others can respect that kind of persistence. Talent is mostly luck; staying earnest and curious when your ego would rather walk out the door is a choice anyone can admire.',
        craftNote: 'Grounds self-respect in a specific adult turning point and draws a sharp, earned contrast between lucky talent and chosen persistence.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Staying Fair in the Middle of a Disagreement',
        text: 'Many of the qualities I once hoped to admire in myself were dramatic: effortless wit, fearless public speaking, instant clarity under pressure. What I have actually come to value is quieter and much harder-won. I appreciate my ability to stay fair when a disagreement turns heated.\n\nWhen two colleagues are talking past each other, or a family dinner edges toward old grievances, my instinct is no longer to take sides for the thrill of being right. I listen attentively enough to restate the other person\'s concern accurately before offering my own. Last autumn, when a neighborhood committee split bitterly over a parking rule, taking ten minutes to summarize both sides on a whiteboard cooled the whole room enough for a practical compromise to emerge. Nobody remembered who made the cleverest speech; they remembered that nobody got humiliated.\n\nI still lose my patience occasionally, especially when I am hungry or rushed. Yet the habit of protecting another person\'s dignity during conflict is something I genuinely stand by. It leaves very little trace on a resume, but it shapes the climate of every room I inhabit.',
        craftNote: 'Contrasts youthful ideas of impressive traits with mature civic/interpersonal integrity, proving the claim through a crisp community meeting scene.',
      },
    ],
  },

  // =========================================================================
  // t01-b: Inner Honesty, Doubts & Changing Your Mind (5 prompts)
  // =========================================================================

  'c01-007': {
    id: 'c01-007',
    intro: 'Self-knowledge is rarely a finished map; new circumstances uncover traits you never suspected, while other corners stay surprisingly foggy. Notice one recent discovery alongside one honest question mark you are still living with.',
    jaIntro: '自己理解は一度で完成する地図ではなく、環境や経験が変わるたびに意外な一面が見えてきます。最近気づいた自分の姿と、まだ答えが出ていない問いの両方を書き留めてみましょう。',
    styles: ['Reflective', 'Personal', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Sudden & Gradual Self-Discoveries',
          jaTheme: 'ふとした気づきと自己発見',
          items: [
            {
              term: 'dawn on me',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually become clear to you after previously going unnoticed.',
              example: 'It finally dawned on me last winter that I thrive on early mornings, not late-night sprints.',
            },
            {
              term: 'blind spot',
              pos: 'noun',
              depth: 'core',
              meaning: 'An area of your own behavior or thinking that you fail to notice.',
              example: 'Living with a roommate exposed a blind spot: I talk through problems aloud when others need silence.',
            },
            {
              term: 'catch me off guard',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Surprise you because you did not expect it.',
              example: 'How much I enjoyed teaching beginners caught me completely off guard.',
            },
            {
              term: 'quietly reveal',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Show an underlying truth subtly through an ordinary event.',
              example: 'A delayed flight can quietly reveal more about your patience than a year of calm weekdays.',
            },
            {
              term: 'unexpectedly',
              pos: 'adv',
              depth: 'core',
              meaning: 'In a way you did not anticipate.',
              example: 'After months of solo travel, I felt unexpectedly eager to cook a big dinner for friends.',
            },
          ],
        },
        {
          theme: 'Uncharted Corners & Open Questions',
          jaTheme: 'まだ見えていない自分への問い',
          items: [
            {
              term: 'jury is still out',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'No final answer or conclusion has been reached yet.',
              example: 'The jury is still out on whether I truly want to manage a team or remain an independent builder.',
            },
            {
              term: 'untested',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Not yet proven by real experience or pressure.',
              example: 'My courage in a true emergency remains untested, and I honestly hope it stays theoretical.',
            },
            {
              term: 'puzzle over',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Think carefully about something confusing without rushing to an answer.',
              example: 'I still puzzle over why praise from strangers rolls right off me while small critiques linger.',
            },
            {
              term: 'elusive',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Hard to pin down, define clearly, or keep hold of.',
              example: 'What makes a city feel like home to me remains strangely elusive.',
            },
          ],
        },
        {
          theme: 'Patterns, Context & Self-Study',
          jaTheme: '傾向の観察と自己分析',
          items: [
            {
              term: 'track a pattern',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Notice a repeating habit or emotional cycle across separate weeks.',
              example: 'Keeping a brief journal helped me track a pattern between skipped walks and irritable evenings.',
            },
            {
              term: 'outgrow',
              pos: 'verb',
              depth: 'core',
              meaning: 'Move beyond an old preference, habit, or self-image as you mature.',
              example: 'I only realized this year that I had outgrown my old assumption that I hated quiet weekends.',
            },
            {
              term: 'fixed trait',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A quality someone assumes is permanent and unchanging.',
              example: 'What I called a fixed trait of shyness turned out to depend heavily on the kind of room I was in.',
            },
            {
              term: 'curiosity toward oneself',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Observing your own reactions with interest rather than harsh judgment.',
              example: 'Approaching mistakes with curiosity toward oneself makes learning far less defensive.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'For years I assumed I was [old label], until [recent event] showed me [new insight].',
          note: 'Builds a clean before-and-after contrast around a specific lived discovery.',
        },
        {
          frame: 'What I still do not quite know about myself is how I would react if [untested situation].',
          note: 'Opens genuine reflection on an uncharted part of your character.',
        },
        {
          frame: 'Rather than trying to force an answer now, I am paying attention to [small clue or habit].',
          note: 'Frames uncertainty constructively as active observation.',
        },
      ],
      distinctions: [
        {
          pair: 'discover vs. realize',
          difference: 'Discover suggests uncovering a new fact or preference through experience; realize emphasizes suddenly understanding the deeper meaning of something that was already in front of you.',
        },
        {
          pair: 'uncertain vs. confused',
          difference: 'Uncertain is calm and clear-eyed about not having enough evidence yet; confused implies feeling tangled, disoriented, or unable to sort out what is happening.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'The Recent Surprise',
          prompt: 'Think back over the last six to twelve months. What small reaction, preference, or capability surprised you?',
        },
        {
          id: 'w2',
          label: 'The Scene That Exposed It',
          prompt: 'What concrete moment, conversation, or change of routine made that realization impossible to ignore?',
        },
        {
          id: 'w3',
          label: 'The Remaining Question Mark',
          prompt: 'What part of yourself still feels blurry or untested (your threshold for risk, what kind of work fits long-term, how you handle big loss or big success)?',
        },
        {
          id: 'w4',
          label: 'Living With the Unknown',
          prompt: 'Does not knowing that piece yet feel uneasy, exciting, or simply natural at this stage of life?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Quieter Than I Thought',
        text: 'Something I recently discovered about myself is how much I actually enjoy spending a whole Saturday alone. For most of my twenties, I filled every weekend with brunch plans and errands because I assumed being alone meant feeling lonely. Last month, after two friends canceled because of a cold, I stayed home, cooked a pot of curry, and read by the window for three hours. It caught me off guard how peaceful I felt by Sunday night.\n\nWhat I still do not know about myself is whether I want to stay in a large city long-term. I love the museums, bookshops, and late trains, yet every time I visit a small town near the mountains, my shoulders drop an inch. For now, I am okay leaving that question open until my next chapter takes shape.',
        craftNote: 'Uses an ordinary canceled weekend to reveal a concrete preference shift, then pairs it cleanly with an honest, unresolved life question.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Context, Not Just Character',
        text: 'Until this year, I treated my dislike of group meetings as a fixed trait. I assumed I simply lacked the quick verbal confidence to speak up around louder colleagues. Then I joined a small volunteer committee fixing up a neighborhood park, and it slowly dawned on me that I was not shy at all; I just dislike performative talk. When the agenda focused on real tools, budgets, and soil deliveries, I spoke easily and even led two planning sessions without nerves.\n\nTracking that pattern changed how I read myself, yet plenty of blind spots remain. One thing I still puzzle over is my real tolerance for uncertainty. I talk happily about wanting creative independence, and I admire people who quit stable jobs to build something of their own. Still, the jury is still out on whether I truly crave that freedom or only like admiring it from the comfort of a steady paycheck. Only a real choice, not daydreaming, will answer that.',
        craftNote: 'Separates situational behavior from permanent identity and examines an honest self-question with grounded analytical clarity.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Edge of the Map',
        text: 'Last autumn, while helping my mother sort forty years of family paperwork after a move, I discovered an unexpected patience in myself. I had always thought of my temperament as brisk, suited to quick decisions and clean checklists. Yet sitting on a living room rug beside old tax folders, faded train tickets, and a parent who needed to pause and tell the story behind every envelope, I did not feel the usual itch to hurry her along. Something in me simply slowed down to match the room. I had outgrown an older, more impatient version of myself without noticing the exact month it happened.\n\nWhat remains elusive is what I actually want once urgency steps out of the way. For more than a decade, my days have been organized around clear external hurdles: exams, rent, career milestones, proving I could stand on my own feet. Now that life is quieter and steadier, I realize I do not fully know what my unfiltered ambition looks like without pressure pushing from behind. That untested stretch feels slightly disorienting, like walking past the last streetlight onto a dark path, yet I am trying to meet it with curiosity rather than panic. Maybe self-knowledge only arrives a few yards ahead of where you are willing to walk.',
        craftNote: 'Pairs a vivid domestic scene (sorting envelopes with a parent) with a deeper existential reflection on motivation after urgency fades.',
      },
    ],
  },

  'c01-008': {
    id: 'c01-008',
    intro: 'Many thoughtful people carry two completely different rulebooks: generous patience for friends who stumble, and a sharp courtroom cross-examination for themselves. Look closely at how outside judgment and inner criticism play out in your daily life.',
    jaIntro: '友人の失敗には温かく寄り添えるのに、自分の些細なミスだけは厳しく裁いてしまう人は少なくありません。人目への意識や自分への厳しさが、日々の選択や気分にどう影響しているかを見つめてみましょう。',
    styles: ['Personal', 'Reflective', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Feeling Watched & Socially Exposed',
          jaTheme: '人目を気にする感覚',
          items: [
            {
              term: 'self-conscious',
              pos: 'adj',
              depth: 'core',
              meaning: 'Uncomfortably aware of how other people might be watching or judging you.',
              example: 'I still feel slightly self-conscious speaking up in a silent room where everyone turns to look.',
            },
            {
              term: 'under a microscope',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Feeling as though every tiny detail or flaw is being closely inspected.',
              example: 'In my first office job, I walked around feeling like my emails were under a microscope.',
            },
            {
              term: 'second-guess',
              pos: 'verb',
              depth: 'core',
              meaning: 'Doubt a choice you already made and replay whether it was wrong.',
              example: 'Worrying about impressions makes me second-guess harmless comments hours after a party ends.',
            },
            {
              term: 'spotlight effect',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The common habit of overestimating how closely other people notice your mistakes.',
              example: 'Reminding myself of the spotlight effect helps when I trip on the stairs in public.',
            },
          ],
        },
        {
          theme: 'The Double Standard of the Inner Critic',
          jaTheme: '自分だけに厳しい二重基準',
          items: [
            {
              term: 'inner critic',
              pos: 'noun',
              depth: 'core',
              meaning: 'The internal voice that points out flaws and magnifies mistakes.',
              example: 'My inner critic keeps a detailed log of every awkward pause while forgetting entire good days.',
            },
            {
              term: 'hold myself to a harsher standard',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Demand far more perfection from yourself than you ever expect from others.',
              example: 'I forgive a friend\'s late reply instantly, yet I hold myself to a harsher standard over a typo.',
            },
            {
              term: 'beat myself up over',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Blame and criticize yourself harshly long after a minor mistake.',
              example: 'For years, I would beat myself up over forgetting a name at a casual dinner.',
            },
            {
              term: 'disproportionate',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Far larger or harsher than the actual event deserves.',
              example: 'The guilt I felt for declining one weekend invitation was completely disproportionate.',
            },
            {
              term: 'relentlessly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Continually and harshly without giving yourself a break.',
              example: 'Replaying one clumsy sentence relentlessly never makes the next conversation smoother.',
            },
          ],
        },
        {
          theme: 'Real-World Cost & Gentler Perspective',
          jaTheme: 'その影響と視点をゆるめる工夫',
          items: [
            {
              term: 'hold back',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Hesitate to speak, try, or share out of fear of looking foolish.',
              example: 'Self-consciousness used to make me hold back good questions during language classes.',
            },
            {
              term: 'extend the same grace',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Offer yourself the same patience and kindness you freely give others.',
              example: 'I am slowly practicing how to extend the same grace to myself that I offer a tired friend.',
            },
            {
              term: 'shrink my world',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Avoid new places or experiences out of fear of awkwardness, making life narrower.',
              example: 'Caring too much about looking polished can quietly shrink your world.',
            },
            {
              term: 'brush off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Let go of a small embarrassment quickly without letting it ruin your mood.',
              example: 'Watching my mentor brush off a slide error with a quick smile taught me a lot.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'If a friend made the exact same mistake, I would tell them [kind response]; yet to myself, I say [harsh response].',
          note: 'Exposes the inner double standard with crisp, undeniable clarity.',
        },
        {
          frame: 'The real cost of feeling so self-conscious is not the embarrassment itself, but how it makes me [consequence].',
          note: 'Connects inner feeling to concrete daily impact, directly answering the prompt.',
        },
        {
          frame: 'What finally loosens that grip is noticing that most people are far too busy thinking about [reality].',
          note: 'Introduces a grounded perspective shift without sounding dismissive.',
        },
      ],
      distinctions: [
        {
          pair: 'self-conscious vs. self-aware',
          difference: 'Self-conscious means feeling uneasy and overly focused on how others judge you; self-aware means understanding your own habits, triggers, and impact calmly and honestly.',
        },
        {
          pair: 'accountability vs. self-punishment',
          difference: 'Accountability owns a mistake clearly and asks how to repair or learn from it; self-punishment replays shame long after the lesson is done.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Where the Spotlight Turns On',
          prompt: 'In which everyday settings (speaking a second language, entering a café alone, sharing creative work, meetings) does self-consciousness hit you hardest?',
        },
        {
          id: 'w2',
          label: 'The Double Standard Test',
          prompt: 'Think of a small mistake you judged harshly recently. What would you honestly say if your closest friend had done the exact same thing?',
        },
        {
          id: 'w3',
          label: 'The Quiet Cost',
          prompt: 'What have you held back from saying, trying, or enjoying because you were busy managing how you looked?',
        },
        {
          id: 'w4',
          label: 'A Kinder Reality Check',
          prompt: 'What helps you step back from harsh self-judgment and brush off ordinary awkwardness?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Two Different Rulebooks',
        text: 'Yes, I definitely judge myself more harshly than I judge anyone else. If a coworker mispronounces a word during a presentation or forgets a small detail, I barely notice, and I certainly do not think less of them. If I make the exact same mistake, I replay it in my head on the train home and beat myself up over it all evening.\n\nThis habit affects me most by making me hold back. In group discussions or English classes, I sometimes stay quiet even when I have a useful idea, simply because I do not want to sound clumsy. Lately, I have started asking myself one simple question whenever my inner critic gets loud: would I ever speak to a good friend this way? Almost always, the answer is no, and that reminder helps me calm down and try again.',
        craftNote: 'Uses a clear contrast between how we treat coworkers and ourselves, then links harsh self-judgment directly to holding back in conversations.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'The Hidden Price of Watching Myself',
        text: 'Self-consciousness rarely announces itself as dramatic fear; for me, it works like a split screen. Half my attention stays in the conversation, while the other half hovers near the ceiling checking my posture, my wording, and whether my laugh sounded too loud. Living under an invisible microscope is exhausting, and the irony is that it produces the exact awkwardness I am trying to prevent. When I am busy second-guessing my last sentence, I stop truly listening to the person across the table.\n\nI also notice a glaring double standard in how I weigh mistakes. Other people get generous context: maybe they slept poorly, maybe they had a rough morning, maybe someone cut them off on the highway. Myself, I treat every minor slip as permanent proof of carelessness. Understanding the spotlight effect helps. Most strangers are wrapped up in their own grocery lists, sore feet, and unread messages. Remembering that nobody is grading my Tuesday frees up far more warmth and energy for the room I am actually in.',
        craftNote: 'Introduces a sharp, relatable visual metaphor ("split screen") and explains the cause-and-effect loop of how self-monitoring undermines genuine presence.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Mistaking Harshness for Safety',
        text: 'For most of my life, I assumed my harsh inner judge was keeping me sharp. If I criticized my own work, voice, or social missteps first, nobody else could catch me off guard with a sharper verdict. What I did not see was how quietly that defense mechanism shrank my world. I skipped community choir auditions because I did not want to be seen struggling with sheet music; I delayed sending drafts until the joy had leaked out of them; I left pleasant dinners carrying a disproportionate post-mortem of one slightly awkward remark.\n\nThe turning point came when I watched an older colleague handle a public mistake during a client workshop. She pulled up the wrong chart, paused for two beats, laughed lightly, and said, "Well, that is not the slide I promised you - give me ten seconds." Nobody lost respect for her. In fact, the whole room visibly relaxed. Watching her brush off imperfection showed me how much arrogance actually hides inside harsh self-judgment: it assumes we alone are never allowed to be ordinary.\n\nI still feel flashes of self-consciousness in unfamiliar rooms, yet I no longer treat that voice as wisdom. Extending the same grace to myself that I gladly offer a friend does not lower my standards; it simply lets me stay curious long enough to improve.',
        craftNote: 'Uncovers the psychological motive behind harsh self-criticism (preemptive protection) and illuminates the turning point with an understated workplace vignette.',
      },
    ],
  },

  'c01-010': {
    id: 'c01-010',
    intro: 'Some fears are loud and concrete; others are quieter background doubts that resurface whenever life shifts. Naming an old fear calmly and testing it against real evidence can shrink its shadow considerably.',
    jaIntro: 'はっきりした恐怖もあれば、節目ごとに顔を覗かせる静かな不安もあります。ずっと抱えてきた恐れや迷いを落ち着いて言語化し、現実の証拠と照らし合わせてみましょう。',
    styles: ['Personal', 'Reflective', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Deep-Seated Fears & Quiet Worries',
          jaTheme: '根深い恐れと繰り返す不安',
          items: [
            {
              term: 'deep-seated',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Firmly rooted over many years and slow to disappear.',
              example: 'My fear of letting family down is deep-seated, going back to how hard my parents worked.',
            },
            {
              term: 'nagging doubt',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A quiet, persistent worry that keeps returning to the back of your mind.',
              example: 'Even after a promotion, a nagging doubt whispers that I simply got lucky.',
            },
            {
              term: 'creep back in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Return gradually after you thought an old worry was gone.',
              example: 'Old anxieties about money tend to creep back in whenever work slows down for a month.',
            },
            {
              term: 'fall short',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Fail to reach a goal, hope, or standard you care about.',
              example: 'Beneath most of my small worries sits a larger fear that I will fall short of my own potential.',
            },
            {
              term: 'lingering',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Staying around longer than expected, often softly in the background.',
              example: 'A childhood hospital stay left me with a lingering unease around sudden medical news.',
            },
          ],
        },
        {
          theme: 'Examining Whether Fears Are Warranted',
          jaTheme: 'その恐れは本当に妥当かを見極める',
          items: [
            {
              term: 'warranted',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Reasonable and supported by real facts or experience.',
              example: 'Preparing a backup plan is warranted; picturing complete ruin at three in the morning is not.',
            },
            {
              term: 'catastrophize',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Jump straight from a small setback to imagining the worst possible outcome.',
              example: 'When I am overtired, I catastrophize a single quiet text into the end of a friendship.',
            },
            {
              term: 'hold up to scrutiny',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Remain believable when inspected calmly with real evidence.',
              example: 'Written down on paper, my worst predictions rarely hold up to scrutiny.',
            },
            {
              term: 'track record',
              pos: 'noun',
              depth: 'core',
              meaning: 'Your actual past history of how you have handled challenges.',
              example: 'My anxiety ignores my actual track record of figuring things out whenever plans broke.',
            },
            {
              term: 'out of proportion',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Much bigger or more dramatic than the real risk justifies.',
              example: 'My dread of making a phone call in English used to grow completely out of proportion.',
            },
          ],
        },
        {
          theme: 'Living Alongside Doubt With Clarity',
          jaTheme: '迷いを抱えながらも前に進む',
          items: [
            {
              term: 'sort signal from noise',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Separate useful caution from unhelpful panic.',
              example: 'Talking through a worry aloud helps me sort signal from noise.',
            },
            {
              term: 'sit with',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Allow an uncomfortable feeling to be present calmly without reacting hastily.',
              example: 'Learning to sit with uncertainty for a day keeps me from making rushed choices.',
            },
            {
              term: 'prudent',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Wisely careful and sensible about real risks.',
              example: 'A prudent amount of caution protects you without locking you inside.',
            },
            {
              term: 'realistically',
              pos: 'adv',
              depth: 'core',
              meaning: 'Based on practical facts rather than worst-case imagination.',
              example: 'Realistically, even if a pitch gets rejected, I will still have my skills and next week.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'For as long as I can remember, I have carried a fear of [fear], rooted in [origin or reason].',
          note: 'Connects a present anxiety cleanly to where it began.',
        },
        {
          frame: 'Part of that worry is warranted because [realistic kernel], yet my mind pushes it too far when [exaggeration].',
          note: 'Balances honesty and self-reflection instead of pretending all fears are completely irrational.',
        },
        {
          frame: 'When I test that fear against my actual track record, I notice [grounding evidence].',
          note: 'Demonstrates active, calm reasoning against recurring doubt.',
        },
      ],
      distinctions: [
        {
          pair: 'fear vs. doubt',
          difference: 'Fear is an emotional alarm anticipating harm, loss, or danger; doubt is an unsettled questioning of your judgment, ability, or chosen path.',
        },
        {
          pair: 'cautious vs. fearful',
          difference: 'Cautious describes careful, clear-headed preparation before acting; fearful implies letting anxiety shrink your choices or freeze you in place.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Naming the Oldest Fear',
          prompt: 'What fear or recurring self-doubt has followed you across multiple chapters of life (failure, isolation, wasting time, disappointing family, losing control)?',
        },
        {
          id: 'w2',
          label: 'Where It Started',
          prompt: 'Can you trace an early memory, family habit, or turning point that taught you to watch out for this?',
        },
        {
          id: 'w3',
          label: 'The Evidence Check',
          prompt: 'Put the worst-case version on trial: what small part of it is a sensible warning, and what part ignores your actual track record?',
        },
        {
          id: 'w4',
          label: 'What Helps When It Returns',
          prompt: 'When this doubt creeps back in, what concrete thought, conversation, or action brings it back to real size?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Afraid of Being Unprepared',
        text: 'For as long as I can remember, I have been afraid of being caught unprepared in front of other people. Even as a child, I packed my school bag twice every night because I hated the thought of forgetting a notebook. As an adult, that old habit shows up as a nagging doubt that I do not know enough for my job, especially when I walk into a meeting with senior colleagues.\n\nWhen I stop and think realistically, my worst fears are mostly not warranted. I have worked in my field for six years, and whenever an unexpected question came up, I either figured it out or honestly said I would check and follow up later. Nobody fired me or laughed at me. A little preparation keeps me sharp, yet I am learning to trust my track record instead of imagining disaster every Sunday night.',
        craftNote: 'Connects a concrete childhood habit (packing a school bag twice) to an adult workplace doubt and tests the fear calmly against lived evidence.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Separating Prudent Care From Panic',
        text: 'My most recurring fear is financial instability, the quiet dread that one sudden layoff or medical bill could undo years of steady effort. That worry is deep-seated: I watched my parents navigate a harsh recession when I was twelve, sitting at the dining table late at night with calculators and stacks of envelopes. Even now, with a modest savings cushion and steady work, anxiety creeps back in whenever an unexpected car repair lands on my credit card.\n\nAre my worst fears warranted? Looking closely, the answer is split. A prudent respect for risk is completely reasonable; the economy really can shift without warning, and saving carefully has protected me more than once. Where the fear stops being useful is when I catastrophize every small expense into ruin and hesitate to spend even on things that nourish my life, like visiting distant friends. Sorting signal from noise means thanking the worry for reminding me to save, then refusing to let it run my whole calendar.',
        craftNote: 'Avoids a simplistic yes/no answer to "are fears warranted?" by splitting useful prudence from destructive catastrophizing.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Quiet Dread of Standing Still',
        text: 'Beneath smaller, everyday anxieties, the fear that has followed me longest is the fear of looking up ten years from now and realizing I spent my best energy playing it safe. It rarely strikes during busy weekdays; it arrives on bright Sunday afternoons or after hearing from an old classmate who moved overseas, changed fields, or started something risky. That is when the recurring doubt surfaces: am I building a thoughtful life, or merely maintaining a comfortable habit while time runs quietly past?\n\nHeld up to scrutiny, the bleakest version of that fear is out of proportion. When I actually review the past five years, I have not stood still at all. I ended an unhealthy commitment, learned a demanding craft, and built friendships that feel far truer than the ones I had at twenty. My dread confuses slow, invisible growth with stagnation, as if a life only counts when it produces dramatic announcements.\n\nStill, I do not want to silence the doubt completely. Unlike panic, a small measure of restlessness acts like a compass check. It keeps me honest about whether a safe routine still fits who I am becoming, or whether it is time to risk looking foolish again.',
        craftNote: 'Explores a nuanced adult fear (quiet stagnation) with emotional precision, distinguishing invisible steady growth from genuine complacency.',
      },
    ],
  },

  'c01-013': {
    id: 'c01-013',
    intro: 'Privacy is not always about shame; sometimes we guard parts of our inner life because they are still tender, half-formed, or simply ours alone. You may write about a quiet truth you have never voiced, or reflect on why certain boundaries deserve to stay closed.',
    jaIntro: '秘密やプライバシーを守るのは、後ろめたさからだけではありません。まだ言葉になりきっていない思いや、自分だけの静かな領域を大切にしたい気持ちもあります。胸の内の本音か、あえて語らない理由について綴ってみましょう。',
    styles: ['Personal', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Boundaries & Protecting Inner Space',
          jaTheme: '心の境界線と静かな領域',
          items: [
            {
              term: 'keep to myself',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Choose not to share private thoughts or plans with other people.',
              example: 'I usually keep new creative projects to myself until they feel sturdy enough for opinions.',
            },
            {
              term: 'inner life',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Your private thoughts, memories, hopes, and quiet emotional world.',
              example: 'Not every corner of a healthy inner life needs an audience.',
            },
            {
              term: 'sanctuary',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A safe, quiet place or mental space shielded from outside noise.',
              example: 'My private notebook feels like a small sanctuary where half-baked ideas can breathe.',
            },
            {
              term: 'guarded about',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Careful and selective about who hears a particular part of your story.',
              example: 'I am guarded about my health worries because I hate seeing my parents panic.',
            },
          ],
        },
        {
          theme: 'Unspoken Truths & Quiet Secrets',
          jaTheme: '語られない本音と胸の内の秘密',
          items: [
            {
              term: 'unspoken',
              pos: 'adj',
              depth: 'core',
              meaning: 'Real and deeply felt, yet never stated out loud.',
              example: 'An unspoken ambition can follow you quietly for years before you admit it even to yourself.',
            },
            {
              term: 'tuck away',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Store something safely out of sight in a drawer or in memory.',
              example: 'I still keep three unsent letters tucked away in the back of my desk.',
            },
            {
              term: 'confide',
              pos: 'verb',
              depth: 'core',
              meaning: 'Share a private feeling or secret with someone you deeply trust.',
              example: 'Even with close friends, there are gentle griefs I hesitate to confide.',
            },
            {
              term: 'vulnerable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Open to being hurt, misunderstood, or emotionally exposed.',
              example: 'Admitting how badly you want something makes you feel unexpectedly vulnerable.',
            },
            {
              term: 'carry quietly',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Hold a private hope, regret, or memory inside without announcing it.',
              example: 'Many adults carry quietly the memory of a path they almost chose at twenty.',
            },
          ],
        },
        {
          theme: 'Honesty on the Page',
          jaTheme: '紙の上でだけ許される率直さ',
          items: [
            {
              term: 'put into words',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Express a vague or hidden feeling clearly in language.',
              example: 'Putting a private doubt into words on a blank page often makes it feel less heavy.',
            },
            {
              term: 'unpolished',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Raw, unfinished, and honest rather than edited for approval.',
              example: 'Privacy lets an unpolished feeling exist before anyone tries to fix it.',
            },
            {
              term: 'overshare',
              pos: 'verb',
              depth: 'core',
              meaning: 'Reveal too many personal details too quickly, often regretting it later.',
              example: 'In a culture where people overshare online, keeping a few chapters offline feels refreshing.',
            },
            {
              term: 'selectively',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'With careful choice rather than telling everyone everything.',
              example: 'I share my hopes selectively so well-meaning advice does not drown out my own instinct.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'People assume privacy means hiding something bad, yet I prefer to keep [topic] private because [reason].',
          note: 'Frames privacy with dignity and clarity rather than secrecy or guilt.',
        },
        {
          frame: 'If I am being completely honest on this page, one quiet truth I rarely say aloud is [unspoken feeling].',
          note: 'Offers a calm, safe doorway into candor without melodrama.',
        },
        {
          frame: 'Keeping [something] to myself gives it room to [grow / settle / remain mine].',
          note: 'Articulates the protective value of personal boundaries.',
        },
      ],
      distinctions: [
        {
          pair: 'private vs. secretive',
          difference: 'Private describes healthy, calm boundaries around personal matters that are simply yours; secretive implies deliberately hiding facts in a way that creates suspicion or distance.',
        },
        {
          pair: 'honest vs. transparent',
          difference: 'Honest means speaking truthfully whenever you speak; transparent implies showing everything all the time, which is rarely necessary or healthy in every relationship.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Choose Your Comfort Level',
          prompt: 'Decide first: do you want to write about a real quiet truth you rarely voice, or about a category of life (finances, creative dreams, grief, relationships) you prefer to keep private?',
        },
        {
          id: 'w2',
          label: 'Why It Stays Unspoken',
          prompt: 'What protects this privacy? Is it fear of misunderstanding, protecting someone else, or keeping a fragile idea safe while it grows?',
        },
        {
          id: 'w3',
          label: 'How Holding It Feels',
          prompt: 'Does keeping this private feel peaceful like a sanctuary, or occasionally heavy like carrying something alone?',
        },
        {
          id: 'w4',
          label: 'What Might Change',
          prompt: 'Is this something you expect to keep to yourself forever, or can you imagine a time or person you might eventually trust with it?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Why I Keep New Plans Quiet',
        text: 'Something I almost always keep private is a new goal before I have made real progress on it. When I started taking evening classes to learn Spanish, or when I began looking for a different apartment last year, I did not tell coworkers or post anything online. I only mentioned it after the routine was already steady.\n\nI am not being secretive or trying to hide anything wrong. I simply noticed that when I talk about a fragile idea too early, outside opinions start crowding my head. Even well-meaning advice can make me second-guess my own instinct. Keeping early plans to myself feels like giving a small plant a quiet windowsill before moving it outside into the wind.',
        craftNote: 'Shows that learners do not have to confess a painful secret to write deeply; explores a relatable, healthy boundary with a crisp closing image.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'The Dream I Never Put on a Resume',
        text: 'If I am being completely honest on a page nobody else will read, one quiet wish I have kept to myself for nearly eight years is how badly I want to open a tiny neighborhood used bookshop. People who know me think of me as practical and cautious: I work in medical billing, compare grocery prices carefully, and always choose the sensible route. Whenever I mention loving books, everyone assumes it is just a pleasant weekend hobby.\n\nI have tucked this wish away because saying it aloud feels strangely vulnerable. Once you name an impractical dream at dinner, someone kindly reminds you about commercial rent, online retailers, and thin margins, and all of those facts are completely true. Still, every time I walk past an empty corner storefront with tall windows, my mind starts arranging wooden shelves and a low bench by the door. Maybe I will never actually sign a lease. Even so, carrying that unspoken room inside my head keeps a lighter, more playful part of me alive.',
        craftNote: 'Captures a tender, believable private ambition without melodrama, explaining precisely why voicing fragile wishes too early can feel risky.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'The Quiet Necessity of Unshared Rooms',
        text: 'We live in an era that treats total transparency as a moral virtue, as though any feeling not narrated to friends or summarized online must be slightly dishonest. Yet the older I get, the more fiercely I protect a few unlit rooms in my own inner life. I rarely talk about the exact shape of my grief for my grandmother, even though seven years have passed; I keep my financial margins private; and I never read aloud the rough, half-finished poems tucked into the back pages of my daily planner.\n\nKeeping these things to myself is not armor built from distrust. Rather, I have learned that speech subtly edits whatever it touches. The moment you explain a tender memory at a lively table, you start shaping it into a tidy story with a lesson at the end so listeners know how to respond. Some truths lose their accuracy when dressed up for company. Left unpolished and quiet, they remain exact.\n\nThere is a gentle loneliness to holding certain corners completely alone, and I do confide selectively in two people who know how to listen without fixing. Still, knowing that a piece of my life belongs strictly to silence feels less like hiding and more like sanctuary.',
        craftNote: 'Articulates a subtle psychological insight ("speech subtly edits whatever it touches") with clean, literary cadence and zero pretension.',
      },
    ],
  },

  'x01-001': {
    id: 'x01-001',
    intro: 'Changing your mind in public or private takes quiet courage because old beliefs often feel stitched into our identity. Look back at a conviction you once defended firmly, what cracked it open, and how the lighter view settled in.',
    jaIntro: 'かつて強く信じていた考えや思い込みを手放すのは、自分のアイデンティティの一部を書き換えるような静かな勇気が要ります。考えが変わったきっかけと、手放した後の感覚を振り返ってみましょう。',
    styles: ['Reflective', 'Analytical', 'Philosophical'],
    lexicon: {
      groups: [
        {
          theme: 'Holding an Old Conviction',
          jaTheme: 'かつて握りしめていた思い込み',
          items: [
            {
              term: 'take for granted',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Accept an assumption as automatically true without questioning it.',
              example: 'Throughout my twenties, I took it for granted that busyness proved my work mattered.',
            },
            {
              term: 'dig in my heels',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Stubbornly refuse to change your position even when pressed.',
              example: 'The more my friend questioned my rigid rule, the harder I dug in my heels.',
            },
            {
              term: 'black-and-white',
              pos: 'adj',
              depth: 'core',
              meaning: 'Dividing complex issues into simple right or wrong extremes.',
              example: 'My younger opinions about career success were embarrassingly black-and-white.',
            },
            {
              term: 'deeply ingrained',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'So long-held and habitual that it feels like natural common sense.',
              example: 'The belief that asking for help shows weakness was deeply ingrained in my family.',
            },
          ],
        },
        {
          theme: 'What Cracks an Assumption Open',
          jaTheme: '考えを揺さぶるきっかけ',
          items: [
            {
              term: 'chip away at',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Slowly weaken a solid belief through small repeated experiences.',
              example: 'Three seasons of working with small-town teachers chipped away at my assumptions about education.',
            },
            {
              term: 'blind faith',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Unquestioned trust in an idea without testing how it actually works.',
              example: 'One severe winter cured my blind faith in purely digital schedules without paper backups.',
            },
            {
              term: 'friction',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Productive resistance between an old theory and messy real-life evidence.',
              example: 'Real change usually begins with friction between what you say you believe and what you actually see.',
            },
            {
              term: 'reconsider',
              pos: 'verb',
              depth: 'core',
              meaning: 'Look again at a previous judgment with fresh openness.',
              example: 'Hearing a patient explanation from someone I respected forced me to reconsider.',
            },
            {
              term: 'gradually',
              pos: 'adv',
              depth: 'core',
              meaning: 'Step by step over time rather than in a single dramatic flash.',
              example: 'I did not abandon the belief overnight; it faded gradually as counterexamples piled up.',
            },
          ],
        },
        {
          theme: 'The Feeling of Letting Go',
          jaTheme: '古い見方を手放すときの感覚',
          items: [
            {
              term: 'humbling',
              pos: 'adj',
              depth: 'core',
              meaning: 'Making you realize you are less certain or all-knowing than you assumed.',
              example: 'Admitting I had misjudged an entire neighborhood was humbling, yet strangely relieving.',
            },
            {
              term: 'loosen my grip on',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Stop defending an old idea so tightly that no new evidence can enter.',
              example: 'Once I loosened my grip on always looking right, conversations got far more interesting.',
            },
            {
              term: 'intellectual honesty',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Willingness to update your view when better facts or empathy arrive.',
              example: 'Changing your mind is not weakness; it is the plainest form of intellectual honesty.',
            },
            {
              term: 'lighter',
              pos: 'adj',
              depth: 'core',
              meaning: 'Freer and less burdened once you stop defending an outdated stance.',
              example: 'Letting go of my rigid timeline for adulthood left me feeling unexpectedly lighter.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'For a long time, I was convinced that [old belief], and I could have given you three neat reasons why.',
          note: 'Shows the strength of the original conviction fairly so the shift feels earned.',
        },
        {
          frame: 'What changed my mind was not a debate, but [lived moment or person].',
          note: 'Highlights how real experience often shifts beliefs more deeply than abstract argument.',
        },
        {
          frame: 'Letting go of that certainty felt [uncomfortable emotion] at first, and then surprisingly [liberating emotion].',
          note: 'Captures the authentic two-stage emotional arc of updating a worldview.',
        },
      ],
      distinctions: [
        {
          pair: 'stubborn vs. principled',
          difference: 'Principled means holding firmly to a deep ethical commitment after honest examination; stubborn means clinging to a view mostly to protect pride or habit.',
        },
        {
          pair: 'inconsistent vs. evolving',
          difference: 'Inconsistent suggests shifting stances carelessly depending on convenience; evolving means updating your judgment openly in response to new understanding.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'The Old View in Full Strength',
          prompt: 'State the assumption or opinion you used to hold firmly. Why did it make total sense to you back then?',
        },
        {
          id: 'w2',
          label: 'The Cracks in the Certainty',
          prompt: 'What specific person, mistake, book, or lived season created friction with that old view?',
        },
        {
          id: 'w3',
          label: 'The Emotional Texture of Changing',
          prompt: 'Was letting go embarrassing, humbling, slow, or relieving? Describe the in-between phase before your new view settled.',
        },
        {
          id: 'w4',
          label: 'How You Hold Beliefs Now',
          prompt: 'Beyond that single topic, how did changing your mind alter the way you argue or listen today?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Analytical',
        title: 'Why Rest Is Not Laziness',
        text: 'For years, I firmly believed that resting during the day meant wasting time. Growing up, I watched hard work get praised above almost everything else, so I took it for granted that a good day had to feel completely packed from morning until night. Whenever I sat on the couch doing nothing, guilt arrived fast.\n\nBurnout forced me to reconsider. After six months of overtime at my second job, I was staring at my screen for ten hours while my focus broke down and simple mistakes piled up. A wise supervisor told me to take a real lunch away from my desk and stop answering messages after seven. At first, slowing down felt uncomfortable, almost wrong. Within three weeks, though, my work was sharper and my mood was far steadier. Letting go of that old rule felt humbling, yet deeply relieving.',
        craftNote: 'Traces a recognizable, deeply ingrained habit cleanly from childhood origin through burnout evidence to a grounded mindset shift.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Rethinking Small Talk',
        text: 'Throughout college and my early twenties, I looked down on small talk with quiet pride. Commenting on rainy commutes, neighborhood bakeries, or weekend weather struck me as hollow noise that delayed "real" conversation. If someone at a gathering asked how my week was going, I silently wished we could jump straight into books, politics, or big life questions.\n\nA three-year stint living in a tight-knit apartment building slowly chipped away at that black-and-white view. Every morning, an elderly neighbor named Mr. Sato traded thirty seconds of weather talk with me by the mailboxes. Nothing profound ever happened in those exchanges, yet over two winters they built a quiet bridge of trust. When my pipe burst during a snowstorm, he was the first person at my door with spare towels and a plumber\'s number. I realized small talk was never empty; it is how strangers test whether the ground between them is safe. Letting go of my snobbery felt a little embarrassing at first, and then surprisingly warm.',
        craftNote: 'Uses a concrete neighborly anecdote (Mr. Sato and a burst pipe) to overturn an abstract prejudice cleanly and warmly.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'Outgrowing the Myth of One Calling',
        text: 'At twenty-one, I held an unshakable conviction that every thoughtful adult had a single true calling waiting to be discovered. If you worked hard enough and listened carefully enough, the right career would click into place like a key turning in a lock, and everything afterward would feel unmistakable. I dug in my heels whenever older relatives suggested that a good job might simply be useful work that pays the rent and leaves energy for the rest of life. To me, that sounded like quiet surrender.\n\nFriction with reality arrived gradually. First I watched a close friend land her dream museum role, only to discover that curatorial administration bored her to tears. Then I spent four years in a role I had treated as a temporary detour, only to realize I loved the colleagues, the rhythm of problem-solving, and the unhurried evenings it gave me to write and cook. Nobody handed down a grand revelation; life simply refused to fit my tidy script.\n\nLoosening my grip on the myth of one calling felt disorienting at first, like taking down a map you had trusted for a decade. Yet once the disappointment faded, the air felt noticeably lighter. Meaning, I now suspect, is rarely found intact on a shelf; it is assembled patiently from attention, craft, and the people you choose to stand beside.',
        craftNote: 'Examines a generational belief with philosophical poise, letting two contrasting lived examples carry the argument rather than preaching.',
      },
    ],
  },

  // =========================================================================
  // t01-c: Core Values, Change & Purpose (5 prompts)
  // =========================================================================

  'c01-009': {
    id: 'c01-009',
    intro: 'Real core values rarely sound like slogans on a corporate wall; they show up in where your time goes, what makes you quietly angry, and whose example still steadies you when choices get tangled.',
    jaIntro: '本当の核となる価値観は、きれいな標語ではなく、日々の時間の使い方や譲れない一線、迷ったときに思い出す人の背中に表れます。自分の暮らしの土台になっている軸を言葉にしてみましょう。',
    styles: ['Reflective', 'Personal', 'Philosophical'],
    lexicon: {
      groups: [
        {
          theme: 'Moral Compass & Guiding Anchors',
          jaTheme: '判断の軸と心の羅針盤',
          items: [
            {
              term: 'nonnegotiable',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'So important to your principles that you will not trade it away for convenience.',
              example: 'Fair pay and honest communication became nonnegotiable for me after my first stressful job.',
            },
            {
              term: 'compass',
              pos: 'noun',
              depth: 'core',
              meaning: 'An inner sense of direction that guides decisions when rules are unclear.',
              example: 'When a choice feels blurry, my aunt\'s quiet generosity still acts as my moral compass.',
            },
            {
              term: 'live by',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Follow a principle consistently in everyday behavior.',
              example: 'One simple rule I try to live by is leaving every borrowed thing cleaner than I found it.',
            },
            {
              term: 'rooted in',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Deeply shaped by and connected to a specific origin or tradition.',
              example: 'My respect for careful craftsmanship is rooted in watching my grandfather repair wooden chairs.',
            },
          ],
        },
        {
          theme: 'When Values Are Tested',
          jaTheme: '価値観が試される場面',
          items: [
            {
              term: 'line in the sand',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'A clear boundary you refuse to cross even under pressure.',
              example: 'Refusing to gossip about absent coworkers is my quiet line in the sand.',
            },
            {
              term: 'compromise on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Accept less than your standard in order to gain something else.',
              example: 'I will compromise on salary for good colleagues, yet I will not compromise on basic honesty.',
            },
            {
              term: 'lip service',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Claiming to support a value in words while ignoring it in daily actions.',
              example: 'It is easy to pay lip service to family balance while checking work email through every dinner.',
            },
            {
              term: 'drift away from',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually lose touch with a principle or habit without making a conscious choice.',
              example: 'Busy quarters can make me drift away from curiosity unless I protect time to read.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Without public display or loud announcement.',
              example: 'Most of the people I base my life on practiced decency quietly, never asking for applause.',
            },
          ],
        },
        {
          theme: 'People & Traditions That Shape You',
          jaTheme: '生き方の手本となる人や土台',
          items: [
            {
              term: 'bedrock',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The solid, unchanging foundation underneath everything else you build.',
              example: 'Keeping my word is the bedrock of how I hope to move through friendships and work.',
            },
            {
              term: 'stewardship',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Responsible, attentive care for the people, places, or resources placed in your hands.',
              example: 'Watching my parents tend a shared garden taught me stewardship more than ownership.',
            },
            {
              term: 'decent',
              pos: 'adj',
              depth: 'core',
              meaning: 'Kind, fair, respectful, and reliable in ordinary dealings.',
              example: 'My father never talked about philosophy; he just insisted on being a decent neighbor.',
            },
            {
              term: 'measure up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Match the character or example of someone you admire.',
              example: 'Even now, I quietly check hard decisions against whether they measure up to my mentor\'s fairness.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'If you looked only at my calendar and bank statement, not my words, you would see that I value [value].',
          note: 'Tests stated values against real-world evidence for instant credibility.',
        },
        {
          frame: 'I did not learn [value] from a book; I absorbed it by watching [person] handle [ordinary scene].',
          note: 'Anchors an abstract ethical principle in a living human model.',
        },
        {
          frame: 'Where two of my values collide is between [value A] and [value B].',
          note: 'Adds genuine philosophical depth by showing that values sometimes pull against each other.',
        },
      ],
      distinctions: [
        {
          pair: 'values vs. goals',
          difference: 'A goal is a finish line you can cross and check off (running a marathon, buying a house); a value is an ongoing direction you live by every day (honesty, curiosity, kindness).',
        },
        {
          pair: 'loyalty vs. blind obedience',
          difference: 'Loyalty stands by people while still caring enough to tell them the truth; blind obedience follows along even when something crosses your conscience.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'The Calendar Test',
          prompt: 'Skip abstract slogans for a moment. Name two or three principles that actually show up in how you treat people, spend money, or use your weekends.',
        },
        {
          id: 'w2',
          label: 'Who Modeled Your Foundation',
          prompt: 'Think of a person, family habit, faith, craft, or thinker whose example quietly shaped your moral compass. What specific action of theirs stuck with you?',
        },
        {
          id: 'w3',
          label: 'A Moment Your Value Cost You Something',
          prompt: 'When did living by one of your values require discomfort, saying no, or turning down an easier shortcut?',
        },
        {
          id: 'w4',
          label: 'Where Values Collide',
          prompt: 'Which two values you care about (such as honesty and kindness, or independence and loyalty) are hardest for you to balance?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Three Simple Rules From My Grandmother',
        text: 'If I look at the core values I try to live by, they are fairly simple: honesty, reliability, and paying attention to people who are easily overlooked. I did not learn these ideas from speeches or books. I learned them from my grandmother, who ran a small neighborhood dry-cleaning shop for forty years.\n\nShe remembered the names of delivery drivers, repaired loose buttons without charging extra, and owned up immediately if a shirt was delayed. Whenever I face an awkward decision at work or with friends, I still ask what she would do. I do not always get it right, especially when I am rushed. Still, treating people with steady respect is the bedrock I keep returning to.',
        craftNote: 'Translates abstract values into three vivid everyday habits remembered from a family shop, keeping the prose warm and grounded.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Values Tested by Real Calendars',
        text: 'It is easy to write a noble list of core values on a quiet Sunday afternoon. Paying lip service to curiosity, generosity, and family takes no effort at all. What actually reveals my foundation is what happens during a cramped, stressful month. Looking honestly at the last few years, two principles stand out as truly nonnegotiable for me: fairness and independence.\n\nFairness means giving credit where it belongs and refusing to cut corners when nobody is checking. That instinct is rooted in my older brother, a high school coach who benched his best player for skipping cleanup duty and earned the whole team\'s quiet respect. Independence matters just as much: I want to build skills and modest financial margins so I never have to agree to work that violates my conscience. When I drift away from either anchor, I feel it quickly as a low, restless unease. Coming back to them always simplifies the next step.',
        craftNote: 'Distinguishes stated ideals from lived anchors, pairing a concrete family memory with a candid check on how values feel when neglected.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'Where Candor Meets Care',
        text: 'People often speak about core values as if they stood neatly in a row, never stepping on one another\'s toes. Mine negotiate constantly. The first is truthfulness: calling a situation by its real name instead of hiding behind polite fog. The second is stewardship, caring well for the people, neighborhoods, and small pieces of work entrusted to me. The third is wonder, the deliberate refusal to let routine turn an entire week flat.\n\nI base none of this on a single system or hero. Instead, my compass is pieced together from ordinary witnesses: a former teacher who returned essays covered in thoughtful pencil questions rather than red marks, a quiet physician aunt who spoke to hospital janitors with the exact warmth she offered surgeons, and writers who remind me that attention is a form of respect.\n\nThe hardest place to live is the seam where truthfulness collides with care, when being honest might sting someone I love. No tidy formula settles that tension. Returning to two quiet questions - whether something is true, and whether speaking it leaves the other person more whole - keeps me steadier than any grand rulebook ever could.',
        craftNote: 'Moves past a static value inventory into philosophical nuance, showing how real principles hold creative tension and grounding them in specific witnesses.',
      },
    ],
  },

  'c01-014': {
    id: 'c01-014',
    intro: 'Reshaping a life is often less about adding ambitious new projects and more about pruning commitments that quietly outlived their season. What could you finally set down so there is space for what you truly miss?',
    jaIntro: '暮らしを整え直すとき、大切なのは新しい予定を足すこと以上に、役目を終えた義務や習慣を手放すことです。何を引き算して、代わりにどんな時間を増やしたいかを見つめ直してみましょう。',
    styles: ['Reflective', 'Personal', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Pruning & Clearing Out Excess',
          jaTheme: '余分な負荷を間引き、手放す',
          items: [
            {
              term: 'pare back',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Trim away extra commitments or layers until only the essential remains.',
              example: 'This fall I want to pare back my weekend obligations so Sunday feels unhurried again.',
            },
            {
              term: 'outgrow',
              pos: 'verb',
              depth: 'core',
              meaning: 'Develop beyond a habit, role, or group that once fit an earlier chapter.',
              example: 'Sometimes we keep attending gatherings we outgrew years ago purely out of habit.',
            },
            {
              term: 'obligation',
              pos: 'noun',
              depth: 'core',
              meaning: 'A duty or commitment you feel bound to fulfill, even when joy has faded.',
              example: 'Half my calendar consisted of polite obligations I could not even remember agreeing to.',
            },
            {
              term: 'dead weight',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Unnecessary clutter or commitments that drain energy without adding value.',
              example: 'Unsubscribing from twenty newsletters cleared surprising mental dead weight in ten minutes.',
            },
            {
              term: 'step back from',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Withdraw gracefully from an ongoing role or pressure.',
              example: 'I am ready to step back from volunteer committees that run mostly on guilt.',
            },
          ],
        },
        {
          theme: 'Making Room for What Nourishes',
          jaTheme: '本当に増やしたい余白と時間',
          items: [
            {
              term: 'breathing room',
              pos: 'noun',
              depth: 'core',
              meaning: 'Unscheduled time or mental margin that lets life feel calm rather than rushed.',
              example: 'What I want more of is not excitement, just breathing room between one week and the next.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Done calmly at a natural pace without watching the clock.',
              example: 'I miss unhurried dinners where nobody checks a transit app halfway through dessert.',
            },
            {
              term: 'carve out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Protect a specific block of time intentionally despite a busy schedule.',
              example: 'Unless I carve out Saturday mornings for sketching, errands swallow the entire weekend.',
            },
            {
              term: 'nourishing',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Restoring your energy, curiosity, and warmth rather than leaving you drained.',
              example: 'Long walks with one old friend feel far more nourishing than crowded networking mixers.',
            },
          ],
        },
        {
          theme: 'Why Subtraction Feels Difficult',
          jaTheme: '手放すことへの迷いと本音',
          items: [
            {
              term: 'out of inertia',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Continuing something automatically simply because you have always done it.',
              example: 'I kept paying for two streaming plans and a club membership purely out of inertia.',
            },
            {
              term: 'guilt-free',
              pos: 'adj',
              depth: 'core',
              meaning: 'Experienced peacefully without feeling you should be doing something else.',
              example: 'I want more guilt-free afternoons spent reading fiction on the balcony.',
            },
            {
              term: 'overcommitted',
              pos: 'adj',
              depth: 'core',
              meaning: 'Having agreed to more tasks or social plans than your time and energy can hold.',
              example: 'When I am overcommitted, even the hobbies I love start feeling like chores.',
            },
            {
              term: 'deliberately',
              pos: 'adv',
              depth: 'core',
              meaning: 'On purpose and with thoughtful choice rather than by accident.',
              example: 'I want to choose my next season deliberately instead of saying yes on autopilot.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Before adding anything new to my life, I need to let go of [habit or commitment].',
          note: 'Creates a crisp subtraction-first structure that feels refreshing and realistic.',
        },
        {
          frame: 'I kept doing [activity] out of [habit/guilt/loyalty], even though it quietly drained [resource].',
          note: 'Names both the hidden motive and the real cost cleanly.',
        },
        {
          frame: 'What I want more of is surprisingly ordinary: [concrete image of desired time].',
          note: 'Grounds future desire in specific, attainable human moments.',
        },
      ],
      distinctions: [
        {
          pair: 'busy vs. full',
          difference: 'Busy describes a crowded, rushed schedule that leaves you breathless; full describes a rich life filled with meaningful work, warmth, and chosen commitments.',
        },
        {
          pair: 'selfish vs. selective',
          difference: 'Selfish ignores other people\'s needs purely for yourself; selective recognizes that your time and energy are finite so you can show up wholeheartedly for what you do choose.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'The Energy Audit',
          prompt: 'Look at a typical recent week. Which recurring commitment, errand, possession, or mental habit quietly drains you without giving much back?',
        },
        {
          id: 'w2',
          label: 'Why It Is Still There',
          prompt: 'Be honest: why haven\'t you removed it yet (inertia, politeness, sunk cost, fear of missing out)?',
        },
        {
          id: 'w3',
          label: 'What You Miss Most',
          prompt: 'If removing those layers handed you back five quiet hours a week, what exact activity, relationship, or state of mind would you invite in?',
        },
        {
          id: 'w4',
          label: 'One Concrete First Cut',
          prompt: 'What is one realistic thing you could step back from or pare down within the next thirty days?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Less Noise, More Unhurried Evenings',
        text: 'If I could reshape one part of my life right now, I would pare back how many small obligations I say yes to on weeknights. Between extra work favors, group chats that never end, and errands I scatter across five evenings, I often reach Friday feeling overcommitted and oddly tired even when nothing major happened.\n\nThe first unnecessary habit I want to remove is checking work messages after dinner. Nothing at my job is an actual emergency at nine o\'clock, yet glancing at my screen keeps my mind half-stuck at the office. In place of that noise, I want more breathing room: cooking a proper dinner without rushing, calling my parents while walking around the block, and reading thirty pages before bed without checking the clock.',
        craftNote: 'Pairs a clear, realistic cut (checking work messages after dinner) with three concrete evening pleasures, keeping tone calm and practical.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Pruning by Choice Instead of Exhaustion',
        text: 'Whenever I feel dissatisfied with my routine, my first instinct is usually to add something: a tougher workout, a new language app, an extra side project. Lately, I have realized my actual problem is subtraction. Over the last three years, my calendar filled up out of inertia with commitments that no longer fit the person I am today. I still sit on an alumni committee whose meetings leave me drained, keep closets full of clothes I have not worn since 2021, and accept weekend invitations simply because I hate disappointing acquaintances.\n\nAll of that polite dead weight crowds out what actually restores me. What I want more of is depth rather than variety: fewer social plans, yet longer, unhurried meals with the four friends I genuinely miss; fewer unfinished notebooks, yet one creative project I stay with all year. Reshaping my life starts with being selective before exhaustion makes the cuts for me.',
        craftNote: 'Uses a crisp analytical thesis ("subtraction over addition") and contrasts polite breadth with nourishing depth.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Living in a Full Week, Not Just a Busy One',
        text: 'For a long time, I mistook a packed calendar for proof that I was living well. If every Saturday carried a brunch, a workshop, and two favors across town, I felt needed and alive. Only recently did I notice how thin those weeks actually tasted afterward. By Sunday night I could list everything I had attended, yet I could barely remember a single conversation clearly. I was busy, not full.\n\nThe parts of my life I want to remove are not dramatic vices; they are quieter leaks of attention. I want to step back from comparison habits that make me browse upgrades I do not need, drop two recurring commitments I maintain solely out of guilt, and stop treating rest like a prize I have to earn through depletion. Clearing out that static feels surprisingly delicate because saying no risks mild awkwardness in the short run.\n\nStill, the exchange is worth it. I want to carve out more slow mornings with the window cracked open, more hands-on cooking from scratch, and enough mental margin to notice when a neighbor or friend needs an unhurried hour. A good life, I am discovering, looks less like a crowded shelf and more like a clean table with room to set things down.',
        craftNote: 'Distinguishes "busy" from "full" through sensory, understated prose and closes with a crisp domestic metaphor ("a clean table with room to set things down").',
      },
    ],
  },

  'c01-015': {
    id: 'c01-015',
    intro: 'Complexity often sneaks in through tiny daily frictions: twenty open browser tabs, delayed decisions, or bedtime phone scrolling. Focus on specific habits getting in your way and the concrete swaps that would make an ordinary day run cleaner.',
    jaIntro: '日々の煩雑さは、大きな問題よりも小さな習慣の積み重ねから生まれます。先延ばしやスマホの見すぎなど、自分の動きを重くしている癖と、代わりに試したい具体的な行動を整理してみましょう。',
    styles: ['Analytical', 'Personal', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Daily Friction & Energy Leaks',
          jaTheme: '日常の引っかかりと消耗する癖',
          items: [
            {
              term: 'decision fatigue',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Mental exhaustion caused by making too many small choices throughout the day.',
              example: 'Planning weekday lunches on Sunday cuts out half my midday decision fatigue.',
            },
            {
              term: 'put off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Delay a small necessary task until it feels heavier than it actually is.',
              example: 'I put off five-minute phone calls for days until they take up way too much headspace.',
            },
            {
              term: 'clutter',
              pos: 'noun',
              depth: 'core',
              meaning: 'Scattered objects, files, or mental loose ends that make focus harder.',
              example: 'Clearing physical clutter off my desk takes three minutes and immediately calms my mind.',
            },
            {
              term: 'doomscroll',
              pos: 'verb',
              depth: 'core',
              meaning: 'Keep scrolling endlessly through stressful or mindless feeds, especially late at night.',
              example: 'Whenever I doomscroll in bed, I steal an hour of sleep and wake up foggy.',
            },
            {
              term: 'scatter my attention',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Split focus across too many alerts or tabs so nothing gets clean thought.',
              example: 'Keeping messaging apps open all morning scatters my attention before ten o\'clock.',
            },
          ],
        },
        {
          theme: 'Practical Swaps & Streamlining',
          jaTheme: '暮らしを軽くする具体的な置き換え',
          items: [
            {
              term: 'streamline',
              pos: 'verb',
              depth: 'core',
              meaning: 'Make a routine or system simpler and smoother by removing unnecessary steps.',
              example: 'Setting up automatic bill payments streamlined my monthly admin work overnight.',
            },
            {
              term: 'swap out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Replace one habit or item with a healthier, simpler alternative.',
              example: 'I want to swap out midnight scrolling for ten minutes of stretching and a paperback.',
            },
            {
              term: 'batch',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Group similar small tasks together and handle them in one focused block.',
              example: 'When I batch emails twice a day instead of checking constantly, my afternoons open up.',
            },
            {
              term: 'default routine',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A simple, automatic fallback habit that removes daily guesswork.',
              example: 'Having a default routine for laundry and groceries keeps Saturday mornings peaceful.',
            },
            {
              term: 'single-task',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Give full attention to one job at a time instead of juggling three.',
              example: 'Choosing to single-task for thirty minutes gets more done than two hours of half-focus.',
            },
          ],
        },
        {
          theme: 'Momentum & Sustainable Simplicity',
          jaTheme: '続けられるシンプルさの感覚',
          items: [
            {
              term: 'cut through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Move cleanly past confusion or delay to reach what matters.',
              example: 'Writing just three priorities on an index card cuts through morning overwhelm.',
            },
            {
              term: 'low-friction',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Easy to start and keep doing without relying on intense willpower.',
              example: 'Charging my phone in the hallway is a low-friction fix that beats sheer willpower.',
            },
            {
              term: 'frictionless',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Running smoothly with very few annoying obstacles.',
              example: 'No week is completely frictionless, yet small evening resets remove half the morning chaos.',
            },
            {
              term: 'consistently',
              pos: 'adv',
              depth: 'core',
              meaning: 'Regularly and steadily over time.',
              example: 'Tidying the kitchen sink for five minutes consistently prevents weekend messes.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'The bad habit that trips me up most is not a huge flaw; it is [small daily habit].',
          note: 'Focuses attention on high-leverage ordinary habits that make an essay concrete and relatable.',
        },
        {
          frame: 'Rather than relying on willpower to stop [habit], a simpler fix is to [environmental change].',
          note: 'Shows thoughtful analytical insight into how habits actually change.',
        },
        {
          frame: 'When I replace [old habit] with [new action], the ripple effect shows up in [rest of the day].',
          note: 'Connects a single simple change to its larger payoff.',
        },
      ],
      distinctions: [
        {
          pair: 'simple vs. minimal',
          difference: 'Simple means clear, uncluttered, and easy to live inside; minimal often refers specifically to owning very few objects or stripping aesthetics down to bare essentials.',
        },
        {
          pair: 'routine vs. rut',
          difference: 'A routine supports your energy by removing annoying daily friction; a rut is a stale habit that runs on autopilot and drains curiosity.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Spot Two Specific Bad Habits',
          prompt: 'Which two small, concrete habits complicate your weekdays most (delaying tiny tasks, checking your phone first thing, keeping too many tabs, staying up past midnight)?',
        },
        {
          id: 'w2',
          label: 'Trace the Ripple Effect',
          prompt: 'How does one of those habits quietly create extra stress two hours later or the next morning?',
        },
        {
          id: 'w3',
          label: 'Design a Concrete Swap',
          prompt: 'Instead of just saying "I should stop," what specific low-friction replacement action would you put in that exact time slot?',
        },
        {
          id: 'w4',
          label: 'What Simplicity Gives Back',
          prompt: 'If those small adjustments stuck for a month, what part of your day would feel noticeably lighter?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Charging My Phone Outside the Bedroom',
        text: 'Two simple actions would simplify my life almost immediately: preparing my bag the night before and keeping my phone out of my bedroom. Right now, my worst habit is staying awake for forty extra minutes scrolling through short videos I forget by morning. Because I sleep late, I wake up rushed, skip a proper breakfast, and spend the whole morning feeling half a step behind.\n\nInstead of fighting myself with willpower at eleven o\'clock, I want to plug my phone in by the front door and buy a plain alarm clock. In bed, I would keep a physical book on the nightstand. It sounds almost too small to matter, yet fixing the last thirty minutes of my night usually fixes the first two hours of my morning.',
        craftNote: 'Identifies one concrete chain reaction (late scrolling → rushed morning) and proposes an environmental swap rather than vague self-scolding.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Cutting Out the Five-Minute Pileup',
        text: 'When I analyze what actually makes my weeks feel complicated, it is rarely my major projects. It is the quiet pileup of five-minute tasks I put off until they turn into mental clutter: returning a borrowed jacket, canceling an unused trial, answering a short email from my dentist. Leaving twelve tiny loose ends open creates steady background noise and decision fatigue long before noon.\n\nMy second bad habit is constant task-switching. Keeping three chat windows and twelve browser tabs open scatters my attention so badly that a forty-minute report stretches across an entire afternoon. To streamline my days, I want to build two default routines. First, a fifteen-minute "tidy block" right after lunch where I batch all minor errands and replies in one sweep. Second, working in forty-five-minute single-task stretches with notifications silenced. Simplicity, for me, is less about owning white furniture and more about finishing one clear thing before starting the next.',
        craftNote: 'Diagnoses two specific mechanical frictions (deferred micro-tasks and tab switching) and matches each with a concrete structural routine.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Quiet Relief of Fewer Moving Parts',
        text: 'Complication rarely arrives in a dramatic burst; it accumulates in tiny compromises. I buy ingredients for an ambitious recipe on Tuesday and let half of them wilt while ordering takeout on Thursday. I open my laptop intending to write two clear paragraphs, check one weather map, answer one text, and look up an hour later feeling oddly tired with nothing finished. The bad habit underneath all of these slips is treating my attention as infinite.\n\nSimplifying my life starts with respecting how fragile a clean morning actually is. Instead of inventing an elaborate productivity system - which usually becomes one more chore to maintain - I want to swap out three daily frictions. I want a repeating rotation of four simple weeknight meals so dinner stops feeling like a nightly exam; a paper index card each morning holding at most three real priorities; and a firm ten-minute evening reset where dishes, keys, and open tabs are put away before sleep.\n\nNone of these changes looks impressive from the outside. Yet every unnecessary choice I remove leaves a little more quiet room for real work, real conversation, and the simple pleasure of moving through an evening without feeling chased.',
        craftNote: 'Recognizes the irony that overly elaborate "simplifying systems" create fresh complexity, advocating modest, humane resets in crisp prose.',
      },
    ],
  },

  'c01-021': {
    id: 'c01-021',
    intro: 'Passing something forward is less about lecturing younger people on what they do wrong and more about handing over a durable tool, mindset, or small mercy that took you years to learn the hard way.',
    jaIntro: '次の世代へ伝えたいことは、説教ではなく、自分が遠回りしてようやく手に入れた知恵や心の持ち方をそっと手渡すことに似ています。これからの時代を生きる人たちに贈りたい一節を考えてみましょう。',
    styles: ['Reflective', 'Personal', 'Philosophical'],
    lexicon: {
      groups: [
        {
          theme: 'Passing Forward Lived Wisdom',
          jaTheme: '経験から手渡したい知恵',
          items: [
            {
              term: 'pass down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Hand knowledge, values, or traditions on to younger people.',
              example: 'More than career tips, I would love to pass down the patience to fix things instead of discarding them.',
            },
            {
              term: 'hard-earned lesson',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Understanding gained through real mistakes rather than easy advice.',
              example: 'One hard-earned lesson I would share is that asking a plain question beats pretending you already know.',
            },
            {
              term: 'unspoken pressure',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Social expectations that weigh on young people without anyone stating them aloud.',
              example: 'Kids today grow up under unspoken pressure to turn every hobby into a public performance.',
            },
            {
              term: 'grounding',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Helping someone feel calm, connected to reality, and steady.',
              example: 'Learning to cook three simple meals from scratch is a surprisingly grounding skill.',
            },
          ],
        },
        {
          theme: 'Durable Skills for a Fast World',
          jaTheme: '変化の速い時代に残る力',
          items: [
            {
              term: 'discernment',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The quiet judgment needed to tell trustworthy, worthwhile things from noise.',
              example: 'When answers arrive in two seconds, discernment matters more than memorizing facts.',
            },
            {
              term: 'sit with boredom',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Tolerate quiet, unstimulated moments without immediately grabbing a distraction.',
              example: 'I hope the next generation learns to sit with boredom long enough for their own ideas to surface.',
            },
            {
              term: 'mend',
              pos: 'verb',
              depth: 'core',
              meaning: 'Repair something broken, whether a torn coat or a bruised friendship.',
              example: 'Knowing how to mend an apology cleanly is more valuable than never making a mistake.',
            },
            {
              term: 'attention span',
              pos: 'noun',
              depth: 'core',
              meaning: 'The length of time you can stay steadily engaged with one task or person.',
              example: 'Protecting your attention span is one of the quietest forms of self-respect.',
            },
            {
              term: 'patience',
              pos: 'noun',
              depth: 'core',
              meaning: 'Willingness to let skills, friendships, or healing unfold at their honest speed.',
              example: 'Real craft demands patience, especially during the awkward months when progress looks invisible.',
            },
          ],
        },
        {
          theme: 'Humility Across Generations',
          jaTheme: '世代を越える敬意と謙虚さ',
          items: [
            {
              term: 'talk down to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Speak to younger or less experienced people as if they are foolish.',
              example: 'Every generation dislikes being talked down to by elders who forget their own twenties.',
            },
            {
              term: 'steer by',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Use a principle or piece of advice to guide your choices.',
              example: 'I would offer them a few simple questions to steer by, rather than rigid rules.',
            },
            {
              term: 'endure',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Last steadily across changing fashions and decades.',
              example: 'Tools change every five years, yet listening carefully and keeping promises endure.',
            },
            {
              term: 'openly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Honestly and without defensiveness.',
              example: 'Teaching children to admit mistakes openly saves them years of quiet anxiety.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Rather than warning the next generation about [cliché worry], I would rather teach them [durable skill or mindset].',
          note: 'Avoids grumpy generational lecturing and establishes generous authority.',
        },
        {
          frame: 'In a world built for [speed / constant visibility], knowing how to [counter-skill] becomes quietly rare.',
          note: 'Explains clearly why your chosen lesson matters right now.',
        },
        {
          frame: 'I wish someone had told me at eighteen that [concrete truth].',
          note: 'Roots advice in authentic personal hindsight rather than preaching from above.',
        },
      ],
      distinctions: [
        {
          pair: 'teach vs. preach',
          difference: 'Teaching shares tools, stories, and examples while trusting the learner to think; preaching lectures from a pedestal and assumes you hold all the answers.',
        },
        {
          pair: 'boredom vs. loneliness',
          difference: 'Boredom is simply an unstimulated pause where curiosity and daydreaming can wake up; loneliness is the painful absence of genuine human connection.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'One Durable Skill or Truth',
          prompt: 'Pick ONE thing worth passing down: a practical craft (cooking, mending, budgeting), a relational habit (apologizing well, listening), or an inner posture (sitting with boredom, changing your mind).',
        },
        {
          id: 'w2',
          label: 'Why Today Makes It Harder',
          prompt: 'What feature of modern life makes this specific skill easier to lose or overlook for people growing up now?',
        },
        {
          id: 'w3',
          label: 'How You Learned It Yourself',
          prompt: 'Briefly recall a moment when you either lacked this skill or saw it change a situation for the better.',
        },
        {
          id: 'w4',
          label: 'Showing Rather Than Lecturing',
          prompt: 'How could someone actually teach this by example or shared practice, rather than giving a speech?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'How to Enjoy Being a Beginner',
        text: 'One thing I would love to teach the next generation is how to enjoy being bad at a hobby. Today, young people see polished experts online every minute, whether someone is baking bread, painting watercolors, or playing piano. That constant comparison creates unspoken pressure to turn every interest into a performance or a side business.\n\nI wish someone had told me earlier that doing something imperfectly just for the joy of it is a wonderful way to spend a Sunday. You do not need to share a crooked clay mug on the internet for the afternoon to count. Teaching kids and teenagers to paint badly, cook experiments, and laugh at clumsy first tries keeps curiosity alive long after school ends.',
        craftNote: 'Targets a timely modern pressure with warm, accessible clarity and a vivid small detail ("a crooked clay mug").',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'The Quiet Art of Repair',
        text: 'If I could pass down one practical mindset to younger people, it would be the instinct to mend before replacing - both with everyday objects and with relationships. I did not grow up especially handy, yet learning in my late twenties how to sew a sturdy button, tighten a wobbly chair leg, and patch a bicycle tube quietly shifted how I viewed the world. Things stopped feeling disposable once I knew how their pieces fit together.\n\nThe exact same habit applies to friendships. It is remarkably easy now to drift away from someone after one awkward misunderstanding instead of having an honest, slightly uncomfortable ten-minute conversation. Teaching the next generation how to offer a clean apology - naming what went wrong, skipping excuses, and asking how to make it right - is a hard-earned lesson that endures far longer than any software skill. Repair takes patience, yet what you mend often lasts longer than what arrived brand-new.',
        craftNote: 'Links physical repair (buttons, bike tubes) cleanly to relational repair (honest apologies), giving the piece memorable coherence.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'Making Friends With Unfilled Time',
        text: 'Every generation of elders is tempted to lecture the next about what is going wrong, so I would prefer to offer one quiet permission rather than a rulebook: learn to sit with boredom without reaching immediately for rescue. Growing up alongside pocket-sized feeds that erase every thirty-second wait - at a bus stop, in a grocery line, before sleep - makes unstimulated time feel almost defective, as if an empty minute must be filled before it goes to waste.\n\nYet almost everything I value in my own thinking began inside an unhurried pause. Boredom is the soil where original questions grow: why a street corner changed, how a memory connects to a book read years ago, whether a busy path still actually belongs to you. Without those quiet margins, discernment weakens, and it becomes frighteningly easy to borrow everyone else\'s tastes, ambitions, and outrage without noticing.\n\nI would not try to teach this by banning devices or talking down to teenagers. I would simply protect slow walks without headphones, long train rides with a window seat, and kitchen conversations that wander nowhere in particular. Knowing how to keep yourself good company in a quiet room is a quiet kind of freedom no algorithm can easily replace.',
        craftNote: 'Avoids nostalgic scolding while arguing thoughtfully for unstructured attention, ending with a concrete practice of modeling rather than lecturing.',
      },
    ],
  },

  'c01-022': {
    id: 'c01-022',
    intro: 'Making a difference does not require a global stage or a famous title. Often the truest impact grows at the exact intersection of a small problem you notice closely and a practical skill already in your hands.',
    jaIntro: '世界や社会に変化をもたらす方法は、大きな名声や壮大な計画だけではありません。自分の身近で気になっている小さな課題と、すでに手にしている力を掛け合わせることで生まれる変化を描いてみましょう。',
    styles: ['Reflective', 'Personal', 'Philosophical'],
    lexicon: {
      groups: [
        {
          theme: 'Human-Scale Impact & Ripples',
          jaTheme: '身の丈から広がる影響と波紋',
          items: [
            {
              term: 'ripple effect',
              pos: 'noun',
              depth: 'core',
              meaning: 'A chain of small positive consequences spreading outward from one action.',
              example: 'One patient teacher can create a ripple effect across decades of students she never hears from again.',
            },
            {
              term: 'within reach',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Practical and realistic for an ordinary person to actually do.',
              example: 'I used to freeze over giant global problems until I focused on needs within reach in my zip code.',
            },
            {
              term: 'leave a place better',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Improve a community, workplace, or environment slightly through your presence.',
              example: 'My ambition is simple: leave every team I join slightly calmer and fairer than I found it.',
            },
            {
              term: 'quietly transformative',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Creating real lasting change without loud headlines or fanfare.',
              example: 'A reliable neighborhood library or free tutoring hour can be quietly transformative.',
            },
          ],
        },
        {
          theme: 'Contribution, Craft & Service',
          jaTheme: '仕事や暮らしを通じた貢献',
          items: [
            {
              term: 'pull up a chair for',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Actively welcome and include someone who might otherwise feel left out.',
              example: 'In my industry, making a difference means pulling up a chair for junior voices early on.',
            },
            {
              term: 'bridge a gap',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Connect two groups, ideas, or resources that rarely meet clearly.',
              example: 'Using plain language in public healthcare documents helps bridge a gap for immigrant families.',
            },
            {
              term: 'mentor',
              pos: 'verb',
              depth: 'core',
              meaning: 'Guide and encourage someone less experienced with practical care.',
              example: 'I hope to mentor first-generation college students navigating their first job search.',
            },
            {
              term: 'tangible',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Concrete and visible in real daily life rather than merely theoretical.',
              example: 'Planting shade trees along a concrete school route offers tangible relief every August.',
            },
            {
              term: 'steadily',
              pos: 'adv',
              depth: 'core',
              meaning: 'With patient, dependable persistence over years.',
              example: 'Most civic improvements happen because ordinary residents show up steadily to dull meetings.',
            },
          ],
        },
        {
          theme: 'Humility & Avoiding Grandiosity',
          jaTheme: '等身大の視点と誠実さ',
          items: [
            {
              term: 'do my part',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Contribute honestly to a shared effort without pretending you can fix everything alone.',
              example: 'I cannot solve loneliness nationwide, yet I can do my part on the street where I live.',
            },
            {
              term: 'scale',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The size or scope of an action, from one household to an entire city.',
              example: 'We underestimate small scale because headlines only celebrate million-dollar launches.',
            },
            {
              term: 'dignity',
              pos: 'noun',
              depth: 'core',
              meaning: 'The quiet sense of being respected and valued as a full human being.',
              example: 'Designing clear, welcoming public spaces protects the dignity of older residents.',
            },
            {
              term: 'outlast',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Continue helping or standing long after you have moved on.',
              example: 'I hope to build tools and habits that outlast my own time in the job.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When I was younger, making a difference meant [grand image]; now it looks much closer to [specific local action].',
          note: 'Shows maturing realism without losing genuine idealism.',
        },
        {
          frame: 'The specific gap I keep noticing in daily life is [concrete problem], and one small way I can help is [action].',
          note: 'Pairs keen observation with a plausible, grounded contribution.',
        },
        {
          frame: 'It may never make the evening news, yet for [specific group of people], it changes [real daily experience].',
          note: 'Honors human-scale work with dignity and restraint.',
        },
      ],
      distinctions: [
        {
          pair: 'charity vs. solidarity',
          difference: 'Charity often flows downward from someone with plenty to someone in need; solidarity works side by side as equals addressing a shared community problem.',
        },
        {
          pair: 'impact vs. visibility',
          difference: 'Visibility measures how many people applaud or notice an effort; impact measures whether real lives or conditions genuinely improved, even quietly.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Notice a Real-World Friction',
          prompt: 'What everyday struggle, unfairness, or overlooked gap in your field, neighborhood, or daily life keeps catching your attention?',
        },
        {
          id: 'w2',
          label: 'Match It to Your Actual Skills',
          prompt: 'What real skill, experience, or temperament do you already have (or are actively building) that could help with that specific gap?',
        },
        {
          id: 'w3',
          label: 'Picture One Person Helped',
          prompt: 'Instead of "helping the whole world," picture one concrete person five years from now whose day goes better because of your effort.',
        },
        {
          id: 'w4',
          label: 'What Makes It Sustainable',
          prompt: 'Why does this quiet contribution feel worth doing steadily even if nobody gives you a prize for it?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Making Confusing Systems Clearer',
        text: 'One way I hope to make a difference is by helping people understand confusing everyday paperwork and public information. When my parents first moved to a new city, I watched how stressful ordinary forms for clinics, schools, and utilities became simply because the language was tangled and cold. Even capable adults can feel helpless when instructions are written poorly.\n\nIn my own work as a web designer, I try to use plain words, clean layouts, and clear steps so visitors do not feel lost or talked down to. Outside work, I want to volunteer a few hours a month helping local small businesses or community centers simplify their websites. It is not a famous mission, yet saving a tired parent twenty minutes of confusion is a tangible kind of kindness.',
        craftNote: 'Connects a concrete family memory directly to an everyday professional craft, turning an abstract prompt into a vivid human goal.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Opening the Door Behind Me',
        text: 'At twenty, I imagined making a difference meant launching a sweeping nonprofit or speaking on big stages. Ten years into working in engineering, my hope has shrunk in scale and grown much sharper in focus: I want to be the kind of senior colleague who actively mentors newcomers who did not grow up with industry connections.\n\nI still remember my first six months on the job, terrified to ask basic questions in meetings because everyone else seemed fluent in unspoken rules. One patient manager took thirty minutes every Friday to walk through my code without rushing or sighing, and that single habit altered the whole trajectory of my confidence. Today, pulling up a chair for junior staff, sharing credit publicly, and explaining decisions openly is completely within reach. If three or four people eventually lead their own teams with that same generosity, the ripple effect will easily outlast any single project I ever ship.',
        craftNote: 'Shows how an ambition evolves from grandiose to concrete, grounding the ripple effect in one remembered Friday mentoring habit.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'Tending the Street Where I Actually Live',
        text: 'The trouble with asking how to change "the world" is that the phrase is too vast for human hands; staring at it too long breeds either cynicism or hollow slogans. The difference I actually hope to make lives at neighborhood scale: helping rebuild everyday civic trust on the few blocks I walk every week.\n\nModern cities make it remarkably easy to live inches apart from strangers while sharing nothing except elevator silence. Over the past two years, I started small - showing up steadily to town budget hearings, organizing a quarterly tool-lending evening in our apartment courtyard, and learning the names of the shopkeepers and retirees on my street. None of it looks dramatic on paper. Yet when an ice storm knocked out power for two days last January, residents who had only met over borrowed ladders checked on elderly neighbors with thermoses and spare blankets without waiting for an official announcement.\n\nI harbor no illusion that one courtyard repairs a fractured century. Still, dignity and mutual care are habits practiced locally long before they show up in national headlines. Doing my part steadily on one ordinary street is a quiet wager that small, durable examples travel farther than we expect.',
        craftNote: 'Reframes global idealism into civic locality with a vivid winter-storm detail that demonstrates the unseen payoff of quiet community tending.',
      },
    ],
  },

  // =========================================================================
  // t06-a: Emotional Landscapes & Nuance (6 prompts)
  // =========================================================================

  'c01-011': {
    id: 'c01-011',
    intro: 'Everyone has an emotional weather pattern: a handful of familiar moods that pass through an ordinary week, plus occasional moments when one feeling swells loud enough to fill the entire room. Map your usual emotional climate and zoom in on one unmistakable crest.',
    jaIntro: '誰の心にも、日常的によく訪れる「感情の天気図」と、ある瞬間ふいに大きく波立つ感情があります。普段よく出会う気分の傾向と、とりわけ強く押し寄せたひとつの場面を描いてみましょう。',
    styles: ['Reflective', 'Personal', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Everyday Emotional Climate',
          jaTheme: '普段の心の天気図',
          items: [
            {
              term: 'baseline mood',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The steady, default emotional state you tend to return to on ordinary days.',
              example: 'My baseline mood is a quiet, watchful calm rather than loud cheerfulness.',
            },
            {
              term: 'hum in the background',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Stay faintly present throughout a day without stopping you from functioning.',
              example: 'During busy autumn weeks, a mild impatience tends to hum in the background.',
            },
            {
              term: 'undercurrent',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A subtle emotion moving quietly beneath a calmer surface.',
              example: 'Even on celebratory evenings, I sometimes feel a quiet undercurrent of nostalgia.',
            },
            {
              term: 'restlessness',
              pos: 'noun',
              depth: 'core',
              meaning: 'An unsettled urge to move, change something, or escape stillness.',
              example: 'Sunday afternoons often bring a mild restlessness before the workweek starts.',
            },
            {
              term: 'contentment',
              pos: 'noun',
              depth: 'core',
              meaning: 'Quiet, grounded satisfaction with things as they currently are.',
              example: 'More than excitement, contentment is the feeling I notice most often these days.',
            },
          ],
        },
        {
          theme: 'When a Feeling Surges & Registers Physically',
          jaTheme: '感情が強く押し寄せるときの体感',
          items: [
            {
              term: 'wash over me',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Sweep through your mind and body suddenly and completely.',
              example: 'When the doctor said the test came back clear, relief washed over me so hard my knees felt weak.',
            },
            {
              term: 'knot in my stomach',
              pos: 'idiom',
              depth: 'core',
              meaning: 'A tight physical sensation of dread, worry, or nervous anticipation.',
              example: 'I walked into the unfamiliar auditorium with a stubborn knot in my stomach.',
            },
            {
              term: 'flare up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Rise suddenly and sharply, especially anger, pride, or frustration.',
              example: 'Frustration tends to flare up fastest when I feel talked over in a group.',
            },
            {
              term: 'unmistakable',
              pos: 'adj',
              depth: 'core',
              meaning: 'So clear and intense that it cannot be misread or ignored.',
              example: 'Watching my younger sister walk across the graduation stage brought an unmistakable swell of pride.',
            },
            {
              term: 'viscerally',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Felt directly in the body and gut rather than only as an abstract thought.',
              example: 'I rarely feel awe intellectually; it hits viscerally, right behind the ribs.',
            },
          ],
        },
        {
          theme: 'Observing & Naming Feelings Clearly',
          jaTheme: '感情の波を見つめ、言葉にする',
          items: [
            {
              term: 'ebbs and flows',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Rises and fades naturally in cycles, like ocean tides.',
              example: 'Tracking my mood showed how my anxiety ebbs and flows with sleep and sunlight.',
            },
            {
              term: 'subside',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Gradually grow quieter and less intense after peaking.',
              example: 'Walking three blocks in cool air usually lets sudden irritation subside.',
            },
            {
              term: 'trigger',
              pos: 'verb',
              depth: 'core',
              meaning: 'Set off a strong emotional reaction unexpectedly.',
              example: 'Unfairness toward someone smaller can trigger sharper anger in me than personal insults ever do.',
            },
            {
              term: 'steady',
              pos: 'adj',
              depth: 'core',
              meaning: 'Even-keeled and not swinging wildly from hour to hour.',
              example: 'Most days my emotions feel fairly steady, which made that sudden wave of grief all the stranger.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On an ordinary week, my emotional weather rotates between [emotion A] and [emotion B].',
          note: 'Establishes your everyday baseline concisely before zooming into one standout moment.',
        },
        {
          frame: 'Usually I feel [emotion] at a low hum, yet on [specific day], it arrived in full force.',
          note: 'Bridges general tendency to a vivid single scene cleanly.',
        },
        {
          frame: 'I noticed it in my body before I had a name for it: [physical detail].',
          note: 'Anchors emotion in tangible sensation instead of repeating abstract labels.',
        },
      ],
      distinctions: [
        {
          pair: 'mood vs. emotion',
          difference: 'An emotion is usually a sharper, shorter response tied to a specific event (relief after news, pride at a finish line); a mood is a slower, broader background weather that can last hours without one clear trigger.',
        },
        {
          pair: 'frustrated vs. angry',
          difference: 'Frustrated centers on feeling blocked, stuck, or slowed down by an obstacle; angry carries hotter heat aimed at perceived unfairness, disrespect, or harm.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'Your Everyday Weather',
          prompt: 'Which two or three emotions visit you most frequently during a normal week (curiosity, mild urgency, warmth, impatience, quiet contentment, apprehension)?',
        },
        {
          id: 'w2',
          label: 'Zoom Into One Strong Crest',
          prompt: 'Choose ONE specific day or ten-minute scene when one of those feelings surged far stronger than usual. Where were you, and what set it off?',
        },
        {
          id: 'w3',
          label: 'Somatic Clues',
          prompt: 'How did your body register that emotion (chest tightness, sudden lightness, heat in your cheeks, restlessness in your hands, silence)?',
        },
        {
          id: 'w4',
          label: 'What It Left Behind',
          prompt: 'Once the peak subsided, what did that intense moment clarify about what matters most to you?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Quiet Curiosity and One Afternoon of Relief',
        text: 'During an ordinary week, the emotions I experience most often are curiosity, mild urgency, and quiet contentment. I rarely swing into dramatic highs or lows. Most mornings start with a gentle push to get things done, soften into interest while I work or read, and end fairly peacefully.\n\nOne feeling that hit me far stronger than usual last winter was pure relief. My older brother had been driving home in a heavy snowstorm, and his phone went dead for three hours on a mountain highway. I tried to stay calm while washing dishes, yet a tight knot stayed in my stomach the entire evening. When headlights finally swept across the driveway and he stepped inside carrying his wet coat, relief washed over me so suddenly that I had to sit down on the stairs for a minute just to catch my breath.',
        craftNote: 'Contrasts a calm everyday baseline with one vividly grounded family scene, showing relief physically ("sit down on the stairs") rather than merely naming it.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'A Frequent Hum of Impatience',
        text: 'If I am honest about my emotional habits, impatience and affection probably tie for first place. On workdays, impatience hums in the background like a refrigerator I barely hear until something slows down: a sluggish browser, a meandering meeting, a line at the post office when I am already running late. Usually it stays small and manageable.\n\nTwo summers ago, though, that impatience flared up into something fierce and clarifying. I had spent months revising a community grant proposal, only to have a city office misplace our paperwork the day before the deadline. Standing at the fluorescent counter while a clerk clicked slowly through blank folders, I felt heat climb straight up my neck and my palms press flat against the laminate. For ten seconds I wanted to snap at someone who was only trying to help. Stepping outside onto the hot sidewalk for two minutes let the surge subside. The strength of the reaction surprised me, and afterward I saw why: underneath the irritation sat fear that months of neighbors\' work might vanish over one misplaced sheet.',
        craftNote: 'Captures physical sensations precisely (fluorescent counter, heat up the neck, palms on laminate) and uncovers the deeper feeling hiding beneath impatience.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Quiet Undercurrent of Gratitude',
        text: 'Most of my weeks unfold in muted colors: a watchful focus at my desk, occasional flickers of self-doubt, and an easy domestic warmth in the evenings. Yet the emotion that returns most reliably - often catching me sideways rather than on major holidays - is an abrupt, sharp-edged gratitude. It rarely looks cheerful from the outside. More often, it arrives as a sudden hush.\n\nIt struck hardest one rainy Tuesday in April after a month of worrying about my father\'s recovery from heart surgery. Nothing grand happened that afternoon. He was sitting at our kitchen table peeling a tangerine slowly with hands that still trembled slightly, complaining in his old dry voice that the fruit was sour. Watching the thin orange strips curl onto a paper napkin, I felt gratitude hit viscerally, almost indistinguishable from sorrow, right behind my breastbone. I did not say a word because speaking would have broken the ordinariness of the room.\n\nSince then, I notice how closely my strongest emotions neighbor each other. Gratitude feels sharpest precisely because we know ordinary afternoons do not last forever.',
        craftNote: 'Elevates a familiar emotion ("gratitude") by revealing its unexpected proximity to mortality and hush, anchored in one quiet kitchen image.',
      },
    ],
  },

  'c07-001': {
    id: 'c07-001',
    intro: 'Happiness gets advertised as fireworks and big milestones, yet lived happiness is often quieter, briefer, and strangely ordinary. Notice what actually changes in your body and attention when happiness shows up in your real life.',
    jaIntro: '幸せはしばしば華やかな出来事として語られますが、実際の暮らしの中で感じる幸せは、もっと静かでささやかな手触りかもしれません。自分が本当に笑顔になる瞬間と、幸せの意味を言葉にしてみましょう。',
    styles: ['Personal', 'Reflective', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Quiet vs. Bright Flavors of Happiness',
          jaTheme: '静かな幸福感と弾む喜び',
          items: [
            {
              term: 'ease',
              pos: 'noun',
              depth: 'core',
              meaning: 'A relaxed sense of comfort where nothing feels forced or strained.',
              example: 'For me, happiness feels less like excitement and more like deep ease in my own skin.',
            },
            {
              term: 'lightness',
              pos: 'noun',
              depth: 'core',
              meaning: 'An uncluttered, buoyant feeling in the chest or mind.',
              example: 'Stepping out of the train station into crisp autumn air gave me a sudden lightness.',
            },
            {
              term: 'glow',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A quiet, warm feeling that lingers softly after a good moment ends.',
              example: 'Dinner with old friends leaves a gentle glow that lasts well into the next morning.',
            },
            {
              term: 'unforced',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Happening naturally without effort, posing, or trying to prove anything.',
              example: 'My happiest hours are unforced: a long walk, a shared joke, an open window.',
            },
            {
              term: 'buoyant',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Cheerfully lifted and resilient, as if floating lightly above small worries.',
              example: 'Finishing a stubborn project before noon left me feeling surprisingly buoyant all afternoon.',
            },
          ],
        },
        {
          theme: 'Everyday Sparks & Small Triggers',
          jaTheme: '笑顔を生む身近なきっかけ',
          items: [
            {
              term: 'catch me by surprise',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Arrive unexpectedly when you were not actively looking for it.',
              example: 'The best moments of happiness catch me by surprise in the middle of an ordinary errand.',
            },
            {
              term: 'savor',
              pos: 'verb',
              depth: 'core',
              meaning: 'Pause to taste or appreciate a pleasant moment slowly and fully.',
              example: 'I try to savor the first quiet ten minutes of morning coffee before opening my laptop.',
            },
            {
              term: 'absorbed in',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Completely engaged in an activity so worries fade away.',
              example: 'Being fully absorbed in baking or sketching makes me far happier than chasing luxury.',
            },
            {
              term: 'small mercies',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Modest everyday kindnesses or strokes of good timing that soften a day.',
              example: 'Green traffic lights, warm bread, and a dry seat on the bus are my favorite small mercies.',
            },
          ],
        },
        {
          theme: 'What Happiness Means Over Time',
          jaTheme: '人生における幸せの定義',
          items: [
            {
              term: 'byproduct',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Something good that arrives naturally as a side effect of doing something else worthwhile.',
              example: 'Happiness seems less like a target to chase and more like a byproduct of honest work and care.',
            },
            {
              term: 'make room for',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Protect time or mental openness so something good can actually be noticed.',
              example: 'Slowing my pace on weekends helps me make room for happiness instead of rushing past it.',
            },
            {
              term: 'enough',
              pos: 'noun',
              depth: 'core',
              meaning: 'The grounded feeling that what you currently have is genuinely sufficient.',
              example: 'Recognizing the quiet feeling of enough has made me smile more than any raise ever did.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Gently and without drama or loud display.',
              example: 'Happiness sits quietly in the chest when you stop checking whether anyone else is impressed.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When I was younger, I pictured happiness as [loud or big image]; now it feels much closer to [quiet sensory detail].',
          note: 'Creates a clear contrast between cultural myth and lived truth.',
        },
        {
          frame: 'I know I am genuinely happy when I realize I have gone an hour without [anxious habit].',
          note: 'Defines happiness refreshingly through the absence of strain.',
        },
        {
          frame: 'What makes me smile most reliably is not [grand event], but [small ordinary scene].',
          note: 'Grounds reflection in specific, memorable detail.',
        },
      ],
      distinctions: [
        {
          pair: 'pleasure vs. contentment',
          difference: 'Pleasure is a bright, immediate burst of enjoyment (cold ice cream, a funny film) that fades quickly; contentment is a steadier, quieter sense of wholeness that lingers into ordinary hours.',
        },
        {
          pair: 'contentment vs. complacency',
          difference: 'Contentment appreciates what is genuinely good right now without losing curiosity or care; complacency stops trying, listening, or growing out of comfort or laziness.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'Reject the Poster Version',
          prompt: 'What common picture of happiness (constant smiling, luxury vacations, huge applause) does NOT actually match how happiness feels to you?',
        },
        {
          id: 'w2',
          label: 'The Physical Sensation',
          prompt: 'When genuine happiness arrives, what shifts in your body, breathing, shoulders, or pace of thought?',
        },
        {
          id: 'w3',
          label: 'Three Small Things That Make You Smile',
          prompt: 'List three ordinary, specific details from a real week (a sound, a light, a meal, a person\'s habit) that bring an unforced smile.',
        },
        {
          id: 'w4',
          label: 'Your Provisional Definition',
          prompt: 'Finish this thought in your own honest words: "At this stage of my life, happiness means..."',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Unhurried Mornings and Shared Jokes',
        text: 'For me, happiness feels calm and warm rather than loud. It feels like sitting down with a clear mind, without checking my watch or worrying about what I forgot to do yesterday. When I am truly happy, my shoulders drop, my breathing slows down, and the room feels a little brighter.\n\nSimple things make me smile most reliably: the smell of toasted bread on a cool Saturday morning, a neighbor\'s dog trotting proudly past with a stick, or laughing with my sister until neither of us remembers how the joke started. Earlier in life, I thought happiness waited at the end of big achievements like a degree or a better job. Now I think happiness means having enough margin to savor ordinary days with people I trust.',
        craftNote: 'Expresses a mature shift in how happiness is understood using plain, vivid everyday anchors (toasted bread, a neighbor\'s dog, laughing with a sister).',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'A Sudden Lightness at Five O\'Clock',
        text: 'Happiness rarely announces itself in advance for me; it usually catches me by surprise halfway through an ordinary afternoon. Last Friday, I left the library just after a brief rainstorm had washed the sidewalks dark and clean. Low sunlight slanted under the wet maple leaves, a street musician two blocks away was practicing an upbeat cello riff, and I carried a warm paper bag of roasted chestnuts in my coat pocket. Nothing life-changing had happened that week, yet a sudden lightness lifted right behind my ribs.\n\nThat kind of unforced ease is what happiness feels like in my body: zero urgency, zero urge to be anywhere else, and complete absorption in the five feet right around me. Big milestones bring pride and excitement, of course, yet those feelings burn fast. The happiness I trust most leaves a quieter glow, reminding me that a good life is mostly built out of small mercies we stay awake long enough to notice.',
        craftNote: 'Builds a rich sensory scene (wet sidewalks, slanted sunlight, warm chestnuts) before drawing a clean contrast between bright milestones and lingering ease.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Happiness as a Side Effect',
        text: 'Whenever I try to hunt happiness directly - planning a perfect weekend, buying something shiny, checking my own mood like a thermostat - it slips right out of reach. Monitoring whether I am happy yet turns an afternoon into an inspection. Over the years, I have learned that happiness is almost never a destination; it is a quiet byproduct of paying honest attention to something outside myself.\n\nIn my actual life, it shows up in two distinct shapes. The first is absorption: spending two unbroken hours cooking a slow stew, repairing a bicycle chain, or solving a tricky writing problem until the self-conscious chatter in my head goes silent. The second is unguarded companionship - sitting beside a friend in a noisy diner where neither of us has to perform competence or tidy up our stories.\n\nIf happiness has a single meaning to me now, it is alignment rather than constant cheerfulness. A meaningful life still includes fatigue, grief, and stubborn questions. Happiness is not the erasure of those shadows; it is the grounded sense of enough that makes me smile even in the middle of an imperfect, ordinary Tuesday.',
        craftNote: 'Tests a philosophical paradox (chasing happiness directly defeats it) against two exact human states (absorption and unguarded companionship).',
      },
    ],
  },

  'c07-002': {
    id: 'c07-002',
    intro: 'Excitement is a physical electricity: the mind jumps ahead, time speeds up or stretches strangely, and ordinary preparations suddenly feel charged. Revisit one moment when anticipation or thrill became unmistakable.',
    jaIntro: '高揚感やワクワク感は、思考が先へ走り出し、普段の準備さえ特別に感じさせる身体的なエネルギーです。胸が高鳴ったひとつの出来事と、その瞬間の感覚を鮮やかに思い出してみましょう。',
    styles: ['Personal', 'Descriptive', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'The Electric Rush of Anticipation',
          jaTheme: '胸が高鳴る期待感とエネルギー',
          items: [
            {
              term: 'buzz',
              pos: 'noun',
              depth: 'core',
              meaning: 'A lively, restless current of thrilled energy in your body or in a crowd.',
              example: 'There was an unmistakable buzz in the airport terminal the morning of my first solo trip.',
            },
            {
              term: 'geared up',
              pos: 'adj',
              depth: 'core',
              meaning: 'Mentally energized and eagerly ready for something about to happen.',
              example: 'I was so geared up for opening night that I arrived forty minutes early just to pace the lobby.',
            },
            {
              term: 'electric',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Charged with sharp, vivid excitement that makes every detail stand out.',
              example: 'The five minutes before the house lights dimmed felt almost electric.',
            },
            {
              term: 'could barely sit still',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Felt too thrilled and energized to stay calmly in one spot.',
              example: 'After reading the acceptance email twice, I could barely sit still at my desk.',
            },
            {
              term: 'butterflies in my stomach',
              pos: 'idiom',
              depth: 'core',
              meaning: 'A light, fluttering sensation combining excitement with nervous thrill.',
              example: 'Even as an adult, stepping onto a train to an unfamiliar coast gives me butterflies in my stomach.',
            },
          ],
        },
        {
          theme: 'Time Stretching & Sensory Heightening',
          jaTheme: '時間の伸び縮みと五感の冴え',
          items: [
            {
              term: 'count down the days',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Track the time eagerly while waiting for a major event.',
              example: 'I had been counting down the days to that concert since buying the balcony ticket in March.',
            },
            {
              term: 'lean forward',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Feel pulled physically and mentally toward what is coming next.',
              example: 'Good excitement makes your whole posture lean forward into the morning.',
            },
            {
              term: 'vivid',
              pos: 'adj',
              depth: 'core',
              meaning: 'Unusually bright, sharp, and memorable to the senses.',
              example: 'When anticipation hits, even ordinary train announcements sound sharper and more vivid.',
            },
            {
              term: 'breathless',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Temporarily short of breath from sudden thrill or joyful rush.',
              example: 'Seeing the valley open up from the mountain ridge left our whole group breathless.',
            },
          ],
        },
        {
          theme: 'When Thrill Meets Quiet Meaning',
          jaTheme: '高揚感の奥にある意味',
          items: [
            {
              term: 'pay off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Bring a rewarding result after long patience or hard work.',
              example: 'Excitement tastes sharpest when months of quiet preparation finally pay off.',
            },
            {
              term: 'spark',
              pos: 'verb',
              depth: 'core',
              meaning: 'Ignite sudden enthusiasm, energy, or curiosity.',
              example: 'A single unguarded conversation sparked my excitement to start writing again.',
            },
            {
              term: 'euphoria',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A brief, intense peak of joy and exhilaration.',
              example: 'The euphoria of crossing the finish line lasted an hour before sore legs caught up.',
            },
            {
              term: 'eagerly',
              pos: 'adv',
              depth: 'core',
              meaning: 'With bright, impatient enthusiasm.',
              example: 'I woke ten minutes before my alarm, eagerly checking the clear sky outside.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I knew the excitement had genuinely hit when I caught myself [small physical or restless behavior].',
          note: 'Proves the feeling through a concrete telltale action rather than writing "I was very excited."',
        },
        {
          frame: 'Half the thrill was not the event itself, but the [hours / morning] leading up to it.',
          note: 'Captures the uniquely rich texture of anticipation.',
        },
        {
          frame: 'What made that moment stand out was not just novelty, but [deeper personal reason it mattered].',
          note: 'Deepens a lively scene with reflective weight.',
        },
      ],
      distinctions: [
        {
          pair: 'excited vs. anxious',
          difference: 'Both speed up your pulse and flood the stomach with flutter; excitement leans eagerly toward possibility and gain, while anxiety braces defensively against threat or mistake.',
        },
        {
          pair: 'thrilled vs. relieved',
          difference: 'Thrilled rises brightly above baseline into joyful energy; relieved drops a heavy weight back down to safety after worry.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'Pick One Unmistakable Occasion',
          prompt: 'Choose one concrete memory of excitement - big (a trip, a piece of news, a debut) or unexpectedly small (getting keys to a first apartment, seeing a rare bird, a package arriving).',
        },
        {
          id: 'w2',
          label: 'The Build-Up',
          prompt: 'What happened in the hour or night right before? Did you sleep poorly, pace, talk too fast, or check the clock?',
        },
        {
          id: 'w3',
          label: 'Body & Senses at the Peak',
          prompt: 'Describe how the rush felt physically (hands, voice, chest, heartbeat) and one sensory detail from the room or street that suddenly felt brighter.',
        },
        {
          id: 'w4',
          label: 'Why It Mattered Underneath',
          prompt: 'What made this particular excitement feel earned or memorable long after the buzz faded?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Keys to My First Small Apartment',
        text: 'One of the most excited I have ever felt was the Saturday morning I picked up the keys to my first apartment. It was not a fancy place at all - just a narrow studio on the third floor above a bakery - yet it was the first space completely my own. I had been counting down the days for six weeks and woke up twenty minutes before my alarm.\n\nWhen the rental agent dropped the two silver keys into my palm, a bright buzz went straight through my chest. I could barely sit still on the bus ride over. Unlocking the empty room, smelling fresh paint and faint cinnamon drifting up from downstairs, I walked from wall to wall grinning to myself like a kid. Even eating cold noodles on a cardboard box that evening felt like a celebration.',
        craftNote: 'Grounds excitement in concrete, endearing details (narrow studio, silver keys, cold noodles on a cardboard box) without exaggerating.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Five Minutes Before the Curtain',
        text: 'Two years ago, I saved up for months to see my favorite jazz quartet play in an old timber concert hall across the bay. By the evening of the show, anticipation had turned every ordinary errand sharp and vivid: ironing a clean shirt, hearing rain tap the ferry window, spotting the glowing marquee down a brick side street.\n\nInside the hall, the atmosphere felt electric. Programs rustled across the balcony, someone tuned an upright bass softly behind the side curtain, and butterflies fluttered high in my stomach as if I were the one about to perform. When the house lights dimmed to amber and four silhouettes stepped calmly onto the stage, I caught myself leaning forward with both hands gripping my knees, grinning so wide my cheeks hurt. For two hours, nobody checked a phone, and the room breathed together with every solo. Walking out into the cool night afterward, my mind still hummed like a struck tuning fork.',
        craftNote: 'Uses layered sound and light imagery (rustling programs, upright bass, amber lights, tuning fork) to let the reader feel the hall\'s electricity.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Quiet Thriller of a Working Prototype',
        text: 'People usually associate excitement with travel departures, stadiums, or big announcements, yet the sharpest rush I have felt in recent years happened alone at a cluttered kitchen table at 11:20 p.m. For four frustrating months, I had been trying to build a small interactive map tool for local walking trails, fighting broken code every evening after my day job until half the project felt like stubborn nonsense.\n\nThen, on a rainy Wednesday, I changed three lines, hit refresh, and every trail line snapped cleanly onto the river valley without a single error. The euphoria hit before I even leaned back in my chair. My pulse jumped, my palms went warm, and I stood up pacing the tiny kitchen for five full minutes with nobody awake to tell. I poured a glass of water I forgot to drink and stared back at the glowing screen just to make sure it would not vanish.\n\nWhat made that excitement stay with me was how clean it felt. As adults, we grow weirdly shy about letting ourselves get eagerly worked up, bracing instead for disappointment. That late-night spark reminded me how vital it is to keep chasing problems hard enough to make your heart race when something finally clicks.',
        craftNote: 'Subverts the expected arena of excitement (a quiet 11:20 p.m. breakthrough alone) and reflects honestly on adult guardedness against enthusiasm.',
      },
    ],
  },

  'c07-003': {
    id: 'c07-003',
    intro: 'Disappointment is quieter than grief and less fiery than anger; it feels like air leaking slowly out of a room you had already arranged in your imagination. Study its exact texture, posture, and aftermath.',
    jaIntro: 'がっかりする気持ちは、激しい怒りや深い悲嘆よりも静かで、頭の中で描いていた景色からふっと空気が抜けていくような感覚に似ています。その重さや手触りを、ひとつの出来事とともに丁寧に描いてみましょう。',
    styles: ['Reflective', 'Descriptive', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'The Physical Weight of Being Let Down',
          jaTheme: '失望が身体に落ちるときの感触',
          items: [
            {
              term: 'deflated',
              pos: 'adj',
              depth: 'core',
              meaning: 'Suddenly drained of energy, hope, or enthusiasm, like a punctured balloon.',
              example: 'Reading the polite rejection email left me feeling strangely quiet and deflated.',
            },
            {
              term: 'sinking feeling',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A sudden heavy drop in the stomach when you realize something will not happen.',
              example: 'The moment the announcer cleared his throat, a familiar sinking feeling hit my stomach.',
            },
            {
              term: 'hollow',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Empty and slightly echoey inside after expecting warmth or success.',
              example: 'Returning to an empty kitchen after a canceled trip felt faintly hollow.',
            },
            {
              term: 'dull ache',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A low, muted heaviness rather than a sharp, dramatic pain.',
              example: 'Disappointment rarely stabs; it sits behind the collarbone like a dull ache.',
            },
          ],
        },
        {
          theme: 'When Expectations Collide With Reality',
          jaTheme: '期待と現実の落差',
          items: [
            {
              term: 'build up in my head',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Imagine an upcoming event so vividly that reality struggles to match it.',
              example: 'I had built the reunion up in my head for months, which made the rushed ninety minutes sting.',
            },
            {
              term: 'fall flat',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Fail to produce the warmth, excitement, or outcome you hoped for.',
              example: 'After weeks of careful cooking notes, the big holiday dinner fell flat when everyone stayed tense.',
            },
            {
              term: 'letdown',
              pos: 'noun',
              depth: 'core',
              meaning: 'A disappointing outcome that fails to meet hope or promise.',
              example: 'The hardest part of the letdown was putting away the clothes I had already packed.',
            },
            {
              term: 'anticlimax',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An unexpectedly ordinary or underwhelming ending after long buildup.',
              example: 'Seeing the famous landmark buried under gray scaffolding felt like a comic anticlimax.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Without making a scene, often folded inward.',
              example: 'Instead of arguing, I folded the letter quietly and put the kettle on.',
            },
          ],
        },
        {
          theme: 'Absorbing the Blow & Re-Adjusting',
          jaTheme: '気持ちを受け止め、立て直す',
          items: [
            {
              term: 'brush it off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Pretend a disappointment barely touched you so you can move on quickly.',
              example: 'I tried to brush it off with a joke, though the sting stayed with me until Thursday.',
            },
            {
              term: 'recalibrate',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Gently adjust your hopes and plans to match reality.',
              example: 'Give disappointment twenty-four hours of honesty, and it becomes much easier to recalibrate.',
            },
            {
              term: 'take it in stride',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Accept a setback calmly without letting it derail your larger path.',
              example: 'Watching my colleague take a lost pitch in stride taught me how to handle bad news cleanly.',
            },
            {
              term: 'unvarnished',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Plain and honest without forced silver linings.',
              example: 'Allowing disappointment to stay unvarnished for one evening helps it pass faster.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'For me, disappointment does not look dramatic; it looks like [small quiet gesture or physical detail].',
          note: 'Invites observational originality instead of melodramatic clichés.',
        },
        {
          frame: 'What stung most was not losing [outcome], but quietly dismantling [imagined plan].',
          note: 'Captures the psychological core of disappointment: un-imagining a future you already pictured.',
        },
        {
          frame: 'Once I stopped rushing to force a bright side, the feeling [shifted / softened / clarified].',
          note: 'Reflects emotional maturity without fake optimism.',
        },
      ],
      distinctions: [
        {
          pair: 'disappointed vs. bitter',
          difference: 'Disappointed feels the honest heaviness of an unmet hope while remaining open; bitter hardens that pain into lasting resentment and cynicism toward future chances.',
        },
        {
          pair: 'disappointment vs. regret',
          difference: 'Disappointment reacts to an outcome falling short of expectation (whether your fault or not); regret looks backward with sorrow at a choice you personally made or failed to make.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'The Shape & Temperature',
          prompt: 'If disappointment were a physical sensation, weather, or change in a room, what would it feel like to you (heavy air, sudden quiet, cold tea, slowing footsteps)?',
        },
        {
          id: 'w2',
          label: 'One Specific Letdown',
          prompt: 'Recall one concrete occasion when something you hoped for fell through or fell flat - a job, a trip, a friendship, or a long-awaited event.',
        },
        {
          id: 'w3',
          label: 'The Tiny Detail That Made It Real',
          prompt: 'What small action right afterward (unpacking a bag, deleting a calendar note, closing a tab, washing dishes silently) brought the feeling home?',
        },
        {
          id: 'w4',
          label: 'How You Move Through It',
          prompt: 'Do you tend to brush disappointment off too quickly with jokes, or let yourself sit with the quiet letdown before recalibrating?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Reflective',
        title: 'Unpacking a Suitcase That Never Left',
        text: 'For me, disappointment rarely looks loud or tearful. It feels like sudden quiet in the chest, as if the energy slowly drains out of my arms and legs. My posture drops slightly, and ordinary tasks like making dinner suddenly feel heavier than they did an hour earlier.\n\nI felt that exact sinking feeling last autumn when a long-planned hiking trip with two old college friends fell through the night before we were supposed to leave. One friend came down with the flu, the weather turned icy, and canceling was the only sensible choice. Nobody was to blame, which somehow made it harder to complain. The moment it truly hit me was standing in my hallway unpacking clean wool socks and a thermos I had already set by the door. Still, admitting the letdown honestly helped; by Sunday afternoon, I stopped sulking and made plans for a quiet walk nearby.',
        craftNote: 'Turns a gentle, blameless letdown into a sharp image (unpacking wool socks by the door) while keeping every sentence clean and natural.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'The Quiet Air After "We Chose Another Candidate"',
        text: 'Disappointment has a very specific sound in my apartment: the soft click of my laptop lid closing, followed by the hum of the refrigerator suddenly seeming twice as loud. Last spring, I went through four rounds of interviews for a design role I had quietly built up in my head for weeks. I had already pictured my commute, the coffee shop across from their studio, and the projects I hoped to pitch.\n\nWhen the polite three-paragraph rejection arrived on a Thursday afternoon, anger never showed up at all. Instead, a hollow, deflated stillness settled behind my ribs. I walked into the kitchen, rinsed a mug that was already clean, and stared out at a gray patch of roof for five minutes. Friends immediately offered cheerful lines about "better doors opening," and I smiled to be polite, even though what I actually needed was one unvarnished evening to let the imagined future dissolve. Only after that quiet night could I recalibrate and open the job board again.',
        craftNote: 'Captures the sensory silence of a letdown (closing a laptop lid, rinsing an already clean mug) and articulates why premature cheerfulness can feel jarring.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Dismantling an Imagined Room',
        text: 'Disappointment is an oddly architectural emotion. Before a single word of bad news arrives, hope has already moved furniture into a future room: arranged the chairs, hung light along the walls, rehearsed the conversations waiting there. When the reality falls short, the ache is not merely losing an outcome; it is the quiet, unglamorous labor of carrying all that imaginary furniture back out into the hallway.\n\nI felt this most sharply revisiting the coastal town of my childhood summers. For twenty years I had carried its blue-shuttered bakery, salty wind, and unhurried main street intact inside my memory. Stepping off the regional bus in July, I found two chain pharmacies, sun-bleached parking asphalt, and traffic backing up past the pier. Nothing tragic had happened. The town had simply aged into an ordinary Tuesday while my expectation stayed frozen at age nine.\n\nSitting on a low concrete wall with a paper cup of lukewarm coffee, I felt that dull, unmistakable anticlimax settle gently without turning bitter. Disappointment, I realized, is simply the proof that we cared enough to picture something generously. If you can sit beside the letdown without slamming the door on hoping next time, it passes through cleanly, leaving the air a little cooler and truer than before.',
        craftNote: 'Sustains an exact opening metaphor ("architectural emotion") and pairs it with a crisp return-home vignette that honors hope without sentimentality.',
      },
    ],
  },

  'x05-001': {
    id: 'x05-001',
    intro: 'Adult emotional life rarely arrives in pure primary colors. Often two opposing feelings occupy the exact same minute - relief tangled with guilt, pride brushing against grief, excitement shadowed by homesickness. Describe how both held their ground together.',
    jaIntro: '大人の感情は単色で訪れることばかりではありません。安堵と罪悪感、誇りと寂しさのように、相反するふたつの気持ちが同時に胸に居座る瞬間があります。両者がどう共存していたかを丁寧に描き出してみましょう。',
    styles: ['Reflective', 'Literary', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'When Two Feelings Overlap',
          jaTheme: '相反する感情が重なる瞬間',
          items: [
            {
              term: 'bittersweet',
              pos: 'adj',
              depth: 'core',
              meaning: 'Carrying gentle happiness and quiet sorrow at the very same time.',
              example: 'Packing up my daughter\'s dorm room boxes was the purest definition of bittersweet.',
            },
            {
              term: 'tangled with',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Intertwined closely with another feeling so the two cannot be pulled apart cleanly.',
              example: 'My relief at leaving that stressful job stayed tangled with guilt toward the teammates I left behind.',
            },
            {
              term: 'edged with',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Bordered lightly by a contrasting emotion that alters its flavor.',
              example: 'Every fresh beginning I have ever loved arrived edged with quiet grief for what ended.',
            },
            {
              term: 'coexist',
              pos: 'verb',
              depth: 'core',
              meaning: 'Exist side by side in the same moment without canceling each other out.',
              example: 'I used to think gratitude and exhaustion could not coexist, until my first year of caregiving.',
            },
            {
              term: 'ambivalence',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Holding genuine positive and negative feelings toward the same person or change at once.',
              example: 'Allowing room for ambivalence felt far more honest than forcing myself to feel purely thrilled.',
            },
          ],
        },
        {
          theme: 'Refusing to Flatten Complexity',
          jaTheme: '複雑な心境を単純化しない言葉',
          items: [
            {
              term: 'cancel out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Erase or undo the effect of an opposite feeling.',
              example: 'Missing my hometown did not cancel out how glad I was to start fresh abroad.',
            },
            {
              term: 'sharpen',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Make another feeling clearer or more vivid through contrast.',
              example: 'Knowing how brief the visit was only sharpened the warmth around the dinner table.',
            },
            {
              term: 'pull in opposite directions',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Create inner tension by drawing your heart toward two competing truths.',
              example: 'Pride for my friend\'s move overseas and sadness for myself pulled in opposite directions all evening.',
            },
            {
              term: 'simultaneously',
              pos: 'adv',
              depth: 'core',
              meaning: 'Happening at the exact same instant.',
              example: 'I felt simultaneously lighter and unexpectedly tearful as I handed back my office badge.',
            },
          ],
        },
        {
          theme: 'Holding Tension With Grace',
          jaTheme: '揺らぎのまま抱えておく姿勢',
          items: [
            {
              term: 'make peace with',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Accept a complex truth calmly rather than fighting it.',
              example: 'Eventually I made peace with loving a city while still missing the quiet hills I grew up near.',
            },
            {
              term: 'chord',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Multiple distinct notes sounding together at once, used figuratively for blended feelings.',
              example: 'That farewell dinner sounded like a minor chord: warm laughter vibrating right beside unspoken loss.',
            },
            {
              term: 'unfinished',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Left gently open rather than tied up in a neat emotional bow.',
              example: 'Some of the truest milestones feel slightly unfinished even while we celebrate them.',
            },
            {
              term: 'hold space for',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Allow an uncomfortable or mixed emotion to stay present without rushing it away.',
              example: 'Holding space for both pride and ache felt truer than pretending I was only celebrating.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On paper, I was supposed to feel purely [expected emotion], yet right beside it sat [contrasting emotion].',
          note: 'Sets up the collision between social script and honest lived feeling.',
        },
        {
          frame: 'The two feelings did not cancel each other out; instead, [emotion A] made [emotion B] even sharper.',
          note: 'Articulates how emotional contrast creates depth rather than contradiction.',
        },
        {
          frame: 'Looking back, I see that both emotions belonged to the same truth: [unifying insight].',
          note: 'Resolves the reflection without erasing the tension.',
        },
      ],
      distinctions: [
        {
          pair: 'bittersweet vs. nostalgic',
          difference: 'Nostalgic looks backward with warm longing toward a past era; bittersweet happens right inside a live turning point where gain and loss arrive in the exact same breath.',
        },
        {
          pair: 'ambivalent vs. indifferent',
          difference: 'Indifferent means caring very little either way; ambivalent means caring deeply in two opposing directions at once.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'Name the Exact Pair',
          prompt: 'Which two contrasting emotions collided in one moment (e.g., relief + guilt, pride + loneliness, freedom + grief, joy + fear)?',
        },
        {
          id: 'w2',
          label: 'The Scene Where Both Arrived',
          prompt: 'Anchor the moment in a specific place and hour: what event, farewell, milestone, or ending brought both feelings into the room?',
        },
        {
          id: 'w3',
          label: 'How They Interacted',
          prompt: 'Did you try to push one away so you could feel the "proper" emotion? How did the two feelings actually sit side by side in your body?',
        },
        {
          id: 'w4',
          label: 'The Common Root',
          prompt: 'What shared care, love, or value underneath explains why both contrasting emotions had to show up together?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Leaving a Job I Had Outgrown',
        text: 'The clearest bittersweet moment I remember happened on my last afternoon at a small bakery where I had worked for four years. I was leaving for a full-time office role with better hours and steady benefits, and on paper I was supposed to feel pure excitement. I really was proud of making that leap.\n\nYet as I untied my flour-dusted apron and listened to my coworkers joking beside the ovens, a heavy sadness sat right beside the excitement. I was going to miss their terrible morning playlists, the smell of warm rye loaves at six o\'clock, and how easy it felt to belong there. Walking to the bus stop carrying a cardboard box of pastries they packed for me, I felt excited and homesick at the exact same minute. Neither feeling canceled the other out; both just proved how much those four years had mattered.',
        craftNote: 'Captures a relatable everyday transition through sensory objects (flour-dusted apron, cardboard box of pastries) in warm, unhurried prose.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Relief Tangled With Guilt',
        text: 'When my family finally moved my grandfather into an assisted-living residence after two exhausting years of caring for him at home, two emotions collided inside me before we even left the parking lot: deep relief, tangled tightly with sharp guilt.\n\nThe relief arrived first in my body. For months, every phone ring after nine at night had spiked my pulse, and my mother\'s shoulders looked permanently braced. Seeing him settled in a sunlit room with trained nurses down the hall let me exhale for the first time in a year. Immediately behind that breath came the guilt - a quiet voice accusing me of feeling glad to step back from someone who had carried me on his shoulders when I was five.\n\nDriving home in silence with my mom, I realized the ambivalence did not mean we loved him less. Relief and guilt were pulled in opposite directions by the exact same devotion: wanting him safe, and grieving that our own hands were no longer enough to keep him that way.',
        craftNote: 'Handles a delicate adult family dilemma with candid restraint, tracing both feelings back to one shared root of love.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'The Minor Chord at the Airport Gate',
        text: 'My closest friend moved to Lisbon three autumns ago to take the architectural fellowship she had chased for half a decade. All week before her flight, I played my part well: helping tape shipping boxes, toasting her courage over cheap ramen, insisting she had outgrown our rain-soaked city anyway. Everything I said was true, yet the moment she turned at the security line and lifted one hand with her boarding pass tucked between her fingers, pride and quiet grief struck like two notes of a single chord.\n\nI was genuinely thrilled watching someone I admire step into a wider room; I would not have shrunk her life by an inch to keep her close. Simultaneously, I felt the sudden, selfish arithmetic of what I was losing: spontaneous Tuesday walks, the shorthand of ten shared years, the rare comfort of someone who knows your parents\' voices and your worst jokes without explanation. What surprised me was how cleanly those two truths coexisted once I stopped trying to tidy them up. Joy did not dilute the ache, and the ache did not sour the joy.\n\nStanding by the departure glass as her plane taxied into the fog, I understood that bittersweetness is not a flaw in celebration. It is simply the honest price of loving people whose lives are brave enough to keep moving.',
        craftNote: 'Uses an exact musical image ("two notes of a single chord") and balances selfless pride against honest everyday loss without cliché.',
      },
    ],
  },

  'x05-002': {
    id: 'x05-002',
    intro: 'Envy rarely feels noble, which is why most of us quickly disguise it as criticism or brush it away in embarrassment. Yet if you hold comparison up to calm light, it often acts like an unusually honest compass pointing straight at an unspoken wish.',
    jaIntro: '嫉妬や人との比較は居心地が悪く、つい見て見ぬふりをしたり相手を批判して隠したりしがちです。けれどそのチクリとした痛みの奥には、自分が本当は望んでいるものや基準が驚くほど正直に映し出されています。',
    styles: ['Reflective', 'Analytical', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'The Quiet Sting of Comparison',
          jaTheme: '比べてしまう瞬間のチクリとした痛み',
          items: [
            {
              term: 'twinge of envy',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A brief, sharp pinch of jealousy that catches you off guard.',
              example: 'Seeing a college friend publish her first book gave me a sudden twinge of envy beside real pride.',
            },
            {
              term: 'measure myself against',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Judge your own progress by holding it directly beside someone else\'s path.',
              example: 'Scrolling career updates late at night tempts me to measure myself against people running a different race.',
            },
            {
              term: 'behind schedule',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Feeling late compared to an invisible social timeline for adulthood.',
              example: 'Wedding invitations in my thirties used to whisper that I was somehow behind schedule.',
            },
            {
              term: 'petty',
              pos: 'adj',
              depth: 'core',
              meaning: 'Small-minded or stingy in spirit, something we dislike catching in ourselves.',
              example: 'I felt immediately petty for noticing the size of my cousin\'s sunlit studio instead of congratulating him.',
            },
          ],
        },
        {
          theme: 'Reading the Signal Underneath',
          jaTheme: '嫉妬の奥にある本音を読み解く',
          items: [
            {
              term: 'unspoken wish',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A quiet desire you have not openly admitted even to yourself.',
              example: 'My envy of her sabbatical pointed straight at an unspoken wish to pause and rethink my own work.',
            },
            {
              term: 'diagnostic',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Useful as a clue that reveals an underlying cause or hidden need.',
              example: 'Once the embarrassment fades, envy can be strangely diagnostic about what I have been neglecting.',
            },
            {
              term: 'highlight reel',
              pos: 'noun',
              depth: 'core',
              meaning: 'The edited public best moments of someone\'s life, hiding ordinary struggles.',
              example: 'Comparison turns unfair the second we pit our private doubts against a stranger\'s highlight reel.',
            },
            {
              term: 'borrowed standard',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A measure of success picked up from society or peers that may not actually fit you.',
              example: 'Half my restlessness came from chasing a borrowed standard I never actually chose.',
            },
            {
              term: 'underneath',
              pos: 'adv',
              depth: 'core',
              meaning: 'Hidden below an immediate surface reaction.',
              example: 'Underneath the sour mood sat plain fear that I had played it too safe.',
            },
          ],
        },
        {
          theme: 'Turning Envy Into Honest Direction',
          jaTheme: '比較を健全な指針へ変える',
          items: [
            {
              term: 'take the sting out of',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Soften the hurt or shame of a feeling by looking at it honestly.',
              example: 'Naming what I actually wanted took the sting out of watching someone else achieve it first.',
            },
            {
              term: 'trade places with',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Accept someone else\'s entire life, including all their hidden pressures, not just one prize.',
              example: 'Asking whether I would truly trade places with them usually cures envy in thirty seconds.',
            },
            {
              term: 'admiration',
              pos: 'noun',
              depth: 'core',
              meaning: 'Generous respect for another person\'s effort or gift without resentment.',
              example: 'Curiosity often turns sharp envy back into clean admiration.',
            },
            {
              term: 'reclaim',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Take back ownership of a neglected hope or personal pace.',
              example: 'That awkward afternoon finally pushed me to reclaim two hours every week for painting.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When I heard about [other person\'s milestone], I smiled and congratulated them, yet inside I felt [honest sting].',
          note: 'Opens with candor that immediately earns the reader\'s trust.',
        },
        {
          frame: 'Looking past the embarrassment, I realized I did not actually want [their exact thing]; I wanted [deeper underlying wish].',
          note: 'Performs the exact psychological peeling-back the prompt invites.',
        },
        {
          frame: 'Treated as information rather than a moral failure, that comparison showed me [concrete next step].',
          note: 'Transforms an uncomfortable feeling into clear self-knowledge.',
        },
      ],
      distinctions: [
        {
          pair: 'envy vs. jealousy',
          difference: 'Envy wants a quality, success, or freedom that someone else has ("I envy her calm confidence"); jealousy fears losing something or someone you already hold to a rival.',
        },
        {
          pair: 'envy vs. emulation',
          difference: 'Envy shrinks into resentment or wishes the other person had less; emulation notices what shines in someone else and lets it fuel your own honest effort.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'The Trigger Moment',
          prompt: 'Recall one specific time comparison stung you (a friend\'s announcement, a coworker\'s ease, a stranger\'s lifestyle). What caught your eye first?',
        },
        {
          id: 'w2',
          label: 'Peel Back the Surface',
          prompt: 'Skip self-scolding for a second. Look beneath the sting: what exact wish, neglected dream, or fear of being "behind" was hiding underneath?',
        },
        {
          id: 'w3',
          label: 'The Whole-Life Test',
          prompt: 'If you actually had to trade places completely - taking their stress, sacrifices, and hidden burdens along with their achievement - would you still want it?',
        },
        {
          id: 'w4',
          label: 'What the Mirror Taught You',
          prompt: 'What useful truth about your own standards or next step did that uncomfortable moment leave behind?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'The Quiet Pinch Over a Friend\'s Sabbatical',
        text: 'Last spring, an old coworker sent a photo from a small coastal town in Portugal where she had taken three months off to study ceramics and read. I wrote back right away to say how happy I was for her, and I truly meant it. Still, after putting down my phone, I felt a sharp twinge of envy that surprised me.\n\nAt first I felt petty and tried to ignore the feeling. Later that evening, though, I asked myself what had actually stung. I do not even want to make pottery, and I would not want to leave my current team. What I envied was her permission to pause without apologizing. Beneath the comparison sat an unspoken wish of my own: I had not taken a full week away from email in nearly three years. Seeing that clearly took the sting away, and the next morning I finally requested ten real vacation days in October.',
        craftNote: 'Peels back a relatable moment of envy cleanly, showing that the real target was not ceramics at all, but unguarded rest.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Borrowed Standards and Selective Envy',
        text: 'What fascinates me about envy is how weirdly selective it is. I never feel a trace of comparison toward Olympic swimmers, concert pianists, or software founders; their lives feel too distant to register. The sting only strikes when someone roughly my age, with a similar background, achieves something I told myself I did not really care about. That happened last fall when a college classmate bought an old brick house with a backyard garden while I was still renewing a lease on a fourth-floor walk-up.\n\nExamining that sour afternoon analytically revealed two separate layers. Part of it was a borrowed standard: measuring myself against an invisible checklist of adulthood that treats homeownership as proof of seriousness. Underneath that, though, sat a truer clue. I did not secretly crave lawn maintenance or mortgage paperwork; I craved a sense of permanence and space to invite friends over for loud dinners. Once I separated the borrowed timeline from my actual longing, envy turned back into clear information about what to prioritize next.',
        craftNote: 'Uses an astute psychological observation (we envy peers, not distant icons) to dissect borrowed standards versus genuine longing.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Reading Envy Like a Compass',
        text: 'A few winters ago, I sat in a warm neighborhood bookstore listening to an acquaintance read from his debut collection of essays. His prose was spare, funny, and exact, and the small crowd leaned in with unmistakable affection. I clapped warmly at the end, bought a signed copy, and walked ten blocks home in freezing air carrying a tight, unpleasant burn behind my ribs that I was deeply ashamed to name.\n\nMy first instinct was to soften the sting with small-minded edits: telling myself he had fewer family obligations, better connections, luckier timing. Halfway across the river bridge, I caught myself doing it and stopped. Envy is ugly when you hide it, yet remarkably diagnostic when you hold it still. I was not angry at his success; I was confronting my own stalled manuscript sitting untouched in a folder for fourteen months because I had been too afraid of writing an imperfect first draft.\n\nIf you ask honestly whether you want to trade places with someone, the answer is usually no. Yet the exact piece that pinches is almost always a neglected part of your own life tapping on the glass. That cold walk home was humbling, and by Saturday morning, I had opened the folder again.',
        craftNote: 'Traces the inner temptation toward petty excuses with razor-sharp honesty before converting shame into creative action.',
      },
    ],
  },

  // =========================================================================
  // t06-b: Stress, Anxiety & Emotional Care (4 prompts)
  // =========================================================================

  'c01-016': {
    id: 'c01-016',
    intro: 'Empty cheerleading rarely comforts a tired adult, yet a quiet, truthful note written as if to a dear friend can loosen a knot immediately. Skip fake slogans and write the exact grounded words you genuinely need to hear today.',
    jaIntro: '空疎な励ましはかえって心に響かないものですが、親しい友人に語りかけるような誠実な言葉は、こわばった肩の力をふっと抜いてくれます。今の自分が本当に受け取りたい言葉を手紙のように綴ってみましょう。',
    styles: ['Personal', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Warm, Grounded Self-Compassion',
          jaTheme: '押しつけがましくない労わりの言葉',
          items: [
            {
              term: 'cut yourself some slack',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Ease up on harsh self-criticism and allow room for human limits.',
              example: 'You carried two heavy projects while fighting a cold; cut yourself some slack tonight.',
            },
            {
              term: 'give yourself credit',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Acknowledge quiet effort and endurance that nobody else may have seen.',
              example: 'Give yourself credit for showing up steadily even when motivation disappeared.',
            },
            {
              term: 'gentle',
              pos: 'adj',
              depth: 'core',
              meaning: 'Kind, calm, and unhurried rather than demanding or severe.',
              example: 'A gentle voice gets me back on my feet much faster than scolding ever does.',
            },
            {
              term: 'reassurance',
              pos: 'noun',
              depth: 'core',
              meaning: 'Calm words that restore steadiness when doubt or fatigue hits.',
              example: 'Sometimes you do not need a new plan; you just need plain reassurance that tonight is enough.',
            },
          ],
        },
        {
          theme: 'Stepping Out of Urgency & Pressure',
          jaTheme: '焦りや完璧主義をゆるめる言い回し',
          items: [
            {
              term: 'all at once',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Trying to resolve every future question in a single sitting.',
              example: 'You do not have to solve the whole next year all at once.',
            },
            {
              term: 'set down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Put away a worry or task temporarily so your hands and mind can rest.',
              example: 'Set down the mental to-do list until morning; it will still be waiting safely at eight.',
            },
            {
              term: 'unclench',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Release tight physical tension held in the jaw, hands, or stomach.',
              example: 'Pause for ten seconds, unclench your jaw, and let your shoulders drop.',
            },
            {
              term: 'season',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A temporary stretch of life with its own pace and demands rather than a permanent state.',
              example: 'This heavy stretch is a season, not a life sentence.',
            },
            {
              term: 'slowly',
              pos: 'adv',
              depth: 'core',
              meaning: 'At an honest human pace without forcing speed.',
              example: 'Real progress almost always arrives slowly, disguised as dull ordinary afternoons.',
            },
          ],
        },
        {
          theme: 'Quiet Encouragement & Endurance',
          jaTheme: '静かな信頼と前を向く力',
          items: [
            {
              term: 'make it through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Endure and emerge on the other side of a demanding period.',
              example: 'Remember how many weeks looked impossible before you calmly made it through them.',
            },
            {
              term: 'good enough for today',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An honest, humane stopping point that prevents perfectionist exhaustion.',
              example: 'Half an hour of focused effort and a warm dinner are good enough for today.',
            },
            {
              term: 'find your footing',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Regain balance and confidence after a shake-up or transition.',
              example: 'Every new chapter feels wobbly at first; give yourself a few months to find your footing.',
            },
            {
              term: 'sturdy',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Quietly strong and able to withstand rough weather without breaking.',
              example: 'You are far sturdier than your anxious midnight thoughts give you credit for.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Right now, it feels like [current pressure], yet the quieter truth is [grounding reality].',
          note: 'Acknowledges difficulty honestly before offering calm perspective.',
        },
        {
          frame: 'You do not have to [impossible standard] tonight; it is enough to [one small kind step].',
          note: 'Replaces perfectionism with a concrete, breathable permission.',
        },
        {
          frame: 'Look back at [past rough stretch]: you did not have all the answers then either, and still you [survived / learned].',
          note: 'Uses personal history rather than generic platitudes to build believable comfort.',
        },
      ],
      distinctions: [
        {
          pair: 'self-compassion vs. self-pity',
          difference: 'Self-compassion acknowledges real fatigue kindly while keeping clear perspective and responsibility; self-pity turns inward in helplessness and magnifies unfairness.',
        },
        {
          pair: 'encouragement vs. toxic positivity',
          difference: 'Encouragement names the real weight you are carrying and trusts your ability to move through it; toxic positivity brushes away genuine pain with forced "just smile" slogans.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'Name What Is Heavy Right Now',
          prompt: 'Before writing comfort, be specific: what fatigue, uncertainty, self-criticism, or transition is actually weighing on you this week?',
        },
        {
          id: 'w2',
          label: 'The Friend Translation',
          prompt: 'Imagine your closest friend walked into your kitchen carrying this exact week on their shoulders. What plain, honest sentence would you say first?',
        },
        {
          id: 'w3',
          label: 'One Permission You Need',
          prompt: 'What unrealistic expectation can you explicitly give yourself permission to set down tonight?',
        },
        {
          id: 'w4',
          label: 'A Quiet Anchor for Tomorrow',
          prompt: 'End your note with one realistic, sturdy reminder about your own past resilience or one gentle thing waiting tomorrow.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'You Can Stop Running for Tonight',
        text: 'Hey - take a slow breath and unclench your shoulders. You have spent the entire week rushing from one deadline to the next, answering messages on the train, and blaming yourself for every small task still left on the list. Please cut yourself some slack tonight.\n\nYou do not have to finish every open question before Sunday. Look at what you actually handled this month: you helped your mom sort out her clinic paperwork, kept up with work during a busy season, and stayed kind to coworkers even when you were tired. Make yourself a simple warm meal, wash one bowl, and go to bed on time. Tomorrow will look much clearer after eight hours of real sleep. What you did today is good enough.',
        craftNote: 'Speaks directly in second person with warm conversational rhythm, grounding comfort in concrete small accomplishments rather than vague slogans.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'A Note for the Middle of a Transition',
        text: 'I know how awkward this in-between stretch feels. Moving into a new role and a new city at the same time means almost nothing runs on autopilot yet: every grocery trip takes twice as long, every meeting requires extra concentration, and by seven o\'clock your brain feels wrung dry. It makes complete sense that you feel wobbly right now.\n\nPlease stop treating normal clumsiness like proof that you made the wrong decision. Think back four years ago when you started your last chapter; you felt just as unsure for the first three months, and then slowly you found your footing, made friends who felt like family, and learned the job inside out. Give yourself credit for choosing growth over staying bored and comfortable. Set down the urge to feel settled overnight. You are right on schedule for a beginner, and you are far sturdier than you feel on a rainy Tuesday evening.',
        craftNote: 'Uses an empathetic second-person voice ("it makes complete sense") paired with concrete past evidence to normalize transition fatigue.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Do Not Mistake Fatigue for Truth',
        text: 'First, remember the quiet rule you keep forgetting whenever November gets dark: do not trust the verdicts your mind delivers after nine o\'clock on an exhausted evening. Fatigue has a talent for impersonating honesty. It takes two unfinished projects and a minor misunderstanding and arranges them into a grand story about falling behind in life.\n\nLook instead at the plain, unedited facts. You are moving through a demanding season without abandoning your integrity or your care for the people who count on you. Slow progress is still real movement, even when nobody applauds the middle miles. You do not need a dramatic burst of courage tomorrow, nor do you need to map out the next five years before breakfast. All you need is the next honest hour: drink a glass of water, answer the one message you have been avoiding, and step outside long enough to feel cool air on your face.\n\nYou have walked through fog before without knowing where the curb lay five yards ahead, and somehow the ground always met your feet. Let tonight be quiet. Let unfinished things remain unfinished until morning. You are allowed to rest before the work is perfect.',
        craftNote: 'Opens with an arresting aphorism ("Fatigue has a talent for impersonating honesty") and weaves grounded physical advice into luminous, unsentimental encouragement.',
      },
    ],
  },

  'c07-007': {
    id: 'c07-007',
    intro: 'Caring for mental health is rarely one dramatic rescue; it is mostly recognizing your early warning signs of depletion and returning to steady habits, honest boundaries, and trustworthy people during heavier stretches.',
    jaIntro: '心の健康を守ることは、特別な対処法よりも「疲れが溜まり始めたサイン」に早めに気づき、日々の小さな習慣や境界線、頼れる人とのつながりへ立ち返ることにあります。自分なりの整え方を振り返ってみましょう。',
    styles: ['Personal', 'Reflective', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Spotting Early Warning Signs',
          jaTheme: '心の消耗に早めに気づくサイン',
          items: [
            {
              term: 'running on empty',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Continuing to work or socialize with almost zero emotional or physical energy left.',
              example: 'When I start resenting texts from close friends, I know I have been running on empty too long.',
            },
            {
              term: 'frayed',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Worn thin at the edges emotionally, making small annoyances feel sharp.',
              example: 'Three crowded weeks without a quiet morning always leave my nerves frayed.',
            },
            {
              term: 'early warning sign',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A small behavioral shift that signals stress or low mood before burnout arrives.',
              example: 'Skipping lunch and letting dishes pile up is my clearest early warning sign.',
            },
            {
              term: 'withdraw',
              pos: 'verb',
              depth: 'core',
              meaning: 'Pull back from friends, hobbies, or conversation when overwhelmed.',
              example: 'During rough stretches, my first unhealthy instinct is to withdraw and stop replying.',
            },
          ],
        },
        {
          theme: 'Preventive Care & Daily Anchors',
          jaTheme: '心を支える日々の土台とケア',
          items: [
            {
              term: 'protective habit',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A small routine that steadily shields your mood before trouble spikes.',
              example: 'Getting twenty minutes of morning daylight has become my most reliable protective habit.',
            },
            {
              term: 'check in with',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Pause honestly to ask how you or someone close to you is truly doing.',
              example: 'Every Sunday evening, I check in with myself on paper so small worries do not snowball.',
            },
            {
              term: 'set boundaries',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Define clear, respectful limits around time, energy, and availability.',
              example: 'Learning to set boundaries around weekend work did more for my mental health than any app.',
            },
            {
              term: 'low-stakes',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Carrying no pressure to perform, impress, or achieve a result.',
              example: 'During a heavy month, low-stakes time with a friend - just walking or sharing tea - helps most.',
            },
            {
              term: 'steadily',
              pos: 'adv',
              depth: 'core',
              meaning: 'In a consistent, unhurried routine rather than only during crises.',
              example: 'Mental care works best when practiced steadily on good weeks, not only when everything hurts.',
            },
          ],
        },
        {
          theme: 'Leaning on Support During Heavy Stretches',
          jaTheme: 'つらい時期に頼るつながりと支え',
          items: [
            {
              term: 'reach out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Contact a friend, family member, or counselor honestly when you need company or help.',
              example: 'Reaching out with a plain text like "Rough week, free for a walk?" breaks isolation fast.',
            },
            {
              term: 'sounding board',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A trusted listener or counselor who helps you hear your own thoughts clearly.',
              example: 'Talking with a therapist gave me a calm sounding board without burdening my family.',
            },
            {
              term: 'scale back',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Temporarily lower optional demands while recovering strength.',
              example: 'When grief or fatigue hits, scaling back nonessential commitments keeps the basics intact.',
            },
            {
              term: 'grounded',
              pos: 'adj',
              depth: 'core',
              meaning: 'Connected calmly to real life, body, and present support.',
              example: 'Simple routines like cooking soup and watering plants keep me grounded during gray weeks.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Before a difficult stretch hits full force, I usually notice [specific early warning sign].',
          note: 'Demonstrates mature self-observation rather than vague advice.',
        },
        {
          frame: 'During harder weeks, grand self-care routines feel exhausting; what actually helps is [small realistic anchor].',
          note: 'Separates realistic everyday care from glossy magazine clichés.',
        },
        {
          frame: 'My instinct is to [unhelpful reflex], so I deliberately counter it by [healthy action].',
          note: 'Shows thoughtful agency and honesty about human habits.',
        },
      ],
      distinctions: [
        {
          pair: 'rest vs. numbness',
          difference: 'Rest genuinely restores energy and clarity (sleep, a walk, quiet reading, calling a friend); numbness only pauses discomfort temporarily (endless scrolling or zoning out) and leaves you just as tired afterward.',
        },
        {
          pair: 'solitude vs. isolation',
          difference: 'Solitude is chosen, peaceful quiet that refills your battery; isolation is pulling away in heaviness until loneliness feeds the struggle.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'Your Early Warning Signals',
          prompt: 'How do you first notice your mental health dipping (short temper, skipping meals, ignoring messages, restless sleep, losing interest in favorite things)?',
        },
        {
          id: 'w2',
          label: 'Two Ordinary Maintenance Habits',
          prompt: 'What everyday basics (sunlight, movement, limiting news, journaling, sleep boundaries) quietly keep your mood steadier week to week?',
        },
        {
          id: 'w3',
          label: 'What Helps in a Truly Tough Season',
          prompt: 'When life gets genuinely heavy, what actually helps you endure it - scaling back expectations, talking to a specific person, counseling, or small concrete anchors?',
        },
        {
          id: 'w4',
          label: 'What Does NOT Help',
          prompt: 'Which tempting coping habit looks like relief in the moment but secretly leaves you feeling worse an hour later?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Protecting the Simple Basics First',
        text: 'Taking care of my mental health starts with paying attention to very basic habits before things feel overwhelming. I have learned that my early warning signs are easy to spot: I stop cooking real food, stay glued to my phone at midnight, and feel annoyed by harmless noises.\n\nWhen I notice those signs, I scale back extra plans for a few days and focus on three simple anchors: getting outside in daylight for twenty minutes, sleeping before eleven, and telling one trusted friend honestly that I am having a rough week. In the past, I used to withdraw and wait until I felt cheerful again before replying to people. Now I know that a low-stakes walk or a cup of tea with someone who does not expect me to pretend I am fine helps me feel grounded much sooner.',
        craftNote: 'Prioritizes plain, sustainable basics (daylight, sleep, honest texting) and clearly contrasts an old unhelpful reflex with a healthier response.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Maintenance Over Emergency Repair',
        text: 'For years, I treated mental health like an emergency brake I only pulled after I was already running on empty. Whenever a tough stretch hit at work or in my family, I would suddenly try to meditate for an hour, reorganize my entire apartment, and swear off caffeine - all of which lasted about two days before collapsing.\n\nWhat actually works for me is quieter preventive maintenance built into ordinary weeks. First, I separate genuine rest from numbness. Scrolling news feeds on the couch feels passive, yet it leaves my brain buzzing; taking a slow bike ride along the canal or cooking dinner with music on actually restores clarity. Second, I set firm boundaries around information overload by reading headlines once at noon instead of ten times a day. Finally, during genuinely heavy seasons, I treat talking to a professional counselor as practical hygiene rather than a last resort. Having an objective sounding board turns tangled worries back into manageable pieces.',
        craftNote: 'Contrasts brittle crisis fixes with durable preventive habits, making a crisp analytical distinction between passive numbness and real rest.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Keeping the Small Lights On',
        text: 'During a genuinely difficult period - grief, prolonged uncertainty, or quiet burnout - glossy advice about bubble baths and gratitude journals can feel almost insulting. When my mood dips deeply, my bandwidth shrinks to essentials, and care has to become small enough to survive a low-energy morning.\n\nWhat steadies me most is a quiet rule I call keeping the small lights on. Rather than waiting for motivation to return, I shrink my day to modest physical anchors that remind my nervous system life is still orderly: making the bed cleanly, opening the curtains immediately, eating warm soup at a table instead of standing over the sink, and walking one familiar loop under the same street trees. Alongside those physical guardrails, I resist the seductive pull of isolation. Even when conversation feels heavy, I send a brief honest message to my sister or meet an old friend for thirty minutes of quiet company where neither of us has to solve anything.\n\nMental health, I have come to see, is less about achieving permanent calm and more about building a gentle net beneath ordinary life - steady habits, honest boundaries, and people who know your unedited voice - so rough weather passes without sweeping your footing away.',
        craftNote: 'Speaks with earned adult candor about low-bandwidth hard seasons, coining a memorable organizing image ("keeping the small lights on").',
      },
    ],
  },

  'c07-009': {
    id: 'c07-009',
    intro: 'Anxiety thrives in the wide open space between what we know today and what might happen three months from now. Explore how uncertainty shows up in your mind and body, and what concrete practices bring your feet back to solid ground.',
    jaIntro: '不安は「いま分かっている事実」と「まだ見えない未来」のあいだの空白で大きくなります。先の見えなさが心身にどう表れ、どんな習慣や考え方が足元を落ち着かせてくれるかを探ってみましょう。',
    styles: ['Reflective', 'Personal', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'When the Mind Races Into "What If"',
          jaTheme: '思考が先の不安へ走り出すとき',
          items: [
            {
              term: 'spiral',
              pos: 'verb',
              depth: 'core',
              meaning: 'Let one small worry spin rapidly into bigger, darker predictions.',
              example: 'At two in the morning, one unanswered email can make my thoughts spiral into five fake crises.',
            },
            {
              term: 'in limbo',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Stuck in an uncomfortable waiting period without a clear outcome yet.',
              example: 'Waiting for visa paperwork left our whole spring in limbo.',
            },
            {
              term: 'loop',
              pos: 'noun',
              depth: 'core',
              meaning: 'A repetitive circle of anxious thoughts replaying without reaching a solution.',
              example: 'Writing worries down on paper breaks the silent loop inside my head.',
            },
            {
              term: 'brace for impact',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Tense up emotionally and physically as if bad news is already guaranteed.',
              example: 'Uncertainty makes me brace for impact even on quiet days when nothing is actually wrong.',
            },
            {
              term: 'restlessly',
              pos: 'adv',
              depth: 'core',
              meaning: 'With uneasy agitation and inability to settle.',
              example: 'When a big decision hangs in the air, I pace restlessly between rooms checking my phone.',
            },
          ],
        },
        {
          theme: 'Grounding & Shrinking the Horizon',
          jaTheme: '足元に戻し、視野を今日に絞る',
          items: [
            {
              term: 'narrow the focus',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Pull attention back from distant unknowns to the single step right in front of you.',
              example: 'Narrowing the focus to the next forty-eight hours calms my chest almost every time.',
            },
            {
              term: 'anchor myself',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Steady your body and thoughts using immediate physical sensations or plain facts.',
              example: 'Washing dishes in warm water or stepping onto cool grass helps me anchor myself quickly.',
            },
            {
              term: 'sort out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Separate tangled parts of a problem so you can see what is actionable.',
              example: 'Drawing two columns helps me sort out what I can influence from what I simply have to wait on.',
            },
            {
              term: 'tangible next step',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'One small concrete action you can take today instead of rehearsing distant scenarios.',
              example: 'Anxiety eases the moment I trade vague worry for one tangible next step.',
            },
          ],
        },
        {
          theme: 'Building Tolerance for the Unfinished',
          jaTheme: '未確定のまま保つ静かな耐性',
          items: [
            {
              term: 'fog',
              pos: 'noun',
              depth: 'core',
              meaning: 'A stretch of unclear visibility where you can see only a few steps ahead.',
              example: 'Driving in fog works best when you watch the reflectors ten feet ahead instead of the next town.',
            },
            {
              term: 'steady',
              pos: 'verb',
              depth: 'core',
              meaning: 'Calm and stabilize something shaking or rushing.',
              example: 'Slowing my exhale for two minutes helps steady my pulse before a tough conversation.',
            },
            {
              term: 'provisional',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Temporary and flexible, designed to adjust as new facts arrive.',
              example: 'Making a provisional plan A and plan B takes half the dread out of uncertainty.',
            },
            {
              term: 'equanimity',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Calm mental balance during unpredictable or unsettling events.',
              example: 'I rarely achieve total equanimity, yet remembering past surprises gives me steadier footing.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'For me, uncertainty feels hardest not because of [known problem], but because [lack of clarity].',
          note: 'Names the exact psychological itch of limbo rather than generalizing.',
        },
        {
          frame: 'When my thoughts start to spiral, arguing with them rarely works; instead, I [physical or practical reset].',
          note: 'Highlights effective body-first or action-first grounding tools.',
        },
        {
          frame: 'Separating what I actually know today from what I am merely predicting lets me [calm outcome].',
          note: 'Models clear cognitive sorting without sounding clinical.',
        },
      ],
      distinctions: [
        {
          pair: 'anxious vs. overwhelmed',
          difference: 'Anxious leans anxiously toward future uncertainty and "what-if" danger; overwhelmed feels crushed in the present moment by too many immediate demands hitting at once.',
        },
        {
          pair: 'planning vs. worrying',
          difference: 'Planning asks a concrete question, weighs realistic options, and ends with a next step or stopping point; worrying repeats the exact same fear in circles without adding new information.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'How Uncertainty Hits You',
          prompt: 'When you are stuck in limbo (waiting on test results, a job offer, a move, or a family decision), what happens first in your thoughts and body?',
        },
        {
          id: 'w2',
          label: 'Fact vs. Prediction',
          prompt: 'Think of a recent uncertain stretch: what were the actual plain facts on the table, and what scary story did your mind build on top of them?',
        },
        {
          id: 'w3',
          label: 'Your Most Reliable Grounding Move',
          prompt: 'What concrete habit actually steadies you - a brisk walk, writing two columns on paper, breathing slowly, calling a calm friend, or choosing one tiny next step?',
        },
        {
          id: 'w4',
          label: 'What Uncertainty Has Taught You',
          prompt: 'Looking back at an uncertain period you already lived through, what helped you survive not knowing?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Two Columns on a Plain Sheet of Paper',
        text: 'Uncertainty is much harder for me than bad news. Once I know a problem clearly, I can usually make a plan and deal with it. When I am stuck in limbo - waiting to hear back after a job interview or waiting on a medical scan - my thoughts start looping in circles and my chest feels tight.\n\nWhat helps me feel steadier is taking a plain sheet of paper and drawing a line down the middle. On the left side, I write what I can actually control today: preparing follow-up notes, going for a walk, cooking a decent dinner. On the right side, I write everything I cannot control, like other people\'s timelines or next month\'s weather. Seeing those two columns clearly pulls my mind out of the fog. I pick one tangible next step from the left side, close the notebook, and let the rest wait until real news arrives.',
        craftNote: 'Explains why limbo feels uniquely tough and describes a simple, immediately visualizable grounding habit without jargon.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Trading Future Loops for Present Ground',
        text: 'When anxiety spikes around an uncertain chapter, my first mistake is usually trying to think my way out of it. I tell myself I am "planning," yet really I am just running the exact same worst-case rehearsal twenty times in a row while pacing restlessly around the kitchen. Over time, I noticed a clear difference: useful planning ends with a decision or a provisional backup, whereas worrying just burns fuel in neutral.\n\nTo break that loop, I work body-first rather than argument-first. A brisk twenty-minute walk without headphones - noticing concrete details like cracked pavement, cold wind, and passing buses - slows my breathing far faster than debating my own predictions. Once my pulse settles, I narrow the focus to forty-eight hours: what actually needs my hands today and tomorrow? Shrinking the time horizon does not magically erase the unknown, yet it reminds me I never have to carry an entire uncertain year on a single Wednesday afternoon.',
        craftNote: 'Makes a sharp analytical distinction between planning and worrying ("burns fuel in neutral") and sequences physical grounding before mental reframing.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Driving Through Fog With Low Beams',
        text: 'Two winters ago, while my partner\'s clinic awaited funding renewal and our lease came up for extension at the exact same month, I learned how exhausting it is to brace for impact for weeks on end. Nothing catastrophic happened on any given morning, yet my mind kept leaning three months forward, trying to protect itself by rehearsing losses that had not even occurred. By evening, I felt bruised from arguments and moves that existed solely in my head.\n\nWhat finally steadied me was a modest lesson from driving up a mountain highway in thick mist years earlier: switching on high beams only bounces glare back into your eyes, while low beams illuminate just enough asphalt to steer calmly. Applied to anxiety, that meant anchoring myself strictly to what was verifiable right now. Could we cover next month\'s groceries? Yes. Did we have friends we could call if plans shifted? Yes. Were we safe in our kitchen tonight? Yes.\n\nUncertainty never becomes completely cozy; anyone claiming otherwise is selling something. Yet stopping the demand for premature guarantees creates a quiet, durable roominess. When I stop insisting on seeing the whole valley, twenty clear feet ahead turns out to be plenty.',
        craftNote: 'Develops an original, lived metaphor (low beams vs. high beams in mountain fog) to show how narrowing attention steadies the mind without denying real risk.',
      },
    ],
  },

  'c07-010': {
    id: 'c07-010',
    intro: 'Stress often stays lodged in the shoulders and jaw hours after you shut your laptop or walk through the front door. Think about the exact rituals, physical resets, or quiet pleasures that help you switch off after a demanding stretch.',
    jaIntro: '負荷の高い一日を終えて帰宅した後も、緊張は肩や思考の奥にしぶとく残りがちです。仕事やプレッシャーから気持ちを切り替えるための、自分なりの「ほどき方」を描いてみましょう。',
    styles: ['Personal', 'Conversational', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Decompressing & Switching Modes',
          jaTheme: '緊張をほどき、オフへ切り替える',
          items: [
            {
              term: 'decompress',
              pos: 'verb',
              depth: 'core',
              meaning: 'Slowly release built-up pressure after intense focus or social demand.',
              example: 'I need twenty quiet minutes on the train to decompress before talking about my workday.',
            },
            {
              term: 'shake off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Rid yourself of lingering tension or an irritating mood.',
              example: 'A hot shower and changing into soft cotton clothes help me shake off a tense afternoon.',
            },
            {
              term: 'transition ritual',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A small repeated habit that marks the clean boundary between work and personal evening.',
              example: 'Walking three blocks around the park after logging off became my simplest transition ritual.',
            },
            {
              term: 'wind down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually slow your pace and energy toward calm rest.',
              example: 'Listening to an old cooking radio show while chopping vegetables helps me wind down.',
            },
          ],
        },
        {
          theme: 'Discharging Physical & Mental Overload',
          jaTheme: '頭と体の張りつめた負荷を逃がす',
          items: [
            {
              term: 'burn off steam',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Release pent-up stress or frustration through physical movement.',
              example: 'When a meeting goes sideways, a brisk lap around the track lets me burn off steam cleanly.',
            },
            {
              term: 'overstimulated',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Mentally flooded by too much noise, screens, or social demands.',
              example: 'After eight hours of back-to-back calls, I am not sad - I am just overstimulated and craving silence.',
            },
            {
              term: 'brain dump',
              pos: 'noun',
              depth: 'core',
              meaning: 'Writing every loose task or worry onto paper quickly to clear working memory.',
              example: 'A five-minute brain dump at five-thirty keeps tomorrow\'s errands out of my dinner.',
            },
            {
              term: 'uncluttered',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Simple, quiet, and free of extra demands on your attention.',
              example: 'On hard weeks, an uncluttered evening with soup and an old sitcom beats any fancy outing.',
            },
            {
              term: 'mentally',
              pos: 'adv',
              depth: 'core',
              meaning: 'Inside your thoughts and focus, even after physical work stops.',
              example: 'Without a clear closing habit, I stay mentally parked at my desk until bedtime.',
            },
          ],
        },
        {
          theme: 'Pacing Through Multi-Week Crunch Periods',
          jaTheme: '忙しい時期を乗り切るペース配分',
          items: [
            {
              term: 'triage',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Sort tasks calmly by genuine urgency so minor chores can wait safely.',
              example: 'During crunch weeks, I triage my home life: clean dishes matter, folding laundry neatly can wait.',
            },
            {
              term: 'recharge',
              pos: 'verb',
              depth: 'core',
              meaning: 'Restore spent energy and patience through genuine rest or enjoyment.',
              example: 'Half an hour lying on the living room rug listening to one full album recharges me quickly.',
            },
            {
              term: 'bandwidth',
              pos: 'noun',
              depth: 'core',
              meaning: 'Your realistic available capacity of energy, patience, and focus.',
              example: 'Respecting my real bandwidth stops a busy week from turning into a miserable month.',
            },
            {
              term: 'take the edge off',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Soften the harshest edge of stress or fatigue.',
              example: 'Stepping onto the porch with herbal tea for ten minutes takes the edge off a loud shift.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'After a demanding day, the quickest way I draw a line between work and home is [small concrete ritual].',
          note: 'Focuses immediately on a vivid sensory boundary rather than abstract tips.',
        },
        {
          frame: 'When stress is mental, I recover best by getting into my body through [physical activity]; when it is physical, I need [quiet rest].',
          note: 'Shows perceptive matching of stress type to recovery tool.',
        },
        {
          frame: 'During a rough stretch that lasts weeks, I stop aiming for balance and simply triage: [what stays vs. what waits].',
          note: 'Captures practical adult realism during high-load periods.',
        },
      ],
      distinctions: [
        {
          pair: 'stressed vs. burned out',
          difference: 'Stressed feels wound up, urgent, and overly reactive ("too much pressure right now"); burned out feels flat, hollow, and detached after prolonged stress drains the tank dry.',
        },
        {
          pair: 'distract vs. restore',
          difference: 'Distracting pulls your mind away briefly (scrolling, snacking mindlessly) without lowering body tension; restoring actively settles your nervous system so you emerge calmer and clearer.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'Where Stress Collects',
          prompt: 'After an unusually demanding day, how does stress show up in you (tight neck, short fuse, overstimulated silence, racing thoughts)?',
        },
        {
          id: 'w2',
          label: 'Your Transition Ritual',
          prompt: 'What first twenty-minute action after work or study cleanly signals to your brain that the demanding part of the day is over?',
        },
        {
          id: 'w3',
          label: 'Matching the Reset to the Stress',
          prompt: 'Do you recover better through movement (walking, stretching, swimming), hands-on chores (cooking, gardening), quiet solitude, or laughing with someone safe?',
        },
        {
          id: 'w4',
          label: 'Surviving a Multi-Week Crunch',
          prompt: 'When a demanding period stretches past a single day into two or three weeks, what small shortcuts or rules protect your sanity?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'A Hot Shower and a Simple Pot of Soup',
        text: 'After a demanding day at the clinic, the worst thing I can do is collapse straight onto the couch and scroll my phone. Whenever I do that, I stay mentally stuck in every awkward conversation from my shift and feel even more tired an hour later.\n\nInstead, I rely on a small transition ritual the minute I get home. I take a hot shower, change into an old soft sweatshirt, and put on a calm podcast while making something easy like miso soup with tofu and green onions. Washing away the day physically and using my hands to chop vegetables takes the edge off my stress almost immediately. After dinner, I leave my phone in another room for an hour and read a light novel. It is simple, cheap, and it brings me back to myself every time.',
        craftNote: 'Contrasts an unhelpful default (collapsing with a phone) with a warm, tactile sequence (hot shower, soft sweatshirt, chopping green onions).',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'Getting Out of My Head and Into My Shoes',
        text: 'My work happens almost entirely on screens and video calls, so by six o\'clock on a rough day I feel strangely wired and exhausted at once - overstimulated by chatter, yet stiff from sitting still for eight hours. Sitting quietly to "relax" right away almost never works; my brain just keeps replaying unfinished spreadsheets.\n\nWhat actually lets me shake off that kind of mental pressure is twenty-five minutes of brisk walking with zero screens. I lace up my sneakers, step out before sunset, and take the hilly loop past the elementary school and the riverfront. Ten minutes in, my breathing evens out, the tightness between my shoulder blades loosens, and problems that looked huge at my desk shrink back to normal size. During longer crunch periods, I also do a quick three-minute brain dump on a sticky note before closing my laptop so tomorrow\'s deadlines stay parked at work instead of following me to the dinner table.',
        craftNote: 'Accurately diagnoses why screen stress resists passive rest ("wired and exhausted at once") and pairs physical movement with a crisp workday shutdown habit.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Matching the Recovery to the Load',
        text: 'For a long time, I used the exact same stress cure for every bad day - usually ordering heavy takeout and watching three episodes of television - and wondered why it only worked half the time. Paying closer attention taught me that stress comes in distinct flavors, and recovery only lands when it matches the actual strain.\n\nWhen a day leaves me socially overstimulated after endless meetings and polite smiles, what I need is uncluttered solitude: dimmed lamps, zero audio, and forty minutes with a paperback or a quiet bath. When stress comes from cognitive deadlock - staring at a stubborn problem that refuses to budge - I need physical motion to burn off steam, whether swimming twenty steady laps or scrubbing the stovetop until something responds cleanly to my hands. And when a demanding period drags across several weeks, I stop chasing ideal routines altogether and start triaging. Unnecessary errands get dropped, dinners shrink to three dependable staples, and I tell close friends plainly that my bandwidth is thin until Friday.\n\nTreating stress management as practical observation rather than a rigid checklist removes the final irony of modern self-care: feeling stressed about failing to relax properly.',
        craftNote: 'Builds a sharp analytical taxonomy of stress flavors (social, cognitive, prolonged) and ends with a dry, resonant observation about the irony of forced relaxation.',
      },
    ],
  },

  // =========================================================================
  // t06-c: Body, Sleep & Physical Well-Being (first 2 of 4 prompts)
  // =========================================================================

  'c07-004': {
    id: 'c07-004',
    intro: 'Sustainable health rarely looks like a harsh boot camp; it usually looks like a handful of realistic ways you move, eat, and pace your body through an ordinary workweek. Describe what actually keeps your body feeling capable right now.',
    jaIntro: '長く続く健康習慣は、厳しいトレーニングよりも、日々の暮らしの中で無理なく続けられる動き方や食べ方の積み重ねに宿ります。いま自分の体調を支えている等身大の習慣を描写してみましょう。',
    styles: ['Personal', 'Conversational', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Sustainable Movement & Routine',
          jaTheme: '無理なく続ける運動と体の動かし方',
          items: [
            {
              term: 'keep up with',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Maintain a steady habit without dropping off after a few weeks.',
              example: 'I quit intense gym programs twice before finding a walking and stretching routine I can keep up with.',
            },
            {
              term: 'low-impact',
              pos: 'adj',
              depth: 'core',
              meaning: 'Gentle on joints and knees while still building endurance or strength.',
              example: 'Swimming and cycling are low-impact enough that my knees stay happy all winter.',
            },
            {
              term: 'work into my day',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Weave physical activity naturally into existing errands or commutes.',
              example: 'Getting off the train one stop early lets me work thirty minutes of walking into my day automatically.',
            },
            {
              term: 'stamina',
              pos: 'noun',
              depth: 'core',
              meaning: 'Steady physical energy that carries you comfortably through long hours.',
              example: 'Strength training twice a week gave me noticeably better stamina on weekend hikes.',
            },
            {
              term: 'limber',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Flexible and moving easily without morning stiffness.',
              example: 'Ten minutes of floor stretches before breakfast keeps my back surprisingly limber.',
            },
          ],
        },
        {
          theme: 'Everyday Fuel, Hydration & Recovery',
          jaTheme: '食事・水分・回復のバランス',
          items: [
            {
              term: 'balanced',
              pos: 'adj',
              depth: 'core',
              meaning: 'Combining varied whole foods sensibly rather than following extreme rules.',
              example: 'A balanced lunch with protein and vegetables prevents my usual three-o\'clock energy crash.',
            },
            {
              term: 'crash',
              pos: 'noun',
              depth: 'core',
              meaning: 'A sudden heavy drop in physical energy or alertness.',
              example: 'Replacing sugary afternoon pastries with nuts and fruit cured my late-day crash.',
            },
            {
              term: 'listen to my body',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Adjust workout intensity or rest when soreness, fatigue, or stiffness signals a limit.',
              example: 'Learning to listen to my body kept a minor hamstring pull from turning into a month off.',
            },
            {
              term: 'all-or-nothing mindset',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The unhelpful habit of quitting a routine completely after missing one day.',
              example: 'Dropping the all-or-nothing mindset is the only reason I still exercise three years later.',
            },
          ],
        },
        {
          theme: 'How Physical Care Shapes Mood & Focus',
          jaTheme: '体を整えることが心にもたらす効果',
          items: [
            {
              term: 'clear my head',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Wash away mental fog or tension through steady movement.',
              example: 'I run slowly three mornings a week less for speed and more to clear my head.',
            },
            {
              term: 'maintenance',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Regular everyday upkeep that prevents breakdowns over years.',
              example: 'I stopped treating fitness like punishment and started treating it like basic maintenance.',
            },
            {
              term: 'sluggish',
              pos: 'adj',
              depth: 'core',
              meaning: 'Heavy, slow-moving, and low on spark after too much sitting.',
              example: 'Two rainy days indoors always leave me feeling stiff and sluggish.',
            },
            {
              term: 'steadily',
              pos: 'adv',
              depth: 'core',
              meaning: 'Regularly and moderately over months rather than in extreme bursts.',
              example: 'Moving steadily every week matters far more than one heroic Saturday workout.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'My fitness routine is not dramatic, yet it works because I can actually keep up with it on [busy day].',
          note: 'Celebrates realistic adult consistency over flashy extremes.',
        },
        {
          frame: 'I stopped exercising to [appearance/punishment motive] and started moving for [energy/mood/mobility payoff].',
          note: 'Highlights a mature shift in motivation cleanly.',
        },
        {
          frame: 'When a busy week disrupts my regular schedule, my fallback rule is simply [small minimum habit].',
          note: 'Shows thoughtful realism about how real habits survive imperfect weeks.',
        },
      ],
      distinctions: [
        {
          pair: 'fit vs. healthy',
          difference: 'Fit emphasizes physical conditioning like endurance, speed, or strength; healthy is broader, covering sleep, nutrition, stress recovery, and sustainable daily energy.',
        },
        {
          pair: 'sore vs. injured',
          difference: 'Sore describes normal, mild muscle fatigue a day after good effort; injured involves sharp, lingering, or joint-specific pain signaling you need genuine rest or care.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'Your Actual Weekly Rhythm',
          prompt: 'Describe honestly what a typical week of movement looks like for you right now - commutes, walks, gym, swimming, home stretches, or sports.',
        },
        {
          id: 'w2',
          label: 'Food, Water & Daily Fuel',
          prompt: 'Without preaching a strict diet, what one or two everyday eating or hydration habits make the biggest difference in your energy?',
        },
        {
          id: 'w3',
          label: 'Why This Routine Survives Busy Weeks',
          prompt: 'What makes your current approach realistic when work gets hectic or weather turns miserable?',
        },
        {
          id: 'w4',
          label: 'How It Feels on the Inside',
          prompt: 'Beyond appearance or numbers, how does your mood, posture, or sleep shift during weeks when you keep up with your body versus weeks when you skip?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Walking Everywhere and Stretching at Night',
        text: 'I am not the kind of person who wakes up at five o\'clock to lift heavy weights at a crowded gym, and I stopped pretending I ever would be. Instead, I stay healthy by working simple movement into my normal week. Most mornings I get off the subway two stops early so I get a brisk twenty-five-minute walk before sitting at a desk, and twice a week I swim slow laps at the neighborhood community pool.\n\nFor food, I do not follow strict diets; I just try to cook most of my weekday meals with plenty of vegetables, eggs, fish, or beans and drink water before reaching for a second coffee. Before bed, I spend ten minutes on the rug stretching my shoulders and hips. Nothing about my routine is impressive, yet it keeps my back limber and my energy steady all week.',
        craftNote: 'Models warm, unpretentious realism by naming specific ordinary habits (getting off two stops early, neighborhood pool, ten minutes on the rug).',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'Dropping the All-or-Nothing Rule',
        text: 'For most of my twenties, my exercise life swung wildly between intense six-week gym streaks and three sluggish months of doing almost nothing. Whenever a work trip or a head cold broke my streak, an all-or-nothing mindset whispered that the whole month was ruined, so I would simply quit until New Year\'s.\n\nEverything changed once I began treating fitness like brushing my teeth: ordinary maintenance rather than a dramatic transformation. Now I follow a flexible weekly rhythm. On Tuesday and Thursday mornings, I do thirty minutes of basic dumbbell and bodyweight exercises in my living room before showering. On Saturday mornings, I jog four easy miles through the park at a pace slow enough to breathe comfortably and clear my head. If a week gets chaotic, my fallback rule is simply a fifteen-minute walk after lunch. Listening to my body instead of chasing perfection has given me better stamina at thirty-four than I ever had at twenty-four.',
        craftNote: 'Traces a clear personal turning point (abandoning all-or-nothing streaks) and shows how a small fallback rule protects long-term consistency.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Treating Energy as a Three-Part System',
        text: 'Whenever people ask about staying fit, the conversation jumps straight to workouts, yet paying closer attention to my own weeks taught me that physical well-being behaves like a three-legged stool: movement, steady fuel, and real recovery. If one leg wobbles, pushing harder on the other two rarely compensates.\n\nOn the movement side, I split my effort between endurance and durability. Three days a week I cycle along the river path for forty minutes - low-impact enough to protect my knees while brisk enough to lift afternoon mental fog. Twice a week I focus on slow resistance training and posture work to counter forty hours hunched over a keyboard. Just as decisive, though, is what happens in the kitchen: keeping weekday lunches balanced around protein, fiber, and complex grains completely eliminated the four-o\'clock crash that used to send me hunting for vending-machine sugar. Finally, I guard one genuine rest day every week rather than mistaking soreness for virtue.\n\nMeasured honestly, the payoff shows up less in a mirror than in quiet daily durability: carrying heavy groceries up three flights without windedness, sleeping deeply through the night, and carrying enough spare energy into Friday evening to actually enjoy my own life.',
        craftNote: 'Frames personal fitness through a clean three-part model ("endurance and durability," balanced fuel, true recovery) grounded in ordinary lived outcomes.',
      },
    ],
  },

  'c07-005': {
    id: 'c07-005',
    intro: 'Almost everyone has one healthy habit sitting in the gap between "I know it would help me" and "I actually do it on a tired Wednesday." Look honestly at the habit you want to build, why it keeps slipping, and what tiny entry ramp could make it real.',
    jaIntro: '「体によいと分かっているのに、なかなか定着しない習慣」は誰にでもあるものです。これから育てたい健康習慣と、これまで続かなかった本当の理由、無理なく始められる小さな工夫を考えてみましょう。',
    styles: ['Personal', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Why Good Intentions Stall',
          jaTheme: 'よい習慣が三日坊主になる理由',
          items: [
            {
              term: 'fall off the wagon',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Stop keeping up with a healthy habit after sticking to it for a while.',
              example: 'I start strong every spring, then fall off the wagon the moment rainy weather hits.',
            },
            {
              term: 'start too big',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Set such an ambitious initial target that exhaustion kills the habit within days.',
              example: 'My mistake is always starting too big - promising an hour of yoga when ten minutes would actually stick.',
            },
            {
              term: 'friction',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Small practical obstacles that make a desired habit annoying to begin.',
              example: 'Leaving my stretching mat rolled inside a dark closet adds just enough friction that I skip it.',
            },
            {
              term: 'slip back into',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Drift unintentionally back into an old comfortable habit.',
              example: 'During stressful deadlines, I slip back into eating lunch straight over my keyboard.',
            },
          ],
        },
        {
          theme: 'Designing a Habit That Actually Sticks',
          jaTheme: '続く仕組みを小さく設計する',
          items: [
            {
              term: 'stick with',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Continue practicing a habit steadily past the initial burst of enthusiasm.',
              example: 'This year I want a modest hydration habit I can stick with in February, not just January.',
            },
            {
              term: 'anchor to',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Attach a new habit directly after an existing daily cue so you remember automatically.',
              example: 'Anchoring five minutes of neck stretches directly to turning off my coffee maker finally worked.',
            },
            {
              term: 'non-intimidating',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Small and approachable enough that you do not dread beginning.',
              example: 'A ten-minute evening walk feels non-intimidating even after a ten-hour shift.',
            },
            {
              term: 'build up gradually',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Increase time or effort slowly once consistency is solid.',
              example: 'Instead of running five miles on day one, I plan to build up gradually from fifteen minutes.',
            },
            {
              term: 'consistency',
              pos: 'noun',
              depth: 'core',
              meaning: 'Showing up regularly rather than relying on rare bursts of motivation.',
              example: 'Consistency beats intensity every time when building a health habit after thirty.',
            },
          ],
        },
        {
          theme: 'The Quiet Payoff You Hope For',
          jaTheme: 'その習慣がもたらす変化',
          items: [
            {
              term: 'pay dividends',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Return steady, compounding benefits later on.',
              example: 'Protecting my posture and mobility now will pay dividends decades down the road.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'core',
              meaning: 'Calm and un-rushed, giving the body time to register fullness or rest.',
              example: 'I want to eat one unhurried meal a day without a screen glowing beside my plate.',
            },
            {
              term: 'sustainable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Realistic enough to keep doing comfortably across ordinary seasons.',
              example: 'A sustainable habit bends around sick days instead of snapping in half.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Gradually and steadily without dramatic announcements.',
              example: 'Good habits change how you feel quietly over three months rather than overnight.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'The healthy habit I most want to build is surprisingly unglamorous: [specific small habit].',
          note: 'Hooks the reader with honesty and avoids glossy clichés.',
        },
        {
          frame: 'I have tried to start this before, yet I always stalled because [real-world obstacle].',
          note: 'Diagnoses past friction candidly so the new plan sounds credible.',
        },
        {
          frame: 'This time, instead of relying on motivation, I want to anchor it right after [existing cue].',
          note: 'Shows practical habit design in clean everyday language.',
        },
      ],
      distinctions: [
        {
          pair: 'discipline vs. willpower',
          difference: 'Willpower relies on fighting temptation in the moment (which fades when you are tired); discipline designs clear routines, cues, and environments so the good choice takes less effort.',
        },
        {
          pair: 'goal vs. habit',
          difference: 'A goal is a one-time finish line ("run a 10K in May"); a habit is a repeating everyday rhythm ("lace up running shoes every Monday, Wednesday, and Saturday morning").',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'Pick One Concrete Habit',
          prompt: 'Choose one specific habit you genuinely want to build (eating away from screens, morning sunlight, strength training, flossing/mobility, drinking water, cooking weekday lunches).',
        },
        {
          id: 'w2',
          label: 'Why It Keeps Slipping',
          prompt: 'Be candid: what exact daily friction, time crunch, or mood makes this habit break down on an ordinary busy weekday?',
        },
        {
          id: 'w3',
          label: 'Shrink the Entry Ramp',
          prompt: 'How could you make the starter version almost laughably small and anchor it to something you already do every day?',
        },
        {
          id: 'w4',
          label: 'How Your Body Would Thank You',
          prompt: 'Imagine six months from now when this habit runs quietly on autopilot. What specific discomfort fades, or what new ease shows up?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Eating Lunch Away From My Laptop',
        text: 'The healthy habit I most want to develop sounds almost silly, yet I struggle with it every single week: eating lunch away from my laptop. Most weekdays, I heat up leftovers, carry the bowl straight back to my desk, and answer emails while chewing without even tasting my food. Twenty minutes later, the bowl is empty, my eyes feel dry, and I never truly got a break.\n\nI slip back into this habit because midday always feels rushed. To change it, I want to start small by stepping away for just fifteen screen-free minutes - sitting at the kitchen table or on a park bench outside my building with my phone tucked inside my pocket. Giving my eyes and stomach a real midday pause is non-intimidating, and I know my afternoon focus would be far calmer for it.',
        craftNote: 'Picks a hyper-relatable, modest habit rather than a cliché marathon goal, explaining both the real-world friction and a clean fifteen-minute fix.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'Ten Minutes of Mobility Before the Day Tightens Up',
        text: 'For the past two years, I have meant to develop a steady morning stretching routine. Working at a computer and commuting on crowded trains has left my neck and lower back stiff by mid-afternoon, and every time I actually spend fifteen minutes opening my shoulders and hips, I feel two inches taller. Still, I keep falling off the wagon.\n\nLooking honestly at why I stall, I realize I always start too big. I bookmark forty-minute online classes that require changing clothes, rolling out a mat, and waking up half an hour earlier - far too much friction for a sleepy Tuesday. This time, I want to shrink the habit until excuses look ridiculous: five minutes of simple floor stretches right beside my bed, anchored immediately after I turn off the kettle for morning tea. Once consistency holds for a month, I can build up gradually. Ten quiet minutes every morning will pay dividends long after any short-lived fitness challenge.',
        craftNote: 'Diagnoses exact physical friction (forty-minute videos, waking up early) and applies a concrete cue-anchoring redesign.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Learning to Cook One Calm Meal on Sunday',
        text: 'If I could build one healthy habit that quietly reshaped the rest of my week, it would not happen in a gym; it would happen in my kitchen every Sunday afternoon. Right now, my nutrition runs purely on Monday enthusiasm and Thursday exhaustion. By Wednesday night, staring into a nearly empty refrigerator after a ten-hour day, I reach reflexively for salty takeout or toast over the sink, telling myself I will eat better next week.\n\nThe obstacle is never lack of knowledge - every adult knows vegetables and whole grains feel better than greasy noodles at nine o\'clock. The real barrier is decision fatigue arriving at the exact hour my patience is lowest. What I want to cultivate is an unhurried ninety-minute Sunday prep ritual: roasting two trays of seasonal vegetables, simmering a pot of lentil soup or marinated chicken, and washing greens while music plays through the kitchen window. Done calmly on a weekend afternoon, cooking stops feeling like a frantic weeknight chore and becomes a small act of hospitality toward my tired Thursday self.\n\nHabits last, I am realizing, when they feel less like self-policing and more like looking out for the person you will be three days from now.',
        craftNote: 'Reframes meal prep with genuine warmth ("a small act of hospitality toward my tired Thursday self") and diagnoses decision fatigue instead of blaming laziness.',
      },
    ],
  },

  // =========================================================================
  // t06-c: Body, Sleep & Physical Well-Being (remaining 2 prompts)
  // =========================================================================

  'c07-006': {
    id: 'c07-006',
    intro: 'Sleep is half biology and half surrender: a cool room and dimmed lamps help, yet one unfinished thought at 11:30 p.m. can keep the ceiling bright for an hour. Trace what genuinely invites good rest in your evenings and what quietly sabotages it.',
    jaIntro: 'よい眠りは、部屋の温度や照明といった環境だけでなく、一日の終わりに思考を手放せるかどうかにも左右されます。ぐっすり眠れる夜の習慣と、つい眠りを妨げてしまう要因を観察してみましょう。',
    styles: ['Personal', 'Descriptive', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Winding Down & Inviting Rest',
          jaTheme: '眠りへ向かう夜の整え方',
          items: [
            {
              term: 'drift off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Fall asleep gently and naturally without forcing it.',
              example: 'If the bedroom stays cool and dark, I usually drift off within fifteen minutes.',
            },
            {
              term: 'dim the lights',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Switch off bright overhead fixtures in favor of soft lamps before bed.',
              example: 'Dimming the lights an hour before sleep signals my body far better than any alarm.',
            },
            {
              term: 'sleep hygiene',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Consistent evening habits and bedroom conditions that support steady sleep.',
              example: 'Basic sleep hygiene - no late espresso, regular wake times - fixed half my groggy mornings.',
            },
            {
              term: 'turn in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Go to bed for the night.',
              example: 'Even on Fridays, I feel noticeably better when I turn in before midnight.',
            },
            {
              term: 'drowsy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Pleasantly heavy-eyed and ready for sleep.',
              example: 'Reading twenty pages of quiet nonfiction makes my eyelids comfortably drowsy.',
            },
          ],
        },
        {
          theme: 'Sleep Disruptors & Restless Nights',
          jaTheme: '眠りを妨げる習慣と浅い夜',
          items: [
            {
              term: 'toss and turn',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Shift restlessly in bed unable to settle into deep sleep.',
              example: 'One late work message is enough to make me toss and turn until two in the morning.',
            },
            {
              term: 'revenge bedtime procrastination',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Staying up past exhaustion just to reclaim quiet personal hours after a busy day.',
              example: 'My biggest disruptor is revenge bedtime procrastination after days that felt completely owned by work.',
            },
            {
              term: 'wired',
              pos: 'adj',
              depth: 'core',
              meaning: 'Mentally alert and restless even when your body is deeply tired.',
              example: 'Drinking black tea at four in the afternoon leaves me strangely wired at eleven.',
            },
            {
              term: 'racing thoughts',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Fast, looping mental chatter that refuses to quiet once the room goes dark.',
              example: 'Keeping a small notepad beside my lamp lets me park racing thoughts until morning.',
            },
          ],
        },
        {
          theme: 'The Texture of Night & Morning After',
          jaTheme: '夜の空気感と翌朝の目覚め',
          items: [
            {
              term: 'groggy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Foggy, slow, and half-awake after broken or too-brief sleep.',
              example: 'Scrolling until one leaves me groggy and irritable until my second glass of water.',
            },
            {
              term: 'soundly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Deeply and peacefully without waking repeatedly.',
              example: 'After a long day outdoors in cool air, I almost always sleep soundly through the night.',
            },
            {
              term: 'restorative',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Deeply renewing both physical energy and emotional patience.',
              example: 'Seven unbroken, restorative hours beat nine restless hours interrupted by a glowing screen.',
            },
            {
              term: 'hush',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A soft, settled nighttime stillness once household noises fade.',
              example: 'Listening to distant rain settle into the midnight hush helps my breathing slow down.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When I sleep well, the real preparation actually starts [an hour before / during the afternoon], when I [habit].',
          note: 'Shows perceptive awareness that sleep quality begins long before getting into bed.',
        },
        {
          frame: 'What disrupts my sleep fastest is rarely noise outside; it is [internal habit or late trigger].',
          note: 'Pivots cleanly from physical environment to psychological or behavioral disruptors.',
        },
        {
          frame: 'On nights when my mind refuses to settle, fighting the clock only makes it worse, so I [practical response].',
          note: 'Captures realistic, calm sleep troubleshooting.',
        },
      ],
      distinctions: [
        {
          pair: 'sleepy vs. exhausted',
          difference: 'Sleepy describes a natural, welcome heaviness that lets you fall asleep easily; exhausted can feel so overstretched and wired that falling asleep paradoxically becomes harder.',
        },
        {
          pair: 'light sleeper vs. insomniac',
          difference: 'A light sleeper wakes easily at small sounds or light changes yet still sleeps regularly; an insomniac experiences persistent difficulty falling or staying asleep even in quiet rooms.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'Your Ideal Last Hour',
          prompt: 'Walk through the hour before bed on your best nights: lighting, temperature, sounds, tea or shower, and what you read or put away.',
        },
        {
          id: 'w2',
          label: 'Your Top Two Disruptors',
          prompt: 'What reliably breaks your sleep (late caffeine, bright screens, anxious conversations, irregular weekend hours, heat, or unfinished work)?',
        },
        {
          id: 'w3',
          label: 'Three O\'Clock Strategy',
          prompt: 'When you wake up wide-eyed in the middle of the night with racing thoughts, what helps you drift back off instead of staring angrily at the clock?',
        },
        {
          id: 'w4',
          label: 'The Next-Day Difference',
          prompt: 'How does one restorative night change your patience, humor, or clarity compared to a groggy morning?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Cool Sheets and No Late Coffee',
        text: 'I sleep best when my evenings stay simple and predictable. Around ten o\'clock, I wash my face, dim the lights in the living room, and brew a small mug of chamomile tea. By eleven, I turn in with a paper book instead of my phone. Twenty minutes later, my eyelids grow comfortably drowsy, the room settles, and I drift off cleanly.\n\nTwo things almost always break that rhythm: drinking coffee after two in the afternoon and reading news or work messages in bed. Even when my body feels tired, stressful headlines leave my brain wired. I end up tossing and turning for an hour. Protecting that last quiet hour changes everything - I sleep soundly and wake up noticeably calmer and kinder the next day.',
        craftNote: 'Covers both halves of the prompt cleanly (what helps vs. what disrupts) with concrete time anchors (two in the afternoon, ten o\'clock, eleven).',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'The Quiet Ritual of Shutting Down the Apartment',
        text: 'For me, good sleep starts with the physical ceremony of closing up my apartment at night. Around ten-thirty, I rinse the last cup in the sink, switch off the sharp kitchen ceiling light, and crack my bedroom window an inch so cool night air slips across the sill. Listening to the distant rush of late buses fade into a soft midnight hush tells my shoulders the day is finished. Under a heavy cotton quilt, with one warm bedside lamp casting light across a paperback, my breathing slows long before I turn out the bulb.\n\nWhat breaks that spell almost every time is unfinished daytime pressure. On weeks when every daytime hour belongs to meetings and errands, revenge bedtime procrastination sneaks in: I stay up past midnight watching baking clips or reorganizing closets just to steal back two quiet hours that feel completely mine. The irony is obvious by seven a.m., when I wake groggy and short-tempered. Learning to claim thirty unhurried minutes earlier in the evening has done more for my sleep than any fancy pillow.',
        craftNote: 'Pairs vivid nighttime sensory details (cracked window, cotton quilt, distant buses) with an honest diagnosis of revenge bedtime procrastination.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Why Sleep Begins at Three in the Afternoon',
        text: 'I used to treat poor sleep as a midnight mystery, blaming my mattress or my stubborn brain whenever I stared at the ceiling at one in the morning. Tracking a month of restless versus restorative nights revealed something far less dramatic: my sleep is mostly decided between two and nine p.m.\n\nThree variables account for nearly every disruption. First is late caffeine and late heavy dinners; anything past mid-afternoon leaves my pulse subtly elevated hours later. Second is cognitive spillover: if I leave work tasks vague at six o\'clock, my mind insists on organizing them in the dark. Writing three plain lines on an index card before dinner - what actually comes first tomorrow - stops racing thoughts cold. Third is clock-watching itself. If I wake at three a.m. and calculate how few hours remain, adrenaline guarantees I stay awake. Turning the clock away from the bed and reading ten calm pages in dim light lets drowsiness return on its own terms.\n\nGood sleep hygiene turns out to be less about strict perfection and more about removing quiet friction. Sleep is not something you can force through effort; you simply clear the runway and let the body do what it already knows how to do.',
        craftNote: 'Organizes causes cleanly into three sharp behavioral variables and closes with an effortless metaphor ("clear the runway").',
      },
    ],
  },

  'c07-008': {
    id: 'c07-008',
    intro: 'Illness shrinks the whole world down to the size of a bed, a glass of water, and the slow tick of afternoon light across a wall. Notice both the odd emotional vulnerability of being sick and the quiet comforts that carry you through recovery.',
    jaIntro: '体調を崩すと、いつもの予定や悩みは遠のき、世界はベッドと一杯の水、壁を動く午後の光ほどの大きさに縮まります。病気のときの少し心細い気分と、回復を助けてくれる過ごし方を描いてみましょう。',
    styles: ['Personal', 'Descriptive', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'The Fog & Vulnerability of Being Unwell',
          jaTheme: '体調を崩したときの心身のだるさ',
          items: [
            {
              term: 'under the weather',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Feeling mildly sick, tired, or slightly off physically.',
              example: 'The moment I feel under the weather, even simple emails look twice as complicated.',
            },
            {
              term: 'ache',
              pos: 'verb',
              depth: 'core',
              meaning: 'Feel a steady, dull physical pain throughout muscles or joints.',
              example: 'During a bad flu, my shoulders and lower back ache before the fever even peaks.',
            },
            {
              term: 'head-in-cotton',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Muffled, foggy, and slow in thinking because of congestion or fever.',
              example: 'A bad cold leaves me with that heavy head-in-cotton feeling where sounds arrive from far away.',
            },
            {
              term: 'helpless',
              pos: 'adj',
              depth: 'core',
              meaning: 'Temporarily unable to handle normal tasks independently.',
              example: 'Being sick makes me feel unexpectedly helpless and a little childish for a day or two.',
            },
            {
              term: 'drained',
              pos: 'adj',
              depth: 'core',
              meaning: 'Completely emptied of physical strength and usual stamina.',
              example: 'Walking twenty feet to boil water left me completely drained.',
            },
          ],
        },
        {
          theme: 'Simple Sick-Day Rituals & Comforts',
          jaTheme: '回復を助けるささやかな看病と過ごし方',
          items: [
            {
              term: 'bundle up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Wrap yourself warmly in blankets, thick socks, or sweaters.',
              example: 'When chills hit, I bundle up under two blankets with a thermos right beside my pillow.',
            },
            {
              term: 'ride it out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Rest patiently and let an illness run its course instead of fighting it.',
              example: 'Once I stop trying to work from bed and simply ride it out, I always recover faster.',
            },
            {
              term: 'broth',
              pos: 'noun',
              depth: 'core',
              meaning: 'Warm, light, salty soup that soothes a sore throat and settles the stomach.',
              example: 'Hot ginger broth and plain salted rice are the only foods that sound kind when I have a fever.',
            },
            {
              term: 'comfort watch',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A gentle, familiar movie or show you can half-watch while dozing off.',
              example: 'Old nature documentaries are my favorite sick-day comfort watch because nothing loud happens.',
            },
          ],
        },
        {
          theme: 'Surrendering Control & Turning the Corner',
          jaTheme: '諦めて休む気持ちと回復の兆し',
          items: [
            {
              term: 'on the mend',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Clearly recovering and starting to regain normal strength.',
              example: 'The first morning coffee smells good again is how I know I am finally on the mend.',
            },
            {
              term: 'turn the corner',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Pass the worst stage of an illness and begin noticeably improving.',
              example: 'By Thursday afternoon my fever broke, and I felt my body turn the corner.',
            },
            {
              term: 'humbling',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Quietly reminding you how fragile and dependent on basic health you really are.',
              example: 'A three-day fever is humbling; all your grand weekly plans shrink to finding a dry tissue.',
            },
            {
              term: 'gratefully',
              pos: 'adv',
              depth: 'core',
              meaning: 'With fresh, genuine appreciation.',
              example: 'After four days indoors, I breathed in the cold porch air almost gratefully.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'The first day I get sick, I usually resist it by [stubborn habit]; by day two, I finally surrender and [rest habit].',
          note: 'Captures a funny, universal adult arc cleanly.',
        },
        {
          frame: 'When I am feverish or drained, my world shrinks down to [two or three tiny sensory comforts].',
          note: 'Creates intimate, exact descriptive focus.',
        },
        {
          frame: 'The exact moment I know I am on the mend is when [small everyday sign returns].',
          note: 'Offers a warm, concrete closing beat.',
        },
      ],
      distinctions: [
        {
          pair: 'sick vs. worn out',
          difference: 'Sick involves active physical illness (fever, sore throat, stomach bug, chills); worn out describes deep exhaustion from overwork or lack of sleep without an actual infection.',
        },
        {
          pair: 'rest vs. boredom',
          difference: 'Early in an illness, rest feels deeply needed and heavy; boredom arriving on day three is often the welcome physical clue that your strength is returning.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'Your Emotional Reaction to Getting Sick',
          prompt: 'Beyond physical symptoms, how do you feel emotionally when illness knocks you down - guilty about canceling plans, impatient, strangely nostalgic for being cared for, or quietly relieved to stop?',
        },
        {
          id: 'w2',
          label: 'The Sensory World of the Sickroom',
          prompt: 'Name three exact physical sensations or room details you associate with a sick day (chills, scratchy throat, afternoon light on the ceiling, rustling tissues, warm mug).',
        },
        {
          id: 'w3',
          label: 'Your Recovery Kit',
          prompt: 'What exact food, drink, comfort show, or habit reliably gets you through until you turn the corner?',
        },
        {
          id: 'w4',
          label: 'The First Sign You Are Back',
          prompt: 'What tiny ordinary detail (wanting real food, noticing messy laundry, stepping outside) tells you recovery has truly started?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Soup, Thick Socks, and Zero Emails',
        text: 'When I first start feeling under the weather, I am usually a terrible patient. I tell myself it is just mild allergies, drink extra tea, and try to answer work emails anyway. By the next morning, when my throat hurts and my shoulders ache, I finally admit defeat, cancel my meetings, and climb back into bed.\n\nOnce I surrender and decide to ride it out, my routine is simple. I bundle up in thick wool socks, keep a huge pitcher of water and a box of tissues within arm\'s reach, and drink hot chicken broth or lemon tea with honey. I put on familiar old sitcoms at low volume so I can drift in and out of naps without missing anything. Being sick feels lonely for a day, yet I always notice how gratefully I appreciate an ordinary healthy breath once I am on the mend.',
        craftNote: 'Captures a relatable two-stage sick-day arc (stubborn denial followed by cozy surrender) in clear, friendly prose.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'A Room the Size of a Blanket',
        text: 'A real flu strips away every complicated worry in about two hours. Last January, a high fever caught me on a Wednesday afternoon, and by dusk my entire world had shrunk to the heavy cotton duvet, the cool plaster wall beside my bed, and the muffled hum of street traffic three floors down. With that heavy head-in-cotton fog settling behind my eyes, deadlines I had stressed over all week suddenly looked faint and absurd.\n\nEmotionally, sickness always makes me feel strangely fragile, almost ten years old again, silently wishing someone else would appear in the doorway holding sliced apples and cool water. Living alone, I become my own calm nurse: simmering ginger and scallions into clear broth while leaning against the counter, refilling a thermos before chills return, and queuing gentle British baking reruns as a quiet comfort watch. By Saturday morning, when sunlight hit the rug and the smell of toasted sourdough actually sounded appetizing again, I knew I had finally turned the corner.',
        craftNote: 'Uses exact sensory framing (cool plaster wall, muffled street traffic, leaning against the counter) and explores the tender vulnerability of caring for yourself alone.',
      },
      {
        depth: 'Advanced',
        angle: 'Personal',
        title: 'The Humbling Pause Nobody Schedules',
        text: 'Healthy weeks make it dangerously easy to imagine that our bodies are obedient vehicles built solely to carry our plans from meeting to meeting. Getting genuinely sick corrects that arrogance within a single afternoon. For the first twelve hours, irritation dominates: I resent the canceled dinner, the unanswered messages, the clumsy helplessness of feeling winded simply from pulling on a dry sweater. Beneath the frustration sits an unexpected guilt, as if catching a winter virus were a minor moral lapse.\n\nThen the fever peaks, and resistance gives way to a strange, quiet truce. Lying awake at two in the afternoon watching winter light crawl inch by inch across a bookcase, time loses its usual sharp edges. There is nothing to optimize and nowhere to hurry. I sip lukewarm salted broth, listen to rain tap the downspout, and doze for twenty minutes at a stretch without checking a single screen.\n\nWhen health finally returns - announced by ordinary restlessness and the sudden urge to wash every mug on the nightstand - it always feels briefly like a borrowed gift. A week later I will forget again and sprint down subway stairs taking clear lungs completely for granted, yet for one bright morning afterward, simply standing upright in the kitchen feels quietly astonishing.',
        craftNote: 'Turns an ordinary bout of illness into a sharp reflection on bodily humility and the fleeting vividness of recovered health.',
      },
    ],
  },

  // =========================================================================
  // t06-d: Inner Voice, Dreams & Present Awareness (4 prompts)
  // =========================================================================

  'c02-021': {
    id: 'c02-021',
    intro: 'Dreams speak in strange logic: familiar rooms open into impossible hallways, old classmates appear beside current coworkers, and one odd image lingers hours past breakfast. Describe a vivid or recurring dream and look gently at what waking feeling it might be echoing.',
    jaIntro: '夢は奇妙な論理で語りかけてきます。見慣れた部屋が知らない廊下へつながり、昔の同級生と今の同僚が同じ場面に現れます。印象深い夢や繰り返し見る夢の情景と、目覚めた後に残る感情の意味をたどってみましょう。',
    styles: ['Descriptive', 'Reflective', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Dream Atmosphere & Surreal Logic',
          jaTheme: '夢特有の空気感と奇妙な論理',
          items: [
            {
              term: 'vivid',
              pos: 'adj',
              depth: 'core',
              meaning: 'Unusually bright, clear, and lifelike in memory after waking.',
              example: 'The dream was so vivid that I still remembered the smell of wet cedar while brushing my teeth.',
            },
            {
              term: 'surreal',
              pos: 'adj',
              depth: 'core',
              meaning: 'Strangely dreamlike, mixing ordinary details with impossible shifts.',
              example: 'It felt completely normal in that surreal hallway that my childhood kitchen opened onto a train platform.',
            },
            {
              term: 'fragment',
              pos: 'noun',
              depth: 'core',
              meaning: 'A small broken piece of an image or scene that survives after waking.',
              example: 'Only one sharp fragment remained by noon: an unlocked suitcase sliding down a wide stone staircase.',
            },
            {
              term: 'slip away',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Fade rapidly out of memory the moment you move or open your eyes.',
              example: 'Unless I jot down two words immediately, dreams slip away like mist off warm glass.',
            },
            {
              term: 'unsettling',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Quietly disturbing or off-balance without being a loud horror nightmare.',
              example: 'The dream was not frightening, just quietly unsettling because nobody in the room could hear my voice.',
            },
          ],
        },
        {
          theme: 'Recurring Motifs & Classic Dream Tension',
          jaTheme: '繰り返し現れるモチーフと焦り',
          items: [
            {
              term: 'recurring',
              pos: 'adj',
              depth: 'core',
              meaning: 'Returning again and again across months or years in slightly varied forms.',
              example: 'My recurring dream always places me back in high school ten minutes before a math exam I forgot all semester.',
            },
            {
              term: 'run out of time',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Feel urgent panic as a deadline or departure closes in faster than you can move.',
              example: 'Every stress dream I have involves packing heavy bags while running out of time to catch a ferry.',
            },
            {
              term: 'labyrinth',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A winding, confusing maze of rooms or corridors.',
              example: 'My old office always expands into a dim labyrinth of staircases that never reach the street.',
            },
            {
              term: 'stand-in',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A dream image or setting that represents a different real-life concern.',
              example: 'Missing that train is clearly a stand-in for my fear of falling behind during busy quarters.',
            },
          ],
        },
        {
          theme: 'Waking Residue & Gentle Interpretation',
          jaTheme: '目覚めた後の余韻と静かな読み解き',
          items: [
            {
              term: 'linger',
              pos: 'verb',
              depth: 'core',
              meaning: 'Remain softly in your mood well into the morning after waking.',
              example: 'A quiet tenderness lingered all morning after I dreamed of cooking beside my late grandfather.',
            },
            {
              term: 'point to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Hint at an underlying waking worry, wish, or transition.',
              example: 'I do not believe dreams predict the future, yet mine often point to feelings I ignored all week.',
            },
            {
              term: 'unfinished business',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Unresolved emotions, conversations, or hopes still echoing quietly inside you.',
              example: 'Recurring visits to that old apartment feel like a gentle nudge about unfinished business.',
            },
            {
              term: 'strangely',
              pos: 'adv',
              depth: 'core',
              meaning: 'In an odd, unexpected way that defies daytime logic.',
              example: 'Even though the tide flooded the living room, everyone in the dream stayed strangely calm.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'In the dream, I was in [familiar place], except [one surreal twist].',
          note: 'Captures authentic dream architecture immediately in a single crisp sentence.',
        },
        {
          frame: 'I do not treat dreams as strict prophecies, yet whenever this one returns, I notice I am [real waking pattern].',
          note: 'Keeps interpretation thoughtful, grounded, and psychologically believable.',
        },
        {
          frame: 'Long after the plot faded over breakfast, the exact feeling that lingered was [emotion].',
          note: 'Separates dream storyline from its truer emotional residue.',
        },
      ],
      distinctions: [
        {
          pair: 'nightmare vs. stress dream',
          difference: 'A nightmare centers on sharp terror or danger that jolts you awake in panic; a stress dream traps you in absurd, frustrating everyday obstacles (missing a flight, forgetting lines, endless stairs) that leave you exhausted.',
        },
        {
          pair: 'symbol vs. echo',
          difference: 'Treating a dream image as a fixed dictionary symbol ("water always means X") can feel mechanical; reading it as a personal echo asks what real emotion or memory from your own week it quietly mirrors.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'The Setting & Its Surreal Twist',
          prompt: 'Anchor the dream visually right away: where were you, what light or weather filled the scene, and what single impossible detail felt completely normal inside the dream?',
        },
        {
          id: 'w2',
          label: 'The Central Action or Obstacle',
          prompt: 'What were you trying to reach, find, finish, or say - and what kept shifting or getting in your way?',
        },
        {
          id: 'w3',
          label: 'The Emotion Left on the Pillow',
          prompt: 'When you opened your eyes and the room came back into focus, what exact mood lingered for the next ten minutes (relief, ache, curiosity, frustration, wonder)?',
        },
        {
          id: 'w4',
          label: 'The Waking Echo',
          prompt: 'Without forcing a rigid dream-dictionary rule, what real season, pressure, or longing in your waking life might this dream be reflecting back to you?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'The Train Station With Changing Signs',
        text: 'A recurring dream I have had for nearly five years always begins inside a huge glass train station. I am holding a heavy canvas bag and trying to catch an express train to meet friends, yet every time I walk toward Platform 4, the numbers above the stairs quietly rearrange themselves. Nobody around me looks worried, and my shoes feel oddly heavy, as if I am walking through wet sand while running out of time.\n\nI always wake up slightly breathless, relieved to see my ordinary bedroom curtains. I do not believe dreams hold magical secrets, yet I have noticed a clear pattern: this station only shows up during weeks when I have taken on too many responsibilities at work and fear letting somebody down. The missing train seems like a simple stand-in for feeling rushed and unready. Whenever it visits, I take it as a quiet reminder to slow down and clear my calendar.',
        craftNote: 'Paints a universally recognizable stress dream with sharp physical details (rearranging platform numbers, shoes in wet sand) and links it sensibly to waking workload.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Discovering an Extra Room in My Old Apartment',
        text: 'One recent dream felt so vivid that its quiet mood lingered through half my morning commute. In it, I was living back in the small third-floor apartment I rented in my twenties, except behind the narrow hallway coat closet I discovered an unlocked wooden door I had somehow overlooked for years. Pushing it open, I stepped into two sunlit rooms with tall bay windows, warm pine floors, and bookshelves waiting empty along the walls. Everything smelled faintly of cedar and clean rain, and I remember standing there laughing in relief, wondering how all that open space had belonged to me the entire time.\n\nWaking up to my ordinary alarm felt oddly bittersweet, almost like losing real square footage. Thinking about it over coffee, I suspect the hidden rooms were less about real estate and more about a quiet shift happening in my waking life. After several cramped, cautious years spent staying strictly inside safe routines, I have finally started writing and sketching again on weekends. Maybe the dream was simply celebrating how much larger a familiar life feels once you open a door you forgot was yours.',
        craftNote: 'Uses a classic, resonant dream motif (the undiscovered room) with concrete sensory freshness and a gentle, earned waking interpretation.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'The Quiet Flood in the Living Room',
        text: 'Last Tuesday, just before dawn, I dreamed that the ocean had entered my childhood living room - not violently, with smashing glass or panic, but rising silently and clear as spring water until it reached the seats of the green armchairs. My parents and younger brother sat perched comfortably on the stair landing eating tangerines while brass lamps stayed lit underneath the surface, casting rippling amber nets across the ceiling. In the dream, I kept wading calmly back and forth rescuing small ridiculous objects - a bent brass compass, an address book from 2004, a chipped soup ladle - while completely ignoring the heavy furniture floating gently near the windows.\n\nWhen my eyes opened, the plot began to slip away immediately, leaving behind an unsettling mixture of tenderness and hush. Nothing in the dream obeyed daylight physics, yet its emotional grammar felt unmistakable. My parents are preparing to sell that house this spring, and for months we have handled the logistics like brisk estate agents, talking exclusively about paint colors, inspectors, and moving trucks. Underneath all that practical briskness sat quiet grief none of us had bothered to voice. The flooded house let me feel what we were busy organizing around: that the rooms themselves are drifting away, leaving only a few small, absurd, irreplaceable pieces we can actually carry in our hands.',
        craftNote: 'Achieves luminous imagery (lit lamps beneath clear water, amber nets on the ceiling) and connects dream logic smoothly to unspoken family grief.',
      },
    ],
  },

  'c07-011': {
    id: 'c07-011',
    intro: 'Sometimes a single smell, chord of music, tone of voice, or street sound bypasses logic completely and lands straight in the chest. Trace one sensory or situational trigger - warm or painful - and explore the deeper memory or story standing behind it.',
    jaIntro: 'ふとした香りや音楽のワンフレーズ、誰かの声のトーン、街の音が、理屈を飛び越えて一瞬で心を揺さぶることがあります。強い感情を引き起こすきっかけと、その奥にある記憶や背景をたどってみましょう。',
    styles: ['Reflective', 'Personal', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Sudden Sensory & Situational Triggers',
          jaTheme: '感情を一瞬で呼び起こす引き金',
          items: [
            {
              term: 'set off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Cause a sudden, strong emotional response or chain of memories.',
              example: 'The faint smell of chlorine and wet concrete instantly sets off summer-camp nostalgia in me.',
            },
            {
              term: 'hit a nerve',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Touch a sensitive emotional spot and provoke a sharper reaction than expected.',
              example: 'Being dismissed with a casual "calm down" still hits a nerve faster than an open argument.',
            },
            {
              term: 'catch me off guard',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Strike unexpectedly in an ordinary setting when your guard is down.',
              example: 'Hearing an old folk song in a grocery aisle caught me completely off guard.',
            },
            {
              term: 'bypass logic',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Trigger a gut feeling immediately before your conscious reasoning has time to react.',
              example: 'Certain smells bypass logic and return you to age eight in half a second.',
            },
            {
              term: 'instantly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Within a single heartbeat, without gradual buildup.',
              example: 'The low drone of a lawnmower on a humid evening instantly softens my mood.',
            },
          ],
        },
        {
          theme: 'The Outsized Reaction & Its Hidden Root',
          jaTheme: '強い反応の奥に隠れた記憶や背景',
          items: [
            {
              term: 'disproportionate',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Much stronger than the current minor event alone would normally explain.',
              example: 'Whenever my reaction feels disproportionate, I know an older memory is riding along.',
            },
            {
              term: 'imprint',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A lasting emotional trace left behind by an intense earlier season.',
              example: 'Years of hurried childhood mornings left an imprint that still tightens my chest at slamming doors.',
            },
            {
              term: 'flood back',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Return all at once with sudden vividness, like a wave.',
              example: 'Tasting sour plums made an entire August in my grandmother\'s backyard flood back.',
            },
            {
              term: 'carry weight',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Hold far more emotional meaning than an outsider would ever guess.',
              example: 'An ordinary phrase like "we will see" carries unexpected weight for anyone who grew up disappointed by it.',
            },
          ],
        },
        {
          theme: 'Understanding the Trigger Calmly',
          jaTheme: '反応の正体を知り、落ち着いて向き合う',
          items: [
            {
              term: 'trace back to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Follow a present reaction backward in memory to discover where it originated.',
              example: 'I can trace my sudden dread of silent rooms straight back to hospital waiting areas.',
            },
            {
              term: 'take a breath',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Pause deliberately between a trigger and your outward response.',
              example: 'Knowing my trigger lets me take a breath before reacting to an innocent coworker.',
            },
            {
              term: 'disarm',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Take away the sudden sharp power of a trigger by naming it clearly.',
              example: 'Recognizing why a tone stings does not erase it, yet naming it helps disarm the panic.',
            },
            {
              term: 'tender',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Still emotionally sensitive, whether bruised or deeply affectionate.',
              example: 'Even positive triggers can feel surprisingly tender when they remind you of people you miss.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On the surface, [sight, sound, or situation] is completely ordinary, yet for me it instantly [reaction].',
          note: 'Highlights the intriguing gap between a plain external cue and a deep inner surge.',
        },
        {
          frame: 'For years I did not understand why it hit such a nerve; only later did I trace it back to [underlying memory].',
          note: 'Guides the piece naturally from surface sensation to psychological insight.',
        },
        {
          frame: 'Seeing what stands behind the trigger does not make it vanish, yet it helps me [calmer response].',
          note: 'Offers honest self-awareness without pretending insight instantly erases human emotion.',
        },
      ],
      distinctions: [
        {
          pair: 'trigger vs. annoyance',
          difference: 'An annoyance is a plain, proportionate irritation at something currently inconvenient (a loud speaker on a bus); a trigger carries extra emotional charge pulled forward from an earlier memory, wound, or longing.',
        },
        {
          pair: 'react vs. respond',
          difference: 'Reacting happens automatically on impulse before you think; responding inserts a brief breath of awareness so you choose how to act.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'Pick One Vivid Trigger',
          prompt: 'Choose one specific sensory cue (a smell, song, sound, season) OR situational trigger (being interrupted, waiting late, slammed doors, hospital halls). Remember it can evoke deep tenderness OR sharp unease.',
        },
        {
          id: 'w2',
          label: 'The Immediate Reaction',
          prompt: 'What happens in the first three seconds - in your chest, voice, posture, or mood - before logic catches up?',
        },
        {
          id: 'w3',
          label: 'What Stands Behind It',
          prompt: 'Trace that charge backward: what earlier relationship, childhood household rule, loss, or vivid season imprinted this exact cue?',
        },
        {
          id: 'w4',
          label: 'Living With the Awareness',
          prompt: 'Now that you see the root behind the reaction, how do you handle the trigger when it surprises you in daily life?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'The Smell of Wet Asphalt in Late Summer',
        text: 'One sensory trigger that always brings a strong wave of emotion for me is the smell of warm rain hitting dry pavement in late August. The instant that earthy, sharp scent drifts through an open bus window, a sudden mix of warmth and longing floods back before I even realize why.\n\nWhen I trace it back, I know exactly where it comes from. Every summer as a teenager, my grandfather and I walked home from evening baseball practice right as sudden August showers rolled across town. We would duck under the green awning of a small corner grocery, share cold barley tea, and wait for the gutters to stop roaring. He passed away six years ago, and during busy months I barely pause to remember those walks. Yet one five-minute afternoon storm bypasses logic completely and leaves me standing on the sidewalk feeling both tenderly loved and quietly homesick.',
        craftNote: 'Demonstrates that triggers can be warm and tender as well as painful, anchoring memory in exact sensory details (green awning, cold barley tea, roaring gutters).',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Why Heavy Silence in a Room Hits a Nerve',
        text: 'Most people assume loud shouting is what rattles me, yet what actually hits a sharp nerve is the opposite: sudden, icy silence after someone looks mildly annoyed. If a colleague stops making eye contact and starts typing stiffly, or a partner walks into the kitchen answering in clipped one-word replies, my pulse climbs immediately and my chest pulls tight.\n\nFor a long time, my disproportionate anxiety embarrassed me; after all, maybe the other person simply had a headache or forgot to pay a bill. Only in my late twenties did I trace that imprint back to growing up in a household where nobody yelled, yet silent disapproval could freeze the living room for three straight days. As a child, quiet anger felt far scarier than an honest argument because you never knew what rule you had broken or when warmth would return. Naming that old connection has slowly helped disarm the panic. Now, when a room goes chilly, I take a slow breath, remind myself I am no longer nine years old, and simply ask calmly if everything is okay.',
        craftNote: 'Pinpoints a subtle, relatable interpersonal trigger (cold silence) and traces its psychological origin cleanly into a grounded adult habit.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Sound of Paper Bags Rustling Before Dawn',
        text: 'At five-thirty on a winter morning, if I happen to wake early and hear a neighbor\'s front door latch softly or a paper grocery bag rustle out in the stairwell, a sudden, unexpected ache gathers behind my throat. There is nothing sad about a neighbor leaving early for work, yet that exact acoustic combination - muffled steps, cold air slipping under a doorframe, the quiet crinkle of brown paper - carries astonishing weight.\n\nIt belongs completely to the year I spent working night shifts in a hospital records room far from home, a lonely stretch when my schedule ran backwards from everyone I loved. Coming off shift into pale blue streets while bakeries unlocked their shutters and commuters caught the first train made me feel permanently out of sync with ordinary human warmth. I eventually moved into daytime work and built a far happier life, yet my nervous system kept that dawn soundscape neatly archived.\n\nWhat surprises me now is how gently that trigger has aged. It still catches me off guard twice a winter, bringing back a brief shadow of twenty-four-year-old loneliness. Yet a second later, warmth follows right behind it: the quiet relief of being safe in my own bed, no longer on the outside looking in.',
        craftNote: 'Chooses an original, hyper-specific acoustic trigger and tracks how an old emotional imprint transforms over time without losing its quiet poignancy.',
      },
    ],
  },

  'c07-012': {
    id: 'c07-012',
    intro: 'We spend most hours leaning toward yesterday\'s regrets or tomorrow\'s errands, rarely noticing the exact weather of the room we are sitting in right now. Close your eyes for ten slow breaths and report honestly what you find beneath the surface.',
    jaIntro: '私たちは普段、昨日の反省か明日の予定ばかりに意識を向け、いまこの瞬間の自分の状態には意外と気づいていません。少し目を閉じて深呼吸し、体と心のいちばん手前にある感覚をそのまま書き留めてみましょう。',
    styles: ['Personal', 'Reflective', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Immediate Bodily & Sensory Signals',
          jaTheme: 'いま体と五感が受け取っている感覚',
          items: [
            {
              term: 'settle',
              pos: 'verb',
              depth: 'core',
              meaning: 'Slow down and sink gently into stillness after motion or tension.',
              example: 'Once my eyelids close, it takes three slow breaths before my shoulders begin to settle.',
            },
            {
              term: 'hum',
              pos: 'noun',
              depth: 'core',
              meaning: 'A steady, soft low sound from appliances, distant traffic, or quiet thoughts.',
              example: 'With my eyes shut, I suddenly notice the gentle hum of the ceiling fan and rain on the eaves.',
            },
            {
              term: 'tightness',
              pos: 'noun',
              depth: 'core',
              meaning: 'Mild held tension in the chest, brow, neck, or stomach.',
              example: 'I thought I felt completely relaxed until I noticed a faint tightness right between my eyebrows.',
            },
            {
              term: 'warmth',
              pos: 'noun',
              depth: 'core',
              meaning: 'Gentle physical or emotional comfort spreading calmly through you.',
              example: 'Afternoon sunlight pressing lightly against my closed eyelids carries an unexpected warmth.',
            },
          ],
        },
        {
          theme: 'Subtle Present-Moment Moods',
          jaTheme: '言葉にしにくい「いまここ」の気分',
          items: [
            {
              term: 'in-between',
              pos: 'adj',
              depth: 'core',
              meaning: 'Neither strongly up nor strongly down; resting quietly between clear labels.',
              example: 'Right now I feel oddly in-between: mildly tired from work, yet quietly hopeful about the evening.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Free from rush for a brief pocket of minutes.',
              example: 'For the first time since breakfast, these five quiet minutes feel completely unhurried.',
            },
            {
              term: 'faintly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Softly and subtly, noticeable only when you pause to listen.',
              example: 'Underneath ordinary calm, I feel faintly restless about an email I still have not answered.',
            },
            {
              term: 'stillness',
              pos: 'noun',
              depth: 'core',
              meaning: 'Quiet, unmoving calm in a room or in attention.',
              example: 'Closing my eyes turns an ordinary break into a tiny pocket of stillness.',
            },
            {
              term: 'surface',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Rise gently into conscious notice once busy chatter quiets down.',
              example: 'When the screen disappears, smaller feelings I ignored all morning quietly surface.',
            },
          ],
        },
        {
          theme: 'Noticing Without Editing or Fixing',
          jaTheme: 'ジャッジせずにそのまま見つめる',
          items: [
            {
              term: 'check in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Pause briefly to observe your true inner state honestly.',
              example: 'Taking thirty seconds to check in reveals far more than rushing straight into the next chore.',
            },
            {
              term: 'as it is',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Accepted plainly in its present shape without trying to improve or hide it.',
              example: 'It feels oddly relieving to let a mildly tired mood exist just as it is.',
            },
            {
              term: 'present',
              pos: 'adj',
              depth: 'core',
              meaning: 'Fully awake to the actual room and minute you are inhabiting.',
              example: 'Feeling my feet flat on the floorboards brings me cleanly back to being present.',
            },
            {
              term: 'unspool',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Slowly unwind like coiled thread once tight attention loosens.',
              example: 'Halfway through a slow exhale, the rush of the afternoon begins to unspool.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When I close my eyes, the very first thing I notice is not an emotion, but [physical sound or sensation].',
          note: 'Grounds an introspective prompt immediately in concrete present-tense reality.',
        },
        {
          frame: 'At first I would have answered "fine," yet sitting still for ten seconds reveals [more exact layered state].',
          note: 'Models emotional granularity moving past automatic default answers.',
        },
        {
          frame: 'There is nothing dramatic happening in this minute, only [quiet honest inventory].',
          note: 'Gives permission for understated, truthful reflection rather than invented drama.',
        },
      ],
      distinctions: [
        {
          pair: 'calm vs. numb',
          difference: 'Calm stays vividly awake to small sensations, breath, and quiet warmth; numb dulls feeling altogether as a protective wall against overload.',
        },
        {
          pair: 'noticing vs. analyzing',
          difference: 'Noticing simply observes what is right here ("my jaw is tight, the radiator is clicking, I feel mildly relieved"); analyzing immediately starts asking why and trying to fix or judge it.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'Three Immediate Body Clues',
          prompt: 'Close your eyes for ten seconds right now. Scan quickly without fixing anything: what do you feel in your forehead, shoulders, breathing, stomach, or hands?',
        },
        {
          id: 'w2',
          label: 'Sounds & Room Weather',
          prompt: 'With sight turned off, what two quiet background sounds or air temperatures step forward immediately?',
        },
        {
          id: 'w3',
          label: 'Skip "Fine" or "Tired"',
          prompt: 'Replace vague labels with two more exact words for the flavor of this exact minute (e.g., quietly relieved, faintly impatient, unhurried, half-awake, hopeful, wrung out).',
        },
        {
          id: 'w4',
          label: 'One Small Truth Hovering Nearby',
          prompt: 'What single thought, relief, or unfinished task keeps tapping quietly at the edge of your attention right now?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Slightly Tired, Quietly Glad',
        text: 'When I close my eyes for a moment right now, the very first thing I notice is how warm the mug of tea feels near my left elbow and how softly rain is tapping the glass outside. My shoulders were lifted half an inch without my noticing; as soon as I exhale, they drop down and feel much heavier.\n\nIf someone had asked me five minutes ago how I felt, I would have said "fine" automatically. Sitting still for ten seconds, though, I feel a mix of ordinary tiredness and quiet relief. Today was long and noisy, and my eyes ache a little from staring at spreadsheets. Underneath the fatigue, however, I feel genuinely glad that the day is mostly done and that nothing urgent is waiting for me tonight. Just resting in this quiet chair feels surprisingly good.',
        craftNote: 'Moves effortlessly from sensory grounding (warm mug, tapping rain, lifted shoulders) past an automatic "fine" into an honest everyday mood.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Two Layers Under One Quiet Breath',
        text: 'Shutting my eyes right now feels like stepping out of a busy lobby into a dim hallway. Immediately, small background sounds step forward: the refrigerator humming in the next room, a distant delivery van braking at the corner, the faint dry scratch of my own sleeve against the wooden desk. In my body, my jaw is clenched just slightly, carrying the leftover momentum of a rushed afternoon.\n\nChecking in honestly, my mood feels decidedly in-between. On the top layer sits a thin film of restlessness - a half-finished presentation waiting for tomorrow morning, plus a mild itch to check whether a friend replied to my message. Yet staying still for three more breaths lets something steadier surface underneath: a quiet contentment with this exact room, the cool air coming off the windowpane, and the simple pleasure of having twenty unhurried minutes belonging to nobody else. Nothing needs to be solved before I open my eyes; letting both layers sit together as they are already softens the tightness in my chest.',
        craftNote: 'Distinguishes a noisy surface layer (restlessness) from a quieter deeper layer (contentment) with crisp present-tense observation.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Weather Report From Inside Closed Eyelids',
        text: 'The instant I close my eyes, the bright architecture of the desk dissolves into warm muted red behind my lids, and the room widens by ear. A ceiling vent breathes softly overhead; two floors below, someone shuts a mailbox with a metallic click. Without sight organizing my attention toward clocks and tabs, my body sends up a brisk, unedited report: forearms lightly fatigued from typing, lower back asking for a walk, breath sitting higher in the ribs than it needs to.\n\nAnd emotionally? Not joy, not sorrow, but a clear, slightly cool autumn transparency - the feeling of standing in a doorway between a crowded month that just closed and an unwritten one that has not yet made demands. Faintly at the edge hovers an old familiar tug of anticipation, half wondering what comes next, half tempted to rush ahead and draft tomorrow\'s list. Yet for the length of three unhurried inhales, the urgency unspools cleanly.\n\nOpening my eyes again, the exact same coffee ring, notebook, and gray sky return, unchanged by a millimeter. Only the pace inside my chest has shifted, trading speed for presence.',
        craftNote: 'Writes with rare sensory exactness (warm muted red behind closed lids, metallic mailbox click) and captures a subtle, unnamed mood without melodrama.',
      },
    ],
  },

  'c07-013': {
    id: 'c07-013',
    intro: 'Almost everyone winces during the first five seconds of hearing their own recorded voice, because bone conduction makes us sound warmer inside our own skulls than through a microphone. Look past that initial cringe and study what your unscripted cadence, pauses, and habits actually reveal.',
    jaIntro: '自分の録音した声を聴くと、最初は誰でも少し気恥ずかしくなるものです。けれどその違和感の奥に耳を澄ませると、話す速さや口癖、間合いの取り方など、普段は気づかない自分の思考の癖が見えてきます。',
    styles: ['Reflective', 'Analytical', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Voice Quality, Rhythm & Speech Habits',
          jaTheme: '声の響き・テンポ・話し方の癖',
          items: [
            {
              term: 'cadence',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The natural rise, fall, and rhythmic flow of someone\'s spoken voice.',
              example: 'Listening back, I noticed my cadence speeds up whenever I feel unsure of my point.',
            },
            {
              term: 'filler words',
              pos: 'noun',
              depth: 'core',
              meaning: 'Habitual spoken bridges like "um," "like," "you know," or "basically."',
              example: 'I had no idea I leaned on filler words twice per sentence until I heard a two-minute voice memo.',
            },
            {
              term: 'trail off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Let your voice grow quieter and fade out near the end of a sentence.',
              example: 'Whenever I share an unpopular opinion, my voice tends to trail off at the final three words.',
            },
            {
              term: 'rush through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Speak too quickly over an important thought out of nerves or habit.',
              example: 'Listening closely showed me how often I rush through pauses instead of letting an idea land.',
            },
            {
              term: 'unscripted',
              pos: 'adj',
              depth: 'core',
              meaning: 'Spoken naturally in the moment without notes or rehearsed phrasing.',
              example: 'My unscripted tone sounded warmer and far more human than my formal presentation voice.',
            },
          ],
        },
        {
          theme: 'The Strange Shock of Hearing Yourself From Outside',
          jaTheme: '外側から自分の声を聴く違和感と発見',
          items: [
            {
              term: 'cringe',
              pos: 'verb',
              depth: 'core',
              meaning: 'Shrink back in brief embarrassment when noticing your own awkwardness.',
              example: 'I always cringe for the first ten seconds of playback before curiosity finally takes over.',
            },
            {
              term: 'disorienting',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Briefly strange and unfamiliar, making you see yourself from a new angle.',
              example: 'Hearing your own laugh come out of a phone speaker is weirdly disorienting at first.',
            },
            {
              term: 'hedge',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Soften a statement with cautious cushions like "maybe," "kind of," or "I guess."',
              example: 'Playing back my commentary exposed how much I hedge even opinions I genuinely care about.',
            },
            {
              term: 'sound like',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Give a listener a specific emotional impression through tone alone.',
              example: 'To my surprise, I sounded much calmer and friendlier than I felt while recording.',
            },
          ],
        },
        {
          theme: 'Turning Playback Into Quiet Self-Knowledge',
          jaTheme: '録音の気づきを表現力へ活かす',
          items: [
            {
              term: 'land cleanly',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Finish a spoken thought clearly and steadily so a listener absorbs it.',
              example: 'A half-second of silence after a strong sentence lets the point land cleanly.',
            },
            {
              term: 'self-editing',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Interrupting or correcting your own thoughts mid-sentence before finishing.',
              example: 'The recording caught my habit of constant self-editing whenever I speak in a second language.',
            },
            {
              term: 'brighten',
              pos: 'verb',
              depth: 'core',
              meaning: 'Become noticeably livelier and warmer in pitch and energy.',
              example: 'My voice immediately brightened the second I stopped reciting facts and told a real story.',
            },
            {
              term: 'honestly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Plainly and without trying to impress an imagined listener.',
              example: 'Once I forgot the red recording timer, I began speaking much more honestly.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'During the first ten seconds of playback, all I could think was [initial reaction]; then I started noticing [real observation].',
          note: 'Mirrors the authentic listening arc from quick discomfort to sharp insight.',
        },
        {
          frame: 'What surprised me most was the contrast between how [topic A] sounded and how my voice shifted when I mentioned [topic B].',
          note: 'Highlights vocal emotion and authenticity in a deeply engaging way.',
        },
        {
          frame: 'Hearing myself as another person hears me taught me one small habit I want to adjust: [concrete vocal takeaway].',
          note: 'Closes cleanly with practical, voice-respecting growth.',
        },
      ],
      distinctions: [
        {
          pair: 'hesitation vs. pause',
          difference: 'A hesitation sounds scattered and apologetic ("um, well, sort of, I mean...") while scrambling for control; a pause is deliberate quiet air that gives both speaker and listener room to think.',
        },
        {
          pair: 'polished vs. natural',
          difference: 'Polished sounds smooth and rehearsed yet can occasionally feel distant; natural keeps small breaths, warmth, and honest rhythm that make a listener trust the speaker.',
        },
      ],
    },
    worksheet: {
      archetype: 'Emotional Anatomy & Mindful Mapping',
      jaArchetype: '感情の解剖と内面の整理',
      steps: [
        {
          id: 'w1',
          label: 'Pick Your Two-Minute Topic',
          prompt: 'Choose one ordinary subject to speak freely about for 1-2 minutes (a film you just saw, your morning, a mild opinion, or advice for a friend) - hit record and talk without stopping.',
        },
        {
          id: 'w2',
          label: 'Past the First-Five-Seconds Cringe',
          prompt: 'Listen back once completely. Notice your speed, breathing, filler words, hedging, or where your voice naturally rose or trailed off.',
        },
        {
          id: 'w3',
          label: 'Where Your Voice Came Alive',
          prompt: 'At which exact moment in the recording did your tone brighten, slow down, or sound genuinely comfortable and warm?',
        },
        {
          id: 'w4',
          label: 'One Discovery to Keep',
          prompt: 'What surprised you kindly about how other people actually hear you, and what one tiny habit (like pausing instead of filling silence) do you want to try next time?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Faster Than I Realized, Warmer Than I Feared',
        text: 'I recorded myself for two minutes talking about why I prefer autumn to summer, and when I pressed play, I cringed right away. My voice sounded slightly higher and much faster than it sounds inside my own head. I also noticed that I said "actually" and "you know" at least six times whenever I was searching for the next thought.\n\nListening a second time, though, was surprisingly encouraging. Even with a few small pauses and one tangled sentence, I sounded much friendlier and clearer than I expected. In my mind, I always worry that I sound stiff or nervous when speaking English aloud. On the recording, my voice brightened the moment I started describing crisp mornings and roasted sweet potatoes. Hearing myself from the outside taught me two simple things: slow down near the ends of sentences, and trust my natural tone a little more.',
        craftNote: 'Captures the classic surprise of voice playback honestly, turning initial embarrassment into two specific, encouraging observations.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'How Hedging Hides Inside Casual Speech',
        text: 'For this exercise, I recorded three unscripted minutes answering a straightforward question: whether remote work has improved how teams collaborate. Listening back analytically felt like reading an X-ray of my own conversational habits. What jumped out immediately was not my accent or vocabulary, which were perfectly understandable; it was how heavily I hedge before making a plain claim.\n\nIn three minutes, I heard myself say "I guess," "sort of," and "maybe this is just me" almost every time I introduced an actual point. Even more telling, my cadence stayed crisp while giving background facts, then trailed off softly right at the final four words of my main conclusion, as if politely apologizing for holding a view. The moments that landed cleanly were the two places where I paused silently for one full beat instead of filling the air with "um." Recording myself turned an invisible speech reflex into something concrete I can actually practice: finish the sentence, let the last word stay audible, and let silence do the breathing.',
        craftNote: 'Uses an exact analytical lens ("an X-ray of my own conversational habits") to uncover hedging and trailing pitch rather than superficial worries.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Meeting the Stranger Who Speaks for Me',
        text: 'Hearing a recording of yourself speaking freely is a mildly disorienting reunion with someone everyone else already knows well. I propped my phone against a stack of books and talked for three minutes about a neighborhood café that recently closed after twenty years. During the first fifteen seconds of playback, my attention snagged predictably on surface quirks - a brisker tempo than I imagined, an abrupt little laugh I apparently use right before admitting something sentimental.\n\nPast that threshold, something quieter caught my ear. Halfway through the memo, I forgot the red timer altogether while recalling the owner\'s habit of sliding an extra napkin under wobbly saucer legs. Instantly, the self-editing vanished. My pace slowed, the filler words thinned out, and a steady, unhurried cadence stepped forward that reminded me unmistakably of my mother\'s storytelling voice - a resemblance I had never once noticed from inside my own head.\n\nThat small experiment left me unexpectedly gentler toward myself. Most of our speaking anxiety comes from imagining a harsh outside critic inspecting every syllable. Actually stepping into the listener\'s chair revealed something far warmer: a perfectly human voice that sounds truest the exact second it stops monitoring itself and starts caring about what it is trying to say.',
        craftNote: 'Moves past surface speech critique into a deeply human discovery (hearing a parent\'s storytelling cadence emerge once self-monitoring drops).',
      },
    ],
  },
}
