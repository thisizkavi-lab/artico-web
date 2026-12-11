// Batch 4: t04 Love, Dating & Relationship Perspectives (25 prompts)
// Subcategories: t04-a (8 prompts), t04-b (8 prompts), t04-c (9 prompts)

export const BATCH_04_PROMPTS = {
  'c03-009': {
    id: 'c03-009',
    intro: 'People rarely give and receive affection in identical ways, and small misunderstandings often come down to speaking different emotional dialects. Notice the quiet habits through which you express care, and the moments when someone else\'s gesture actually lands.',
    jaIntro: '愛情の伝え方と感じ取り方は人それぞれで、すれ違いの多くはその違いから生まれます。自分が普段どのように好意を示し、どんな瞬間に大切にされていると実感するのかを言葉にしてみましょう。',
    styles: ['Personal', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Everyday Ways of Showing Care',
          jaTheme: '日常のなかで愛情を示すかたち',
          items: [
            {
              term: 'acts of service',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Practical, helpful actions done to make another person\'s day easier.',
              example: 'My partner rarely writes long notes, yet his acts of service, like scraping snow off my windshield at six in the morning, speak clearly.',
            },
            {
              term: 'words of affirmation',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Spoken or written praise, gratitude, and encouragement that confirm affection.',
              example: 'Even a brief text saying "I am proud of how you handled that meeting" means more to me than flowers.',
            },
            {
              term: 'undivided attention',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Full mental presence with someone, free from phones or side distractions.',
              example: 'Putting both phones in another room over dinner gave us the kind of undivided attention we had been missing all month.',
            },
            {
              term: 'check in on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Contact someone briefly to see how they are feeling or managing.',
              example: 'Whenever a friend has a tough doctor\'s appointment, I set a reminder to check in on them that evening.',
            },
            {
              term: 'quietly attentive',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Observant of small needs and preferences without making a show of it.',
              example: 'She is quietly attentive, always noticing when someone\'s glass is empty or when a crowded room is wearing me down.',
            },
          ],
        },
        {
          theme: 'Feeling Seen & Appreciated',
          jaTheme: '理解され、大切にされている実感',
          items: [
            {
              term: 'feel seen',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Sense that another person truly understands who you are beneath surface habits.',
              example: 'I felt genuinely seen when he remembered the exact neighborhood bakery I had mentioned once in passing.',
            },
            {
              term: 'thoughtful gesture',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A small, deliberate act showing someone kept your tastes or comfort in mind.',
              example: 'Bringing me an extra pair of wool socks for a cold train ride was such a thoughtful gesture.',
            },
            {
              term: 'register emotionally',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Actually reach the heart and feel meaningful rather than merely polite.',
              example: 'Expensive gifts look impressive on paper, yet they barely register emotionally for me compared with an unhurried walk.',
            },
            {
              term: 'reassurance',
              pos: 'noun',
              depth: 'core',
              meaning: 'Words or steady behavior that calm doubt and confirm loyalty.',
              example: 'After a stressful week, a simple word of reassurance keeps small insecurities from snowballing.',
            },
            {
              term: 'reciprocate',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Respond to someone\'s kindness or affection with comparable care in return.',
              example: 'Once I learned he values physical warmth, I made a conscious effort to reciprocate with more hugs and closeness.',
            },
          ],
        },
        {
          theme: 'Mismatched Signals & Translation',
          jaTheme: '愛情表現のすれ違いと歩み寄り',
          items: [
            {
              term: 'get lost in translation',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Fail to be recognized for its intended warmth because two people read gestures differently.',
              example: 'Her careful advice was meant to protect me, but it got lost in translation and sounded like criticism.',
            },
            {
              term: 'take for granted',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Stop noticing or appreciating steady kindness because it has become routine.',
              example: 'It is easy to take someone\'s daily errands for granted until you realize how much quiet energy they spend on you.',
            },
            {
              term: 'meet halfway',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Adjust your habits so both people feel cared for in ways they recognize.',
              example: 'We had to meet halfway: I spoke up more openly with compliments, and he started leaving his laptop closed on Sunday mornings.',
            },
            {
              term: 'read between the lines',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Notice unspoken meaning behind someone\'s ordinary actions or understated remarks.',
              example: 'Growing up in a reserved household taught me to read between the lines of a quiet favor.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When I care about someone, my instinct is to [action], though what actually makes me feel loved is [different action].',
          note: 'Highlights the common gap between how we give affection and how we receive it.',
        },
        {
          frame: 'It took me a while to realize that [person]\'s version of "I love you" sounded like [ordinary habit].',
          note: 'Frames a gentle shift in perspective using a concrete everyday detail.',
        },
        {
          frame: 'A grand gesture is flattering, yet what really stays with me is [specific small moment].',
          note: 'Contrasts public romance with lived intimacy without sounding cynical.',
        },
      ],
      distinctions: [
        {
          pair: 'affection vs. validation',
          difference: 'Affection expresses warmth and fondness toward someone; validation confirms that their feelings, effort, or perspective make sense and matter.',
        },
        {
          pair: 'thoughtful vs. extravagant',
          difference: 'Thoughtful gestures reflect close attention to a specific person regardless of cost; extravagant gestures emphasize scale or expense and can sometimes miss the person entirely.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性の視点',
      steps: [
        {
          id: 'w1',
          label: 'Your default giving habit',
          prompt: 'When someone you care about is tired, stressed, or celebrating, what is the very first thing you naturally do for them without thinking?',
        },
        {
          id: 'w2',
          label: 'A moment you truly felt cared for',
          prompt: 'Recall one ordinary, specific gesture someone did for you that stayed in your memory far longer than they probably realized.',
        },
        {
          id: 'w3',
          label: 'The gap between giving and receiving',
          prompt: 'Do you show love in the same language you hope to receive, or is there an interesting mismatch (for example, doing favors for others while secretly craving spoken warmth)?',
        },
        {
          id: 'w4',
          label: 'Learning another person\'s dialect',
          prompt: 'Have you ever had to translate someone else\'s unfamiliar way of showing care, or ask clearly for what helps you feel appreciated?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Small Favors and Unhurried Time',
        text: "When I care about someone, I usually show it through practical help. I am not the most poetic speaker, and big romantic speeches make me slightly self-conscious. Instead, I remember how my friends take their coffee, pick up medicine when my sister has a cold, or double-check train schedules so nobody gets stranded in the rain. To me, making life a little smoother for someone is the clearest way to say they matter.\n\nWhat makes me feel loved, though, is slightly different. More than gifts or favors, I value undivided attention. When a friend or partner puts their phone face down across the table and genuinely listens to an ordinary story about my Tuesday, I feel valued right away. I also appreciate small words of affirmation, like a quick message thanking me for something I did.\n\nOver time, I have learned not to assume everyone reads affection the same way. Some people need to hear warmth out loud, while others feel it through steady presence. Paying attention to those small differences has made my closest relationships calmer and much warmer.",
        craftNote: 'Separates giving and receiving cleanly across two short paragraphs and grounds each abstract idea in everyday details (coffee orders, rain schedules, a phone placed face down).',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Love Spelled in Grocery Bags',
        text: "If you asked my closest friends for my love language, they would probably laugh and say \"mildly bossy logistics.\" Whenever someone I love is going through a rough week, my brain switches straight into project-manager mode. I drop off soup, offer to proofread their cover letter, or quietly replace the dead batteries in their TV remote. It is not glamorous, and nobody writes pop songs about fixing a loose cabinet hinge, yet acts of service are how my affection comes out naturally.\n\nThe funny part is that I do not necessarily want someone to manage my errands in return. What actually melts my defenses is hearing specific, honest appreciation. A compliment like \"You made tonight feel easy for everyone\" will keep me smiling for three days, whereas an expensive birthday gift picked out in a hurry barely registers emotionally.\n\nFor years, my brother and I kept missing each other\'s signals because he teases people he loves while I try to feed them. Once I learned to read between the lines of his dry jokes, and he realized my leftover pasta containers were basically handwritten letters, we finally started speaking the same language.",
        craftNote: 'Uses playful self-awareness ("mildly bossy logistics") and a specific sibling contrast to turn a familiar pop-psychology concept into a fresh personal piece.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Learning to Translate Quiet Care',
        text: "I used to treat the idea of love languages like a neat personality quiz: pick your primary category, hand it to the people around you, and wait to be understood. Living with other adults quickly cured me of that simplicity. Affection turns out to be less like a fixed label and more like a household dialect you inherit without noticing, then spend your twenties translating.\n\nIn my own life, I give care mostly through watchful preparation. I notice when a partner\'s sneakers are wearing thin, when a friend needs an excuse to leave a loud party early, or when silence is kinder than advice. Because those gestures feel obvious to me, I used to grow quietly hurt when someone did not reciprocate in the exact same register. It took an awkward, honest conversation with someone I loved to see how much of his care was getting lost in translation. While I was scanning for practical help, he was offering steady physical closeness and unhurried Sunday afternoons, assuming his presence said everything.\n\nNow I think of feeling loved less as receiving one preferred currency and more as being noticed accurately. Sometimes that looks like a hand on my shoulder in a crowded subway car; sometimes it is a single line of reassurance after a mistake. The deepest appreciation happens when two people stop insisting on their native dialect and take the trouble to learn a few fluent phrases in the other\'s.",
        craftNote: 'Re-examines the prompt\'s central concept through an extended metaphor (dialect and translation), moving from early expectation to adult reciprocity without preachiness.',
      },
    ],
  },

  'c03-010': {
    id: 'c03-010',
    intro: 'Imagining a good partner is easy when you list flattering adjectives, yet real partnership lives in how two people handle boredom, disagreement, and ordinary weekdays. Think past cinematic perfection to the everyday qualities that make a relationship steady and alive.',
    jaIntro: '理想のパートナーを美辞麗句で並べるのは簡単ですが、実際の関係は退屈な平日や意見の食い違いをどう乗り越えるかに表れます。映画のような完璧さではなく、日々を共に過ごしたいと思える本質的な資質を考えてみましょう。',
    styles: ['Reflective', 'Personal', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Emotional Steadiness & Trust',
          jaTheme: '心の安定と信頼の土台',
          items: [
            {
              term: 'emotional availability',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Willingness to stay open, responsive, and present through both joy and discomfort.',
              example: 'Charm wears thin quickly if a partner lacks basic emotional availability during difficult weeks.',
            },
            {
              term: 'dependable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Consistently following through on promises so the other person feels safe relying on you.',
              example: 'Knowing someone is dependable lets you relax instead of bracing for last-minute excuses.',
            },
            {
              term: 'safe harbor',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A relationship that feels calming and non-judgmental when outside life grows stressful.',
              example: 'A healthy relationship should feel like a safe harbor at the end of a bruising workday, not a second performance.',
            },
            {
              term: 'have each other\'s backs',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Support and defend one another reliably, especially under pressure.',
              example: 'They disagree privately about small habits, yet in front of everyone else they always have each other\'s backs.',
            },
            {
              term: 'consistently',
              pos: 'adv',
              depth: 'core',
              meaning: 'In a steady, predictable way over time rather than only in high-energy bursts.',
              example: 'Showing up consistently on ordinary Tuesdays matters far more to me than occasional grand gestures.',
            },
          ],
        },
        {
          theme: 'Navigating Conflict & Repair',
          jaTheme: '意見の対立と修復のしかた',
          items: [
            {
              term: 'fight fair',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Disagree honestly without insults, cheap shots, or dragging up settled mistakes.',
              example: 'You learn more about a partner by how they fight fair than by how charming they are on vacation.',
            },
            {
              term: 'own up to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Admit a mistake clearly without deflecting blame or making excuses.',
              example: 'It lowers the temperature of an argument immediately when either person can own up to being snappy.',
            },
            {
              term: 'keep score',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Track favors, chores, or past faults competitively to prove who contributes more.',
              example: 'Resentment builds fast when two people start keeping score over every sink full of dishes.',
            },
            {
              term: 'repair after a rift',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Reconnect deliberately and mend trust after an argument or misunderstanding.',
              example: 'Every couple has bad evenings; what separates lasting ones is the willingness to repair after a rift.',
            },
            {
              term: 'defensive',
              pos: 'adj',
              depth: 'core',
              meaning: 'Quick to resist feedback or treat gentle honesty as a personal attack.',
              example: 'Trying to solve a tiny household issue becomes exhausting when one person immediately turns defensive.',
            },
          ],
        },
        {
          theme: 'Shared Life & Individual Space',
          jaTheme: '共に歩む喜びと個人の余白',
          items: [
            {
              term: 'mutual respect',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Equal regard for each other\'s judgment, boundaries, and dignity.',
              example: 'Without mutual respect, affection eventually starts to feel uneven and fragile.',
            },
            {
              term: 'breathing room',
              pos: 'noun',
              depth: 'core',
              meaning: 'Healthy space for separate friendships, solo hobbies, and quiet thought.',
              example: 'Good partners stay close while giving each other enough breathing room to remain distinct individuals.',
            },
            {
              term: 'bring out the best in',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Encourage another person\'s warmth, curiosity, and courage simply through how you treat them.',
              example: 'My ideal partner is someone who brings out the best in me without trying to remodel my personality.',
            },
            {
              term: 'easy silence',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Comfortable quiet shared with someone when neither person feels pressured to fill the air.',
              example: 'Sitting together on a long train ride in easy silence tells me more about compatibility than two hours of small talk.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'To me, a good partner is less about [surface trait] and more about how someone behaves when [ordinary test].',
          note: 'Moves the reader past checklist adjectives into observable character.',
        },
        {
          frame: 'My ideal relationship leaves room for both [closeness] and [independence].',
          note: 'Captures healthy balance cleanly in a single memorable sentence.',
        },
        {
          frame: 'I would rather be with someone who [imperfect but honest habit] than someone who [polished illusion].',
          note: 'Sharpens values through realistic contrast.',
        },
      ],
      distinctions: [
        {
          pair: 'chemistry vs. compatibility',
          difference: 'Chemistry is the immediate spark of attraction and lively energy; compatibility is how well two people\'s values, communication styles, and daily rhythms actually fit over time.',
        },
        {
          pair: 'compromise vs. self-erasure',
          difference: 'Compromise means two people adjust willingly while keeping their core identity intact; self-erasure means one person repeatedly shrinks their own needs just to avoid friction.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性の視点',
      steps: [
        {
          id: 'w1',
          label: 'The ordinary weekday test',
          prompt: 'Skip vacations and anniversaries: what would an ordinary tired Wednesday evening look like inside your ideal relationship?',
        },
        {
          id: 'w2',
          label: 'How conflict should feel',
          prompt: 'When you and a partner disagree strongly, what specific habit makes you feel respected rather than shut down or dismissed?',
        },
        {
          id: 'w3',
          label: 'Closeness versus space',
          prompt: 'How much of life do you want to share closely, and what personal space, friendships, or solitude would you want both people to protect?',
        },
        {
          id: 'w4',
          label: 'One non-negotiable quality',
          prompt: 'If you had to choose one quiet trait (curiosity, kindness under stress, humor, reliability) that matters more than almost anything else, which one wins and why?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Kindness on Ordinary Days',
        text: "To me, a good partner is someone who makes everyday life feel calmer and warmer, not more complicated. Anyone can be polite and charming on a fun weekend trip, yet real character shows up on tiring weekdays when plans fall apart or someone catches a cold. I value a person who is dependable, listens without rushing to interrupt, and treats strangers with the same courtesy they show to me.\n\nIn my ideal relationship, both people can be completely honest without walking on eggshells. We would not have to agree on every movie, meal, or political detail, as long as we fight fair and own up to mistakes when we are wrong. I also like the idea of easy silence, where we can sit in the same room reading or cooking without feeling pressured to entertain each other every minute.\n\nAbove all, a good partnership should feel like a team. You share the heavy days, celebrate each other\'s small wins, and still give one another breathing room to stay yourself.",
        craftNote: 'Anchors an abstract question ("what makes a good partner") in realistic weekday tests and concrete behavior rather than a list of vague virtues.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Less Fireworks, More Repair',
        text: "When people describe an ideal relationship, they often picture effortless harmony, as if two well-matched adults never snap at each other in traffic or misread a tired tone of voice. I no longer believe in frictionless romance. What actually makes someone a great partner, in my eyes, is how they handle the moments when harmony breaks.\n\nA good partner does not keep score over who washed the dishes twice in a row, and they do not freeze you out for two days over a minor misunderstanding. Instead, they stay curious enough to ask what went wrong and steady enough to repair after a rift. That kind of emotional availability creates trust you cannot fake with big surprises.\n\nMy ideal relationship balances closeness with real independence. I want a partner who has their own friends, private obsessions, and opinions that occasionally push back against mine. At the same time, when life genuinely turns hard, there is zero doubt that we have each other\'s backs. A relationship like that may look quiet from the outside, yet inside it feels extraordinarily generous.",
        craftNote: 'Challenges a common cliché right in the opening paragraph ("effortless harmony"), then defines partnership through conflict repair and healthy independence.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Someone You Can Think Out Loud With',
        text: "If I had to reduce good partnership to one quiet signal, it would be whether you feel freer in the other person\'s company than you do when performing for the rest of the world. Many people confuse intensity with intimacy, mistaking nervous anticipation for a deep bond. A truly good partner does the opposite: they lower the background noise of your life so your real temperament can surface.\n\nFor me, that rests on two traits that rarely get top billing in movies: generosity of interpretation and humor under inconvenience. Generosity of interpretation means assuming, when I am clumsy or preoccupied, that I am human rather than careless. Humor under inconvenience means that when a flight is delayed or dinner burns, we can laugh together before the evening curdles into blame. Neither trait prevents real disagreements, of course, yet both keep disagreement from eroding mutual respect.\n\nMy ideal relationship is not a merger where two people lose their edges; it is a long conversation with plenty of breathing room. I want to share groceries, rent, and half-formed thoughts over morning coffee, while still noticing how much remains wonderfully separate about the person sitting across the table. Chemistry can start a story, yet steady curiosity is what keeps two people turning the pages together.",
        craftNote: 'Coins two vivid behavioral phrases ("generosity of interpretation" and "humor under inconvenience") and closes with a calm distinction between chemistry and sustained curiosity.',
      },
    ],
  },

  'c03-011': {
    id: 'c03-011',
    intro: 'The partner we dream up at sixteen or twenty often reflects what we admired from a distance, or what we thought would impress other people. Looking at how that picture has changed is one of the clearest ways to measure your own growing self-knowledge.',
    jaIntro: '10代や20代前半に思い描いていた理想の相手像には、当時の憧れや周囲の目線が色濃く映っているものです。その像がいま大切にしているものとどう変わったかをたどると、自分自身の成長が見えてきます。',
    styles: ['Reflective', 'Personal', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Youthful Fantasy & Surface Appeal',
          jaTheme: '若いころの憧れと外的な魅力',
          items: [
            {
              term: 'checklist',
              pos: 'noun',
              depth: 'core',
              meaning: 'A rigid list of ideal traits someone expects a future partner to match.',
              example: 'At nineteen, I carried around a ridiculous mental checklist covering everything from height to favorite bands.',
            },
            {
              term: 'swept off your feet',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Overwhelmed quickly by dramatic romance or dazzling charm.',
              example: 'Back then, I thought real love meant being swept off your feet by someone mysterious and unpredictable.',
            },
            {
              term: 'glamorous',
              pos: 'adj',
              depth: 'core',
              meaning: 'Exciting, stylish, or enviable on the surface.',
              example: 'I used to mistake a glamorous lifestyle for an interesting personality.',
            },
            {
              term: 'brooding',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Quietly intense, moody, or emotionally guarded in a way that can seem romantic in fiction.',
              example: 'Teenage movies convinced me that brooding silence was deep; adulthood taught me it is mostly tiring.',
            },
            {
              term: 'look good on paper',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Appear impressive by credentials or status, even if real compatibility is missing.',
              example: 'Several people I admired in college looked good on paper, yet our actual conversations felt strangely stiff.',
            },
          ],
        },
        {
          theme: 'Outgrowing Old Criteria',
          jaTheme: '過去の基準を手放す変化',
          items: [
            {
              term: 'outgrow',
              pos: 'verb',
              depth: 'core',
              meaning: 'Become too mature or self-aware for a habit, desire, or belief you once held.',
              example: 'I gradually outgrew the need to date someone who impressed my social circle.',
            },
            {
              term: 'shift priorities',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Change which values matter most as your life circumstances evolve.',
              example: 'Working full time and caring for aging parents shifted my priorities away from drama and toward steadiness.',
            },
            {
              term: 'wear thin',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Lose its charm or patience over time after repeated exposure.',
              example: 'Witty sarcasm feels thrilling on a first date, yet it wears thin fast during a stressful move.',
            },
            {
              term: 'mistake intensity for',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Confuse high emotional highs and lows with genuine depth or devotion.',
              example: 'In my early twenties, I repeatedly mistook nervous intensity for true connection.',
            },
            {
              term: 'hindsight',
              pos: 'noun',
              depth: 'core',
              meaning: 'Clearer understanding of past choices only after time has passed.',
              example: 'With hindsight, I can see I was looking for someone to validate my confidence rather than share a life.',
            },
          ],
        },
        {
          theme: 'Mature Values & Grounded Attraction',
          jaTheme: '年齢を重ねて気づいた本質的な魅力',
          items: [
            {
              term: 'peace of mind',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Calm emotional steadiness free from constant guessing or anxiety.',
              example: 'These days, peace of mind feels far more romantic to me than unpredictable butterflies.',
            },
            {
              term: 'pull your weight',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Contribute a fair share of daily effort, planning, and emotional labor.',
              example: 'Nothing looks more attractive in your thirties than a partner who notices what needs doing and pulls their weight.',
            },
            {
              term: 'self-awareness',
              pos: 'noun',
              depth: 'core',
              meaning: 'Honest recognition of one\'s own habits, limits, and emotional triggers.',
              example: 'I now value quiet self-awareness much more than effortless confidence.',
            },
            {
              term: 'grounded',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Emotionally balanced, realistic, and unpretentious.',
              example: 'Over time I stopped chasing brilliance alone and started appreciating people who are genuinely grounded.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When I was younger, I imagined my ideal partner as [youthful picture]; now I pay far more attention to [current value].',
          note: 'Creates a clear before-and-after backbone in one sentence.',
        },
        {
          frame: 'What I used to call "[exciting label]" eventually started to look like "[honest reality]."',
          note: 'Captures maturity through a sharp, wry re-labeling.',
        },
        {
          frame: 'It was not that I lowered my standards; it was that I traded [surface criteria] for [lived qualities].',
          note: 'Reframes changing tastes as sharper discernment rather than settling.',
        },
      ],
      distinctions: [
        {
          pair: 'butterflies vs. steadiness',
          difference: 'Butterflies describe a nervous flutter of excitement or uncertainty early on; steadiness describes calm assurance that does not keep you guessing where you stand.',
        },
        {
          pair: 'charisma vs. kindness',
          difference: 'Charisma captures attention in a room and dazzles strangers; kindness governs how someone treats you in private when nobody is watching.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性の視点',
      steps: [
        {
          id: 'w1',
          label: 'Your younger blueprint',
          prompt: 'Think back to your teens or early twenties: what specific look, talent, personality type, or movie-style trait did you think your ideal partner had to have?',
        },
        {
          id: 'w2',
          label: 'Where that picture came from',
          prompt: 'Was that younger ideal shaped by books, films, friends\' opinions, or qualities you wished you had yourself?',
        },
        {
          id: 'w3',
          label: 'What reality taught you',
          prompt: 'What experience (a relationship, a close friendship, or watching couples you admire) made some items on that old list fade in importance?',
        },
        {
          id: 'w4',
          label: 'What matters now',
          prompt: 'Which two or three grounded qualities top your list today that your younger self might have overlooked as "boring"?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Trading Excitement for Peace of Mind',
        text: "When I was a teenager, my picture of an ideal partner came straight out of movies and novels. I imagined someone tall, effortlessly witty, a little mysterious, and full of big spontaneous surprises. I thought sharing the exact same taste in music and books was proof of destiny, and I rarely thought about what everyday life together would actually feel like.\n\nNow that I am older, that old checklist makes me smile. Taste in music is fun to share, yet it does not help much when both people are exhausted after work or trying to agree on a budget. Today, I pay far more attention to patience, honesty, and everyday warmth. I appreciate someone who keeps their promises, listens carefully, and knows how to apologize without turning defensive.\n\nI do not feel like I lowered my standards as I grew up. In fact, finding someone genuinely kind and dependable feels much rarer than finding someone dramatic. Peace of mind turned out to be far more attractive than I ever guessed at eighteen.",
        craftNote: 'Uses a clear before-and-after structure and reframes maturity warmly ("I do not feel like I lowered my standards") with clean, accessible vocabulary.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Retiring the Mysterious Genius',
        text: "At nineteen, my romantic taste could be summarized as \"anyone who looks slightly miserable in a coffee shop while reading a thick paperback.\" I was convinced that brooding intensity meant a brilliant inner life, and that cheerful, organized people were probably dull. I also kept an absurd checklist of identical hobbies, as if a good couple had to operate like a two-person book club.\n\nReal adulthood dismantled that fantasy in record time. Dating someone emotionally unreadable feels poetic for about three weeks; by week four, you are simply tired of guessing whether they are upset or just hungry. Meanwhile, watching happy couples around me shifted my priorities completely. The relationships I actually envied were not the flashy ones, but the ones where two people laughed easily in grocery store aisles and pulled their weight without speeches.\n\nToday, my younger self would probably call my ideal partner painfully practical. Give me someone grounded, curious, and kind to tired waiters. Mystery is wonderful in a detective novel, but in a shared kitchen, I will take clarity every time.",
        craftNote: 'Opens with an immediately funny visual image ("slightly miserable in a coffee shop") and pairs witty contrast with genuine self-knowledge.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'From Projection to Recognition',
        text: "Looking back, the partner I invented in my early twenties was less a real human being than a polished mirror. I imagined someone who looked good on paper: articulate in crowded rooms, ambitious, culturally fluent, effortlessly composed. With hindsight, I can see that I was drawn to qualities I hoped would borrow confidence for my own uncertain self. I was imagining an audience and a status symbol at the same time, mistaking admiration from afar for intimacy.\n\nExperience quietly rewrote that blueprint. A few seasons of real work, family worry, and one relationship full of dazzling highs and exhausting lows taught me how quickly surface charisma wears thin. What survived scrutiny were traits my twenty-year-old self barely had words for: emotional steadiness, self-awareness, and the humility to change one\'s mind when presented with good evidence. I stopped asking whether someone would impress my friends across a dinner table and started asking whether I liked who I became after spending a slow Sunday afternoon with them.\n\nThe biggest shift is that I no longer expect a partner to complete a missing piece of me or match every taste I hold. I am looking for a grounded adult with their own inner weather, someone whose curiosity meets mine honestly. Desire did not fade with age; it simply moved deeper, from fantasy into recognition.",
        craftNote: 'Diagnoses the psychology behind youthful ideals ("a polished mirror") and traces a subtle shift from status-based desire to grounded self-awareness.',
      },
    ],
  },

  'c03-012': {
    id: 'c03-012',
    intro: 'Breakups rarely follow a tidy schedule, and the advice people repeat can feel strangely hollow in the first few weeks. Consider what actually steadies you when a relationship ends, from small daily routines to the honest boundaries that help you let go.',
    jaIntro: '別れの痛みはきれいに段階通りには進まず、よくある励ましの言葉もすぐには響かないことがあります。関係が終わったあと、実際に心を支え、少しずつ前を向く助けになった習慣や距離の取り方を振り返ってみましょう。',
    styles: ['Reflective', 'Personal', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Immediate Aftermath & Grief',
          jaTheme: '別れ直後の喪失感と揺れ',
          items: [
            {
              term: 'sink in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually become emotionally real after an initial feeling of shock or numbness.',
              example: 'The breakup did not fully sink in until Sunday evening, when I caught myself reaching for my phone to share a joke.',
            },
            {
              term: 'muscle memory',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Automatic daily habits tied to a former partner that linger after the relationship ends.',
              example: 'Half the ache of a breakup is emotional muscle memory, like still buying their favorite snacks out of habit.',
            },
            {
              term: 'ruminate',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Replay the same conversations and "what if" questions endlessly in your mind.',
              example: 'Staying alone in my apartment all weekend only gave me more room to ruminate on our last argument.',
            },
            {
              term: 'raw',
              pos: 'adj',
              depth: 'core',
              meaning: 'Freshly painful and easily triggered by small reminders.',
              example: 'During the first month, everything felt too raw to listen to our old playlists.',
            },
            {
              term: 'clean break',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A clear, unambiguous end to romantic contact so both people can heal.',
              example: 'As painful as it felt at first, making a clean break saved us from months of confusing late-night texts.',
            },
          ],
        },
        {
          theme: 'Practical Anchors & Coping',
          jaTheme: '日常を立て直す具体的な支え',
          items: [
            {
              term: 'lean on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Accept emotional support and practical company from trusted friends or family.',
              example: 'Letting myself lean on two close friends instead of pretending I was fine made a huge difference.',
            },
            {
              term: 'mute or unfollow',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Step back from an ex\'s social-media updates to protect your peace of mind.',
              example: 'I had to mute his profile for a few months so my mood stopped rising and falling with a five-second photo.',
            },
            {
              term: 'reclaim your routine',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Rebuild ordinary daily habits around your own rhythms and interests again.',
              example: 'Cooking small meals just for myself and walking a different route to work helped me reclaim my routine.',
            },
            {
              term: 'sit with the sadness',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Allow grief to pass naturally instead of rushing to numb or distract yourself.',
              example: 'Trying to stay booked every single night only delayed the hurt; sitting with the sadness for an hour actually eased it.',
            },
            {
              term: 'gradually',
              pos: 'adv',
              depth: 'core',
              meaning: 'Little by little over time, without expecting sudden overnight relief.',
              example: 'The heaviness lifted gradually, showing up first as one afternoon when I forgot to check the clock.',
            },
          ],
        },
        {
          theme: 'Closure & Moving Forward',
          jaTheme: '区切りと前へ進む力',
          items: [
            {
              term: 'closure',
              pos: 'noun',
              depth: 'core',
              meaning: 'A settled inner sense that a chapter has ended and no longer needs another explanation.',
              example: 'I learned the hard way that real closure usually comes from inside you, not from one final coffee talk.',
            },
            {
              term: 'turn the page',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Leave a past chapter behind honestly and open space for what comes next.',
              example: 'Packing away the box of concert stubs finally helped me turn the page.',
            },
            {
              term: 'rose-colored glasses',
              pos: 'idiom',
              depth: 'core',
              meaning: 'A selective memory that recalls only the happy moments while erasing real incompatibilities.',
              example: 'Lonely nights made me view the relationship through rose-colored glasses until I reread my own journal.',
            },
            {
              term: 'make peace with',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Accept an ending calmly without bitterness or lingering resentment.',
              example: 'Eventually I made peace with the fact that two decent people can still be wrong for each other.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'At first, my instinct after a breakup is to [coping reflex], but what actually helps is [healthier practice].',
          note: 'Contrasts an automatic reaction with hard-earned self-knowledge.',
        },
        {
          frame: 'The hardest part was not [dramatic event], but [small daily habit that vanished].',
          note: 'Captures the authentic texture of everyday grief.',
        },
        {
          frame: 'Moving forward did not mean erasing the good memories; it meant [honest reframing].',
          note: 'Models mature, non-bitter emotional balance.',
        },
      ],
      distinctions: [
        {
          pair: 'distraction vs. recovery',
          difference: 'Distraction temporarily keeps your mind occupied during acute pain; recovery involves processing what happened so the memory stops controlling your present choices.',
        },
        {
          pair: 'closure vs. answers',
          difference: 'Answers are explanations from the other person, which often remain incomplete; closure is the personal decision to stop waiting for another explanation and move ahead.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性の視点',
      steps: [
        {
          id: 'w1',
          label: 'Your honest first reaction',
          prompt: 'Right after a breakup (or a major ending), do you tend to withdraw quietly, stay overly busy, talk it through with friends, or replay every detail?',
        },
        {
          id: 'w2',
          label: 'What did NOT help',
          prompt: 'What common habit or well-meaning advice (checking their social media, rushing into a rebound, forcing instant positivity) ended up making things harder?',
        },
        {
          id: 'w3',
          label: 'Concrete lifelines',
          prompt: 'Name two small, practical actions (a walking route, a boundary around texting, a conversation, a creative outlet) that genuinely steadied you.',
        },
        {
          id: 'w4',
          label: 'The quiet sign you were healing',
          prompt: 'How did you notice that the worst had passed and that you were genuinely moving forward rather than just pushing feelings down?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Small Routines That Carry You Through',
        text: "When a relationship ends, the hardest part for me is the sudden quiet in ordinary parts of the day. Even when you know a breakup was the right decision, your habits take time to catch up. For the first few weeks, I let myself feel sad without rushing to pretend everything is fine.\n\nTwo simple choices have always helped me move forward. First, I make a clean break from checking my ex\'s messages or social media, because watching their daily updates only keeps the hurt raw. Second, I lean on simple physical routines: walking in the morning, cooking a warm meal, and meeting one or two trusted friends who do not mind listening to the same story twice.\n\nGradually, the empty spaces start feeling like my own life again instead of something missing. Moving on rarely happens in one dramatic moment. It usually arrives quietly, on an ordinary afternoon when you realize you laughed without forcing it.",
        craftNote: 'Combines emotional honesty with two concrete, actionable recovery habits in crisp, dignified General American prose.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Stopping the Highlight Reel',
        text: "My worst habit after a breakup is rewriting history through rose-colored glasses. The minute someone is gone, my brain edits out all the exhausting misunderstandings and plays a highlight reel of our three best weekends on repeat. Left alone with that loop, I can easily spend weeks ruminating on whether one different sentence could have saved everything.\n\nWhat finally broke that cycle for me was writing down an honest, unvarnished list of why the relationship had not worked. Not an angry list, just plain facts: our different schedules, the conversations we kept avoiding, the quiet loneliness I had felt even while sitting next to each other. Whenever nostalgia hit at eleven at night, rereading those notes brought me back to earth faster than any motivational quote.\n\nI also learned to reclaim my routine deliberately. I rearranged my bedroom, picked up a Saturday pottery class I had postponed for two years, and gave myself permission to stop chasing one final talk for closure. Making peace with an ending turned out to be much simpler once I stopped asking the past to explain itself.",
        craftNote: 'Focuses on one recognizable psychological pitfall (selective nostalgia) and introduces an unusual, grounded tool (a factual non-angry list) that gives the essay real voice.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Untangling the Muscle Memory',
        text: "People speak about breakups as though they happen in a single afternoon, the moment keys are returned and a door closes. In practice, a relationship ends twice: once in conversation, and then a hundred smaller times in muscle memory. You reach for your phone to photograph an odd street sign they would have liked, or hesitate at the supermarket before remembering you no longer buy dark roast coffee. Those small reflexes hurt more than the grand farewell because they catch you off guard.\n\nEarly on, I tried to outrun that ache by packing my calendar until I barely had time to breathe. It worked for ten days, until the exhaustion caught up and left me emptier than before. What actually moved me forward was far less dramatic: respecting a clean break so hope did not keep resetting the clock, letting a few close friends sit with me in ordinary company, and allowing grief to take up a measured hour instead of fighting it all day.\n\nEventually, I stopped treating the relationship as wasted time or a verdict on my worth. Two decent people can care for each other deeply and still discover they are pulling toward different futures. Once I made peace with that truth, the memories stopped feeling like a locked room and became what they always were: one real chapter inside a larger life.",
        craftNote: 'Builds around an exact, memorable observation ("ends twice: once in conversation, and then a hundred smaller times in muscle memory") and achieves depth through plain, restrained imagery.',
      },
    ],
  },

  'c03-013': {
    id: 'c03-013',
    intro: 'Heartbreak is not limited to romantic endings, though romance often gives it its sharpest edge; it is any loss that knocks the floor out from under your expectations. Rather than summarizing the whole timeline, try stepping into one clear scene and tracing how you found your footing again.',
    jaIntro: '心が折れるような喪失は、恋愛の終わりだけでなく、信じていた未来が崩れた瞬間にも訪れます。出来事のすべてを説明しようとするより、一つの鮮やかな場面と、そこから少しずつ立ち直った過程を描いてみましょう。',
    styles: ['Narrative', 'Personal', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'The Turning Point & Shock',
          jaTheme: '心が折れた瞬間と衝撃',
          items: [
            {
              term: 'blindsided',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Caught completely off guard by painful news you did not see coming.',
              example: 'I had noticed his quiet mood all week, yet I still felt completely blindsided when he said he was moving away alone.',
            },
            {
              term: 'hollow',
              pos: 'adj',
              depth: 'core',
              meaning: 'Strangely empty inside, as if normal feeling has suddenly drained away.',
              example: 'Riding the bus home afterward, I did not even cry; I just felt cold and hollow.',
            },
            {
              term: 'pull the rug out',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Suddenly remove the stability or future someone was counting on.',
              example: 'Hearing that she had been unsure for months felt like having the rug pulled out from under two shared years.',
            },
            {
              term: 'unravel',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Come apart slowly thread by thread until something can no longer hold together.',
              example: 'Looking back, I could trace the exact autumn when our plans began to unravel.',
            },
            {
              term: 'ache',
              pos: 'noun',
              depth: 'core',
              meaning: 'A steady, dull emotional pain that lingers quietly underneath daily life.',
              example: 'For weeks, a dull ache sat right behind my ribs whenever I woke up before the alarm.',
            },
          ],
        },
        {
          theme: 'Sensory Memory & Aftermath',
          jaTheme: '記憶に残る風景と余韻',
          items: [
            {
              term: 'etched in memory',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Remembered with startling visual or sensory sharpness long after the event.',
              example: 'The yellow streetlight reflecting off the wet curb outside that cafe is still etched in my memory.',
            },
            {
              term: 'go through the motions',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Carry out daily tasks automatically while feeling emotionally absent.',
              example: 'All through November I answered emails and showed up to class, mostly just going through the motions.',
            },
            {
              term: 'heavy silence',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A quiet room or pause charged with unspoken grief or tension.',
              example: 'A heavy silence settled over the kitchen while we both stared at two untouched mugs of tea.',
            },
            {
              term: 'linger',
              pos: 'verb',
              depth: 'core',
              meaning: 'Stay present longer than expected instead of fading cleanly away.',
              example: 'Even after I packed his books into a cardboard box, the smell of his cedar soap lingered in the hallway.',
            },
          ],
        },
        {
          theme: 'Slow Mending & Perspective',
          jaTheme: '静かな回復と新しい景色',
          items: [
            {
              term: 'find your footing',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Regain emotional steadiness and confidence after being shaken.',
              example: 'It took a full spring, yet I gradually found my footing again without hardening my heart.',
            },
            {
              term: 'soften with time',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Lose its sharp sting as months pass and new experiences accumulate.',
              example: 'The memory never disappeared completely, yet its sharpest edges softened with time.',
            },
            {
              term: 'resilient',
              pos: 'adj',
              depth: 'core',
              meaning: 'Able to endure hurt and recover warmth without breaking permanently.',
              example: 'Surviving that winter showed me I was far more resilient than my cautious younger self had believed.',
            },
            {
              term: 'carry forward',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Keep the wisdom or tenderness from a painful chapter as you enter the next.',
              example: 'What I carried forward was not bitterness, but a much clearer sense of how honestly I want to love.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'What I remember most vividly from that evening is not what was said, but [one concrete physical detail].',
          note: 'Anchors an emotional scene in sensory truth rather than melodrama.',
        },
        {
          frame: 'For a long stretch afterward, I was mostly [quiet daily habit], waiting for [feeling] to pass.',
          note: 'Conveys the slow middle stretch of recovery naturally.',
        },
        {
          frame: 'Recovery did not arrive all at once; I noticed it first when [small turning moment].',
          note: 'Avoids tidy cinematic endings in favor of believable human healing.',
        },
      ],
      distinctions: [
        {
          pair: 'disappointed vs. heartbroken',
          difference: 'Disappointment stings when a hope or plan falls short; heartbreak reaches deeper, shaking your sense of attachment, trust, or imagined future.',
        },
        {
          pair: 'numb vs. healed',
          difference: 'Feeling numb is a short-term protective pause right after shock; feeling healed means you can remember the loss honestly while still welcoming new warmth.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性の視点',
      steps: [
        {
          id: 'w1',
          label: 'One concrete scene',
          prompt: 'Instead of retelling the entire relationship, choose one specific hour, room, phone call, or street corner where the heartbreak became real.',
        },
        {
          id: 'w2',
          label: 'The small detail that stuck',
          prompt: 'What tiny physical detail from that day (weather, a mug, a train announcement, an object left behind) still sits clearly in your memory?',
        },
        {
          id: 'w3',
          label: 'The middle stretch',
          prompt: 'What did the quiet weeks right afterward actually look like, and who or what helped you get through them without pretending to be fine?',
        },
        {
          id: 'w4',
          label: 'What softened or changed',
          prompt: 'Looking back now, what small moment told you that you were recovering, and what did you carry forward into the rest of your life?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Walking Back Into Spring',
        text: "The sharpest heartbreak I have felt happened three years ago, when someone I had dated for two years told me he was taking a job overseas and did not want to try long distance. We had talked about moving into a small apartment together that summer, so his decision felt like having the rug pulled out from under me. I still remember sitting across from him at a quiet diner, watching my coffee go cold while I tried to understand how quickly a shared future could vanish.\n\nFor the first month, I mostly went through the motions at work and came home early to sit in the dark. Everything around my neighborhood reminded me of him. Gradually, my older sister pulled me out of that fog by inviting me on long Sunday walks by the river. We did not even talk about the breakup half the time; we just walked and bought warm bread on the way back.\n\nBy spring, the heavy ache had softened with time. That experience hurt deeply, yet it also showed me how steady my family was and how resilient I could be on my own.",
        craftNote: 'Frames a genuine narrative arc cleanly across three paragraphs: concrete turning scene, believable middle fog, and quiet grounded recovery.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Two Keys on a Kitchen Counter',
        text: "We did not end with shouting. Looking back, I almost wish we had, because anger gives you something solid to push against. Instead, Daniel stood in my narrow kitchen on a rainy Tuesday in October and explained, gently and politely, that he had stopped imagining a future with me. When he set my spare apartment key beside the fruit bowl, the tiny metallic click sounded louder than anything he had said.\n\nAfter the door shut, I felt strangely hollow rather than tearful. The tears waited until Friday, when I opened the freezer and saw the mint ice cream I never eat myself. Over the next two months, I stopped fighting the grief and gave myself small, ordinary goals: keep the plants alive, answer friends\' texts honestly instead of writing \"all good!\", and cook something new every Sunday.\n\nRecovery arrived on an ordinary February morning when I walked past his old subway stop and realized my stomach had not tightened. I still think kindly of him when his birthday passes, yet the memory no longer owns the room. I found my footing slowly, and I came out far clearer about wanting someone who chooses me without hesitation.",
        craftNote: 'Uses an exact auditory image (the metallic click of a spare key) and a poignant domestic trigger (mint ice cream) to show heartbreak instead of merely naming it.',
      },
      {
        depth: 'Advanced',
        angle: 'Sensory & Descriptive',
        title: 'What Stayed After November',
        text: "The afternoon our relationship unraveled, an early November sleet was tapping lightly against the bus-shelter glass. Maya kept adjusting the cuff of her wool coat while she spoke, her voice careful, as if she were setting down something already cracked. I remember nodding politely, almost proud of how composed I sounded, while the streetlamps flickered on along Fourth Avenue and turned the wet asphalt amber. Only later, unlocking my dark apartment alone, did the silence hit with its full weight.\n\nHeartbreak has an odd physics. You expect grief to announce itself in big dramatic storms, yet mostly it lives in the margins: waking ten minutes before dawn with a dull ache behind your ribs, catching the faint scent of someone\'s citrus shampoo in a pharmacy aisle, hearing half a song bleed from a passing car. For six weeks I moved through work like an actor reciting familiar lines, waiting for feeling to return to my hands.\n\nWhat mended me was not one wise piece of advice, but the stubborn ordinary beauty of continuing to live. A coworker slid a paper cup of hot cider onto my desk without asking questions; I learned to make broth from scratch; I started sketching strangers on the commuter train again. The memory of that wet November curb is still etched in me, yet its sting has softened into gratitude for how completely I was able to care, and quiet proof that a broken heart does not stay closed forever.",
        craftNote: 'Weaves sensory atmosphere (sleet, amber wet asphalt, citrus shampoo, paper cup of cider) into a quiet emotional progression from shock to renewed openness.',
      },
    ],
  },

  'c03-014': {
    id: 'c03-014',
    intro: 'A first crush or first love carries a special kind of voltage because everything feels brand new and slightly oversized. Whether it turned into a real relationship or stayed an unspoken daydream across a classroom, small clumsy details bring that memory to life.',
    jaIntro: '初恋や初めて誰かに強く惹かれた記憶には、すべてが新しく少し大げさに感じられた頃ならではの熱があります。実った恋でも、教室の向こう側から見ていただけの片思いでも、少し不器用な細部を添えると生き生きと描けます。',
    styles: ['Narrative', 'Personal', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'First Spark & Daydreaming',
          jaTheme: '初めてのときめきと空想',
          items: [
            {
              term: 'head over heels',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Completely, enthusiastically smitten with someone.',
              example: 'By the second week of summer camp, I was head over heels for the counselor who played acoustic guitar poorly.',
            },
            {
              term: 'infatuation',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An intense, short-lived rush of admiration built largely on imagination.',
              example: 'Looking back, it was classic teenage infatuation, yet at fourteen it felt as serious as anything in my life.',
            },
            {
              term: 'tongue-tied',
              pos: 'adj',
              depth: 'core',
              meaning: 'Too shy or flustered to say a normal sentence when someone you like walks up.',
              example: 'I rehearsed witty remarks all afternoon, then turned completely tongue-tied the second she borrowed a pen.',
            },
            {
              term: 'hyper-aware',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Intensely conscious of every movement, glance, or laugh from a particular person.',
              example: 'Having a crush in high school meant becoming hyper-aware of the exact sound of one pair of sneakers in the hallway.',
            },
            {
              term: 'daydream',
              pos: 'verb',
              depth: 'core',
              meaning: 'Drift into pleasant imagined scenarios while supposed to be focusing on something else.',
              example: 'I spent half of tenth-grade geometry daydreaming about sitting next to him on the school bus.',
            },
          ],
        },
        {
          theme: 'Awkward Signals & Small Rituals',
          jaTheme: '不器用なサインとささやかな習慣',
          items: [
            {
              term: 'play it cool',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Pretend to be calm and unbothered while secretly feeling very nervous.',
              example: 'I tried desperately to play it cool, which mostly resulted in nodding too fast and knocking over my backpack.',
            },
            {
              term: 'unrequited',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Felt strongly by one person without being returned in the same way.',
              example: 'Even though that first crush stayed unrequited, it still taught me what tenderness felt like.',
            },
            {
              term: 'linger around',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Stay casually near a place hoping to bump into someone by "coincidence."',
              example: 'I suddenly developed a deep interest in the library return desk just so I could linger around after fourth period.',
            },
            {
              term: 'blush furiously',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Turn unmistakably red in the face from sudden shyness or embarrassment.',
              example: 'Whenever my friends teased me within earshot of him, I would blush furiously and stare at my shoelaces.',
            },
          ],
        },
        {
          theme: 'Looking Back With Tenderness',
          jaTheme: '懐かしさとやさしい振り返り',
          items: [
            {
              term: 'innocent',
              pos: 'adj',
              depth: 'core',
              meaning: 'Simple, unguarded, and untouched by adult cynicism or calculation.',
              example: 'There was something wonderfully innocent about how holding hands at the movie theater felt like a major milestone.',
            },
            {
              term: 'fondly',
              pos: 'adv',
              depth: 'core',
              meaning: 'With gentle affection and warm nostalgia.',
              example: 'I still think fondly of that clumsy summer, even though we lost touch years ago.',
            },
            {
              term: 'bittersweet',
              pos: 'adj',
              depth: 'core',
              meaning: 'Carrying warm sweetness mixed with a faint ache of nostalgia or loss.',
              example: 'Hearing that old song on the radio brings back a bittersweet flash of walking home from band practice.',
            },
            {
              term: 'first draft of love',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An early, imperfect experience of affection that teaches you how your heart responds.',
              example: 'My first relationship did not last past college, yet it was a generous first draft of love.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'At the time, [tiny ordinary moment] felt as momentous as [exaggerated comparison].',
          note: 'Captures the oversized emotional scale of a first crush with warmth and light humor.',
        },
        {
          frame: 'I never actually told [person] how I felt, yet I spent months [small comical or tender habit].',
          note: 'Works effortlessly for unspoken crushes and teenage daydreams.',
        },
        {
          frame: 'Looking back now, I smile less at [person] than at [your younger self\'s earnestness].',
          note: 'Adds reflective maturity at the close without mocking your younger self.',
        },
      ],
      distinctions: [
        {
          pair: 'infatuation vs. lasting affection',
          difference: 'Infatuation is an intense rush fueled mostly by novelty and imagination; lasting affection grows steadier as you learn someone\'s real quirks and flaws.',
        },
        {
          pair: 'nostalgic vs. regretful',
          difference: 'Nostalgic recalls a past season with warm tenderness while staying glad to be in the present; regretful wishes you could undo what happened.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性の視点',
      steps: [
        {
          id: 'w1',
          label: 'Setting the scene',
          prompt: 'How old were you, where did you usually see this person (a classroom, neighborhood street, part-time job, club), and what first caught your eye?',
        },
        {
          id: 'w2',
          label: 'The small ridiculous or sweet habit',
          prompt: 'What quiet thing did you do because of that crush (taking a longer route, memorizing a song, getting suddenly tongue-tied)?',
        },
        {
          id: 'w3',
          label: 'One vivid exchange',
          prompt: 'Recall a single tiny moment, conversation, or glance between you two that felt unforgettable at the time.',
        },
        {
          id: 'w4',
          label: 'How it looks from today',
          prompt: 'How did it end or fade, and what makes you smile fondly about that younger version of yourself now?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Two Seats Ahead in History Class',
        text: "My first real crush happened in tenth grade, on a boy named Kevin who sat two rows ahead of me in world history. He was not the loudest student in school, which was probably why I noticed him. He always drew tiny, neat maps in the corners of his notebook and lent extra pencils without ever asking for them back.\n\nFor almost six months, I was completely tongue-tied whenever he turned around to ask about the homework. I suddenly cared far more about arriving to fourth period on time, and I would play it cool while secretly memorizing every song he mentioned liking. One rainy afternoon, we ended up sharing an awning outside the school gate while waiting for our buses, and he offered me half of his dry sweater sleeve to wipe my glasses. I thought about that ten-minute conversation for an entire month.\n\nNothing formal ever came of it, because his family moved to another town the following summer. Still, I think fondly of how innocent that feeling was, before adult worries ever complicated things.",
        craftNote: 'Uses warm, ordinary high-school specifics (tiny notebook maps, wiping glasses under a rainy awning) to make a universal experience feel personal and vivid.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'My Brief Career as a Chess Enthusiast',
        text: "When I was fifteen, I joined my school\'s chess club despite barely knowing how the knight moved. My sudden passion for strategy had nothing to do with Bobby Fischer and everything to do with Hannah, a quiet junior who always wore mismatched wool socks and beat everyone on the board in under twelve minutes.\n\nEvery Wednesday afternoon, I sat across from far better players, losing heroically just so I could linger around the same classroom for an extra hour. Whenever Hannah walked over to glance at my hopeless position, I would blush furiously and make an even worse move to prove I was completely relaxed. Once, she actually complimented my defense before politely checkmating me in four turns, and I walked home feeling ten feet tall.\n\nThat crush stayed entirely unrequited, and I quit chess the week she graduated. Even now, though, I cannot pass a wooden chessboard without grinning at my fifteen-year-old self: completely hopeless at playing it cool, yet wonderfully willing to sit through forty-five minutes of confusion just to share a room with someone I admired.",
        craftNote: 'Anchors the story in a funny, specific premise (joining chess club solely for a crush) and lands a warm closing reflection on youthful earnestness.',
      },
      {
        depth: 'Advanced',
        angle: 'Sensory & Descriptive',
        title: 'The Summer of Warm Asphalt and Cassette Tapes',
        text: "The first time I truly fell in love, I was nineteen and working the evening shift at a small neighborhood bookstore that smelled of cardboard boxes and floor polish. Leo worked at the sandwich counter two doors down. Around eight o\'clock, when foot traffic thinned and the August heat finally broke, he would prop our screen door open with one canvas sneaker and bring over two paper cups of iced lemon water.\n\nWhat startled me was not drama, but how sharply the ordinary world came into focus around him. I became hyper-aware of tiny details: the flour smudge near his collarbone, the crooked grin he gave when he mispronounced an author\'s name, the way the streetlamp outside turned the bookstore dust golden as we locked up. We spent that summer trading handwritten mix lists and walking three miles down quiet residential blocks because neither of us wanted the night to finish.\n\nWhen fall returned, we went to universities in different states and drifted apart with the quiet clumsiness of people who do not yet know how to hold onto something across distance. It remains bittersweet when I smell lemon peel or warm pavement after rain, yet I am glad that my first draft of love was that generous. It set a quiet standard for how alive and unguarded affection can feel.",
        craftNote: 'Sustains rich, understated sensory texture (cardboard boxes, flour smudge, golden bookstore dust, lemon peel) without slipping into sentimentality.',
      },
    ],
  },

  'c11-001': {
    id: 'c11-001',
    intro: 'Few romantic phrases spark quicker debate than "love at first sight." Is that jolt across a crowded room genuine intuition, a trick of selective hindsight, or simply an intense first spark that still needs time to become love?',
    jaIntro: '「一目惚れ」ほど意見が分かれる恋愛表現もありません。初対面の瞬間に走る衝撃は本物の直感なのか、後づけの記憶なのか、それとも愛へと育つ前の強い火花にすぎないのか、自分の見解を整理してみましょう。',
    styles: ['Conversational', 'Reflective', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Instant Spark & First Impressions',
          jaTheme: '一瞬の引力と第一印象',
          items: [
            {
              term: 'instant spark',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An immediate, unmistakable burst of attraction or curiosity upon meeting someone.',
              example: 'I definitely believe in an instant spark, even if real love takes months to prove itself.',
            },
            {
              term: 'magnetic',
              pos: 'adj',
              depth: 'core',
              meaning: 'Naturally drawing your attention and interest without trying.',
              example: 'There was something magnetic about her calm laugh the moment she walked into the studio.',
            },
            {
              term: 'hit it off',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Connect warmly and effortlessly right from the very first conversation.',
              example: 'We hit it off so fast at the bookstore event that we talked until the staff turned off the lights.',
            },
            {
              term: 'gut feeling',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A quick, instinctive impression formed before conscious analysis catches up.',
              example: 'Sometimes a gut feeling picks up on warmth and humor before you can list a single logical reason.',
            },
            {
              term: 'jolt of recognition',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A sudden, startling sense that a stranger already feels strangely familiar.',
              example: 'She described meeting her husband not as fireworks, but as a quiet jolt of recognition.',
            },
          ],
        },
        {
          theme: 'Skepticism & Selective Memory',
          jaTheme: '懐疑的な視点と記憶の補正',
          items: [
            {
              term: 'lust at first sight',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Strong physical attraction mistaken in the moment for deeper emotional love.',
              example: 'Most stories people call love at first sight are really just lust at first sight with better publicity.',
            },
            {
              term: 'project onto',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Imagine qualities onto a stranger that reflect your own wishes rather than who they actually are.',
              example: 'When you barely know someone, it is easy to project an entire dream personality onto a nice smile.',
            },
            {
              term: 'rewrite the beginning',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Remember an ordinary first meeting as destiny only after a relationship succeeds.',
              example: 'Happy couples love to rewrite the beginning and forget all the other people who gave them the exact same flutter.',
            },
            {
              term: 'superficial',
              pos: 'adj',
              depth: 'core',
              meaning: 'Based only on surface appearance rather than character or lived experience.',
              example: 'Judging a lifelong match in ten seconds strikes me as a little too superficial to call love.',
            },
          ],
        },
        {
          theme: 'How Real Love Builds',
          jaTheme: '時間をかけて育つ愛',
          items: [
            {
              term: 'slow burn',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Attraction that develops gradually through friendship, trust, and shared moments.',
              example: 'My strongest relationships have all been a slow burn rather than an overnight lightning strike.',
            },
            {
              term: 'grow on someone',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually become more appealing as you get to know a person\'s real self.',
              example: 'At first I thought he was overly quiet, yet his dry humor grew on me week by week.',
            },
            {
              term: 'earned over time',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Built through real experience, honesty, and reliability rather than instant chance.',
              example: 'To me, love is something earned over time, not a switch flipped across a crowded cafe.',
            },
            {
              term: 'curiosity',
              pos: 'noun',
              depth: 'core',
              meaning: 'A genuine eagerness to discover how another person thinks and lives.',
              example: 'First sight can spark intense curiosity; what happens in the months after decides whether it becomes love.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I believe in [attraction / an instant spark] at first sight, yet I hesitate to call it love until [condition].',
          note: 'Draws a crisp, thoughtful distinction instead of a flat yes-or-no answer.',
        },
        {
          frame: 'What looks like destiny in hindsight is often just [more realistic explanation].',
          note: 'Introduces gentle skepticism with clear logic.',
        },
        {
          frame: 'Even so, I would never dismiss [unexpected experience], because [human reason].',
          note: 'Leaves room for surprise and lived stories that break neat theories.',
        },
      ],
      distinctions: [
        {
          pair: 'attraction vs. love',
          difference: 'Attraction is an involuntary pull toward someone\'s look, energy, or presence; love involves knowing the whole person and actively caring for their well-being.',
        },
        {
          pair: 'intuition vs. projection',
          difference: 'Intuition notices subtle real cues in someone\'s warmth or manner; projection fills in blanks with fantasy before you have real evidence.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性の視点',
      steps: [
        {
          id: 'w1',
          label: 'Your honest definition of "love"',
          prompt: 'Before answering yes or no, what does the word "love" require for you (knowledge, trust, time, or an unmistakable feeling)?',
        },
        {
          id: 'w2',
          label: 'An experience or story you have seen',
          prompt: 'Have you ever felt an instant spark with someone, or watched a couple who claimed they knew right away? What happened afterward?',
        },
        {
          id: 'w3',
          label: 'The trap of hindsight',
          prompt: 'How often do people remember a first glance as "destiny" simply because the relationship later worked out, while forgetting sparks that fizzled?',
        },
        {
          id: 'w4',
          label: 'Your nuanced conclusion',
          prompt: 'Where do you land: do you trust instant chemistry, prefer a slow burn, or see first sight as the opening match rather than the whole fire?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Candid & Grounded',
        title: 'An Instant Spark Is Not the Whole Story',
        text: "I do not really believe in love at first sight, though I definitely believe in strong attraction at first sight. You can walk into a room, notice someone\'s smile or relaxed energy, and feel an immediate pull toward them. That feeling is completely real, and it can be the exciting start of a great story.\n\nStill, to me, love requires actually knowing a person. On first sight, you do not know how someone treats their friends, what makes them laugh when they are tired, or how they handle a bad day. Calling a five-second impression \"love\" feels more like falling for a picture you imagined in your head.\n\nSome of the best connections I have seen started slowly, where two people grew on each other through long conversations and shared jokes. An instant spark can open the door, yet real love is what gets built once you step inside.",
        craftNote: 'Establishes a clear distinction between attraction and love right in the opening sentence, keeping the tone warm, conversational, and never dismissive.',
      },
      {
        depth: 'Developing',
        angle: 'Personal & Warm',
        title: 'Sometimes You Simply Recognize Someone',
        text: "For years I rolled my eyes whenever anyone mentioned love at first sight. I thought it was a fairy tale invented for romantic comedies and people who did not look closely enough before jumping in. Then I watched my quiet, practical uncle tell the story of meeting my aunt in a crowded train station in 1994, and later I felt a smaller version of that jolt myself.\n\nI do not think first sight magically tells you a stranger\'s entire biography. Of course you still have to put in years of patience, honesty, and teamwork. Yet I no longer believe our first instincts are purely superficial either. Within seconds, human beings read dozens of tiny signals: the warmth in someone\'s eyes, the ease of their posture, the way they speak to a nervous child or a busy clerk. Sometimes a gut feeling recognizes real kindness long before your logical mind can explain why.\n\nMaybe \"love at first sight\" is slightly imprecise phrasing. Still, when you feel that rare, calm jolt of recognition and later spend decades proving it right, I think you have earned the right to call it by its old romantic name.",
        craftNote: 'Takes the genuinely romantic side with adult credibility, grounding instant recognition in subtle behavioral cues rather than magic or fate.',
      },
      {
        depth: 'Advanced',
        angle: 'Wry & Observational',
        title: 'Survivorship Bias in a Coffee Shop',
        text: "Love at first sight owes most of its reputation to a quiet trick of memory: we only hear from the winners. If a couple meets over spilled iced coffee, feels a dizzy rush of chemistry, and is still happily splitting pancakes twenty years later, they naturally rewrite the beginning as destiny. Meanwhile, the forty times each of us felt that exact same lightning bolt for a handsome stranger who turned out to talk exclusively about himself for two hours quietly disappear from our personal folklore.\n\nWhat happens in the first ten seconds is real enough, only far closer to curiosity and projection than love. Our brains hate unfinished portraits; hand them a striking face and a warm voice, and they rush to paint in humor, loyalty, and shared values before the other person has finished ordering tea. When reality happens to match the sketch, we call it fate. When it does not, we call it a bad Tuesday.\n\nI still enjoy the thrill of hitting it off right away, and I would never tell a happy couple to stop telling their favorite origin story. Yet if I had to bet on lasting affection, I would place my money on the slow burn: the person who barely stood out across the room on day one, then quietly became indispensable by month six.",
        craftNote: 'Applies a sharp analytical lens (survivorship bias and mental projection) with affectionate wit, keeping the prose lively rather than cynical.',
      },
    ],
  },

  'c11-008': {
    id: 'c11-008',
    intro: 'Saying "I love you" for the first time carries unusual weight because the same three words mean different things to different people. Is timing a matter of counting weeks on a calendar, or noticing whether your words match what you actually know about the other person?',
    jaIntro: '「愛している」という言葉は、人によって込める重みが大きく異なるため、初めて伝えるタイミングに迷いが生まれます。それは付き合った期間の問題なのか、それとも相手をどれだけ深く知ったかの問題なのかを考えてみましょう。',
    styles: ['Conversational', 'Reflective', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Timing, Pacing & Readiness',
          jaTheme: 'タイミングと心の準備',
          items: [
            {
              term: 'premature',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Happening earlier than the relationship has realistically had time to deepen.',
              example: 'Declaring eternal devotion on a third date usually feels premature rather than brave.',
            },
            {
              term: 'take things slow',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Let a relationship develop at an unhurried, steady pace without rushing labels.',
              example: 'After getting hurt once, she preferred to take things slow before using words that carried long-term promises.',
            },
            {
              term: 'get ahead of yourself',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Jump to intense conclusions or expectations faster than reality supports.',
              example: 'When chemistry is strong, it is surprisingly easy to get ahead of yourself in the first three weeks.',
            },
            {
              term: 'honeymoon phase',
              pos: 'noun',
              depth: 'core',
              meaning: 'The bright early period of a relationship when both people mostly show their best sides.',
              example: 'I like waiting until at least part of the honeymoon phase settles so I know I love the real person.',
            },
            {
              term: 'on the same page',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Sharing a similar level of feeling, clarity, and expectation.',
              example: 'Waiting a little longer does not mean hiding your feelings; it helps both people arrive on the same page.',
            },
          ],
        },
        {
          theme: 'Vulnerability & Saying It Out Loud',
          jaTheme: '率直さと一歩踏み出す勇気',
          items: [
            {
              term: 'wear your heart on your sleeve',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Show your emotions openly instead of guarding them behind cool distance.',
              example: 'He has always worn his heart on his sleeve, so nobody was shocked when he said it first after two months.',
            },
            {
              term: 'slip out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Be spoken spontaneously in a warm moment before you formally planned to say it.',
              example: 'The words simply slipped out while we were laughing in the rain carrying broken grocery bags.',
            },
            {
              term: 'put pressure on',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Make the other person feel rushed or obligated to return the exact same words right away.',
              example: 'Saying it warmly without putting pressure on the other person to echo it back immediately shows real maturity.',
            },
            {
              term: 'sincerely',
              pos: 'adv',
              depth: 'core',
              meaning: 'From genuine feeling rather than habit, flattery, or nervousness.',
              example: 'I would rather hear those words late and sincerely than early and carelessly.',
            },
          ],
        },
        {
          theme: 'Weight & Cultural Meaning of the Words',
          jaTheme: '言葉の重みと人それぞれの受け止め方',
          items: [
            {
              term: 'carry weight',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Hold serious emotional meaning and implied commitment.',
              example: 'In some families "I love you" ends every phone call; in others, it carries weight reserved for major turning points.',
            },
            {
              term: 'love bombing',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Overwhelming someone with intense praise and devotion very early in a way that feels rushed or controlling.',
              example: 'Hearing "you are my soulmate" during week one now sets off my radar for love bombing instead of romance.',
            },
            {
              term: 'backed up by actions',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Supported by steady, trustworthy everyday behavior.',
              example: 'Timing matters far less when the words are already backed up by actions.',
            },
            {
              term: 'emotional pace',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The natural speed at which an individual opens up and builds trust.',
              example: 'Respecting a partner\'s emotional pace keeps an early confession from turning into an awkward standoff.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Rather than counting days on a calendar, I think "too soon" means saying it before [specific milestone of knowing someone].',
          note: 'Replaces arbitrary timelines with a thoughtful personal standard.',
        },
        {
          frame: 'Part of the tension comes from the fact that for some people the phrase means [lighter meaning], while for others it signals [deeper commitment].',
          note: 'Explains misunderstandings cleanly without judging either temperament.',
        },
        {
          frame: 'The timing feels right when hearing the words does not feel like a surprise, only like [natural image].',
          note: 'Offers a graceful, vivid conclusion.',
        },
      ],
      distinctions: [
        {
          pair: 'spontaneous vs. reckless',
          difference: 'Spontaneous means genuine warmth surfacing naturally in a real moment; reckless means declaring deep commitment before you have seen who the person truly is.',
        },
        {
          pair: 'cautious vs. guarded',
          difference: 'Cautious describes taking sensible time to let trust catch up with attraction; guarded suggests withholding honesty out of fear even when the feeling is clearly real.',
        },
      ],
    },
    worksheet: {
      archetype: 'Portrait & Relational Lens',
      jaArchetype: '人物像と関係性の視点',
      steps: [
        {
          id: 'w1',
          label: 'What the phrase means to you',
          prompt: 'When you say "I love you" romantically, are you expressing strong present affection, or making a deeper promise about commitment and the future?',
        },
        {
          id: 'w2',
          label: 'Calendar versus real experience',
          prompt: 'What needs to happen before those words feel earned to you (seeing each other handle a bad mood, surviving a small disagreement, or simply spending enough quiet time together)?',
        },
        {
          id: 'w3',
          label: 'When one person is ready first',
          prompt: 'If you felt ready before your partner did (or vice versa), how could someone say it honestly without creating awkward pressure?',
        },
        {
          id: 'w4',
          label: 'Too early versus too guarded',
          prompt: 'Which mistake worries you more: speaking too soon during the honeymoon rush, or holding back too long out of pride and caution?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Practical & Direct',
        title: 'Past the First Rush, Not Watching a Calendar',
        text: "I do not think there is an exact number of weeks that makes saying \"I love you\" right or wrong, because every relationship moves at its own speed. Seeing someone three times a week for two months is very different from texting casually for half a year. Still, to me, the first couple of weeks is definitely too soon.\n\nIn the beginning, you are still in the honeymoon phase, where both people are polite, rested, and showing their best habits. Before I say those words, I want to know someone past that first rush. I want to see how they act when plans go wrong, how they talk about people who annoy them, and whether our values fit in ordinary life.\n\nOnce the feeling is real and already backed up by actions, I do not see any reason to play games or wait for a dramatic anniversary. Saying it sincerely, without expecting an instant reply if the other person needs a little more time, feels honest and mature.",
        craftNote: 'Balances sensible caution with warmth, anchoring "too soon" in observable life experience rather than a rigid calendar rule.',
      },
      {
        depth: 'Developing',
        angle: 'Wry & Observational',
        title: 'Why Three Words Mean Three Different Things',
        text: "Half the anxiety around saying \"I love you\" comes from pretending those three words carry the same price tag for everyone. Some people grew up in loud, affectionate households where \"love you!\" is tossed across the porch before a trip to the hardware store. Others treat the phrase like signing a lease: once it leaves your mouth, you had better be ready to merge furniture and share holiday travel.\n\nBecause of that gap, \"too soon\" depends less on the calendar than on whether the speaker is describing the real person sitting across from them or a shiny early draft. If someone declares deep love after ten days, my first thought is not romance; it is that they have fallen for their own enthusiasm and could get ahead of themselves just as quickly in reverse.\n\nOn the other hand, waiting rigidly for an arbitrary six-month mark just to look composed feels oddly performative too. The sweet spot is simple: say it when you actually know a few of their annoying habits and still feel warmer just hearing their key in the lock.",
        craftNote: 'Explains why people disagree by contrasting family communication styles, then closes with a memorable, human test ("know a few of their annoying habits").',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'When the Words Simply Name What Is Already There',
        text: "Early in adulthood, I treated \"I love you\" like a finish line you were supposed to cross in synchronized stride, terrified of speaking first and hearing silence come back across the table. That fear turns honesty into a subtle game of chicken, where two people who already care deeply spend weeks editing themselves so neither looks overly eager.\n\nWhat actually makes an early declaration unsettling is not warmth, but mismatch with reality. Saying \"I love you\" after a single dazzling weekend feels premature because love is not merely a surge of admiration; it involves familiarity, patience, and seeing someone unedited. When words race far ahead of knowledge, they can feel strangely impersonal, almost like love bombing, as though anyone attractive in that chair might have heard the same speech.\n\nWhen timing is right, the sentence rarely lands like a shock. It feels more like turning on a lamp in a room that was already warm. Even if two partners move at slightly different emotional paces, there is quiet dignity in saying what is true without demanding an echo on cue. Real tenderness leaves the other person room to catch up honestly, and trusts that words backed up by steady care never arrive at the wrong moment.",
        craftNote: 'Reframes the question away from fear of vulnerability ("a subtle game of chicken") toward alignment between knowledge and feeling, closing on a quiet sensory metaphor.',
      },
    ],
  },

  'c11-003': {
    id: 'c11-003',
    intro: 'Dating a best friend offers a rare head start in trust, humor, and shared history, yet it also raises the stakes if romance falters. Weigh the comfort of skipping the early guessing game against the risk of changing a bond you already rely on.',
    jaIntro: '親友と恋人になることには、最初から深い信頼やユーモアを共有できる強みがある一方、うまくいかなかったときのかけがえのない関係が揺らぐリスクもあります。その魅力と難しさの両面を丁寧に考えてみましょう。',
    styles: ['Reflective', 'Conversational', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'The Built-In Foundation',
          jaTheme: 'すでに築かれた信頼の土台',
          items: [
            {
              term: 'head start',
              pos: 'noun',
              depth: 'core',
              meaning: 'An early advantage built before a new stage even begins.',
              example: 'Already knowing each other\'s families and stress habits gives former friends a huge head start.',
            },
            {
              term: 'skip the small talk',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Move past guarded early pleasantries straight into genuine comfort.',
              example: 'Dating someone you have known for years lets you skip the small talk and drop the first-date performance.',
            },
            {
              term: 'warts and all',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Accepting someone completely, including their unflattering quirks and imperfections.',
              example: 'Your best friend has already seen you grumpy, broke, and sick, so they love you warts and all.',
            },
            {
              term: 'deeply rooted',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Firmly established through years of shared trust and loyalty.',
              example: 'Romance built on a deeply rooted friendship often weathers ordinary boredom far better than instant sparks.',
            },
            {
              term: 'effortlessly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Naturally and comfortably without forced politeness or strain.',
              example: 'When you already know someone\'s rhythm, laughter tends to arrive effortlessly.',
            },
          ],
        },
        {
          theme: 'Risks, Stakes & Shifting Dynamics',
          jaTheme: '関係が変わるリスクと揺らぎ',
          items: [
            {
              term: 'high stakes',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A situation where failure could cost something far more valuable than usual.',
              example: 'Dating a best friend carries high stakes because a breakup can take both your partner and your confidant at once.',
            },
            {
              term: 'cross that line',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Move across a boundary that permanently alters the nature of a relationship.',
              example: 'Once you cross that line from platonic to romantic, it is rarely simple to step cleanly backward.',
            },
            {
              term: 'awkward transition',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An uncomfortable adjustment period as two people renegotiate unspoken habits.',
              example: 'Even happy couples who started as friends admit there can be an awkward transition during the first few dates.',
            },
            {
              term: 'jeopardize',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Put something steady and precious at risk of being damaged or lost.',
              example: 'He hesitated for nearly a year because he did not want to jeopardize a ten-year friendship over a temporary crush.',
            },
            {
              term: 'mutual circle',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The shared group of friends affected if two members become a couple or break up.',
              example: 'A messy split between best friends can ripple through the entire mutual circle.',
            },
          ],
        },
        {
          theme: 'Weighing the Leap',
          jaTheme: '一歩踏み出す判断と覚悟',
          items: [
            {
              term: 'platonic',
              pos: 'adj',
              depth: 'core',
              meaning: 'Affectionate and emotionally close without romantic or sexual involvement.',
              example: 'Some people can clearly tell when a connection is purely platonic, no matter how close they grow.',
            },
            {
              term: 'take the leap',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Accept real emotional risk in order to pursue something deeply worthwhile.',
              example: 'If genuine romantic feelings are already growing on both sides, staying silent is sometimes riskier than taking the leap.',
            },
            {
              term: 'go back to the way things were',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Return easily to an earlier, simpler dynamic after feelings change.',
              example: 'You have to accept honestly that you might never fully go back to the way things were.',
            },
            {
              term: 'worth the gamble',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Potentially rewarding enough to justify real uncertainty.',
              example: 'For two people who already share values and quiet loyalty, romance can feel well worth the gamble.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'The biggest advantage of dating a best friend is [clear strength], yet the catch is [real risk].',
          note: 'Balances both sides of the tension immediately and clearly.',
        },
        {
          frame: 'People worry about losing the friendship, though once real romantic feelings appear, [honest counterpoint].',
          note: 'Engages the strongest counterargument thoughtfully.',
        },
        {
          frame: 'Whether I would take that leap depends less on a general rule and more on [deciding factor].',
          note: 'Grounds a nuanced stance in lived judgment rather than absolutes.',
        },
      ],
      distinctions: [
        {
          pair: 'platonic closeness vs. romantic tension',
          difference: 'Platonic closeness brings deep loyalty, ease, and fondness without physical desire or couple expectations; romantic tension adds longing, vulnerability, and exclusivity.',
        },
        {
          pair: 'familiarity vs. complacency',
          difference: 'Familiarity gives couples deep comfort and shorthand; complacency happens when two longtime friends stop courting each other or making deliberate romantic effort.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your honest instinct',
          prompt: 'If romantic feelings developed between you and a close friend, would your first impulse be to explore it or protect the friendship as it is?',
        },
        {
          id: 'w2',
          label: 'The concrete upside',
          prompt: 'What specific everyday frustrations of modern dating would disappear when you already know someone deeply as a friend?',
        },
        {
          id: 'w3',
          label: 'The hardest counterargument',
          prompt: 'What could genuinely go wrong (losing your primary confidant, straining a shared friend group, or discovering that great friends are incompatible partners)?',
        },
        {
          id: 'w4',
          label: 'The deciding condition',
          prompt: 'What single condition or conversation would have to be in place before you personally felt ready to cross that line?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Starting From Real Trust',
        text: "If genuine romantic feelings grew on both sides, I would definitely be open to dating my best friend. In fact, starting a relationship with someone you already trust feels much steadier than trying to judge a stranger over two nervous dinners. With a close friend, you skip the small talk and already know how they treat people when they are tired, stressed, or disappointed.\n\nOf course, the risk is very real. When you date a stranger and things do not work out, you lose a few weeks and move on. When you date your best friend, the stakes are much higher because you could lose the exact person you normally call for comfort after a breakup. There might also be an awkward transition at the start while you figure out new expectations.\n\nStill, I think hiding strong feelings rarely keeps a friendship pure anyway. If two people already admire each other, share values, and laugh effortlessly, taking the leap seems worth the gamble.",
        craftNote: 'States a clear, warm stance while treating the main risk ("lose the exact person you normally call for comfort") seriously and honestly.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Why Some Bonds Are Better Left Platonic',
        text: "In movies, falling for your best friend always ends with violins and a joyful wedding. In real life, I would hesitate a long time before crossing that line. Great friendships and great romantic partnerships overlap a lot, yet they do not run on the exact same engine.\n\nA best friend is someone you can be completely unfiltered with, partly because neither of you is deciding whether to merge bank accounts, share a cramped apartment, or navigate each other's holiday obligations. Once you become a couple, ordinary practical friction enters a room that used to feel pure and restorative. Worse, if the romance fails after six months, you rarely go back to the way things were. You risk jeopardizing a ten-year sanctuary and splitting a mutual circle of friends in half.\n\nI would never say it cannot work; I know one married couple who began as college roommates and still look remarkably happy. For me personally, though, I guard my closest platonic friendships fiercely. Unless the attraction felt unmistakable and lasting rather than a passing wave of loneliness, I would rather keep my best friend for life.",
        craftNote: 'Takes the skeptical position without cynicism, distinguishing the practical pressures of romance from the sanctuary of close friendship.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'The Myth That Saying Nothing Protects the Friendship',
        text: "Most debates about dating a best friend frame the choice as safety versus danger: keep the steady friendship untouched, or gamble everything on romance. That framing sounds sensible until you look closely at what actually happens once real romantic feelings arrive. The moment one or both friends feel genuine longing, the purely platonic version of the friendship has already changed. Pretending otherwise does not preserve it; it only introduces quiet distance, awkward jealousy whenever someone else enters the picture, and unspoken regret.\n\nThat said, moving from friendship into partnership brings subtler traps than people expect. Familiarity is a head start, yet it can also create false confidence. Knowing someone's humor and loyalty warts and all does not automatically tell you whether you share compatible pacing on conflict, physical intimacy, or long-term life goals. Friends can adore each other over Friday tacos and still discover they handle stress or finances in clashing ways.\n\nSo my answer is neither an automatic yes nor a cautious no. I would date a best friend only if both of us were willing to treat the shift seriously: talking openly about expectations early, making deliberate space for romance instead of coasting on old habits, and accepting with adult grace that honesty sometimes changes a bond permanently.",
        craftNote: 'Challenges the false binary at the heart of the debate ("Pretending otherwise does not preserve it") and adds an unexpected nuance about how familiarity can hide practical incompatibilities.',
      },
    ],
  },

  'c11-004': {
    id: 'c11-004',
    intro: 'Almost everyone says personality matters more than looks, yet first impressions still run powerfully through our eyes. Moving past the polite textbook answer lets you examine how physical attraction and character actually interact over time.',
    jaIntro: '「外見より人柄が大切」と答える人は多いものの、最初の関心が視覚的な印象から始まることも少なくありません。模範解答にとどまらず、外見の魅力と人柄が時間とともにどう影響し合うのかを率直に掘り下げてみましょう。',
    styles: ['Reflective', 'Analytical', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'First Impressions & Physical Pull',
          jaTheme: '第一印象と身体的な引力',
          items: [
            {
              term: 'catch your eye',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Attract your visual attention quickly in a room or crowd.',
              example: 'Looks might catch your eye across a bookstore, yet five minutes of conversation decides whether you want to stay.',
            },
            {
              term: 'conventionally attractive',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Matching mainstream cultural standards of beauty or handsomeness.',
              example: 'Some of the most captivating people I have met were not conventionally attractive by magazine standards.',
            },
            {
              term: 'physical chemistry',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Natural bodily attraction and ease of closeness between two people.',
              example: 'Being honest about wanting real physical chemistry does not automatically make someone shallow.',
            },
            {
              term: 'presentable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Clean, put-together, and showing basic care for oneself.',
              example: 'I care far less about model-level features than about someone feeling relaxed, healthy, and presentable.',
            },
            {
              term: 'fade over time',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Gradually lose intensity or youthful polish as years pass.',
              example: 'Everyone knows youth and surface polish fade over time, leaving character in charge of the daily atmosphere.',
            },
          ],
        },
        {
          theme: 'Character Shaping How We See Someone',
          jaTheme: '人柄が見た目の印象を変える力',
          items: [
            {
              term: 'radiate warmth',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Project natural kindness and ease that makes a person visibly appealing.',
              example: 'People who radiate warmth tend to become noticeably more attractive the longer you sit across from them.',
            },
            {
              term: 'turnoff',
              pos: 'noun',
              depth: 'core',
              meaning: 'A trait or behavior that immediately kills romantic attraction.',
              example: 'Arrogance toward service workers is an instant turnoff, no matter how striking someone looks in photos.',
            },
            {
              term: 'carry yourself',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Move, speak, and hold your posture in a way that reveals confidence or comfort.',
              example: 'How someone carries themselves and smiles when listening shapes attraction far more than bone structure.',
            },
            {
              term: 'enduring',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Lasting steadily across decades and ordinary changes in appearance.',
              example: 'Humor, curiosity, and gentleness create an enduring appeal that age barely touches.',
            },
            {
              term: 'shallow',
              pos: 'adj',
              depth: 'core',
              meaning: 'Focused only on surface traits while ignoring deeper character.',
              example: 'Admitting that attraction matters is honest; refusing to look past surface appearances is shallow.',
            },
          ],
        },
        {
          theme: 'The Interplay Between Both',
          jaTheme: '外見と人柄が交差する地点',
          items: [
            {
              term: 'open the door',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Create initial curiosity without guaranteeing what happens next.',
              example: 'Appearance may open the door, yet personality decides whether anyone wants to live in the house.',
            },
            {
              term: 'package deal',
              pos: 'noun',
              depth: 'core',
              meaning: 'Two qualities so tightly woven together that separating them feels artificial.',
              example: 'In real attraction, a person\'s voice, laugh, eyes, and kindness arrive as one package deal.',
            },
            {
              term: 'distort',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Twist or reshape how we perceive something objectively.',
              example: 'Admiration and resentment both distort our eyes: someone cruel quickly stops looking handsome at all.',
            },
            {
              term: 'genuinely',
              pos: 'adv',
              depth: 'core',
              meaning: 'Honestly and without pretending to hold a nobler view than you actually feel.',
              example: 'Almost everyone wants both: to feel genuinely drawn to their partner and to respect who they are.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'In the long run, personality clearly carries the relationship, yet I would be dishonest if I claimed [role of physical attraction].',
          note: 'Avoids sounding either preachy or superficial by admitting human reality openly.',
        },
        {
          frame: 'What surprises me is how quickly [character trait] changes the way someone actually looks to you.',
          note: 'Bridges the false divide between looks and personality with lived observation.',
        },
        {
          frame: 'Looks might [initial effect], while personality is what [lasting effect].',
          note: 'Creates a crisp, balanced parallel contrast.',
        },
      ],
      distinctions: [
        {
          pair: 'attractive vs. handsome / pretty',
          difference: 'Handsome or pretty usually describes conventional physical symmetry; attractive is broader and includes posture, voice, humor, warmth, and the energy someone brings into a room.',
        },
        {
          pair: 'honest preference vs. vanity',
          difference: 'Honest preference acknowledges that natural physical chemistry matters to romantic intimacy; vanity chooses a partner mainly to impress outsiders or collect status.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Past the polite answer',
          prompt: 'Most people answer "personality" automatically. How much does physical attraction honestly matter to you at the beginning, and how does that shift after a few months?',
        },
        {
          id: 'w2',
          label: 'When character rewrites appearance',
          prompt: 'Have you ever noticed someone become dramatically more (or less) physically attractive to you once you got to know their humor, kindness, or arrogance?',
        },
        {
          id: 'w3',
          label: 'A fair defense of physical chemistry',
          prompt: 'Why might treating physical attraction as completely irrelevant actually backfire in a romantic relationship (turning partners into polite roommates)?',
        },
        {
          id: 'w4',
          label: 'Your grounded balance',
          prompt: 'How do looks and personality actually work together for you, rather than fighting as opposites?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Who You Want Across the Breakfast Table',
        text: "If I have to choose one, personality definitely matters more to me in a lasting relationship. Physical looks may catch your eye in the first ten seconds, yet you do not build a life with a photograph. You build a life with someone\'s patience, sense of humor, and kindness during ordinary days.\n\nAt the same time, I think it is completely normal to want some physical chemistry with a partner. A romantic relationship is different from a friendship, and feeling genuinely drawn to someone helps keep closeness alive. Still, attraction is much wider than looking like a movie star. A warm smile, relaxed posture, and clean everyday habits make a person appealing right away.\n\nMore than once, I have met someone whose kindness and laughter made them seem far better looking every week I knew them. Looks fade over time for all of us, yet a generous personality stays inviting for decades.",
        craftNote: 'Balances the clear priority of personality with a frank, non-judgmental acknowledgment that romantic chemistry matters too.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Personality Writes the Face Over Time',
        text: "Everyone knows the socially approved answer is \"personality,\" yet pretending looks do not count at all feels slightly dishonest. When you are considering dating someone, basic physical attraction is usually what opens the door and separates romantic interest from warm friendship. Trying to force romance purely out of admiration for someone\'s resume of virtues rarely feels fair to either person.\n\nWhere people get this question wrong is treating looks and personality as two completely separate columns. In lived experience, they bleed into each other constantly. I once went on two dates with someone conventionally attractive who barely looked up from his phone and spoke impatiently to our server; by dessert, I could not even see what had caught my eye an hour earlier. Conversely, a person who listens closely, laughs easily, and carries themselves with quiet ease starts looking magnetic in ways a still photo could never capture.\n\nSo personality wins the long race easily, not because appearance disappears, but because character steadily reshapes how someone looks to the people who love them.",
        craftNote: 'Dissolves the neat either-or premise with a crisp real-life dinner contrast, showing how behavior transforms visual perception.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'The False Border Between Surface and Self',
        text: "The debate between looks and personality assumes a clean border between a person\'s body and their character, as if appearance were merely gift wrapping placed around an invisible interior. Anyone who has watched an old couple laugh together knows the truth is far less tidy. Over time, a person\'s temperament literally writes itself into how they inhabit their face: the creases around eyes that smile often, the softness of an attentive listener, the tension in a jaw that rarely forgives.\n\nEarly in dating, visual pull undeniably plays a real role, especially in an era of photo-first apps that reward instant symmetry. There is no moral virtue in denying physical desire. Yet relying heavily on conventional beauty as a filter carries an obvious flaw: it measures how someone looks to strangers rather than how it feels to share a kitchen with them during a winter flu or a career setback.\n\nUltimately, personality matters far more because it supplies both endurance and visual magic. Attraction anchored only in surface polish grows brittle the minute novelty wears off; attraction rooted in humor, curiosity, and warmth deepens with familiarity. In a real partnership, you do not ignore looks for personality - you fall in love with the exact way a beloved person\'s personality looks.",
        craftNote: 'Reframes the entire prompt philosophically (appearance as lived temperament rather than gift wrapping) and ends with an unforgettable parallel inversion.',
      },
    ],
  },

  'c11-006': {
    id: 'c11-006',
    intro: 'Long-distance relationships inspire both fierce loyalty and deep skepticism. Between different time zones, expensive flights, and nightly video calls, distance strips away casual togetherness and puts communication, trust, and future plans under a bright light.',
    jaIntro: '遠距離恋愛には「信頼が深まる」という肯定派と「やはり厳しい」という慎重派の両方があります。時差や移動費、画面越しの会話のなかで、物理的な距離が二人の関係に何をもたらすのかを多角的に考えてみましょう。',
    styles: ['Analytical', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'The Everyday Strain of Distance',
          jaTheme: '距離が生む現実的な負担',
          items: [
            {
              term: 'physical presence',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Simply sharing the same room, touch, and unscheduled daily routines.',
              example: 'Video calls help, yet nothing completely replaces ordinary physical presence after a hard day.',
            },
            {
              term: 'time-zone lag',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The constant mismatch between two people\'s waking hours across distant regions.',
              example: 'With a fourteen-hour time-zone lag, one of us was always groggy while the other was rushing out the door.',
            },
            {
              term: 'drift apart',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Slowly lose shared rhythm and closeness as separate daily worlds expand.',
              example: 'Without deliberate effort, couples living in different cities can drift apart without ever having a big fight.',
            },
            {
              term: 'logistics',
              pos: 'noun',
              depth: 'core',
              meaning: 'Practical coordination of flights, budgets, schedules, and vacation days.',
              example: 'Love feels romantic until half your conversations turn into airfare logistics and calendar math.',
            },
            {
              term: 'taxing',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Emotionally and financially draining over a long stretch.',
              example: 'Saying goodbye at airport security every six weeks grew more taxing than either of us expected.',
            },
          ],
        },
        {
          theme: 'What Makes Distance Survivable',
          jaTheme: '遠距離を支える条件と工夫',
          items: [
            {
              term: 'close the distance',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Finally relocate so both partners live in the same city or home.',
              example: 'Most lasting long-distance couples share a realistic plan for when and how they will close the distance.',
            },
            {
              term: 'end date',
              pos: 'noun',
              depth: 'core',
              meaning: 'A concrete target point when the separation will finish.',
              example: 'Knowing there was a clear end date after graduate school made two hard winters completely bearable.',
            },
            {
              term: 'intentional',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Deliberate and thoughtful rather than passive or left to chance.',
              example: 'Distance forces you to become unusually intentional about listening instead of staring at separate screens on the couch.',
            },
            {
              term: 'solid trust',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Steady confidence in each other\'s honesty without constant monitoring.',
              example: 'Without solid trust, an unanswered text for four hours can spiral into needless suspicion.',
            },
            {
              term: 'check-in ritual',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A predictable shared habit, like a Sunday breakfast call or voice memo, that anchors closeness.',
              example: 'Trading short voice notes while walking to work became our favorite daily check-in ritual.',
            },
          ],
        },
        {
          theme: 'Hidden Illusions & Unexpected Gifts',
          jaTheme: '距離ならではの錯覚と発見',
          items: [
            {
              term: 'vacation version',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An unusually cheerful, idealized side of a partner shown only during brief joyful reunions.',
              example: 'When you only meet for four-day weekends, it is easy to fall for the vacation version of each other.',
            },
            {
              term: 'build deep communication',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Learn to express feelings, conflict, and affection clearly through conversation alone.',
              example: 'Surviving a year apart forced us to build deep communication that still helps us today.',
            },
            {
              term: 'sustainability',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Whether an arrangement can realistically endure without burning out both people.',
              example: 'My doubt is rarely about loyalty; it is about the long-term sustainability of living two completely separate lives.',
            },
            {
              term: 'genuinely',
              pos: 'adv',
              depth: 'core',
              meaning: 'Truly and without glossing over the practical difficulties.',
              example: 'Long distance can work genuinely well as a bridge, though rarely as a permanent address.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I see long distance less as a permanent setup and more as [realistic framing, e.g., a temporary bridge].',
          note: 'Offers a clear, mature thesis immediately.',
        },
        {
          frame: 'Distance does not automatically ruin a strong bond, yet it quickly exposes [underlying weakness].',
          note: 'Frames long distance analytically as a stress test rather than bad luck.',
        },
        {
          frame: 'Even when trust is rock solid, what gets overlooked is [everyday hidden cost].',
          note: 'Moves beyond the cliché of jealousy into subtler realities.',
        },
      ],
      distinctions: [
        {
          pair: 'temporary separation vs. open-ended distance',
          difference: 'Temporary separation has a shared timeline and plan to reunite; open-ended distance has no clear horizon, which slowly drains morale even between loving partners.',
        },
        {
          pair: 'constant texting vs. real closeness',
          difference: 'Constant texting tracks every hour of the day and can feel exhausting; real closeness leaves room for independent days while sharing honest, unhurried conversations.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your realistic stance',
          prompt: 'Could you see yourself thriving in a long-distance relationship, only for a set period, or not at all? Be honest about your own emotional needs.',
        },
        {
          id: 'w2',
          label: 'Concrete make-or-break factor',
          prompt: 'Beyond faithfulness, what practical factor makes or breaks distance (a clear end date, travel costs, time zones, or communication style)?',
        },
        {
          id: 'w3',
          label: 'The strongest counter-view',
          prompt: 'If you are skeptical, what real strength do successful long-distance couples gain? If you are optimistic, what honest trap (like idealizing brief visits) could still trip them up?',
        },
        {
          id: 'w4',
          label: 'Your personal limit',
          prompt: 'Under what exact circumstances would you say yes to distance, and what sign would tell you it was no longer sustainable?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Candid & Grounded',
        title: 'Honest About Needing Shared Ordinary Days',
        text: "I admire couples who make long-distance relationships work, yet I know honestly that they are very difficult for me. When I care about someone, I love the small unscheduled parts of life: cooking dinner together on a rainy night, walking to the grocery store, or sitting quietly in the same room after a tiring day. Video calls keep you updated on big news, yet they cannot replace ordinary physical presence.\n\nI do think long distance can succeed if two people already have solid trust and a clear end date. For example, if my partner had to move away for a one-year master\'s degree and we knew when we would live in the same city again, I would gladly put in the effort. Without a plan to close the distance, however, the constant travel costs and airport goodbyes become emotionally taxing.\n\nTo me, long distance works best as a temporary bridge, not a permanent way to build a shared life.",
        craftNote: 'Models candid self-knowledge without dismissing others, clearly separating temporary separation from open-ended distance.',
      },
      {
        depth: 'Developing',
        angle: 'Personal & Warm',
        title: 'How Two Time Zones Taught Us to Listen',
        text: "Before I lived through a fourteen-month long-distance stretch with my partner, I assumed separation was pure misery. It certainly had lonely weeks, especially during winter holidays and expensive flights home. Yet looking back, those months gave our relationship a strength we might have taken years to build in the same apartment.\n\nBecause we could not rely on casually sitting on the same sofa scrolling through our phones, we had to become intentional. We created small check-in rituals: short voice memos on our commutes, Sunday morning coffee over video, and one rule that we never hung up while quietly angry. Distance forced us to build deep communication quickly, because neither of us could hide behind physical affection to smooth over an unfinished conversation.\n\nOf course, we had two crucial advantages: we already trusted each other deeply before I left for work, and we had an actual date circled on the calendar when we would close the distance. Long distance is never effortless, yet when both people are moving toward the same horizon, it can prove how steady a partnership really is.",
        craftNote: 'Offers a warm, earned pro-LDR perspective grounded in specific rituals and realistic conditions rather than blind optimism.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'The Quiet Paradox of Missing Someone',
        text: "Most conversations about long-distance relationships focus on the obvious obstacles: jealousy, airfare, and time-zone lag. Those challenges are real enough, yet the subtler test of distance is actually the opposite problem: artificial romance. When you only see a partner for four intense days every two months, every visit feels like a mini-holiday. You dress up, choose favorite restaurants, and hold back minor irritations so you do not spoil your precious weekend. Without noticing it, you can spend two years deeply devoted to the vacation version of each other.\n\nIn that sense, long distance acts as both a microscope and a veil. As a microscope, it exposes weak trust and lazy communication almost immediately; couples who cannot talk honestly rarely survive six months across cities. As a veil, however, it delays ordinary domestic friction until the day someone finally packs a moving van and discovers how the other person handles cramped closets, late bills, or quiet Tuesday exhaustion.\n\nThat does not make long-distance relationships doomed; it simply means they require clearer eyes than local dating. They work best when two people share a concrete timeline to reunite, resist turning every reunion into a performance, and remember that surviving apart is only half the test. Living comfortably together afterward is the other half.",
        craftNote: 'Introduces a striking original distinction (distance as both "a microscope and a veil") to elevate a familiar debate into sharp analytical insight.',
      },
    ],
  },

  'c11-007': {
    id: 'c11-007',
    intro: 'Many differences in a relationship can be softened through humor and compromise, yet marriage and parenthood sit in a different category: you cannot have half a child. Exploring where your own non-negotiable line sits requires honesty about both what you want and how kindly you can face incompatible futures.',
    jaIntro: '恋人同士の多くの違いは歩み寄りで調整できますが、結婚や子どもを持つかどうかは「半分だけ妥協する」ことができない大きな選択です。自分にとって譲れない線はどこにあるのか、誠実に向き合ってみましょう。',
    styles: ['Reflective', 'Personal', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Non-Negotiables & Life Alignment',
          jaTheme: '譲れない価値観と未来の一致',
          items: [
            {
              term: 'dealbreaker',
              pos: 'noun',
              depth: 'core',
              meaning: 'A fundamental mismatch so serious that a relationship cannot responsibly continue.',
              example: 'Different movie tastes are harmless; disagreeing on whether to have children is a real dealbreaker.',
            },
            {
              term: 'non-negotiable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Essential enough to your future happiness that you cannot compromise it away.',
              example: 'Becoming a parent eventually is non-negotiable for her, so she brings it up early and kindly.',
            },
            {
              term: 'fundamental mismatch',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A deep conflict between two healthy life visions where neither person is wrong.',
              example: 'Recognizing a fundamental mismatch early hurts less than spending five years hoping someone will change.',
            },
            {
              term: 'aligned on the big picture',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Sharing similar hopes about major life choices like family, home, and commitment.',
              example: 'You do not need identical personalities if you are aligned on the big picture.',
            },
            {
              term: 'on the fence',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Still genuinely unsure and undecided between two major choices.',
              example: 'In my mid-twenties I was still on the fence about kids, though now I know my answer clearly.',
            },
          ],
        },
        {
          theme: 'Resentment, Hope & Hard Choices',
          jaTheme: '期待と後悔、誠実な選択',
          items: [
            {
              term: 'breed resentment',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Quietly generate lasting bitterness when one partner sacrifices a core life dream.',
              example: 'Giving up parenthood purely to keep a partner almost always breeds resentment years later.',
            },
            {
              term: 'hold out hope',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Quietly keep expecting someone to change their mind despite clear signals.',
              example: 'Holding out hope that a partner will suddenly want marriage after saying no clearly is unfair to both people.',
            },
            {
              term: 'part ways kindly',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'End a loving relationship respectfully out of honesty about incompatible futures.',
              example: 'Sometimes the most loving choice two adults can make is to part ways kindly before years slip by.',
            },
            {
              term: 'sacrificing',
              pos: 'verb',
              depth: 'core',
              meaning: 'Giving up something deeply meaningful for another person\'s sake.',
              example: 'Love involves everyday adjustments, yet sacrificing your deepest vision of family leaves a lasting ache.',
            },
          ],
        },
        {
          theme: 'Rethinking Marriage & Family Norms',
          jaTheme: '結婚や家族のかたちを問い直す',
          items: [
            {
              term: 'lifelong commitment',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Enduring devotion to building a shared life, with or without a formal ceremony.',
              example: 'I care far more about lifelong commitment than about a wedding venue or legal paperwork.',
            },
            {
              term: 'child-free',
              pos: 'adj',
              depth: 'core',
              meaning: 'Choosing deliberately and happily to build a life without raising children.',
              example: 'More couples today are candidly choosing a child-free life full of travel, creative work, and community.',
            },
            {
              term: 'legal protection',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Practical rights around medical decisions, taxes, visas, or inheritance tied to marriage.',
              example: 'Even people indifferent to wedding traditions sometimes value marriage for simple legal protection.',
            },
            {
              term: 'upfront',
              pos: 'adj',
              depth: 'core',
              meaning: 'Clear, direct, and honest early on rather than hiding hard truths.',
              example: 'Being upfront about family goals by the third or fourth month saves everyone unnecessary heartbreak.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'For me, marriage and children are actually two separate questions: I feel flexible about [one], yet clear about [the other].',
          note: 'Splits a bundled prompt thoughtfully so your stance sounds individualized.',
        },
        {
          frame: 'The hardest kind of dealbreaker is one where nobody is the villain, only [honest conflict of futures].',
          note: 'Expresses mature empathy without moralizing.',
        },
        {
          frame: 'Staying together while silently hoping the other person will change usually ends in [consequence].',
          note: 'Grounds a clear boundary in long-term realism.',
        },
      ],
      distinctions: [
        {
          pair: 'child-free vs. childless',
          difference: 'Child-free reflects a deliberate, fulfilled choice not to have children; childless usually implies wanting children or feeling their absence.',
        },
        {
          pair: 'marriage vs. commitment',
          difference: 'Marriage is a legal and social institution with specific rights and rituals; commitment is the lived daily promise to build a future together, which can exist with or without a ceremony.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Separate the two questions',
          prompt: 'Do marriage and having children carry the exact same weight for you, or is one flexible while the other is truly non-negotiable?',
        },
        {
          id: 'w2',
          label: 'Why this matters to your future',
          prompt: 'Beyond family pressure or habit, what personal reason (practical, emotional, or cultural) drives your stance on marriage or parenthood?',
        },
        {
          id: 'w3',
          label: 'The hardest emotional pull',
          prompt: 'Imagine meeting an extraordinary partner who feels the exact opposite way. Why might someone be tempted to stay anyway, and what risk would that carry five years later?',
        },
        {
          id: 'w4',
          label: 'Timing and kindness',
          prompt: 'When is the right moment in dating to have this conversation openly so neither person feels ambushed or misled?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Loving Someone Enough to Be Honest Early',
        text: "For me, marriage and children are two slightly different questions. I could honestly be flexible about a formal wedding if my partner still wanted a lifelong commitment and shared our home and finances like a family. Having children, however, would be a real dealbreaker.\n\nI have known for a long time that I want to raise kids and build a noisy, warm home one day. If I dated someone who felt certain they wanted a child-free life, neither of us would be wrong, yet our futures would pull in opposite directions. Staying together while secretly hoping they might change their mind feels unfair to both people and would almost certainly breed resentment later.\n\nThat is why I believe in being upfront early, once you realize a relationship is getting serious. Walking away from someone kind is painful, yet letting each other find a partner aligned on the big picture is the most respectful choice.",
        craftNote: 'Thoughtfully separates marriage from parenthood in the very first paragraph and maintains a respectful, non-judgmental tone toward both life paths.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Partnership Without the Traditional Script',
        text: "Honestly, a partner not wanting marriage or children would not be a dealbreaker for me at all - in fact, it might feel like a relief. I grew up watching several relatives stay in tense marriages while unmarried couples down the street built twenty quiet, loyal years together. That taught me early that commitment lives in daily choices, not in a banquet hall or a piece of paper.\n\nThe only nuance I would raise around marriage is practical: depending on where you live, legal protection around hospital visits, visas, or shared property can matter a great deal. If we needed a simple courthouse signature for those reasons, I would happily talk it through. As for children, I genuinely enjoy being the fun aunt to my friends\' kids, yet I know my own energy and creative life thrive better without parenthood.\n\nThe real dealbreaker, to me, is never whether someone wants the traditional script; it is dishonesty or hesitation. Whether a couple wants three children or zero, both people deserve a partner who wants that exact same life enthusiastically.",
        craftNote: 'Represents a grounded, happy child-free and non-traditional perspective with zero defensiveness, while acknowledging practical legal realities.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'When Love Is Real and Still Not Enough',
        text: "There is a particular grief reserved for ending a relationship where nobody lied, nobody cheated, and affection is still intact. Disagreeing about children sits squarely inside that territory. Almost every other difference in partnership - messy closets, morning versus night routines, holiday travel - can be negotiated halfway. Parenthood refuses compromise; either a child enters your home and reshapes every hour of your life, or they do not.\n\nI used to be on the fence myself, which made it tempting to postpone the question whenever dating felt joyful. Watching two close friends spend six loving years avoiding that conversation cured me of delay. She quietly held out hope he would grow ready; he quietly hoped her desire would fade. When they finally spoke plainly at thirty-four, the breakup was far heavier than it would have been at twenty-eight, carrying grief not only for each other, but for lost time.\n\nMarriage feels negotiable to me as long as loyalty and legal fairness are honored, yet misalignment on children is a fundamental mismatch I could not outlast. Loving someone deeply does not mean forcing two incompatible futures into one room. Sometimes real care means looking honestly at the road ahead and parting ways kindly while respect is still whole.",
        craftNote: 'Captures the quiet tragedy of "no-villain breakups" through a concrete story of two friends who waited too long, avoiding preaching while clarifying the stakes.',
      },
    ],
  },

  'c11-010': {
    id: 'c11-010',
    intro: 'Cheating is often treated as an obvious bright line, yet couples frequently discover too late that they never defined that line aloud. Explore whether trust boundaries split along gender stereotypes or personal values, and what actually separates an innocent interaction from betrayal.',
    jaIntro: '「浮気」は誰の目にも明らかな線引きのように語られがちですが、実際にはカップル間で定義をすり合わせておらずすれ違うことも少なくありません。信頼の境界線は性別よりも個人差によるものなのか、自分自身の基準を言葉にしてみましょう。',
    styles: ['Analytical', 'Reflective', 'Persuasive'],
    lexicon: {
      groups: [
        {
          theme: 'Forms of Betrayal & Gray Zones',
          jaTheme: '裏切りのかたちとグレーゾーン',
          items: [
            {
              term: 'emotional affair',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Deep romantic intimacy and secrecy shared with someone outside the relationship without physical contact.',
              example: 'For many partners, a hidden emotional affair hurts just as deeply as a physical betrayal.',
            },
            {
              term: 'cross a line',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Go past an agreed or understood boundary of loyalty and respect.',
              example: 'Friendly banter with a coworker is fine, yet texting secretly past midnight clearly crosses a line.',
            },
            {
              term: 'gray area',
              pos: 'noun',
              depth: 'core',
              meaning: 'Ambiguous territory where two reasonable people might disagree on what is acceptable.',
              example: 'Deleting flirty messages sits nowhere near a gray area for me; hiding them already admits guilt.',
            },
            {
              term: 'micro-cheating',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Small, secretive flirtatious behaviors that test loyalty without crossing into a full affair.',
              example: 'Keeping an active dating profile "just for curiosity" is a classic example of micro-cheating.',
            },
            {
              term: 'breach of trust',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A serious violation of honesty and reliability that fractures emotional safety.',
              example: 'Even more than jealousy, what ruins a relationship is the deliberate breach of trust.',
            },
          ],
        },
        {
          theme: 'Secrecy, Honesty & Explicit Agreements',
          jaTheme: '隠し事・誠実さ・明確な合意',
          items: [
            {
              term: 'secrecy',
              pos: 'noun',
              depth: 'core',
              meaning: 'Intentionally concealing actions or messages because you know your partner would be hurt.',
              example: 'My simplest rule is secrecy: if you feel compelled to hide a conversation from your partner, look closely at why.',
            },
            {
              term: 'cover your tracks',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Delete evidence or bend the truth so a partner does not notice what you did.',
              example: 'The moment someone starts covering their tracks, honesty has already slipped.',
            },
            {
              term: 'spell out expectations',
              pos: 'collocation',
              depth: 'core',
              meaning: 'State your actual boundaries clearly instead of assuming your partner guesses them.',
              example: 'Mature couples spell out expectations early instead of relying on unspoken assumptions.',
            },
            {
              term: 'transparent',
              pos: 'adj',
              depth: 'core',
              meaning: 'Open, candid, and unafraid of honest questions.',
              example: 'You can keep close friendships with anyone when your behavior stays relaxed and transparent.',
            },
            {
              term: 'betray',
              pos: 'verb',
              depth: 'core',
              meaning: 'Break a spoken or deeply understood promise of loyalty.',
              example: 'People betray trust not only through actions, but through the quiet lies told to protect those actions.',
            },
          ],
        },
        {
          theme: 'Gender Stereotypes vs. Individual Temperament',
          jaTheme: '性別イメージと個人の気質',
          items: [
            {
              term: 'broad generalization',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A sweeping claim about an entire group that ignores wide individual differences.',
              example: 'Saying men only care about physical infidelity and women only care about emotional betrayal is a broad generalization.',
            },
            {
              term: 'past wounds',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Earlier hurts or betrayals that shape how sensitive a person feels about boundaries.',
              example: 'Past wounds and family upbringing usually predict someone\'s boundaries far better than gender does.',
            },
            {
              term: 'double standard',
              pos: 'noun',
              depth: 'core',
              meaning: 'An unfair rule that excuses behavior in one person while condemning it in their partner.',
              example: 'Any healthy definition of loyalty falls apart if either partner operates on a double standard.',
            },
            {
              term: 'individually',
              pos: 'adv',
              depth: 'core',
              meaning: 'Differing from one specific person to another rather than strictly by group.',
              example: 'Comfort with flirting or close opposite-sex friendships varies hugely individually.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'While pop psychology often divides cheating along gender lines, in real life [personal factor] matters far more.',
          note: 'Engages the gender clause of the prompt thoughtfully without stereotypes.',
        },
        {
          frame: 'For me, the clearest test of breaking trust is not a long list of banned actions, but [guiding principle].',
          note: 'Articulates an ethical principle cleanly and memorably.',
        },
        {
          frame: 'At the same time, setting clear boundaries should never turn into [unhealthy extreme, e.g., policing normal friendships].',
          note: 'Balances accountability with healthy personal autonomy.',
        },
      ],
      distinctions: [
        {
          pair: 'privacy vs. secrecy',
          difference: 'Privacy protects healthy personal space (like a journal or venting to a sister) without harming the partnership; secrecy hides behavior specifically because it violates mutual trust.',
        },
        {
          pair: 'friendly warmth vs. emotional infidelity',
          difference: 'Friendly warmth stays open, proportionate, and comfortable in your partner\'s presence; emotional infidelity channels private longing and complaints about your partner into a hidden romantic bond.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Gender stereotype versus individual reality',
          prompt: 'Do you notice any real pattern between men and women in how they react to physical vs. emotional betrayal, or do upbringing, attachment style, and past hurt explain far more?',
        },
        {
          id: 'w2',
          label: 'Your core test for breaking trust',
          prompt: 'Beyond obvious physical betrayal, where exactly do YOU draw the line (secrecy, emotional intimacy, flirting on apps, lying about plans)?',
        },
        {
          id: 'w3',
          label: 'Avoiding the opposite extreme',
          prompt: 'How do you separate reasonable loyalty boundaries from controlling behavior that treats every friendly interaction as suspicious?',
        },
        {
          id: 'w4',
          label: 'The role of direct conversation',
          prompt: 'Why is spelling out expectations openly better than assuming two adults automatically share the exact same unspoken rulebook?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Practical & Direct',
        title: 'Secrecy Is Usually Where the Line Begins',
        text: "I think defining cheating varies far more by individual than by gender. People often repeat the stereotype that men worry mainly about physical betrayal while women worry more about emotional attachment, yet among my own friends I have seen plenty of exceptions on both sides. Personal experience, family history, and past wounds shape someone\'s boundaries much more than whether they are a man or a woman.\n\nFor me, breaking trust starts the moment secrecy enters the picture. Obviously, physical intimacy with someone else breaks a monogamous agreement. Yet an emotional affair - pouring private frustrations into another person, flirting over late-night messages, and deleting the chat history - hurts just as deeply.\n\nMy simple guideline is straightforward: if I would feel uncomfortable letting my partner read a message or watch an interaction from across the room, I should stop and examine my intentions. Trust stays healthy when both people spell out expectations clearly instead of testing gray areas.",
        craftNote: 'Directly answers both halves of the prompt cleanly and proposes one memorable, practical ethical test (the secrecy rule).',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Why Unspoken Rules Create Avoidable Betrayals',
        text: "Pop-culture debates love sorting men and women into neat emotional tribes, yet real couples rarely follow those scripts. I have known deeply sensitive men devastated by a partner\'s secret emotional closeness with a coworker, and pragmatic women who considered physical disloyalty the unforgivable breach. Treating gender as the main predictor overlooks a much simpler truth: every adult carries a slightly different invisible map of loyalty.\n\nBecause those maps rarely match automatically, relying on guesswork is risky. One person considers lunch with an ex completely normal; another sees it as a major breach of trust if kept quiet. One person views harmless banter at a party as social warmth; another reads it as micro-cheating. None of this excuses genuine deceit, of course. Deliberately covering your tracks, lying about where you went, or entertaining romantic energy behind a partner\'s back crosses the line in any honest relationship.\n\nAt the same time, loyalty should never require giving up normal friendships or personal privacy. Privacy is healthy; secrecy is corrosive. The surest protection against betrayal is not rigid policing, but spelling out mutual standards early and sticking to them without double standards.",
        craftNote: 'Applies crisp analytical structure (debunking stereotypes → mapping gray areas → distinguishing privacy from secrecy) with grounded everyday examples.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Trust Lives in What You Protect When Alone',
        text: "The cliché that men and women define infidelity along neat biological lines persists partly because it makes a messy human fear look tidy. In reality, anyone who has listened honestly to heartbroken friends knows that betrayal wears dozens of individual faces. What shatters one person is a single reckless night; what unravels another is discovering six months of tender, private messages sent to someone else while their own bedroom grew quiet. Gender predicts far less than temperament and history.\n\nWhere I draw the line has less to do with a checklist of forbidden acts and more to do with the architecture of honesty. Every committed partnership rests on an agreement about what remains shared inside the circle and what stays outside it. Breaking trust happens the instant you begin redirecting intimacy outward while actively concealing it from the person who counts on your candor. The lie is rarely an afterthought to cheating; it is the engine of it, because it strips your partner of the reality they need to make free choices about their own life.\n\nYet defining boundaries wisely also means refusing paranoia. A loyal adult is not someone who never notices another attractive person or avoids close friendships; it is someone whose conduct remains transparent enough that nobody needs to inspect a phone in the dark. Real fidelity is quiet, voluntary, and kept most faithfully when no one is checking.",
        craftNote: 'Reframes infidelity around agency and candor ("strips your partner of the reality they need to make free choices") and pairs firm ethics with mature calm.',
      },
    ],
  },

  'c11-012': {
    id: 'c11-012',
    intro: 'Dating someone from a different culture or background can widen your world in exhilarating ways, from new kitchens and humor to fresh ways of seeing family. It also asks both people to notice invisible assumptions they once mistook for universal common sense.',
    jaIntro: '異なる文化や背景を持つ相手と付き合うことは、食卓やユーモア、家族観まで自分の世界を大きく広げてくれます。同時に、当たり前だと思い込んでいた前提に気づき、互いに歩み寄る姿勢も求められます。その豊かさと課題を考えてみましょう。',
    styles: ['Reflective', 'Analytical', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Invisible Assumptions & Cultural Friction',
          jaTheme: '無意識の前提と文化的なすれ違い',
          items: [
            {
              term: 'unspoken norms',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Everyday rules about politeness, money, or family duty that locals absorb without realizing.',
              example: 'We rarely argued about big beliefs; most misunderstandings grew from unspoken norms around holidays and punctuality.',
            },
            {
              term: 'communication style',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Whether someone tends to speak directly or rely on subtle hints and context.',
              example: 'Adjusting to a partner\'s more direct communication style took patience before I stopped hearing honesty as harshness.',
            },
            {
              term: 'misread',
              pos: 'verb',
              depth: 'core',
              meaning: 'Interpret a partner\'s tone, pause, or gesture inaccurately because of different cultural habits.',
              example: 'Early on, we kept misreading each other\'s silence until we talked openly about how our families handled stress.',
            },
            {
              term: 'family expectations',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Cultural duties around visiting parents, financial support, or living nearby.',
              example: 'Before getting serious, intercultural couples often need frank talks about family expectations and boundaries.',
            },
            {
              term: 'stereotype',
              pos: 'noun',
              depth: 'core',
              meaning: 'An oversimplified cultural label applied to an individual instead of seeing who they actually are.',
              example: 'Treating a partner as a walking representative of their country quickly turns curiosity into a stereotype.',
            },
          ],
        },
        {
          theme: 'Curiosity, Humility & Bridging Differences',
          jaTheme: '好奇心と謙虚さによる歩み寄り',
          items: [
            {
              term: 'cultural humility',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Approaching another background as a lifelong learner rather than assuming your own way is default.',
              example: 'Cultural humility means asking "how did your family handle this?" instead of declaring one habit normal and the other odd.',
            },
            {
              term: 'common ground',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Shared core values and everyday joys that hold two different backgrounds together.',
              example: 'Our upbringings looked worlds apart, yet we stood on solid common ground about kindness, work, and curiosity.',
            },
            {
              term: 'walk in someone\'s shoes',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Imagine how unfamiliar customs, language fatigue, or family norms feel from your partner\'s side.',
              example: 'Visiting her hometown without speaking the local language forced me to walk in her shoes for a full week.',
            },
            {
              term: 'open-minded',
              pos: 'adj',
              depth: 'core',
              meaning: 'Willing to approach unfamiliar customs with curiosity instead of quick judgment.',
              example: 'Staying open-minded turns awkward holiday misunderstandings into stories you laugh about later.',
            },
            {
              term: 'genuinely',
              pos: 'adv',
              depth: 'core',
              meaning: 'With sincere openness rather than surface novelty.',
              example: 'You have to be genuinely interested in each other\'s roots, not just charmed by an accent or new cuisine.',
            },
          ],
        },
        {
          theme: 'Building a Shared Third Culture',
          jaTheme: '二人だけの新しい文化をつくる',
          items: [
            {
              term: 'blend traditions',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Weave holidays, foods, and habits from both backgrounds into a new joint rhythm.',
              example: 'Over time, we learned to blend traditions - homemade dumplings on New Year\'s Eve and pancakes the next morning.',
            },
            {
              term: 'adapt to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Adjust flexibly and kindly to unfamiliar daily routines, foods, or communication rhythms.',
              example: 'Both people should expect to adapt to new rhythms rather than expecting one partner to do all the bending.',
            },
            {
              term: 'home language',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A person\'s native tongue, where humor, anger, and tenderness come most effortlessly.',
              example: 'Learning even basic phrases in a partner\'s home language signals deep respect to them and their parents.',
            },
            {
              term: 'shared culture',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The unique mix of jokes, rituals, and values a couple invents together.',
              example: 'Every strong couple builds a shared culture of two, whether they grew up two blocks or two continents apart.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I would gladly date someone from another background, provided both of us understood that [essential adjustment].',
          note: 'Pairs enthusiasm with grounded realism.',
        },
        {
          frame: 'The trickiest clashes are rarely about [obvious difference], but about [invisible everyday habit].',
          note: 'Shows real-world insight beyond tourist-level culture talk.',
        },
        {
          frame: 'Instead of expecting one person to adapt completely, both partners get to [collaborative outcome].',
          note: 'Emphasizes reciprocity and shared creation.',
        },
      ],
      distinctions: [
        {
          pair: 'appreciation vs. exoticizing',
          difference: 'Appreciation engages respectfully with a partner\'s real heritage and individuality; exoticizing reduces them to a romanticized novelty or stereotype.',
        },
        {
          pair: 'compromise vs. assimilation',
          difference: 'Compromise blends meaningful pieces of both worlds; assimilation quietly expects one partner (often the one living abroad) to erase their own habits to fit the majority culture.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your openness and curiosity',
          prompt: 'How appealing is dating across different cultures, languages, or class/regional backgrounds to you personally, and what draws you to (or makes you cautious about) it?',
        },
        {
          id: 'w2',
          label: 'One concrete friction point',
          prompt: 'Beyond food and festivals, name one subtle everyday difference that could genuinely surprise a couple (direct vs. indirect speech, family closeness, money habits, or conflict tone).',
        },
        {
          id: 'w3',
          label: 'What each person needs to understand',
          prompt: 'What patience or humility would BOTH partners need so that one person does not end up doing all the cultural adapting alone?',
        },
        {
          id: 'w4',
          label: 'Where culture stops and personality begins',
          prompt: 'How can a couple tell the difference between a cultural misunderstanding they can bridge and an individual value clash that simply does not fit?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Two Backgrounds, One Table',
        text: "I would gladly date someone from a different culture or background, because getting to know a person raised in another world makes daily life richer and more interesting. Sharing favorite childhood meals, family stories, and different holiday habits helps both people see beyond the bubble they grew up in.\n\nAt the same time, both partners need patience with unspoken norms. Even simple things - how directly you say no, how often you call your parents, or whether shoes stay by the door - can cause small misunderstandings if you assume your own way is the only polite one. Staying curious rather than defensive matters a great deal, especially when one partner is speaking a second language during a stressful conversation.\n\nTo me, the key is remembering that you are dating an individual, not a country. If two people share common ground on kindness, honesty, and respect, they can blend traditions happily and build a warm shared life of their own.",
        craftNote: 'Balances warm openness with specific, ordinary examples of cultural friction (saying no directly, calling parents, second-language arguments).',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Look Past the Tourist Brochure',
        text: "Dating across cultures looks effortless when you are trading restaurant recommendations and laughing over funny idioms. The real test arrives six months later, when invisible assumptions collide. In my experience, the sharpest friction rarely comes from headline topics; it comes from everyday communication style and family expectations. One partner\'s blunt candor feels disrespectful to someone raised on gentle understatement; one person\'s tight-knit weekly family dinners feel suffocating to someone raised on fierce independence.\n\nFor an intercultural relationship to thrive, both people need to understand two things. First, neither background gets to serve as the unspoken \"normal\" while the other is treated as quirky or difficult. Cultural humility has to run both ways, especially when one partner lives far from home and already carries the quiet fatigue of navigating daily life in a second language. Second, couples have to resist blaming every disagreement on culture. Sometimes an inconsiderate habit is simply an inconsiderate habit, not a national custom.\n\nWhen both partners do that honest work - learning a few phrases in each other\'s home language and translating gently during family gatherings - difference stops feeling like an obstacle and becomes one of the finest gifts in the relationship.",
        craftNote: 'Moves deftly past surface novelty ("tourist brochure") to two sharp insights: mutual humility and separating cultural difference from personal character.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Inventing a Culture of Two',
        text: "Until you love someone shaped by a different language and history, you rarely notice how much of your own personality is actually borrowed scenery. Words you thought meant the exact same thing - respect, closeness, hospitality, apology - turn out to carry completely different weight across households. I learned this watching my own sister and her partner, who grew up on opposite sides of the Pacific. Early on, his family\'s loud, overlapping dinner debates sounded to her like an argument about to boil over, while her family\'s calm, polite pauses struck him as chilly distance. Neither side was unkind; both were simply misreading the soundtrack.\n\nWhat keeps cross-cultural couples steady is not erasing those contrasts, nor romanticizing them into a cute stereotype. It is patience with slow translation. Both people need to recognize that emotional fluency works differently in a second language, where a tired person can sound sharper or simpler than their real heart intends. Both also need the grace to advocate for their partner in front of their own relatives, rather than leaving one person isolated at the edge of an inside joke.\n\nDone with warmth and fairness, dating across backgrounds offers something rare: the freedom to inspect every habit you inherited, keep what is generous from both worlds, and consciously invent a third culture belonging equally to you both.",
        craftNote: 'Anchors an abstract topic in an immediate, vivid family contrast (overlapping dinner debates vs. calm pauses) and closes with the rich concept of a "third culture."',
      },
    ],
  },

  'c11-013': {
    id: 'c11-013',
    intro: 'Dating profiles often read like lists of weekend hobbies - hiking, ramen, jazz, running - as if shared pastimes guarantee a happy match. Step back and consider how much overlap a couple truly needs, and where separate passions actually strengthen a relationship.',
    jaIntro: '恋人の条件として「趣味が合うこと」を挙げる人は多くいますが、本当に大切なのは同じ休日の過ごし方でしょうか、それとも互いの好奇心を尊重する姿勢でしょうか。共通の趣味の役割と、別々の時間を持つ価値を考えてみましょう。',
    styles: ['Conversational', 'Reflective', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Shared Pastimes & Bonding',
          jaTheme: '共通の趣味がもたらす結びつき',
          items: [
            {
              term: 'quality time',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Enjoyable, engaged hours spent actively together rather than merely coexisting.',
              example: 'Sharing even one simple hobby like cooking or weekend cycling makes quality time easy to plan.',
            },
            {
              term: 'bond over',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Build warmth and inside jokes through a shared enthusiasm or activity.',
              example: 'My partner and I originally bonded over terrible nineties sci-fi movies and late-night diner pancakes.',
            },
            {
              term: 'shared rhythm',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Compatible energy levels and preferences for how weekends and vacations feel.',
              example: 'More than identical hobbies, having a shared rhythm - active mornings or slow Sundays - keeps weekends smooth.',
            },
            {
              term: 'common curiosity',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A mutual openness to trying new things and learning from each other\'s interests.',
              example: 'Even without overlapping skills, common curiosity makes visiting a partner\'s favorite museum genuinely fun.',
            },
          ],
        },
        {
          theme: 'Healthy Independence & Separate Passions',
          jaTheme: '別々の趣味と健全な自立',
          items: [
            {
              term: 'solo pursuit',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An independent interest or craft you enjoy on your own without needing your partner along.',
              example: 'Keeping painting as a solo pursuit gives me quiet recharge time and brings fresh energy back to dinner.',
            },
            {
              term: 'live in each other\'s pockets',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Spend every spare hour together with almost no separate routines or friendships.',
              example: 'Couples who live in each other\'s pockets often run out of fresh stories to tell by year two.',
            },
            {
              term: 'cheer from the sidelines',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Support and celebrate a partner\'s passion warmly even if you do not practice it yourself.',
              example: 'I have zero desire to run a marathon, yet I happily cheer from the sidelines with a thermos of coffee.',
            },
            {
              term: 'bring something fresh to the table',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Introduce new ideas, stories, or worlds into a couple\'s conversation.',
              example: 'Having separate hobbies means each partner brings something fresh to the table at the end of the week.',
            },
            {
              term: 'independent',
              pos: 'adj',
              depth: 'core',
              meaning: 'Comfortable maintaining your own schedule, friendships, and identity inside a couple.',
              example: 'Staying lightly independent keeps admiration alive long after the first year.',
            },
          ],
        },
        {
          theme: 'Where Mismatch Actually Hurts',
          jaTheme: '趣味の違いがすれ違いになる瞬間',
          items: [
            {
              term: 'lifestyle clash',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A deeper conflict over budgets, travel, sleep schedules, or social energy.',
              example: 'Liking different bands is trivial; wanting wildly different weekend budgets can turn into a lifestyle clash.',
            },
            {
              term: 'dismissive',
              pos: 'adj',
              depth: 'core',
              meaning: 'Mocking or brushing aside something another person genuinely loves.',
              example: 'You never have to share a partner\'s hobby, yet being dismissive of what lights them up quietly erodes closeness.',
            },
            {
              term: 'pretend to enjoy',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Fake enthusiasm for a partner\'s pastime just to seem more compatible early on.',
              example: 'Early in dating, people often pretend to enjoy camping or opera until exhaustion forces the truth out.',
            },
            {
              term: 'genuinely curious',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Gladly asking questions and listening when a partner talks about their world.',
              example: 'Being genuinely curious about what excites your partner matters far more than sharing the exact same gear.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Sharing a few interests makes weekends easier, yet what actually keeps a couple close is [deeper attitude].',
          note: 'Shifts smoothly from surface hobbies to emotional respect.',
        },
        {
          frame: 'I would rather date someone who [supports separate passions] than someone who [copies every hobby].',
          note: 'Clarifies personal preference through vivid contrast.',
        },
        {
          frame: 'Separate hobbies only become a problem when they turn into [practical or emotional divide].',
          note: 'Adds honest analytical nuance instead of a one-sided claim.',
        },
      ],
      distinctions: [
        {
          pair: 'shared hobbies vs. shared values',
          difference: 'Shared hobbies describe matching weekend activities (tennis, gaming, baking); shared values describe deeper alignment on honesty, family, money, and how you treat other people.',
        },
        {
          pair: 'different interests vs. indifference',
          difference: 'Having different interests simply means enjoying separate activities; indifference means not caring what brings your partner joy or never listening when they share it.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your ideal overlap ratio',
          prompt: 'In an ideal relationship, would you want to share almost all your weekend hobbies, just one or two core activities, or mostly keep separate passions?',
        },
        {
          id: 'w2',
          label: 'A real-world example',
          prompt: 'Think of a couple you know (or your own experience) where very different hobbies worked great - or where a mismatch quietly created distance. What made the difference?',
        },
        {
          id: 'w3',
          label: 'The hidden trap of your own view',
          prompt: 'If you value separate hobbies, when could too little overlap leave two partners feeling like friendly roommates? If you love shared hobbies, when could constant togetherness start feeling cramped?',
        },
        {
          id: 'w4',
          label: 'What matters more than the hobby itself',
          prompt: 'Is the real secret matching activities, or matching curiosity and respect for what makes the other person light up?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'A Little Overlap and Plenty of Respect',
        text: "I think having one or two shared interests helps a lot, yet couples definitely do not need identical hobbies to be happy. Sharing something simple - like trying neighborhood restaurants, walking in the park, or watching a good mystery series - gives you an easy way to spend quality time together without overthinking every weekend.\n\nAt the same time, keeping a few separate passions is actually healthy. If my partner loves Saturday morning basketball or building model trains, I am glad they have a solo pursuit that recharges them while I read or visit friends. Later that evening, we both bring something fresh to the table over dinner instead of living in each other\'s pockets all week.\n\nWhat matters far more than sharing the exact same activities is respecting them. You do not have to climb mountains yourself, as long as you stay genuinely curious and never act dismissive when your partner comes home excited about their day.",
        craftNote: 'Presents a warm, sensible middle ground ("one or two shared interests" plus separate passions) in natural, lively General American English.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Do Not Date Your Clone',
        text: "Early in my twenties, I assumed the recipe for romance was finding someone who liked my exact playlists, my favorite directors, and long Sunday bike rides. Then I actually dated someone with nearly identical tastes, and I discovered an unexpected downside: we never surprised each other. Every movie recommendation was already on both our lists, and we started echoing the same opinions back and forth like a tiny, overly polite echo chamber.\n\nNow I am convinced that separate hobbies are one of the best defenses against boredom. My current partner spends Sunday afternoons restoring old film cameras while I spend mine baking uneven sourdough loaves and playing pickup soccer. Neither of us pretends to enjoy the other\'s obsession, yet I genuinely love watching his face light up over a rare lens, and he happily cheers from the sidelines while eating my burnt crusts.\n\nOf course, you still need a shared rhythm - if one person wants to backpack across rough terrain every holiday while the other hates leaving the city, that becomes a real lifestyle clash. Still, matching curiosity beats matching gear every time.",
        craftNote: 'Uses an amusing real-life reversal ("dating your clone" as an echo chamber) and concrete domestic imagery (old film cameras and uneven sourdough) to make its point stick.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Shared Hobbies Are Convenience; Shared Curiosity Is Glue',
        text: "Dating apps train people to shop for a partner the way they assemble a weekend club: match four overlapping tags - hiking, coffee, vinyl, cooking - and assume compatibility will follow. Shared pastimes certainly offer frictionless early momentum; they solve the practical problem of what to do on Saturday afternoon and create quick inside jokes. Yet as a predictor of long-term warmth, identical hobbies are surprisingly weak.\n\nThe deeper divide is between lifestyle rhythm and mere leisure preference. Two people can love completely different crafts - say, classical piano and woodworking - and build a vibrant home, provided they respect each other\'s time, budgets, and need for quiet focus. Conversely, two avid hikers can fall apart over money, conflict style, or emotional neglect despite owning matching boots. Separate solo pursuits even protect attraction over decades: watching a partner absorbed in something they love reminds you that they remain a whole, intriguing individual beyond your domestic routine.\n\nWhere complete divergence does carry risk is when separate schedules leave zero unhurried hours together, reducing a couple to friendly logistics partners. The sweet spot is modest overlap paired with generous curiosity: enough shared rituals to anchor your weeks, enough separate passions to keep conversation alive, and zero condescension toward the things that bring each other joy.",
        craftNote: 'Draws an exact analytical distinction between "lifestyle rhythm" and "leisure preference," then balances both sides cleanly without drifting into cliché.',
      },
    ],
  },

  'c11-018': {
    id: 'c11-018',
    intro: 'Few questions test the balance between trust and boundaries faster than a partner staying in touch with an ex. Whether it signals emotional maturity or unresolved attachment depends heavily on context, honesty, and how both people handle the present relationship.',
    jaIntro: '恋人が元パートナーと連絡を取り続けることほど、信頼と境界線のバランスが問われる場面は多くありません。それが大人の成熟の表れなのか、未練のサインなのかは、透明性や距離感によって大きく変わります。自分の基準を整理してみましょう。',
    styles: ['Reflective', 'Personal', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Transparency, Boundaries & Comfort',
          jaTheme: '透明性・境界線・安心感',
          items: [
            {
              term: 'set a boundary',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Express clearly what feels respectful and comfortable without trying to control someone.',
              example: 'It is completely fair to set a boundary around late-night venting to an ex while staying calm about holiday texts.',
            },
            {
              term: 'out in the open',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Handled casually and honestly with nothing hidden from your current partner.',
              example: 'When a friendship with an ex stays completely out in the open, there is far less room for quiet suspicion.',
            },
            {
              term: 'cordial',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Warm, polite, and respectful without intense emotional closeness.',
              example: 'Staying cordial with someone you dated in college feels very different from texting them every evening.',
            },
            {
              term: 'prioritize the present',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Show clearly through daily choices that your current partner comes first emotionally.',
              example: 'You can respect your past history while still making it unmistakable that you prioritize the present.',
            },
            {
              term: 'reassure',
              pos: 'verb',
              depth: 'core',
              meaning: 'Offer steady honesty and warmth so a partner does not feel sidelined or foolish.',
              example: 'A thoughtful partner will happily reassure you rather than calling you irrational for asking one honest question.',
            },
          ],
        },
        {
          theme: 'Unfinished Business & Red Flags',
          jaTheme: '未練や境界線の曖昧さ',
          items: [
            {
              term: 'lingering feelings',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Romantic attachment or longing that has not genuinely faded after a breakup.',
              example: 'Friendship with an ex only works once lingering feelings have truly settled on both sides.',
            },
            {
              term: 'emotional fallback',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Turning to an ex for comfort or validation whenever your current relationship hits a rough patch.',
              example: 'Using a former partner as an emotional fallback during arguments quietly undermines the person you are with now.',
            },
            {
              term: 'blur the lines',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Allow romantic habits or secrecy to creep back into a supposedly platonic bond.',
              example: 'Private pet names and late-night drinks alone tend to blur the lines quickly.',
            },
            {
              term: 'unfinished chapter',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A past relationship whose grief, hope, or tension still hangs over the present.',
              example: 'Nobody wants to feel like a guest inside someone else\'s unfinished chapter.',
            },
          ],
        },
        {
          theme: 'Context & Emotional Maturity',
          jaTheme: '背景事情と大人の距離感',
          items: [
            {
              term: 'co-parent',
              pos: 'verb',
              depth: 'core',
              meaning: 'Raise children cooperatively after a romantic relationship has ended.',
              example: 'When former partners co-parent, warm regular communication is not just acceptable - it is admirable.',
            },
            {
              term: 'shared history',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Years of mutual friends, community, or memories that do not vanish overnight.',
              example: 'Ending a long relationship amicably means you can acknowledge shared history without rewriting it as hatred.',
            },
            {
              term: 'amicable',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Ended peacefully and respectfully rather than with bitterness or hostility.',
              example: 'Hearing that someone had an amicable breakup actually tells me something encouraging about their character.',
            },
            {
              term: 'context matters',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The surrounding facts - timing, frequency, and honesty - determine whether something is healthy.',
              example: 'I do not keep a rigid blanket ban because context matters enormously.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'My comfort would depend less on a blanket rule and more on [two or three concrete signals].',
          note: 'Signals nuanced adult judgment from the opening line.',
        },
        {
          frame: 'There is a world of difference between [healthy example] and [boundary-crossing example].',
          note: 'Clarifies subtle territory through crisp contrast.',
        },
        {
          frame: 'At the same time, I try to check whether my discomfort comes from [real red flag] or from [personal insecurity].',
          note: 'Demonstrates mature self-awareness without erasing fair boundaries.',
        },
      ],
      distinctions: [
        {
          pair: 'jealousy vs. insecurity',
          difference: 'Jealousy reacts to a perceived outside threat to your relationship; insecurity is an internal doubt about your own worth that can flare up even when your partner is completely loyal.',
        },
        {
          pair: 'healthy boundary vs. controlling ultimatum',
          difference: 'A healthy boundary states what you personally need to feel respected and safe; a controlling ultimatum demands total isolation or tries to erase a partner\'s past.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your baseline comfort level',
          prompt: 'How do you honestly react at first if a partner mentions texting or grabbing coffee with an ex: relaxed, cautious, or firmly uncomfortable?',
        },
        {
          id: 'w2',
          label: 'What concrete details change your answer',
          prompt: 'Which specifics matter most to you (how long ago they broke up, whether they co-parent or share friends, whether you are invited to meet the ex, or how openly your partner mentions it)?',
        },
        {
          id: 'w3',
          label: 'The strongest counter-perspective',
          prompt: 'If you prefer zero contact, why might staying cordial actually show healthy maturity? If you are completely relaxed, what concrete sign would tell you lingering feelings are still blurring the lines?',
        },
        {
          id: 'w4',
          label: 'How you would raise it',
          prompt: 'If something did feel slightly off, how could you express your boundary calmly without sounding accusatory or controlling?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Openness Makes All the Difference',
        text: "I would be comfortable with a partner staying in touch with an ex, as long as everything stayed honest and out in the open. People share real years together, mutual friends, or even children, and I actually respect someone who can end a past chapter on amicable terms instead of turning bitter toward everyone they ever dated.\n\nWhat would matter most to me is the tone and transparency of the contact. Sending an occasional birthday message or chatting at a shared friend\'s wedding feels completely natural. On the other hand, hiding texts, turning to an ex for emotional comfort after we have an argument, or keeping lingering feelings alive would cross a clear line for me.\n\nI would also appreciate being introduced casually if the ex is still a real part of their social circle. When a partner prioritizes the present and handles past friendships casually, trust is easy to give.",
        craftNote: 'Draws an immediate, sensible line between healthy cordiality and secretive emotional reliance, keeping the tone calm and fair.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Why I Prefer Clean Chapters',
        text: "I used to tell myself that a truly secure adult should never mind a partner being close friends with an ex. Eventually, I realized I was trying to sound cooler than I actually felt. Unless two people co-parent or work in the same small office, I am candidly much more comfortable when former romantic partners stay in polite, distant orbit rather than active daily rotation.\n\nMy hesitation is not about distrusting my partner\'s loyalty or wanting to control their friendships. It is simply realistic about how human habits work. Romantic intimacy builds deep shorthand and old reflexes. When you text an ex three times a week or grab one-on-one dinners, it is surprisingly easy for at least one of the two people to blur the lines or treat the other as an emotional fallback during tough months.\n\nI would never issue a harsh ultimatum or demand that someone pretend their past never happened. Cordial greetings are fine. Still, I want a partner whose past feels genuinely closed, so neither of us is competing with the ghost of an unfinished chapter.",
        craftNote: 'Models candid self-honesty ("trying to sound cooler than I actually felt") while framing a firm boundary respectfully without jealousy or control.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Reading the Weather Around an Old Bond',
        text: "Asking whether it is okay to stay friends with an ex is a bit like asking whether fire belongs in a house: in a hearth, it warms the room; on the rug, it burns the place down. Context does almost all the work. An amicable friendship with someone you dated briefly five years ago and now see mostly at group barbecues tells a very different story from nightly check-ins with a recent heartbreak who still signs off with old inside jokes.\n\nWhen I think about what would truly matter to me, three questions sit at the top. First, is the relationship genuinely finished on both sides, not merely paused? Second, does my partner treat the friendship transparently, mentioning plans easily and welcoming me into the same room without awkward tension? Third, if I voice a small twinge of discomfort, do they listen with warmth and reassure me, or dismiss my concern as irrational jealousy?\n\nAt the same time, I owe my partner a matching honesty with myself: checking whether my unease points to an actual crossed boundary or merely to my own passing insecurity. Trust never requires pretending to have no limits, yet real security knows the difference between protecting a home and locking every window against the past.",
        craftNote: 'Opens with an arresting everyday analogy ("fire in a hearth vs. on the rug"), organizes concrete criteria cleanly, and balances self-reflection with clear boundaries.',
      },
    ],
  },

  'c11-002': {
    id: 'c11-002',
    intro: 'A date sets the stage for how two people actually experience each other, whether across a quiet coffee table, a candlelit dining room, or a noisy street market. Think beyond price tags to what kind of atmosphere lets your real personality show up.',
    jaIntro: 'デートの場所は、二人が互いの素顔をどう知るかを大きく左右します。気楽なカフェや屋台、特別なレストラン、あるいは少しユニークな体験など、値段の高低ではなく「自分らしさが自然に出る時間」を考えてみましょう。',
    styles: ['Conversational', 'Personal', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'Atmosphere & Comfort Level',
          jaTheme: '場の空気とリラックス度',
          items: [
            {
              term: 'low-pressure',
              pos: 'adj',
              depth: 'core',
              meaning: 'Relaxed and unforced, leaving neither person feeling judged or trapped.',
              example: 'A Saturday afternoon coffee and bookstore walk is my favorite kind of low-pressure first date.',
            },
            {
              term: 'dressed to the nines',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Dressed up with extra care and elegance for a special occasion.',
              example: 'Getting dressed to the nines once in a while feels celebratory when you already know each other well.',
            },
            {
              term: 'stiff',
              pos: 'adj',
              depth: 'core',
              meaning: 'Overly formal or awkward, making natural laughter hard to find.',
              example: 'White-tablecloth restaurants can feel weirdly stiff when you still barely know someone\'s middle name.',
            },
            {
              term: 'let your guard down',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Relax out of polite caution and start acting like your natural self.',
              example: 'Sharing tacos on a park bench helps both people let their guard down far quicker than a three-course meal.',
            },
            {
              term: 'natural icebreaker',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An activity or setting that keeps conversation flowing without forced questions.',
              example: 'Wandering through a neighborhood art market gives you a natural icebreaker every ten feet.',
            },
          ],
        },
        {
          theme: 'Conversation & Shared Experience',
          jaTheme: '会話の弾みと共通体験',
          items: [
            {
              term: 'feel like a job interview',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Turn stiff and transactional, with both people trading resume questions across a table.',
              example: 'Sitting face-to-face over expensive entrées too soon can make a first date feel like a job interview.',
            },
            {
              term: 'playful',
              pos: 'adj',
              depth: 'core',
              meaning: 'Lighthearted, teasing, and open to harmless fun.',
              example: 'A playful activity like mini-golf or a trivia night shows someone\'s sense of humor right away.',
            },
            {
              term: 'spur of the moment',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Improvised happily on the spot without rigid reservations.',
              example: 'My favorite dates leave room for a spur of the moment stop at a late-night bakery if we are still talking.',
            },
            {
              term: 'thoughtful planning',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Choosing a spot or activity that reflects genuine attention to the other person\'s tastes.',
              example: 'Effort shows up in thoughtful planning, not in how high the final restaurant bill climbs.',
            },
            {
              term: 'effortlessly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Smoothly and enjoyably without either person struggling to fill silence.',
              example: 'On a great date, two hours vanish effortlessly while you forget to glance at your watch.',
            },
          ],
        },
        {
          theme: 'Sense of Occasion & Intention',
          jaTheme: '特別感と丁寧な演出',
          items: [
            {
              term: 'dress up the ordinary',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Bring deliberate care and ritual to an evening so it stands out from routine weekdays.',
              example: 'I love a slightly fancy dinner later in a relationship because it lets us dress up the ordinary.',
            },
            {
              term: 'showy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Designed mainly to impress strangers or signal wealth rather than create genuine warmth.',
              example: 'There is a fine line between romantic ambiance and a restaurant that just feels loud and showy.',
            },
            {
              term: 'curated',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Carefully chosen with a clear eye for mood, food, or atmosphere.',
              example: 'He planned a wonderfully curated afternoon: a tiny jazz record shop followed by hand-pulled noodles.',
            },
            {
              term: 'linger',
              pos: 'verb',
              depth: 'core',
              meaning: 'Stay comfortably longer than planned because the company feels too good to rush.',
              example: 'A cozy neighborhood bistro invites you to linger over tea long after dessert is finished.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'My ideal date depends slightly on the stage of the relationship: early on I prefer [casual option], while later I love [richer option].',
          note: 'Avoids a rigid one-size answer by grounding preference in real dating stages.',
        },
        {
          frame: 'What ruins a date for me is rarely the budget; it is [atmospheric flaw].',
          note: 'Shifts the conversation from money to mood and authentic connection.',
        },
        {
          frame: 'Give me [concrete specific scene] over [stereotypical cliché] any evening of the week.',
          note: 'Adds conversational voice and vivid imagery.',
        },
      ],
      distinctions: [
        {
          pair: 'casual vs. careless',
          difference: 'Casual means relaxed, comfortable, and unpretentious (like coffee and a riverside walk); careless means showing zero thought or planning, leaving the other person feeling like an afterthought.',
        },
        {
          pair: 'fancy vs. thoughtful',
          difference: 'Fancy emphasizes luxury, formal dress, and high cost; thoughtful emphasizes picking an experience that genuinely fits the person you are with, whether a taco truck or a quiet bistro.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your genuine preference',
          prompt: 'If someone asked you to design a genuinely great date for this weekend, would you pick casual, dressed-up fancy, or an offbeat activity?',
        },
        {
          id: 'w2',
          label: 'Picture the exact itinerary',
          prompt: 'Skip vague words like "fun": name the exact setting, time of day, food, or activity that makes your ideal date come alive.',
        },
        {
          id: 'w3',
          label: 'What the other styles get right',
          prompt: 'If you prefer casual dates, when does a fancy night actually shine? If you love fancy evenings, what advantage do low-pressure walks or coffee dates hold early on?',
        },
        {
          id: 'w4',
          label: 'What actually makes a date memorable',
          prompt: 'Looking past the venue itself, what quality in the planning or the atmosphere turns an ordinary outing into a great date?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Good Coffee and Nowhere to Rush',
        text: "My ideal date is definitely casual, with just enough thoughtful planning to show real care. Early in dating, an expensive candlelit restaurant can feel a little stiff, especially when you are still learning how to talk comfortably with each other. Sitting across a huge table worrying about which fork to pick makes me far more nervous than romantic.\n\nInstead, give me a relaxed afternoon that starts at a sunny neighborhood cafe and turns into a long walk through a park or a farmers market. Walking side by side takes away the pressure of constant eye contact, and the scenery gives you a natural icebreaker whenever conversation pauses. If we are having a great time, we can always make a spur of the moment stop for tacos or ice cream.\n\nFancy dinners can be lovely for an anniversary once you already know someone well. For really getting to know a person, though, a low-pressure afternoon lets both people let their guard down and laugh naturally.",
        craftNote: 'Explains the practical psychology behind casual dates ("Walking side by side takes away the pressure") in warm, accessible prose.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Rescuing Romance From the Job Interview',
        text: "Between casual and fancy, I choose option three: mildly original with a built-in distraction. Traditional sit-down dinners with someone new often drift dangerously close to a polite job interview. Before the appetizers arrive, you are already reciting your sibling count, hometown weather, and five-year career summary while praying nothing green gets stuck between your teeth.\n\nAn activity date rescues both people from that trap immediately. My personal gold standard is a neighborhood thrift-store challenge: each person gets ten dollars and fifteen minutes to find the strangest ceramic mug or vintage paperback on the shelves, followed by cheap dumplings down the street to defend your choices. Within half an hour, you learn someone\'s sense of humor, taste, curiosity, and whether they can laugh at themselves without getting stiff.\n\nFancy restaurants have their place, of course, especially once you already share inside jokes. Yet if I want to discover who someone really is beneath their polite restaurant voice, a playful little quest beats lobster bisque every time.",
        craftNote: 'Invents a wonderfully vivid, concrete original date ("ten-dollar thrift-store challenge") and contrasts it wittily against sit-down dinner nerves.',
      },
      {
        depth: 'Advanced',
        angle: 'Sensory & Descriptive',
        title: 'In Defense of Dressing Up the Evening',
        text: "Casual dates have become the safe default of modern romance, and I understand why: nobody wants to invest three hours and a week\'s grocery budget in polite small talk with a stranger. Yet once I actually like someone, I will happily defend the quiet magic of a genuinely fancy evening - not the loud, showy kind built for social-media photos, but a small, candlelit room where both people decide to dress up the ordinary.\n\nMost of adult life happens in sneakers, rush-hour lighting, and hurried errands. Choosing a tailored coat, reserving a corner booth at a quiet neighborhood bistro, and lingering over warm bread and good wine creates a clean border between regular Tuesday fatigue and deliberate attention. You sit a little straighter, listen a little slower, and taste what is in front of you. When both people arrive with that quiet sense of occasion, even simple stories about childhood or books seem to catch a warmer light.\n\nThe secret, whether a date costs twelve dollars at a street cart or two hundred at an old dining room, is intention rather than price. Casual turns dull when it slides into carelessness; fancy turns cold when it aims to boast. My ideal evening simply feels unmistakably chosen - a tiny island carved out of the week just for two.",
        craftNote: 'Offers a refreshing, sensory defense of formal ritual ("creates a clean border between regular Tuesday fatigue and deliberate attention") while distinguishing elegance from showing off.',
      },
    ],
  },

  'c11-005': {
    id: 'c11-005',
    intro: 'Dating folklore often splits people into the chaser and the chased, as if one person must do all the risking while the other waits to be won over. Think honestly about whether initiating or receiving feels more natural to you, and where healthy effort turns into one-sided exhaustion.',
    jaIntro: '恋愛では「追う側」と「追われる側」という図式がよく語られますが、実際にはどちらか一方だけが頑張り続ける関係は長続きしにくいものです。自分から動く心地よさと、求められる安心感のどちらに惹かれるか、その背景もあわせて考えてみましょう。',
    styles: ['Conversational', 'Personal', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Taking Initiative & Clarity',
          jaTheme: '自分から動く主体性と明快さ',
          items: [
            {
              term: 'make the first move',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Take the initial step to show romantic interest or ask someone out.',
              example: 'I would rather make the first move and get an honest no than spend two months guessing.',
            },
            {
              term: 'put yourself out there',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Risk awkwardness or rejection in order to pursue a genuine connection.',
              example: 'Putting yourself out there stings briefly when interest is not mutual, yet it builds real confidence.',
            },
            {
              term: 'proactive',
              pos: 'adj',
              depth: 'core',
              meaning: 'Willing to act and express clarity rather than passively waiting for hints.',
              example: 'Being lightly proactive saves both people from endless overthinking.',
            },
            {
              term: 'shoot your shot',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Take a clear, lighthearted chance with someone you admire.',
              example: 'She decided to shoot her shot before the conference ended and asked if he wanted coffee.',
            },
            {
              term: 'direct',
              pos: 'adj',
              depth: 'core',
              meaning: 'Clear and straightforward about your feelings without confusing games.',
              example: 'Most adults find a warm, direct invitation far more refreshing than cryptic hints.',
            },
          ],
        },
        {
          theme: 'Being Sought After & Feeling Wanted',
          jaTheme: '求められる安心感と戸惑い',
          items: [
            {
              term: 'flattering',
              pos: 'adj',
              depth: 'core',
              meaning: 'Pleasing to your confidence because someone clearly admires you.',
              example: 'Being pursued thoughtfully is undeniably flattering, especially if you tend to second-guess yourself.',
            },
            {
              term: 'win someone over',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually earn someone\'s romantic interest through charm or persistence.',
              example: 'Real relationships work better through mutual curiosity than through trying to win someone over like a prize.',
            },
            {
              term: 'mixed signals',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Conflicting warm and distant behavior that leaves another person unsure where they stand.',
              example: 'Waiting around to be pursued sometimes accidentally sends mixed signals to someone shy.',
            },
            {
              term: 'unrequited effort',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Repeated planning and affection offered by one side without matching energy back.',
              example: 'Nothing drains early excitement faster than weeks of unrequited effort.',
            },
          ],
        },
        {
          theme: 'Mutual Momentum & Reciprocity',
          jaTheme: '双方向のリズムと対等な歩み寄り',
          items: [
            {
              term: 'reciprocate',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Match another person\'s warmth, planning, and initiative in kind.',
              example: 'I do not mind initiating date one, as long as the other person starts to reciprocate by date two or three.',
            },
            {
              term: 'meet in the middle',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Share initiative equally so neither partner feels like the sole pursuer.',
              example: 'The best connections stop feeling like a chase quickly because both people meet in the middle.',
            },
            {
              term: 'one-sided',
              pos: 'adj',
              depth: 'core',
              meaning: 'Uneven, with almost all planning, texting, and emotional risk carried by one person.',
              example: 'Whether you are chasing or being chased, a one-sided dynamic eventually grows uncomfortable.',
            },
            {
              term: 'mutual pull',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Balanced attraction where both people naturally lean in at roughly the same pace.',
              example: 'Once you experience a genuine mutual pull, the old idea of chasing starts to feel oddly outdated.',
            },
            {
              term: 'equally',
              pos: 'adv',
              depth: 'core',
              meaning: 'With shared effort and openness from both sides.',
              example: 'Trust settles in quickly when both people show up equally.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Honestly, I prefer to [pursue / be pursued] at first because [personal emotional reason], yet only up to a point.',
          note: 'States a candid preference while introducing realistic limits.',
        },
        {
          frame: 'The problem with treating dating as a chase is that [psychological downside].',
          note: 'Critiques the traditional script clearly and constructively.',
        },
        {
          frame: 'One person can gladly take the first step, as long as the second and third steps feel [mutual quality].',
          note: 'Offers a graceful, balanced conclusion.',
        },
      ],
      distinctions: [
        {
          pair: 'pursuing vs. pressuring',
          difference: 'Pursuing shows clear, warm interest while respecting the other person\'s pace and freedom to say no; pressuring ignores hesitation and treats refusal as a hurdle to wear down.',
        },
        {
          pair: 'thrill of the chase vs. genuine compatibility',
          difference: 'The thrill of the chase comes from uncertainty and ego validation; genuine compatibility feels steadier, warmer, and less anxious once interest is mutual.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your honest comfort zone',
          prompt: 'If you have to pick, does making the first move feel empowering to you, or does being sought after make you feel safer and more wanted?',
        },
        {
          id: 'w2',
          label: 'What drives that preference',
          prompt: 'Think beneath habit: is your preference shaped by personality (shyness vs. impatience), cultural expectations, or a past experience where effort felt one-sided?',
        },
        {
          id: 'w3',
          label: 'The hidden trap of your preference',
          prompt: 'If you prefer pursuing, when does persistence cross into tiring one-sided effort? If you prefer being pursued, what great matches might you miss by waiting passively?',
        },
        {
          id: 'w4',
          label: 'When the chase should end',
          prompt: 'How quickly should early initiative turn into shared, back-and-forth momentum?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Candid & Grounded',
        title: 'I Would Rather Ask Than Guess',
        text: "Between the two, I slightly prefer to pursue someone rather than wait to be pursued. I am not especially fearless, and my heart still races before I ask someone out, yet sitting around trying to read tiny hints drives me crazy. Making the first move gives me clear agency: I get to choose the people I genuinely admire instead of simply picking from whoever happens to approach me.\n\nAt the same time, pursuing only feels good when the other person responds with real warmth. I am happy to send the first message or suggest a coffee shop, yet if I am still doing all the planning by the third week, I step back gracefully. Nobody enjoys unrequited effort, and chasing someone who looks half-interested stops feeling romantic very quickly.\n\nIn the end, someone has to open the door, and I do not mind being that person. Once we step inside, though, I want both of us walking at the same speed.",
        craftNote: 'Explains the practical upside of taking initiative (choosing whom you admire rather than waiting passively) while setting a healthy limit against one-sided chasing.',
      },
      {
        depth: 'Developing',
        angle: 'Personal & Warm',
        title: 'Why Feeling Sought Out Matters to Me',
        text: "If I am completely honest, I enjoy being pursued at the beginning. Because I tend to be slightly cautious around new people, knowing clearly that someone is enthusiastic about seeing me helps me relax and open up. When a person remembers a book I mentioned, suggests a thoughtful Saturday plan, and follows through without mixed signals, it feels wonderfully reassuring.\n\nThat said, I learned in my mid-twenties that being pursued should never mean acting cold or making someone jump through hoops just to prove their interest. Expecting one person to carry every single risk while you sit back and grade their performance is exhausting and unfair. Once I know the feeling is mutual, I want to reciprocate just as warmly - planning the next outing, sending the first text on a busy Tuesday, and showing clearly that I appreciate them too.\n\nBeing pursued is a lovely way to begin, as long as it turns quickly into meeting in the middle.",
        craftNote: 'Honors the vulnerability behind wanting to be pursued while cleanly rejecting passive game-playing, balancing warmth with reciprocity.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Why the Chase Metaphor Misleads Us',
        text: "The very language of \"pursuing\" and \"being pursued\" borrows from hunting, which is a strange script for two adults hoping to build an equal home. When dating gets framed as a chase, both roles quietly inherit bad habits. The pursuer starts equating difficulty with value, mistaking someone\'s lukewarm distance for a challenge to conquer. Meanwhile, the person being pursued learns to guard their enthusiasm, worrying that matching warmth too quickly will somehow end the game.\n\nIn reality, initiative is simply a turn-taking skill, not a permanent personality role. Someone has to risk the first honest invitation - and frankly, adults who are willing to put themselves out there occasionally end up with far richer romantic lives than those who treat waiting as a badge of dignity. Yet the moment interest is confirmed, the healthiest dynamic stops resembling pursuit altogether. It turns into a mutual pull, where planning, texting, curiosity, and vulnerability travel cleanly in both directions.\n\nIf I had to choose a preference, I prefer clarity over choreography. I am glad to take the first step when I admire someone, and equally glad to receive one with open warmth. Anything that requires a prolonged chase usually tells me the alignment was never really there in the first place.",
        craftNote: 'Critiques the prompt\'s embedded metaphor ("borrows from hunting") to show how both rigid roles harm couples, resolving cleanly into "clarity over choreography."',
      },
    ],
  },

  'c11-009': {
    id: 'c11-009',
    intro: 'Showing romantic interest without putting someone on the spot is a subtle social art. Whether someone is approaching a stranger at a book event or letting an acquaintance know they would like to go on a date, genuine warmth and an easy exit almost always beat rehearsed lines.',
    jaIntro: '相手を困らせずに誠実な好意を伝えることは、繊細で大切なコミュニケーションです。初対面の場であれ顔見知りであれ、計算された口説き文句よりも、相手への関心と断りやすい余白が好印象につながります。自分なりの考えを整理してみましょう。',
    styles: ['Conversational', 'Analytical', 'Persuasive'],
    lexicon: {
      groups: [
        {
          theme: 'Genuine Curiosity & Presence',
          jaTheme: '誠実な関心と自然なふるまい',
          items: [
            {
              term: 'attentive listening',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Focusing closely on what someone says instead of rehearsing your next impressive remark.',
              example: 'Nothing makes a better first impression than attentive listening and a question that shows you actually heard them.',
            },
            {
              term: 'sincere compliment',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Specific praise aimed at someone\'s taste, humor, or choice rather than generic flattery.',
              example: 'A sincere compliment about someone\'s witty comment or great jacket lands far better than a scripted line.',
            },
            {
              term: 'warmth',
              pos: 'noun',
              depth: 'core',
              meaning: 'Friendly, relaxed openness that makes another person feel at ease.',
              example: 'Simple warmth and a steady smile carry much more charm than trying to act mysteriously cool.',
            },
            {
              term: 'self-assured',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Quietly comfortable in your own skin without needing to boast or dominate the room.',
              example: 'A self-assured person can express interest clearly and stay gracious no matter how the other person answers.',
            },
            {
              term: 'read the room',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Notice social context, body language, and timing before stepping into someone\'s space.',
              example: 'Knowing how to read the room means noticing when someone is wearing headphones and clearly does not want a chat.',
            },
          ],
        },
        {
          theme: 'Respectful Boundaries & Graceful Exits',
          jaTheme: '境界線の尊重と心地よい余白',
          items: [
            {
              term: 'give someone an easy out',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Offer your interest in a way that makes saying no completely polite and comfortable.',
              example: 'Handing over your own number instead of pressing for theirs is a thoughtful way to give someone an easy out.',
            },
            {
              term: 'corner someone',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Approach someone in a trapped setting (like a late-night bus stop or workplace) where they cannot easily leave.',
              example: 'Thoughtful timing matters: never corner someone who is busy working or walking home alone in the dark.',
            },
            {
              term: 'take a no gracefully',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Accept polite decline warmly without sulking, arguing, or making the moment tense.',
              example: 'How smoothly someone takes a no gracefully reveals far more character than how smooth their opener was.',
            },
            {
              term: 'unforced',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Natural and unhurried rather than theatrical or overly intense.',
              example: 'An unforced five-minute chat over coffee snacks often builds more trust than an elaborate speech.',
            },
          ],
        },
        {
          theme: 'What Backfires: Scripts & Performance',
          jaTheme: '逆効果になる演出と駆け引き',
          items: [
            {
              term: 'rehearsed line',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A memorized pickup phrase that sounds interchangeable rather than personal.',
              example: 'People spot a rehearsed line in three seconds, and it immediately makes them feel like target number twelve.',
            },
            {
              term: 'come on too strong',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Act overly intense, overly flattering, or too intimate before basic trust exists.',
              example: 'Coming on too strong within five minutes usually triggers caution instead of attraction.',
            },
            {
              term: 'performative',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Focused on showing off status or cleverness rather than genuinely connecting.',
              example: 'Dropping brand names or job titles early feels performative rather than confident.',
            },
            {
              term: 'clear intention',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Kind, honest phrasing that leaves no doubt you are asking for a date, not a vague favor.',
              example: 'Expressing clear intention - "I would love to take you out for coffee this week" - respects everyone\'s time.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'The most thoughtful way to show romantic interest starts with [small respectful habit] rather than [flashy tactic].',
          note: 'Contrasts authentic warmth against cliché dating advice.',
        },
        {
          frame: 'Offering [low-pressure gesture, e.g., your own number] leaves the other person feeling [respected emotion] instead of [pressured emotion].',
          note: 'Connects concrete behavior directly to how it lands emotionally.',
        },
        {
          frame: 'Quiet confidence shows up less in how cleverly you start a conversation and more in how [gracious behavior].',
          note: 'Reframes attractiveness around maturity and empathy.',
        },
      ],
      distinctions: [
        {
          pair: 'confident vs. pushy',
          difference: 'Confident means expressing clear interest calmly while staying completely fine with any answer; pushy treats hesitation as resistance to overcome.',
        },
        {
          pair: 'flattery vs. genuine appreciation',
          difference: 'Flattery uses exaggerated, generic praise to get a quick reaction; genuine appreciation notices something real and specific about the person in front of you.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your core principle',
          prompt: 'What single quality makes an approach feel warm and memorable rather than awkward or intrusive?',
        },
        {
          id: 'w2',
          label: 'One concrete good move',
          prompt: 'Describe an exact, realistic scenario (at a friend\'s gathering, community class, or bookstore) and what a thoughtful approach would actually sound like.',
        },
        {
          id: 'w3',
          label: 'What well-meaning people get wrong',
          prompt: 'Why do rehearsed compliments, excessive modesty, or overly vague hints often backfire even when the person is genuinely kind?',
        },
        {
          id: 'w4',
          label: 'The exit test',
          prompt: 'Why does giving the other person an effortless, polite way to decline actually make someone MORE attractive rather than less?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Practical & Direct',
        title: 'Warmth, Clarity, and an Easy Exit',
        text: "In my view, the most thoughtful way to show romantic interest is simple: be genuine, read the room, and give the other person an easy out. You do not need a clever opening line or an expensive gesture to make a memorable first impression. Most people appreciate a relaxed conversation far more than a big performance.\n\nA good approach starts with noticing something real about the moment, like a book someone is holding or a funny remark they made at a friend\'s dinner. Attentive listening shows far more interest than talking endlessly about your own achievements. When it feels natural to ask them out, clear intention helps: something simple like \"I really enjoyed talking with you - would you like to grab coffee sometime this week?\"\n\nJust as important is how you leave space for their comfort. Offering your own phone number instead of pressuring them for theirs, and taking a polite no gracefully, leaves a kind impression whether or not a date happens.",
        craftNote: 'Distills respectful romantic initiative into three concrete, actionable habits (real observation, clear ask, easy exit) with warm, direct phrasing.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Skip the Magic Tricks, Try Actual Listening',
        text: "The internet is overflowing with elaborate advice on how to impress someone you admire: stand at a forty-five-degree angle, tease them just enough, drop subtle clues about your fascinating hobbies. Watching anyone actually attempt these choreographed tactics in real life feels a bit like watching a nervous magician check his sleeves mid-trick.\n\nWhat genuinely stands out in a crowded room is almost embarrassingly ordinary: relaxed warmth and specific curiosity. A sincere compliment about someone\'s laugh or their sharp comment during a book discussion lands ten times warmer than generic flattery about their eyes, because it proves you are actually paying attention to the individual in front of you rather than recycling a rehearsed line.\n\nContext matters hugely too. Approaching someone at a neighborhood cooking class or a friend\'s birthday party feels natural; cornering someone who is rushing for a train with headphones on rarely ends well. Speak plainly, smile like a human being, and if they seem busy or uninterested, wish them a good evening and walk away cheerfully. Oddly enough, the willingness to accept a polite no without awkwardness is one of the most self-assured qualities anyone can show.",
        craftNote: 'Uses affectionate humor ("a nervous magician check his sleeves mid-trick") to dismantle artificial pickup advice in favor of grounded human warmth.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Attention Without Possession',
        text: "Most awkward romantic approaches stumble over the same quiet mistake: treating the other person as an audience to win over rather than an equal to meet. When you focus anxiously on appearing impressive, witty, or unforgettable, your attention turns inward. The person across from you can feel that immediately; they sense a rehearsed performance looking for applause rather than genuine curiosity looking for connection.\n\nThoughtful interest shifts the spotlight cleanly outward. It starts with reading the room so your timing respects the other person\'s comfort and autonomy. It shows up in unforced conversation, listening closely enough to remember a small detail ten minutes later, and offering a clear, warm invitation without hiding behind vague hints. There is real kindness in clarity: saying plainly that you would enjoy taking someone out removes guesswork and shows respect for both of your schedules.\n\nYet the deepest measure of grace arrives in how lightly you hold the outcome. Giving someone your number so they can decide at home, or smiling warmly if they decline, sends a rare message: my admiration for you does not come with hidden pressure. That blend of clear courage and quiet respect is far rarer - and far more compelling - than any dazzling first-minute charm.",
        craftNote: 'Identifies the subtle psychological shift from inward performance to outward attention, elevating everyday dating etiquette into thoughtful human reflection.',
      },
    ],
  },

  'c11-011': {
    id: 'c11-011',
    intro: 'Few small moments carry as much unspoken tension as the restaurant check arriving at the end of a first date. Behind a twenty-dollar lunch or a nice dinner sit real questions about courtesy, equality, pride, and changing cultural expectations.',
    jaIntro: '初デートの最後に伝票が届く瞬間ほど、言葉にしない気遣いや価値観が交差する場面はありません。伝統的な礼儀、対等さ、収入差、そして「誘った側が払う」という考え方まで、自分のスタンスを丁寧に整理してみましょう。',
    styles: ['Analytical', 'Persuasive', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Handling the Check & Etiquette',
          jaTheme: '会計のスマートなふるまい',
          items: [
            {
              term: 'pick up the tab',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Pay the full restaurant or bar bill for both people.',
              example: 'Since I invited him to my favorite ramen spot, I was happy to pick up the tab.',
            },
            {
              term: 'split the bill',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Divide the cost of a meal evenly or pay for what each person ordered.',
              example: 'Splitting the bill on a first date keeps the evening relaxed and removes awkward pressure.',
            },
            {
              term: 'go Dutch',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Have each person pay their own share on an outing or date.',
              example: 'Among college students and young professionals, going Dutch on coffee or lunch has become completely normal.',
            },
            {
              term: 'reach for the check',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Make a visible, sincere offer to contribute when the bill arrives.',
              example: 'Even when someone plans to treat, seeing the other person reach for the check signals real courtesy.',
            },
            {
              term: 'take turns',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Alternate who pays across dates (for example, dinner and then dessert or the next outing).',
              example: 'We rarely bother with exact math; we simply take turns grabbing dinner and movie tickets.',
            },
          ],
        },
        {
          theme: 'Unspoken Expectations & Power',
          jaTheme: '暗黙の期待と対等な関係性',
          items: [
            {
              term: 'strings attached',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Hidden expectations or feelings of obligation silently tied to a favor or gift.',
              example: 'Many women prefer splitting a first dinner so nobody feels there are unspoken strings attached.',
            },
            {
              term: 'outdated rule',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A social custom formed in an earlier era when financial realities were very different.',
              example: 'Expecting a man to pay automatically every time feels like an outdated rule from when women earned far less.',
            },
            {
              term: 'gracious',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Warm, polite, and relaxed both when offering generosity and when accepting it.',
              example: 'Being gracious about a treat - and offering to cover dessert next - keeps money from feeling awkward.',
            },
            {
              term: 'financial imbalance',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A noticeable gap in income or savings between two people dating.',
              example: 'A rigid fifty-fifty rule can ignore a real financial imbalance if one person picks an expensive venue.',
            },
          ],
        },
        {
          theme: 'Generosity, Pride & Modern Fairness',
          jaTheme: '気前の良さと現代的な公平感',
          items: [
            {
              term: 'whoever invites pays',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A gender-neutral etiquette rule where the person proposing the outing covers the check.',
              example: 'Following "whoever invites pays" keeps generosity alive without tying it strictly to gender.',
            },
            {
              term: 'gestural warmth',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Treating someone out of genuine hospitality rather than obligation or pride.',
              example: 'When someone covers coffee out of gestural warmth, it feels kind rather than controlling.',
            },
            {
              term: 'mutual footing',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Starting a relationship as financial and emotional equals.',
              example: 'Going half on a first meeting puts both adults on mutual footing right from the start.',
            },
            {
              term: 'silently',
              pos: 'adv',
              depth: 'core',
              meaning: 'Without voicing expectations aloud, often turning a simple moment into a hidden test.',
              example: 'Treating the bill as a test while silently judging the other person creates unnecessary resentment.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'No single rule fits every couple, yet requiring one gender to pay automatically ignores [modern reality].',
          note: 'Frames a clear stance respectfully without shaming traditional preferences.',
        },
        {
          frame: 'For me, the cleanest guideline is [personal norm, e.g., splitting first dates / whoever invites pays], because [practical reason].',
          note: 'Offers a concrete, workable social norm.',
        },
        {
          frame: 'What actually matters when the check lands is less who swipes the card and more [attitude shown].',
          note: 'Elevates a debate about dollars into an insight about character and grace.',
        },
      ],
      distinctions: [
        {
          pair: 'generosity vs. obligation',
          difference: 'Generosity is freely choosing to treat someone because you enjoy their company; obligation is paying stiffly because an unspoken rule demands it.',
        },
        {
          pair: 'splitting equally vs. fairness',
          difference: 'Splitting equally divides the check strictly 50/50; fairness also considers who chose a pricey spot, income differences, and taking turns across dates.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your actual rule for the first check',
          prompt: 'Which approach feels most natural to you on a first date: splitting the bill, whoever invited pays, traditional treating, or keeping first dates inexpensive (like coffee)?',
        },
        {
          id: 'w2',
          label: 'Why that works in practice',
          prompt: 'Think of a concrete first-date scenario: how does your preferred norm protect comfort, equality, or warmth for both people?',
        },
        {
          id: 'w3',
          label: 'The strongest counter-perspective',
          prompt: 'Why might a thoughtful person disagree with you (for instance, cultural hospitality norms, feeling valued by a treat, or wanting zero sense of hidden obligation)?',
        },
        {
          id: 'w4',
          label: 'What actually signals good character',
          prompt: 'When the check arrives, what tiny behavior - graciousness, offering genuinely, avoiding silent tests - tells you far more than who pays?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Practical & Direct',
        title: 'Splitting Keeps the First Meeting Relaxed',
        text: "I do not think a man should always have to pay on a first date. That tradition made more sense generations ago when men earned most household incomes, yet today both men and women work, carry student loans, and budget carefully. Expecting one person to cover every first coffee or dinner purely because of gender feels unfair and slightly outdated.\n\nIn my experience, splitting the bill on a first date actually helps both people relax. Nobody worries about ordering something too expensive, and nobody walks away feeling there are unspoken strings attached if they decide not to go on a second date. Keeping first dates simple - like tea, lunch, or a walk - also removes money pressure while you are still strangers.\n\nOf course, if someone genuinely wants to pick up the tab as a warm gesture, that is lovely too, especially if they invited the other person. Later on, taking turns feels far kinder and more equal than rigid rules.",
        craftNote: 'States a clear, grounded case for splitting while staying warm toward voluntary generosity and alternate-date reciprocity.',
      },
      {
        depth: 'Developing',
        angle: 'Personal & Warm',
        title: 'Keep Generosity, Drop the Gender Script',
        text: "I actually love the charm of treating someone on a date, yet I prefer a simpler rule than \"the man always pays\": whoever invites pays. If I ask someone out to a new Vietnamese restaurant I have been dying to try, picking up the tab feels like basic hospitality, regardless of gender. And if they ask me out to their favorite jazz spot the following Friday, I gladly let them treat - or I grab the next round of desserts down the block.\n\nPart of why the traditional rule still appeals to many people is not greed; it is that a generous gesture signals clear enthusiasm and care. When someone refuses to let a five-dollar iced latte turn into a spreadsheet calculation, the night feels warmer. Still, turning hospitality into a strict male duty ignores real life, especially for students, young workers, or same-sex couples who already proved dating works fine without rigid gender scripts.\n\nTo me, the best moment at the end of a first date is simple mutual grace: one person offers warmly, the other genuinely reaches for the check or suggests grabbing ice cream next, and neither turns a twenty-dollar meal into a silent personality test.",
        craftNote: 'Defends the warmth of treating through a modern, gender-neutral guideline ("whoever invites pays") and notes same-sex dating smoothly without preaching.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'What We Are Really Negotiating Over the Check',
        text: "Arguments about who should pay on a first date rarely stay about twenty-five dollars for long. That little leather folder on the table carries quiet weight because it forces two near-strangers to reveal their unspoken assumptions about courtship, pride, and fairness all at once. In one person\'s family, letting a guest split the check is practically rude; in another\'s, letting a stranger pay for your dinner feels like surrendering independence before you even know their last name.\n\nBecause those meanings differ so sharply across cultures, ages, and incomes, insisting that a man must always pay creates needless friction. It asks men on modest budgets to perform effortless wealth on every first meeting, while subtly reviving an old expectation that a woman\'s time is being purchased rather than freely shared. At the same time, militant fifty-fifty scorekeeping can turn a pleasant evening oddly chilly if one partner chose an upscale bistro without checking the other\'s comfort.\n\nThe cleanest answer is flexibility anchored in mutual footing. Keep first meetings modest so nobody feels stretched, default politely to splitting or alternating rounds, and accept a sincere offer to treat without turning it into a power struggle. When the bill lands, what tells you whether someone is worth seeing again is never the rule they grew up with - it is whether they handle money with ease, empathy, and zero hidden strings.",
        craftNote: 'Diagnoses why the restaurant check triggers strong emotions across cultures and incomes, balancing critique of rigid tradition against critique of chilly scorekeeping.',
      },
    ],
  },

  'c11-014': {
    id: 'c11-014',
    intro: 'Over the past fifteen years, meeting a partner online shifted from a secret people fibbed about to one of the most ordinary ways couples begin. Yet rising app fatigue has many people wondering what online dating will look like ten years from now.',
    jaIntro: 'オンラインでの出会いは、かつての少し照れくさい選択肢から、いまやごく一般的な出会い方へと定着しました。一方で「アプリ疲れ」を語る声も増えています。一過性の流行なのか、これからの定番なのか、自分の見解を整理してみましょう。',
    styles: ['Analytical', 'Persuasive', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Why Online Dating Stuck',
          jaTheme: 'オンラインの出会いが定着した背景',
          items: [
            {
              term: 'here to stay',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Permanently woven into everyday culture rather than a passing fad.',
              example: 'Despite endless complaints about swiping, online dating is clearly here to stay.',
            },
            {
              term: 'social circle',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The group of friends, coworkers, and neighbors through whom you normally meet people.',
              example: 'Once you move to a new city for work, your offline social circle shrinks overnight.',
            },
            {
              term: 'stigma',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Social embarrassment or judgment attached to an ordinary choice.',
              example: 'The old stigma around meeting a spouse on an app has practically vanished among adults under forty.',
            },
            {
              term: 'widen the pool',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Introduce you to compatible people you would never have crossed paths with by chance.',
              example: 'Apps widen the pool dramatically for shy people, busy shift workers, or anyone living in a small town.',
            },
            {
              term: 'mainstream',
              pos: 'adj',
              depth: 'core',
              meaning: 'Widely accepted and practiced by ordinary people across society.',
              example: 'What looked quirky in 2005 is completely mainstream today.',
            },
          ],
        },
        {
          theme: 'App Fatigue & Digital Friction',
          jaTheme: 'アプリ疲れとデジタル特有の難しさ',
          items: [
            {
              term: 'swipe fatigue',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Mental exhaustion from scrolling through endless profiles and repeating identical opening chats.',
              example: 'After six months of swipe fatigue, she deleted her account and joined a weekend running club instead.',
            },
            {
              term: 'paradox of choice',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The feeling that having endless apparent options makes it harder to settle happily on one real person.',
              example: 'The paradox of choice encourages people to wonder if someone slightly better is only three swipes away.',
            },
            {
              term: 'treat people like profiles',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Filter complex humans quickly through rigid height, job, or photo criteria as if shopping online.',
              example: 'Apps make it dangerously easy to treat people like profiles rather than curious, surprising adults.',
            },
            {
              term: 'ghosting',
              pos: 'noun',
              depth: 'core',
              meaning: 'Abruptly cutting off all replies without a brief polite explanation.',
              example: 'Low accountability online has made casual ghosting painfully common.',
            },
            {
              term: 'burnout',
              pos: 'noun',
              depth: 'core',
              meaning: 'Emotional weariness from repeating stressful effort with disappointing results.',
              example: 'Dating burnout happens fast when every Saturday feels like another first-round interview.',
            },
          ],
        },
        {
          theme: 'Hybrid Futures & Real-World Balance',
          jaTheme: 'リアルとオンラインの共存',
          items: [
            {
              term: 'introduction tool',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A practical starting bridge rather than the place where real romance happens.',
              example: 'Online dating works far better when you treat an app purely as an introduction tool and meet offline quickly.',
            },
            {
              term: 'organic',
              pos: 'adj',
              depth: 'core',
              meaning: 'Happening naturally through shared spaces, friends, or daily life rather than an algorithm.',
              example: 'Even people who meet partners online often still miss the warmth of an organic real-world introduction.',
            },
            {
              term: 'evolve',
              pos: 'verb',
              depth: 'core',
              meaning: 'Change shape gradually in response to user frustration and shifting habits.',
              example: 'Individual apps rise and fall, yet digital matching itself will simply evolve rather than disappear.',
            },
            {
              term: 'hybrid',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Blending online introductions with real-life community events and shared activities.',
              example: 'I suspect the future of dating is hybrid: meeting online through shared interests, then showing up in real rooms.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'While specific swipe apps may rise and fall, online dating itself is a lasting norm because [structural reason].',
          note: 'Distinguishes the current app format from the lasting cultural shift.',
        },
        {
          frame: 'The real weakness of apps is not that they never work, but that they encourage [behavioral flaw].',
          note: 'Keeps critique sharp and realistic without denying success stories.',
        },
        {
          frame: 'Used calmly as [limited role], online dating can complement [offline life] rather than replace it.',
          note: 'Lands on a balanced, forward-looking conclusion.',
        },
      ],
      distinctions: [
        {
          pair: 'convenience vs. connection',
          difference: 'Convenience means browsing dozens of nearby singles from your sofa in five minutes; connection still requires patience, vulnerability, and real-world presence.',
        },
        {
          pair: 'passing trend vs. evolving format',
          difference: 'A passing trend fades away completely; an evolving format changes design (moving away from endless swiping toward smaller communities or events) while staying part of modern life.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your core verdict',
          prompt: 'Is online dating permanently woven into modern society, merely a temporary phase, or a lasting norm whose current app design is starting to change?',
        },
        {
          id: 'w2',
          label: 'Concrete social evidence',
          prompt: 'Look at how adults actually live today (remote work, moving cities, smaller friend circles, busy schedules): why do people turn to apps even when they complain about them?',
        },
        {
          id: 'w3',
          label: 'The strongest pushback',
          prompt: 'Why are so many people currently burned out on dating apps, and what real-world magic (shared context, organic chemistry, accountability) do algorithms still miss?',
        },
        {
          id: 'w4',
          label: 'What comes next',
          prompt: 'Ten years from now, how do you think people will balance digital tools with real-life ways of meeting partners?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Analytical',
        title: 'Imperfect, Yet Clearly Here to Stay',
        text: "I believe online dating is a lasting way to meet people, not a passing trend. Twenty years ago, people felt shy about admitting they met a partner on a website, yet that stigma has almost disappeared. Today, many adults work remotely, move to new cities for jobs, or keep small weekday schedules where meeting someone new by pure chance is genuinely difficult. Dating apps widen the pool and introduce people who live ten minutes apart yet would never cross paths otherwise.\n\nOf course, online dating has real flaws. Swipe fatigue is common, ghosting hurts, and judging a complex human being from four photos and two short jokes can feel tiring. That is why many people take breaks and look for more organic ways to meet through sports leagues, classes, or friends.\n\nEven with those frustrations, the basic need apps solve is not going away. The specific apps may change over time, yet meeting partners online has become a permanent part of modern life.",
        craftNote: 'Grounds a clear thesis in real demographic shifts (remote work, moving cities) while acknowledging app fatigue fairly.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Why So Many People Are Stepping Back Offline',
        text: "Online dating will probably never vanish completely, yet I think its peak era of endless swiping is already starting to crack. Talking with friends in their twenties and thirties, almost everyone describes the same quiet burnout: hours spent polishing clever captions, chatting enthusiastically for four days, and then watching the conversation evaporate before anyone even orders coffee.\n\nThe deeper problem is not technology itself, but how swipe apps reshape our patience. They hand us the paradox of choice, whispering that someone funnier, taller, or more impressive is always two seconds away. In real life, a coworker or neighbor whose photo you might have skipped in one second can slowly charm you over three weeks of shared humor. Apps compress all that slow human discovery into a harsh three-second audition.\n\nSo yes, digital introductions will remain part of our world, especially for people outside big cities or looking for very specific matches. Still, I suspect the lasting norm will look far more hybrid - using technology to find real rooms, hobby groups, and dinners, rather than letting algorithms turn romance into a second part-time job.",
        craftNote: 'Offers a thoughtful counterpoint focused on swipe burnout and how algorithms flatten slow-burn attraction, predicting a hybrid shift.',
      },
      {
        depth: 'Advanced',
        angle: 'Wry & Observational',
        title: 'Love in the Age of the Filter Menu',
        text: "Complaining about dating apps has practically become a shared civic ritual, right beside complaining about airport security and winter weather - yet notice that people keep flying, keep owning coats, and keep quietly marrying folks they met through a screen. Two of the happiest couples I know met on apps they swore they hated the very afternoon they matched. That contradiction alone tells you online dating is no passing fad.\n\nHistory actually backs this up. For centuries, romance rarely relied on pure cinematic coincidence; villages, extended families, religious halls, and local matchmakers did the heavy filtering behind the scenes. Modern urban life dismantled most of those small networks, leaving mobile, independent adults with an awkward logistical gap. Apps simply stepped into the vacancy left by busy neighborhoods and meddling aunts, albeit with slightly worse manners and far too many photos of people holding fish.\n\nWhat will fade is not online dating itself, but the exhausting catalog design of today\'s platforms. Treating human beings like customizable products produces burnout, ghosting, and cynical banter. Used calmly as an introduction tool - a brief bridge to a real bench, a real walk, and an unfiltered voice - digital meeting is here for good. The trick was never avoiding the screen; it was remembering to step out from behind it quickly.",
        craftNote: 'Reframes online dating historically as a modern successor to village matchmakers, mixing wry humor ("photos of people holding fish") with sharp cultural analysis.',
      },
    ],
  },

  'c11-015': {
    id: 'c11-015',
    intro: 'Casual arrangements like "friends with benefits" sound neat in theory - affection and freedom with none of the heavier promises - yet human emotions rarely follow tidy contracts. Consider when honesty makes such an arrangement workable, and where unspoken expectations usually complicate it.',
    jaIntro: '「恋人未満の親密な関係（フレンド・ウィズ・ベネフィット）」は理屈の上では自由で割り切れた形に見えますが、人の感情は契約書のようにきれいには収まらないものです。誠実な合意があれば成り立つのか、どんな点に難しさがあるのかを多角的に考えてみましょう。',
    styles: ['Analytical', 'Conversational', 'Persuasive'],
    lexicon: {
      groups: [
        {
          theme: 'Terms, Clarity & Consenting Boundaries',
          jaTheme: '合意・明確さ・境界線の共有',
          items: [
            {
              term: 'no strings attached',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Involving physical intimacy without romantic obligation or long-term promises.',
              example: 'A no-strings-attached setup looks effortless on paper, yet few people stay completely detached forever.',
            },
            {
              term: 'ground rules',
              pos: 'noun',
              depth: 'core',
              meaning: 'Clear, agreed-upon expectations about honesty, boundaries, and speaking up if feelings shift.',
              example: 'Without honest ground rules, casual arrangements quickly drift into quiet confusion.',
            },
            {
              term: 'consenting adults',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Mature people freely choosing an arrangement with full knowledge and mutual respect.',
              example: 'As long as both people are consenting adults telling the full truth, I see no reason to judge their choice.',
            },
            {
              term: 'check in honestly',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Pause periodically to confirm both people still want the same arrangement.',
              example: 'The only way a casual setup stays kind is if both friends check in honestly instead of assuming nothing changed.',
            },
            {
              term: 'transitional phase',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A temporary chapter of life (like preparing to relocate or finishing school) when serious dating feels unrealistic.',
              example: 'Casual connections tend to make the most sense during a clear transitional phase when neither person is seeking commitment.',
            },
          ],
        },
        {
          theme: 'Emotional Drift & Asymmetry',
          jaTheme: '感情の揺れと温度差',
          items: [
            {
              term: 'catch feelings',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Gradually develop genuine romantic attachment despite intending to stay casual.',
              example: 'Nine times out of ten, one person quietly catches feelings while the other still treats it as light fun.',
            },
            {
              term: 'asymmetry',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An uneven balance of attachment, hope, or emotional risk between two people.',
              example: 'The hurt rarely comes from casualness itself; it comes from emotional asymmetry hidden behind polite smiles.',
            },
            {
              term: 'compartmentalize',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Keep physical intimacy mentally separated from deeper romantic attachment.',
              example: 'Some adults can compartmentalize warmth and commitment effortlessly, while others feel unsettled trying.',
            },
            {
              term: 'play it chill',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Pretend to want less closeness than you actually do just to avoid losing someone.',
              example: 'Nothing wears down self-respect faster than forcing yourself to play it chill when you secretly want a real partner.',
            },
            {
              term: 'situationship',
              pos: 'noun',
              depth: 'core',
              meaning: 'An undefined romantic gray zone with all the emotional confusion of dating and none of the clarity.',
              example: 'An honest casual arrangement can easily slide into a messy situationship once people stop talking plainly.',
            },
          ],
        },
        {
          theme: 'Impact on Friendship & Self-Knowledge',
          jaTheme: '友情への影響と自己理解',
          items: [
            {
              term: 'blur boundaries',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Make the border between friendly loyalty and romantic expectation hard to read.',
              example: 'Mixing physical closeness with an existing close friendship tends to blur boundaries quickly.',
            },
            {
              term: 'self-honesty',
              pos: 'noun',
              depth: 'core',
              meaning: 'Recognizing your own real emotional temperament before agreeing to something casual.',
              example: 'Casual dating demands unusual self-honesty so you do not talk yourself into an arrangement that quietly hurts you.',
            },
            {
              term: 'end cleanly',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Step back respectfully and immediately once either person\'s needs shift.',
              example: 'If one friend starts hoping for exclusivity, the kindest move is to talk plainly or end cleanly.',
            },
            {
              term: 'rarely',
              pos: 'adv',
              depth: 'core',
              meaning: 'Infrequently, even when both sides start with good intentions.',
              example: 'Two people rarely stay at the exact same emotional temperature for six months straight.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'In principle, I have no moral objection to consenting adults choosing [casual setup], yet in practice [realistic tension].',
          note: 'Separates open-minded tolerance from honest practical insight.',
        },
        {
          frame: 'What usually makes friends with benefits fall apart is not the arrangement itself, but [hidden asymmetry].',
          note: 'Pinpoints the real psychological cause cleanly.',
        },
        {
          frame: 'Knowing my own temperament, I would rather [honest personal choice] than pretend [false detachment].',
          note: 'Grounds a firm personal boundary without lecturing others.',
        },
      ],
      distinctions: [
        {
          pair: 'honest casual arrangement vs. stringing someone along',
          difference: 'An honest casual arrangement names its limits plainly so both people choose freely; stringing someone along stays deliberately vague to keep receiving affection without offering clarity.',
        },
        {
          pair: 'detached vs. respectful',
          difference: 'Detached implies emotional coldness or indifference to the other person\'s feelings; respectful means treating even a temporary, non-exclusive partner with warmth, honesty, and care.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your principle vs. your personal fit',
          prompt: 'Separate two questions: how do you view friends with benefits for adults in general, and would it actually fit your own emotional temperament?',
        },
        {
          id: 'w2',
          label: 'When it actually makes sense',
          prompt: 'Under what realistic conditions (life timing, radical honesty, clear check-ins) could two people enjoy a casual arrangement kindly without hurting each other?',
        },
        {
          id: 'w3',
          label: 'Where it most often breaks down',
          prompt: 'What human pattern (catching feelings unevenly, pretending to be "chill," or damaging an underlying friendship) makes this harder in real life than in theory?',
        },
        {
          id: 'w4',
          label: 'The ethical bottom line',
          prompt: 'What single obligation - candor, kindness, or ending cleanly when feelings shift - do you think matters most if anyone tries it?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Candid & Grounded',
        title: 'Simple on Paper, Tricky for Real Hearts',
        text: "I do not judge consenting adults who choose a friends-with-benefits arrangement, yet I know from watching friends - and knowing my own heart - that it is much harder in real life than it sounds on paper. In theory, two people enjoy closeness, keep their independence, and stay good friends. In practice, human feelings rarely stay neat for very long.\n\nWhat usually happens is that one person quietly catches feelings while trying hard to play it chill so they do not ruin the arrangement. Because both people promised \"no strings attached,\" it feels awkward to speak up about hurt feelings or jealousy. By the time the truth comes out, both the romance and the original friendship can end up bruised.\n\nFor me personally, physical intimacy and emotional care are too closely connected to compartmentalize easily. I would rather wait for a clear relationship where affection does not have to stay hidden behind careful rules.",
        craftNote: 'Models non-judgmental personal honesty, distinguishing tolerance for others from clear self-knowledge about one\'s own emotional wiring.',
      },
      {
        depth: 'Developing',
        angle: 'Practical & Direct',
        title: 'It Works Only When Honesty Runs Ahead of Ego',
        text: "Friends with benefits gets a bad reputation mostly because people enter it sloppily, using the label to avoid difficult conversations rather than having them. Done with unusual candor, however, I think a temporary casual arrangement can be a warm, respectful chapter for two adults in a transitional phase - for example, two friends who genuinely like each other while one is packing up for a two-year fellowship abroad.\n\nThe secret is that casual actually requires more communication than traditional dating, not less. Both people need explicit ground rules from day one: honesty about seeing other people, kindness inside ordinary friendship, and an agreement to check in honestly every few weeks. Just as importantly, both have to promise to end cleanly the instant either side starts hoping for more.\n\nMost arrangements collapse not because casual intimacy is inherently cruel, but because one person uses vague hope to stick around while the other enjoys the comfort of silence. Respectful freedom only works when neither friend is hiding their real feelings.",
        craftNote: 'Offers a clear, mature pro-possibility perspective anchored in specific life context and explicit ethical ground rules ("requires more communication, not less").',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'The Quiet Cost of Pretending Not to Care',
        text: "Debates about friends with benefits often miss the real fault line by arguing over morality when the true issue is emotional asymmetry. Two adults who genuinely want the exact same light, temporary warmth - and who speak plainly when that balance shifts - are doing nothing harmful. The trouble begins when modern dating culture treats emotional detachment as a badge of sophistication, pressuring people who secretly want real partnership to pretend they are effortlessly fine with half a bond.\n\nIntimacy has its own quiet momentum. Sharing late-night conversations, physical closeness, and familiar routines tends to weave attachment whether or not anyone signed up for it. A small minority of people can compartmentalize cleanly and part on warm terms; far more discover that a neat \"no strings\" agreement slowly mutates into a confusing situationship where affection is present, yet accountability is missing. Ironically, the \"friend\" half of the phrase is often the first casualty, because true friendship depends on candor, whereas fragile casual setups tempt both people to edit their feelings to keep the peace.\n\nSo my view is neither moral disapproval nor rosy enthusiasm. If two people possess rare self-honesty and treat each other with real generosity, it can remain a pleasant, brief season. For most of us, though, clarity costs less in the long run than pretending our hearts follow contracts.",
        craftNote: 'Moves past binary moralizing to dissect cultural pressure around "detachment as sophistication" and highlights the subtle irony of how casual secrecy erodes friendship itself.',
      },
    ],
  },

  'c11-016': {
    id: 'c11-016',
    intro: 'Between matching or trading numbers and actually sitting across a table, texting can build warm anticipation or quietly manufacture a stranger who only exists on glass. Look closely at what frequent pre-date messages genuinely tell you - and what they leave completely hidden.',
    jaIntro: '初デートの前に頻繁にメッセージを交わすことは、期待感を高めて緊張を和らげることもあれば、会う前に理想の相手像を作りすぎてしまうこともあります。事前のやり取りの多さはよい兆候なのか、慎重に見るべきなのか、自分の実感を整理してみましょう。',
    styles: ['Conversational', 'Analytical', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'Warm Momentum & Reassurance',
          jaTheme: '心地よい勢いと安心感',
          items: [
            {
              term: 'build rapport',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Develop an easy, friendly back-and-forth rhythm before meeting face to face.',
              example: 'Trading a few playful texts during the week helps build rapport so the first five minutes feel relaxed.',
            },
            {
              term: 'genuine enthusiasm',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Clear, unforced excitement about getting to know someone.',
              example: 'Steady, thoughtful messages usually signal genuine enthusiasm rather than half-hearted politeness.',
            },
            {
              term: 'ease first-date nerves',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Lower awkward tension before meeting by already sharing a couple of easy jokes.',
              example: 'Having two running jokes already in your pocket can really ease first-date nerves.',
            },
            {
              term: 'banter',
              pos: 'noun',
              depth: 'core',
              meaning: 'Light, playful conversational teasing that reveals shared humor.',
              example: 'Good texting banter tells you someone is quick on their feet, though you still need to meet in person.',
            },
            {
              term: 'responsive',
              pos: 'adj',
              depth: 'core',
              meaning: 'Attentive and reasonably prompt in replying without vanishing for days.',
              example: 'I do not need nonstop chatter, just someone warm and responsive enough to confirm Saturday\'s plan.',
            },
          ],
        },
        {
          theme: 'False Intimacy & Pen-Pal Traps',
          jaTheme: '錯覚の親密さと「文通止まり」の罠',
          items: [
            {
              term: 'false intimacy',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Feeling deeply close to someone based on typed confessions before seeing how they behave in real life.',
              example: 'Two weeks of midnight texting can create intense false intimacy with a person you have never even heard laugh.',
            },
            {
              term: 'pen-pal phase',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Endless friendly messaging that delays or replaces an actual real-world meeting.',
              example: 'If texting drags on past ten days with no real plan, you risk getting stuck in the pen-pal phase.',
            },
            {
              term: 'over-invest',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Attach heavy emotional expectations to someone before confirming real-life chemistry.',
              example: 'Frequent texting before date one makes it dangerously easy to over-invest in an imagined version of someone.',
            },
            {
              term: 'flat in person',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Surprisingly awkward or lacking spark face to face despite witty messages online.',
              example: 'Plenty of clever texters turn out strangely flat in person once they cannot spend three minutes editing a joke.',
            },
            {
              term: 'edited persona',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A polished, slightly idealized version of oneself crafted through carefully timed messages.',
              example: 'Texting gives everyone time to polish an edited persona that vanishes across a noisy coffee table.',
            },
          ],
        },
        {
          theme: 'Personal Cadence & Context',
          jaTheme: '人それぞれの連絡ペースと文脈',
          items: [
            {
              term: 'texting style',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An individual\'s natural habit around message length, frequency, and phone use.',
              example: 'A quiet workday might simply reflect someone\'s texting style rather than cooling interest.',
            },
            {
              term: 'save something for the table',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Keep good stories and deeper topics for the actual face-to-face meeting.',
              example: 'I like light check-ins before date one, yet I prefer to save something for the table.',
            },
            {
              term: 'pace yourself',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Keep early enthusiasm steady and proportionate instead of burning bright in forty-eight hours.',
              example: 'Learning to pace yourself before meeting saves you from awkward whiplash if chemistry is missing.',
            },
            {
              term: 'reliably',
              pos: 'adv',
              depth: 'core',
              meaning: 'In a dependable way that predicts real-world behavior accurately.',
              example: 'Message count alone rarely tells you reliably whether two people will click across a dinner table.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On the surface, frequent texting looks like [positive sign], yet if it stretches on too long it can quietly create [downside].',
          note: 'Balances appreciation with realistic caution smoothly.',
        },
        {
          frame: 'To me, texting volume is neither automatically good nor bad; what matters is [content and pacing].',
          note: 'Directly engages the "or neither" option in the prompt.',
        },
        {
          frame: 'Good pre-date messages work best like [vivid analogy, e.g., an appetizer rather than the whole meal].',
          note: 'Leaves the reader with a crisp, memorable takeaway.',
        },
      ],
      distinctions: [
        {
          pair: 'warm anticipation vs. false intimacy',
          difference: 'Warm anticipation shares light humor and confirms genuine excitement for meeting soon; false intimacy trades deep private secrets over text before real trust or chemistry is proven in person.',
        },
        {
          pair: 'quiet texter vs. uninterested match',
          difference: 'A quiet texter may send fewer messages during busy workdays yet still suggests concrete plans and shows up warmly; an uninterested match replies vaguely and stalls on setting an actual date.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your immediate gut take',
          prompt: 'When someone texts you enthusiastically several times a day before a first date, does it feel reassuring, slightly intense, or completely dependent on the vibe?',
        },
        {
          id: 'w2',
          label: 'What texting can and cannot reveal',
          prompt: 'Name one real thing frequent texting shows accurately (humor, effort, curiosity) and one crucial thing it completely hides until you sit in the same room.',
        },
        {
          id: 'w3',
          label: 'The opposite pitfall',
          prompt: 'If you dislike heavy pre-date texting, when can total radio silence feel cold? If you love frequent texting, how can you avoid over-investing in a pen-pal fantasy?',
        },
        {
          id: 'w4',
          label: 'Your sweet spot',
          prompt: 'What exact rhythm of pre-date communication feels healthiest and most enjoyable to you?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'A Warm Sign When Kept Light',
        text: "To me, steady texting before a first date is usually a good sign, as long as it stays light and actually leads to meeting soon. When someone sends a funny photo from their walk or asks a thoughtful question between work breaks, it shows genuine enthusiasm and helps build rapport. Walking into a coffee shop feels much easier when you already have a warm sense of each other\'s humor.\n\nOf course, there is a sensible limit. If two people text nonstop for three weeks without ever picking a day to meet, it can turn into a pen-pal phase and build expectations that real life might not match. I also try to save deeper personal stories for the table, because hearing someone\'s tone of voice and seeing their smile matters so much more than reading paragraphs on a screen.\n\nUsed in moderation, frequent pre-date texting eases first-date nerves and makes Friday evening feel genuinely exciting.",
        craftNote: 'Takes a warmly positive stance while sensibly flagging the "pen-pal phase" limit in clean, natural prose.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Beware Falling for a Brilliant Texting Hologram',
        text: "Honestly, nonstop texting before a first date makes me slightly nervous - not because enthusiasm is bad, but because I have been fooled by my own imagination before. Give me five days of hilarious banter, shared song links, and thoughtful midnight messages, and my brain will happily construct a charming hologram of my future soulmate before I have even heard how they laugh out loud.\n\nThen Saturday arrives, and sometimes the hologram does not show up. Texting lets anyone polish an edited persona: you get three quiet minutes to craft a sharp comeback, delete an awkward joke, and look effortlessly relaxed. In a real bakery line, conversation moves without a backspace key. Twice in my twenties I walked into a first date feeling practically married on text, only to spend ninety painfully polite minutes realizing we had zero rhythm in person.\n\nNow I treat pre-date texting like an appetizer, not the whole meal. A few warm messages to confirm genuine interest and pick a cozy spot? Wonderful. Writing a miniature novel before we shake hands? I would rather pace myself and meet the real human being first.",
        craftNote: 'Builds an immediately recognizable comic concept ("the texting hologram" and "conversation moves without a backspace key") grounded in lived experience.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Volume Tells You Far Less Than Rhythm',
        text: "Judging frequent pre-date texting as purely good or purely bad misses the point, because message frequency alone is a remarkably noisy signal. One person sends twenty breezy texts a day simply because they work at a desk with idle minutes and think out loud through their thumbs; another sends two concise messages between hospital shifts while still feeling genuinely excited to meet you on Thursday. Reading devotion or red flags strictly from reply count mistakes a person\'s texting style for their character.\n\nWhat actually separates healthy pre-date momentum from trouble is the balance between warmth and restraint. Frequent messaging is encouraging when it stays playful, curious, and paired with concrete follow-through on an actual time and place. It turns counterproductive when it drifts into premature false intimacy - trading heavy confessions, pet names, or daily good-morning routines with a stranger you have never sat across from. That kind of intensity invites both people to over-invest in fantasy and turns a normal, exploratory first coffee into a high-stakes audition.\n\nIn the end, frequent texting before a date is neither guarantee nor warning on its own. Look past the number of bubbles on the screen and notice two quieter things: does the conversation feel unforced, and is this person eager to step out of the phone and meet you in the real world?",
        craftNote: 'Answers "neither" with crisp analytical nuance, distinguishing work cadence from emotional investment and closing with two practical diagnostic questions.',
      },
    ],
  },

  'c11-017': {
    id: 'c11-017',
    intro: 'Classic dating advice often tells people to stay slightly out of reach - wait before replying, hide eagerness, keep the other person guessing. Yet there is a real difference between natural mystery and calculated strategy. Explore where playful flirtation ends and tiring mind games begin.',
    jaIntro: '「少し距離を置いたほうが追いかけられる」といった恋愛の駆け引きは昔から語られますが、自然体の余白と計算された焦らしの間には大きな違いがあります。恋の駆け引きは魅力的な色気なのか、それとも心をすり減らすゲームなのかを考えてみましょう。',
    styles: ['Conversational', 'Persuasive', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'Calculated Tactics & Mixed Signals',
          jaTheme: '計算された駆け引きと曖昧なサイン',
          items: [
            {
              term: 'mind games',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Deliberate psychological tactics meant to provoke jealousy, anxiety, or chasing.',
              example: 'Waiting exactly four hours to answer a simple dinner text stops being cute and turns into mind games.',
            },
            {
              term: 'hot and cold',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Alternating unpredictably between warm affection and sudden aloof distance.',
              example: 'Running hot and cold creates nervous adrenaline, yet it rarely builds real trust.',
            },
            {
              term: 'artificial scarcity',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Pretending to be unavailable purely to raise your perceived romantic value.',
              example: 'Playing hard to get treats human affection like a marketing stunt built on artificial scarcity.',
            },
            {
              term: 'backfire',
              pos: 'verb',
              depth: 'core',
              meaning: 'Produce the exact opposite result from what you intended.',
              example: 'Acting overly aloof often backfires because respectful adults simply take the hint and walk away.',
            },
            {
              term: 'keep someone guessing',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Deliberately withhold clarity so another person stays slightly anxious about your interest.',
              example: 'Trying to keep someone guessing usually attracts insecurity rather than steady devotion.',
            },
          ],
        },
        {
          theme: 'Genuine Flirtation & Natural Pacing',
          jaTheme: '自然な色気と自立したペース',
          items: [
            {
              term: 'playful teasing',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Lighthearted, affectionate banter that sparks laughter while keeping warmth clear.',
              example: 'Genuine flirtation feels like playful teasing where both people are smiling and in on the joke.',
            },
            {
              term: 'genuinely busy',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Actually absorbed in real work, friends, and passions rather than staging unavailability.',
              example: 'Having a full life that keeps you genuinely busy is naturally attractive without pretending anything.',
            },
            {
              term: 'self-respect',
              pos: 'noun',
              depth: 'core',
              meaning: 'Quiet confidence in your own worth and standards without arrogance.',
              example: 'Taking time to see whether someone treats you well is healthy self-respect, not playing hard to get.',
            },
            {
              term: 'slow reveal',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Letting someone discover layers of your life gradually rather than spilling everything on day one.',
              example: 'A natural slow reveal keeps early dating intriguing without ever becoming manipulative.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Calm, confident, and comfortable letting attraction unfold at a steady pace.',
              example: 'There is quiet magnetism in someone who stays warm yet unhurried.',
            },
          ],
        },
        {
          theme: 'Fear of Vulnerability & Adult Clarity',
          jaTheme: '傷つくことへの恐れと大人の率直さ',
          items: [
            {
              term: 'fear of looking too eager',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Worry that showing open warmth early will make you seem needy or push someone away.',
              example: 'Behind most "hard to get" advice sits an ordinary fear of looking too eager and getting hurt.',
            },
            {
              term: 'refreshing',
              pos: 'adj',
              depth: 'core',
              meaning: 'Pleasantly direct and honest compared with exhausting modern dating clichés.',
              example: 'After years of cryptic hints, meeting someone who simply says "I had a great time and want to see you again" feels deeply refreshing.',
            },
            {
              term: 'take someone at their word',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Respect someone\'s apparent distance as a real "no" rather than pushing past it.',
              example: 'Emotionally healthy people take someone at their word when they act uninterested, instead of chasing harder.',
            },
            {
              term: 'candidly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Openly and without disguise or staged hesitation.',
              example: 'Showing interest candidly lets you find people who actually match your warmth.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'There is a clear difference between [healthy natural pacing] and [calculated game-playing].',
          note: 'Rescues nuance immediately without excusing manipulation.',
        },
        {
          frame: 'The irony of playing hard to get is that it tends to push away [healthy partner] while attracting [wrong dynamic].',
          note: 'Delivers a sharp, persuasive psychological point.',
        },
        {
          frame: 'What actually creates real intrigue is not pretending to care less, but [authentic quality].',
          note: 'Offers a constructive alternative to stale dating tricks.',
        },
      ],
      distinctions: [
        {
          pair: 'directness vs. bluntness',
          difference: 'Directness expresses genuine warmth or limits clearly and kindly ("I would love to see you Friday"); bluntness ignores tact and drops hard feelings abruptly without grace.',
        },
        {
          pair: 'being selective vs. playing hard to get',
          difference: 'Being selective means genuinely taking time to see if someone fits your values and life; playing hard to get means already wanting someone while faking disinterest to gain leverage.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your verdict on the tactic',
          prompt: 'When someone deliberately delays texts or acts cool to spark chasing, does it strike you as harmless flirtation, an exhausting game, or a clumsy defense mechanism?',
        },
        {
          id: 'w2',
          label: 'Separating charm from manipulation',
          prompt: 'What does genuinely fun, lighthearted flirtation look like to you, and what exact behavior crosses the line into stressful mind games?',
        },
        {
          id: 'w3',
          label: 'Why people still try it',
          prompt: 'Even if you dislike the tactic, why do smart, decent people still feel tempted to play it cool early on (past rejection, fear of seeming needy, or confusing anxiety with sparks)?',
        },
        {
          id: 'w4',
          label: 'What actually works better',
          prompt: 'What genuinely attractive alternative (having a rich life, clear standards, unhurried warmth) gives people real confidence without staging fake distance?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Practical & Direct',
        title: 'Honest Warmth Beats Mind Games',
        text: "To me, playing hard to get is almost always just a tiring game, not genuine flirtation. Real flirtation makes both people feel smiled at, curious, and slightly energized. Deliberately ignoring a message for six hours or pretending not to care simply creates stress and confusion.\n\nThe biggest irony is that playing hard to get usually backfires with the exact people you would actually want to date. A respectful, confident adult who gets cold replies will take you at your word, assume you are not interested, and politely move on. The only people who chase harder when someone acts hot and cold are often those who enjoy the thrill of winning more than building a kind partnership.\n\nOf course, you do not have to drop everything on day one or rush into commitment. Having a full life and pacing yourself is healthy self-respect. Still, when you genuinely like someone, answering warmly and clearly is far more refreshing than keeping them guessing.",
        craftNote: 'Delivers a crisp, persuasive central argument (the irony of pushing away respectful adults) in clean, grounded prose.',
      },
      {
        depth: 'Developing',
        angle: 'Wry & Observational',
        title: 'There Is Mystery, and Then There Is Math',
        text: "I will admit a tiny bit of old-fashioned truth before criticizing the tactic: a hint of playful restraint can genuinely be charming. Real flirtation has rhythm to it - a witty tease across a dinner table, a slow reveal of stories over three dates instead of a full autobiography during appetizers, a relaxed confidence that says \"I enjoy you, and my whole weekend does not collapse if Tuesday gets rescheduled.\" That kind of unhurried poise is genuinely magnetic.\n\nWhere \"playing hard to get\" turns silly is when restraint stops being natural and turns into arithmetic. The minute you are setting a kitchen timer for three hours so your reply looks casually delayed, or inventing fake Saturday plans just to project artificial scarcity, romance has quietly left the building and strategy has moved in. Worse, anyone observant can usually smell the calculation from a mile away.\n\nGenuine mystery comes from actually being a rich, curious person with friends, projects, and standards - not from pretending your phone is locked in a safe. Flirt with humor and warmth, stay genuinely busy living your own life, and leave the stopwatch in the kitchen drawer.",
        craftNote: 'Distinguishes charming natural restraint from staged "arithmetic" with dry humor ("setting a kitchen timer for three hours").',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'What Sits Behind the Cool Mask',
        text: "It is easy to dismiss \"playing hard to get\" as shallow manipulation, yet looking closer, most people who use it are not trying to be cruel - they are trying not to get bruised. Almost everyone has experienced the sharp embarrassment of showing early warmth to someone who pulled back the moment interest became obvious. Out of that sting grows a tempting theory: if eagerness makes you vulnerable, maybe careful distance will keep you safe and desirable at the same time.\n\nThe problem is that artificial aloofness solves the wrong fear while sabotaging the real goal. Sure, withholding enthusiasm can trigger a brief spike of anxiety in another person - and our brains notoriously mistake nervous uncertainty for romantic sparks. Yet a bond ignited by keeping someone guessing starts on shaky ground, because neither person knows whether they are admired for who they are or merely for being slightly out of reach. What happens once the mask finally comes off and ordinary affection arrives?\n\nTrue flirtation carries playfulness without concealment; you can tease lightly, take your time getting to know someone, and still let your warmth stay unmistakable. In an era crowded with cautious hedging, showing candid interest while keeping steady self-respect takes far more courage - and creates far deeper attraction - than any rehearsed illusion of indifference.",
        craftNote: 'Shows genuine empathy for the fear behind playing hard to get ("trying not to get bruised") before analyzing why anxiety-driven sparks fail to sustain real love.',
      },
    ],
  },

  'c11-019': {
    id: 'c11-019',
    intro: 'A person\'s social-media profile can feel like an unfair caricature or a remarkably revealing window into their humor, vanity, and kindness. Decide how much weight - if any - you actually give someone\'s online footprint before sitting across from them in real life.',
    jaIntro: 'SNSのアカウントは、その人のほんの一面を切り取った虚像にもなれば、ユーモアや配慮、価値観が思わずにじみ出る窓にもなります。恋愛対象を見るとき、相手のオンラインでの発信をどの程度気にするのか、自分なりの距離感を考えてみましょう。',
    styles: ['Conversational', 'Analytical', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'Digital Footprint & First-Glance Signals',
          jaTheme: 'SNSの痕跡とそこから見えるサイン',
          items: [
            {
              term: 'digital footprint',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The public trail of posts, comments, and photos someone leaves online.',
              example: 'I do not care about follower counts, yet a quick glance at someone\'s digital footprint can still catch major red flags.',
            },
            {
              term: 'highlight reel',
              pos: 'noun',
              depth: 'core',
              meaning: 'A polished selection of someone\'s best moments that hides ordinary daily reality.',
              example: 'Judging a potential partner strictly from their highlight reel sets you up for surprise later.',
            },
            {
              term: 'green flag',
              pos: 'noun',
              depth: 'core',
              meaning: 'A reassuring, positive clue suggesting kindness, humor, or grounded character.',
              example: 'Honestly, having a quiet, low-key profile with a few blurry dog photos feels like a major green flag to me.',
            },
            {
              term: 'curated persona',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A carefully styled online identity designed to win admiration or polish an image.',
              example: 'It gets tiring dating someone who treats every Sunday brunch as raw material for a curated persona.',
            },
            {
              term: 'low-key',
              pos: 'adj',
              depth: 'core',
              meaning: 'Understated, private, and uninterested in constant public display.',
              example: 'I feel most relaxed around people who keep their personal lives fairly low-key online.',
            },
          ],
        },
        {
          theme: 'Red Flags, Oversharing & Character',
          jaTheme: '違和感・過剰な発信・人柄のにじみ',
          items: [
            {
              term: 'overshare',
              pos: 'verb',
              depth: 'core',
              meaning: 'Post overly private grievances, breakups, or intimate moments for a wide audience.',
              example: 'Watching someone overshare bitter arguments online makes me hesitate before inviting them into my private life.',
            },
            {
              term: 'performative',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Done mainly to earn applause, likes, or social approval rather than genuine enjoyment.',
              example: 'When every hike or dinner feels staged and performative, real presence quietly disappears.',
            },
            {
              term: 'constant validation',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Ongoing reassurance sought through likes, comments, and strangers\' attention.',
              example: 'Needing constant validation from an audience can spill awkward tension into a private relationship.',
            },
            {
              term: 'punch down',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Mock or belittle vulnerable people or strangers publicly for cheap laughs.',
              example: 'How someone comments on strangers\' posts matters to me: anyone who likes to punch down online is an instant no.',
            },
          ],
        },
        {
          theme: 'Privacy, Proportion & Offline Reality',
          jaTheme: 'プライバシーとオフラインでの素顔',
          items: [
            {
              term: 'off the grid',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Having little or no active presence on public social-media platforms.',
              example: 'Some friends worry if a date is totally off the grid, though I actually find a quiet online life refreshing.',
            },
            {
              term: 'privacy boundary',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An agreement about what parts of a couple\'s shared life stay private rather than posted.',
              example: 'Compatibility around social media often comes down to sharing a similar privacy boundary.',
            },
            {
              term: 'take with a grain of salt',
              pos: 'idiom',
              depth: 'core',
              meaning: 'View an impression cautiously without treating it as the whole truth.',
              example: 'I take anyone\'s Instagram feed with a grain of salt until I see how they listen across a real table.',
            },
            {
              term: 'in the moment',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Fully present in a shared experience rather than framing it for an online audience.',
              example: 'What matters most to me is whether someone can stay in the moment while our soup is still hot.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Someone\'s follower count or aesthetic means almost nothing to me, yet their online behavior still matters in one specific way: [character clue].',
          note: 'Separates shallow image-judging from fair character discernment.',
        },
        {
          frame: 'I try to take a person\'s social-media feed with a grain of salt because [distortion of online self].',
          note: 'Models calm perspective toward curated profiles.',
        },
        {
          frame: 'In the end, compatibility around social media is less about how often someone posts and more about [shared privacy or presence].',
          note: 'Reframes the debate around daily lived habits as a couple.',
        },
      ],
      distinctions: [
        {
          pair: 'private vs. secretive',
          difference: 'Private means simply preferring not to share your personal life with the internet; secretive means hiding a partner deliberately online while actively flirting or presenting yourself as single.',
        },
        {
          pair: 'sharing joy vs. performing a lifestyle',
          difference: 'Sharing joy posts a genuine photo of a proud recipe or friend\'s concert naturally; performing a lifestyle turns ordinary moments into staged productions aimed at envy or applause.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'How much weight you actually give it',
          prompt: 'Be candid: do you barely check a date\'s social media, glance once for basic peace of mind, or study their feed closely before deciding?',
        },
        {
          id: 'w2',
          label: 'Real signal versus shallow noise',
          prompt: 'What genuinely reveals character online (cruel comments, oversharing personal drama, or kind humor), and what is harmless noise you try to ignore (awkward photos, posting rarely)?',
        },
        {
          id: 'w3',
          label: 'The counter-perspective on privacy',
          prompt: 'If someone has almost zero online presence, does that feel refreshingly private to you or slightly suspicious for basic safety? Why might reasonable people split on this?',
        },
        {
          id: 'w4',
          label: 'Living together with phones',
          prompt: 'Beyond first impressions, what shared habit around posting photos or putting phones away would matter to you once you are actually dating?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Less Posting Usually Means More Presence',
        text: "A person\'s social-media presence is not very important to me at all - in fact, I usually find a quiet, low-key account reassuring. I do not care how many followers someone has, how stylish their vacation photos look, or whether they post every weekend. Some of the warmest, funniest people I know barely touch their accounts once a year.\n\nThe only thing I notice is how someone treats other people and how well they respect privacy. If a profile is full of angry arguments with strangers, or if a date constantly pauses dinner to take ten photos of the pasta while it gets cold, that tells me our daily habits might clash. I value someone who can stay in the moment without treating every outing like content.\n\nAs long as a person is kind, honest, and respectful about privacy boundaries, whether they love sharing travel snapshots or stay mostly off the grid makes very little difference to me.",
        craftNote: 'States a clear, relaxed personal stance anchored in lived everyday priorities (presence at dinner and kindness toward others).',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'A Quick Scroll, Taken With a Grain of Salt',
        text: "Anyone who claims they have never done a quiet two-minute background scroll before a first date is either far holier than me or forgot their password. I will admit I glance - mostly for basic safety and curiosity, the modern equivalent of asking a mutual friend, \"So, is this person normal?\"\n\nStill, I try to take every feed with a big grain of salt, because social media is a terrible narrator. A deeply kind, hilarious person can have an Instagram consisting solely of four blurry sunsets from 2019, while someone exhausting can maintain a dazzling highlight reel of mountain hikes and inspiring quotes. What actually catches my eye is never aesthetic polish; it is tone. Mocking strangers, oversharing bitter ex-partner drama, or begging for constant validation in every caption tells me far more than a haircut or a vacation backdrop ever could.\n\nIf we end up dating, I only ask one practical thing: we agree on our privacy boundary, and nobody has to wait twenty minutes to eat noodles just so the lighting looks dramatic.",
        craftNote: 'Opens with relatable self-deprecation ("either far holier than me or forgot their password") and contrasts aesthetic polish against genuine tone and character.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Separating the Brand From the Human Being',
        text: "Social media plays an odd double role in modern dating: it gives us both too much information and almost none of the right kind. Before two people have shared a single real conversation, a public profile invites us to inspect five years of travel snapshots, political reposts, and friend-group photos, tempting us to assemble a firm verdict before anyone has even ordered coffee. Yet almost every feed is a curated persona, edited for coworkers, relatives, and quiet vanity all at once. Judging someone harshly for an awkward caption - or falling hard for a polished aesthetic - confuses public branding with private character.\n\nWhere social media genuinely matters is not in its surface gloss, but in what it reveals about attention and boundaries. How someone conducts themselves online still belongs to their real life: cruelty in comment sections, punching down for cheap applause, or airing private conflicts for public sympathy rarely stays neatly fenced inside an app. Conversely, compatibility in an actual relationship often hinges on matching instincts about visibility. A deeply private partner and an enthusiastic daily vlogger can certainly adore each other, yet they will need clear privacy boundaries so shared evenings do not turn into an unplanned stage.\n\nSo I give social media modest, skeptical weight: enough to notice obvious character clues and lifestyle alignment, never enough to replace the slower, far more reliable test of sitting across from a person whose phone is tucked quietly out of sight.",
        craftNote: 'Articulates the paradox of online profiles ("too much information and almost none of the right kind") and connects pre-date judgment cleanly to long-term couple privacy.',
      },
    ],
  },
}
