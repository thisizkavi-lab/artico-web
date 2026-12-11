// Writing Lab Prompt Detail Batch 02:
// t02 Everyday Life, Routines & Simple Pleasures (19 prompts)
// t09 Work, Learning, Money & Ambitions (19 prompts)
// Total: 38 individualized prompt study guides (lexicon, worksheet, multi-depth samples).

export const BATCH_02_PROMPTS = {
  'c01-012': {
    id: 'c01-012',
    intro:
      'Every body keeps its own quiet clock, even when office hours or alarms pretend otherwise. Explore when your mind genuinely wakes up, when it fades, and how you negotiate with the schedule around you.',
    jaIntro:
      '社会の時間割とは別に、人の体にはそれぞれの冴える時間帯があります。自分の集中力が高まる瞬間と落ちる瞬間、そして日々の予定との折り合い方を言葉にしてみましょう。',
    styles: ['Personal', 'Conversational', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Energy Peaks & Slumps',
          jaTheme: '集中力の波と眠気',
          items: [
            {
              term: 'hit my stride',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Reach a smooth, confident rhythm where focus comes easily.',
              example: 'I rarely hit my stride before ten in the morning, no matter how early I wake up.',
            },
            {
              term: 'afternoon slump',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A predictable dip in energy and attention after lunch.',
              example: 'Rather than fighting the afternoon slump with a third coffee, I save simple errands for two o\'clock.',
            },
            {
              term: 'second wind',
              pos: 'noun',
              depth: 'core',
              meaning: 'A sudden return of energy after feeling tired earlier.',
              example: 'Around nine at night, I almost always catch a second wind and want to reorganize my desk.',
            },
            {
              term: 'groggy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Heavy-headed and slow to think right after waking.',
              example: 'Early alarms leave me groggy through my entire commute.',
            },
            {
              term: 'lucid',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Unusually clear, calm, and sharp in thought.',
              example: 'My most lucid hours happen just after sunrise, before the street noise builds.',
            },
          ],
        },
        {
          theme: 'Working With Your Internal Clock',
          jaTheme: '体内時計との折り合い',
          items: [
            {
              term: 'early bird',
              pos: 'noun',
              depth: 'core',
              meaning: 'Someone who naturally wakes early and feels sharpest in the morning.',
              example: 'Living with an early bird taught me to appreciate quiet breakfasts on weekends.',
            },
            {
              term: 'night owl',
              pos: 'noun',
              depth: 'core',
              meaning: 'Someone who stays awake comfortably at night and does best work late.',
              example: 'As a lifelong night owl, I had to stop treating my sleep schedule like a moral flaw.',
            },
            {
              term: 'pace myself',
              pos: 'verb',
              depth: 'core',
              meaning: 'Spread energy sensibly so you do not burn out early.',
              example: 'Once I learned to pace myself around my energy highs, my evenings stopped feeling wasted.',
            },
            {
              term: 'work against the grain',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Push against your natural temperament or biological rhythm.',
              example: 'Forcing creative work at seven a.m. always felt like working against the grain.',
            },
            {
              term: 'protect a window',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Guard a specific block of time from meetings or interruptions.',
              example: 'I try to protect a two-hour window each morning for reading and writing.',
            },
          ],
        },
        {
          theme: 'Quiet Hours & Daily Friction',
          jaTheme: '静かな時間帯と予定の摩擦',
          items: [
            {
              term: 'wind down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually slow down mentally and physically before rest.',
              example: 'Dimming the kitchen lights by ten helps my brain wind down naturally.',
            },
            {
              term: 'out of sync',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Misaligned with the schedule or pace of people around you.',
              example: 'Being out of sync with standard nine-to-five culture can make ordinary mornings feel uphill.',
            },
            {
              term: 'uninterrupted',
              pos: 'adj',
              depth: 'core',
              meaning: 'Continuing smoothly without breaks, pings, or demands.',
              example: 'Late evenings offer the only uninterrupted quiet in a busy apartment building.',
            },
            {
              term: 'steadily',
              pos: 'adv',
              depth: 'core',
              meaning: 'At an even, dependable pace without sudden drops.',
              example: 'My focus climbs steadily after breakfast and holds until midday.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'While most people seem ready to ___ by [hour], my brain does not truly wake up until ___',
          note: 'Contrasts social expectations cleanly with your actual internal clock.',
        },
        {
          frame: 'Once I stopped fighting [time of day] and started scheduling ___ instead, my days felt ___',
          note: 'Shows practical self-knowledge rather than just naming a label.',
        },
        {
          frame: 'There is a specific stillness to [early morning / late night] that makes ___ feel possible.',
          note: 'Connects your alert window to the physical atmosphere of that hour.',
        },
      ],
      distinctions: [
        {
          pair: 'alert vs. wired',
          difference:
            'Alert describes calm, steady mental sharpness; wired describes jittery, overstimulated wakefulness (often from caffeine or stress) that makes real rest hard.',
        },
        {
          pair: 'night owl vs. insomniac',
          difference:
            'A night owl sleeps soundly once in bed, just on a later schedule; an insomniac struggles to fall or stay asleep regardless of the hour.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Pinpoint your clearest hour',
          prompt:
            'At what exact hour of the day do sentences, decisions, or tasks flow with the least resistance, and how does your body feel then?',
        },
        {
          id: 'w2',
          label: 'Name your flattest slump',
          prompt:
            'When does your attention reliably fade, and what kind of work becomes needlessly slow or frustrating during that dip?',
        },
        {
          id: 'w3',
          label: 'Spot the schedule friction',
          prompt:
            'Where does your natural clock collide with work hours, family rhythms, or cultural praise for waking early?',
        },
        {
          id: 'w4',
          label: 'Identify one small adjustment',
          prompt:
            'What realistic habit or boundary helps you match harder tasks to your peak hours without turning life upside down?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Making Peace With Slow Mornings',
        text:
          'I am definitely not an early bird, even though I spent years pretending I could become one. When my alarm goes off at seven, I feel groggy and quiet until at least ten o\'clock. In the morning, I handle small tasks that do not need deep thought, like answering short messages, sorting laundry, or watering the plants.\n\nMy real energy arrives in the late afternoon and stays steady until midnight. Around eight p.m., when the neighborhood finally gets quiet, I hit my stride. That is when I like to study, read long articles, or cook a careful meal. I still have to attend morning meetings at work, of course, so I prepare my notes the night before. Working with my own clock instead of scolding myself has made every day much calmer.',
        craftNote:
          'Pairs clear everyday phrasing with concrete examples (laundry, preparing notes the night before) so a simple confession feels mature and lived-in.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'The Quiet Value of 6:00 a.m.',
        text:
          'For most of my twenties, I assumed I was a night owl simply because I stayed up scrolling past midnight. Then a job with a long commute forced me to wake at six, and something unexpected happened. Within two weeks, I discovered a version of my mind I had barely met before.\n\nBetween six and eight in the morning, my thoughts are remarkably lucid. The kitchen floor is cool, the kettle hums softly, and nobody expects a reply to anything yet. I can write a clean page or think through a thorny problem in forty minutes that would take two hours after lunch. By three in the afternoon, my focus drops off sharply, and I have learned not to fight that slump. I save routine emails and errands for late afternoon, go to bed before eleven, and guard those first two quiet hours as the best part of my day.',
        craftNote:
          'Uses a genuine surprise (mistaking late-night scrolling for a night-owl clock) to create momentum before grounding morning clarity in sensory detail.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Living Slightly Out of Sync',
        text:
          'We talk about morning people and night owls as though they were neat personality quizzes, yet our culture quietly assigns virtue to one and suspicion to the other. Waking at dawn sounds disciplined; feeling sharpest at eleven p.m. still carries a faint whiff of poor planning. For years I fought my own biology out of mild guilt, setting cheerful alarms I resented and spending early meetings nodding politely through a fog.\n\nEventually I noticed that my mind does not wake smoothly on command; it warms slowly, peaks in late morning, dips hard after lunch, and then catches a clear, calm second wind after sunset. Those late hours feel different not only because of biology, but because the day\'s social obligations have finally closed their doors. Nobody calls at ten-thirty to ask for a quick favor.\n\nNow I treat my schedule less like a battle of willpower and more like weather. I cannot control when my alertness rises, so I arrange my shelter around it: light chores during the fog, difficult work when the air clears, and far less self-criticism in between.',
        craftNote:
          'Moves beyond self-description into a quiet cultural observation, then lands on an understated weather metaphor that holds the closing sentence together.',
      },
    ],
  },

  'c02-001': {
    id: 'c02-001',
    intro:
      'Ordinary days rarely announce their importance, yet the first ten minutes after waking often set the emotional temperature for everything that follows. Trace the small anchors that give your weekday its shape.',
    jaIntro:
      '何気ない平日の流れ、とくに起きてすぐの十数分は、その一日の気分やペースを大きく左右します。自分の朝と一日の輪郭をつくる小さな習慣をたどってみましょう。',
    styles: ['Personal', 'Conversational', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'First Minutes Awake',
          jaTheme: '目覚めの最初の数分',
          items: [
            {
              term: 'reach for',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Stretch your hand out automatically toward an object nearby.',
              example: 'Before my eyes are fully open, I still catch myself reaching for my phone on the nightstand.',
            },
            {
              term: 'hit snooze',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Silence an alarm temporarily to steal a few more minutes of sleep.',
              example: 'If I hit snooze twice, I spend the rest of the morning feeling rushed.',
            },
            {
              term: 'shake off sleep',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Clear away morning drowsiness and become fully awake.',
              example: 'Opening the balcony door for thirty seconds of cold air helps me shake off sleep.',
            },
            {
              term: 'bleary-eyed',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Having tired, unfocused eyes just after waking.',
              example: 'I stood bleary-eyed beside the stove waiting for the kettle to whistle.',
            },
            {
              term: 'ease into the day',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Start the morning gradually instead of plunging straight into stress.',
              example: 'Giving myself twenty extra minutes lets me ease into the day at a human pace.',
            },
          ],
        },
        {
          theme: 'Anchors That Pace the Day',
          jaTheme: '一日を整える小さな節目',
          items: [
            {
              term: 'anchor',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A reliable small habit that steadies the rhythm of a day.',
              example: 'Making coffee by hand is the first anchor that tells my brain the morning has begun.',
            },
            {
              term: 'commute',
              pos: 'noun',
              depth: 'core',
              meaning: 'The regular daily trip between home and work or school.',
              example: 'My twenty-minute train commute doubles as my only uninterrupted reading time.',
            },
            {
              term: 'midday reset',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A short intentional break around lunch that refreshes focus.',
              example: 'A brisk walk around two city blocks acts as a reliable midday reset.',
            },
            {
              term: 'tackle',
              pos: 'verb',
              depth: 'core',
              meaning: 'Start dealing directly with a demanding task.',
              example: 'I try to tackle my hardest writing before checking any group chat.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Calm and unpressured, without rushing toward the next obligation.',
              example: 'Even ten unhurried minutes over toast can change the mood of a Tuesday.',
            },
          ],
        },
        {
          theme: 'Friction & Evening Closure',
          jaTheme: '慌ただしさと一日の締めくくり',
          items: [
            {
              term: 'on autopilot',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Acting automatically out of habit without conscious attention.',
              example: 'Most mornings I brush my teeth and pack my bag completely on autopilot.',
            },
            {
              term: 'lose track of time',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Fail to notice how many minutes or hours have passed.',
              example: 'When a project goes well, I easily lose track of time until the office lights dim.',
            },
            {
              term: 'clear the decks',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Finish small lingering chores so you can rest with a clean slate.',
              example: 'Washing the dinner pan right away helps me clear the decks before bed.',
            },
            {
              term: 'predictably',
              pos: 'adv',
              depth: 'core',
              meaning: 'In a steady, expected sequence day after day.',
              example: 'My weekdays unfold predictably, which leaves more energy for real decisions.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'The very first thing my hand finds in the morning is ___, which usually sets the tone for ___',
          note: 'Links a concrete physical gesture directly to your daily mood.',
        },
        {
          frame: 'From [hour] to [hour], my day runs mostly on ___, until ___ finally breaks the pace.',
          note: 'Builds an arc across the day instead of listing timestamps mechanically.',
        },
      ],
      distinctions: [
        {
          pair: 'routine vs. rut',
          difference:
            'A routine is a supportive structure that saves energy and steadies your day; a rut is a stale repetition that leaves you feeling numb or stuck.',
        },
        {
          pair: 'habit vs. ritual',
          difference:
            'A habit can run unconsciously on autopilot (locking the door), while a ritual carries quiet attention and meaning (brewing tea while looking out the window).',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Notice the first object you touch',
          prompt:
            'What is the very first thing you reach for when you wake up (phone, glasses, water glass, blanket), and what does that say about your mornings?',
        },
        {
          id: 'w2',
          label: 'Pick three turning points',
          prompt:
            'Instead of listing every hour, choose three moments that define your weekday: morning start, midday shift, and evening close.',
        },
        {
          id: 'w3',
          label: 'Separate support from drag',
          prompt:
            'Which small habit genuinely steadies your day, and which recurring bit of autopilot quietly drains you?',
        },
        {
          id: 'w4',
          label: 'Capture the evening landing',
          prompt:
            'What small signal tells you that the workday is truly finished and your time belongs to yourself again?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'A Steady Weekday',
        text:
          'My typical weekday begins at six-forty, and the first thing I reach for is always my glasses on the bedside table. After I drink a tall glass of cold water, I put on the kettle for drip coffee and open the kitchen blinds. That quiet fifteen minutes before leaving the apartment helps me ease into the day without rushing.\n\nMost of my working hours are spent at a clinic desk, answering questions and organizing schedules. At lunch, I walk ten minutes to a nearby park so my eyes can rest from the monitor. When I get home around six-thirty, I cook a simple dinner, wash the dishes right away, and read for half an hour in bed. My days look ordinary from the outside, yet that steady rhythm keeps me calm.',
        craftNote:
          'Avoids robotic hour-by-hour listing by grouping the day around three humane anchors: waking water and coffee, a park lunch walk, and evening reading.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Breaking Up With My Phone Alarm',
        text:
          'If I am being completely honest, for years the first thing I reached for every morning was my phone. I would turn off the alarm, glance at the weather, and somehow emerge twenty minutes later irritated by strangers arguing online before I had even stood up. Last winter I finally bought a plain plastic alarm clock and started charging my phone in the hallway.\n\nThe rest of my day has not changed dramatically, yet the mood of it has. Now I stumble into the kitchen bleary-eyed, toast a thick slice of bread, and listen to the radio while I pack my lunch. Work fills the middle of the day with predictable meetings and spreadsheet puzzles, and by five-thirty my brain is ready to shut down. After dinner I walk around the neighborhood once to clear the decks mentally. Same job, same commute, completely different starting line.',
        craftNote:
          'Uses candid self-observation and a crisp final sentence to contrast a small morning change against an otherwise ordinary weekday.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'The Architecture of a Tuesday',
        text:
          'Before my alarm can finish its first chime, my fingers find the cool ceramic mug I leave filled with water beside my bed. Drinking in the dim room wakes my throat before my thoughts catch up. Five minutes later, the apartment opens in small sounds: wooden blinds clacking against the sill, coffee beans cracking in the hand grinder, a bus braking softly two streets over.\n\nOnce I step onto the sidewalk at eight, the day shifts from private ritual into shared momentum. The train carries its quiet crowd of folded umbrellas and tired shoulders, and my office hours dissolve into phone calls, drafts, and a brief midday reset by the river benches where wind ruffles paper sandwich bags. On good Tuesdays, I finish one stubborn task cleanly and leave my desk before the building grows hollow.\n\nEvening arrives in yellow kitchen light and the hiss of garlic hitting olive oil. By ten, when the sink is empty and the refrigerator hums alone in the dark, the routine feels less like repetition than a well-worn coat that fits without thinking.',
        craftNote:
          'Turns a familiar topic into vivid narrative prose through precise sound and light cues, closing with a fresh tactile comparison rather than a moral.',
      },
    ],
  },

  'c02-002': {
    id: 'c02-002',
    intro:
      'Weekends carry a quiet tension between catching up on errands and actually resting. Notice how your Saturday and Sunday feel different from each other, and what small ritual makes a weekend truly yours.',
    jaIntro:
      '週末には、たまった用事を片づけたい気持ちと、ゆっくり休みたい気持ちの両方があります。土曜と日曜の空気の違いや、これがあると週末らしいと感じるお気に入りの習慣を描いてみましょう。',
    styles: ['Conversational', 'Personal', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Saturday Momentum & Errands',
          jaTheme: '土曜日の用事と解放感',
          items: [
            {
              term: 'sleep in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Stay in bed later than your usual weekday wake-up time.',
              example: 'Even when I promise myself I will sleep in on Saturday, I usually wake up around eight.',
            },
            {
              term: 'run errands',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Make short trips to handle routine chores like groceries or mail.',
              example: 'I prefer to run errands early Saturday morning before the grocery aisles get crowded.',
            },
            {
              term: 'catch up on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Spend time finishing tasks, sleep, or reading that fell behind.',
              example: 'Saturday morning is when I catch up on laundry and call my sister back.',
            },
            {
              term: 'open-ended',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Free of strict start or end times so plans can unfold naturally.',
              example: 'The best part of Saturday afternoon is having four open-ended hours with no clock watching.',
            },
            {
              term: 'linger over',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Stay comfortably longer with a meal, drink, or conversation.',
              example: 'My partner and I love to linger over pancakes and a crossword puzzle until eleven.',
            },
          ],
        },
        {
          theme: 'Favorite Weekend Rituals',
          jaTheme: '週末ならではの習慣',
          items: [
            {
              term: 'unscheduled',
              pos: 'adj',
              depth: 'core',
              meaning: 'Not booked with appointments, chores, or fixed plans.',
              example: 'I try to leave at least half of Sunday completely unscheduled.',
            },
            {
              term: 'farmers market',
              pos: 'noun',
              depth: 'core',
              meaning: 'A weekly outdoor market where local growers sell fresh produce and baked goods.',
              example: 'Walking to the farmers market with a canvas tote is my favorite Saturday ritual.',
            },
            {
              term: 'recharge my batteries',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Restore energy and mental patience after a tiring stretch.',
              example: 'One quiet afternoon on the couch with a book does more to recharge my batteries than a busy outing.',
            },
            {
              term: 'low-key',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Relaxed, modest, and free of social pressure or spectacle.',
              example: 'This weekend I am keeping things low-key: a long walk and soup with a neighbor.',
            },
            {
              term: 'unhurriedly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'At a gentle, deliberate pace with plenty of room to pause.',
              example: 'We wandered unhurriedly through the secondhand bookshop for over an hour.',
            },
          ],
        },
        {
          theme: 'Sunday Evening Shift',
          jaTheme: '日曜の夕方の気配',
          items: [
            {
              term: 'Sunday scaries',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The mild wave of anxiety that creeps in late Sunday before Monday work.',
              example: 'Cooking a warm stew on Sunday afternoon usually keeps the Sunday scaries away.',
            },
            {
              term: 'reset the apartment',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Tidy surfaces, change sheets, and prepare home spaces for the week ahead.',
              example: 'Spending thirty minutes to reset the apartment makes Monday morning far gentler.',
            },
            {
              term: 'gentle landing',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A calm, unhurried ending to the weekend rather than a frantic rush.',
              example: 'Reading by lamplight after dinner gives Sunday night a gentle landing.',
            },
            {
              term: 'looming',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Approaching closely in a way that starts to feel heavy or unavoidable.',
              example: 'By six p.m., the looming weekday inbox starts nudging at the edge of my thoughts.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'My weekends almost always split into two halves: Saturday is for ___, while Sunday belongs to ___',
          note: 'Gives natural two-part architecture without feeling stiff.',
        },
        {
          frame: 'If I miss [favorite ritual], Monday arrives feeling like ___',
          note: 'Explains why one small activity matters emotionally, not just practically.',
        },
      ],
      distinctions: [
        {
          pair: 'relaxing vs. restorative',
          difference:
            'Relaxing feels pleasant in the moment (watching four episodes in a row); restorative actively rebuilds your energy and clarity for the week ahead.',
        },
        {
          pair: 'idle vs. unhurried',
          difference:
            'Idle can suggest bored drift or wasted time; unhurried suggests calm, deliberate presence without rushing.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Compare Saturday and Sunday',
          prompt:
            'How do your Saturday energy and your Sunday energy differ in pace, errands, or mood?',
        },
        {
          id: 'w2',
          label: 'Name one anchor ritual',
          prompt:
            'What single weekend habit (market walk, slow breakfast, cafe corner, afternoon nap) makes the week feel genuinely worthwhile?',
        },
        {
          id: 'w3',
          label: 'Spot the weekend trap',
          prompt:
            'What common habit accidentally steals your weekend rest (overbooking friends, endless chores, late-night scrolling)?',
        },
        {
          id: 'w4',
          label: 'Sketch this coming weekend',
          prompt:
            'What one concrete thing are you looking forward to doing, or deliberately skipping, over the next two days?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Two Different Days',
        text:
          'My weekends almost always split into two different moods. Saturday is my practical day. After I sleep in until eight-thirty, I run errands early: laundry, groceries, and returning library books. Getting those chores finished before noon makes the rest of the weekend feel open and light.\n\nSunday belongs to slower habits. My favorite weekend activity is walking to a small neighborhood bakery for warm sourdough bread, then lingering over coffee and a book at home. If the weather is clear, I meet a friend for a long walk in the afternoon. This weekend, I plan to keep things very low-key. I want to finish a novel I started last month, cook a big pot of curry for weekday lunches, and go to bed early on Sunday night.',
        craftNote:
          'Organizes cleanly around Saturday vs. Sunday and closes with concrete, grounded plans for the coming weekend.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Friday Ambition vs. Saturday Reality',
        text:
          'Every Friday afternoon, I invent a wildly optimistic version of myself for the weekend. On paper, I am going to visit a museum, reorganize the hallway closet, try a complicated pastry recipe, and hike ten miles before lunch. Then Saturday morning arrives, the apartment is wonderfully quiet, and reality politely takes over.\n\nIn real life, my favorite weekend ritual is far smaller: carrying a canvas tote to the farmers market at nine, buying whatever fruit smells sharpest, and making a slow skillet breakfast while music plays from the corner speaker. I still catch up on laundry and pay a few bills, yet I have stopped cramming every hour with plans. This weekend, I am going to mend a loose coat button, meet my cousin for ramen on Saturday evening, and leave all of Sunday afternoon completely unscheduled so the week has room to breathe.',
        craftNote:
          'Uses gentle self-irony in the opening paragraph to make the modest, authentic weekend ritual feel earned and charming.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'The Light on Sunday Afternoon',
        text:
          'Saturday enters with a crisp click of momentum: sheets stripped from the mattress, grocery lists folded into coat pockets, sidewalks busy with strollers and espresso cups. I enjoy that morning briskness, the feeling of clearing small obligations before midday so the afternoon can stretch out open-ended. By two o\'clock, when the laundry hangs damp by the window and the floor smells faintly of lemon soap, the apartment finally exhales.\n\nMy true favorite hour, though, arrives on Sunday around four. Sunlight leans low and amber across the kitchen table, dust turns visible in the air, and a pot of lentil soup simmers slowly enough to fog the glass lid. That is when I sit with a mug of tea and let the coming week stay politely on the other side of the door. Without that slow border, Monday feels abrupt.\n\nThis weekend holds nothing dramatic: an early bike ride along the canal, a long overdue phone call with my uncle, and enough quiet on Sunday evening to reset the apartment before dark.',
        craftNote:
          'Distinguishes Saturday\'s brisk momentum from Sunday\'s golden quiet through concrete domestic details (damp laundry, fogged glass lid, low amber sunlight).',
      },
    ],
  },

  'c02-006': {
    id: 'c02-006',
    intro:
      'Closing a busy day takes more than collapsing on the sofa. Think closely about what truly loosens tension in your body and mind, as opposed to habits that only distract you for an hour.',
    jaIntro:
      '忙しい一日の終わりに本当に緊張がほどける瞬間は、単なる気晴らしとは少し違うものです。自分の体と頭を静かに落ち着かせてくれる習慣や感覚を見つめてみましょう。',
    styles: ['Personal', 'Descriptive', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Shedding the Workday',
          jaTheme: '仕事の緊張をほどく',
          items: [
            {
              term: 'decompress',
              pos: 'verb',
              depth: 'core',
              meaning: 'Gradually release mental pressure after a demanding stretch.',
              example: 'I need twenty quiet minutes alone to decompress before I am good company at dinner.',
            },
            {
              term: 'shake off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Let go of lingering stress, frustration, or heaviness.',
              example: 'A brisk walk after work helps me shake off awkward meetings.',
            },
            {
              term: 'draw a line under',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Bring a workday or stressful task to a clear emotional finish.',
              example: 'Closing my laptop and putting it in a drawer helps draw a line under the workday.',
            },
            {
              term: 'mental clutter',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Scattered unfinished worries crowding your thoughts.',
              example: 'Writing tomorrow\'s three tasks on an index card clears out a lot of mental clutter.',
            },
            {
              term: 'off the clock',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Done with paid work or formal obligations for the day.',
              example: 'Changing into soft cotton clothes tells my body I am finally off the clock.',
            },
          ],
        },
        {
          theme: 'Sensory & Physical Calm',
          jaTheme: '体と感覚の落ち着き',
          items: [
            {
              term: 'unclench',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Relax muscles (jaw, shoulders, hands) that were tightly held.',
              example: 'I rarely notice how tense I am until warm shower water makes my shoulders unclench.',
            },
            {
              term: 'low light',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Soft, dim evening lighting from lamps rather than harsh overheads.',
              example: 'Switching off ceiling fixtures and sitting in low light calms my eyes almost immediately.',
            },
            {
              term: 'soothing',
              pos: 'adj',
              depth: 'core',
              meaning: 'Gently comforting to frayed nerves or tired senses.',
              example: 'The steady chop of vegetables on a wooden board feels unexpectedly soothing.',
            },
            {
              term: 'exhale',
              pos: 'verb',
              depth: 'core',
              meaning: 'Breathe out deeply, releasing held tension.',
              example: 'Stepping onto the quiet porch after sunset makes me exhale without even trying.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'In a hushed, gentle manner free of haste or noise.',
              example: 'We ate leftovers quietly on the balcony while the traffic died down.',
            },
          ],
        },
        {
          theme: 'Genuine Rest vs. Numbing Out',
          jaTheme: '回復する休みと気晴らし',
          items: [
            {
              term: 'zone out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Let your attention go blank in front of a screen or window.',
              example: 'There is nothing wrong with zoning out for twenty minutes, as long as it does not eat the whole night.',
            },
            {
              term: 'quiet my mind',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Slow down racing thoughts and mental chatter.',
              example: 'Stretching on the living-room rug for ten minutes does more to quiet my mind than scrolling.',
            },
            {
              term: 'gentle rhythm',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A steady, low-stakes physical pace that steadies emotions.',
              example: 'Washing dishes by hand has a gentle rhythm that lets stray thoughts settle.',
            },
            {
              term: 'worn thin',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Stretched close to the limit of patience or energy.',
              example: 'By Friday afternoon, my patience is worn thin and even small noises grate on me.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When a day leaves me ___, the last thing I want is ___; what actually helps is ___',
          note: 'Sharpens your reflection by contrasting false rest with real calm.',
        },
        {
          frame: 'The moment [small physical cue] happens, I can feel my shoulders finally ___',
          note: 'Anchors emotional calm in a concrete bodily shift.',
        },
      ],
      distinctions: [
        {
          pair: 'unwind vs. zone out',
          difference:
            'Unwind means actively releasing tension so you feel restored afterward; zone out means going mentally numb (often scrolling or channel-surfing) and sometimes waking up just as tired.',
        },
        {
          pair: 'calm vs. exhausted',
          difference:
            'Calm feels spacious, clear, and unhurried; exhausted feels heavy and depleted, even if you are sitting completely still.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Notice where stress sits',
          prompt:
            'After a demanding day or week, how does fatigue actually show up in you (tight jaw, noisy thoughts, impatience, heavy eyes)?',
        },
        {
          id: 'w2',
          label: 'Separate numbing from restoring',
          prompt:
            'What easy habit do you sometimes reach for when tired that does not actually leave you feeling calmer?',
        },
        {
          id: 'w3',
          label: 'Name your reliable reset',
          prompt:
            'Which small physical or sensory ritual reliably brings your nervous system back down to earth?',
        },
        {
          id: 'w4',
          label: 'Describe the after-feeling',
          prompt:
            'How does the room or your own breathing feel once that unwinding ritual has done its work?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Leaving Work at the Door',
        text:
          'After a long day of talking to coworkers and staring at a screen, I need a clear break between work and evening. As soon as I get home, I change into comfortable clothes and wash my face with warm water. That small step tells my mind that I am finally off the clock.\n\nNext, I usually take a twenty-minute walk around my neighborhood without headphones. Looking at ordinary things like lit kitchen windows, trees, and dogs on leashes helps quiet my mind. When I return, I make herbal tea, turn off the bright overhead lights, and sit by a single warm lamp. Nothing about this routine is expensive or fancy, yet it consistently helps me shake off stress and sleep well.',
        craftNote:
          'Uses a simple sequence of physical transitions (changing clothes, warm water, silent walk, lamp light) to show calm rather than merely asserting it.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Unwinding Versus Numbing Out',
        text:
          'For a long time, I confused relaxing with collapsing on the couch and scrolling through short videos until midnight. Sure, my body was horizontal, and nobody was asking me for anything, yet I would stand up an hour later with tired eyes and the exact same mental clutter buzzing behind my forehead.\n\nEventually I figured out that my brain needs a gentle physical task to actually decompress. On rough weeknights now, I drop my phone in the bedroom and cook something slow that asks for my hands: chopping onions, stirring a saucepan, washing the cutting board in warm soapy water. Sometimes I put on an old jazz album at low volume. By the time the kitchen is wiped down and a mug of chamomile is steaming beside me, my jaw has unclenched without me noticing. Real rest, it turns out, feels quieter than distraction.',
        craftNote:
          'Frames the piece around a relatable distinction (scrolling vs. hands-on calm), landing on an earned final sentence.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'Steam, Cedar, and Twelve Pages',
        text:
          'By Friday evening, a busy week gathers in small physical places: a stiff band between my shoulder blades, a faint hum behind my ears, and a mind still rehearsing replies to emails that can wait until Monday. Trying to force myself to relax never works; the tension simply sits down beside me on the sofa.\n\nWhat reliably draws a line under the week is a shift in temperature and light. First comes a long hot shower with cedar soap, steam blurring the bathroom mirror while the day\'s hurry slips down the drain. Afterward, I walk barefoot onto the cool hallway wood, switch off every ceiling fixture, and leave only a small amber desk lamp burning in the corner. The apartment immediately feels twice as quiet.\n\nThen I pour warm barley tea and open a paper novel I have no obligation to finish quickly. Twelve unhurried pages are usually enough. Somewhere between one sentence and the next, the week loosens its grip, and my breathing settles into a slower, wider room.',
        craftNote:
          'Builds calm through deliberate sensory contrast (heat and cool wood, harsh ceiling light and amber lamp) so the reader physically feels the decompression.',
      },
    ],
  },

  'c02-009': {
    id: 'c02-009',
    intro:
      'Certain hours of the day or narrow slices of the calendar feel strangely generous, as if the world briefly slowed down to match your stride. Zoom in on one favorite sliver of time and show why it holds you.',
    jaIntro:
      '一日のうちの特定の時間帯や、季節のわずかな境目には、なぜか心がほどける独特の空気があります。いちばん好きな「時間のかけら」をひとつ選び、その魅力を具体的に描いてみましょう。',
    styles: ['Descriptive', 'Personal', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Shifts in Light & Air',
          jaTheme: '光と空気の移ろい',
          items: [
            {
              term: 'golden hour',
              pos: 'noun',
              depth: 'core',
              meaning: 'The warm, low-angled light shortly after sunrise or just before sunset.',
              example: 'During golden hour, even concrete apartment blocks soften into warm honey tones.',
            },
            {
              term: 'first light',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The pale, earliest glow of dawn before the sun fully rises.',
              example: 'Waking at first light makes an ordinary kitchen feel almost ceremonial.',
            },
            {
              term: 'slanting sunlight',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Low, angled afternoon rays stretching long shadows across floors or streets.',
              example: 'I love the slanting sunlight of late October hitting the bookshelf at four o\'clock.',
            },
            {
              term: 'crisp',
              pos: 'adj',
              depth: 'core',
              meaning: 'Cool, dry, and pleasantly fresh in the air.',
              example: 'The crisp air of early November wakes you up without biting your hands.',
            },
            {
              term: 'hush',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A soft, settled quiet that falls over a street or room.',
              example: 'A sudden hush settles over the neighborhood right after the evening commuter rush.',
            },
          ],
        },
        {
          theme: 'Thresholds & In-Between Moments',
          jaTheme: '境目の時間帯',
          items: [
            {
              term: 'threshold',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The border point where one hour, week, or season turns into the next.',
              example: 'Friday at six sits on that sweet threshold where duty ends and possibility opens.',
            },
            {
              term: 'settle in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Become steady, comfortable, and established after a shift.',
              example: 'Once the cool evenings settle in, everyone starts walking slightly faster.',
            },
            {
              term: 'anticipation',
              pos: 'noun',
              depth: 'core',
              meaning: 'Pleasant, quiet excitement about something just about to begin.',
              example: 'Half the joy of Friday evening is the pure anticipation of two open mornings.',
            },
            {
              term: 'pause between',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A brief pocket of stillness sitting between two busier stretches.',
              example: 'That ten-minute pause between dusk and dinner always feels unhurried.',
            },
            {
              term: 'lingering',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Staying gently longer rather than vanishing all at once.',
              example: 'Summer nights hold a lingering warmth on the brick sidewalk well past nine.',
            },
          ],
        },
        {
          theme: 'Emotional Resonance of Timing',
          jaTheme: '時間が呼び起こす感覚',
          items: [
            {
              term: 'unclaimed',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Not yet spoken for by meetings, chores, or other people\'s demands.',
              example: 'Early Sunday mornings feel unclaimed, as if the city forgot to schedule anything.',
            },
            {
              term: 'slow down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Move and think at a calmer, less hurried pace.',
              example: 'Late December naturally invites people to slow down and take stock.',
            },
            {
              term: 'bittersweet',
              pos: 'adj',
              depth: 'core',
              meaning: 'Holding warmth and mild sadness side by side.',
              example: 'The last warm week of September always feels slightly bittersweet.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Without fanfare, noise, or urgency.',
              example: 'Porch lights click on quietly along the block as the sky deepens to navy.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'People often choose [popular time], yet my heart belongs to that narrower window when ___',
          note: 'Zooms in on a specific, original slice of time instead of a broad cliché.',
        },
        {
          frame: 'What draws me to [time] is not just the weather or schedule, but the way ___',
          note: 'Connects physical atmosphere to an internal shift in mood or attention.',
        },
      ],
      distinctions: [
        {
          pair: 'dusk vs. twilight',
          difference:
            'Dusk is the darkening stretch just before full nightfall; twilight covers the soft, glowing half-light both just before sunrise and just after sunset.',
        },
        {
          pair: 'quiet vs. still',
          difference:
            'Quiet refers primarily to low sound; still adds a sense of calm motionlessness in the air, light, or mind.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Narrow the timeframe',
          prompt:
            'Instead of a whole season or day, zoom into one sharp slice (for example, Friday at 6:00 p.m., early Sunday dawn, or the second week of October).',
        },
        {
          id: 'w2',
          label: 'Capture two sensory signs',
          prompt:
            'What exact change in light, temperature, sound, or street life tells you that this favorite moment has arrived?',
        },
        {
          id: 'w3',
          label: 'Contrast it with an adjacent hour',
          prompt:
            'How does this slice of time feel different from the hour right before it or right after it?',
        },
        {
          id: 'w4',
          label: 'Name the inner shift',
          prompt:
            'What permission does this moment give you (to rest, reflect, wander, or stop hurrying)?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Friday Around Six',
        text:
          'My favorite time of the week is Friday evening around six o\'clock. Even more than Saturday morning, that single hour gives me a deep sense of relief. The workweek is officially finished, yet the whole weekend still lies ahead untouched.\n\nWhen I leave the train station on a Friday, everyone on the sidewalk seems to walk a little looser. I like stopping by the grocery store to pick up fresh bread or fruit for dinner without checking my watch. Back home, I change out of work clothes and open a window while cooking something warm. Saturday passes quickly and Sunday already hints at Monday, but Friday at six holds pure anticipation.',
        craftNote:
          'Pinpoints one exact hour and explains its emotional pull by comparing it cleanly with Saturday and Sunday.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Twenty Minutes After Sunset',
        text:
          'My favorite time of day lasts barely twenty minutes: the soft blue twilight just after the sun drops behind the roofs, before full night closes in. In that narrow pause between workday and dinner, ordinary streets look strangely theatrical.\n\nThe sky turns deep cobalt while yellow kitchen windows flicker on one by one down the block. You can smell garlic, toasted sesame, or rain-cooled pavement drifting from open vents, and the harsh glare that made the sidewalk feel tired at three o\'clock disappears completely. Bicycles pass with tiny white headlights bobbing through the hush. Whenever I happen to be outside during those twenty minutes, my pace drops on its own. For a brief stretch, the day stops asking for anything, and the evening has not yet asked me to be tired.',
        craftNote:
          'Grounds a short transitional window in exact colors, smells, and street sounds (cobalt sky, yellow windows, bicycle headlights).',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Honest Light of Late October',
        text:
          'Many people save their affection for spring, when blossoms announce fresh starts, or for midsummer\'s generous evenings. My own loyalty belongs to the last two weeks of October, after the summer heat finally surrenders and before winter turns the sidewalks brittle.\n\nOctober light arrives low and slanting, stripping away glare without hiding detail. Brick walls look warmer, shadows stretch across wooden floors by three-thirty, and the crisp air rewards a light wool coat without making you hurry indoors. Even conversations seem to change temperature; friends linger over hot mugs instead of scattering toward bright patios.\n\nWhat moves me most about that fortnight is its quiet honesty. Early in the year, time feels full of loud promises about who we intend to become. By late October, the year has already shown its real shape, imperfect and half-finished, yet still generous enough to walk through slowly. Sitting on a park bench with dry leaves scraping along the curb, I rarely feel pressured to invent a grand new plan. It is enough simply to notice the turning light and be grateful for what held steady.',
        craftNote:
          'Contrasts October\'s understated candor against spring\'s optimism, moving seamlessly from sensory observation into an unforced reflection on time.',
      },
    ],
  },

  'c02-003': {
    id: 'c02-003',
    intro:
      'What we do when nobody is grading or paying us says a great deal about how we recover and stay curious. Explore the different needs met by hobbies you keep to yourself and pastimes you share with others.',
    jaIntro:
      '評価も報酬もない自由時間に何を選ぶかは、私たちがどうやって心身を整え、好奇心を保っているかを映し出します。ひとりで没頭する趣味と誰かと楽しむ活動、それぞれの良さを比べてみましょう。',
    styles: ['Conversational', 'Personal', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Solo Absorption',
          jaTheme: 'ひとりで没頭する時間',
          items: [
            {
              term: 'get absorbed in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Become so deeply focused on an activity that distractions fade away.',
              example: 'When I sketch birds from library books, I get absorbed in the lines for two hours straight.',
            },
            {
              term: 'at my own pace',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Without matching anyone else\'s speed, schedule, or expectations.',
              example: 'Gardening lets me learn at my own pace and quietly fix my own mistakes.',
            },
            {
              term: 'hands-on',
              pos: 'adj',
              depth: 'core',
              meaning: 'Involving physical making or direct tactile work rather than screens.',
              example: 'After eight hours on a laptop, I crave a hands-on hobby like baking or mending clothes.',
            },
            {
              term: 'tinker with',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Experiment playfully and patiently with a mechanism, recipe, or craft.',
              example: 'On rainy afternoons I like to tinker with old film cameras and clean their lenses.',
            },
            {
              term: 'self-contained',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Complete on its own, requiring no outside coordination or audience.',
              example: 'Reading biographies is a wonderfully self-contained pleasure when my social energy runs low.',
            },
          ],
        },
        {
          theme: 'Shared Play & Camaraderie',
          jaTheme: '誰かと楽しむ連帯感',
          items: [
            {
              term: 'camaraderie',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Warm trust and easy goodwill built by doing something side by side.',
              example: 'Playing pickup basketball every Thursday built a quiet camaraderie among neighbors who barely knew each other\'s jobs.',
            },
            {
              term: 'banter',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Light, playful back-and-forth teasing among friends.',
              example: 'Half the fun of board-game night is the friendly banter between turns.',
            },
            {
              term: 'pick up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Learn a skill informally through practice and observation.',
              example: 'I picked up basic chord shapes just by jamming with my cousin on weekends.',
            },
            {
              term: 'side by side',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Sharing an activity together without needing nonstop conversation.',
              example: 'Hiking side by side with friends makes long talks feel completely natural.',
            },
            {
              term: 'lively',
              pos: 'adj',
              depth: 'core',
              meaning: 'Full of warm movement, humor, and shared energy.',
              example: 'Cooking dumplings with four friends turns a quiet kitchen lively within minutes.',
            },
          ],
        },
        {
          theme: 'Protecting Play From Pressure',
          jaTheme: '趣味を義務にしない工夫',
          items: [
            {
              term: 'no-stakes',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Free from grades, income pressure, or serious consequences.',
              example: 'Keeping my sketching strictly no-stakes is the only reason I still enjoy it.',
            },
            {
              term: 'carve out time',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Deliberately reserve hours inside a crowded schedule.',
              example: 'If I do not carve out time for music on Sunday morning, errands swallow the whole day.',
            },
            {
              term: 'side hustle',
              pos: 'noun',
              depth: 'core',
              meaning: 'A secondary project pursued to earn extra money outside a main job.',
              example: 'Turning a relaxing hobby into a side hustle can quietly drain the joy out of it.',
            },
            {
              term: 'purely',
              pos: 'adv',
              depth: 'core',
              meaning: 'Simply and exclusively for one clear reason.',
              example: 'It feels refreshing to do something purely for curiosity rather than productivity.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'My solo hobbies restore ___, whereas group activities remind me how much I enjoy ___',
          note: 'Frames solo and shared leisure as complementary needs rather than opposites.',
        },
        {
          frame: 'I guard [hobby] carefully against becoming another chore by ___',
          note: 'Introduces a mature insight about keeping leisure playful.',
        },
      ],
      distinctions: [
        {
          pair: 'hobby vs. pastime',
          difference:
            'A hobby usually involves recurring skill, curiosity, or making (woodworking, chess, photography); a pastime is any pleasant way to pass free hours (doing crossword puzzles, window-shopping).',
        },
        {
          pair: 'solitude vs. isolation',
          difference:
            'Solitude is chosen, restorative aloneness; isolation is unwanted disconnection that leaves you feeling cut off.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Name one solo anchor',
          prompt:
            'What free-time activity works best strictly alone, and what happens inside your head while you are doing it?',
        },
        {
          id: 'w2',
          label: 'Name one shared pleasure',
          prompt:
            'Which hobby or pastime genuinely gets better with other people present, even when you are slightly tired beforehand?',
        },
        {
          id: 'w3',
          label: 'Contrast the energy return',
          prompt:
            'How does the tiredness or satisfaction after your solo hobby differ from the feeling after a group activity?',
        },
        {
          id: 'w4',
          label: 'Check the pressure boundary',
          prompt:
            'Have you ever noticed yourself turning a hobby into a competition or metric, and how do you bring play back?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Two Ways to Spend Free Hours',
        text:
          'I need two very different kinds of hobbies to keep my week balanced. When I am alone, I love baking bread and tending a few potted herbs on my balcony. Both activities are quiet and hands-on, and they let me move at my own pace without looking at a phone screen. Measuring flour or trimming basil clears my head after busy workdays.\n\nWith other people, I prefer playing badminton at a local community gym every Tuesday night. None of us are great players, which keeps the mood light and friendly. We laugh at wild misses and usually grab noodles together afterward. My solo hobbies give me calm, while group play gives me energy and humor.',
        craftNote:
          'Pairs two concrete activities (balcony herbs/baking and casual Tuesday badminton) to make the solo-versus-shared contrast vivid and warm.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Keeping Hobbies Strictly No-Stakes',
        text:
          'People sometimes ask what my hobbies are as if I should have an impressive answer ready, like training for marathons or restoring vintage motorcycles. Mine are considerably humbler. Alone, I like sketching old storefronts in a cheap pocket notebook and tinkering with homemade spice blends in my kitchen. Neither skill will ever earn a dime, and honestly, that is the whole point. The minute a hobby starts sounding like a side hustle, I lose interest.\n\nFor group time, I joined a casual weekend hiking club two years ago. Walking side by side with a rotating mix of retirees, students, and nurses takes all the awkwardness out of making adult friends. You can chat for twenty minutes, fall silent on a steep climb, and trade snacks at the ridge. Solo hobbies remind me how to enjoy my own company; shared ones keep my world from shrinking too small.',
        craftNote:
          'Conversational rhythm and wry honesty ("will ever earn a dime") highlight the cultural pressure to monetize hobbies while celebrating modest joy.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'The Quiet Ecology of Leisure',
        text:
          'Looking closely at how I spend unscheduled hours, I notice that my hobbies divide less by topic than by what kind of attention they ask for. Solo pursuits, for me, are about regaining authorship over time. When I spend a Sunday afternoon learning fingerstyle guitar or repairing a squeaky bicycle brake, nobody sets the agenda or measures efficiency. Mistakes stay private, curiosity can detour freely, and the mind settles into a self-contained focus that salaried work rarely permits.\n\nGroup pastimes serve an almost opposite function: they interrupt self-absorption. Joining friends for weekly trivia nights or cooking a chaotic five-dish dinner forces me to react to other people\'s timing, jokes, and minor stubbornness. The banter matters more than the score, because shared play builds camaraderie without requiring heavy emotional speeches.\n\nWhen my calendar tilts too far toward solo projects, I grow slightly rigid; when it fills completely with social outings, I feel scattered. Treating both forms of leisure as complementary nutrients rather than competing habits keeps ordinary life surprisingly resilient.',
        craftNote:
          'Elevates a familiar prompt through clear structural analysis (autonomy vs. interrupting self-absorption) without losing grounded human examples.',
      },
    ],
  },

  'c02-005': {
    id: 'c02-005',
    intro:
      'Wanting to try a new skill often reveals a quiet wish about how you want to use your hands, voice, or attention. Write about a hobby sitting on your someday list, and be honest about both its appeal and what has held you back.',
    jaIntro:
      '「いつかやってみたい」と思い続けている趣味やスキルには、自分の手や時間、感性をどう使いたいかという本音が表れます。惹かれる理由だけでなく、まだ踏み出せていない現実的な事情も率直に描いてみましょう。',
    styles: ['Conversational', 'Personal', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'The Pull of a New Craft',
          jaTheme: '新しい趣味への憧れ',
          items: [
            {
              term: 'drawn to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Feel a quiet, lasting attraction toward an activity or craft.',
              example: 'I have been drawn to bookbinding ever since I saw a hand-stitched notebook at a craft fair.',
            },
            {
              term: 'from scratch',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Starting from raw basics rather than pre-made parts.',
              example: 'There is something deeply satisfying about building a simple wooden stool from scratch.',
            },
            {
              term: 'tangible',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Physical, real, and able to be held or touched at the end of effort.',
              example: 'After years of digital reports, I want a skill that leaves something tangible on the table.',
            },
            {
              term: 'master the basics',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Gain solid control over the foundational moves of a craft.',
              example: 'I do not need to be a concert pianist; I just want to master the basics well enough to play folk songs.',
            },
            {
              term: 'appealing',
              pos: 'adj',
              depth: 'core',
              meaning: 'Attractive and inviting in a grounded, believable way.',
              example: 'Learning basic tailoring feels appealing because I could rescue clothes I already own.',
            },
          ],
        },
        {
          theme: 'Hesitation & Practical Hurdles',
          jaTheme: 'ためらいと現実のハードル',
          items: [
            {
              term: 'put off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Delay starting something even though you genuinely want to do it.',
              example: 'I keep putting off signing up for pottery class because the studio is across town.',
            },
            {
              term: 'steep learning curve',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An early stage where a skill feels difficult and progress comes slowly.',
              example: 'Watercolor looks effortless, yet everyone warns me it has a surprisingly steep learning curve.',
            },
            {
              term: 'space and gear',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The physical room and equipment needed to practice comfortably.',
              example: 'Living in a small apartment makes woodworking tricky when it comes to space and gear.',
            },
            {
              term: 'intimidated',
              pos: 'adj',
              depth: 'core',
              meaning: 'Quietly nervous about looking clumsy around more experienced people.',
              example: 'I feel slightly intimidated walking into a dance studio where everyone already knows the footwork.',
            },
            {
              term: 'someday shelf',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The mental list of wishes admired from afar without a start date.',
              example: 'Learning Italian has been gathering dust on my someday shelf for six years.',
            },
          ],
        },
        {
          theme: 'Beginning Imperfectly',
          jaTheme: '下手な一歩を踏み出す',
          items: [
            {
              term: 'clumsy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Awkward and uncoordinated during early attempts.',
              example: 'I am finally willing to make ten clumsy ceramic bowls before one turns out even.',
            },
            {
              term: 'take the plunge',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Stop hesitating and commit to a first real step.',
              example: 'Maybe this spring I will take the plunge and book a single introductory workshop.',
            },
            {
              term: 'lopsided',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Charmingly uneven or leaning slightly to one side.',
              example: 'My friends have already been warned to expect lopsided mugs for their birthdays.',
            },
            {
              term: 'patiently',
              pos: 'adv',
              depth: 'core',
              meaning: 'Willing to repeat small steps calmly without rushing results.',
              example: 'Any craft worth learning asks you to practice patiently when nothing looks pretty yet.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'For years I have admired people who can ___, mostly because ___',
          note: 'Grounds your wish in genuine appreciation rather than vague self-improvement.',
        },
        {
          frame: 'If I am honest, the only things standing between me and [skill] are ___ and ___',
          note: 'Adds candid humor and realism by naming actual obstacles.',
        },
      ],
      distinctions: [
        {
          pair: 'dabble in vs. commit to',
          difference:
            'Dabble in means trying something casually out of curiosity without pressure; commit to means dedicating regular practice even through awkward weeks.',
        },
        {
          pair: 'curious vs. ambitious',
          difference:
            'Curious focuses on the pleasure of discovering how something works; ambitious focuses on reaching a high standard or measurable achievement.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Name the wish specifically',
          prompt:
            'What exact hobby or skill has been sitting on your someday list (narrow it down: not just "art", but wheel-thrown pottery, basic bicycle repair, or jazz chords)?',
        },
        {
          id: 'w2',
          label: 'Identify the deeper draw',
          prompt:
            'What part of everyday life is missing that this skill would supply (working with your hands, making noise, moving outdoors, slowing down)?',
        },
        {
          id: 'w3',
          label: 'Admit the real bottleneck',
          prompt:
            'What honest hurdle has kept you watching from the sidelines (time, apartment space, cost, or fear of looking awkward)?',
        },
        {
          id: 'w4',
          label: 'Picture a modest first milestone',
          prompt:
            'What small, imperfect first result would still make you genuinely proud?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Learning Simple Woodworking',
        text:
          'A skill I have wanted to learn for a long time is basic woodworking. Almost all of my daily work happens on a computer screen, so by Friday I miss creating something tangible that I can hold in my hands. I am not dreaming of building a house; I simply want to master the basics of measuring, cutting straight lines, and joining wood cleanly.\n\nSo far, I have put off starting because I live in a small apartment with no garage or tools. Recently, however, I found a community workshop nearby that rents bench space and offers beginner Saturday classes. My modest goal is to build a sturdy little bedside stool from scratch. Even if the legs are slightly uneven, knowing I made it myself would feel wonderful.',
        craftNote:
          'Balances a clear personal motive (relief from screen work) with a realistic obstacle and a modest, concrete first project.',
      },
      {
        depth: 'Developing',
        angle: 'Humorous',
        title: 'Future Maker of Lopsided Mugs',
        text:
          'Every time I walk past a pottery studio window and see people smoothly shaping wet clay on a spinning wheel, I get dangerously optimistic about my own hand-eye coordination. Wheel-thrown ceramics has been sitting on my someday shelf for at least three years. I love the idea of making ordinary kitchenware: a heavy soup bowl, a slightly speckled teacup, a tiny dish for soy sauce.\n\nOf course, I know how the first six months will actually go. Videos online make centering clay look peaceful, yet every friend who has taken a class warns me that the learning curve is steep and humbling. My cabinets will almost certainly fill with thick, lopsided ashtrays that nobody smokes in, plus one mysterious vase that leans twelve degrees to the left. Still, I want to take the plunge this autumn. Making gloriously ugly bowls with muddy sleeves sounds like an excellent cure for taking myself too seriously.',
        craftNote:
          'Uses affectionate self-deprecation and vivid visual comedy ("leans twelve degrees to the left") to give the desire real charm.',
      },
      {
        depth: 'Advanced',
        angle: 'Conversational',
        title: 'Why I Still Want to Learn Jazz Piano',
        text:
          'If I could borrow one skill without skipping the pleasure of earning it, I would learn to play conversational jazz piano. Not conservatory concert pieces played note-for-note from intimidating sheets, just enough harmony and rhythm to sit down at an old upright in a quiet room and let a melody wander for twenty minutes.\n\nPart of what draws me to it is how different it feels from the careful, cautious habits of adult work. Most of my days reward avoiding errors, double-checking figures, and sticking to the brief. Improvising over a chord progression asks for a completely different courage: listening closely, making a clumsy choice in real time, and turning that slip into the next phrase instead of stopping to apologize.\n\nI have stalled mostly out of vanity, because being forty and stumbling through beginner scales bruises the ego more than I like to admit. Yet every year I wait only makes the fantasy cleaner and the keyboard farther away. Borrowing a compact weighted keyboard and practicing patiently for fifteen minutes a night feels like a fair trade for bringing real play back into the house.',
        craftNote:
          'Unpacks the psychological pull of a hobby (improvisation vs. cautious adult work) with candid humor and natural spoken cadence.',
      },
    ],
  },

  'c02-007': {
    id: 'c02-007',
    intro:
      'Imagining an extra ten free hours a week is a revealing thought experiment: it separates what we genuinely long for from what we merely think sounds impressive. Picture both your honest wishes and your realistic habits.',
    jaIntro:
      'もし毎週あと10時間の自由時間が増えたら何をするかという問いは、「立派そうに見える理想」と「本当に求めている暮らし」の違いを映し出します。現実の自分の癖も踏まえて思い描いてみましょう。',
    styles: ['Conversational', 'Personal', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Margins & Breathing Room',
          jaTheme: '余白のある暮らし',
          items: [
            {
              term: 'breathing room',
              pos: 'noun',
              depth: 'core',
              meaning: 'Extra time and mental space free of tight deadlines.',
              example: 'More than new projects, extra free time would give my week real breathing room.',
            },
            {
              term: 'unrushed',
              pos: 'adj',
              depth: 'core',
              meaning: 'Done calmly without glancing at the clock.',
              example: 'I would trade three trendy outings for one unrushed dinner cooked from market ingredients.',
            },
            {
              term: 'savor',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Enjoy an ordinary moment slowly and with full attention.',
              example: 'With extra afternoons, I could actually savor long novels instead of skimming summaries.',
            },
            {
              term: 'margin',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A protective buffer of spare time between commitments.',
              example: 'When a schedule has no margin, even a minor train delay feels like a crisis.',
            },
            {
              term: 'slow-paced',
              pos: 'adj',
              depth: 'core',
              meaning: 'Unfolding gently without urgency or crowding.',
              example: 'I imagine a slow-paced Wednesday spent walking through neighborhoods I usually pass on the train.',
            },
          ],
        },
        {
          theme: 'Deferred Projects & Relationships',
          jaTheme: '後回しにしてきたこと',
          items: [
            {
              term: 'on the back burner',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Set aside temporarily while more urgent duties take priority.',
              example: 'Organizing my grandfather\'s old photo albums has stayed on the back burner for two years.',
            },
            {
              term: 'invest time in',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Spend regular, patient hours strengthening a craft or relationship.',
              example: 'I would invest more time in visiting older relatives who live an hour outside the city.',
            },
            {
              term: 'deep dive',
              pos: 'noun',
              depth: 'core',
              meaning: 'A thorough, unhurried exploration of a single subject.',
              example: 'Extra weekends would finally allow a proper deep dive into local history.',
            },
            {
              term: 'neglected',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Left unattended simply because daily chores crowded it out.',
              example: 'I would dust off a neglected stack of translated essays waiting beside my bed.',
            },
            {
              term: 'check in on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Visit or call someone warmly to see how they are really doing.',
              example: 'Having spare afternoons would make it easier to check in on friends without booking a month ahead.',
            },
          ],
        },
        {
          theme: 'Ideal vs. Honest Reality',
          jaTheme: '理想と現実のギャップ',
          items: [
            {
              term: 'tell myself',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Repeat a flattering or optimistic story about your own habits.',
              example: 'I like to tell myself I would study two languages, though half those hours might go to naps.',
            },
            {
              term: 'fritter away',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Let spare time slip away on tiny trivial distractions.',
              example: 'Without a gentle plan, it is surprisingly easy to fritter away a free afternoon online.',
            },
            {
              term: 'guilt-free',
              pos: 'adj',
              depth: 'core',
              meaning: 'Enjoyed calmly without worrying you ought to be doing chores instead.',
              example: 'A guilt-free Tuesday nap with the window cracked open sounds like true wealth.',
            },
            {
              term: 'genuinely',
              pos: 'adv',
              depth: 'core',
              meaning: 'Honestly and deeply, rather than for appearances.',
              example: 'Extra hours would reveal which hobbies I genuinely love and which ones I only admire.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'My first instinct is to say I would ___, though the more honest answer is ___',
          note: 'Creates instant charm by contrasting an aspirational answer with lived truth.',
        },
        {
          frame: 'What I miss most in a packed week is not grand adventure, but the simple margin to ___',
          note: 'Frames extra free time as everyday texture rather than a bucket list.',
        },
      ],
      distinctions: [
        {
          pair: 'free time vs. spare time',
          difference:
            'Free time refers broadly to hours outside work and obligations; spare time often means small leftover pockets found between tasks ("in my spare time").',
        },
        {
          pair: 'leisure vs. idleness',
          difference:
            'Leisure implies chosen enjoyment, curiosity, or rest; idleness carries a subtle shade of aimlessness or unused energy.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Set a concrete amount',
          prompt:
            'Imagine gaining ten realistic extra hours each week (not quitting life forever). Where would those hours sit on your calendar?',
        },
        {
          id: 'w2',
          label: 'Name what leaves the back burner',
          prompt:
            'Which specific project, person, or slow habit has been waiting patiently for you to have breathing room?',
        },
        {
          id: 'w3',
          label: 'Include one honest admission',
          prompt:
            'What gloriously ordinary or lazy pleasure (afternoon naps, wandering bookshops, slow lunches) would take up part of that time?',
        },
        {
          id: 'w4',
          label: 'Notice what it reveals now',
          prompt:
            'Does this daydream point to one small piece you could actually borrow back inside your real week right now?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Time for Slow Things',
        text:
          'If I had ten extra free hours each week, I would not fill them with huge travel plans or expensive hobbies. Mostly, I would give more time to slow everyday things that usually get rushed. First, I would cook real dinners from scratch instead of relying on quick stir-fries and frozen dumplings. Visiting the neighborhood market and simmering soup slowly makes a house feel warm.\n\nSecond, I would spend more unrushed time with people I care about. My aunt lives forty minutes away by bus, and right now I only see her on holidays. Having spare weekday afternoons would let me drop by with fruit and listen to her stories. Finally, I would read thicker books that are hard to enjoy in five-minute train rides.',
        craftNote:
          'Keeps the vision grounded and warm, showing how extra hours enrich ordinary meals, family ties, and patient reading.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Between Noble Plans and Good Naps',
        text:
          'Whenever this question comes up, my respectable side immediately jumps in with an impressive list: learn Korean properly, volunteer at the animal shelter, finally sort six years of messy digital photos sitting on the back burner. And honestly, I would love to do some of those things. Having breathing room to volunteer on a quiet Thursday morning instead of squeezing everything into Saturday sounds genuinely wonderful.\n\nStill, I know myself too well to pretend I would turn into a model of productivity. At least three of those extra hours would go straight to guilt-free lingering: reading the newspaper slowly at a sunny cafe table, taking a proper forty-minute nap when rain taps the window, and wandering hardware stores with no shopping list. The danger of extra free time is frittering it away online, yet the real gift of it is not having to justify every quiet minute.',
        craftNote:
          'Balances idealistic goals with relatable self-knowledge, capturing a breezy conversational voice without slipping into clichés.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'An Unclaimed Wednesday Afternoon',
        text:
          'What I want from extra free time is not another line on a self-improvement checklist; it is the rare texture of an unclaimed Wednesday afternoon. Most weeks move in crisp blocks of obligation, so even our weekends carry the faint urgency of catching up. Spare weekday hours feel entirely different, like stepping into a library when every table beside the window is empty.\n\nI picture leaving my apartment around one o\'clock with a small notebook, comfortable shoes, and no destination stricter than following the river path past the old brick warehouses. Without a meeting waiting at three, small details come back into focus: sparrows arguing under a footbridge, painters scraping weathered shutters, the sudden scent of cedar shavings outside a tiny frame shop. Later, I would sit in a quiet bakery with a pot of black tea and write a real letter on paper to a friend overseas, the kind that wanders instead of summarizing.\n\nPerhaps the hidden truth about wanting more free time is simply wanting our attention back from the clock.',
        craftNote:
          'Transforms a hypothetical prompt into a vivid sensory scene, culminating in a spare, resonant closing observation about attention.',
      },
    ],
  },

  'c02-015': {
    id: 'c02-015',
    intro:
      'Exercise rarely feels the same before you begin as it does an hour later. Trace that honest crossing from reluctance or stiffness into rhythm, effort, and the quieter body you inhabit afterward.',
    jaIntro:
      '運動は、始める前の気が重い時間と、体を動かしたあとの感覚が大きく変わるところに面白さがあります。踏み出す前のためらいからリズムに乗る瞬間、そして終えたあとの心身の変化までを描いてみましょう。',
    styles: ['Personal', 'Descriptive', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Resistance Before Starting',
          jaTheme: '始める前の重たい気持ち',
          items: [
            {
              term: 'drag myself',
              pos: 'verb',
              depth: 'core',
              meaning: 'Force yourself to go somewhere despite low enthusiasm.',
              example: 'On cold Tuesday evenings, I practically have to drag myself out the front door.',
            },
            {
              term: 'sluggish',
              pos: 'adj',
              depth: 'core',
              meaning: 'Slow-moving, heavy, and lacking natural spark.',
              example: 'Sitting at a desk all afternoon leaves my legs feeling stiff and sluggish.',
            },
            {
              term: 'talk myself out of',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Find excuses to cancel a plan you already meant to keep.',
              example: 'If I sit on the sofa first, I can talk myself out of a run in thirty seconds flat.',
            },
            {
              term: 'inertia',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The heavy mental and physical resistance to starting motion.',
              example: 'The hardest part of swimming is never the laps themselves, just the inertia of packing my bag.',
            },
            {
              term: 'reluctantly',
              pos: 'adv',
              depth: 'core',
              meaning: 'With mild hesitation rather than eager excitement.',
              example: 'I laced up my sneakers reluctantly, promising myself I could turn back after ten minutes.',
            },
          ],
        },
        {
          theme: 'Rhythm & Physical Effort',
          jaTheme: '動きのリズムと負荷',
          items: [
            {
              term: 'find a cadence',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Settle into an even, sustainable rhythm of breath and movement.',
              example: 'Once I find a cadence around the fourth lap, my thoughts finally stop chattering.',
            },
            {
              term: 'warm up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Move gently at first so joints and muscles loosen safely.',
              example: 'My knees always complain until I warm up properly on the flat trail.',
            },
            {
              term: 'steady burn',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A controlled, satisfying muscular effort rather than sharp pain.',
              example: 'Climbing the stone steps brings a steady burn in my calves that feels strangely clarifying.',
            },
            {
              term: 'catch my breath',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Pause briefly until fast breathing slows back to normal.',
              example: 'At the overlook I leaned on the rail to catch my breath and drink cold water.',
            },
            {
              term: 'uncluttered',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Clear of distracting worries and background noise.',
              example: 'Twenty minutes into a brisk walk, my mind feels noticeably uncluttered.',
            },
          ],
        },
        {
          theme: 'The Afterglow & Shift',
          jaTheme: '運動後の爽快感と静けさ',
          items: [
            {
              term: 'pleasantly tired',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Tired in a clean, physical way that brings calm rather than stress.',
              example: 'Swimming leaves me pleasantly tired instead of wired from desk fatigue.',
            },
            {
              term: 'clear-headed',
              pos: 'adj',
              depth: 'core',
              meaning: 'Alert, calm, and free of mental fog.',
              example: 'Even a short morning jog leaves me far more clear-headed for difficult emails.',
            },
            {
              term: 'earned hunger',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A clean, honest appetite that makes simple food taste remarkable.',
              example: 'Coming home from a hike with an earned hunger makes plain rice and eggs taste like a feast.',
            },
            {
              term: 'loosen up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Release tightness in stiff shoulders, hips, or neck.',
              example: 'My upper back finally loosens up after half an hour in the pool.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Before I start, every excuse sounds reasonable: ___; ten minutes in, ___',
          note: 'Captures the classic psychological crossing from reluctance into motion.',
        },
        {
          frame: 'The best part of [exercise] is not the workout itself, but the [hour] afterward when ___',
          note: 'Highlights the quieter emotional and physical payoff.',
        },
      ],
      distinctions: [
        {
          pair: 'sore vs. injured',
          difference:
            'Sore describes normal, dull muscular stiffness after healthy effort that eases with rest; injured means damaged tissue with sharp, persistent, or joint-specific pain that needs care.',
        },
        {
          pair: 'winded vs. exhausted',
          difference:
            'Winded means briefly short of breath after a steep climb or sprint; exhausted means deeply drained of strength across your whole body.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Describe the "before" voice',
          prompt:
            'How do your body and mind actually feel fifteen minutes before you begin (stiff, skeptical, distracted, tempted to skip)?',
        },
        {
          id: 'w2',
          label: 'Locate the turning point',
          prompt:
            'At what exact minute, lap, or mile does awkward effort shift into a steady, bearable rhythm?',
        },
        {
          id: 'w3',
          label: 'Capture the physical "after"',
          prompt:
            'How do your shoulders, breathing, appetite, or mood feel once you shower or step back indoors?',
        },
        {
          id: 'w4',
          label: 'Explain why this form sticks',
          prompt:
            'What makes this specific type of movement fit your temperament better than other workouts you abandoned?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Thirty Minutes in the Pool',
        text:
          'My favorite type of exercise is swimming laps at our neighborhood public pool. Before I go, I almost never feel excited. Packing a towel, walking out in cool air, and stepping into a chilly locker room all make me feel sluggish and tempted to stay home.\n\nThat hesitation disappears after the first five minutes in the water. Because I cannot carry a phone or talk to anyone while swimming, my head grows quiet immediately. I focus only on breathing evenly and counting laps. When I climb out thirty minutes later, my stiff shoulders have loosened up and my thoughts feel clear-headed. I walk home pleasantly tired, hungry for dinner, and always glad I did not skip.',
        craftNote:
          'Traces a clear before-during-after arc using simple, exact sensory observations (chilly locker room, quiet water, looser shoulders).',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Negotiating With Myself Through Mile One',
        text:
          'I am a slow, unremarkable runner, and my relationship with running starts with a petty argument every single time. Fifteen minutes beforehand, I suddenly remember urgent chores: maybe I should wipe the fridge shelves, or answer my cousin\'s message, or check the forecast twice. The inertia of getting off the couch is always harder than the run itself. My only trick is a tiny bargain: put on the shoes, jog for ten minutes, and quit if I still hate it.\n\nThe first mile is invariably stiff and loud in my head. My calves complain, my breathing feels uneven, and every traffic light feels personal. Then, somewhere around minute twelve, my stride settles into an easy cadence and the day\'s small annoyances shrink back to their actual size. Afterward, drinking cold water on the porch while sweat cools on my neck, I feel oddly grateful for a stubborn habit that never fails to reset my mood.',
        craftNote:
          'Brings humor and honesty to the internal bargaining before exercise, mirroring the real shift in rhythm from clunky mile one to calm finish.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'Trading Desk Fatigue for Steep Dirt',
        text:
          'Hours spent at a desk produce a strange, sour kind of tiredness: your body has barely moved, yet your head feels crowded and dull. Before a Saturday trail hike, that indoor heaviness clings to my ankles as I step out of the car into pale morning air. The first steep switchback feels unkind; gravel slips under my boots, my chest tightens, and I wonder briefly why a flat park path would not have done just as well.\n\nHalfway up the ridge, though, the effort turns honest. Pine needles smell sharp in the sun, a steady burn settles into my legs, and attention narrows cleanly to footing, shade, and breath. Abstract worries from the workweek have a hard time surviving a twenty-minute incline.\n\nBack at the trailhead two hours later, untying dusty laces beside a cold thermos of tea, the difference is unmistakable. The static inside my head is gone, replaced by an uncluttered quiet and an earned hunger that makes a bruised apple taste extraordinary. It is the cleanest trade I know: one kind of fatigue exchanged for a much better one.',
        craftNote:
          'Contrasts two distinct kinds of tiredness (stale desk fatigue vs. clean trail fatigue) with crisp physical textures and an unforced concluding insight.',
      },
    ],
  },

  'c02-016': {
    id: 'c02-016',
    intro:
      'Whether you love the feel of playing on a weekend court or the drama of watching from the stands, every sport has its own tempo and unwritten language. Show what actually hooks your eye or keeps you coming back.',
    jaIntro:
      '自分で体を動かしてプレーする楽しさにも、観客として試合の駆け引きを見守る面白さにも、その競技ならではのテンポと魅力があります。あなたを惹きつける瞬間や空気感を具体的に描いてみましょう。',
    styles: ['Conversational', 'Personal', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Pace, Strategy & Momentum',
          jaTheme: '試合の流れと駆け引き',
          items: [
            {
              term: 'turn the tide',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Shift the momentum of a match suddenly in the opposite direction.',
              example: 'One calm defensive stop can turn the tide of an entire fourth quarter.',
            },
            {
              term: 'rally',
              pos: 'noun',
              depth: 'core',
              meaning: 'A long continuous exchange of shots in racket sports or a comeback push.',
              example: 'The crowd held its breath through a twenty-shot rally at match point.',
            },
            {
              term: 'read the play',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Anticipate an opponent\'s next move a split second early.',
              example: 'Great midfielders read the play before the ball even reaches their side of the pitch.',
            },
            {
              term: 'unpredictable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Capable of shifting unexpectedly even in the final minutes.',
              example: 'Baseball stays gripping because a single mistake makes the ninth inning completely unpredictable.',
            },
            {
              term: 'footwork',
              pos: 'noun',
              depth: 'core',
              meaning: 'Quick, balanced movement of the feet that sets up clean control.',
              example: 'What impresses me most in tennis is not brute power, but effortless footwork.',
            },
          ],
        },
        {
          theme: 'The Spectator\'s Experience',
          jaTheme: '観戦の高揚と没入',
          items: [
            {
              term: 'on the edge of my seat',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Leaning forward in tense excitement during a close moment.',
              example: 'Even in a low-scoring soccer match, the last ten minutes can keep you on the edge of your seat.',
            },
            {
              term: 'root for',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Cheer warmly for a team or athlete to succeed.',
              example: 'I usually root for the underdog, especially when the home crowd gets loud.',
            },
            {
              term: 'collective gasp',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The sudden shared intake of breath from a stadium during a near miss.',
              example: 'Nothing matches the collective gasp of twenty thousand fans when a ball clips the crossbar.',
            },
            {
              term: 'unhurried pace',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A slower rhythm that leaves room for conversation between tense bursts.',
              example: 'I love baseball\'s unhurried pace because you can talk with a friend between pitches.',
            },
            {
              term: 'electrifying',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Suddenly thrilling in a way that charges the whole crowd.',
              example: 'A clean baseline pass in the final minute can be electrifying.',
            },
          ],
        },
        {
          theme: 'Playing for the Feel of It',
          jaTheme: 'プレーする純粋な楽しさ',
          items: [
            {
              term: 'pickup game',
              pos: 'noun',
              depth: 'core',
              meaning: 'An informal, friendly match organized on the spot without official teams.',
              example: 'Saturday pickup games at the park welcome anyone who brings sneakers and good humor.',
            },
            {
              term: 'keep score',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Track points formally during a match.',
              example: 'Half the time my brother and I forget to keep score and just chase good rallies.',
            },
            {
              term: 'sweet spot',
              pos: 'noun',
              depth: 'core',
              meaning: 'The exact point on a bat, racket, or paddle where a strike feels clean and solid.',
              example: 'Catching a forehand right on the sweet spot sends a crisp pop up your arm.',
            },
            {
              term: 'effortlessly',
              pos: 'adv',
              depth: 'core',
              meaning: 'With smooth grace that hides the hard training underneath.',
              example: 'Experienced skaters glide effortlessly across rough ice where beginners stiffen up.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'People who do not follow [sport] sometimes think it looks ___, until they notice ___',
          note: 'Invites an outsider inside the subtle craft of the sport.',
        },
        {
          frame: 'I am nowhere near a serious athlete, yet the moment [sound/action] happens, I am hooked.',
          note: 'Grounds amateur enjoyment in one sharp sensory pleasure.',
        },
      ],
      distinctions: [
        {
          pair: 'competitive vs. cutthroat',
          difference:
            'Competitive means playing with healthy focus and wanting to win fairly; cutthroat means aggressive and unforgiving, squeezing all warmth out of the game.',
        },
        {
          pair: 'fan vs. spectator',
          difference:
            'A fan carries emotional loyalty to a team or player across seasons; a spectator simply watches an event with interest or curiosity.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Choose playing, watching, or both',
          prompt:
            'Which single sport draws you in most, and is your main connection on the court/field, in the stands, or on a living-room couch?',
        },
        {
          id: 'w2',
          label: 'Capture its signature tempo',
          prompt:
            'What makes this sport\'s rhythm distinct (long quiet tension, sudden bursts, continuous flow, one-on-one chess)?',
        },
        {
          id: 'w3',
          label: 'Spotlight one unforgettable detail',
          prompt:
            'What small sound, gesture, or strategic move gives you a tiny thrill that casual viewers might overlook?',
        },
        {
          id: 'w4',
          label: 'Name the social backdrop',
          prompt:
            'Who do you usually play with or watch beside, and how does that company color your enjoyment?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Summer Nights at the Ballpark',
        text:
          'My favorite sport to watch is baseball, especially live at a stadium on a warm evening. People who do not follow baseball sometimes complain that it moves too slowly, yet that unhurried pace is exactly what I enjoy. Between pitches, there is plenty of time to share snacks, watch the sunset behind the outfield lights, and talk easily with friends.\n\nAt the same time, the tension can spike in a single second. When the bases are loaded in the eighth inning, the whole stadium goes quiet before the pitcher throws. Hearing the sharp crack of a wooden bat and the sudden roar of the stands never gets old. Baseball mixes calm summer conversation with moments that put everyone on the edge of their seat.',
        craftNote:
          'Addresses a common criticism ("too slowly") head-on and turns it into the heart of the sport\'s appeal.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Serious Amateur Table Tennis',
        text:
          'I enjoy watching professional soccer on weekends, yet the sport I genuinely love playing is humble community-center table tennis. For five dollars an hour, my friend Ken and I get a scuffed blue table, two borrowed paddles, and a steady soundtrack of hollow clicks echoing off gymnasium walls.\n\nWhat hooks me is how quickly a casual game turns surprisingly tactical. You think you are just knocking a tiny plastic ball back and forth, and suddenly you are trying to read spin off your friend\'s wrist while lunging toward a corner shot. Neither of us has graceful form, and we regularly lose track of keeping score because we are too busy laughing at lucky edge-ball saves. Still, once every twenty minutes I catch a return right on the sweet spot, send it skimming low over the net, and feel briefly like a minor genius.',
        craftNote:
          'Captures the playful comedy and unexpected tactical depth of an accessible amateur sport through crisp sound and movement details.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'The Quiet Drama of Clay-Court Tennis',
        text:
          'If I have to pick one sport to watch closely, I always return to five-set tennis on red clay. Faster hard courts reward raw serving power and quick points, whereas clay slows the ball just enough to turn every rally into an open conversation between patience, geometry, and fatigue.\n\nUp close, the sport is built out of small sounds: the dull thud of strings hitting heavy felt, sneakers sliding cleanly across powdered brick, and a hush so complete between points that you can hear a player bouncing the ball three times to steady their pulse. Because tennis allows no teammates to absorb a bad ten minutes, every flicker of doubt or renewed nerve shows plainly in a player\'s shoulders and footwork.\n\nWhen a long rally ends in a soft drop shot that barely clears the net, the collective gasp from the stands feels earned. Watching two athletes think clearly while their legs burn in the fourth hour is less about spectacle than about composure under visible strain.',
        craftNote:
          'Explains a technical preference (red clay over hard court) in plain sensory language, revealing the human psychology underneath athletic skill.',
      },
    ],
  },

  'c02-004': {
    id: 'c02-004',
    intro:
      'Birthdays and New Year invite us to notice time passing, whether through crowded tables, quiet rituals, or deliberate restraint. Show what makes a celebration feel honest to you rather than merely expected.',
    jaIntro:
      '誕生日や年末年始は、にぎやかな集まりでも静かな習慣でも、時間の区切りを実感する節目です。世間の定番ではなく、自分にとってしっくりくる祝い方の温度感を描いてみましょう。',
    styles: ['Personal', 'Conversational', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Marking Time & Thresholds',
          jaTheme: '節目を祝う感覚',
          items: [
            {
              term: 'ring in the new year',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Welcome the turn of the calendar at midnight with friends, family, or ritual.',
              example: 'We prefer to ring in the new year over hot noodles rather than crowded street countdowns.',
            },
            {
              term: 'take stock',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Pause calmly to review what went well and what shifted over the past year.',
              example: 'My birthday morning has become a quiet moment to take stock without making harsh resolutions.',
            },
            {
              term: 'clean slate',
              pos: 'noun',
              depth: 'core',
              meaning: 'A fresh starting point free of past clutter or lingering expectations.',
              example: 'New Year\'s morning always smells slightly like a clean slate, even if nothing magically resets.',
            },
            {
              term: 'milestone',
              pos: 'noun',
              depth: 'core',
              meaning: 'A notable marker along the course of a life or year.',
              example: 'Turning thirty felt less dramatic than I expected, more like a quiet milestone than a cliff.',
            },
            {
              term: 'turn the page',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Close one chapter gently and step into the next.',
              example: 'Cleaning out one desk drawer on December 31 helps me turn the page cleanly.',
            },
          ],
        },
        {
          theme: 'Gatherings & Small Traditions',
          jaTheme: '集まりとささやかな恒例',
          items: [
            {
              term: 'close-knit',
              pos: 'adj',
              depth: 'core',
              meaning: 'Warmly bonded through steady trust and shared history.',
              example: 'A close-knit table of four beats a loud restaurant reservation every time.',
            },
            {
              term: 'toast to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Raise glasses warmly to honor a person, memory, or coming year.',
              example: 'We toasted to ordinary health and fewer rushed Mondays.',
            },
            {
              term: 'homemade',
              pos: 'adj',
              depth: 'core',
              meaning: 'Prepared carefully at home rather than store-bought.',
              example: 'My sister still bakes a slightly crooked homemade lemon cake for my birthday.',
            },
            {
              term: 'keep up a tradition',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Continue a small recurring custom across the years.',
              example: 'Even living in different cities, we keep up a tradition of calling at midnight.',
            },
            {
              term: 'unforced',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Relaxed and sincere, free of awkward obligation or performance.',
              example: 'The best gatherings feel unforced, where nobody feels pressured to stay past eleven.',
            },
          ],
        },
        {
          theme: 'Quiet Presence Over Spectacle',
          jaTheme: '派手さより静かな祝い方',
          items: [
            {
              term: 'understated',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Modest, calm, and tasteful without loud display.',
              example: 'As I get older, I prefer understated birthdays centered on good food and unhurried talk.',
            },
            {
              term: 'skip the fanfare',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Leave out noisy publicity, elaborate surprises, or formal fuss.',
              example: 'I asked my coworkers to skip the fanfare and just share coffee cake in the break room.',
            },
            {
              term: 'linger',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Stay comfortably at a table or porch long after the plates are cleared.',
              example: 'We lingered over warm tea until two in the morning trading stories from college.',
            },
            {
              term: 'warmly',
              pos: 'adv',
              depth: 'core',
              meaning: 'With sincere affection and quiet ease.',
              example: 'Neighbors greet each other warmly on New Year\'s morning walks.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When I was younger, celebrating meant ___; these days, I would far rather ___',
          note: 'Shows how your taste in celebration matured naturally over time.',
        },
        {
          frame: 'Our favorite New Year [or birthday] custom is small enough that ___',
          note: 'Highlights intimacy and concrete sensory detail over generic party language.',
        },
      ],
      distinctions: [
        {
          pair: 'celebrate vs. mark',
          difference:
            'Celebrate carries festive joy and explicit honoring; mark is quieter and broader, fitting reflective rituals (like taking a solo walk to mark a birthday or an anniversary).',
        },
        {
          pair: 'festive vs. loud',
          difference:
            'Festive describes warm seasonal cheer (candles, spice, laughter); loud simply describes volume, which can sometimes feel draining rather than celebratory.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Anchor the physical scene',
          prompt:
            'Choose either your birthday or New Year: picture the exact room, table, or street where your favorite celebration happens, noting light, food smells, and ambient sounds.',
        },
        {
          id: 'w2',
          label: 'Name one recurring gesture',
          prompt:
            'What small concrete detail (a specific dish, handwritten card, midnight walk, or clean desk drawer) makes the day feel genuinely marked?',
        },
        {
          id: 'w3',
          label: 'Contrast spectacle with comfort',
          prompt:
            'What noisy or obligatory holiday custom do you happily skip so the evening actually belongs to you?',
        },
        {
          id: 'w4',
          label: 'Close on the mood left behind',
          prompt:
            'When the dishes are stacked or the new morning dawns, what quiet feeling lingers afterward?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'A Small Table for My Birthday',
        text:
          'I have never enjoyed large birthday parties or surprise dinners at loud restaurants. My favorite way to celebrate my birthday is cooking a relaxed meal at home with two or three close friends. I usually take the afternoon off work so I can shop for fresh ingredients without hurrying.\n\nWe sit around my wooden kitchen table with warm dishes, candlelight, and music playing softly in the background. Nobody feels pressured to dress up or give big speeches. After dinner, we share a small bakery cake, pour hot tea, and linger over stories until late. Keeping the evening simple and understated lets me actually hear the people I love and feel grateful for another year.',
        craftNote:
          'Builds warmth through simple spatial cues (wooden kitchen table, candlelight, bakery cake) rather than telling the reader the dinner was "amazing."',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Skipping the Countdown for Warm Noodles',
        text:
          'Every December, commercials make New Year\'s Eve look like an obligation to wear glittery shoes in freezing rain while yelling down from ten. I tried that exactly twice in my early twenties and mostly remember losing a glove and waiting an hour for a cab. These days, my ideal New Year\'s Eve skips the fanfare completely.\n\nAround five in the afternoon, I tidy one cluttered corner of my apartment, open the windows for five minutes of crisp winter air, and put a pot of broth on the stove. Usually my brother or a neighbor drops by in thick wool socks. We eat hot soba noodles, laugh at our worst cooking mistakes from the past twelve months, and make zero dramatic resolutions. When midnight passes, we clink tea mugs, step onto the balcony to hear distant bells, and wake up on January 1 rested enough to enjoy the quiet streets.',
        craftNote:
          'Contrasts flashy holiday expectations with a funny, grounded domestic ritual using crisp sensory anchors (thick wool socks, winter air, distant bells).',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'How Celebrations Shrink Into Truth',
        text:
          'Looking back across a decade of birthdays, I am struck by how steadily the circle of noise has narrowed while the warmth inside it has deepened. In childhood, a birthday was a bright stage built from paper hats, gift wrap, and loud wishes. In early adulthood, it briefly became a checklist of restaurants and group photos that looked livelier afterward than they felt in the room.\n\nNow my favorite way to mark the date begins before anyone else texts. I walk out early into morning light, buy an almond pastry from the corner baker, and sit by the river with a notebook to take stock of the year just finished. Not a ledger of achievements, only small honest notes: who showed up kindly, what worried me needlessly, what ordinary skill improved.\n\nLater, dinner with my partner and a handwritten note tucked beside my plate are plenty. Perhaps celebration matures the same way friendship does: less confetti, more room to notice that we are still here, healthy enough to share a table and turn the page unhurriedly.',
        craftNote:
          'Traces an understated arc across three life stages, letting concrete details (paper hats, almond pastry, river bench) carry the reflection.',
      },
    ],
  },

  'c02-010': {
    id: 'c02-010',
    intro:
      'Weather quietly edits how we walk, dress, cook, and notice the street outside our window. Describe the season and sky that suit your temperament best, letting physical details do the persuading.',
    jaIntro:
      '季節や天気は、私たちの歩く速さや服装、食べたくなるもの、街の見え方まで静かに変えていきます。自分の気質にいちばん馴染む季節と空模様を、五感の手触りから描いてみましょう。',
    styles: ['Descriptive', 'Personal', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Temperature, Air & Light',
          jaTheme: '気温・空気・光の手触り',
          items: [
            {
              term: 'overcast',
              pos: 'adj',
              depth: 'core',
              meaning: 'Covered in an even, soft layer of gray cloud without harsh glare.',
              example: 'I secretly love mild overcast afternoons because colors in the park look richer.',
            },
            {
              term: 'brisk',
              pos: 'adj',
              depth: 'core',
              meaning: 'Cool and energizing in a way that makes walking feel refreshing.',
              example: 'October mornings turn brisk enough for a scarf without stinging your cheeks.',
            },
            {
              term: 'drizzle',
              pos: 'noun',
              depth: 'core',
              meaning: 'Fine, light rain falling steadily like mist.',
              example: 'A gentle drizzle keeps the sidewalks gleaming without forcing everyone indoors.',
            },
            {
              term: 'glare',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Harsh, blinding brightness from midday summer sun or wet pavement.',
              example: 'By late August, I am always ready to trade summer glare for softer skies.',
            },
            {
              term: 'damp chill',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Cold moisture in the air that creeps right through thin sleeves.',
              example: 'Even when March looks sunny, a damp chill still hangs in the shade.',
            },
          ],
        },
        {
          theme: 'Weather Moods & Daily Rhythm',
          jaTheme: '天気が変える暮らしのリズム',
          items: [
            {
              term: 'bundle up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Put on warm layers like coats, scarves, and gloves before going out.',
              example: 'I enjoy bundling up for a cold walk when I know hot soup is waiting at home.',
            },
            {
              term: 'cooped up',
              pos: 'adj',
              depth: 'core',
              meaning: 'Restless from staying indoors too long in cramped air.',
              example: 'Three days of heavy rain leave everyone in our apartment feeling slightly cooped up.',
            },
            {
              term: 'break through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Appear suddenly through heavy cloud or winter fog.',
              example: 'When pale sun breaks through after a storm, the whole street smells washed clean.',
            },
            {
              term: 'tuck indoors',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Settle warmly inside a room while weather patters outside.',
              example: 'Steady Sunday rain gives me polite permission to tuck indoors with a thick novel.',
            },
            {
              term: 'layer up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Wear light removable clothing pieces as temperatures shift through the day.',
              example: 'Autumn is ideal because you can layer up in the morning and shed a sweater at noon.',
            },
          ],
        },
        {
          theme: 'Seasonal Shifts & Scents',
          jaTheme: '季節の変わり目と香り',
          items: [
            {
              term: 'woodsmoke',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The warm, earthy scent of burning wood drifting in cool evening air.',
              example: 'One faint trace of woodsmoke in November immediately brings back childhood walks.',
            },
            {
              term: 'petrichor',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The clean, earthy smell rising when rain lands on dry warm soil or stone.',
              example: 'Opening the porch door to summer petrichor beats any scented candle.',
            },
            {
              term: 'turn',
              pos: 'verb',
              depth: 'core',
              meaning: 'Shift noticeably in leaf color or air temperature as seasons change.',
              example: 'When the ginkgo trees begin to turn, the avenue glows yellow even on gray days.',
            },
            {
              term: 'sharply',
              pos: 'adv',
              depth: 'core',
              meaning: 'Clearly and unmistakably, especially in coolness or scent.',
              example: 'The evening temperature drops sharply once the sun clears the rooftops.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Everyone praises [bright/popular weather], yet I feel most myself when the sky turns ___',
          note: 'Opens with an authentic personal preference rather than a postcard cliché.',
        },
        {
          frame: 'You can always tell [season] has truly arrived the morning you notice ___',
          note: 'Anchors an entire season in one concrete sensory threshold.',
        },
      ],
      distinctions: [
        {
          pair: 'crisp vs. frigid',
          difference:
            'Crisp describes pleasant, invigorating coolness with dry air; frigid describes punishing, bitter cold that makes staying outdoors uncomfortable.',
        },
        {
          pair: 'humid vs. muggy',
          difference:
            'Humid is a neutral meteorological measure of moisture in the air; muggy captures the heavy, sticky discomfort of warm, airless humidity.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Anchor three senses of the season',
          prompt:
            'Name your favorite season and weather, then jot one exact detail each for air/skin feel, light/color, and smell or sound.',
        },
        {
          id: 'w2',
          label: 'Spot one tiny threshold cue',
          prompt:
            'What small street or home detail signals that this season has actually arrived (dry leaves against a curb, mist on a windowpane, jacket cuffs pulled down)?',
        },
        {
          id: 'w3',
          label: 'Show how it changes your habits',
          prompt:
            'What do you walk toward, cook, wear, or slow down for specifically in this weather?',
        },
        {
          id: 'w4',
          label: 'Draft an opening sensory line',
          prompt:
            'Write one first sentence that puts the reader straight into that sky or temperature without starting with "My favorite season is..."',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Why Autumn Fits Me Best',
        text:
          'Autumn is easily my favorite season, especially those bright, cool weeks in October when the humidity finally leaves the air. After a sticky summer, stepping outside into a brisk morning feels like waking up with fresh energy. I love being able to wear a light jacket and walk three miles without sweating or shivering.\n\nMy favorite kind of weather is a clear sky with thin white clouds and a gentle breeze. On those afternoons, the neighborhood park smells faintly of dry leaves and roasted chestnuts from the corner stand. Even ordinary errands feel pleasant when the sun is warm on your shoulders and the shade stays cool. Autumn never asks you to fight the weather; it simply invites you outside.',
        craftNote:
          'Grounds a classic preference (autumn) in concrete physical comfort and neighborhood scents rather than generic praise.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'In Defense of Steady Rainy Weekends',
        text:
          'Whenever I tell friends that my favorite weather is a slow, gray Saturday drizzle, they look at me as if I also enjoy delayed trains. Clearly I appreciate a sunny spring afternoon as much as anyone, yet cloudless weekends come with subtle pressure. You feel slightly guilty if you are not hiking, picnicking, or making the most of the blue sky.\n\nA steady autumn rain lifts all of that guilt in five minutes. Suddenly staying indoors in a worn sweater is not laziness; it is plain common sense. I love the soft drumming on the window awning, the dark sheen on the street below, and the excuse to simmer tomato soup for two hours while catching up on a stack of magazines. Even stepping out under a wide umbrella to pick up groceries feels oddly peaceful, as if the rain tucked the whole city under one quiet roof.',
        craftNote:
          'Defends an unexpected preference with playful wit and cozy sensory precision (window awning, dark sheen on pavement, simmering soup).',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'The Restless Edge of Early Spring',
        text:
          'You can tell early spring has arrived in a coastal town not by the calendar, but by the smell of wet sidewalk chalk and thawed soil after a cold shower. Late March is my favorite season precisely because it refuses to be tidy. One hour brings bright, pale wind that snaps wet shirts on balcony lines; twenty minutes later, slate clouds roll in off the bay and drop a brief chill across your collar.\n\nThat unsettled weather sharpens everything you look at. Magnolia buds swell overnight on dark branches, damp cedar fences darken to espresso brown, and ordinary passersby suddenly pause on footbridges just to face five minutes of warm sun breaking through. Even indoors, daylight hangs around half an hour longer each week, shifting the quiet geometry of shadows across the kitchen wall before dinner.\n\nSummer can feel heavy and winter overly sealed behind double glass, yet early spring keeps the window cracked just wide enough to smell cedar, salt air, and wet stone, reminding you that nothing stays fixed for long.',
        craftNote:
          'Captures an exact transitional micro-season through vivid color, wind, and light details, ending on an understated resonant line.',
      },
    ],
  },

  'c02-012': {
    id: 'c02-012',
    intro:
      'Favorite clothes are rarely the trendiest items in a closet; they are the pieces that move easily with your body and quietly borrow memories from the places you wore them. Observe one trusted outfit or garment up close.',
    jaIntro:
      'お気に入りの服は、いちばん流行の服ではなく、体にすっと馴染み、着て出かけた場所の記憶を静かに宿している一着かもしれません。生地の手触りや着心地、出番になる場面を観察してみましょう。',
    styles: ['Descriptive', 'Personal', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Fabric, Fit & Wear',
          jaTheme: '生地・フィット感・経年変化',
          items: [
            {
              term: 'broken in',
              pos: 'adj',
              depth: 'core',
              meaning: 'Softened and shaped comfortably to your body through steady wear.',
              example: 'It took two winters for these leather boots to feel properly broken in.',
            },
            {
              term: 'drape',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Hang smoothly and naturally in soft folds over the shoulders or frame.',
              example: 'Heavy cotton shirts drape far more cleanly than thin synthetic ones.',
            },
            {
              term: 'frayed',
              pos: 'adj',
              depth: 'core',
              meaning: 'Slightly worn along cuffs, hems, or pocket edges where threads loosen.',
              example: 'The cuffs are slightly frayed now, yet I cannot bring myself to retire that jacket.',
            },
            {
              term: 'breathable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Allowing air to pass easily so fabric stays cool and comfortable.',
              example: 'A breathable linen shirt saves me on humid July commutes.',
            },
            {
              term: 'weighty',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Having reassuring, substantial thickness that feels durable and calm.',
              example: 'I love the weighty feel of a dense wool cardigan on chilly mornings.',
            },
          ],
        },
        {
          theme: 'Ease & Confidence',
          jaTheme: '着心地と気分の変化',
          items: [
            {
              term: 'reach for',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Choose automatically from the closet without overthinking.',
              example: 'Whenever I have a nervous presentation, I reach for my dark navy blazer.',
            },
            {
              term: 'put-together',
              pos: 'adj',
              depth: 'core',
              meaning: 'Looking neat, calm, and intentional without appearing stiff.',
              example: 'Clean trousers and a crisp sweater make me feel put-together in under two minutes.',
            },
            {
              term: 'fussy',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Needing constant adjusting, ironing, or careful babying while worn.',
              example: 'I stopped buying fussy collars that wrinkle the second I sit on a train.',
            },
            {
              term: 'feel like myself',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Feel natural, grounded, and unselfconscious in what you wear.',
              example: 'That faded denim overshirt is the piece that always makes me feel like myself.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'In an understated way without flashy logos or loud color.',
              example: 'Good stitching holds up quietly through hundreds of washes.',
            },
          ],
        },
        {
          theme: 'Occasions & Personal Uniform',
          jaTheme: '定番の装いと似合う場面',
          items: [
            {
              term: 'dress up or down',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Style the same piece for either formal settings or relaxed errands.',
              example: 'A plain charcoal knit is easy to dress up or down depending on your shoes.',
            },
            {
              term: 'go-to',
              pos: 'adj',
              depth: 'core',
              meaning: 'Trusted first choice relied on again and again.',
              example: 'That olive trench coat has been my go-to travel layer for five years.',
            },
            {
              term: 'deep pockets',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Generous pockets that actually hold keys, phone, and a small notebook securely.',
              example: 'Half the reason I adore this coat is its deep pockets lined in brushed flannel.',
            },
            {
              term: 'personal uniform',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A simple, repeatable set of garments that suits your real daily life.',
              example: 'Finding a personal uniform cut ten minutes of morning indecision out of my week.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I own newer clothes, yet whenever [situation] comes up, my hand goes straight to ___',
          note: 'Contrasts fresh purchases against genuine lived attachment.',
        },
        {
          frame: 'What sets [garment] apart is not how it looks on a hanger, but how ___',
          note: 'Redirects focus from fashion display to lived texture and movement.',
        },
      ],
      distinctions: [
        {
          pair: 'well-worn vs. shabby',
          difference:
            'Well-worn signals cherished durability, softened texture, and care (mended buttons, clean seams); shabby implies neglect, stains, or falling apart.',
        },
        {
          pair: 'comfortable vs. sloppy',
          difference:
            'Comfortable describes ease of movement and gentle fabric that still fits cleanly; sloppy suggests careless, ill-fitting neglect.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Inspect the texture and weight',
          prompt:
            'Pick one specific piece or outfit and note three physical details: fabric feel, color/fading, and hardware or stitching (buttons, cuffs, pockets, collar).',
        },
        {
          id: 'w2',
          label: 'Notice one mark of history',
          prompt:
            'What tiny sign of wear (a replaced button, softened elbow, slight sun fade) proves this piece has actually lived with you?',
        },
        {
          id: 'w3',
          label: 'Map its favorite occasions',
          prompt:
            'When do you instinctively pull it off the hook (travel days, chilly cafes, first meetings, long walks)?',
        },
        {
          id: 'w4',
          label: 'Name how it shifts your posture',
          prompt:
            'Once you put it on, how does it change how you move through the room or feel in your own skin?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'My Dark Navy Cardigan',
        text:
          'My favorite piece of clothing is a thick dark navy wool cardigan I bought four winters ago. It has wooden buttons, two deep pockets, and a slightly loose fit that layers smoothly over any cotton shirt. Even though it is plain, the weighty knit always makes me look neat and put-together.\n\nI reach for it almost constantly between October and April. I wear it on chilly mornings at my desk, on long train rides where the air conditioning feels too cold, and at relaxed weekend cafes with friends. It is warm without feeling stiff, and easy to dress up or down. Whenever I pack a suitcase for a short trip, that navy cardigan goes inside first because wearing it immediately makes unfamiliar places feel more comfortable.',
        craftNote:
          'Uses concrete garment specifics (wooden buttons, deep pockets, weighty knit) to explain both practical usefulness and quiet emotional comfort.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'The Linen Shirt That Saves Bad Mornings',
        text:
          'Everyone has those stubborn mornings when five different outfits somehow feel wrong before eight a.m. My rescue piece for days like that is a washed pale-blue linen button-down that I picked up secondhand for eighteen dollars. On a hanger it looks slightly wrinkled and completely ordinary, yet the second I roll up the sleeves, it does its job without any fuss.\n\nWhat makes it my go-to shirt is that it never asks me to hold my posture stiffly. The fabric is breathable in warm weather, layers cleanly under a vest in autumn, and gets softer every single time it comes out of the wash. I wear it to casual client meetings, Sunday bookstores, and backyard dinners alike. Friends tease me that half my photos from the last three years feature the exact same blue collar, and honestly, I take that as proof of a wise investment.',
        craftNote:
          'Conversational opening draws the reader straight into a shared morning frustration before spotlighting a humble secondhand favorite.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'Eight Winters in Olive Canvas',
        text:
          'Hanging on the hallway peg by its worn cotton loop is an olive canvas field jacket I have owned for eight years. When it was new, the fabric stood up almost on its own, stiff and dark green like a folded tent. Seasons of drizzle, bus seats, and grocery bags slung across one shoulder have softened it into something closer to heavy flannel. The brass zipper now slides with a clean metallic hush, and the right pocket still bears a faint ring from an old tin of mints.\n\nI reach for this jacket whenever a day feels undecided: crisp October errands, late airport runs, or chilly walks beside the harbor when wind cuts off the water. Its deep pockets carry gloves, transit card, and a pocket notebook so cleanly that I can leave my bag at home.\n\nLast fall, when a seam frayed near the cuff, I had a neighborhood tailor patch it in matching thread instead of shopping for a replacement. Clothes rarely earn loyalty, yet well-worn cloth can hold the shape of your elbows and the weather of half a decade.',
        craftNote:
          'Treats a garment as a quiet physical archive, moving from raw material details (brass zipper, pocket ring, tailor patch) to understated reflection.',
      },
    ],
  },

  'c02-014': {
    id: 'c02-014',
    intro:
      'Animals bring an honest, wordless presence into our spaces, governed by curiosity, habit, and small unmistakable quirks. Paint a close portrait of a pet you know, an animal you hope to share a home with, or a wild creature you love watching.',
    jaIntro:
      '動物たちは言葉を使わないぶん、小さな仕草や頑固な癖、まっすぐな視線で不思議な安心感や笑いをもたらしてくれます。身近なペットや憧れの動物、あるいは街角で見かける生き物の姿を細やかに描いてみましょう。',
    styles: ['Descriptive', 'Personal', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'Movement, Posture & Quirks',
          jaTheme: 'しぐさ・姿勢・小さな癖',
          items: [
            {
              term: 'curl up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Tuck limbs tightly into a warm, rounded ball to sleep or rest.',
              example: 'Every afternoon at three, the cat curls up in the single patch of sun on the rug.',
            },
            {
              term: 'perk up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Suddenly lift ears or posture in bright alertness at a sound.',
              example: 'His ears perk up the instant anyone touches the closet door where the leash hangs.',
            },
            {
              term: 'sidelong glance',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A sharp, cautious or curious look cast from the corner of the eye.',
              example: 'The crow tilted its head and gave my sandwich wrapper a quick sidelong glance.',
            },
            {
              term: 'unbothered',
              pos: 'adj',
              depth: 'core',
              meaning: 'Calmly indifferent to noise, schedules, or human urgency.',
              example: 'Our senior beagle remains completely unbothered by vacuum cleaners and doorbells alike.',
            },
            {
              term: 'nimble',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Light, quick, and exact in balance and footwork.',
              example: 'Even on a narrow brick fence, neighborhood stray cats look effortlessly nimble.',
            },
          ],
        },
        {
          theme: 'Companionship Without Words',
          jaTheme: '言葉のない寄り添い',
          items: [
            {
              term: 'gentle presence',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Quiet, steady company that comforts a room simply by being there.',
              example: 'Having a dog asleep near my desk adds a gentle presence to long solo workdays.',
            },
            {
              term: 'keep someone company',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Stay calmly nearby so a room feels warm and shared.',
              example: 'Whenever I cook late, she sits neatly on the kitchen mat just to keep me company.',
            },
            {
              term: 'wordless',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Communicated cleanly through posture, eyes, or warmth without speech.',
              example: 'A heavy chin resting on your knee offers a kind of wordless reassurance.',
            },
            {
              term: 'greet at the door',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Meet someone warmly the moment they walk into the home.',
              example: 'Nothing improves a rough commute faster than a wagging hound greeting you at the door.',
            },
            {
              term: 'steadfast',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Quietly faithful and steady through ordinary and difficult days.',
              example: 'Old shelter dogs often turn out to be the most steadfast companions.',
            },
          ],
        },
        {
          theme: 'Temperament & Care',
          jaTheme: '気質と世話の日々',
          items: [
            {
              term: 'opinionated',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Having clear, comic, unbudging preferences about meals, beds, or routines.',
              example: 'Our rescued tabby is deeply opinionated about closed bedroom doors.',
            },
            {
              term: 'set in their ways',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Fond of strict, predictable daily habits that cannot be rushed.',
              example: 'At twelve years old, the dog is firmly set in his ways about evening walk routes.',
            },
            {
              term: 'look after',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Care responsibly for an animal\'s health, feeding, and comfort.',
              example: 'I want to adopt a dog once my schedule leaves enough steady hours to look after one properly.',
            },
            {
              term: 'solemnly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'With comic seriousness far grander than the moment deserves.',
              example: 'She sat solemnly on the grocery bag as if inspecting every carrot for quality.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'You can tell everything about [animal]\'s personality by watching how it handles ___',
          note: 'Replaces abstract adjectives ("cute", "smart") with revealing behavior.',
        },
        {
          frame: 'Living with [or watching] [animal] quietly reminds me that ___',
          note: 'Connects physical observation to a warm human takeaway without sentimentality.',
        },
      ],
      distinctions: [
        {
          pair: 'aloof vs. hostile',
          difference:
            'Aloof describes cool, independent distance (like a cat choosing the far end of the sofa); hostile implies active aggression or threat.',
        },
        {
          pair: 'loyal vs. clingy',
          difference:
            'Loyal suggests steady trust and affection with healthy comfort; clingy implies anxious dependence that hates being left alone even briefly.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Zoom in on three physical details',
          prompt:
            'Describe your chosen animal through sight, touch, and sound (fur texture, nail clicks on wood, ear twitches, wing beat, breath).',
        },
        {
          id: 'w2',
          label: 'Capture one unmistakable habit',
          prompt:
            'What funny, stubborn, or tender small behavior makes this creature completely recognizable?',
        },
        {
          id: 'w3',
          label: 'Place them in a specific spot',
          prompt:
            'Where do you picture this animal most vividly (sunny rug square, garden gate, phone wire in winter rain)?',
        },
        {
          id: 'w4',
          label: 'Note how they change your pace',
          prompt:
            'What does watching or caring for this animal quietly add to an ordinary day?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Barnaby at the Front Gate',
        text:
          'I cannot keep a pet in my current apartment, so my favorite animal is Barnaby, my neighbor\'s twelve-year-old golden retriever. His muzzle has turned almost completely white, and he walks at a slow, unhurried pace down our street twice a day. Whenever he hears my gate latch click, his thick tail gives three steady thumps against the wooden porch.\n\nBarnaby is not a noisy or jumping dog. He simply leans his warm shoulder gently against my knee until I scratch behind his soft ears. Talking to him for two minutes before work always softens my morning. One day, when I move into a ground-floor place with more time, I hope to adopt an older rescue dog with that exact same calm, gentle presence.',
        craftNote:
          'Makes an accessible piece memorable by naming real physical details (white muzzle, three tail thumps, leaning against a knee).',
      },
      {
        depth: 'Developing',
        angle: 'Humorous',
        title: 'Supervised by a Ten-Pound Rescue Cat',
        text:
          'Three years ago I adopted a small gray tabby named Miso, imagining a sweet, grateful pet who would curl up neatly in a wicker basket. Instead, I gained an intensely opinionated roommate who refuses to pay rent and inspects my daily choices with cool skepticism. The expensive plush bed I bought her remains untouched; meanwhile, a crushed cardboard box from last month\'s paper towels is treated like royal property.\n\nMiso\'s favorite hobby is supervising. Whenever I unpack groceries, she sits solemnly on the counter edge, sniffing each bunch of spinach as if checking for contraband. During video calls, she waits until I am explaining something serious, then steps directly onto the warm keyboard to offer her tail to my coworkers. She is aloof right up until a cold evening arrives, when she quietly claims my lap and purrs like a tiny diesel engine. Clearly, I am the one who has been trained.',
        craftNote:
          'Delivers crisp comic timing through contrast (expensive bed vs. cardboard box, serious meeting vs. warm keyboard) while letting genuine affection shine through.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'Watching Winter Crows',
        text:
          'Most people pick dogs or cats when asked for a favorite animal, yet the creatures I watch most closely are the wild crows along my walk to the station. Up close, their feathers are never flat black; under pale winter light, their shoulders flash dark purple and slate blue like oil on damp pavement. They drop onto metal lampposts with a nimble clap of wings, fold tightly against the wind, and study pedestrians with bright, calculating sidelong glances.\n\nLast November, I stopped beside a grocery parking lot to watch one drop a hard walnut straight onto the crosswalk, wait patiently on a curb rail until two sedans rolled over it, and then hop down calmly at the red light to collect the cracked meat. There was nothing frantic in the sequence, only sharp memory and clean timing.\n\nPets give us warmth and loyalty, which are precious gifts. Crows offer a colder, bracing pleasure: the reminder that an entire sharp intelligence lives alongside our streets, completely unbothered by whether we notice it.',
        craftNote:
          'Expands the prompt unexpectedly to urban wildlife, anchoring intellectual admiration in one razor-sharp witnessed scene (the walnut on the crosswalk).',
      },
    ],
  },

  'c02-020': {
    id: 'c02-020',
    intro:
      'A simple pleasure asks almost nothing from your budget or calendar, yet it can lift an ordinary afternoon completely out of gray autopilot. Name one modest treat you guard for yourself and show what makes it feel so good.',
    jaIntro:
      '大きな出費や特別な旅行ではなく、日常のすき間にそっと差し込む「ささやかなご褒美」は、平日の景色をふっと明るくしてくれます。自分が大切にしている小さな楽しみを、五感ごと丁寧に味わうように描いてみましょう。',
    styles: ['Personal', 'Descriptive', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Small Indulgences & Timing',
          jaTheme: '小さなご褒美とタイミング',
          items: [
            {
              term: 'treat myself to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Give yourself a modest, enjoyable pleasure on purpose.',
              example: 'On payday Fridays, I treat myself to a warm loaf from the neighborhood bakery.',
            },
            {
              term: 'save for',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Keep a small pleasure rare enough that it still feels special.',
              example: 'I save my favorite dark-roast beans for unhurried weekend mornings.',
            },
            {
              term: 'midweek lift',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A small bright spot placed intentionally in the middle of a long week.',
              example: 'Buying fresh cut daisies on Wednesday gives the kitchen a quiet midweek lift.',
            },
            {
              term: 'modest',
              pos: 'adj',
              depth: 'core',
              meaning: 'Simple, affordable, and free of extravagance.',
              example: 'The best rituals are modest enough to repeat without second thoughts.',
            },
            {
              term: 'indulge in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Allow yourself to enjoy something pleasing without guilt or haste.',
              example: 'Once a month I indulge in an afternoon movie all by myself.',
            },
          ],
        },
        {
          theme: 'Sensory Richness of the Ordinary',
          jaTheme: '日常に宿る五感の豊かさ',
          items: [
            {
              term: 'crisp crust',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A golden, crackling outer bread layer still warm from the oven.',
              example: 'Tearing off the crisp crust while the loaf is still warm barely needs butter.',
            },
            {
              term: 'aromatic',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Releasing a rich, distinct, comforting fragrance.',
              example: 'Crushing two green cardamom pods makes plain coffee immediately aromatic.',
            },
            {
              term: 'unhurriedly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'With slow attention that lets flavor, warmth, or stillness register.',
              example: 'Eating an orange unhurriedly by a sunny window feels surprisingly restorative.',
            },
            {
              term: 'texture',
              pos: 'noun',
              depth: 'core',
              meaning: 'The physical feel of paper, fabric, food, or light.',
              example: 'I still prefer reading paper magazines for the matte texture of thick pages.',
            },
            {
              term: 'steaming',
              pos: 'adj',
              depth: 'core',
              meaning: 'Hot enough to send visible curls of warm vapor into cool air.',
              example: 'Wrapping cold fingers around a steaming mug on the porch slows my pulse right down.',
            },
          ],
        },
        {
          theme: 'Permission Without Guilt',
          jaTheme: '気負わず楽しむ余白',
          items: [
            {
              term: 'quiet luxury',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Deep everyday comfort that feels rich without costing a fortune or showing off.',
              example: 'Fresh line-dried sheets on a warm night are my idea of quiet luxury.',
            },
            {
              term: 'no occasion needed',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Enjoyed purely because today is ordinary, without waiting for a holiday.',
              example: 'Using the good ceramic bowl on a Tuesday needs no occasion at all.',
            },
            {
              term: 'unapologetically',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Openly and comfortably without feeling silly or defensive.',
              example: 'I unapologetically spend fifteen minutes picking the ripest peaches at the stand.',
            },
            {
              term: 'brighten',
              pos: 'verb',
              depth: 'core',
              meaning: 'Lift the mood of a tiring day or dull afternoon.',
              example: 'Even ten minutes in a quiet used bookshop can brighten a gray Thursday.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'It costs less than [small amount] and takes barely [time], yet [simple pleasure] never fails to ___',
          note: 'Highlights the disproportion between tiny cost and deep satisfaction.',
        },
        {
          frame: 'The rule that keeps [pleasure] special is simple: I only do it when ___',
          note: 'Shows how deliberate timing turns an ordinary item into a real ritual.',
        },
      ],
      distinctions: [
        {
          pair: 'indulge in vs. splurge on',
          difference:
            'Indulge in focuses on savoring pleasure without guilt (which can be free or inexpensive, like a long bath); splurge on specifically means spending noticeably more money than usual.',
        },
        {
          pair: 'simple pleasure vs. luxury',
          difference:
            'A simple pleasure is accessible, small, and grounded in attention; a luxury implies high cost, rarity, or pampering.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Choose one modest ritual',
          prompt:
            'Pick a small treat that costs little or nothing (fresh bakery bread, solo weekday cinema, fragrant tea, warm line-dried towels, slow vinyl record).',
        },
        {
          id: 'w2',
          label: 'Capture its exact sensory steps',
          prompt:
            'What do your hands, nose, eyes, or ears experience in the first sixty seconds of this treat?',
        },
        {
          id: 'w3',
          label: 'Name the trigger moment',
          prompt:
            'When do you reach for it (Friday afternoon after deadlines, snow days, rare weekday off), and why does timing matter?',
        },
        {
          id: 'w4',
          label: 'Guard what keeps it special',
          prompt:
            'Why does this small habit stay brighter than bigger, pricier rewards?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Warm Bread on Friday Afternoon',
        text:
          'A simple pleasure I indulge in almost every Friday is stopping by a small bakery near my bus stop to buy a loaf of warm country bread. The baker pulls a fresh batch out of the oven right around four-thirty, so the paper bag feels hot against my palm on the walk home.\n\nAs soon as I step inside my kitchen, I do not wait for dinner. I tear off the crisp crust at the end, spread a thin layer of salted butter over the steaming crumb, and eat it standing beside the counter. It costs only five dollars and takes five minutes, yet that first crunchy bite marks the end of the workweek better than any fancy meal.',
        craftNote:
          'Stays tightly focused on one concrete ritual from bus stop to kitchen counter, turning five dollars into palpable warmth.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'A Quiet Tuesday Matinee Alone',
        text:
          'Whenever I manage to take a random Tuesday or Wednesday off work, I treat myself to a simple pleasure that feels almost rebelliously peaceful: an early afternoon movie completely by myself. I am not talking about loud weekend premieres where every seat is full and phones glow in the front row. I mean a two o\'clock screening at an older neighborhood theater with maybe nine other people scattered across the velvet seats, mostly retirees and fellow daydreamers.\n\nI buy a small bag of plain salted popcorn, pick a seat dead center, and slip my phone into airplane mode before the previews even roll. There is a strange, modest luxury in stepping out of bright daylight into a dark room for two hours while the rest of the city answers emails. Walking back onto the sidewalk at four-thirty, slightly blinking in the afternoon sun, makes an ordinary weekday feel like a miniature vacation.',
        craftNote:
          'Uses warm conversational pacing and vivid theater specifics (velvet seats, blinking in afternoon sun) to celebrate solo leisure.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'Crushed Cardamom on Snow Days',
        text:
          'My favorite simple pleasure lives inside a small glass jar on the second kitchen shelf, saved strictly for mornings when rain lashes the fire escape or cold wind rattles the panes. On ordinary days I brew plain coffee half asleep and drink it beside my bag. On harsh mornings, I set my alarm ten minutes early and split two pale green cardamom pods under the flat side of a chef\'s knife.\n\nThe tiny black seeds release a sharp, bright, pine-sweet scent immediately, cutting straight through indoor winter air. I grind them right alongside dark coffee beans, pour boiling water slowly in thin circles, and watch steam curl across the fogged window glass. Then I sit by the radiator with both hands around the warm mug, letting the spicy aroma wake me before I open a single message.\n\nIt is an absurdly small act, costing pennies and five quiet minutes, yet reserving that aromatic gesture for cold weather turns grim mornings into something I almost look forward to.',
        craftNote:
          'Elevates a tiny domestic habit through tactile craft verbs ("split", "grind", "curl") and deliberate scarcity that protects its charm.',
      },
    ],
  },

  'c02-017': {
    id: 'c02-017',
    intro:
      'Most apps shout for our attention, yet a handful quietly earn their place on our home screen by solving one real problem well. Examine the tool you genuinely rely on most and look honestly at what makes it indispensable.',
    jaIntro:
      '多くのアプリが私たちの注意を引こうとするなかで、本当に毎日の暮らしを静かに助けてくれるツールは限られています。いちばん頼りにしているアプリと、その設計や距離感について掘り下げてみましょう。',
    styles: ['Conversational', 'Analytical', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Practical Utility & Clean Design',
          jaTheme: '実用性とストレスのない設計',
          items: [
            {
              term: 'clutter-free',
              pos: 'adj',
              depth: 'core',
              meaning: 'Cleanly arranged without pop-ups, blinking badges, or noisy menus.',
              example: 'I love this notes app because its clutter-free page opens in under a second.',
            },
            {
              term: 'intuitive',
              pos: 'adj',
              depth: 'core',
              meaning: 'Easy to understand and use smoothly without reading a manual.',
              example: 'Good transit apps feel intuitive even when you are hurrying through an unfamiliar station.',
            },
            {
              term: 'dependable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Working steadily without glitches when you actually need it.',
              example: 'A dependable offline map matters far more to me than flashy social features.',
            },
            {
              term: 'frictionless',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Removing tiny awkward steps so a habit happens smoothly.',
              example: 'Quick voice capture makes jotting down a book recommendation nearly frictionless.',
            },
            {
              term: 'sync across devices',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Update automatically between phone, tablet, and computer.',
              example: 'My grocery list syncs across devices, so I can add milk at my desk and check it at the store.',
            },
          ],
        },
        {
          theme: 'Everyday Integration',
          jaTheme: '生活への溶け込み方',
          items: [
            {
              term: 'second brain',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A trusted external place that holds reminders, notes, and stray ideas cleanly.',
              example: 'My plain text folder has quietly turned into a second brain for recipes and errands.',
            },
            {
              term: 'pull up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Open a map, note, or file quickly on screen.',
              example: 'I pull up the bus schedule while tying my shoes every morning.',
            },
            {
              term: 'keep track of',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Follow ongoing details, appointments, or expenses reliably.',
              example: 'Using one simple calendar helps me keep track of bills and birthdays without stress.',
            },
            {
              term: 'in the background',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Serving quietly without demanding constant clicks or eyeballs.',
              example: 'The best utility tools stay quietly in the background until a question comes up.',
            },
            {
              term: 'routinely',
              pos: 'adv',
              depth: 'core',
              meaning: 'As a smooth, regular part of daily life.',
              example: 'I routinely check live train transfers before stepping off the platform.',
            },
          ],
        },
        {
          theme: 'Convenience vs. Dependence',
          jaTheme: '便利さと依存の境目',
          items: [
            {
              term: 'crutch',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A helpful tool you lean on so heavily that your own skill weakens.',
              example: 'Turn-by-turn navigation is wonderful, though I worry it has become a crutch for my sense of direction.',
            },
            {
              term: 'respect my attention',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Avoid manipulative alerts, endless feeds, or nagging reminders.',
              example: 'I happily pay a small annual fee for apps that respect my attention.',
            },
            {
              term: 'feature bloat',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Clumsy extra functions piled onto software that used to be crisp and focused.',
              example: 'Every few years a great simple tool suffers from feature bloat and loses its charm.',
            },
            {
              term: 'switch off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Close an app cleanly once its job is done.',
              example: 'A good dictionary lets you check one nuance and switch off immediately.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Unlike apps built to keep me scrolling, [app] earns its spot on my phone because it lets me ___ and leave.',
          note: 'Sets up a crisp analytical distinction about calm software design.',
        },
        {
          frame: 'I did not realize how much I leaned on [app] until the day ___',
          note: 'Brings an abstract utility vividly to life through one concrete moment.',
        },
      ],
      distinctions: [
        {
          pair: 'rely on vs. be hooked on',
          difference:
            'Rely on implies practical, chosen usefulness (a transit timetable or calendar); be hooked on implies compulsive checking that eats time you meant to spend elsewhere.',
        },
        {
          pair: 'streamlined vs. bare-bones',
          difference:
            'Streamlined praises thoughtful, intentional simplicity where every element serves a clear purpose; bare-bones suggests missing useful features.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Name the actual workhorse',
          prompt:
            'Look past flashy entertainment apps: which single practical app do you open calmly almost every single day?',
        },
        {
          id: 'w2',
          label: 'Show three real moments of use',
          prompt:
            'Walk through two or three concrete daily tasks this app handles for you without drama.',
        },
        {
          id: 'w3',
          label: 'Identify what makes the design work',
          prompt:
            'What does it deliberately leave out (ads, feeds, nagging alerts) that makes it pleasant to use?',
        },
        {
          id: 'w4',
          label: 'Notice one quiet trade-off',
          prompt:
            'Has relying on it softened any older personal habit (like memorizing routes, phone numbers, or paper lists)?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'A Map That Removes Daily Guesswork',
        text:
          'The app I rely on most every single day is my city transit and walking map app. Because I travel across different neighborhoods for work and errands, I pull it up before almost every trip. It shows live bus arrivals, the clearest station exits, and realistic walking times between stops.\n\nWhat I appreciate most is how much quiet stress it removes. I never have to guess whether I should sprint for a train or take a calmer route on foot. I also save pins for small bakeries, clinics, and quiet parks so I can find them again months later. Sometimes I worry it makes my own memory for street names a little lazy, so on weekends I put the phone in my pocket and practice navigating by landmarks.',
        craftNote:
          'Moves smoothly from everyday use to an honest minor trade-off (navigation memory) with natural General American phrasing.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'My Humble Plain-Text Notes App',
        text:
          'If someone checked my screen time, the least glamorous app on my phone would probably win by a mile: the built-in plain notes app. No bright badges, no social feed, no subscription pop-ups asking me to upgrade my life. Just a clean yellow-and-white page that opens faster than I can forget what I wanted to write down.\n\nOver the last few years, it has quietly become my second brain. One pinned note holds our shared grocery list; another tracks gift ideas whenever my mom casually mentions wanting warm gloves in July; a messy third note catches odd book titles, soup ratios, and phrases I overhear on the train. I tried fancy productivity apps with color-coded tags and charts, yet I always abandoned them within two weeks. The plain notes app survives because it stays completely out of the way and lets me close it the second my thought is safe.',
        craftNote:
          'Uses warm humor and specific, believable examples (July gift clues, soup ratios) to explain why frictionless simplicity outlasts complex tools.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Software That Respects an Ending',
        text:
          'Most modern apps are engineered around one quiet ambition: never letting you finish a session. Even weather forecasts and grocery trackers now sprout video clips, streaks, and nagging notifications. That is precisely why the app I value most is my public library audiobook and e-book app.\n\nIts design is refreshingly streamlined. I browse the catalog, place a hold on a history book or novel, and listen through earbuds while chopping vegetables, folding sheets, or walking to the post office. When a chapter ends, nothing auto-plays a louder stranger\'s opinion or nudges me to share my reading score. It behaves like an honest household appliance: clear purpose, clean controls, and total silence once switched off.\n\nRelying on it has also reshaped small dead zones in my week. Waiting rooms and long errands feel less irritable when a good narrator sits in my coat pocket. In an economy built on hijacking attention, an ordinary tool that simply hands you a borrowed book and steps back feels almost radical.',
        craftNote:
          'Frames a personal favorite inside a sharp critique of attention-seeking software, concluding with a clean, understated punchline.',
      },
    ],
  },

  'c02-018': {
    id: 'c02-018',
    intro:
      'Social media rarely sits neatly in the "good" or "bad" column; the same platform can connect you with old friends or generous craftspeople while quietly scattering your focus. Map your real relationship with the platform you open most.',
    jaIntro:
      'SNSは単純に良い・悪いで割り切れるものではなく、遠くの友人や好きな分野の作り手とつながる喜びと、集中力や気分を削られる疲れが同居しています。よく使うプラットフォームとの距離感を率直に整理してみましょう。',
    styles: ['Conversational', 'Analytical', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Connection & Feed Culture',
          jaTheme: 'つながりと発見の場',
          items: [
            {
              term: 'keep tabs on',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Follow casual updates from friends, artists, or local events.',
              example: 'Instagram lets me keep tabs on friends who moved overseas without needing long weekly calls.',
            },
            {
              term: 'niche community',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A smaller group gathered around a specific craft, interest, or topic.',
              example: 'I found a genuinely kind niche community of amateur urban sketchers online.',
            },
            {
              term: 'algorithm',
              pos: 'noun',
              depth: 'core',
              meaning: 'The automated ranking system that decides which posts appear in your feed.',
              example: 'Watch two cooking clips and the algorithm floods your screen with pasta for a month.',
            },
            {
              term: 'highlight reel',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A polished selection of someone\'s best moments that hides ordinary struggle.',
              example: 'Comparing your dull Tuesday to a stranger\'s highlight reel never ends well.',
            },
            {
              term: 'stay in the loop',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Remain informed about local events, pop-up markets, or friend milestones.',
              example: 'Small neighborhood bakeries announce weekend specials there, so it keeps me in the loop.',
            },
          ],
        },
        {
          theme: 'Attention Drift & Comparison',
          jaTheme: '注意の分散と他人との比較',
          items: [
            {
              term: 'rabbit hole',
              pos: 'noun',
              depth: 'core',
              meaning: 'A chain of links or clips that pulls you far away from what you meant to do.',
              example: 'I opened the app for one address and fell down a forty-minute renovation rabbit hole.',
            },
            {
              term: 'comparison trap',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The subtle habit of measuring your own life unfavorably against curated feeds.',
              example: 'Late-night scrolling pulls me straight into the comparison trap.',
            },
            {
              term: 'overstimulating',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Crowded with fast clips, loud captions, and emotional spikes that tire the brain.',
              example: 'Short auto-playing videos feel increasingly overstimulating after a workday.',
            },
            {
              term: 'outrage bait',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Posts designed deliberately to provoke anger so viewers argue in the comments.',
              example: 'Once you recognize outrage bait, it is much easier to scroll past without clicking.',
            },
            {
              term: 'mindlessly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Mechanically, without conscious intention or enjoyment.',
              example: 'I caught myself opening the app mindlessly every time an elevator door closed.',
            },
          ],
        },
        {
          theme: 'Curating & Stepping Back',
          jaTheme: '距離感の調整と整理',
          items: [
            {
              term: 'mute',
              pos: 'verb',
              depth: 'core',
              meaning: 'Quietly hide someone\'s posts from your feed without causing social awkwardness.',
              example: 'Learning to mute noisy accounts improved my mood overnight.',
            },
            {
              term: 'prune my feed',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Regularly unfollow draining accounts so only calm, inspiring voices remain.',
              example: 'Every few months I prune my feed down to close friends, libraries, and local illustrators.',
            },
            {
              term: 'set a time limit',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Put a firm daily cap on app usage to protect focus.',
              example: 'Setting a twenty-minute time limit reminded me how little I actually miss.',
            },
            {
              term: 'intentional',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Deliberate and purpose-driven rather than automatic.',
              example: 'Social media feels healthier when I log in with an intentional reason.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'At its best, [platform] feels like ___; at its worst, it quietly turns into ___',
          note: 'Holds both genuine benefits and genuine costs cleanly in one sentence.',
        },
        {
          frame: 'What changed my mood most was not quitting altogether, but learning to ___',
          note: 'Focuses on nuanced boundaries rather than dramatic all-or-nothing rules.',
        },
      ],
      distinctions: [
        {
          pair: 'browse vs. doomscroll',
          difference:
            'Browse describes light, calm looking with curiosity and an easy stopping point; doomscroll describes anxious, compulsive scrolling through bad news or noisy feeds long after you want to stop.',
        },
        {
          pair: 'curated vs. fake',
          difference:
            'Curated means selectively chosen to show a tidy slice of truth (a sunny corner of a real apartment); fake means fabricated or misleading.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Name the platform and honest habit',
          prompt:
            'Which platform do you open most often, and during which exact moments of the day does your thumb find it?',
        },
        {
          id: 'w2',
          label: 'List what genuinely earns its keep',
          prompt:
            'What real value keeps you from deleting it (distant friends, craftspeople, local bookstores, humor)?',
        },
        {
          id: 'w3',
          label: 'Name the subtle emotional tax',
          prompt:
            'What happens to your patience, attention span, or self-comparison after twenty uninterrupted minutes there?',
        },
        {
          id: 'w4',
          label: 'Define a workable boundary',
          prompt:
            'What small adjustment (pruning follows, removing it from the home screen, logging in only on desktop) helps you stay in charge?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Twenty Minutes a Day on Instagram',
        text:
          'The social media platform I use most is Instagram, mostly because many of my college friends now live in different cities and countries. I enjoy seeing small snapshots of their lives: a new puppy, a weekend hike, or a homemade birthday cake. I also follow local ceramic artists and small cafes so I can stay in the loop about neighborhood events.\n\nAt the same time, I dislike how quickly the app pushes short, loud videos that I never asked to see. If I am tired at night, it is easy to fall down a rabbit hole and lose forty minutes without feeling rested. Last spring, I set a twenty-minute daily time limit and muted accounts that made me feel restless. Now Instagram feels like a friendly magazine again instead of a noisy room.',
        craftNote:
          'Balances concrete appreciation with honest friction, ending on a crisp image ("friendly magazine" vs. "noisy room").',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Good Neighborhoods Inside a Noisy Mall',
        text:
          'My relationship with YouTube and Instagram depends entirely on whether I arrive with a clear question or wander in bored. At their best, social platforms host generous niche communities that would be hard to find in one town: amateur bookbinders explaining glue ratios, retired mechanics walking through old bicycle hubs, or bilingual writers trading notes on translation.\n\nThe friction starts when the platform\'s business model collides with my actual goals. Algorithms do not measure whether I closed an app feeling calmer or sharper; they reward watch time, fast emotional spikes, and subtle envy. A polished highlight reel or clever piece of outrage bait keeps thumbs moving far better than an unhurried essay does. Once I started pruning my feed every season and disabling push notifications completely, the balance shifted noticeably. Social media works fine as a public bulletin board I visit on purpose; it works terribly as wallpaper for every idle thirty seconds.',
        craftNote:
          'Separates community value from algorithmic incentives clearly, closing with an original metaphor (bulletin board vs. wallpaper).',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Notice What Happens Before You Open the Feed',
        text:
          'For years I blamed social media for stealing my evenings, yet when I finally logged out on my phone for a month, I noticed something slightly more uncomfortable: half the time I opened an app, I was not looking for news or friends at all. I was reaching for a tiny shield against small pockets of boredom, awkward waits in line, or the quiet hesitation before starting hard work.\n\nI still use one photo-and-message platform on my laptop twice a week to stay close to cousins abroad and follow a handful of illustrators whose work genuinely delights me. Stepping back from constant pocket access, however, altered the texture of my mornings more than I expected. Without twenty strangers\' opinions, kitchens, and announcements crowding my head before breakfast, my own small curiosities started surfacing again.\n\nI do not think social platforms are pure villains, nor do I expect to vanish from them forever. Still, keeping a hallway\'s distance between my morning coffee and the feed taught me how fragile unhurried private thought really is.',
        craftNote:
          'Turns the lens inward from platform critique to human habit, noticing the subtle emotional impulse behind mindless checking.',
      },
    ],
  },

  'c02-019': {
    id: 'c02-019',
    intro:
      'Tech marketing celebrates shiny yearly upgrades, yet the gadgets we actually love are usually quiet workhorses we barely think about until they break. Write about one physical tool or device that genuinely earns its space in your life.',
    jaIntro:
      '新製品の派手な機能よりも、暮らしの中で本当に感謝している道具は、壊れるまで存在を忘れるほど自然に馴染む相棒のようなものです。自分の毎日にしっくり収まっているガジェットや道具の魅力を描いてみましょう。',
    styles: ['Conversational', 'Analytical', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Tactile Design & Reliability',
          jaTheme: '手触りと壊れにくさ',
          items: [
            {
              term: 'workhorse',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A sturdy, dependable tool that handles heavy everyday use without complaint.',
              example: 'My six-year-old electric kettle is a quiet workhorse I use five times a day.',
            },
            {
              term: 'well-built',
              pos: 'adj',
              depth: 'core',
              meaning: 'Solidly made from durable materials with careful attention to joints and switches.',
              example: 'You can tell immediately when a button or hinge is well-built.',
            },
            {
              term: 'tactile',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Pleasant to touch, hold, or click physically.',
              example: 'I still prefer a tactile volume dial over tapping tiny flat glass icons.',
            },
            {
              term: 'hold up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Stay strong and reliable across years of regular wear.',
              example: 'Simple gadgets with fewer fragile parts tend to hold up much better.',
            },
            {
              term: 'ergonomic',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Shaped thoughtfully to fit the hand or body without strain.',
              example: 'A balanced gooseneck spout makes pouring hot water calm and ergonomic.',
            },
          ],
        },
        {
          theme: 'Quiet Problem-Solving',
          jaTheme: '暮らしの小さな不便を解く',
          items: [
            {
              term: 'earn its keep',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Justify its cost and counter space through steady everyday usefulness.',
              example: 'In a tiny kitchen, every appliance has to earn its keep.',
            },
            {
              term: 'single-purpose',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Built to do one specific job exceptionally well instead of ten poorly.',
              example: 'My e-reader works so well precisely because it is a calm, single-purpose device.',
            },
            {
              term: 'cut down on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Reduce an annoyance, wait time, or daily clutter noticeably.',
              example: 'Noise-canceling headphones cut down on the low roar of commuter trains.',
            },
            {
              term: 'seamless',
              pos: 'adj',
              depth: 'core',
              meaning: 'Fitting smoothly into your routine with zero awkward setup.',
              example: 'Charging once every three weeks makes reading feel completely seamless.',
            },
            {
              term: 'reliably',
              pos: 'adv',
              depth: 'core',
              meaning: 'Consistently, morning after morning, without surprise failures.',
              example: 'The timer clicks off reliably before the water ever boils dry.',
            },
          ],
        },
        {
          theme: 'Longevity Over Hype',
          jaTheme: '流行より長く使える価値',
          items: [
            {
              term: 'no-nonsense',
              pos: 'adj',
              depth: 'core',
              meaning: 'Direct, practical, and free of gimmicks or unnecessary decoration.',
              example: 'I prefer no-nonsense tools that do not require an account login just to boil water.',
            },
            {
              term: 'outlast',
              pos: 'verb',
              depth: 'core',
              meaning: 'Continue working long after flashier alternatives break or go obsolete.',
              example: 'A solid mechanical desk lamp will outlast three generations of smart bulbs.',
            },
            {
              term: 'software churn',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Constant updates, logins, and redesigns that complicate simple tools.',
              example: 'Zero software churn is half the joy of an analog kitchen scale.',
            },
            {
              term: 'modest',
              pos: 'adj',
              depth: 'core',
              meaning: 'Unassuming in price and appearance while generous in daily utility.',
              example: 'Some of the happiest purchases in my apartment were modest tools under fifty dollars.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'It does not look impressive sitting on a shelf, yet [gadget] earns its keep every time ___',
          note: 'Centers appreciation on practical daily value rather than brand prestige.',
        },
        {
          frame: 'What I love most about [tool] is what it refuses to do: no ___, no ___, just ___',
          note: 'Uses clean parallel contrast to praise restraint in product design.',
        },
      ],
      distinctions: [
        {
          pair: 'durable vs. bulky',
          difference:
            'Durable praises solid construction that survives years of daily use; bulky implies awkward heaviness or wasted size.',
        },
        {
          pair: 'useful vs. gimmicky',
          difference:
            'Useful solves a real recurring friction calmly; gimmicky adds clever-looking novelty features that gather dust after two weeks.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Pick an unsung daily tool',
          prompt:
            'Choose one real gadget or tool you actually use multiple times a week (e-reader, electric kettle, headphones, headlamp, kitchen timer, mechanical keyboard).',
        },
        {
          id: 'w2',
          label: 'Describe its physical feel',
          prompt:
            'What tiny tactile detail (weight, click, quiet hum, battery life, matte screen) makes handling it a small pleasure?',
        },
        {
          id: 'w3',
          label: 'Show the exact friction it removes',
          prompt:
            'What daily annoyance or habit did it quietly fix without demanding extra effort from you?',
        },
        {
          id: 'w4',
          label: 'Contrast it with overengineered tech',
          prompt:
            'What annoying trend in modern gadgets does this trusty piece happily avoid?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'My Pocket-Sized E-Reader',
        text:
          'The piece of technology I appreciate most is a plain black e-reader I bought four years ago. It is thin enough to slip into my coat pocket and weighs less than most paperbacks. Because the matte screen reflects light like paper instead of shining like a phone, I can read comfortably on sunny park benches or in bed without tiring my eyes.\n\nWhat makes it fit so well into my daily life is its single-purpose calm. There are no text alerts, email badges, or social feeds competing with the chapter in front of me. The battery lasts for weeks on a single charge, and looking up an unfamiliar English word takes one gentle tap. It helped me read twice as many books simply by staying quiet and dependable.',
        craftNote:
          'Focuses squarely on how physical traits (matte screen, coat-pocket weight, weeks of battery) translate into a better reading habit.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'An Ode to a Gooseneck Electric Kettle',
        text:
          'If a friend asked what single gadget brings me the most daily satisfaction, they might expect a sleek laptop or fancy camera. My honest answer is far humbler: a matte-black electric gooseneck kettle sitting next to my sink. It has one toggle switch, zero Wi-Fi features, and an app does not exist for it, which is half the reason I love it.\n\nI use that kettle at least four times a day: morning pour-over coffee, afternoon green tea, hot water for oatmeal, and chamomile before bed. It boils quietly in under two minutes, shuts off with a crisp click, and pours in a slow, controlled stream that never splashes the counter. In a small apartment kitchen where every appliance has to earn its keep, this no-nonsense workhorse has held up for five years without a single hiccup. Honestly, I wish half the expensive electronics I own were built with that much quiet competence.',
        craftNote:
          'Brings humor and warmth to a modest kitchen appliance, praising tactile design ("crisp click", "controlled stream") over gimmicks.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Why Single-Purpose Tools Age Gracefully',
        text:
          'Most consumer electronics age poorly because they try to do everything at once while chaining themselves to constant software churn. The gadget I genuinely respect most in my daily routine sits at the opposite end of that philosophy: a sturdy pair of over-ear noise-canceling headphones with physical buttons and replaceable ear pads.\n\nIn a crowded city, acoustic fatigue creeps up without announcing itself: subway brakes, air-conditioning vents, nearby phone calls in open offices. Slipping those headphones on drops the room\'s background roar to a soft hush, even without music playing. I use them for focused morning writing, long flights, and evening podcasts while cooking. Because the volume wheel and power switch are genuinely tactile, I can adjust them in the dark with cold fingers without pulling out a screen.\n\nGood tools rarely need to feel magical. When a device solves one real everyday friction reliably, lets you repair worn cushions after three years, and stays out of your way, it stops feeling like a gadget and starts feeling like well-crafted furniture.',
        craftNote:
          'Connects a concrete everyday object to a clear design principle (repairability, tactile controls, single purpose) without sounding dry or textbook-like.',
      },
    ],
  },

  'x02-001': {
    id: 'x02-001',
    intro:
      'An entire hour with no phone, no errands, and no tidy goal sounds like a gift until the third minute of silence arrives. Explore both how you would spend sixty unhurried minutes and how your mind actually handles unstructured stillness.',
    jaIntro:
      'スマートフォンも通知も用事もない静かな一時間は、贅沢に聞こえる一方で、いざ向き合うと意外とそわそわするものでもあります。その一時間をどう過ごすか、そして「何もしない静けさ」への自分の耐性を見つめてみましょう。',
    styles: ['Reflective', 'Personal', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'Stepping Out of Noise',
          jaTheme: '通知の騒音から離れる',
          items: [
            {
              term: 'step away from',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Deliberately leave screens, work, or chatter for a set period.',
              example: 'Even stepping away from my desk for forty minutes resets my perspective.',
            },
            {
              term: 'ping',
              pos: 'noun',
              depth: 'core',
              meaning: 'The tiny alert sound or vibration signaling a new message or notification.',
              example: 'I did not notice how jumpy I felt until an afternoon went by without a single ping.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'core',
              meaning: 'Free of haste, timers, or the urge to optimize every minute.',
              example: 'An unhurried hour lets small half-formed thoughts finish their sentences.',
            },
            {
              term: 'put out of reach',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Place a phone in another room so checking takes real effort.',
              example: 'I have to put my phone out of reach in a drawer or my hand finds it automatically.',
            },
            {
              term: 'ambient sound',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Soft background noises of a real room or street (wind, distant buses, ticking clocks).',
              example: 'Without headphones, ordinary ambient sound turns strangely calming.',
            },
          ],
        },
        {
          theme: 'Restlessness & Phantom Checks',
          jaTheme: '落ち着かなさと手持ち無沙汰',
          items: [
            {
              term: 'fidget',
              pos: 'verb',
              depth: 'core',
              meaning: 'Move hands, posture, or objects nervously out of mild restlessness.',
              example: 'During the first ten screen-free minutes, I tend to fidget and straighten coasters.',
            },
            {
              term: 'phantom itch',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The automatic urge to check messages or look up a trivial fact.',
              example: 'A curious question pops up and immediately triggers that phantom itch to search online.',
            },
            {
              term: 'at loose ends',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Feeling mildly awkward or unsure what to do when no task directs you.',
              example: 'Free afternoons used to leave me briefly at loose ends until my pace slowed.',
            },
            {
              term: 'itch to be useful',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An ingrained discomfort with resting unless you can point to a finished chore.',
              example: 'Sitting on the porch triggers an old itch to be useful, like wiping the railings.',
            },
            {
              term: 'reflexively',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Automatically, before conscious decision has time to intervene.',
              example: 'My fingers tapped my empty jeans pocket reflexively twice in five minutes.',
            },
          ],
        },
        {
          theme: 'Settling Into Stillness',
          jaTheme: '予定のない静けさに馴染む',
          items: [
            {
              term: 'let my mind wander',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Allow thoughts to drift loosely without steering them toward a task.',
              example: 'Allowing myself to let my mind wander often untangles problems I could not force.',
            },
            {
              term: 'settle down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Become quiet and steady after initial fidgeting or mental buzz.',
              example: 'Around minute twenty, the mental chatter finally settles down.',
            },
            {
              term: 'spacious',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Feeling wide, uncrowded, and breathable in time or mood.',
              example: 'One screen-free hour can make a whole Sunday feel twice as spacious.',
            },
            {
              term: 'content simply to',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Peacefully satisfied doing nothing more ambitious than observing.',
              example: 'By the end of the hour, I am content simply to watch tree shadows move on the wall.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'The first ten minutes of silence are rarely peaceful; usually I ___, until ___',
          note: 'Adds psychological honesty by tracing the awkward transition into stillness.',
        },
        {
          frame: 'Sitting with nothing to check off forces me to notice how often I confuse ___ with ___',
          note: 'Opens a clean philosophical turn without sounding abstract.',
        },
      ],
      distinctions: [
        {
          pair: 'boredom vs. stillness',
          difference:
            'Boredom feels restless and starved for stimulation; stillness feels calm, observant, and comfortable with an empty moment.',
        },
        {
          pair: 'unplugged vs. disconnected',
          difference:
            'Unplugged suggests a chosen, refreshing pause from devices; disconnected can imply emotional loneliness or being painfully out of touch.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Choose the exact setting',
          prompt:
            'Where would you spend this phone-free, errand-free hour (a balcony chair, park bench, sunny floor rug, quiet diner booth), and what would sit beside you?',
        },
        {
          id: 'w2',
          label: 'Be honest about minute five',
          prompt:
            'What happens in your body and thoughts during the first ten awkward minutes before stillness actually lands?',
        },
        {
          id: 'w3',
          label: 'Trace the shift around minute thirty',
          prompt:
            'Once the urge to look something up or fold laundry fades, what small sounds, memories, or sights begin to surface?',
        },
        {
          id: 'w4',
          label: 'Name what stillness teaches you',
          prompt:
            'Why is unstructured quiet harder, or more necessary, in your current season of life than it used to be?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'An Hour on a Park Bench',
        text:
          'If I set aside one quiet hour with no phone or errands, I would take a thermos of warm green tea to a wooden bench near the pond in my neighborhood park. Leaving my phone at home would feel slightly strange at first. For the first ten minutes, I know I would fidget, check my watch, and remember three small emails I forgot to send.\n\nAfter a little while, though, my shoulders would drop and my thoughts would settle down. I would drink my tea slowly, watch ducks drifting across the water, and notice how wind moves through the high branches. I am not naturally great at doing nothing, yet whenever I give myself that small pocket of stillness, I walk home feeling far calmer and clearer than before.',
        craftNote:
          'Pairs honest self-awareness (fidgeting for ten minutes) with calm sensory grounding beside a park pond.',
      },
      {
        depth: 'Developing',
        angle: 'Humorous',
        title: 'Surviving the First Twelve Minutes of Silence',
        text:
          'I like to imagine myself as a serene person who glides effortlessly into an hour of phone-free stillness, sipping herbal tea like someone in a quiet Scandinavian film. In real life, minute one through twelve looks a lot less dignified. First, I put my phone in the hallway closet. By minute three, my thumb taps my empty pocket reflexively because I suddenly feel an urgent need to verify what year a childhood movie came out.\n\nBy minute seven, the itch to be useful attacks: I spot a crooked picture frame, a dusty baseboard, and two magazines that clearly deserve sorting. Fighting off those fake emergencies takes genuine willpower. Yet if I stay stubbornly planted in the armchair with a glass of water and refuse to stand up, something funny happens around minute twenty. My brain shrugs, gives up hunting for tasks, and finally looks out the window. Watching clouds drift past the neighbor\'s chimney turns out to be surprisingly decent entertainment once the fidgeting wears itself out.',
        craftNote:
          'Uses crisp minute-by-minute comedy to capture modern digital restlessness, making the eventual calm completely believable.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Learning to Sit Without an Alibi',
        text:
          'An unhurried hour with no screen and no checklist exposes a quiet habit most busy adults rarely examine: we are far more comfortable being tired than being idle. Even when I claim I want rest, I usually bring an alibi along with me, a podcast to absorb, a book to finish, a sink to wipe down so the hour counts for something.\n\nStripped of those small justifications, sitting beside an open window with a mug of plain water feels strangely exposed for the first quarter hour. Stray worries line up for inspection, followed by the phantom itch to answer one quick message or check tomorrow\'s weather. Nothing dramatic happens if I simply stay put and let those impulses pass through the room unanswered. Gradually, the ambient sounds return in sharper detail: a train humming three streets away, sparrows ticking along the gutter, sunlight sliding an inch across the floorboards.\n\nI do not sit easily with unstructured stillness yet, and perhaps that very awkwardness is why I need it. An hour that produces nothing reminds me that my worth is not measured strictly by how neatly I stayed occupied.',
        craftNote:
          'Introduces a sharp, fresh concept ("bringing an alibi" to rest) and anchors the shift from discomfort to clarity in quiet room details.',
      },
    ],
  },

  'c08-001': {
    id: 'c08-001',
    intro:
      'Every job looks simpler on a business card than it feels on a busy Thursday afternoon. Describe the real texture of your work: what fills your hours, what genuinely satisfies you, and which recurring friction still tests your patience.',
    jaIntro:
      'どんな仕事も、肩書きだけで説明すると簡単そうに見えますが、実際の現場には地道な手応えと独特の難しさがあります。日々の業務の中身、やりがいを感じる瞬間、そして悩ましい課題を率直に描いてみましょう。',
    styles: ['Personal', 'Reflective', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Daily Responsibilities & Core Tasks',
          jaTheme: '日々の業務と役割',
          items: [
            {
              term: 'juggle',
              pos: 'verb',
              depth: 'core',
              meaning: 'Handle several competing tasks, people, or deadlines at once.',
              example: 'Most mornings I juggle incoming client requests alongside long-term scheduling.',
            },
            {
              term: 'day-to-day',
              pos: 'adj',
              depth: 'core',
              meaning: 'Belonging to the ordinary, recurring rhythm of daily work.',
              example: 'My day-to-day work looks much quieter than the broad job description suggests.',
            },
            {
              term: 'behind the scenes',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Done out of public view to keep an operation running smoothly.',
              example: 'Half of hospital pharmacy work happens behind the scenes checking dosage interactions.',
            },
            {
              term: 'coordinate',
              pos: 'verb',
              depth: 'core',
              meaning: 'Bring different people, schedules, or parts smoothly into alignment.',
              example: 'A large part of my job is coordinating between designers and warehouse staff.',
            },
            {
              term: 'deliverable',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A concrete completed output owed to a team or client.',
              example: 'Visible deliverables get praised in meetings, while preventive care often goes unnoticed.',
            },
          ],
        },
        {
          theme: 'Friction, Pressure & Ambiguity',
          jaTheme: '難しさとプレッシャー',
          items: [
            {
              term: 'bottleneck',
              pos: 'noun',
              depth: 'core',
              meaning: 'A narrow point in a workflow where waiting tasks pile up.',
              example: 'Approval delays often create an unnecessary bottleneck right before launch week.',
            },
            {
              term: 'ambiguity',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Unclear goals or shifting priorities where nobody has a tidy rulebook.',
              example: 'Navigating ambiguity calmly takes more practice than learning any software tool.',
            },
            {
              term: 'put out fires',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Spend the day solving urgent last-minute crises instead of planned work.',
              example: 'Some Mondays vanish completely while we put out fires for unexpected shipping errors.',
            },
            {
              term: 'high-stakes',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Carrying serious real-world consequences if an error slips through.',
              example: 'Double-checking medical records can feel tense because small mistakes are high-stakes.',
            },
            {
              term: 'constantly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Repeatedly throughout the shift without long calm stretches.',
              example: 'Switching contexts constantly drains my focus faster than one hard problem ever does.',
            },
          ],
        },
        {
          theme: 'Quiet Satisfactions of the Role',
          jaTheme: '仕事ならではのやりがい',
          items: [
            {
              term: 'untangle',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Sort out a messy misunderstanding, broken file, or confusing problem cleanly.',
              example: 'I get genuine satisfaction out of untangling a billing mistake that frustrated a customer for weeks.',
            },
            {
              term: 'put someone at ease',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Calm an anxious patient, client, or newcomer through warmth and clarity.',
              example: 'Explaining each step plainly helps put nervous first-time patients at ease.',
            },
            {
              term: 'quiet competence',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Steady, dependable skill that keeps colleagues trusting your judgment.',
              example: 'The coworkers I admire most show quiet competence when deadlines tighten.',
            },
            {
              term: 'rewarding',
              pos: 'adj',
              depth: 'core',
              meaning: 'Leaving you with real pride that your effort mattered to someone.',
              example: 'Watching a shy student finally speak up in class makes the whole week rewarding.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On paper, my job sounds mostly about ___; in practice, half my week is spent ___',
          note: 'Creates crisp contrast between a formal title and lived daily work.',
        },
        {
          frame: 'The hardest part of the role is rarely [obvious task]; it is ___',
          note: 'Moves past surface complaints into mature professional insight.',
        },
      ],
      distinctions: [
        {
          pair: 'challenging vs. draining',
          difference:
            'Challenging stretches your skill and leaves you energized or proud when solved; draining eats away energy without giving clarity, growth, or progress in return.',
        },
        {
          pair: 'busy vs. productive',
          difference:
            'Busy measures how crowded your calendar and inbox look; productive measures whether meaningful work actually moved forward.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Translate your role into plain English',
          prompt:
            'Explain what you actually do on an ordinary Tuesday without relying on corporate jargon or vague job titles.',
        },
        {
          id: 'w2',
          label: 'Name one task that genuinely satisfies you',
          prompt:
            'Which concrete moment at work (untangling a problem, calming a client, finishing a clean piece of craft) makes the effort feel worthwhile?',
        },
        {
          id: 'w3',
          label: 'Pinpoint the real challenge underneath',
          prompt:
            'What recurring friction (context switching, unclear priorities, invisible labor, emotional tension) tests you most honestly?',
        },
        {
          id: 'w4',
          label: 'Weigh the trade-off fairly',
          prompt:
            'Looking at both the rewards and the strain, what keeps you engaged in this line of work, or what boundary would make it healthier?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'At the Front Desk of a Dental Clinic',
        text:
          'I work as a patient coordinator at a neighborhood dental clinic. On paper, my job sounds mostly about answering phones and typing appointments into a calendar. In practice, I juggle insurance forms, schedule changes, and nervous patients walking in for root canals.\n\nThe hardest part is staying calm during busy mornings when two lines are ringing and a treatment runs late. Switching tasks constantly can leave me tired by five o\'clock. Still, I genuinely enjoy the human side of the work. Many people arrive tense or embarrassed about their teeth, and explaining the visit plainly helps put them at ease. When an anxious patient leaves smiling and relaxed, the whole shift feels rewarding.',
        craftNote:
          'Translates an everyday service role into vivid human specifics, balancing stress ("two lines ringing") with quiet pride.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'The Invisible Half of Project Management',
        text:
          'I manage logistics and schedules for a small architectural studio, which means my day-to-day work splits cleanly into two halves. The visible half is easy to explain: budgets, site timelines, and client deliverables lined up neatly in shared spreadsheets. Anyone glancing at my desk would think the job is purely about organization.\n\nThe real challenge, however, lives in the invisible half: diplomacy and ambiguity. Engineers speak in safety tolerances, clients speak in mood boards and budget anxieties, and contractors care about concrete delivery dates. When a permit stalls or material prices jump, my job is less about barking orders than untangling misunderstandings before they harden into a bottleneck. Some weeks feel draining when we spend three straight days putting out fires caused by tiny communication gaps. Yet when a complex renovation finishes on schedule and everyone still respects each other at the final walk-through, the puzzle feels genuinely worth solving.',
        craftNote:
          'Uses a crisp two-part structure (visible vs. invisible labor) to reveal what makes coordination work intellectually demanding.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Working in Invisible Prevention',
        text:
          'I work as a quality assurance engineer for healthcare scheduling software, a role that carries a quiet irony: when I do my job thoroughly, almost nothing memorable happens. Clinics open on time, patient records match cleanly, and nobody writes a glowing message praising an error that never occurred.\n\nMost of my week consists of probing edge cases, questioning vague requirements, and trying to break new features before real nurses have to rely on them at seven in the morning. I love the detective rigor of that work. Untangling a subtle bug that only appears on leap days or across time zones gives me a sharp, calm satisfaction.\n\nThe difficult tension is cultural rather than technical. Teams naturally celebrate speed and visible launches, so slowing a release down to fix a subtle flaw can occasionally feel like playing the cautious spoiler in the room. Over time I have stopped waiting for applause and started measuring my week by a quieter standard: whether the people using our tools at the end of a twelve-hour shift can trust what appears on their screen.',
        craftNote:
          'Holds a nuanced professional paradox (invisible prevention vs. visible speed) with calm authority and zero corporate jargon.',
      },
    ],
  },

  'c08-003': {
    id: 'c08-003',
    intro:
      'Knowing what kind of work pulls you forward is rarely about discovering one grand destiny overnight; usually it comes from paying attention to which tasks leave you energized and which quietly flatten your curiosity.',
    jaIntro:
      'これから増やしていきたい仕事の方向性は、突然のひらめきよりも、「これをしているときは時間が経つのが早い」「終わったあとに手応えが残る」という日々の小さな実感の積み重ねから見えてきます。',
    styles: ['Personal', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Work That Energizes vs. Depletes',
          jaTheme: '力をくれる仕事と消耗する仕事',
          items: [
            {
              term: 'energize',
              pos: 'verb',
              depth: 'core',
              meaning: 'Leave you feeling awake, curious, and quietly motivated afterward.',
              example: 'Coaching new hires energizes me far more than polishing weekly status slides.',
            },
            {
              term: 'busywork',
              pos: 'noun',
              depth: 'core',
              meaning: 'Repetitive administrative tasks that consume hours without creating real value.',
              example: 'I want less formatting busywork and more time talking directly with users.',
            },
            {
              term: 'lose sight of',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Forget the meaningful human goal underneath daily procedures.',
              example: 'When a team gets too large, it is easy to lose sight of who the work actually helps.',
            },
            {
              term: 'deep focus',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Uninterrupted mental immersion in a single complex problem.',
              example: 'I am happiest in roles that protect three hours of deep focus before lunch.',
            },
            {
              term: 'flat',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Dull and emotionally lifeless, lacking spark or curiosity.',
              example: 'Endless internal reporting leaves even interesting subjects feeling flat.',
            },
          ],
        },
        {
          theme: 'Craft, Autonomy & Impact',
          jaTheme: '裁量・手応え・貢献感',
          items: [
            {
              term: 'hands-on',
              pos: 'adj',
              depth: 'core',
              meaning: 'Directly engaged in making, editing, teaching, or fixing rather than only overseeing.',
              example: 'Moving into management taught me how much I miss hands-on craft.',
            },
            {
              term: 'ownership',
              pos: 'noun',
              depth: 'core',
              meaning: 'Clear responsibility and freedom to guide a piece of work from start to finish.',
              example: 'Having genuine ownership over a small project beats being a tiny cog in a huge one.',
            },
            {
              term: 'visible impact',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A clear, observable difference your work makes in someone else\'s day.',
              example: 'Redesigning public transit signs appealed to me because it carries immediate visible impact.',
            },
            {
              term: 'mentor',
              pos: 'verb',
              depth: 'core',
              meaning: 'Guide a newer colleague patiently through real questions and growth.',
              example: 'I hope to mentor more junior writers instead of spending every hour on budgets.',
            },
            {
              term: 'enduring',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Built carefully enough to stay useful for years rather than one news cycle.',
              example: 'I feel increasingly pulled toward enduring reference work over daily trend chasing.',
            },
          ],
        },
        {
          theme: 'Tilting a Career Gradually',
          jaTheme: '少しずつ軸足を移す',
          items: [
            {
              term: 'lean toward',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Shift your choices and energy steadily in a preferred direction.',
              example: 'Over the past two years I have tried to lean toward clearer teaching projects.',
            },
            {
              term: 'carve out a niche',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Build a distinctive specialty that matches your strengths and fills a real gap.',
              example: 'She carved out a niche translating dense legal notices into plain language.',
            },
            {
              term: 'steer away from',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually decline or step back from tasks that no longer fit.',
              example: 'I am learning to steer away from rushed pitch decks and toward long-term research.',
            },
            {
              term: 'steadily',
              pos: 'adv',
              depth: 'core',
              meaning: 'Bit by bit over months rather than through one risky overnight leap.',
              example: 'Most lasting career shifts happen steadily through small side responsibilities.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When I notice which afternoons fly past without checking the clock, they almost always involve ___',
          note: 'Grounds career direction in observable lived evidence rather than vague slogans.',
        },
        {
          frame: 'I am not necessarily looking to change industries; I simply want to trade more ___ for more ___',
          note: 'Frames career evolution realistically as shifting proportions inside real work.',
        },
      ],
      distinctions: [
        {
          pair: 'fulfilling vs. glamorous',
          difference:
            'Fulfilling work feels deeply worthwhile and honest on an ordinary Wednesday; glamorous work looks enviable from the outside even when the daily reality is tedious.',
        },
        {
          pair: 'passion vs. engagement',
          difference:
            'Passion sounds like fiery excitement you are supposed to feel constantly; engagement is quieter, steadier curiosity and care that actually sustains long careers.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Audit your recent energy',
          prompt:
            'Think back over the last month: what specific kind of task made time pass quickly and left you quietly proud afterward?',
        },
        {
          id: 'w2',
          label: 'Name what you want less of',
          prompt:
            'Which recurring piece of work (status meetings, vague politics, rushed busywork) drains your curiosity without adding real value?',
        },
        {
          id: 'w3',
          label: 'Test the realistic counter-pressure',
          prompt:
            'What practical trade-off (salary ceiling, slower promotion, unglamorous routine) comes with doing more of the work you love?',
        },
        {
          id: 'w4',
          label: 'Spot one realistic next tilt',
          prompt:
            'How could you steadily shift even 15% of your current week toward that stronger kind of work?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'More Teaching, Fewer Spreadsheets',
        text:
          'The kind of work I hope to do more of is hands-on mentoring and clear editing. In my current office job, I spend a large portion of the week updating tracking sheets and attending brief status calls. Those tasks keep projects moving, yet they rarely leave me energized.\n\nBy contrast, whenever a new teammate asks me to review a draft or walk through a tricky workflow, I immediately feel awake and useful. Breaking a confusing step down into plain language and watching someone gain confidence gives me real visible impact. I do not need a dramatic career change to pursue this; I simply want to lean toward training roles and slowly trade administrative busywork for helping people do their best work.',
        craftNote:
          'Contrasts two specific daily tasks (tracking sheets vs. guiding a teammate) to clarify career direction without overstating it.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Chasing Engagement Instead of Impressive Titles',
        text:
          'Early in my career, I thought the smartest strategy was chasing whichever job title sounded most impressive at family dinners. It took two mildly miserable promotions to teach me a simpler clue: pay attention to which Tuesday afternoons vanish without you glancing at the clock.\n\nFor me, those hours almost always involve sitting with messy raw information and shaping it into something clean and practical, whether that is a clearer patient handbook, a sensible onboarding guide, or a calm fix for a broken customer form. I love work where you can finish a paragraph or diagram and immediately see a real person breathe easier because of it. That kind of craft is rarely glamorous, and it sometimes carries slower salary jumps than loud executive tracks. Still, carving out a niche in plain-English problem-solving feels like a trade I will gladly make every single time.',
        craftNote:
          'Pairs candid hindsight ("two mildly miserable promotions") with an honest acknowledgment of trade-offs.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Work With a Slower Clock',
        text:
          'Much of modern knowledge work runs on an anxious, short-horizon clock: quick reactions, weekly dashboards, campaigns built to spike on Thursday and be forgotten by Monday. I can operate at that tempo when necessary, yet over the past few years I have felt a steady pull toward work built on a slower, more enduring timeline.\n\nWhat I hope to do more of is deep research, careful writing, and collaborative design whose quality is judged months or years after launch rather than hours. Whether creating public educational materials, maintaining reliable community infrastructure, or editing long-form essays, I want my hours tied to things that stay useful once the initial excitement cools. Of course, slower craft carries its own counterargument: budgets tighten, stakeholders grow impatient, and waiting months for visible proof takes steadier nerve than chasing daily metrics.\n\nEven so, tilting my calendar gradually toward deeper focus and real ownership feels less like a luxury than a matter of professional honesty. I would rather build three sturdy bridges people cross quietly for a decade than fifty glossy banners tossed away by Friday.',
        craftNote:
          'Articulates a clear work philosophy ("slower clock"), fairly addresses practical friction, and ends with a vivid concrete image.',
      },
    ],
  },

  'c08-010': {
    id: 'c08-010',
    intro:
      'Debates about remote work and office culture often turn into two stubborn camps shouting past each other. Look carefully at what each environment actually supports, who benefits or struggles in each, and where sensible balance lives.',
    jaIntro:
      'リモートワークと出社勤務の議論は、どちらかが絶対的に正しいという二項対立になりがちです。集中力、通勤時間、新人の学び、偶然の会話など、職種や立場による違いを踏まえて多角的に整理してみましょう。',
    styles: ['Analytical', 'Persuasive', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Focus, Commute & Autonomy',
          jaTheme: '集中・通勤・自律性',
          items: [
            {
              term: 'reclaim',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Win back lost hours or energy previously swallowed by commuting.',
              example: 'Working from home three days a week let me reclaim nearly six hours of sleep and cooking.',
            },
            {
              term: 'deep work',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Sustained, uninterrupted concentration on demanding thinking or writing.',
              example: 'Quiet mornings at a home desk beat an open-plan office for deep work.',
            },
            {
              term: 'blur the boundary',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Make it hard to separate working hours from private rest at home.',
              example: 'Without a physical commute, remote jobs can quickly blur the boundary between desk and dinner.',
            },
            {
              term: 'commute fatigue',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The quiet physical and mental drain of crowded daily trains or highway traffic.',
              example: 'Removing commute fatigue immediately improved my patience with evening errands.',
            },
            {
              term: 'self-directed',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Able to set pace, priorities, and quality without constant oversight.',
              example: 'Experienced, self-directed specialists often thrive in remote setups.',
            },
          ],
        },
        {
          theme: 'Shared Space & Spontaneous Trust',
          jaTheme: '同じ空間が生む信頼と偶然',
          items: [
            {
              term: 'informal mentorship',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Learning naturally by overhearing veteran colleagues and asking quick deskside questions.',
              example: 'Early-career hires often miss out on informal mentorship when every question requires a calendar invite.',
            },
            {
              term: 'casual check-in',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A brief, relaxed hallway or kitchen chat that prevents small doubts from growing.',
              example: 'One two-minute casual check-in by the coffee machine can prevent twelve stiff emails.',
            },
            {
              term: 'isolated',
              pos: 'adj',
              depth: 'core',
              meaning: 'Feeling cut off from team warmth, context, and everyday camaraderie.',
              example: 'Living alone in a tiny studio can make full-time remote work feel surprisingly isolated.',
            },
            {
              term: 'whiteboard',
              pos: 'verb',
              depth: 'core',
              meaning: 'Sketch rough ideas together in real time while debating options face to face.',
              example: 'Messy early strategy is still far easier to whiteboard in one room than across muted video squares.',
            },
            {
              term: 'spontaneously',
              pos: 'adv',
              depth: 'core',
              meaning: 'Naturally and unexpectedly without scheduling a formal meeting.',
              example: 'Good ideas sometimes pop up spontaneously while walking back from lunch together.',
            },
          ],
        },
        {
          theme: 'Hybrid Trade-Offs & Job Context',
          jaTheme: 'ハイブリッドの折衷と職種の違い',
          items: [
            {
              term: 'hybrid schedule',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A deliberate split combining home focus days with shared office days.',
              example: 'A predictable hybrid schedule gives teams both calm mornings and real human warmth.',
            },
            {
              term: 'commute to take video calls',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The pointless frustration of traveling to an office only to sit on remote meetings all day.',
              example: 'Nothing lowers morale faster than forcing people to commute to take video calls in cubicles.',
            },
            {
              term: 'one-size-fits-all',
              pos: 'adj',
              depth: 'core',
              meaning: 'Applying a single rigid rule blindly across completely different roles or lives.',
              example: 'Strict one-size-fits-all attendance rules ignore how differently writers, nurses, and managers work.',
            },
            {
              term: 'anchor days',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Agreed shared days when a whole team comes in together for collaboration.',
              example: 'Setting Tuesday and Wednesday as anchor days ensures nobody commutes to an empty floor.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'The real divide is less about remote versus office than about ___ versus ___',
          note: 'Reframes a polarized debate into a sharper analytical insight.',
        },
        {
          frame: 'To be fair, [the other setup] has one genuine strength that is hard to fake: ___',
          note: 'Engages counterarguments honestly, strengthening credibility.',
        },
      ],
      distinctions: [
        {
          pair: 'flexible vs. boundaryless',
          difference:
            'Flexible gives adults sensible control over when and where work happens; boundaryless lets work messages leak into dinners, weekends, and sick days.',
        },
        {
          pair: 'collaborative vs. meeting-heavy',
          difference:
            'Collaborative means solving genuine problems better together; meeting-heavy means filling calendars with repetitive updates that stall real output.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'State your grounded stance',
          prompt:
            'Which arrangement (remote, in-person, or structured hybrid) makes the most sense to you overall, and for which specific kind of work?',
        },
        {
          id: 'w2',
          label: 'Give a concrete lived contrast',
          prompt:
            'Compare one task that goes noticeably better at home with one task that genuinely improves in a shared room.',
        },
        {
          id: 'w3',
          label: 'Credit the strongest counterargument',
          prompt:
            'Who struggles most under your preferred setup (new graduates needing mentorship, parents with long commutes, tiny apartments, hands-on trades)?',
        },
        {
          id: 'w4',
          label: 'Propose one sensible principle',
          prompt:
            'What practical rule would keep teams fair and effective instead of arguing endlessly over attendance badges?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Why I Prefer a Mix of Both',
        text:
          'When people argue about remote work and offices, I always feel slightly caught in the middle because both sides make honest points. Working from home two or three days a week saves me nearly two hours of crowded train commuting. I sleep better, cook proper lunches, and finish quiet reading or writing far faster without office chatter around me.\n\nAt the same time, staying home five days straight starts to feel lonely and flat. When my whole team comes into the office on Tuesdays and Thursdays, tiny questions get answered in two minutes instead of ten stiff emails, and laughing over lunch makes coworkers feel like real neighbors again. Different jobs clearly have different needs, yet for office teams, a steady hybrid schedule gives people the best pieces of both worlds.',
        craftNote:
          'Presents a balanced personal preference clearly, anchoring both sides in concrete daily realities (train commute vs. two-minute questions).',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'It Depends on Career Stage and Task Type',
        text:
          'Most debates about remote versus office work stall because people treat every worker and every task as identical. In reality, the right environment depends heavily on two variables: how experienced someone is, and whether the work requires quiet focus or messy coordination.\n\nExperienced, self-directed specialists writing code, editing reports, or analyzing data often perform better remotely. Eliminating commute fatigue and open-plan interruptions protects deep work and lets parents or caregivers manage family life without constant guilt. To be fair, however, full-time remote culture carries a hidden cost for newcomers. Early-career hires learn half their judgment through informal mentorship: overhearing how a senior colleague calms an upset client or watching someone sketch a rough plan on a whiteboard. Scheduling a formal thirty-minute video call never quite replaces leaning over a desk for thirty seconds.\n\nBecause those needs genuinely conflict, rigid one-size-fits-all mandates usually misfire. Smart organizations match presence to purpose rather than counting chairs.',
        craftNote:
          'Reframes a tired debate cleanly around two analytical axes (experience level and task type) while treating both sides with fairness.',
      },
      {
        depth: 'Advanced',
        angle: 'Persuasive',
        title: 'Make the Commute Earn Its Keep',
        text:
          'If companies want employees to stop resenting the office, they should stop treating physical attendance as a proxy for effort and start asking one blunt question: what is happening in this building today that truly justifies an hour on the train?\n\nNothing erodes trust faster than requiring people to commute into an open office only to spend six hours wearing headphones on video calls with distant teams. That arrangement delivers the worst of every world: the fatigue and expense of transit paired with the cramped distraction of cubicles. Meanwhile, advocates of permanent remote work sometimes gloss over how brittle a purely screen-based culture grows over years. Without shared rooms, small disagreements sharpen in text threads, new hires feel isolated, and trust wears thin when stress spikes.\n\nThe most persuasive answer is intentional hybrid rhythm built around shared anchor days. Dedicate two predictable days a week to collaborative workshops, mentoring, and messy early planning where face-to-face energy genuinely shines; protect the remaining three days at home for uninterrupted deep work. When an office earns the commute instead of demanding it, far fewer people fight walking through the door.',
        craftNote:
          'Opens with a sharp rhetorical test, critiques bad habits on both extremes fairly, and builds a concrete, actionable proposal.',
      },
    ],
  },

  'x08-001': {
    id: 'x08-001',
    intro:
      'There is a quiet standard of care that shows up in the hidden corners of work: the neat back of a wooden drawer, a clearly named file left for the next teammate, a fact verified twice even on a tight deadline. Reflect on what careful work means when nobody is checking.',
    jaIntro:
      '上司も顧客も気づかないような細部、たとえば引き出しの裏側の仕上げや、引き継ぎ相手のための丁寧なメモにこそ、仕事の誠実さが表れます。誰も見ていないときの「丁寧な仕事」と完璧主義の違いを考えてみましょう。',
    styles: ['Reflective', 'Personal', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Invisible Standards & Integrity',
          jaTheme: '見えない部分の基準と誠実さ',
          items: [
            {
              term: 'craftsmanship',
              pos: 'noun',
              depth: 'core',
              meaning: 'Patient, honest pride in making or doing something solidly down to small details.',
              example: 'Good craftsmanship shows up in the parts a hurried buyer never inspects.',
            },
            {
              term: 'leave things cleaner',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Tidy notes, files, or tools so the next person inherits clarity instead of mess.',
              example: 'My rule on shared projects is simple: leave things cleaner than you found them.',
            },
            {
              term: 'double-check',
              pos: 'verb',
              depth: 'core',
              meaning: 'Verify figures, names, or steps a second time calmly before finalizing.',
              example: 'Taking two extra minutes to double-check a pharmacy label is never wasted effort.',
            },
            {
              term: 'unseen',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Hidden from praise or inspection yet essential to solid quality.',
              example: 'Quiet reliability is built out of dozens of unseen corrections.',
            },
            {
              term: 'self-respect',
              pos: 'noun',
              depth: 'core',
              meaning: 'Inner steadiness earned by keeping your own honest standard regardless of applause.',
              example: 'Finishing the hidden seam cleanly has less to do with praise than with self-respect.',
            },
          ],
        },
        {
          theme: 'Shortcuts & Corner-Cutting',
          jaTheme: '近道と手抜きの誘惑',
          items: [
            {
              term: 'cut corners',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Skip careful steps to save time or effort at the expense of durability.',
              example: 'When schedules get rushed, the temptation to cut corners on documentation grows loud.',
            },
            {
              term: 'good enough for now',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A hurried standard that passes quick inspection yet leaves fragile mess behind.',
              example: 'Calling sloppy work good enough for now usually creates twice the repair work next month.',
            },
            {
              term: 'slip through the cracks',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Go unnoticed until a minor omission causes a real problem later.',
              example: 'Clear checklists keep quiet customer requests from slipping through the cracks.',
            },
            {
              term: 'sloppy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Careless, hasty, and noticeably lacking attention.',
              example: 'Even minor sloppy habits gradually erode a team\'s trust.',
            },
            {
              term: 'quietly compound',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Accumulate gradually until small care or small neglect shapes an entire system.',
              example: 'Small shortcuts quietly compound until nobody wants to touch the shared files.',
            },
          ],
        },
        {
          theme: 'Care Without Perfectionism',
          jaTheme: '完璧主義ではない誇り',
          items: [
            {
              term: 'proportion',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Good judgment about which details deserve deep care and which simply need to ship.',
              example: 'Careful work requires proportion so you do not spend three hours polishing a throwaway memo.',
            },
            {
              term: 'future-proof',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Prepare notes or work cleanly so someone revisiting it months later understands immediately.',
              example: 'Adding two plain sentences of context future-proofs a spreadsheet for the next teammate.',
            },
            {
              term: 'conscientious',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Thoughtfully attentive to duties and other people\'s needs.',
              example: 'Conscientious colleagues notice loose ends before they turn into emergencies.',
            },
            {
              term: 'steadily',
              pos: 'adv',
              depth: 'core',
              meaning: 'With calm consistency rather than anxious bursts.',
              example: 'Doing careful work steadily is easier when you stop rushing at the start.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Nobody is likely to notice if I skip ___, yet taking that extra minute changes ___',
          note: 'Connects an invisible detail directly to human respect or downstream trust.',
        },
        {
          frame: 'Careful work is not the same as perfectionism: perfectionism worries about ___, while care asks ___',
          note: 'Draws a crisp, mature distinction that guards against burnout.',
        },
      ],
      distinctions: [
        {
          pair: 'thorough vs. perfectionistic',
          difference:
            'Thorough means covering what genuinely matters for durability and other people\'s ease, then stopping cleanly; perfectionistic means obsessing over trivial polish out of anxiety and missing deadlines.',
        },
        {
          pair: 'conscientious vs. obsessive',
          difference:
            'Conscientious reflects calm responsibility and proportion; obsessive reflects rigid fixation that drains joy and judgment.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Name one hidden detail you respect',
          prompt:
            'Think of a small unseen habit in your work or someone else\'s craft (clear file naming, sanded drawer backs, clean kitchen prep, verified dates) that few people ever praise aloud.',
        },
        {
          id: 'w2',
          label: 'Trace who it quietly helps',
          prompt:
            'Even if no boss or audience applauds, how does that unseen care help a future teammate, a stranger, or your own peace of mind?',
        },
        {
          id: 'w3',
          label: 'Draw the line against perfectionism',
          prompt:
            'When does caring about hidden details cross into wasted time or stubborn perfectionism under real deadlines?',
        },
        {
          id: 'w4',
          label: 'State your working ethic simply',
          prompt:
            'In one plain sentence, what internal rule decides where you slow down and where you let "clean and finished" be enough?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Leaving Clear Notes for the Next Person',
        text:
          'To me, doing careful work when nobody is watching means thinking kindly about the next person who will touch my task. In my office, we share customer records across three shifts. When a day gets hectic, it would be easy to leave messy shorthand notes and rush home, knowing my manager rarely checks individual entries.\n\nInstead, I spend two extra minutes writing clear dates, naming attached files neatly, and double-checking phone numbers before logging off. Almost nobody sends a thank-you email for tidy folders, yet I know what a relief it feels like when I open a teammate\'s clean record during a busy morning. Careful work is a quiet gift to future coworkers, and often to my own future self.',
        craftNote:
          'Grounds an abstract virtue (integrity) in an instantly recognizable office habit (clean handoff notes and file names).',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Craftsmanship Versus Anxious Perfectionism',
        text:
          'Doing careful work on unseen details is genuinely admirable, yet it only stays healthy when paired with proportion. Early in my career, I confused being thorough with agonizing over every font margin on a draft nobody would read twice. That was not craftsmanship; it was anxiety dressed up as high standards, and it made me slow on the things that actually mattered.\n\nReal care asks a sharper question: will cutting corners here quietly hurt someone six months from now? If I am writing code, labeling electrical wiring, or checking contract numbers, invisible sloppiness compounds into expensive failures later, so slowing down to double-check is pure responsibility. On the other hand, if I am drafting quick meeting notes for four peers, clarity beats spotless formatting every time. Good judgment is knowing which unseen corners hold real structural weight, and giving those corners your full respect while letting minor polish go.',
        craftNote:
          'Sharpens the prompt by separating durable craftsmanship from perfectionism through concrete, high-contrast examples.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Unpainted Back of the Cabinet',
        text:
          'Years ago I watched my grandfather sand the back panel of a small pine bookcase he was building for my bedroom. Even as a teenager, I pointed out that the back would sit pressed against drywall for decades where nobody would ever see a splinter. He did not give a speech about morality; he just shrugged, brushed pale sawdust off his sleeve, and said, "I\'ll know it\'s rough every time I walk past it."\n\nThat remark has outlasted nearly every formal career lesson I heard afterward. In adult work, much of our daily environment quietly encourages surface speed: polish the slide deck, hit the quarterly number, leave the tangled mess behind the curtain for the next quarter\'s team. Resisting that habit is not about chasing impossible perfection under tight deadlines. Sometimes a rough draft genuinely needs to move fast.\n\nYet choosing to finish unseen seams cleanly, verifying a quote nobody will fact-check, leaving a shared workspace ready for the morning shift, trains something deeper than reputation. Private habits do not stay neatly fenced inside one job; the quiet care you practice with nobody watching gradually becomes the steadiness people feel around you everywhere else.',
        craftNote:
          'Opens with a memorable human scene (a grandfather sanding pine), acknowledges real deadline pressures fairly, and lands on a calm philosophical close.',
      },
    ],
  },

  'x08-004': {
    id: 'x08-004',
    intro:
      'Taking real pride in your work is healthy, yet letting a job title swallow your entire sense of self leaves you fragile when schedules, health, or employers shift. Explore where honest dedication belongs and where firm human boundaries begin.',
    jaIntro:
      '仕事に誇りと責任を持つことは大切ですが、職種や肩書きと自分の価値を完全に同一化してしまうと、休息や家族、自分の信念とのバランスが崩れやすくなります。誠実な仕事観と健全な境界線のあり方を考えてみましょう。',
    styles: ['Reflective', 'Analytical', 'Persuasive'],
    lexicon: {
      groups: [
        {
          theme: 'Dedication & Professional Pride',
          jaTheme: '仕事への誇りと責任感',
          items: [
            {
              term: 'take pride in',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Care deeply about doing honest, dependable work without boasting.',
              example: 'You can take pride in your craft without letting your employer own your evenings.',
            },
            {
              term: 'dependable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Trusted by teammates to keep promises and deliver steadily.',
              example: 'Being dependable means communicating clear limits early, not saying yes to everything.',
            },
            {
              term: 'vocation',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Work felt as a meaningful calling or contribution to others.',
              example: 'Even when teaching feels like a vocation, teachers still need real weekends and fair pay.',
            },
            {
              term: 'pull my weight',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Do your fair share of effort reliably on a team.',
              example: 'I always pull my weight during work hours so I can log off cleanly at six.',
            },
            {
              term: 'integrity',
              pos: 'noun',
              depth: 'core',
              meaning: 'Refusing to compromise basic honesty or personal principles for convenience.',
              example: 'Workplace dedication should end the moment a task collides with personal integrity.',
            },
          ],
        },
        {
          theme: 'Over-Identification & Burnout Signals',
          jaTheme: '仕事との同一化と燃え尽き',
          items: [
            {
              term: 'tie my self-worth to',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Measure your whole value as a human being by job prestige or promotions.',
              example: 'When you tie your self-worth to a title, one bad review feels like a personal collapse.',
            },
            {
              term: 'burnout',
              pos: 'noun',
              depth: 'core',
              meaning: 'Deep emotional, mental, and physical depletion caused by prolonged overwork.',
              example: 'Burnout rarely announces itself overnight; it sneaks in as cynicism and flat exhaustion.',
            },
            {
              term: 'always-on culture',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Workplace habits expecting instant replies late at night or during vacations.',
              example: 'Always-on culture mistakes fast midnight replies for genuine strategic judgment.',
            },
            {
              term: 'hollow out',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Gradually empty friendships, curiosity, and rest from life outside the office.',
              example: 'Unchecked overtime can quietly hollow out the very relationships you are working to support.',
            },
            {
              term: 'fragile',
              pos: 'adj',
              depth: 'core',
              meaning: 'Easily shaken when one pillar (such as a job or company) disappears.',
              example: 'An identity resting on a single paycheck is dangerously fragile during layoffs.',
            },
          ],
        },
        {
          theme: 'Holding Firm Human Boundaries',
          jaTheme: '人間らしい境界線を引く',
          items: [
            {
              term: 'draw a firm line',
              pos: 'collocation',
              depth: 'core',
              meaning: 'State and protect a clear boundary calmly without apology.',
              example: 'I draw a firm line around family dinners and Sunday mornings.',
            },
            {
              term: 'sustainable pace',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A working rhythm you can keep up for years without breaking down.',
              example: 'Good managers protect a sustainable pace instead of rewarding heroic exhaustion.',
            },
            {
              term: 'unowned',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Belonging purely to your private life, health, and curiosity, outside any contract.',
              example: 'Protecting unowned hours makes me sharper and kinder when I return to my desk.',
            },
            {
              term: 'firmly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Calmly, politely, and without wavering under pressure.',
              example: 'Saying no firmly on Friday afternoon protects the quality of Monday\'s work.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Work deserves my [attention/care], yet it should never own my ___',
          note: 'States a clean, dignified boundary without dismissing honest effort.',
        },
        {
          frame: 'What looks like admirable devotion at twenty-five can quietly turn into ___ by thirty-five if ___',
          note: 'Traces long-term consequences with calm adult perspective.',
        },
      ],
      distinctions: [
        {
          pair: 'burnout vs. ordinary fatigue',
          difference:
            'Ordinary fatigue heals after a quiet weekend and two solid nights of sleep; burnout persists even after rest, bringing emotional numbness, dread, and cynicism.',
        },
        {
          pair: 'dedicated vs. workaholic',
          difference:
            'Dedicated means bringing sincere focus and care while on duty and resting cleanly afterward; workaholic means using nonstop work to outrun rest, anxiety, or private life.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Define healthy belonging',
          prompt:
            'How much of your identity feels healthy to invest in your work (craft pride, curiosity, usefulness) before it becomes too much?',
        },
        {
          id: 'w2',
          label: 'Locate the exact collision lines',
          prompt:
            'Name two concrete boundaries where work must stop (sleep, family milestones, ethical lines, off-hours rest).',
        },
        {
          id: 'w3',
          label: 'Engage the tough counterargument',
          prompt:
            'What about genuine crunch seasons, small-business ownership, or urgent care professions where rigid nine-to-five rules cannot always apply?',
        },
        {
          id: 'w4',
          label: 'Picture a whole, balanced identity',
          prompt:
            'Outside your job title, what roles, relationships, or quiet habits anchor who you are even if your career changed tomorrow?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Analytical',
        title: 'Why a Job Should Not Be Your Only Pillar',
        text:
          'Work takes up a large slice of adult life, so it is natural to take pride in doing it well. Still, letting your job define your entire identity is risky for a simple reason: jobs can change overnight through layoffs, company closures, or sudden illness. If your whole self-worth is tied to one title, losing that role feels like losing yourself.\n\nHealthy dedication means pulling your weight during work hours, keeping promises to teammates, and treating colleagues fairly. Yet dedication should stop cleanly when it harms basic sleep, family care, or personal integrity. Building an identity with several sturdy legs, such as friendships, hobbies, and community ties, makes life both happier and much safer.',
        craftNote:
          'Uses a clear, memorable structural image ("several sturdy legs") to argue calmly against over-identifying with a job title.',
      },
      {
        depth: 'Developing',
        angle: 'Persuasive',
        title: 'Boundaries Are Not Laziness',
        text:
          'In many workplaces, always-on culture quietly rewards whoever answers messages fastest at ten p.m., treating exhaustion like proof of loyalty. That habit deserves clear pushback. Drawing a firm line around rest, family dinners, and weekends is not a sign of low ambition; it is the foundation of reliable adult judgment.\n\nOf course, real jobs occasionally face genuine emergencies: a hospital surge, a product outage, or a brief harvest crunch where stepping up matters. Showing up during rare crises is part of teamwork. The problem starts when poor planning turns every ordinary week into a fake emergency that hollows out people\'s private lives. Overworked employees do not think more clearly; they make sloppy mistakes, snap at coworkers, and drift steadily into burnout.\n\nIf we want people who bring sincere craft and steady ethics to their roles for decades, we should celebrate sustainable pacing, honor honest boundaries, and stop confusing constant availability with dedication.',
        craftNote:
          'Anticipates the strongest counterargument (real emergencies) fairly before dismantling chronic "always-on" pressure.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'A Serious Craft Inside a Larger Life',
        text:
          'For the first six years of my career, I wore my busyness like an overcoat I never took off indoors. Answering emails on train platforms and checking spreadsheets during family holidays felt faintly heroic at the time, as though constant availability proved I was indispensable. It took missing my niece\'s recital for a routine report nobody even read until Tuesday to expose how flimsy that bargain really was.\n\nSince then, I have tried to hold a cleaner distinction. I still care deeply about doing thorough, honorable work; half-hearted effort feels miserable regardless of how few hours you spend at a desk. Yet I now treat my career as one serious room inside a much larger house rather than the whole building. Dedication belongs inside the hours I promised and the craft I signed my name to. It ends firmly at three thresholds: chronic sleep loss, repeated broken promises to people I love, and any request that asks me to bend basic honesty.\n\nOddly, loosening my grip on work as identity made me calmer and better at my job. When a paycheck no longer carries the weight of your entire worth, you can think clearly, speak candidly, and walk home at six with your life still intact.',
        craftNote:
          'Grounds a mature ethical stance in one sharp regret (the missed recital), then frames work gracefully as "one serious room inside a larger house."',
      },
    ],
  },

  'c02-008': {
    id: 'c02-008',
    intro:
      'Productivity advice online loves complex dashboards and color-coded apps, yet the systems people actually keep using on tired Wednesdays are almost always humble and clear. Explain a habit or organization system that truly holds up in real life.',
    jaIntro:
      '巷には複雑な仕事術や多機能なアプリがあふれていますが、疲れた水曜日にも本当に機能する仕組みは、たいてい驚くほどシンプルです。自分の集中と段取りを実際に支えてくれている習慣をわかりやすく説明してみましょう。',
    styles: ['Analytical', 'Conversational', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Capture, Triage & Prioritizing',
          jaTheme: '書き出しと優先順位づけ',
          items: [
            {
              term: 'brain dump',
              pos: 'noun',
              depth: 'core',
              meaning: 'Writing down every loose task or worry quickly so your head can clear.',
              example: 'Starting Monday with a five-minute brain dump stops small errands from rattling around my skull.',
            },
            {
              term: 'triage',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Sort incoming tasks quickly by true urgency and impact rather than arrival order.',
              example: 'Learning to triage my inbox each morning saved me from answering trivial notes first.',
            },
            {
              term: 'narrow down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Trim a long wish list into two or three realistic priorities.',
              example: 'I narrow down my daily list to three concrete tasks so the page never looks hopeless.',
            },
            {
              term: 'non-negotiable',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Essential enough to complete first before minor requests enter.',
              example: 'Identifying one non-negotiable goal each morning keeps busy days from scattering.',
            },
            {
              term: 'at a glance',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Clearly visible in a single quick look without clicking through menus.',
              example: 'A paper desk pad lets me see the whole week at a glance.',
            },
          ],
        },
        {
          theme: 'Protecting Focus Windows',
          jaTheme: '集中する時間を守る',
          items: [
            {
              term: 'time-block',
              pos: 'verb',
              depth: 'core',
              meaning: 'Assign dedicated stretches on a calendar to specific tasks.',
              example: 'I time-block ninety minutes every morning for writing before opening chat.',
            },
            {
              term: 'batch',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Group similar small tasks together (bills, replies, phone calls) into one clean block.',
              example: 'Batching small administrative emails at four o\'clock keeps my mornings calm.',
            },
            {
              term: 'context switching',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Jumping rapidly between unrelated tasks, which quietly drains focus.',
              example: 'Cutting down on context switching did more for my output than working later hours.',
            },
            {
              term: 'single-task',
              pos: 'verb',
              depth: 'core',
              meaning: 'Give complete attention to one job at a time until a natural stopping point.',
              example: 'Closing extra browser tabs helps me single-task without drifting.',
            },
            {
              term: 'cleanly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Orderly, completely, and without stray loose ends.',
              example: 'Ending the workday cleanly makes starting tomorrow almost effortless.',
            },
          ],
        },
        {
          theme: 'Systems That Actually Survive',
          jaTheme: '長続きするシンプルな仕組み',
          items: [
            {
              term: 'low-friction',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Requiring so little setup effort that you still follow it when tired.',
              example: 'A pocket notebook stays low-friction because it never asks for a password or update.',
            },
            {
              term: 'weekly reset',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A brief recurring review to clear stray notes, check upcoming dates, and tidy up.',
              example: 'My fifteen-minute Sunday weekly reset prevents Monday morning surprises.',
            },
            {
              term: 'stick with',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Continue using a habit steadily over months rather than abandoning it early.',
              example: 'The best planning method is simply the one boring enough that you stick with it.',
            },
            {
              term: 'overengineered',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Needlessly complicated with extra rules, tags, or tools that slow you down.',
              example: 'Most productivity spreadsheets fail because they are overengineered for real human days.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I used to think staying organized required ___; eventually I realized all I needed was ___',
          note: 'Contrasts complex myths against a crisp, workable personal rule.',
        },
        {
          frame: 'The reason [system] survives even on chaotic weeks is simple: ___',
          note: 'Explains the underlying design principle cleanly for a reader.',
        },
      ],
      distinctions: [
        {
          pair: 'organized vs. rigid',
          difference:
            'Organized creates calm clarity that bends smoothly when surprises happen; rigid breaks down or sparks panic the moment a plan shifts by fifteen minutes.',
        },
        {
          pair: 'efficient vs. effective',
          difference:
            'Efficient means finishing a task quickly with minimal waste; effective means choosing the right task worth doing in the first place.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・鑑賞眼・わかりやすい説明',
      steps: [
        {
          id: 'w1',
          label: 'Name the actual habit plainly',
          prompt:
            'Describe your real system (index card, Sunday calendar reset, three-item morning list, kitchen timer) clearly enough that a stranger could try it tomorrow.',
        },
        {
          id: 'w2',
          label: 'Critique what failed before it',
          prompt:
            'What popular productivity method or app did you try and drop, and why did it break under ordinary stress?',
        },
        {
          id: 'w3',
          label: 'Explain the exact mechanism',
          prompt:
            'What specific mental friction (overwhelm, forgetting appointments, context switching) does your habit solve cleanly?',
        },
        {
          id: 'w4',
          label: 'Add one realistic caveat',
          prompt:
            'When does your system still wobble, and how do you reset without guilt instead of quitting altogether?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Three Lines in a Plain Notebook',
        text:
          'What keeps me organized is a simple habit I follow every weekday evening before shutting down my computer. I open a small lined notebook beside my keyboard and write down exactly three priorities for the next morning. Not twelve chores, not vague hopes, just three concrete jobs that truly matter.\n\nBefore I started doing this, I used to open my email first thing at nine o\'clock and let other people\'s small requests steer my entire day. Now, when I sit down with coffee, I can see my plan at a glance and tackle the hardest item first. Sometimes an urgent surprise still interrupts my afternoon, of course, yet having those three clear lines in ink keeps me calm and prevents small duties from piling up.',
        craftNote:
          'Explains a simple tool clearly step-by-step and contrasts the "before" panic against the "after" clarity.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Quitting Complex Apps for a Fifteen-Minute Sunday Reset',
        text:
          'If trying productivity apps were a competitive sport, I would own several gold medals. Over the past five years, I have built color-coded digital boards, habit trackers with cheerful streaks, and nested folders that looked gorgeous for roughly nine days before collapsing the second work got genuinely busy. Organizing my organizer slowly became a sneaky way to avoid actual tasks.\n\nThe only habit I have actually stuck with is absurdly low-tech: a fifteen-minute weekly reset every Sunday around five p.m. With a mug of tea, I look over the coming seven days on one plain calendar, batch errands like pharmacy pickups or bill payments onto two open slots, and do a quick brain dump of lingering loose ends onto a single sheet of scrap paper. Nothing syncs with AI, and nothing pings me with badges. Yet waking up Monday already knowing where the heavy meetings sit takes half the noise out of the whole week.',
        craftNote:
          'Uses witty self-critique ("organizing my organizer") to make the case for low-friction simplicity persuasively and warmly.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Designing Organization for Your Tiredest Self',
        text:
          'Most productivity systems look admirable when designed on a rested Sunday afternoon and crumble completely by Thursday at four o\'clock. The flaw is rarely lack of willpower; it is building a workflow for your sharpest mood instead of your tiredest one.\n\nThe system that genuinely holds up for me rests on two quiet principles: lowering capture friction and separating planning from doing. Throughout the day, every stray task, grocery item, or follow-up goes straight into one plain inbox list without sorting, tagging, or judging. Then, once each morning before opening chat, I triage that list, narrow down two non-negotiable deep-work blocks, and batch minor replies into a single thirty-minute window after lunch. Keeping those modes separate cuts down heavily on context switching, which quietly costs more energy than hard problems ever do.\n\nJust as importantly, the system expects imperfection. When a chaotic week derails the schedule, I do not carry over a guilt-inducing wall of forty overdue items; I clear the page, keep what still matters, and begin cleanly again. Good organization bends like bamboo rather than snapping like glass.',
        craftNote:
          'Delivers a clear, original diagnostic insight ("building for your tiredest self") backed by concrete workflow mechanics and an apt closing simile.',
      },
    ],
  },

  'c08-004': {
    id: 'c08-004',
    intro:
      'Learning another language is rarely a straight staircase; it moves through bright bursts of discovery, humbling plateaus, and unexpected moments when a sentence finally lands without translation. Trace your own path honestly.',
    jaIntro:
      '語学の学習は一直線の上達ではなく、手応えを感じる瞬間と長い停滞期、言葉につまるもどかしさが交互に訪れます。学び始めたきっかけ、今も難しい壁、そして確かに変わった自分を率直に振り返ってみましょう。',
    styles: ['Personal', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Starting Spark & Daily Practice',
          jaTheme: '学び始めた動機と日々の積み重ね',
          items: [
            {
              term: 'immerse myself in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Surround your everyday life steadily with authentic audio, reading, and talk.',
              example: 'Listening to short cooking podcasts helped me immerse myself in natural spoken English.',
            },
            {
              term: 'keep at it',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Continue practicing gently day after day even when progress looks slow.',
              example: 'Ten steady minutes every morning mattered far more than weekend cramming, as long as I kept at it.',
            },
            {
              term: 'pick up naturally',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Absorb phrases and tone organically through exposure rather than raw drilling.',
              example: 'Reading short essays helped me pick up natural transitions I never noticed in textbooks.',
            },
            {
              term: 'ear for rhythm',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An intuitive sense for natural stress, pacing, and phrasing in another tongue.',
              example: 'Reading favorite paragraphs aloud slowly trained my ear for rhythm.',
            },
            {
              term: 'consistently',
              pos: 'adv',
              depth: 'core',
              meaning: 'Steadily across weeks and months without dramatic sprints and long quits.',
              example: 'Writing one honest paragraph consistently built more confidence than memorizing ten word lists.',
            },
          ],
        },
        {
          theme: 'Plateaus, Stumbles & Self-Consciousness',
          jaTheme: '停滞期と照れ・つまずき',
          items: [
            {
              term: 'plateau',
              pos: 'noun',
              depth: 'core',
              meaning: 'A long stretch where effort stays high yet visible improvement seems paused.',
              example: 'The intermediate plateau feels strange because you understand almost everything yet hesitate when speaking.',
            },
            {
              term: 'translate in my head',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Build a sentence mentally in your first language and convert it word by word.',
              example: 'Whenever I get nervous, I slip back into translating in my head and lose half a beat.',
            },
            {
              term: 'tongue-tied',
              pos: 'adj',
              depth: 'core',
              meaning: 'Temporarily unable to find smooth words out of self-consciousness or rush.',
              example: 'Fast casual jokes around a loud dinner table can still leave me tongue-tied.',
            },
            {
              term: 'nuance',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A subtle shade of warmth, politeness, irony, or precision between close words.',
              example: 'Grasping emotional nuance takes far longer than passing a grammar test.',
            },
            {
              term: 'lag a beat behind',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Arrive with the right phrasing one second after the conversational moment passed.',
              example: 'My humor in English still lags a beat behind my actual thoughts.',
            },
          ],
        },
        {
          theme: 'Breakthroughs & New Selfhood',
          jaTheme: '手応えと広がる世界',
          items: [
            {
              term: 'click into place',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Suddenly make intuitive sense after months of patient effort.',
              example: 'One afternoon, phrasal verbs stopped feeling random and finally began to click into place.',
            },
            {
              term: 'hold my own',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Participate calmly and credibly in real conversation without relying on rescue.',
              example: 'For the first time last autumn, I could hold my own during an unscripted dinner debate.',
            },
            {
              term: 'direct access',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Ability to read a writer, film, or joke firsthand without translation filters.',
              example: 'Having direct access to foreign newspapers and novels makes the world feel wider.',
            },
            {
              term: 'unfiltered',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Experienced straight in the original voice with its natural rhythm intact.',
              example: 'Hearing an author read an essay unfiltered gave me a thrill no summary could match.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I first started learning [language] for [practical reason], yet what keeps me going now is ___',
          note: 'Traces how initial motivation deepened into genuine personal attachment.',
        },
        {
          frame: 'The moment I realized real progress had happened was not a test score, but the day ___',
          note: 'Anchors improvement in one authentic lived milestone.',
        },
      ],
      distinctions: [
        {
          pair: 'fluent vs. articulate',
          difference:
            'Fluent means speaking smoothly and steadily without long freezes; articulate means choosing exact, thoughtful words that capture subtle feelings and ideas clearly.',
        },
        {
          pair: 'memorize vs. internalize',
          difference:
            'Memorize stores a rule or word temporarily for recall on a quiz; internalize makes a phrase feel so familiar that it rises naturally inside real conversation or writing.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・鑑賞眼・わかりやすい説明',
      steps: [
        {
          id: 'w1',
          label: 'Trace the true starting spark',
          prompt:
            'Why did you first pick up this language (work, travel, a film, a song, family), and how has your reason evolved since?',
        },
        {
          id: 'w2',
          label: 'Diagnose your current real hurdle',
          prompt:
            'Pinpoint one exact sticking point right now (fast casual idioms, humor timing, small prepositions, freezing in groups) instead of saying "speaking is hard."',
        },
        {
          id: 'w3',
          label: 'Spotlight one unmistakable milestone',
          prompt:
            'Recall one specific real-life moment (laughing at an English joke on first hearing, writing an email without checking a dictionary, helping a lost traveler) that proved you had grown.',
        },
        {
          id: 'w4',
          label: 'Notice what study method actually worked',
          prompt:
            'Which specific habit helped more than textbook drills, and why did it stick?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'From Travel Phrases to Real Conversations',
        text:
          'I began studying English seriously four years ago because I wanted to travel comfortably on my own and read books without waiting for translations. At first, I treated it like a school subject, memorizing vocabulary lists and grammar rules every evening. That helped my reading, yet whenever someone spoke fast in real life, I froze and felt tongue-tied.\n\nThe hardest challenge for me is still catching casual idioms and replying quickly without translating in my head. However, listening to short interviews every morning and writing brief diary entries consistently made a steady difference. Last month, a Canadian traveler asked me for train directions during a sudden schedule delay, and I explained the whole reroute calmly without panicking. It was a small ten-minute talk, yet walking away afterward, I finally felt the miles behind me.',
        craftNote:
          'Replaces vague claims of "improving" with a sharp contrast (flashcards vs. real-time delay advice) that feels earned and authentic.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Life on the Intermediate Plateau',
        text:
          'Nobody warns you how strange the intermediate plateau feels when learning English. Early on, every week brings obvious fireworks: you order coffee, follow a simple sitcom, and read your first short story without stopping every two lines. Then you hit a long, quiet flat stretch where you understand ninety percent of what you hear, yet your own sentences still sound slightly stiffer than the person you actually are.\n\nMy biggest frustration right now is humor and tone. In my native language, I can tease a friend lightly or soften a disagreement with one small word. In English, the exact nuance still lags a beat behind, so by the time I find the witty reply, the table has already moved on to dessert. Even so, keeping at it through novels and voice notes with a patient exchange partner has slowly changed my ear. Yesterday I realized I had read three full chapters before noticing I was not translating a single line.',
        craftNote:
          'Captures the exact lived texture of intermediate L2 fluency (the one-beat lag in humor) with lively warmth and precision.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Building Another Room Inside Your Voice',
        text:
          'I started studying English out of plain career necessity, expecting little more than a practical tool for international calls and technical reading. What I did not anticipate was how slowly inhabiting a second language alters the furniture of your own thinking.\n\nThe stubborn challenges remain humbling even after years of practice. Small prepositions refuse tidy logic, casual idioms shift with geography, and emotional precision still demands patient listening before a phrase truly clicks into place. Writing in English forced me to confront an uncomfortable habit: hiding behind vague textbook abstractions whenever I lacked an exact ordinary verb. Learning to replace inflated expressions with plain, tactile English has quietly sharpened how I write in my first language as well.\n\nThe real reward, though, arrives in moments of direct, unfiltered contact: catching the dry irony inside a short story, holding my own in an unscripted late-night talk with a stranger, or realizing that a slightly different, calmer version of my personality thinks inside this tongue. I may always carry an accent and occasionally search for a word, yet the door English opened feels permanently part of who I am.',
        craftNote:
          'Moves cleanly from utilitarian origins through honest linguistic friction into an understated insight about voice and bilingual selfhood.',
      },
    ],
  },

  'c09-016': {
    id: 'c09-016',
    intro:
      'A favorite school subject rarely wins us over because it was easy; more often, one sharp question, experiment, or teacher suddenly showed us a new lens for reading the real world. Look back at the class that genuinely hooked your curiosity.',
    jaIntro:
      '学校で好きだった科目は、単に点数が取りやすかったからではなく、世界の見え方を変えてくれた問いや先生の一言に惹かれた記憶と結びついていることが多いものです。夢中になった科目と、大人になった今も残っている視点を振り返ってみましょう。',
    styles: ['Personal', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Spark of Curiosity',
          jaTheme: '知的好奇心に火がつく瞬間',
          items: [
            {
              term: 'hooked on',
              pos: 'adj',
              depth: 'core',
              meaning: 'Deeply drawn in and eager to explore more on your own.',
              example: 'One map of ancient trade winds got me hooked on physical geography.',
            },
            {
              term: 'come alive',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Stop feeling like dry textbook facts and suddenly feel vivid and real.',
              example: 'History finally came alive when we read ordinary soldiers\' letters instead of memorizing battle dates.',
            },
            {
              term: 'connect the dots',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Notice surprising hidden links between facts that used to look separate.',
              example: 'Biology taught me how to connect the dots between soil health and local weather.',
            },
            {
              term: 'click',
              pos: 'verb',
              depth: 'core',
              meaning: 'Fall neatly into sudden, clear understanding.',
              example: 'When geometry proofs finally clicked, every diagram looked like a clean riddle.',
            },
            {
              term: 'curiosity',
              pos: 'noun',
              depth: 'core',
              meaning: 'Genuine desire to ask why and look closer beyond exam grades.',
              example: 'Good classes reward curiosity even when a student\'s first guess turns out wrong.',
            },
          ],
        },
        {
          theme: 'Teacher, Method & Classroom Air',
          jaTheme: '教師の工夫と授業の空気',
          items: [
            {
              term: 'hands-on experiment',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Practical lab or studio trial where students test ideas directly.',
              example: 'One messy hands-on experiment taught more chemistry than twenty pages of formulas.',
            },
            {
              term: 'rote memorization',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Repeating lists or dates mechanically for tests without real understanding.',
              example: 'I dreaded subjects built purely around rote memorization.',
            },
            {
              term: 'open-ended question',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A prompt with no single textbook key, inviting real reasoning and debate.',
              example: 'Our literature teacher opened every Friday with one sharp open-ended question.',
            },
            {
              term: 'unflappable',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Calm, amused, and completely steady even when a classroom experiment misfires.',
              example: 'Mr. Sato\'s unflappable humor made nobody afraid to ask a naive question.',
            },
            {
              term: 'patiently',
              pos: 'adv',
              depth: 'core',
              meaning: 'Taking careful time to unpack confusion without rushing to the answer.',
              example: 'She walked patiently through our wrong proofs until we spotted the hidden slip ourselves.',
            },
          ],
        },
        {
          theme: 'Lasting Ways of Seeing',
          jaTheme: '大人になっても残る視点',
          items: [
            {
              term: 'lens',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A lasting mental angle or habit of noticing carried into adult life.',
              example: 'Earth science gave me a quiet lens for reading river bends and hillside rock.',
            },
            {
              term: 'primary source',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A firsthand diary, letter, speech, or record written during the actual era.',
              example: 'Comparing two conflicting primary sources taught me healthy skepticism early.',
            },
            {
              term: 'stick with me',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Stay vivid in memory and everyday judgment decades after graduation.',
              example: 'Even though I forgot half the equations, the habit of testing assumptions stuck with me.',
            },
            {
              term: 'skeptical',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Thoughtfully questioning claims and checking evidence before accepting them.',
              example: 'Statistics class left me healthily skeptical of dramatic chart headlines.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I never expected to love [subject], mostly because it looked like ___; what changed everything was ___',
          note: 'Creates narrative turning-point energy right from the first sentence.',
        },
        {
          frame: 'Long after forgetting the exam dates [or formulas], I still carry [subject]\'s quiet habit of ___',
          note: 'Connects school memory meaningfully to who you are today.',
        },
      ],
      distinctions: [
        {
          pair: 'memorize vs. understand',
          difference:
            'Memorize lets you repeat an answer intact on Friday\'s quiz; understand lets you rebuild the idea in your own words and apply it to an unfamiliar problem years later.',
        },
        {
          pair: 'fascinating vs. easy',
          difference:
            'Fascinating pulls your attention deeply precisely because it has layers and puzzles worth exploring; easy simply offers low resistance.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・鑑賞眼・わかりやすい説明',
      steps: [
        {
          id: 'w1',
          label: 'Name the subject and your first impression',
          prompt:
            'Which school class surprised or hooked you most, and what did you think of it before that spark arrived?',
        },
        {
          id: 'w2',
          label: 'Recall one concrete classroom moment',
          prompt:
            'Remember a single map, lab mistake, poem, debate, or teacher remark that made the subject suddenly come alive.',
        },
        {
          id: 'w3',
          label: 'Explain why its method worked',
          prompt:
            'What made this class genuinely engaging compared with dry rote-memorization classes?',
        },
        {
          id: 'w4',
          label: 'Trace the adult echo',
          prompt:
            'What quiet way of reading news, nature, people, or arguments still sticks with you from that classroom today?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'How Maps Made the World Real',
        text:
          'My favorite subject in school was always geography. While some classmates thought it was just memorizing capital cities for quizzes, I loved how maps helped me connect the dots between weather, mountains, rivers, and everyday human life. Seeing why a port city grew where two rivers met made distant news stories suddenly feel real and logical.\n\nOur teacher kept huge rolled paper maps in the corner and often asked us to predict what crops or clothing belonged to a region just by looking at its latitude and coastline. That open-ended approach rewarded curiosity instead of rote memorization. Even today, whenever I visit an unfamiliar town or read about a faraway country, I still open a terrain map first to understand how the land shapes daily life.',
        craftNote:
          'Separates true geographic reasoning from dry quiz trivia using one vivid classroom detail (predicting crops from coastlines).',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Chemistry With an Unflappable Teacher',
        text:
          'If you had told thirteen-year-old me that chemistry would become my favorite high-school class, I would have laughed out loud. I was terrible at neat handwriting, easily bored by long equation sheets, and mildly suspicious of anything involving safety goggles. Then I landed in Ms. Navarro\'s third-period lab.\n\nMs. Navarro treated every hands-on experiment like a small kitchen mystery. Whenever a group added the wrong drop and turned a clear solution murky brown, she never sighed or jumped straight to the answer key. Instead, she leaned over the counter with an amused grin and asked, "Great, now what clues just walked into the beaker?" Suddenly mistakes stopped feeling embarrassing and started feeling useful. Half the formulas have faded from my memory since graduation, yet that calm instinct to look closely at what went wrong instead of panicking still rescues me at work every week.',
        craftNote:
          'Uses a single piece of quoted classroom dialogue to bring a great teacher alive and explain why a tough subject clicked.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Reading Two Letters About the Same Afternoon',
        text:
          'For years I assumed history was simply a tall filing cabinet of kings, treaties, and dates you stacked neatly until exam week and forgot by July. Everything shifted in eleventh grade when a quiet, sharp-eyed teacher banned textbook summaries for a month and handed us two conflicting primary sources about the exact same nineteenth-century factory strike: a polite mill owner\'s ledger and a teenage loom worker\'s letter home.\n\nReading those pages side by side made the subject come alive in an unsettling, thrilling way. Neither writer was lying in the cartoonish sense, yet each noticed completely different facts, left out awkward costs, and shaped the afternoon around their own fears. For the first time, school felt less like absorbing finished verdicts and more like learning how to read carefully.\n\nDecades later, I rarely need to recall exact parliamentary years, yet that classroom lens remains active every morning I open a newspaper. Whenever a headline sounds overly tidy, I still find myself asking whose letter is missing from the table.',
        craftNote:
          'Focuses on one unforgettable pedagogical move (two conflicting primary sources) and follows its lasting intellectual echo cleanly into adulthood.',
      },
    ],
  },

  'x08-003': {
    id: 'x08-003',
    intro:
      'Adults grow deeply comfortable inside areas where they already look capable, which makes stepping back to square one strangely exposing. Write about picking up a demanding skill from scratch, or unlearning an old habit, and what the clumsy early months taught you.',
    jaIntro:
      '大人になって得意分野ができるほど、まったくの初心者に戻って不格好な失敗を重ねることには勇気がいります。新しい技術に一から挑んだ経験や、古い癖を手放した過程が、忍耐やプライドについて教えてくれたことを描いてみましょう。',
    styles: ['Reflective', 'Personal', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Clumsy Early Attempts',
          jaTheme: 'ぎこちない最初の段階',
          items: [
            {
              term: 'from scratch',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Starting at the very beginning with zero prior muscle memory or advantage.',
              example: 'Learning lap swimming from scratch at thirty felt humbling from the very first breath.',
            },
            {
              term: 'awkward stage',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The stretch where your taste clearly sees how far behind your hands still lag.',
              example: 'Most people quit during the awkward stage, right before small gains start showing.',
            },
            {
              term: 'fumble',
              pos: 'verb',
              depth: 'core',
              meaning: 'Handle a tool, step, or chord clumsily while still learning control.',
              example: 'My fingers fumbled every guitar chord transition for the first six weeks.',
            },
            {
              term: 'unlearn',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Consciously break an ingrained automatic habit to replace it with a truer one.',
              example: 'Unlearning two-finger fast typing felt slower at first than never having typed at all.',
            },
            {
              term: 'stiffly',
              pos: 'adv',
              depth: 'core',
              meaning: 'With tense, overly controlled motion caused by trying too hard.',
              example: 'I gripped the wooden paddle stiffly until the coach reminded me to breathe.',
            },
          ],
        },
        {
          theme: 'Ego, Humility & Patience',
          jaTheme: 'プライド・謙虚さ・忍耐',
          items: [
            {
              term: 'bruised ego',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The sting of embarrassment when a capable adult suddenly looks unskilled.',
              example: 'Standing in a beginner class next to effortless twelve-year-olds gives your ego a quick bruise.',
            },
            {
              term: 'swallow my pride',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Set vanity aside willingly to ask basic questions and accept corrections.',
              example: 'Once I swallowed my pride and asked for help, my posture improved in one session.',
            },
            {
              term: 'taste gap',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The frustrating distance between recognizing good craft and being able to produce it yet.',
              example: 'Adults feel the taste gap acutely because we already know what graceful work looks like.',
            },
            {
              term: 'forgiving',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Gentle and patient with early mistakes instead of scolding yourself.',
              example: 'Being forgiving toward messy practice notebooks is the only way to fill them.',
            },
            {
              term: 'humbling',
              pos: 'adj',
              depth: 'core',
              meaning: 'Quietly lowering overconfidence while teaching honest respect for real craft.',
              example: 'Baking sourdough taught me a humbling respect for temperature and timing.',
            },
          ],
        },
        {
          theme: 'Quiet Compounding Toward Mastery',
          jaTheme: '静かな上達と積み重ね',
          items: [
            {
              term: 'muscle memory',
              pos: 'noun',
              depth: 'core',
              meaning: 'Physical familiarity built through repetition so steps happen smoothly without strain.',
              example: 'Slow boring drills eventually turn into reliable muscle memory.',
            },
            {
              term: 'incremental',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Growing in tiny, nearly invisible steps that add up noticeably over months.',
              example: 'Real mastery is almost always incremental rather than dramatic.',
            },
            {
              term: 'tolerate bad drafts',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Stay willing to produce clumsy early attempts as the honest ticket to skill.',
              example: 'Learning oil sketching forced me to tolerate bad drafts without hiding the canvas.',
            },
            {
              term: 'earned ease',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The quiet grace that arrives only after surviving hundreds of stiff repetitions.',
              example: 'Watching a tailor hem trousers shows the earned ease of ten thousand quiet stitches.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When you are already competent at your job, being terrible at [skill] feels oddly personal until ___',
          note: 'Names the exact psychological obstacle of adult beginnerhood.',
        },
        {
          frame: 'The hardest part was not [technical step]; it was sitting calmly through the months when ___',
          note: 'Shifts the spotlight from mechanics to emotional maturity and patience.',
        },
      ],
      distinctions: [
        {
          pair: 'humble vs. self-doubting',
          difference:
            'Humble accepts honestly that you have lots left to learn while staying curious and steady; self-doubting turns every normal mistake into proof that you do not belong.',
        },
        {
          pair: "beginner's mind vs. cluelessness",
          difference:
            "Beginner's mind is deliberate openness and attentive curiosity free of rigid assumptions; cluelessness is simply lacking awareness or preparation.",
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・鑑賞眼・わかりやすい説明',
      steps: [
        {
          id: 'w1',
          label: 'Name the skill or unlearned habit',
          prompt:
            'Choose one real challenge you took on as an adult (swimming, driving, coding, ceramics, speaking more calmly, unlearning rushing).',
        },
        {
          id: 'w2',
          label: 'Describe one vividly awkward early scene',
          prompt:
            'Recall a concrete early failure or stiff moment when your ego wanted to quit quietly and go back to what you already did well.',
        },
        {
          id: 'w3',
          label: 'Explain why adults resist starting over',
          prompt:
            'What made that early stretch psychologically harder than learning a game as a child?',
        },
        {
          id: 'w4',
          label: 'Name what patience quietly unlocked',
          prompt:
            'How did staying through the messy phase reshape your respect for craft, humility, or other beginners?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Learning to Swim at Thirty-One',
        text:
          'At thirty-one, I signed up for beginner adult swimming lessons after spending my whole life staying safely in the shallow end. Stepping into the pool next to confident lap swimmers felt deeply humbling. During the first month, I swallowed pool water, gripped the kickboard stiffly, and felt a bruised ego every time I ran out of breath after ten meters.\n\nMore than once I thought about skipping class and returning to hobbies I already did well. What kept me going was a patient instructor who laughed kindly and reminded me that adults hate looking clumsy far more than children do. By week ten, my breathing finally settled into a calm rhythm and I crossed the full pool without stopping. Being a beginner again reminded me that patience beats talent at the starting line.',
        craftNote:
          'Uses a single relatable milestone (crossing the full pool at week ten) to show emotional growth plainly and warmly.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Why Adults Quit Faster Than Children',
        text:
          'Watching children learn to ride bicycles compared with watching adults pick up a new instrument reveals a sharp psychological difference. Children expect to fall over, scrape knees, and look ridiculous; adults build decades of professional competence and quietly assume that skill ought to transfer everywhere. When it does not, the awkward stage feels strangely embarrassing.\n\nI discovered this firsthand when I tried learning basic woodworking at thirty-five. My eye could instantly spot a clean dovetail joint, yet my hands sawed crooked lines that left wide gaps in pine boards. Psychologists sometimes call that frustration the taste gap: your judgment is already grown-up while your muscle memory is still six years old. Once I understood that tension objectively instead of taking crooked wood as a personal flaw, practice got dramatically lighter. Swallowing your pride and tolerating ugly early pieces is not an unfortunate detour on the road to mastery; it is the exact admission fee.',
        craftNote:
          'Diagnoses adult frustration clearly through the "taste gap" and lands on a crisp, transferable concluding metaphor.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Unlearning the Habit of Answering Too Fast',
        text:
          'The hardest skill I have tackled as an adult involved no equipment or studio fees at all: unlearning a twenty-year habit of jumping in with immediate solutions the moment someone finished a sentence. In busy workplaces, fast replies get rewarded as sharpness, so for years I wore quickness like armor. Only when a close colleague gently told me that talking with me sometimes felt like being processed rather than heard did the habit stop looking clever.\n\nStarting from scratch as a slower listener was unexpectedly awkward. Leaving three full seconds of quiet after another person spoke made my palms itch; half my sentences sounded clumsy when I asked curious follow-up questions instead of delivering tidy advice. Unlearning is humbler than learning fresh, because your old reflex still sits right beside your tongue claiming it knows a faster way.\n\nMonths later, the incremental payoff has changed far more than office meetings. Conversations opened into nuances I used to talk right past, and sitting calmly inside early clumsiness softened how harshly I judge other beginners. Real mastery, I suspect, always keeps one foot politely in apprentice shoes.',
        craftNote:
          'Takes the prompt\'s "unlearning an outdated habit" angle, turning an interpersonal blind spot into a deeply resonant meditation on humility.',
      },
    ],
  },

  'x08-005': {
    id: 'x08-005',
    intro:
      'Resumes celebrate bold titles, awards, and flashy launches, yet ordinary life and healthy workplaces stay upright thanks to quieter skills almost nobody lists in bullet points. Make a clear, grounded case for one unsung ability that deserves far more respect.',
    jaIntro:
      '履歴書やSNSでは華やかな実績や肩書きが目立ちますが、暮らしや職場を本当に支えているのは、壊れたものを直す力、落ち着いて場をなだめる力、複雑なことを平易に伝える力といった静かな技量です。もっと評価されるべきスキルをひとつ選び、その価値を説得力をもって語ってみましょう。',
    styles: ['Persuasive', 'Analytical', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Quiet Competence in Action',
          jaTheme: '目立たない確かな技量',
          items: [
            {
              term: 'de-escalate',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Lower anger, panic, or tension in a heated room calmly and respectfully.',
              example: 'One calm nurse can de-escalate a frantic waiting room in thirty seconds.',
            },
            {
              term: 'translate complexity',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Turn dense specialist jargon into clear, accurate plain speech without dumbing it down.',
              example: 'The best doctors know how to translate complexity for worried families.',
            },
            {
              term: 'mend',
              pos: 'verb',
              depth: 'core',
              meaning: 'Repair a broken tool, torn coat, or strained relationship carefully.',
              example: 'Knowing how to mend a leaky valve saves money and builds quiet independence.',
            },
            {
              term: 'steady hand',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Reliable, unhurried composure when schedules or tempers wobble.',
              example: 'Every lively team depends on at least one steady hand during launch week.',
            },
            {
              term: 'attentive',
              pos: 'adj',
              depth: 'core',
              meaning: 'Listening and noticing small cues with genuine presence.',
              example: 'An attentive host notices when a quiet guest has not had a chance to speak.',
            },
          ],
        },
        {
          theme: 'Why It Gets Overlooked',
          jaTheme: '見過ごされがちな理由',
          items: [
            {
              term: 'unsung',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Quietly valuable yet rarely praised, advertised, or handed trophies.',
              example: 'Maintenance work stays unsung right up until the heater fails in January.',
            },
            {
              term: 'hard to quantify',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Difficult to measure cleanly in simple numbers, percentages, or quarterly charts.',
              example: 'Preventing an argument is hard to quantify, so annual reviews routinely miss it.',
            },
            {
              term: 'mistake for',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Confuse a refined, disciplined skill with simple luck or natural personality.',
              example: 'People often mistake clear writing for simple thinking, missing the heavy editing underneath.',
            },
            {
              term: 'flashy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Attention-grabbing on the surface while sometimes thin in substance.',
              example: 'Flashy keynote slogans attract applause far faster than patient troubleshooting.',
            },
            {
              term: 'effortlessly',
              pos: 'adv',
              depth: 'core',
              meaning: 'So smoothly that onlookers fail to see the real judgment behind it.',
              example: 'Skilled mediators guide tense groups so effortlessly that nobody notices the craft.',
            },
          ],
        },
        {
          theme: 'Ripple Effects on People & Systems',
          jaTheme: '周囲にもたらす確かな変化',
          items: [
            {
              term: 'hold things together',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Keep a household, project, or community functioning smoothly under pressure.',
              example: 'Quiet organizers hold things together long after initial enthusiasm fades.',
            },
            {
              term: 'ripple effect',
              pos: 'noun',
              depth: 'core',
              meaning: 'A chain of calm benefits spreading outward from one small thoughtful act.',
              example: 'Writing one clear instruction manual creates a ripple effect of saved hours across a company.',
            },
            {
              term: 'lower the temperature',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Bring an anxious or defensive discussion back down to reasonable calm.',
              example: 'Asking one plain clarifying question often lowers the temperature of an entire meeting.',
            },
            {
              term: 'indispensable',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'So genuinely necessary that its absence is felt immediately.',
              example: 'Practical repair literacy becomes indispensable the minute warranties expire.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'You will rarely see "[quiet skill]" featured on a resume, yet the moment it disappears from a room, ___',
          note: 'Proves value dramatically by showing what breaks when the skill is missing.',
        },
        {
          frame: 'People mistake [skill] for mere [trait], overlooking how much real discipline it takes to ___',
          note: 'Elevates an everyday capability into respected craft.',
        },
      ],
      distinctions: [
        {
          pair: 'understated vs. invisible',
          difference:
            'Understated means deliberately calm and unshowy while still deeply felt; invisible warns that onlookers completely fail to recognize or reward the effort.',
        },
        {
          pair: 'practical vs. mundane',
          difference:
            'Practical praises real-world usefulness and grounded intelligence; mundane suggests dullness or routine lacking value.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・鑑賞眼・わかりやすい説明',
      steps: [
        {
          id: 'w1',
          label: 'Choose one unsung skill sharply',
          prompt:
            'Pick a specific quiet ability (mending household items, explaining jargon plainly, de-escalating tense rooms, remembering names, asking the right simple question).',
        },
        {
          id: 'w2',
          label: 'Show it working in one concrete scene',
          prompt:
            'Describe a real two-minute moment where someone practicing this skill saved time, eased fear, or prevented a mess.',
        },
        {
          id: 'w3',
          label: 'Explain why it rarely gets applauded',
          prompt:
            'Why do resumes, schools, or managers overlook this skill (hard to measure, looks easy from outside, prevents drama instead of starring in it)?',
        },
        {
          id: 'w4',
          label: 'Make the closing case',
          prompt:
            'What would visibly improve in homes, teams, or cities if we started teaching and honoring this skill openly?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'The Everyday Art of Fixing Things',
        text:
          'One quiet skill that deserves far more respect is knowing how to mend ordinary things instead of throwing them straight into the trash. You never see "sewed a loose coat button" or "replaced a dripping sink washer" listed on resumes, yet practical repair skills save money, cut waste, and make daily life calmer.\n\nLast winter, my desk lamp flickered and died, and my first instinct was to order a cheap replacement online. Instead, my uncle showed me how to unscrew the base, spot a loose wire, and tighten one tiny brass contact in five minutes. Holding a working lamp I helped fix gave me a quiet independence that buying a new box never brings. Teaching basic repair habits in school would benefit everyone.',
        craftNote:
          'Makes a persuasive everyday case through one tactile five-minute repair story (the desk lamp) rather than abstract environmental preaching.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Explaining Complicated Ideas Plainly',
        text:
          'We routinely praise specialists who sound impressive in dense technical language, yet we vastly undervalue the rarer skill of translating complexity into clean, accurate plain English without talking down to the listener. Whether a doctor is walking a family through test results, a mechanic is explaining brake wear, or a manager is clarifying a policy change, clear explanation saves hours of confusion and quiet fear.\n\nThis skill gets overlooked precisely because great clarity hides its own effort. When someone explains a tangled topic simply, audiences often assume the subject itself was easy rather than noticing the careful pruning, concrete analogies, and empathy required to strip jargon away honestly. By contrast, hiding behind thick buzzwords sounds authoritative while transferring all the work onto the listener. Plain explanation is not "dumbing down" hard ideas; it is the highest proof that you truly understand them and respect the person sitting across from you.',
        craftNote:
          'Pinpoints why clarity goes unrewarded ("great clarity hides its own effort") and rebuts the false charge of "dumbing down."',
      },
      {
        depth: 'Advanced',
        angle: 'Persuasive',
        title: 'The Quiet Genius of Lowering a Room\'s Temperature',
        text:
          'Watch any group during a tense deadline, a delayed flight, or a bruised family disagreement, and you will see two very different kinds of power on display. One grabs the microphone, speaks faster, and insists on urgency; the other, far quieter and infinitely rarer, lowers the temperature of the entire room without asking for credit.\n\nCalm de-escalation rarely appears on performance reviews because prevention leaves almost no trophy behind. Nobody calculates how many hours were rescued because one steady colleague paused a sharp email thread with a phone call, summarized both sides accurately without mocking either, and steered exhausted people back to one concrete next step. When done well, the skill looks like mere mild temperament, masking the disciplined self-control it takes to absorb someone else\'s panic without reflecting it back.\n\nWe spend billions training leaders to pitch loudly and disrupt systems, while overlooking the indispensable stewards who hold human systems together when pressure spikes. If organizations and communities began noticing, mentoring, and rewarding steady de-escalators the way we celebrate bold announcers, our rooms would grow not only kinder, but noticeably smarter.',
        craftNote:
          'Builds an eloquent, grounded argument contrasting loud visibility with quiet stabilization, using sharp concrete workplace behavior.',
      },
    ],
  },

  'c08-005': {
    id: 'c08-005',
    intro:
      'Bank statements tell a much more honest story about our habits than spreadsheets of good intentions ever do. Look calmly at how money moves through your month: what comes in, what you happily spend on, and how you protect your future self.',
    jaIntro:
      '毎月の収支の記録は、理想の家計簿よりもずっと率直に私たちの価値観を映し出します。日々の稼ぎ方、迷わず使うお金、意識して貯めるお金のバランスを落ち着いて見つめ直してみましょう。',
    styles: ['Analytical', 'Personal', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Income Flow & Fixed Commitments',
          jaTheme: '収入の流れと固定費',
          items: [
            {
              term: 'paycheck',
              pos: 'noun',
              depth: 'core',
              meaning: 'Regular salary or wages paid on a predictable cycle.',
              example: 'Before touching anything else, I move fifteen percent of each paycheck into savings.',
            },
            {
              term: 'fixed expenses',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Regular predictable bills such as rent, transit passes, utilities, and insurance.',
              example: 'Keeping fixed expenses modest gives the rest of the month room to breathe.',
            },
            {
              term: 'live within my means',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Keep spending comfortably below what you actually earn without relying on debt.',
              example: 'Learning to live within my means felt restrictive at first, then surprisingly freeing.',
            },
            {
              term: 'set aside',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Move money intentionally into a separate account before daily spending begins.',
              example: 'I automatically set aside a modest sum every Friday for travel and gifts.',
            },
            {
              term: 'steady',
              pos: 'adj',
              depth: 'core',
              meaning: 'Predictable and reliable from month to month without sharp swings.',
              example: 'Having a steady base salary makes planning far easier than chasing irregular bonuses.',
            },
          ],
        },
        {
          theme: 'Intentional Spending vs. Quiet Leaks',
          jaTheme: '納得感のある出費と無意識の出費',
          items: [
            {
              term: 'impulse buy',
              pos: 'noun',
              depth: 'core',
              meaning: 'An unplanned purchase triggered by convenience, mood, or a late-night ad.',
              example: 'Waiting forty-eight hours before ordering online cuts nine out of ten impulse buys.',
            },
            {
              term: 'add up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Grow quietly from tiny daily charges into a surprising monthly total.',
              example: 'Small delivery fees and forgotten streaming subscriptions add up far faster than expected.',
            },
            {
              term: 'spend gladly on',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Pay without regret for things that genuinely enrich daily comfort or health.',
              example: 'I cook plain lunches all week so I can spend gladly on fresh berries and good shoes.',
            },
            {
              term: 'convenience spending',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Extra money paid mostly because you are tired, rushed, or unprepared.',
              example: 'Auditing my card statement showed how much convenience spending slipped in on tired Thursdays.',
            },
            {
              term: 'deliberately',
              pos: 'adv',
              depth: 'core',
              meaning: 'With conscious choice rather than drifting on habit.',
              example: 'Spending deliberately feels completely different from denying yourself every pleasure.',
            },
          ],
        },
        {
          theme: 'Buffers & Peace of Mind',
          jaTheme: '備えと安心感の習慣',
          items: [
            {
              term: 'cushion',
              pos: 'noun',
              depth: 'core',
              meaning: 'A financial buffer of cash that absorbs surprise bills calmly.',
              example: 'Even a small cash cushion turns a broken refrigerator from a crisis into an annoyance.',
            },
            {
              term: 'automate',
              pos: 'verb',
              depth: 'core',
              meaning: 'Arrange recurring bank transfers so saving happens without monthly willpower.',
              example: 'Automating savings on payday removed all temptation to save only what was left over.',
            },
            {
              term: 'trade-off',
              pos: 'noun',
              depth: 'core',
              meaning: 'A clear, chosen exchange of one lesser want for something that matters more.',
              example: 'Skipping new gadgets is an easy trade-off when it funds an autumn train trip.',
            },
            {
              term: 'peace of mind',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Quiet confidence that ordinary surprises will not knock your life off balance.',
              example: 'For me, money saved is mostly peace of mind stored in plain numbers.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I try to stay frugal about ___, so that I can spend gladly on ___ without guilt.',
          note: 'Shows thoughtful values instead of either pure penny-pinching or careless spending.',
        },
        {
          frame: 'Once I started looking honestly at where small charges went, I noticed ___',
          note: 'Anchors reflection in real personal observation.',
        },
      ],
      distinctions: [
        {
          pair: 'frugal vs. stingy',
          difference:
            'Frugal means avoiding waste thoughtfully on things that matter little so you have resources for what truly counts; stingy means hoarding money anxiously even when fairness or generosity calls for spending.',
        },
        {
          pair: 'worth it vs. cheap',
          difference:
            'Worth it balances fair price against lasting comfort, durability, or joy; cheap simply looks at the lowest sticker price, sometimes costing more when an item breaks quickly.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Trace the basic flow',
          prompt:
            'Briefly outline how money enters and moves through an ordinary month (fixed bills first, automated savings, everyday spending).',
        },
        {
          id: 'w2',
          label: 'Contrast proud spending with sneaky leaks',
          prompt:
            'Name one category you spend on happily without regret, and one quiet habit (convenience delivery, unused apps, rushed purchases) you keep trimming back.',
        },
        {
          id: 'w3',
          label: 'Describe your actual saving habit',
          prompt:
            'What concrete system (separate bank account, payday auto-transfer, waiting rule) actually helps you save when willpower runs low?',
        },
        {
          id: 'w4',
          label: 'Check what your spending says about you',
          prompt:
            'If a stranger read your last thirty days of receipts, what honest priority would stand out clearly?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Automate First, Relax Afterward',
        text:
          'I earn a steady monthly salary as an office administrator, and I try to keep my money habits simple enough that I do not have to stress over every cup of coffee. On payday, an automatic transfer immediately sets aside twenty percent into a separate savings account before I pay anything else. Next come my fixed expenses: rent, transit, utilities, and groceries.\n\nWith whatever remains, I follow one plain rule: stay frugal on things I barely care about so I can spend gladly on things that genuinely brighten my week. I rarely buy trendy clothes or order late-night delivery, and I cook most weekday lunches at home. That lets me enjoy good fruit, warm dinners with friends, and occasional weekend train trips completely guilt-free.',
        craftNote:
          'Presents a calm, adult financial habit cleanly (automate first, spend selectively) without lecturing or bragging.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Catching Quiet Convenience Leaks',
        text:
          'For years I assumed my savings grew slowly because rent was high and big trips were expensive. Then one rainy weekend I audited three months of bank statements and discovered a less flattering truth: the real drain was not joyful splurges at all, but tired convenience spending. A four-dollar bottled drink grabbed in a rush, delivery fees on nights I forgot to thaw soup, and three digital subscriptions I barely opened quietly added up to more than my entire annual travel budget.\n\nSeeing those numbers plainly changed how I budget. Instead of building a punishing spreadsheet that tracks every penny, I organize my month around two choices: keeping fixed costs low and pausing forty-eight hours before any online impulse buy. Now I spend slightly more on durable coats, fresh produce, and generous birthday gifts for family, while saving noticeably more overall. Cutting forgettable friction hurts far less than cutting genuine joy.',
        craftNote:
          'Uses a real bank-statement audit to draw an incisive analytical contrast between "tired convenience spending" and "genuine joy."',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Receipts as an Honest Mirror',
        text:
          'Most of us carry an idealized story about what we value, yet thirty days of receipts usually tell a sharper, more humbling version of the truth. In my late twenties, I claimed I cared deeply about saving for stability and reading more books, while my actual card history quietly reflected exhaustion: rushed takeout, taxis hailed five minutes late, and minor gadgets bought to cheer up a dull Wednesday.\n\nReshaping how I earn, spend, and save started less with clever math than with matching habits to real priorities. I automated transfers toward a cash cushion on the first of every month, picked up occasional freelance editing strictly when my schedule felt calm, and began treating spending deliberately as a form of voting for the days I actually want to inhabit. I stay cheerfully frugal on brand logos and apartment upgrades, yet spend without hesitation on durable walking shoes, good coffee beans, and unhurried dinners with people I love.\n\nMoney still requires steady attention, of course, yet budgeting stopped feeling like self-denial the moment my calendar and my bank account started pointing in the same direction.',
        craftNote:
          'Treats everyday money choices as a mirror of real values rather than a dry finance lecture, ending with clean emotional alignment.',
      },
    ],
  },

  'c08-006': {
    id: 'c08-006',
    intro:
      'Cost of living is never just a national statistic; it shows up in lease renewals, grocery baskets, train fares, and the subtle trade-offs residents learn by heart. Paint an honest picture of what life actually costs where you live, and what the city gives back.',
    jaIntro:
      '物価や生活費の実感は、ニュースの統計数字よりも、家賃の更新通知やスーパーのかご、通勤定期代、そして暮らしの中の細かな工夫に表れます。住んでいる街の出費の現実と、それでもそこに住む理由を整理してみましょう。',
    styles: ['Analytical', 'Conversational', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Housing, Utilities & Core Bills',
          jaTheme: '住まい・光熱費・基礎支出',
          items: [
            {
              term: 'eat up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Consume a disproportionately large share of monthly income.',
              example: 'In our neighborhood, rent easily eats up nearly a third of an entry-level paycheck.',
            },
            {
              term: 'utility bills',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Monthly charges for electricity, gas, water, and heating or cooling.',
              example: 'Humid August afternoons send air-conditioning utility bills climbing sharply.',
            },
            {
              term: 'squeeze',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Tight financial pressure felt when prices climb faster than wages.',
              example: 'Young families feel the housing squeeze most sharply near reliable train lines.',
            },
            {
              term: 'square footage',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The actual floor space of an apartment or house.',
              example: 'Moving closer to downtown almost always means trading away generous square footage.',
            },
            {
              term: 'proportionally',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'In relation to overall income or compared against other monthly costs.',
              example: 'Public transit stays proportionally modest here compared with owning and parking a car.',
            },
          ],
        },
        {
          theme: 'Everyday Prices & Local Tricks',
          jaTheme: '日常の物価とささやかな工夫',
          items: [
            {
              term: 'sticker shock',
              pos: 'noun',
              depth: 'core',
              meaning: 'Sudden surprise at how steeply an ordinary price has jumped.',
              example: 'Buying olive oil and fresh eggs lately brings a mild wave of sticker shock.',
            },
            {
              term: 'stretch a budget',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Make modest income cover daily needs comfortably through smart habits.',
              example: 'Shopping seasonal produce at small side-street stands helps locals stretch a budget.',
            },
            {
              term: 'creep up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Rise gradually in tiny increments that add up over a year.',
              example: 'Cafe prices and grocery staples have crept up quietly every few months.',
            },
            {
              term: 'manageable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Reasonable enough to handle calmly without constant anxiety.',
              example: 'Cooking weekday meals at home keeps monthly food costs surprisingly manageable.',
            },
            {
              term: 'hidden cost',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An overlooked recurring expense (parking, renewal fees, maintenance) people forget to count.',
              example: 'Suburban rent looks lower until you count the hidden cost of a second car and gas.',
            },
          ],
        },
        {
          theme: 'What a City Gives Back',
          jaTheme: 'コストに見合う街の豊かさ',
          items: [
            {
              term: 'walkable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Easy to navigate on foot for groceries, parks, clinics, and transit.',
              example: 'Paying slightly more for a walkable neighborhood saves us both car insurance and commute hours.',
            },
            {
              term: 'public amenities',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Shared civic resources like clean parks, libraries, reliable rail, and community pools.',
              example: 'Generous public amenities offset a lot of the sting of small apartment living.',
            },
            {
              term: 'worth the trade-off',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Fairly balanced when you weigh both monetary bills and everyday quality of life.',
              example: 'For now, living twenty minutes from work feels well worth the trade-off in apartment size.',
            },
            {
              term: 'non-monetary',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Valuable in time, safety, health, or enjoyment rather than strict cash savings.',
              example: 'Short commutes deliver real non-monetary value every single weekday.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'By far the heaviest line in our monthly budget is ___, whereas ___ stays surprisingly reasonable.',
          note: 'Gives clear comparative texture instead of just saying "everything is expensive."',
        },
        {
          frame: 'On paper the numbers look steep, yet once you factor in [local advantage], the picture becomes ___',
          note: 'Adds real analytical nuance to everyday cost-of-living discussion.',
        },
      ],
      distinctions: [
        {
          pair: 'affordable vs. cheap',
          difference:
            'Affordable describes fair pricing well matched to everyday local incomes and solid quality; cheap often implies low quality or cutting corners.',
        },
        {
          pair: 'pricey vs. overpriced',
          difference:
            'Pricey simply notes a high cost (good craftsmanship or prime neighborhood rent); overpriced means charging far more than the actual value justifies.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Name the single heaviest expense',
          prompt:
            'Which bill takes the biggest bite out of monthly income in your city (housing, groceries, winter heating, car insurance, childcare)?',
        },
        {
          id: 'w2',
          label: 'Contrast it with one surprisingly fair cost',
          prompt:
            'What everyday item or public service where you live stays remarkably affordable or generous compared with other places?',
        },
        {
          id: 'w3',
          label: 'Share two local survival habits',
          prompt:
            'What practical tricks do residents actually use to stretch their paycheck (seasonal markets, transit passes, moving two stops out, cooking at home)?',
        },
        {
          id: 'w4',
          label: 'Weigh the honest trade-off',
          prompt:
            'When you look past raw rent or grocery prices, what civic or lifestyle payoffs make living there feel worth it, or make you wonder about leaving?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'High Rent, Fair Everyday Living',
        text:
          'Living in my mid-sized city feels moderately expensive, though the costs are unevenly spread. By far the heaviest expense every month is housing. Rent for even a modest one-bedroom apartment near a reliable train station eats up a large share of a regular paycheck, and electricity bills climb noticeably during hot August nights.\n\nOn the other hand, several daily essentials remain surprisingly manageable. Public buses and trains are clean and reasonably priced, so I do not need to own a car or pay for parking. Shopping for seasonal vegetables at neighborhood grocery stores instead of convenience shops also helps stretch my budget. Overall, I have to plan carefully each month, yet living in a safe, walkable city with good libraries feels worth the trade-off.',
        craftNote:
          'Balances honest pressure (rent and August electricity) against concrete local advantages (transit, libraries, seasonal produce).',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'The Subtle Sticker Shock of Ordinary Tuesdays',
        text:
          'If someone moved to my city today, rent would probably grab their attention first, yet what actually sneaks up on long-term residents is the slow climb in ordinary errands. Over the past three years, grocery staples, fresh fruit, and casual lunch spots have crept up a dollar or two at a time. Walking out of a supermarket with two half-full tote bags and a seventy-dollar receipt still delivers a quick jolt of sticker shock.\n\nMost locals adapt with a handful of unspoken survival habits. You learn which neighborhood bakery marks down bread after six, which side-street vegetable stand sells crooked tomatoes for half price, and why hosting friends for homemade curry beats splitting a pricey restaurant tab every Friday. Even utilities require minor strategy in humid summers and drafty winters. Still, I catch myself grumbling less when I remember what I am not paying for: no car loan, no highway tolls, and twenty-minute commutes on foot.',
        craftNote:
          'Captures real local texture ("crooked tomatoes for half price", "two half-full tote bags") with natural conversational warmth.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Counting Both the Rent and the Hidden Savings',
        text:
          'Comparing cost of living purely by headline rent figures often paints a distorted picture of my city. Taken strictly per square foot, housing here is undeniably steep: young professionals routinely trade generous living rooms and spare bedrooms for compact apartments twenty minutes from downtown. Combined with rising grocery bills and seasonal energy spikes, that housing squeeze forces careful monthly choices and leaves little cushion for careless spending.\n\nYet an honest ledger has to count the hidden costs that disappear inside a dense, walkable city. Because reliable commuter rail reaches nearly every district, our household skips car payments, maintenance, fuel, and urban parking altogether, easily offsetting several hundred dollars a month. Add clean neighborhood parks, well-stocked public libraries, and affordable local lunch counters, and the total equation turns noticeably more balanced than real-estate headlines imply.\n\nNone of that erases real pressure on families trying to save for larger homes. Still, evaluating a city means weighing both monthly bills and non-monetary returns: time saved from traffic, quiet safety at night, and daily life conducted largely on foot.',
        craftNote:
          'Moves beyond complaint into crisp economic trade-off analysis, measuring housing costs against transit savings and public amenities.',
      },
    ],
  },

  'c08-007': {
    id: 'c08-007',
    intro:
      'Financial goals work best when they name the actual human freedom or stability underneath the numbers: a sturdy safety net, debt cleared, space to help parents, or room to take a breath. Map out what you are working toward and the steady habits carrying you there.',
    jaIntro:
      '将来の貯蓄や資産形成の目標は、単なる金額の数字ではなく、「どんな安心や自由を手に入れたいか」という暮らしの輪郭と結びついたときに現実味を帯びます。目指す節目と、そこへ向かう地道な計画を言葉にしてみましょう。',
    styles: ['Analytical', 'Personal', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Safety Nets & Near-Term Milestones',
          jaTheme: '緊急資金と近い目標',
          items: [
            {
              term: 'emergency fund',
              pos: 'noun',
              depth: 'core',
              meaning: 'Accessible cash reserved strictly for sudden job loss, medical bills, or urgent repairs.',
              example: 'Building a six-month emergency fund was the first goal that genuinely lowered my stress.',
            },
            {
              term: 'pay down debt',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Reduce student loans or card balances steadily until they are gone.',
              example: 'Directing every small bonus toward paying down debt shortened my timeline by two years.',
            },
            {
              term: 'liquid',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Held safely in cash or accessible accounts ready to use quickly without penalty.',
              example: 'Keeping near-term savings liquid matters more than chasing an extra percent of return.',
            },
            {
              term: 'down payment',
              pos: 'noun',
              depth: 'core',
              meaning: 'An upfront cash share saved toward buying a home or major durable asset.',
              example: 'Saving steadily for a modest down payment requires patience over flashy shortcuts.',
            },
            {
              term: 'step by step',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Advancing steadily through clear ordered stages rather than rushing all at once.',
              example: 'Tackling financial milestones step by step prevents overwhelm.',
            },
          ],
        },
        {
          theme: 'Long-Term Security & Compounding',
          jaTheme: '長期の備えと積み上げ',
          items: [
            {
              term: 'compound',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Grow steadily over years as earlier returns begin earning returns of their own.',
              example: 'Boring, low-fee index contributions quietly compound while you live your actual life.',
            },
            {
              term: 'nest egg',
              pos: 'noun',
              depth: 'core',
              meaning: 'Savings built patiently over decades to support retirement or major life transitions.',
              example: 'Starting a modest nest egg in your twenties takes pressure off your fifties.',
            },
            {
              term: 'diversify',
              pos: 'verb',
              depth: 'core',
              meaning: 'Spread savings across different asset types so no single slump ruins long-term plans.',
              example: 'I prefer to diversify automatically rather than gamble on hot single stocks.',
            },
            {
              term: 'boring consistency',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Unexciting, repeatable monthly saving that quietly outperforms dramatic market timing.',
              example: 'When it comes to personal finance, boring consistency usually beats cleverness.',
            },
            {
              term: 'steadily',
              pos: 'adv',
              depth: 'core',
              meaning: 'Month after month through both calm and uncertain economic seasons.',
              example: 'Contributing steadily through market dips keeps anxiety low.',
            },
          ],
        },
        {
          theme: 'Autonomy Over Flash',
          jaTheme: '見栄より選択肢の自由',
          items: [
            {
              term: 'breathing space',
              pos: 'noun',
              depth: 'core',
              meaning: 'Financial freedom to pause, change jobs, or support family without panic.',
              example: 'My ultimate savings goal is simple breathing space, not luxury cars.',
            },
            {
              term: 'walk away',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Leave an unhealthy workplace or unfair situation calmly because your bills are covered.',
              example: 'A sturdy cash buffer buys the dignity to walk away from a toxic job.',
            },
            {
              term: 'lifestyle creep',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The quiet habit of raising everyday spending every time your salary increases.',
              example: 'Resisting lifestyle creep after a raise accelerated our five-year savings plan.',
            },
            {
              term: 'self-reliant',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Able to cover your own aging years calmly without burdening family.',
              example: 'Staying financially self-reliant in old age matters deeply to me.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Rather than chasing a vague big number, I organize my financial goals into three stages: ___, ___, and ___',
          note: 'Builds crisp, reader-friendly structure for practical planning.',
        },
        {
          frame: 'At its core, saving money for me is less about buying [luxury] than buying the freedom to ___',
          note: 'Connects practical numbers directly to meaningful life autonomy.',
        },
      ],
      distinctions: [
        {
          pair: 'saving vs. investing',
          difference:
            'Saving keeps cash safe and immediately accessible for emergencies or near-term goals (0-5 years); investing accepts short-term ups and downs in exchange for long-term growth over decades.',
        },
        {
          pair: 'financial security vs. wealth',
          difference:
            'Financial security means bills, emergencies, and aging are calmly covered with freedom of choice; wealth implies abundant surplus far beyond ordinary living needs.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Split near-term from long-term',
          prompt:
            'Name one concrete financial goal for the next 1-3 years (emergency buffer, debt payoff, relocation) and one longer-horizon goal (retirement, home, sabbatical).',
        },
        {
          id: 'w2',
          label: 'Name the real human motive underneath',
          prompt:
            'What calm freedom or protection (helping aging parents, leaving a bad job, sleeping easily) does hitting that goal actually buy?',
        },
        {
          id: 'w3',
          label: 'Outline two realistic habits',
          prompt:
            'Which ordinary repeatable behaviors (automated transfers, avoiding lifestyle creep, learning new earning skills) move you closer every month?',
        },
        {
          id: 'w4',
          label: 'Check the balance with today',
          prompt:
            'How do you keep future planning steady without turning your present twenties, thirties, or forties into joyless austerity?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Building Security One Layer at a Time',
        text:
          'My financial goals for the next several years are practical rather than flashy. First, I want to finish building a solid six-month emergency fund in a separate savings account so an unexpected medical bill or job change will never cause panic. Second, I plan to pay down the remaining balance on my education loan within three years.\n\nTo work toward these steps steadily, I automatically transfer a fixed portion of every paycheck into savings before spending on optional things. Whenever I receive a small bonus or tax refund, I put most of it straight toward my loan while keeping a modest slice for a nice dinner or short trip. Taking these milestones step by step helps me feel calm today while protecting my future self.',
        craftNote:
          'Models calm adult realism: layered short-term targets paired with a specific, balanced rule for handling bonuses.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'A Boring Three-Bucket Plan That Holds Up',
        text:
          'When people talk about financial goals, they often jump straight to dramatic investment tips or huge retirement numbers that feel too distant to guide a Tuesday morning. What finally made planning click for me was dividing my goals into three clear buckets with different timelines.\n\nBucket one is liquid safety: six months of essential rent and grocery money sitting untouched in a high-yield savings account. Bucket two is long-term retirement security, funded automatically each month through low-fee diversified index funds where boring consistency can quietly compound over twenty or thirty years. Bucket three is equally important for morale: a modest near-term fund for travel, courses, or replacing worn household tools so I never feel punished by my own budget. To keep all three moving, my main habit is guarding against lifestyle creep: whenever my pay rises, at least half of that raise flows straight into buckets one and two before my spending habits notice it.',
        craftNote:
          'Explains a clear three-tier framework plainly, including a smart psychological detail (bucket three prevents budget fatigue).',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Saving for Choice, Not Spectacle',
        text:
          'My financial goals have grown quieter as I have gotten older. In my early twenties, I pictured future security in cinematic terms: an impressive apartment, effortless dining, never checking a price tag twice. Over time, watching friends navigate layoffs, sick parents, and exhausting workplaces reshaped what money actually represents to me. Today my goals have very little to do with luxury and almost everything to do with autonomy.\n\nConcretely, I am working toward three anchors: remaining completely debt-free, maintaining a full year of accessible breathing space, and funding a steady retirement nest egg so I can stay self-reliant in old age. My method is deliberately unglamorous: keeping fixed housing costs modest, upgrading skills that keep my income durable, and automating monthly transfers so emotion stays out of the driver\'s seat.\n\nWhat excites me about those numbers is not watching a balance climb for vanity\'s sake; it is buying the quiet right to walk away from work that crosses my principles, take six unhurried months to care for family if needed, or pursue slower creative projects without fear dictating every decision.',
        craftNote:
          'Contrasts youthful financial fantasy with mature autonomy, naming concrete human freedoms that justify steady discipline.',
      },
    ],
  },

  'c08-008': {
    id: 'c08-008',
    intro:
      'Long before we earn our first paycheck, we absorb unspoken lessons about money from the dinner tables, cautions, silences, and quiet generosities of the people who raised us. Examine which inherited attitudes still serve you and which ones you are gently rewriting.',
    jaIntro:
      '私たちが初めて自分で収入を得るずっと前から、家庭の食卓や文化の空気を通じて「お金とのつき合い方」の暗黙のルールを身につけています。親や周囲から受け継いだ価値観のうち、大切にしたい知恵と見直したい癖を整理してみましょう。',
    styles: ['Reflective', 'Analytical', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Unspoken Family Scripts',
          jaTheme: '家庭の暗黙のお金観',
          items: [
            {
              term: 'unspoken rule',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An understood family expectation nobody explains aloud yet everyone follows.',
              example: 'In our house, there was an unspoken rule that you never asked relatives what they earned.',
            },
            {
              term: 'rainy day',
              pos: 'noun',
              depth: 'core',
              meaning: 'A future period of unexpected hardship, illness, or lean income.',
              example: 'My grandmother saved scraps of string and spare coins alike, always preparing for a rainy day.',
            },
            {
              term: 'scarcity mindset',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A lingering fear that money will suddenly run out even when finances are stable.',
              example: 'Growing up during a recession left me with a stubborn scarcity mindset around small treats.',
            },
            {
              term: 'make ends meet',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Cover basic household bills carefully with modest earnings.',
              example: 'Watching my parents make ends meet calmly gave me lasting respect for every paycheck.',
            },
            {
              term: 'absorb',
              pos: 'verb',
              depth: 'core',
              meaning: 'Take in family attitudes gradually just by watching everyday behavior.',
              example: 'Children absorb how parents handle money stress long before anyone lectures them about budgets.',
            },
          ],
        },
        {
          theme: 'Cultural Norms Around Talking & Saving',
          jaTheme: '文化に根づく貯蓄とタブー',
          items: [
            {
              term: 'taboo',
              pos: 'noun',
              depth: 'core',
              meaning: 'A topic treated as impolite, awkward, or socially off-limits in conversation.',
              example: 'Treating salary negotiation as a polite taboo can quietly hurt young workers.',
            },
            {
              term: 'ostentatious',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Flashy and showy in a way meant to display wealth loudly.',
              example: 'In our town, ostentatious spending drew far more quiet skepticism than admiration.',
            },
            {
              term: 'thrift',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Careful, respectful stewardship of resources free of waste.',
              example: 'My mother treated thrift not as deprivation, but as ordinary good sense and dignity.',
            },
            {
              term: 'save face',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Avoid public embarrassment around money, hospitality, or picking up a shared bill.',
              example: 'At family banquets, uncles practically wrestled for the check to save face and show warmth.',
            },
            {
              term: 'cautiously',
              pos: 'adv',
              depth: 'core',
              meaning: 'With careful skepticism toward debt, speculation, or quick promises.',
              example: 'Older relatives still speak cautiously about stock markets after watching past crashes.',
            },
          ],
        },
        {
          theme: 'Keeping Wisdom, Rewriting Anxiety',
          jaTheme: '受け継ぐ知恵と手放す癖',
          items: [
            {
              term: 'carry forward',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Keep a healthy inherited value alive inside your own adult life.',
              example: 'I gladly carry forward my father\'s habit of repairing goods before replacing them.',
            },
            {
              term: 'unlearn',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Gently release an inherited fear or silence that no longer fits your reality.',
              example: 'I am slowly unlearning the guilt that follows buying a comfortable chair or warm coat.',
            },
            {
              term: 'open conversation',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Calm, practical honesty about bills, salaries, or shared expectations.',
              example: 'Having open conversation about rent and savings with my partner prevented quiet resentment.',
            },
            {
              term: 'generous',
              pos: 'adj',
              depth: 'core',
              meaning: 'Warmly willing to share food, hospitality, or help without keeping petty score.',
              example: 'My parents were thrifty with themselves yet remarkably generous whenever guests arrived.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'In my family, nobody sat me down to give financial lectures; instead, I learned everything by watching ___',
          note: 'Grounds cultural memory in vivid, concrete household behavior.',
        },
        {
          frame: 'I am grateful for the [virtue] I inherited, yet as an adult I am learning to loosen ___',
          note: 'Holds respect and honest self-evolution in balanced tension.',
        },
      ],
      distinctions: [
        {
          pair: 'thrifty vs. anxious about money',
          difference:
            'Thrifty feels calm, resourceful, and intentional (avoiding waste proudly); anxious about money feels tight and fearful even when bills are safely covered.',
        },
        {
          pair: 'generous vs. extravagant',
          difference:
            'Generous centers warmly on caring for others within sensible means; extravagant centers on showy excess that often outstrips comfort or need.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Recall one childhood money scene',
          prompt:
            'What ordinary habit or remark from your parents, grandparents, or community captured how money was treated when you were growing up?',
        },
        {
          id: 'w2',
          label: 'Spot the cultural silence or pride',
          prompt:
            'Was money discussed openly, treated as an impolite taboo, tied to pride in thrift, or linked to generous hospitality?',
        },
        {
          id: 'w3',
          label: 'Keep one healthy inheritance',
          prompt:
            'Which practical habit or value learned from family still protects and steadies your life today?',
        },
        {
          id: 'w4',
          label: 'Name one script you are updating',
          prompt:
            'Which outdated fear, taboo, or guilt around money are you consciously choosing to handle differently now?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Quiet Thrift and Warm Hospitality',
        text:
          'In my family, money was almost never discussed openly at the dinner table. Asking someone their salary or talking about prices in front of guests was considered rude, so I grew up absorbing my parents\' habits mostly by watching them. They avoided debt completely, repaired clothes and small appliances, and always saved steadily for a rainy day.\n\nAt the same time, they were surprisingly generous whenever relatives or neighbors visited. My mother saved carefully on weekday groceries, yet she always bought the sweetest seasonal fruit to send home with guests. As an adult, I happily carry forward their quiet thrift and dislike of waste, while trying to be a little more open with close friends and partners about practical financial planning.',
        craftNote:
          'Highlights an authentic family paradox (private thrift paired with warm hospitality) using clean, concrete household details.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'When Caution Meets a Different Economy',
        text:
          'Cultural attitudes toward money rarely appear out of thin air; they usually grow out of what an older generation survived. In my family, both sets of grandparents lived through sharp economic lean years, which shaped a deep respect for cash savings, steady lifetime employers, and avoiding anything that resembled speculation or ostentatious display. Keeping your bank balance strictly private and living far below your paycheck were treated as basic common sense.\n\nThose instincts gave my parents admirable stability, and they protected me from careless credit-card debt in my twenties. Yet stepping into today\'s economy exposes where pure caution needs updating. With housing prices climbing far faster than traditional bank interest, leaving every penny untouched in a zero-interest account quietly loses purchasing power over twenty years. Likewise, treating salary transparency as a social taboo makes it harder for younger workers to recognize unfair pay. Honoring my family\'s discipline now means keeping their thrift while adding modern financial literacy and honest conversation.',
        craftNote:
          'Connects personal household habits cleanly to historical economics without dismissing the older generation\'s real wisdom.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Quiet Guilt Inside a Good Purchase',
        text:
          'Growing up, I never heard my parents preach about money, yet their household ran on a clear moral grammar. Waste was quietly shameful; sturdy repair was honorable; visible bragging over luxury labels drew a brief, dry silence. My father kept a small paper ledger beside the desk lamp, and my mother could stretch a single roast chicken into three warm meals without ever making us feel poor. I owe much of my adult steadiness to that dignity.\n\nStill, inherited thrift carries a faint shadow that took me years to recognize. Long after I had a stable salary and healthy savings, buying anything purely for comfort, a supportive wool winter coat, a good mattress, an unhurried cab ride home in pouring rain, still triggered a tiny reflex of apology in my chest. Scarcity habits do not magically switch off just because bank numbers improve.\n\nLately I have been practicing a gentler distinction between waste and care. I want to keep my parents\' clear-eyed respect for honest work and rainy days, while letting go of the quiet suspicion that enjoying what I earned cleanly is somehow irresponsible.',
        craftNote:
          'Explores the subtle emotional hangover of inherited thrift with tenderness and restraint, avoiding caricaturing family upbringing.',
      },
    ],
  },

  'c08-009': {
    id: 'c08-009',
    intro:
      'Daydreaming about a sudden lottery windfall starts with easy fun, yet quickly turns into a surprisingly honest test of priorities: what would you quietly fix, who would you help, and what parts of your ordinary Tuesday would you fight to keep intact?',
    jaIntro:
      '宝くじが突然当たったらどう使うかという空想は、最初は楽しい遊びのようでいて、実は「お金があれば今すぐ変えたいもの」と「大金が手に入っても変えたくないもの」をはっきり映し出します。現実感とユーモア、あるいは内省を交えて描いてみましょう。',
    styles: ['Conversational', 'Humorous', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'First Reactions & Staying Grounded',
          jaTheme: '最初の反応と冷静さ',
          items: [
            {
              term: 'keep quiet about',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Avoid broadcasting sudden good fortune so daily relationships stay normal.',
              example: 'My very first move would be to keep quiet about the ticket for at least a month.',
            },
            {
              term: 'sink in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually register emotionally as real rather than an absurd dream.',
              example: 'I would need a long walk beside the river just to let the news sink in.',
            },
            {
              term: 'stay grounded',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Hold onto ordinary judgment, humor, and perspective despite sudden luck.',
              example: 'Hiring a calm accountant first would help me stay grounded before making a single promise.',
            },
            {
              term: 'impulsive',
              pos: 'adj',
              depth: 'core',
              meaning: 'Acting suddenly on excitement without thinking through next month\'s fallout.',
              example: 'Quitting my job by text on Monday morning would feel thrilling and wildly impulsive.',
            },
            {
              term: 'calmly',
              pos: 'adv',
              depth: 'core',
              meaning: 'With steady composure instead of rushing into loud gestures.',
              example: 'Handling a windfall calmly takes more restraint than people imagine.',
            },
          ],
        },
        {
          theme: 'Practical Fixes & Quiet Generosity',
          jaTheme: '現実的な整理と静かな分かち合い',
          items: [
            {
              term: 'clear the slate',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Pay off lingering mortgages, medical bills, or family loans cleanly.',
              example: 'Paying off my parents\' mortgage would clear the slate for their retirement immediately.',
            },
            {
              term: 'anonymously',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Without attaching your name so gifts stay light and free of awkward gratitude.',
              example: 'I would love to fund our neighborhood library\'s children\'s room completely anonymously.',
            },
            {
              term: 'splurge on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Spend joyfully on one memorable treat or lasting upgrade.',
              example: 'My one shameless splurge would be a sunlit kitchen with a built-in library wall.',
            },
            {
              term: 'set up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Establish a reliable fund, scholarship, or conservative investment account.',
              example: 'I would set up a quiet education fund for my nieces and nephews.',
            },
            {
              term: 'modest upgrade',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A thoughtful improvement in comfort rather than a flashy mansion or sports car.',
              example: 'A modest upgrade to a quiet house near good transit appeals far more than a palace.',
            },
          ],
        },
        {
          theme: 'How Sudden Wealth Tests Identity',
          jaTheme: '大金が試す自分の軸',
          items: [
            {
              term: 'structure',
              pos: 'noun',
              depth: 'core',
              meaning: 'The steady rhythm of purpose and obligation that keeps weeks meaningful.',
              example: 'Even with millions in the bank, I would still want real projects to give my days structure.',
            },
            {
              term: 'distort',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Bend ordinary friendships awkwardly when money enters the room unevenly.',
              example: 'Sudden wealth can distort casual friendships if nobody knows how to split a dinner check anymore.',
            },
            {
              term: 'alibi',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A convenient excuse (like "I have to earn rent") that quietly makes choices for you.',
              example: 'Without financial pressure as an alibi, you suddenly have to decide what you truly care to build.',
            },
            {
              term: 'uncomplicated',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Warm, relaxed, and free of awkward tension or expectation.',
              example: 'I would work hard to keep Sunday dinners with old friends completely uncomplicated.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Before buying anything fun, my first three moves would be embarrassingly practical: ___, ___, and ___',
          note: 'Creates instant voice and credibility by contrasting restraint with daydreaming.',
        },
        {
          frame: 'The strangest part of winning would not be what changed, but realizing how much I would want to ___',
          note: 'Turns a classic fantasy prompt toward genuine self-knowledge.',
        },
      ],
      distinctions: [
        {
          pair: 'windfall vs. earnings',
          difference:
            'A windfall arrives suddenly through luck or inheritance without incremental effort; earnings grow steadily from your work, often bringing steadier habits along with them.',
        },
        {
          pair: 'generous vs. reckless',
          difference:
            'Generous shares thoughtfully in ways that genuinely strengthen recipients over time; reckless hands out money hastily without planning, often creating stress for everyone involved.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Handle hour one calmly',
          prompt:
            'What would you actually do during the first forty-eight hours after realizing the numbers matched (who would you tell, or NOT tell)?',
        },
        {
          id: 'w2',
          label: 'Divide spend, save, and share',
          prompt:
            'Name one practical burden you would wipe out, one safe way you would protect the rest, and one generous gift that would feel genuinely joyful.',
        },
        {
          id: 'w3',
          label: 'Pick one playful personal splurge',
          prompt:
            'Allow yourself one quirky, specific, joyful indulgence that sounds unmistakably like you (not a generic yacht).',
        },
        {
          id: 'w4',
          label: 'Decide what stays untouched',
          prompt:
            'Once financial stress vanished, what ordinary work, hobby, or daily habit would you still wake up for on Tuesday morning?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Quiet Fixes and a Long Train Trip',
        text:
          'If I suddenly won the lottery, my first move would be surprisingly quiet: I would keep the news to myself for a week and let it sink in before making any impulsive choices. Once the money was safely placed with solid advice, I would pay off my parents\' mortgage and clear my own small debts so everyone could breathe easily.\n\nNext, I would set aside most of the prize in safe savings and donate anonymously to our neighborhood library and animal shelter. I have no desire for a mansion or sports car. Instead, I would buy a sunlit apartment with a good kitchen, trim my workweek to three days, and take one slow rail trip across Europe with my sister.',
        craftNote:
          'Balances grounded prudence with one concrete, charming personal dream (a slow rail trip) in crisp accessible English.',
      },
      {
        depth: 'Developing',
        angle: 'Humorous',
        title: 'Sock Drawers, Boring Accountants, and Ridiculous Berries',
        text:
          'Let us be honest: movies always show lottery winners sprinting onto the roof shouting and buying three bright-red sports cars before lunch. My version would look considerably less cinematic. Step one would be hiding the ticket inside a clean wool sock, checking the winning numbers seventeen times with trembling glasses, and telling exactly zero cousins until a deeply boring tax lawyer and a skeptical accountant had reviewed every digit.\n\nOnce the dust settled, I would clear family debts cleanly, set up education funds for my brother\'s kids, and invest the bulk somewhere safe enough to outlive my own terrible instincts. Then would come my deeply unglamorous splurges: hiring someone to install floor-to-ceiling oak bookshelves with a rolling ladder, replacing every drafty window in my house, and buying fresh out-of-season raspberries at the grocery store without wincing at the tiny plastic carton. Honestly, I would probably still keep working part-time, mostly because without a schedule I would spend four hours a day reorganizing spice jars.',
        craftNote:
          'Delivers bright comedic specificity (sock drawer, drafty windows, tiny raspberry cartons) while staying completely warm and believable.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'When Money Stops Deciding for You',
        text:
          'Imagining a sudden lottery windfall usually starts with pleasant logistics: paying off mortgages, quietly funding a friend\'s small bakery or community clinic, buying back winters lost to long commutes. I would gladly do all of those things, starting by keeping quiet long enough to protect the uncomplicated warmth of old friendships before money could distort how we split a dinner table.\n\nYet the longer I sit with the thought experiment, the more clearly a sharper question surfaces. For most adults, earning a living acts as a convenient alibi: it structures Monday through Friday, justifies compromises, and saves us from having to answer what we would build if survival were already solved. Strip away that pressure overnight, and the freedom could feel dizzying as fast as it feels sweet.\n\nSo my real change would not be mansions or endless beach resorts, which grow thin faster than brochures admit. I would buy time, a quiet timber house near water, and the freedom to devote four honest mornings a week to teaching, writing, and local restoration work I might otherwise postpone forever. A windfall cannot hand you purpose; it only removes your excuses for ignoring it.',
        craftNote:
          'Moves smoothly from smart social realism into a piercing reflective insight about how financial necessity quietly structures identity.',
      },
    ],
  },

  'c01-019': {
    id: 'c01-019',
    intro:
      'A single year is short enough to stay concrete yet long enough to change the texture of an ordinary week. Skip vague slogans and focus on the handful of honest milestones or habits that would make you proud when December returns.',
    jaIntro:
      '一年という時間は、壮大な理想論ではなく、具体的な一歩や日々の習慣を根づかせるのにちょうどよい長さです。年末に振り返ったとき静かに納得できる、今年成し遂げたい目標と小さな段取りを描いてみましょう。',
    styles: ['Personal', 'Reflective', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Clear Milestones & Scope',
          jaTheme: '明確な節目と現実的な範囲',
          items: [
            {
              term: 'concrete milestone',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A specific, verifiable achievement you can clearly mark finished.',
              example: 'Finishing a ten-story draft feels much clearer than vaguely promising to "write more."',
            },
            {
              term: 'follow through on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Carry a promise all the way from early excitement to actual completion.',
              example: 'This year I want to pick fewer goals so I actually follow through on them.',
            },
            {
              term: 'realistic scope',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A sensible size that respects your real work hours, sleep, and unexpected weeks.',
              example: 'Setting a realistic scope keeps one busy month from derailing the whole year.',
            },
            {
              term: 'check in quarterly',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Pause every three months to review progress calmly and adjust course.',
              example: 'Checking in quarterly reminds me what I promised myself back in January.',
            },
            {
              term: 'measurable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Clear enough that you can tell honestly whether progress is happening.',
              example: 'Cooking four dinners a week is a simple, measurable target.',
            },
          ],
        },
        {
          theme: 'Habits That Carry a Goal',
          jaTheme: '目標を支える日々の習慣',
          items: [
            {
              term: 'build momentum',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Gain steady forward rhythm through small early wins.',
              example: 'Starting with twenty minutes of practice each morning helped me build momentum quickly.',
            },
            {
              term: 'stay on track',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Keep moving steadily toward a target even after minor interruptions.',
              example: 'Studying with a friend every Sunday keeps both of us on track.',
            },
            {
              term: 'fall by the wayside',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Quietly get abandoned once the novelty of January wears thin.',
              example: 'Ambitious twelve-item lists usually fall by the wayside before March.',
            },
            {
              term: 'built-in slack',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Deliberate room for sick days, travel, or messy weeks without calling the goal ruined.',
              example: 'Planning with built-in slack stops one skipped Tuesday from turning into a quit.',
            },
            {
              term: 'steadily',
              pos: 'adv',
              depth: 'core',
              meaning: 'In calm, repeatable weekly steps rather than frantic sprints.',
              example: 'Working steadily beats burst-and-burnout motivation every time.',
            },
          ],
        },
        {
          theme: 'Choosing Fewer, Truer Priorities',
          jaTheme: '絞ることで深まる優先順位',
          items: [
            {
              term: 'trim the list',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Cut secondary wishes cleanly so real energy reaches what matters most.',
              example: 'Trimming the list from ten vague goals to two honest priorities changed my year.',
            },
            {
              term: 'unhurried attention',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Patient focus given willingly rather than squeezed into leftover scraps of time.',
              example: 'One creative project deserves unhurried attention rather than rushed midnight edits.',
            },
            {
              term: 'grounded',
              pos: 'adj',
              depth: 'core',
              meaning: 'Rooted in actual daily life instead of idealized fantasy.',
              example: 'My hopes for this year are quieter and more grounded than five years ago.',
            },
            {
              term: 'finish',
              pos: 'verb',
              depth: 'core',
              meaning: 'Bring a half-built project all the way across the line instead of starting another.',
              example: 'More than starting fresh things, I want to finish two projects I already care about.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'In past years I wrote long lists that vanished by spring; this year I am focusing on just [number] honest goals: ___',
          note: 'Contrasts past habits with a wiser, leaner approach immediately.',
        },
        {
          frame: 'Rather than waiting for sudden motivation, I plan to support [goal] by ___',
          note: 'Bridges abstract hope cleanly to concrete weekly behavior.',
        },
      ],
      distinctions: [
        {
          pair: 'goal vs. resolution',
          difference:
            'A resolution is often a broad January vow ("get fit", "be calmer") tied to fresh-start emotion; a goal names a concrete target with practical steps and a clear way to recognize progress.',
        },
        {
          pair: 'ambitious vs. unrealistic',
          difference:
            'Ambitious stretches your current comfort while still fitting your real hours and energy; unrealistic ignores actual constraints and almost guarantees discouragement.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Pick two or three honest targets',
          prompt:
            'Choose at most three concrete things you hope to finish, build, or strengthen this year (one work/skill, one health/daily life, one personal/relational).',
        },
        {
          id: 'w2',
          label: 'Contrast with a past habit that failed',
          prompt:
            'What made an older annual list fall by the wayside by spring (too many goals, no weekly slot, chasing someone else\'s standard)?',
        },
        {
          id: 'w3',
          label: 'Attach one small weekly engine',
          prompt:
            'What ordinary recurring habit (Sunday call, Tuesday morning class, twenty-minute walk) will actually carry your main goal forward?',
        },
        {
          id: 'w4',
          label: 'Picture December honestly',
          prompt:
            'When this year closes, what quiet proof will tell you it was a year well lived, even if not every week went smoothly?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Three Simple Targets for This Year',
        text:
          'This year I am keeping my list short so I can actually follow through on what I promise myself. First, I hope to pass an intermediate bookkeeping exam in October so I have stronger options at work. Instead of cramming at the last minute, I set aside forty minutes every weekday morning before breakfast to study steadily.\n\nSecond, I want to cook dinner at home at least four nights a week instead of relying on takeout when I feel tired. Planning a simple grocery list on Sunday afternoons already makes that goal feel realistic. Finally, I want to call my grandparents every Sunday evening without rushing. None of these goals look dramatic on paper, yet finishing all three will leave me healthier, calmer, and much prouder by December.',
        craftNote:
          'Pairs three concrete, varied targets (career, health, family) with the exact weekly routine backing each one.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Turning Wishes Into Quarterly Systems',
        text:
          'In my twenties, every January brought an impressive notebook page packed with ten bold resolutions: run faster, read fifty books, master a second language, double my savings, reorganize every closet. By late March, half of them had quietly fallen by the wayside, mostly because a list of ten competing priorities is just a polite way of having none.\n\nThis year I am taking a far narrower, more realistic scope built around two concrete milestones: publishing six long-form technical guides in my field and building a consistent three-day strength routine that protects my lower back. Rather than counting on bursts of motivation, I design for built-in slack. If work travel disrupts one week, I do not declare the whole quarter ruined; I check in every ninety days, adjust the calendar honestly, and pick up cleanly on Monday. A humble system that survives messy months accomplishes far more than a dramatic vow made in good weather.',
        craftNote:
          'Analyzes why broad resolutions fail and presents a sharp, durable design principle ("built-in slack" and ninety-day reviews).',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Quiet Discipline of Finishing One Thing',
        text:
          'Looking back over the past few years, I noticed a flattering but unhelpful pattern: I am terrific at starting projects with bright notebooks and crisp outlines, and quietly skilled at abandoning them around the sixty-percent mark when the work turns repetitive. So what I hope to achieve this year is less a collection of shiny new habits than one plain act of endurance.\n\nMy main goal is to finish and bind a small collection of translated family recipes and stories from my grandmother before winter arrives. Doing it well asks for unhurried attention: sitting beside her kitchen table with a voice recorder, testing old measurements that currently exist only as "a small handful," and editing carefully when the novelty wears thin in July. Alongside that project, I want to guard two ordinary anchors that make everything else possible: sleeping seven steady hours and saying no cleanly to optional side favors that scatter my evenings.\n\nIf December finds one finished book on the table and a quieter calendar beside it, this year will have delivered more than any sprawling list ever could.',
        craftNote:
          'Identifies a truthful personal flaw (abandoning projects at 60%) and focuses the entire year around one heartfelt, deeply concrete completion.',
      },
    ],
  },

  'c02-022': {
    id: 'c02-022',
    intro:
      'A "dream life" often sounds like a travel brochure until you pause and picture an ordinary Tuesday inside it. Look closely at the place, daily rhythm, work, and human company that would genuinely make a normal week feel rich.',
    jaIntro:
      '「理想の暮らし」と聞くと特別なリゾートや豪華な住まいを思い浮かべがちですが、本当に心地よい未来は「普通の火曜日がどんな手触りか」に表れます。住む場所、働くペース、そばにいる人との日常を具体的に描いてみましょう。',
    styles: ['Personal', 'Descriptive', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Texture of an Ordinary Good Day',
          jaTheme: '理想の「普通の一日」',
          items: [
            {
              term: 'sunlit',
              pos: 'adj',
              depth: 'core',
              meaning: 'Filled naturally with warm daylight through wide, open windows.',
              example: 'More than a huge floor plan, my dream home simply has a sunlit kitchen table.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'core',
              meaning: 'Moving at a humane pace without frantic alarm clocks or crammed commutes.',
              example: 'An unhurried morning walk with a dog matters more to me than luxury status.',
            },
            {
              term: 'sustainable rhythm',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A balanced mix of honest work, rest, and movement you could enjoy for decades.',
              example: 'My ideal life runs on a sustainable rhythm rather than alternating between burnout and vacations.',
            },
            {
              term: 'tending',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Caring gently and regularly for a garden, home, craft, or friendship.',
              example: 'I picture spending late afternoons tending potted tomatoes and mending wooden chairs.',
            },
            {
              term: 'comfortably',
              pos: 'adv',
              depth: 'core',
              meaning: 'With steady ease, free of financial panic or excess clutter.',
              example: 'Earning enough to live comfortably and host friends warmly is plenty.',
            },
          ],
        },
        {
          theme: 'Place, Community & Company',
          jaTheme: '場所・ご近所・そばにいる人',
          items: [
            {
              term: 'within walking distance',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Close enough to reach easily on foot without needing a car.',
              example: 'I want a bakery, a public library, and a wooded park all within walking distance.',
            },
            {
              term: 'familiar faces',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Friendly neighbors, shopkeepers, and regulars who give a street quiet warmth.',
              example: 'Belonging to a street full of familiar faces feels richer than living behind tall gates.',
            },
            {
              term: 'open table',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A home welcoming enough that close friends can drop in for soup without ceremony.',
              example: 'Keeping an open table on Sunday nights is at the center of my ideal future.',
            },
            {
              term: 'rooted',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Settled deeply into one neighborhood and community over many seasons.',
              example: 'After years of moving apartments, I dream of feeling quietly rooted in one town.',
            },
            {
              term: 'meaningful work',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Useful daily craft that respects your time and contributes clearly to others.',
              example: 'My dream life still includes four solid days of meaningful work each week.',
            },
          ],
        },
        {
          theme: 'True Desire vs. Borrowed Fantasy',
          jaTheme: '本音の望みと借り物の理想',
          items: [
            {
              term: 'borrowed fantasy',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A glossy ideal absorbed from ads or peers rather than your real temperament.',
              example: 'Letting go of a borrowed fantasy about seaside villas made room for what I actually love.',
            },
            {
              term: 'scale down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Shrink clutter, square footage, or excess obligation in favor of calmer living.',
              example: 'I would gladly scale down possessions to buy back two extra hours of evening light.',
            },
            {
              term: 'proportion',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Healthy, harmonious balance among work, solitude, friendships, and rest.',
              example: 'A dream life has less to do with perfection than with honest proportion.',
            },
            {
              term: 'grounding',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Steady and calming in a way that keeps you anchored in real life.',
              example: 'Cooking seasonal food and walking beside water are deeply grounding anchors.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When I picture my ideal future, I do not imagine a permanent vacation; I picture an ordinary Tuesday where ___',
          note: 'Immediately lifts the piece past shallow clichés into lived human texture.',
        },
        {
          frame: 'Over time, my dream life has traded [glossy status symbol] for [quiet grounded detail].',
          note: 'Shows thoughtful maturity and personal voice.',
        },
      ],
      distinctions: [
        {
          pair: 'contentment vs. complacency',
          difference:
            'Contentment is deep, awake gratitude for a well-proportioned life while still staying curious and kind; complacency is dull self-satisfaction that stops caring or growing.',
        },
        {
          pair: 'dream vs. fantasy',
          difference:
            'A dream has believable roots in your actual temperament and values, something you can slowly steer toward; a fantasy escapes reality altogether without fitting who you are.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Sketch one ordinary Tuesday',
          prompt:
            'Skip yachts and resorts: walk through a real normal Tuesday inside your dream life from waking light to evening table.',
        },
        {
          id: 'w2',
          label: 'Name the setting and neighbors',
          prompt:
            'What kind of neighborhood, climate, home size, and nearby places (park, train, market, sea) fit your actual daily temperament?',
        },
        {
          id: 'w3',
          label: 'Drop one borrowed stereotype',
          prompt:
            'What conventional symbol of "success" (huge house, endless luxury travel, retiring to do nothing) have you realized does NOT actually match your happiness?',
        },
        {
          id: 'w4',
          label: 'Keep room for honest effort',
          prompt:
            'What kind of useful work, learning, or care for others still gives this dream life real backbone?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'A Sunlit Apartment and Unhurried Evenings',
        text:
          'When I imagine my ideal future, I do not picture a giant house or a life without work. Instead, I picture a warm, sunlit two-bedroom apartment within walking distance of a quiet park, a good grocery store, and a train station. Having big windows, sturdy bookshelves, and room for a wooden dining table matters far more to me than luxury furniture.\n\nIn this dream life, I work four steady days a week doing useful, respectful work that pays comfortably without taking over my weekends. My evenings stay unhurried enough to cook fresh meals, walk thirty minutes after dinner, and invite close friends over on Sundays for soup and long talks. To me, a dream life is simply a healthy, calm week that I do not constantly need a vacation to escape.',
        craftNote:
          'Defines a dream life cleanly through human-scale details and closes with an unforgettable, plain-spoken test ("a week I do not need a vacation to escape").',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'An Ordinary Tuesday Ten Years From Now',
        text:
          'If I picture my ideal life clearly, it looks less like a glossy magazine cover and more like a specific, gentle Tuesday in late September. Morning light slants across a tiled kitchen floor while coffee brews slowly and a small potted rosemary bush catches the breeze on the sill. By eight-thirty, I am sitting at a clean desk beside a window overlooking mature maple trees, spending four focused hours editing books or mentoring younger colleagues.\n\nAround one o\'clock, I shut my laptop cleanly and bicycle ten minutes to a neighborhood market where the grocer knows what apples just arrived crisp from the orchard. The afternoon holds modest, grounding rhythms: reading a chapter in the garden, repairing a loose gate hinge, or writing letters to friends who live overseas. As dusk settles, warm lamps glow inside the dining room while garlic and tomatoes simmer on the stove and two neighbors knock at the porch door with a loaf of bread. Nothing loud, nothing rushed, every hour in natural proportion.',
        craftNote:
          'Turns an abstract prompt into a living, sensory walk through a single Tuesday using exact sights, smells, and gentle transitions.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Trading Glossy Fantasies for Honest Proportion',
        text:
          'When I was twenty, my notion of a dream life was largely a borrowed fantasy assembled from hotel brochures and ambitious headlines: dramatic cities, endless flights, prestigious titles, and a vague sense of being envied from a distance. It took a decade of real commutes, close friendships, and quiet fatigue to teach me how badly that picture fit my actual nervous system.\n\nToday, the future I genuinely hope to build feels smaller in footprint and far richer in texture. I want to feel rooted in one walkable town where seasons change unmistakably and familiar faces greet me at the post office and corner bakery. I want meaningful work that exercises my mind four days a week without devouring my sleep, enough financial stability to help aging relatives calmly, and an open dining table where friends can arrive tired on a Friday night without anyone tidying up for show.\n\nPerhaps the surest sign that a dream belongs truly to you is that it leaves room for ordinary weather: rainy afternoons, modest repairs, honest effort, and the deep contentment of belonging to your own days.',
        craftNote:
          'Charts the maturation from borrowed status fantasies to genuine rootedness, ending with a luminous closing definition of a real dream.',
      },
    ],
  },

  'c08-002': {
    id: 'c08-002',
    intro:
      'Asking about a "dream job" invites us to look past glossy titles toward the actual texture of a workday: which problems excite your curiosity, what kind of teammates bring out your best, and which honest headaches you would gladly carry.',
    jaIntro:
      '「理想の職業」を考えるとき、華やかな職種名だけでなく、「どんな課題に向き合いたいか」「どんな仲間や裁量があると力を発揮できるか」「どんな苦労なら納得して引き受けられるか」という日々の手触りに目を向けてみましょう。',
    styles: ['Personal', 'Reflective', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Daily Substance Over Job Title',
          jaTheme: '肩書きより日々の手触り',
          items: [
            {
              term: 'curiosity-driven',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Guided by genuine interest in exploring questions, stories, or craft.',
              example: 'Museum curation appeals to me because the daily research stays genuinely curiosity-driven.',
            },
            {
              term: 'tangible outcome',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A clear, observable finished result you can point to at the end of a project.',
              example: 'I thrive in jobs with a tangible outcome, like a published guide or restored garden.',
            },
            {
              term: 'variety',
              pos: 'noun',
              depth: 'core',
              meaning: 'A healthy mix of different tasks so weeks stay fresh without turning chaotic.',
              example: 'My dream role balances quiet solo research with lively variety in the afternoons.',
            },
            {
              term: 'steward',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Care thoughtfully for a shared place, collection, publication, or community.',
              example: 'I would love to steward an independent neighborhood bookshop or local archive.',
            },
            {
              term: 'hands-on',
              pos: 'adj',
              depth: 'core',
              meaning: 'Actively involved in the craft itself rather than only attending status meetings.',
              example: 'Staying hands-on with real editing matters far more to me than climbing to vice president.',
            },
          ],
        },
        {
          theme: 'Autonomy, Colleagues & Culture',
          jaTheme: '裁量・仲間・職場の空気',
          items: [
            {
              term: 'autonomy',
              pos: 'noun',
              depth: 'core',
              meaning: 'Trust and freedom to decide how best to accomplish your own work.',
              example: 'Fair autonomy signals that a manager respects adult judgment.',
            },
            {
              term: 'collegial',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Marked by warm mutual respect, generous feedback, and shared curiosity among peers.',
              example: 'A collegial small team can make ordinary work feel genuinely joyful.',
            },
            {
              term: 'candid feedback',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Honest, respectful critique that helps craft grow sharper without ego games.',
              example: 'I want coworkers who offer candid feedback cleanly instead of polite office politics.',
            },
            {
              term: 'fairly compensated',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Paid honestly enough to live stably without treating passion as an excuse for low wages.',
              example: 'Even a dream vocation needs to be fairly compensated to stay sustainable.',
            },
            {
              term: 'respectfully',
              pos: 'adv',
              depth: 'core',
              meaning: 'With dignity for people\'s intelligence, off-hours, and contributions.',
              example: 'Being managed respectfully turns tough deadlines into shared challenges instead of misery.',
            },
          ],
        },
        {
          theme: 'Realistic Craft & Worthy Trade-Offs',
          jaTheme: '理想の中にある現実のバランス',
          items: [
            {
              term: 'frictionless',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Completely free of tedium or difficulty, a myth no real career delivers.',
              example: 'No worthwhile job is completely frictionless; every craft brings its own dull paperwork.',
            },
            {
              term: 'worth carrying',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Challenging yet meaningful enough that the tiredness still feels honorable at six p.m.',
              example: 'A dream job simply has headaches that feel worth carrying.',
            },
            {
              term: 'room to grow',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Ongoing challenges that keep sharpening your skill over years.',
              example: 'Without room to grow, even an easy job starts feeling stale after eighteen months.',
            },
            {
              term: 'tedium',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Ordinary, repetitive routine tasks woven into even creative professions.',
              example: 'Even novelists and chefs spend half their week managing plain tedium.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'What attracts me to [role] is not the romance people picture from outside, but the daily rhythm of ___',
          note: 'Shows grounded realism about what a dream role actually looks like.',
        },
        {
          frame: 'Instead of naming one single profession, I define a dream job by four conditions: ___',
          note: 'Offers a sharp analytical angle for learners whose ideal spans multiple fields.',
        },
      ],
      distinctions: [
        {
          pair: 'calling vs. career',
          difference:
            'A calling feels deeply personal and purpose-driven, yet can sometimes invite overwork or underpayment; a career focuses on steady craft, fair growth, and sustainable livelihood over decades.',
        },
        {
          pair: 'autonomy vs. isolation',
          difference:
            'Autonomy means trusted independence within a supportive team; isolation means being left alone without peers, mentorship, or shared purpose.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Name the role or core craft',
          prompt:
            'Name either one specific dream occupation (bookshop buyer, museum educator, botanical illustrator, audio documentary producer) OR the core craft conditions you care about most.',
        },
        {
          id: 'w2',
          label: 'Picture a real Wednesday inside it',
          prompt:
            'Describe two concrete tasks filling a normal day in that job so the reader sees why it genuinely suits your temperament.',
        },
        {
          id: 'w3',
          label: 'Acknowledge the unglamorous 30%',
          prompt:
            'What ordinary tedium or difficulty (tight budgets, heavy boxes, stubborn edits, early hours) comes with that dream job, and why would you still accept it?',
        },
        {
          id: 'w4',
          label: 'Name the culture it needs',
          prompt:
            'What kind of colleagues, pace, or respect would make this role stay joyful five years in?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Curating Shelves at a Neighborhood Bookshop',
        text:
          'My dream job would be working as a buyer and community organizer for an independent neighborhood bookshop. What attracts me most is the mix of quiet reading and warm human conversation. In the mornings, I would read publisher catalogs, study what local readers enjoy, and choose thoughtful fiction, history, and children\'s books for the wooden shelves.\n\nIn the afternoons, I would help customers find a gift for a picky uncle, arrange small author evenings, and talk books with curious regulars. I know bookstore work also brings unglamorous duties like unpacking heavy cardboard boxes, sweeping snowy doorways, and watching tight budgets. Even so, spending my days surrounded by good writing and familiar neighbors feels like a kind of tiredness I would happily welcome.',
        craftNote:
          'Pairs clear personal attraction with grounded awareness of real bookstore labor (heavy cardboard boxes, tight budgets).',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Four Conditions That Matter More Than a Title',
        text:
          'When people ask about my dream job, I used to freeze because no single dramatic title felt completely right. Eventually I realized I do not dream of one narrow profession; I dream of four concrete working conditions that could exist inside publishing, public design, education, or research alike.\n\nFirst, the work has to solve useful, honest problems with a tangible outcome rather than inflating short-term hype. Second, it needs a healthy rhythm between solo deep thinking and collegial exchange, surrounded by teammates who share candid feedback without office politics. Third, it must offer genuine autonomy and room to keep sharpening my craft over ten years instead of repeating one stale script. Finally, it has to be fairly compensated with real boundaries around evenings and weekends. Any role that meets those four tests will feel far closer to a dream job than a romantic title trapped inside a chaotic workplace.',
        craftNote:
          'Reframes the question analytically around four durable workplace criteria, making the essay sharp, practical, and widely relatable.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Choosing Headaches Worth Carrying',
        text:
          'Most descriptions of a dream job quietly smuggle in an impossible promise: work so enchanted that effort stops feeling like work altogether. Watching musicians, nurses, bakers, and architects I admire cured me of that illusion years ago. Every craft worth loving contains substantial tedium, stubborn budgets, and afternoons when nothing cooperates.\n\nOnce I let go of that frictionless myth, my own ideal role came into much sharper focus: creating plain-spoken documentary audio or public-interest essays that let overlooked experts explain their worlds. What draws me to that craft is the combination of patient listening, structural puzzle-solving, and public utility. Gathering three hours of raw interviews and shaping them into twenty clear, fair minutes demands exact attention, yet it leaves something honest behind for listeners.\n\nI know that path brings missed leads, slow funding cycles, and rough drafts that refuse to hang together on Friday afternoon. To me, a real dream job is never work without strain; it is work whose stubborn, ordinary headaches still feel completely worth carrying home at dusk.',
        craftNote:
          'Dismantles the romantic myth of effortless "dream jobs" before defining an authentic craft built around worthy struggle.',
      },
    ],
  },

  'x08-002': {
    id: 'x08-002',
    intro:
      'Healthy ambition stretches our curiosity and craft, yet somewhere along the road it can quietly blur into a restless hunger that moves the finish line every time we reach it. Probe that elusive border and ask how you would actually recognize "enough."',
    jaIntro:
      '健やかな向上心は私たちの好奇心や技量を伸ばしてくれますが、気づかないうちに、到達するたびゴールが遠のく「尽きない渇き」へ変わってしまうこともあります。野心と不満の境界線、そして自分にとっての「これで十分」の見極め方を探ってみましょう。',
    styles: ['Philosophical', 'Reflective', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Healthy Drive vs. Restless Hunger',
          jaTheme: '健やかな向上心と尽きない渇き',
          items: [
            {
              term: 'curiosity-led',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Driven by genuine interest in craft or discovery rather than beating rivals.',
              example: 'Curiosity-led ambition feels spacious; status-led ambition feels tight and breathless.',
            },
            {
              term: 'restless',
              pos: 'adj',
              depth: 'core',
              meaning: 'Unable to savor what you already built because your eyes jump straight to the next rung.',
              example: 'A restless mind treats every milestone as a brief pit stop rather than an arrival.',
            },
            {
              term: 'stretch myself',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Take on honest challenge willingly so your skill and courage keep expanding.',
              example: 'I still want work that lets me stretch myself without sacrificing sleep and tenderness.',
            },
            {
              term: 'insatiable',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Impossible to satisfy permanently because appetite grows with every win.',
              example: 'Comparing salaries online feeds an insatiable appetite nobody can out-earn.',
            },
            {
              term: 'hollow',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Surprisingly empty inside even after winning an impressive external prize.',
              example: 'Reaching a goal chosen purely to impress strangers often feels strangely hollow a week later.',
            },
          ],
        },
        {
          theme: 'Shifting Goalposts & Comparison',
          jaTheme: '動き続けるゴールと周囲との比較',
          items: [
            {
              term: 'move the goalposts',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Raise your standard immediately after reaching a target so satisfaction never lands.',
              example: 'Notice how fast we move the goalposts three weeks after getting the promotion we begged for.',
            },
            {
              term: 'treadmill',
              pos: 'noun',
              depth: 'core',
              meaning: 'Endless speeding effort that keeps you sweating while staying in the same emotional spot.',
              example: 'Status competition turns careers into a treadmill where resting feels like falling behind.',
            },
            {
              term: 'peer comparison',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Measuring your income, house, or timeline anxiously against friends or classmates.',
              example: 'Peer comparison quietly invents desires you never noticed ten minutes earlier.',
            },
            {
              term: 'normalize',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Adjust so quickly to a new comfort or salary that it stops registering as good fortune.',
              example: 'Human beings normalize new comforts remarkably fast unless they pause on purpose.',
            },
            {
              term: 'relentlessly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Without pause, grace, or honest breath between pursuits.',
              example: 'Optimizing every hobby relentlessly turns ordinary joy into another performance review.',
            },
          ],
        },
        {
          theme: 'Naming Sufficiency & Proportion',
          jaTheme: '「十分」を見極める感覚',
          items: [
            {
              term: 'sufficiency',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A clear, dignified state of having plenty for a good life without excess.',
              example: 'Defining sufficiency takes real courage in a marketplace built on endless upgrades.',
            },
            {
              term: 'grounded',
              pos: 'adj',
              depth: 'core',
              meaning: 'Steady in your own values rather than blown sideways by trends.',
              example: 'Knowing what feels enough keeps ambitious people grounded and generous.',
            },
            {
              term: 'floor and ceiling',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Both the minimum security you need and the sensible upper limit beyond which more stops helping.',
              example: 'Most budgets define a floor of safety, yet almost nobody sets a healthy ceiling of enough.',
            },
            {
              term: 'savor',
              pos: 'verb',
              depth: 'core',
              meaning: 'Pause honestly to inhabit and appreciate what is already good right in front of you.',
              example: 'If you cannot savor a calm Tuesday now, a bigger house rarely teaches you how.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Healthy ambition asks, "___?" Restless dissatisfaction whispers, "___?"',
          note: 'Contrasts two inner motives crisply through parallel inner questions.',
        },
        {
          frame: 'For me, "enough" is not the day I stop learning; it is the point where ___',
          note: 'Separates genuine sufficiency clearly from dull apathy or giving up.',
        },
      ],
      distinctions: [
        {
          pair: 'ambitious vs. driven',
          difference:
            'Ambitious suggests clear aims and energetic reaching toward craft or impact; driven can imply an inner compulsion pushing you forward even after joy, health, or balance have vanished.',
        },
        {
          pair: 'enough vs. settling',
          difference:
            'Enough is a conscious, abundant choice rooted in self-knowledge and gratitude; settling is resigned compromise accompanied by quiet bitterness.',
        },
      ],
    },
    worksheet: {
      archetype: 'Self-Inventory & Contrast',
      jaArchetype: '自己点検と対比',
      steps: [
        {
          id: 'w1',
          label: 'Recall a moving goalpost',
          prompt:
            'Remember a concrete raise, skill, or milestone you once wanted badly: how many weeks did satisfaction actually last before your mind raised the bar again?',
        },
        {
          id: 'w2',
          label: 'Draw the line between two kinds of drive',
          prompt:
            'What separates healthy, joyful ambition (wanting to grow, create, or help) from restless dissatisfaction (needing more just to feel calm)?',
        },
        {
          id: 'w3',
          label: 'Define "enough" concretely',
          prompt:
            'Pick two arenas (income, work hours, possessions, pace of calendar) and describe specifically what "enough" looks like in ordinary life.',
        },
        {
          id: 'w4',
          label: 'Guard against the false opposite',
          prompt:
            'How does recognizing "enough" still leave plenty of room for curiosity, craft, and generosity instead of turning into apathy?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Learning to Notice When I Have Arrived',
        text:
          'Earlier in my career, every raise or promotion felt exciting for about three weeks before turning into my new normal. Almost immediately, I would start looking at colleagues one step ahead and feel mildly behind again. That was when I first noticed how quietly healthy ambition can turn into restless dissatisfaction.\n\nTo me, healthy ambition wants to learn a craft well and build a stable life; restless hunger keeps moving the goalposts no matter what you win. Lately I have tried to define "enough" in plain, concrete terms: a steady income that covers rent, groceries, and savings without fear; a job that challenges my mind without stealing my sleep; and unhurried evenings left for friends, cooking, and walks. Once those pieces are present, chasing endlessly more starts costing the exact life I wanted.',
        craftNote:
          'Grounds a big philosophical prompt in an honest personal pattern ("exciting for about three weeks") and a crisp everyday checklist of sufficiency.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Two Different Voices Inside Ambition',
        text:
          'The border between healthy ambition and restless dissatisfaction rarely shows up on a calendar; you can only hear it by listening closely to the voice driving your choices. Healthy ambition is curiosity-led and open-handed. It asks, "How cleanly can I master this skill, solve this problem, or build something lasting?" Even when the work feels tough, there is room to breathe and laugh along the way.\n\nRestless dissatisfaction sounds noticeably tighter. It feeds on peer comparison, treats every achievement as a temporary proof of worth, and immediately asks what higher rung will finally quiet the anxiety. The trap, of course, is that anxiety never signs a peace treaty with a bigger salary or fancier title; it simply normalizes the upgrade and demands another.\n\nRecognizing "enough" in my own life now looks like paying attention to trade-offs before saying yes. When my bills are safely covered, my work holds genuine dignity, and my week protects unhurried meals and seven hours of sleep, adding extra prestige at the expense of those anchors is no longer ambition. It is just bad math.',
        craftNote:
          'Distinguishes two motives cleanly by tone ("open-handed" vs. "tighter") and ends on a sharp, plainspoken conclusion.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'Sufficiency as a Form of Courage',
        text:
          'Modern culture views the word "enough" with mild suspicion, as though declaring sufficiency were a polite confession of shrinking curiosity or timid settling. We build clear floors under basic survival, yet almost nobody teaches us how to set an intentional ceiling where material appetite stops dictating the rest of our calendar.\n\nHealthy ambition, stripped of status panic, is a generous force: it stretches craft, sharpens public work, and refuses dull apathy. The line breaks the moment ambition stops serving a real human life and starts consuming it. You can feel that crossing whenever success grows strangely hollow a week after arrival, or whenever rest triggers guilt rather than gratitude. At that point, you are no longer building toward something; you are simply running fast on a treadmill to avoid sitting still.\n\nFor me, recognizing "enough" does not mean retiring from effort or curiosity. It means drawing a clear circle around three plain signs: honest work whose pace leaves my kindness intact, an income that buys steadiness without crowding out time, and attention calm enough to savor ordinary evenings without upgrading them. Choosing sufficiency in a loud marketplace is not quitting ambition; it is aiming ambition back toward living well.',
        craftNote:
          'Interrogates a subtle cultural bias ("suspicion of enough"), introducing the sharp pairing of "floor and ceiling" to conclude with philosophical poise.',
      },
    ],
  },
}
