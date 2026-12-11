// Batch 5 Writing Lab prompt study guides.
// Covers Category t05: Memories, Milestones & Turning Points (27 prompts).

export const BATCH_05_PROMPTS = {
  // =========================================================================
  // t05-a: Childhood, Youth & Firsts (6 prompts)
  // =========================================================================

  'c04-002': {
    id: 'c04-002',
    intro: 'The memories that last longest are rarely the big calendar events; they are often ordinary afternoons lit by a strange smell, a sudden shift in weather, or a sentence someone said without realizing you would keep it for decades. Pick one scene that still comes back sharply and let its physical details carry the weight.',
    jaIntro: '長く残る記憶は、大きな行事よりも、匂いや天気の変化、誰かの何気ない一言が刻まれた場面であることが多いものです。いまも輪郭がはっきり浮かぶ一コマを選び、当時の手触りから描いてみましょう。',
    styles: ['Narrative', 'Descriptive', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'How Vivid Memory Surfaces',
          jaTheme: '記憶が鮮やかによみがえる感覚',
          items: [
            {
              term: 'trigger a memory',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Suddenly cause a past scene or feeling to return through a sight, sound, or smell.',
              example: 'The smell of wet asphalt in July can still trigger a memory of biking home from Little League practice.',
            },
            {
              term: 'etched in my mind',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Remembered so clearly and permanently that the details never seem to blur.',
              example: 'The yellow glow of my grandmother\'s porch light is still etched in my mind thirty years later.',
            },
            {
              term: 'fade around the edges',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Lose minor background details over time while keeping a strong central impression.',
              example: 'The names of my teammates have begun to fade around the edges, yet I still remember the weight of my glove.',
            },
            {
              term: 'vividly',
              pos: 'adv',
              depth: 'core',
              meaning: 'With bright, lifelike clarity and strong sensory detail.',
              example: 'I remember vividly how cold the metal bleachers felt through my thin gym shorts.',
            },
            {
              term: 'linger',
              pos: 'verb',
              depth: 'core',
              meaning: 'Stay present longer than expected, especially a feeling, sound, or impression.',
              example: 'Even after the storm cleared, the excitement of watching lightning from the garage lingered all night.',
            },
          ],
        },
        {
          theme: 'Sensory Anchors of a Scene',
          jaTheme: '場面を支える五感の手がかり',
          items: [
            {
              term: 'atmosphere',
              pos: 'noun',
              depth: 'core',
              meaning: 'The distinct mood and physical feeling of a place at a particular moment.',
              example: 'The quiet atmosphere of the house before dawn made an ordinary Saturday feel like an adventure.',
            },
            {
              term: 'crackling',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Making quick, sharp snapping sounds, like dry leaves, fire, or old radio static.',
              example: 'A crackling portable radio sat on the picnic table while my uncles argued over the baseball score.',
            },
            {
              term: 'catch sight of',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Notice someone or something suddenly for a brief moment.',
              example: 'I froze the moment I caught sight of a deer standing quietly at the edge of our driveway.',
            },
            {
              term: 'stillness',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A noticeable lack of sound or movement that heightens attention.',
              example: 'There was an unusual stillness in the street right after the power went out.',
            },
            {
              term: 'worn-down',
              pos: 'adj',
              depth: 'core',
              meaning: 'Smoothed, faded, or softened from years of ordinary use.',
              example: 'I can still feel the worn-down wooden railing along the back steps of our old apartment.',
            },
          ],
        },
        {
          theme: 'Time, Distance & Adult Perspective',
          jaTheme: '時間の隔たりと今のまなざし',
          items: [
            {
              term: 'look back on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Think about a past experience with the perspective of time.',
              example: 'When I look back on that summer now, I realize how tired my parents must have been.',
            },
            {
              term: 'with hindsight',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'With understanding gained only after an event has already passed.',
              example: 'With hindsight, that simple walk to the corner store was the last weekend before our town changed.',
            },
            {
              term: 'in the moment',
              pos: 'collocation',
              depth: 'core',
              meaning: 'While an event was actually happening, before later reflection.',
              example: 'In the moment, I was only annoyed about getting soaked; now it is my favorite memory of high school.',
            },
            {
              term: 'hold onto',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Keep something emotionally close so it is not forgotten.',
              example: 'It is strange which tiny afternoons our minds choose to hold onto while whole school years vanish.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Most of that year has blurred together, except for one [time of day/season] when [concrete action].',
          note: 'Zooms straight past vague background summary into a single clear scene.',
        },
        {
          frame: 'What still comes back first is not [big event], but [small sensory detail].',
          note: 'Signals selective, authentic memory by anchoring in texture, sound, or light.',
        },
        {
          frame: 'At the time, I only noticed [younger impression]; looking back, I see [adult realization].',
          note: 'Creates quiet depth by layering the younger self and the older narrator cleanly.',
        },
      ],
      distinctions: [
        {
          pair: 'nostalgic vs. wistful',
          difference: 'Nostalgic carries warm fondness for a past time you miss; wistful adds a softer ache for something brief, distant, or impossible to repeat.',
        },
        {
          pair: 'recall vs. relive',
          difference: 'Recall means pulling facts or details from memory calmly; relive suggests feeling the physical sensation or emotion almost as if it were happening again.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Narrow Frame',
          prompt: 'Shrink the memory down to ten to thirty minutes. Where exactly were you standing or sitting, and what time of day or weather set the mood?',
        },
        {
          id: 'w2',
          label: 'Three Surviving Details',
          prompt: 'Which three concrete details refused to fade (a smell, an object in someone\'s hands, a scrap of dialogue, or a background sound)?',
        },
        {
          id: 'w3',
          label: 'The Quiet Shift Inside the Scene',
          prompt: 'What small thing happened during those minutes that made your younger self suddenly pay closer attention?',
        },
        {
          id: 'w4',
          label: 'Why Your Mind Kept It',
          prompt: 'Looking back as an adult, what does this scene quietly preserve about the people you loved or who you were becoming?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Melted Vanilla on the Screened Porch',
        text: 'Most of the summer I turned nine has faded around the edges, except for one hot August evening when a thunderstorm knocked out the electricity on our street. Instead of complaining about the heat, my grandfather pulled a half-gallon of vanilla ice cream from the freezer, handed everyone a soup spoon, and told us we had to rescue it before it turned to milk.\n\nWe sat on his screened porch in the dark, listening to rain hammer the tin awning while a single citronella candle flickered on the wooden table. The air smelled strongly of wet grass and cedar. Even now, the sudden hum of a power outage does not bother me; it triggers a memory of sticky spoons, loud thunder, and my grandfather laughing quietly in the dark.',
        craftNote: 'Uses clear everyday phrasing while narrowing an entire summer down to one lively, warm porch scene anchored in smell, sound, and a grandfather\'s playful response.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Peaches Before Sunrise',
        text: 'I was twelve the first morning my aunt let me ride along to set up her Saturday farmers\' market stand. She woke me at four-thirty, when the neighborhood streetlights still cast pale orange pools over empty lawns. Outside, the air felt cool enough to make my forearms prickle as we loaded heavy wooden crates into the bed of her rattling blue pickup.\n\nWhat comes back most vividly is sitting beside the crates at a stoplight while the sky shifted from slate gray to faint rose. The peaches smelled sharp and sweet even through the truck\'s exhaust, and my aunt passed me a paper cup of lukewarm cocoa without taking her eyes off the road. I felt unusually grown up, entrusted with work that happened while my classmates were still asleep. Looking back, I realize the morning stood out because she never talked down to me; for five hours, I was simply her quiet partner in the cold morning light.',
        craftNote: 'Builds sensory momentum through temperature, color, smell, and vehicle vibration, then lands gently on the emotional truth behind why the morning mattered.',
      },
      {
        depth: 'Advanced',
        angle: 'Narrative',
        title: 'Five Miles Along the Canal',
        text: 'At fourteen, I stayed too late in the downstairs reading room of the downtown library and walked out into a sideways November rain just as the taillights of the last crosstown bus disappeared around the corner. I had two dollars in my pocket, no phone, and a stubborn reluctance to call my father away from his evening shift. So I turned my collar up and started walking the five miles home along the old canal road.\n\nFor the first half hour, every passing headlight made me feel small and foolish. Water soaked through the canvas of my sneakers until each step sounded heavy and flat. Somewhere past the closed lumberyard, though, the panic thinned out into an odd, steady stillness. The sodium lamps along the water threw bright rippled tracks across the black surface, and I realized I knew every turn by heart. When I finally pushed open our back door shivering and soaked to the knees, nobody gave a speech. My mother just tossed me a dry towel. Still, with hindsight, that miserable walk stays etched in my mind as the exact evening the map of my town stopped feeling larger than I was.',
        craftNote: 'Turns a modest teenage predicament into a quiet coming-of-age arc by tracking the internal shift from panic to calm competence without over-dramatizing the ending.',
      },
    ],
  },

  'c04-003': {
    id: 'c04-003',
    intro: 'Children switch naturally between private worlds they invent alone and loud games negotiated with whoever happens to be outside. Comparing both sides often reveals early clues about how you recharge and connect even now.',
    jaIntro: '子どもの頃の遊びには、ひとりで没頭する静かな世界と、誰かとルールを決めながら楽しむ賑やかな時間の両方があります。その二つを並べると、今の自分の気質につながる原点が浮かび上がります。',
    styles: ['Personal', 'Descriptive', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Solitary Absorption & Imagination',
          jaTheme: 'ひとりで没頭する時間と想像力',
          items: [
            {
              term: 'get lost in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Become so deeply absorbed in an activity that you stop noticing time or noise.',
              example: 'On rainy weekends, I could get lost in drawing imaginary subway maps for three hours straight.',
            },
            {
              term: 'make-believe',
              pos: 'noun',
              depth: 'core',
              meaning: 'Imaginative play in which ordinary objects or places stand in for invented worlds.',
              example: 'An overturned cardboard box was enough to fuel an entire afternoon of make-believe.',
            },
            {
              term: 'tinker with',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Take apart, adjust, or experiment casually with small objects out of curiosity.',
              example: 'I loved to tinker with broken alarm clocks on the porch, even when I could never reassemble them.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Free from rush, schedules, or pressure to finish quickly.',
              example: 'What I miss most about solitary childhood play is the unhurried stretch of an empty afternoon.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'In a calm, private manner without needing attention from others.',
              example: 'I was perfectly content sitting quietly on the bedroom rug sorting shiny pebbles by shade.',
            },
          ],
        },
        {
          theme: 'Shared Games & Neighborhood Energy',
          jaTheme: '仲間との遊びと外のにぎわい',
          items: [
            {
              term: 'make up rules',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Invent informal game guidelines together on the spot.',
              example: 'Every summer we would make up rules for kickball around the parked cars on our block.',
            },
            {
              term: 'roam',
              pos: 'verb',
              depth: 'core',
              meaning: 'Move freely around a neighborhood, park, or woods with no fixed destination.',
              example: 'After dinner, four of us used to roam the neighborhood on bikes until the streetlights hummed on.',
            },
            {
              term: 'competitive streak',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A noticeable desire to win that surfaces during games or challenges.',
              example: 'My quiet cousin always showed a surprisingly fierce competitive streak during backyard badminton.',
            },
            {
              term: 'take turns',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Share a toy, role, or opportunity one person after another.',
              example: 'We took turns riding the one working scooter down the sloped driveway behind the duplex.',
            },
            {
              term: 'camaraderie',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Easy mutual trust and warmth shared by people spending lively time together.',
              example: 'Building a shaky snow fort together created an instant camaraderie even among kids who barely knew each other.',
            },
          ],
        },
        {
          theme: 'Echoes in Adult Habits',
          jaTheme: '大人になった今へ残る名残',
          items: [
            {
              term: 'outgrow',
              pos: 'verb',
              depth: 'core',
              meaning: 'Gradually lose interest in an activity or habit as you get older.',
              example: 'I eventually outgrew collecting trading cards, though I still love organizing tiny details.',
            },
            {
              term: 'carry over into',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Continue from an earlier period of life into a later stage in a changed form.',
              example: 'My habit of sketching floor plans as a kid quietly carried over into how I rearrange my apartment today.',
            },
            {
              term: 'unstructured time',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Hours with no assigned agenda, obligation, or goal to hit.',
              example: 'Looking back, unstructured time was the real fuel behind almost every game we invented.',
            },
            {
              term: 'recharge',
              pos: 'verb',
              depth: 'core',
              meaning: 'Regain energy and mental calm after busy social or work demands.',
              example: 'Even at eight years old, I needed a quiet hour alone after school to recharge before going back outside.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When I was on my own, I was happiest [solitary activity]; around other kids, though, everything shifted to [group activity].',
          note: 'Sets up a crisp side-by-side contrast without feeling mechanical.',
        },
        {
          frame: 'We did not have [expensive gear], so we spent hours [improvised play].',
          note: 'Highlights childhood resourcefulness through concrete physical details.',
        },
        {
          frame: 'Even though I outgrew [specific game], the same impulse still shows up whenever I [adult habit].',
          note: 'Connects childhood memory cleanly to present-day self-understanding.',
        },
      ],
      distinctions: [
        {
          pair: 'solitary vs. lonely',
          difference: 'Solitary simply means being happily or calmly alone by choice; lonely describes an unwanted ache for company.',
        },
        {
          pair: 'pastime vs. play',
          difference: 'Pastime suggests an orderly, repeatable hobby (often used for adults or older kids); play captures spontaneous, open-ended physical or imaginative movement.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'Your Private World',
          prompt: 'What could you do alone for hours without asking anyone to entertain you? Name the exact materials or corner of the house involved.',
        },
        {
          id: 'w2',
          label: 'Your Social Arena',
          prompt: 'Which game, sport, or neighborhood ritual brought out your loudest or most playful side with siblings, cousins, or friends?',
        },
        {
          id: 'w3',
          label: 'What Each Side Gave You',
          prompt: 'How did the feeling in your body differ between being absorbed alone and playing in a group?',
        },
        {
          id: 'w4',
          label: 'The Thread That Survived',
          prompt: 'Which piece of those childhood habits quietly carried over into how you relax, work, or spend weekends today?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Paper Cities and Streetlight Kickball',
        text: 'As a child, I split my free time neatly between quiet indoor projects and loud outdoor games. When I was alone, I loved spreading wide sheets of butcher paper across the living room floor and drawing entire imaginary towns with a dull pencil. I named every bakery, bus stop, and bridge, and I could get lost in those maps until my mother called me for dinner.\n\nWith other kids, though, I wanted movement. On warm evenings, six or seven of us gathered in our cul-de-sac for kickball, using flat stones and a parked minivan as bases. We argued constantly over made-up rules, yet nobody went inside until the streetlights buzzed on. Looking back, I have not changed much: I still need quiet focus by myself, followed by good noise with people I trust.',
        craftNote: 'Balances the two halves of the prompt cleanly using two concrete visual anchors (butcher-paper towns and cul-de-sac kickball) and closes with a warm, restrained self-observation.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Creek Stones and Comic Panels',
        text: 'Behind my grandmother\'s tool shed ran a shallow creek that barely reached my ankles, and half my childhood solitude happened right there. I spent unhurried afternoons wedging flat gray rocks into tiny crooked dams, testing how many twigs it took to redirect a trickle around a mossy root. My knees stayed permanently damp, and the cool slap of water over stone kept my mind completely still.\n\nGroup play had an entirely different rhythm. Whenever rain kept us indoors, my two cousins and I lay belly-down on the hallway carpet trading pages of a messy homemade comic book. One of us drew the crooked villains, another wrote loud sound effects in red marker, and all three of us fought over whose plot twist came next. Those soggy drawings created a quick, easy camaraderie. Even now, tinkering quietly alone and building goofy projects with friends remain my two favorite ways to lose an afternoon.',
        craftNote: 'Uses vivid physical verbs and textures (wedging flat gray rocks, belly-down on the hallway carpet) to let the contrast in energy show itself naturally.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Luxury of Unwatched Hours',
        text: 'Looking back at how I played as a kid, what surprises me most is not the activities themselves, but how little performance was attached to them. Alone, I liked small, methodical rituals: emptying my mother\'s tin of spare buttons onto a folded bedsheet and sorting them first by color, then by number of holes, then by tiny invented families. Nobody graded the system or asked what it was for; the satisfaction lived entirely inside the quiet clicking of plastic against wood.\n\nOutside with neighborhood friends, that orderly streak vanished into sprawling games of flashlight tag that crossed three backyards and involved complicated alliances we renegotiated every ten minutes. With others, I wanted the thrill of speed, shared secrecy, and breathless laughter behind somebody\'s cedar hedge. I eventually outgrew both button tins and backyard ambushes, of course. Yet I suspect the real loss of adulthood is not outgrowing childhood toys, but losing unstructured time: hours when neither solitary tinkering nor shared mischief has to prove itself useful.',
        craftNote: 'Elevates a familiar childhood topic into a thoughtful adult reflection on unmonitored play, contrasting two sharply observed memories before drawing a quiet broader insight.',
      },
    ],
  },

  'c04-004': {
    id: 'c04-004',
    intro: 'Youthful boldness often sits on a thin line between genuine curiosity and wonderfully terrible judgment. Tell the story as it really unfolded, including the confidence before things went sideways and the moment reality caught up.',
    jaIntro: '若い頃の少し無茶な行動は、純粋な好奇心と危うい判断のあいだに生まれるものです。勢いで踏み出した瞬間の高揚感と、予想外の結末が追いついてきた場面の両方を素直に描いてみましょう。',
    styles: ['Narrative', 'Humorous', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Impulse, Nerve & Mischief',
          jaTheme: '勢い・大胆さ・いたずら心',
          items: [
            {
              term: 'on a whim',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Suddenly and without careful planning, simply because the idea sounded exciting.',
              example: 'On a whim, my friend and I decided to bike twelve miles to the next county before lunch.',
            },
            {
              term: 'dare',
              pos: 'noun',
              depth: 'core',
              meaning: 'A playful challenge pushing someone to prove they are brave enough to try something.',
              example: 'The whole misadventure began with a ridiculous dare in the middle of seventh-grade lunch.',
            },
            {
              term: 'mischievous',
              pos: 'adj',
              depth: 'core',
              meaning: 'Playfully rule-breaking in a way that causes minor trouble rather than real harm.',
              example: 'My older cousin always wore a mischievous grin right before suggesting a terrible shortcut.',
            },
            {
              term: 'talk someone into',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Persuade someone to agree to a risky or doubtful idea.',
              example: 'Somehow I talked my cautious younger brother into standing lookout by the garage door.',
            },
            {
              term: 'overconfident',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Far too sure that a risky plan will succeed without trouble.',
              example: 'At fifteen, we were dangerously overconfident about our ability to read a paper train timetable.',
            },
          ],
        },
        {
          theme: 'When the Plan Goes Sideways',
          jaTheme: '計画が狂い始める瞬間',
          items: [
            {
              term: 'backfire',
              pos: 'verb',
              depth: 'core',
              meaning: 'Produce the exact opposite of the result you hoped for, often embarrassingly.',
              example: 'My clever shortcut through the neighbor\'s yard backfired the second the automatic sprinklers hissed on.',
            },
            {
              term: 'get caught red-handed',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Be discovered right in the middle of doing something you were not supposed to do.',
              example: 'We got caught red-handed holding a rusty wrench beside the crooked mailbox.',
            },
            {
              term: 'lose my nerve',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Suddenly run out of courage right before or during a bold act.',
              example: 'Halfway up the oak branch, I nearly lost my nerve and clung to the bark without moving.',
            },
            {
              term: 'scramble',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Move or improvise hurriedly and awkwardly to fix a mess.',
              example: 'I spent twenty sweaty minutes scrambling to put the loose garden bricks back before anyone noticed.',
            },
            {
              term: 'sheepishly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'In an embarrassed, apologetic way after realizing you did something foolish.',
              example: 'I walked up to her front porch sheepishly holding two flattened flower stems.',
            },
          ],
        },
        {
          theme: 'Aftermath & Family Folklore',
          jaTheme: 'その後の顛末と語り草',
          items: [
            {
              term: 'face the music',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Accept the fair consequences of your mistake instead of hiding from them.',
              example: 'By six o\'clock, I knew I had to walk home and face the music at the dinner table.',
            },
            {
              term: 'get off easy',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Receive a lighter punishment or consequence than you expected.',
              example: 'Considering how angry my uncle looked at first, I got off easy with two weekends of weeding.',
            },
            {
              term: 'own up to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Admit honestly that you were responsible for a mistake.',
              example: 'Owning up to the broken window was terrifying, though it ended the dread immediately.',
            },
            {
              term: 'laugh it off',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Treat a past blunder lightly once enough time has passed.',
              example: 'My parents could barely keep a straight face a year later, and now everyone laughs it off at Thanksgiving.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'At [age], I was completely convinced that [bold plan] was a brilliant idea.',
          note: 'Sets up comic dramatic irony right from the opening sentence.',
        },
        {
          frame: 'Everything went smoothly for about [short time], until [unexpected complication].',
          note: 'Builds tight pacing and comedic or narrative momentum.',
        },
        {
          frame: 'Looking back, I am amazed that [consequence or lucky escape], and even gladder that [small lesson].',
          note: 'Wraps a lively youth story with grounded adult self-awareness.',
        },
      ],
      distinctions: [
        {
          pair: 'bold vs. reckless',
          difference: 'Bold suggests daring energy and initiative; reckless emphasizes ignoring real danger or possible harm to yourself or others.',
        },
        {
          pair: 'mischievous vs. malicious',
          difference: 'Mischievous describes playful, light rule-bending; malicious implies a deliberate wish to hurt or damage someone.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Logic of Your Younger Self',
          prompt: 'How old were you, and why did this bold or mischievous idea look completely reasonable to you at the time?',
        },
        {
          id: 'w2',
          label: 'The Point of No Return',
          prompt: 'What exact step committed you to the plan, and what did the rush of excitement feel like before anything went wrong?',
        },
        {
          id: 'w3',
          label: 'The Moment Reality Stepped In',
          prompt: 'What unexpected detail, sound, or person interrupted your plan and forced you to scramble or confess?',
        },
        {
          id: 'w4',
          label: 'How the Story Aged',
          prompt: 'What happened afterward, and why does this story still make you smile, wince, or feel oddly fond of your younger self?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'The Great Coat Trade of Fourth Grade',
        text: 'When I was ten, I hated my puffy brown winter coat because it made me look like a walking loaf of bread. One freezing Tuesday after school, a fifth grader on my bus offered to trade it for his shiny red baseball jacket. The sleeves stopped above my wrists and the zipper was broken, yet on a whim I shook his hand and swapped.\n\nThree blocks later, my teeth were chattering so hard I could barely open our front door. My mother took one look at my blue fingers and asked where my real coat had gone. I had to walk straight back down the street, knock on his porch, and undo my own terrible deal. I learned early that looking cool is a poor substitute for warm sleeves.',
        craftNote: 'Tells a complete, charming childhood blunder in crisp, accessible sentences with clean comic contrast between big ambition and cold reality.',
      },
      {
        depth: 'Developing',
        angle: 'Humorous',
        title: 'A Two-Hour Landscaping Empire',
        text: 'At sixteen, I was overconfident enough to launch a neighborhood lawn-mowing business without asking my uncle if I could borrow his wheezing gasoline mower. My first customer was Mrs. Patel down the block, who promised twenty dollars if I trimmed the front strip neatly before noon. Everything went smoothly for about twelve minutes, right up until the throttle stuck on a slight slope.\n\nInstead of letting go, I hung onto the vibrating handle like a sailor in a squall and steered straight into her neat border of orange daylilies. Six prized blooms vanished in a bright green cloud before I finally yanked the shutoff wire. I stood in her yard for a full minute trying to decide whether moving to another state was realistic, then walked up her steps sheepishly holding one surviving stem. I got off easy: she refused to let me touch another machine, made me pull weeds by hand for two Saturdays, and still brought out cold lemonade every afternoon.',
        craftNote: 'Uses tight comedic pacing ("for about twelve minutes"), crisp physical imagery, and understatement to make an everyday teenage disaster genuinely funny.',
      },
      {
        depth: 'Advanced',
        angle: 'Narrative',
        title: 'Two Hours by the Sea Before Noon',
        text: 'The boldest thing I pulled off as a teenager had no crime in it, only a quiet mutiny against routine. On a mild Saturday in May, my best friend Leo and I slipped out of our houses at five-thirty, walked to the commuter rail platform, and bought two round-trip tickets to the coast on a whim. Neither of our parents knew; we had calculated to the minute that we could see the ocean, eat cheap boardwalk fries, and be back in our driveways before anyone finished grocery shopping.\n\nThe beach at eight in the morning felt unreal, nearly empty except for two dog walkers and gray gulls tilting in the wind. Standing in wet sneakers at the tideline, we felt fiercely invincible, as if we had discovered a secret hinge in adult rules. Then our return train stalled for forty-five minutes behind a freight delay, and the thrill curdled fast. We spent the ride sweating against the scratched plastic seats, rehearsing excuses we both knew would fail. When I finally walked through my kitchen door an hour late, my mother only glanced at the salt crust dried along my pant cuffs and asked whether the water had been cold. I owned up to the whole detour on the spot, and somehow her calm amused shrug stayed with me far longer than any grounding would have.',
        craftNote: 'Balances the genuine exhilaration of teenage freedom against the sudden dread of delay, ending on an understated detail (salt crust on pant cuffs) that reveals a parent\'s quiet perception.',
      },
    ],
  },

  'c04-005': {
    id: 'c04-005',
    intro: 'A childhood favorite often carries far more than taste or entertainment: it holds the kitchen where you ate it, the bedroom light where you read it, or the person who first pressed it into your hands. Focus on why this specific touchstone anchored a season of growing up.',
    jaIntro: '子どもの頃に夢中になった食べ物や本、音楽には、作品そのもの以上に「それを味わっていた部屋」や「一緒にいた人」の記憶が結びついています。当時の風景ごと浮かび上がるお気に入りを一つ選んでみましょう。',
    styles: ['Personal', 'Descriptive', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Attachment & Early Obsession',
          jaTheme: '夢中になった記憶と愛着',
          items: [
            {
              term: 'comfort food',
              pos: 'noun',
              depth: 'core',
              meaning: 'A familiar, simple dish that reliably brings warmth and emotional ease.',
              example: 'Even now, tomato soup with crushed crackers is the first comfort food I crave when I catch a cold.',
            },
            {
              term: 'wear out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Use, play, or read something so repeatedly that it shows physical signs of heavy love.',
              example: 'My brother and I nearly wore out our rented VHS tape of that animated movie before returning it.',
            },
            {
              term: 'memorize',
              pos: 'verb',
              depth: 'core',
              meaning: 'Learn lines, lyrics, or details by heart through repeated enjoyment.',
              example: 'By sixth grade, I had memorized every guitar riff and whispered lyric on that album.',
            },
            {
              term: 'touchstone',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A lasting work, object, or experience that remains a personal reference point over time.',
              example: 'That paperback mystery became a quiet touchstone that shaped the kind of stories I still seek out.',
            },
            {
              term: 'devoted',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Showing loyal, wholehearted enthusiasm for an artist, book, or tradition.',
              example: 'I was such a devoted fan that I taped magazine clippings inside my closet door.',
            },
          ],
        },
        {
          theme: 'Sensory & Emotional Associations',
          jaTheme: '五感と結びつく思い出の風景',
          items: [
            {
              term: 'bring back',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Cause an old mood, place, or season of life to return vividly.',
              example: 'One whiff of toasted sesame oil brings back Friday dinners at my grandmother\'s folding table.',
            },
            {
              term: 'well-thumbed',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Softened and slightly frayed along the edges from being read again and again.',
              example: 'I still keep my well-thumbed copy of that bird guide on the top shelf above my desk.',
            },
            {
              term: 'ritual',
              pos: 'noun',
              depth: 'core',
              meaning: 'A repeated, comforting routine that marks a particular moment or day.',
              example: 'Listening to Sunday radio countdowns while folding laundry became a steady weekly ritual.',
            },
            {
              term: 'transport',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Make you feel instantly carried into another place, time, or imaginative world.',
              example: 'Just four opening piano chords could transport me straight out of a dreary February afternoon.',
            },
            {
              term: 'unmistakable',
              pos: 'adj',
              depth: 'core',
              meaning: 'So distinct and recognizable that nothing else could be confused with it.',
              example: 'There was an unmistakable sweetness to the bakery buns my dad picked up on rainy mornings.',
            },
          ],
        },
        {
          theme: 'Returning to an Old Favorite',
          jaTheme: '大人になって再会する味わい',
          items: [
            {
              term: 'hold up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Still feel good, moving, or believable when experienced years later.',
              example: 'I rewatched my favorite childhood film last winter and was amazed by how well the humor holds up.',
            },
            {
              term: 'see in a new light',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Understand a familiar story, song, or person differently with adult eyes.',
              example: 'Rereading that novel at twenty-eight made me see the tired parents in a new light.',
            },
            {
              term: 'grow up on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Experience a food, show, or band regularly throughout childhood so it feels part of home.',
              example: 'Anyone who grew up on those Saturday morning cartoons recognizes that trumpet theme immediately.',
            },
            {
              term: 'bittersweet',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Containing both warm fondness and a quiet sadness for time passing.',
              example: 'Hearing her old songs feels bittersweet now that my sister lives halfway around the world.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Even today, [smell/sound/first line] instantly brings back [specific setting and person].',
          note: 'Connects a concrete sensory trigger directly to an emotional scene.',
        },
        {
          frame: 'At the time, I loved [favorite] simply for [childhood appeal]; only years later did I notice [deeper layer].',
          note: 'Traces how your relationship to a favorite work or dish matured alongside you.',
        },
        {
          frame: 'It was never just [food/book/song]; it was our unspoken signal that [shared household mood].',
          note: 'Elevates an ordinary object into a meaningful relational symbol.',
        },
      ],
      distinctions: [
        {
          pair: 'sentimental vs. meaningful',
          difference: 'Sentimental describes tenderness attached mainly to personal memory or emotion (even for silly things); meaningful suggests lasting personal value or insight.',
        },
        {
          pair: 'idol vs. role model',
          difference: 'An idol is usually a admired celebrity or distant figure you are enthusiastic about; a role model is someone whose real conduct shapes how you try to live.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Exact Favorite',
          prompt: 'Choose one specific dish, book, song, film, or performer rather than listing five. What physical detail made it unmistakable (crust, cover, melody, voice)?',
        },
        {
          id: 'w2',
          label: 'Who Shared the Room',
          prompt: 'Where were you when you enjoyed it most, and who introduced you to it or sat nearby?',
        },
        {
          id: 'w3',
          label: 'What It Offered You Then',
          prompt: 'Did this favorite give you comfort, escape, pride, or a feeling of belonging during a particular stretch of growing up?',
        },
        {
          id: 'w4',
          label: 'If You Met It Again Today',
          prompt: 'Does it still hold up for you now, or does returning to it bring back a version of home that has quietly changed?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Cinnamon Toast on Snow Days',
        text: 'Growing up, my favorite comfort food was something absurdly simple: thick white bread pan-fried in butter and dusted with cinnamon and sugar. My mother only made it on snow days when school was canceled, so the smell alone meant an unexpected holiday.\n\nI would sit by the noisy kitchen radiator in thick wool socks while she stood at the stove turning each slice carefully with a flat metal spatula. The edges came out crisp and dark, while the center stayed warm and soft. Even now, whenever I toast bread with cinnamon in my own apartment, it brings back the bright glare of snow through our kitchen blinds and the rare relief of a morning with nowhere to rush.',
        craftNote: 'Shows how a modest everyday food becomes deeply personal when anchored to a specific weather ritual, texture, and childhood sensation of relief.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'The Split-Spine Field Guide',
        text: 'Between ages nine and eleven, my favorite book was not a novel at all, but a well-thumbed pocket guide to North American birds from our town library. Its green cloth cover had water stains along the corner, and the spine cracked open automatically to the hawk pages because I checked it out so many times.\n\nEvery night after lights out, I wedged a small flashlight under my chin and studied the painted feathers, memorizing calls like "whip-poor-will" for birds that did not even live near our concrete suburb. On Saturday mornings, my father drove me to the marsh behind the highway overpass so I could search the reeds with his old binoculars. Looking back, that battered guide was less about birdwatching than about learning how to look closely; it taught me that even an ordinary patch of weeds beside a parking lot held hidden life if you waited quietly enough.',
        craftNote: 'Uses concrete physical details of the book itself to illustrate obsession, then widens naturally from a childhood hobby into a lasting habit of attention.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Side B After My Sister Left',
        text: 'When my older sister packed her car for college, she forgot a single scratched cassette tape beside her empty bookshelf: a live recording by an acoustic folk singer whose voice sounded slightly raspy, as if she had spent the afternoon talking in a chilly hallway. I was thirteen, suddenly left alone in a house that felt twice as wide and far too quiet after dinner.\n\nThat autumn, I nearly wore out Side B on my sister\'s boxy silver boombox. I did not understand half the lyrics about broken leases or cross-country buses, yet the unhurried fingerpicking filled the bedroom with a calm, grown-up company I badly needed. Years later, I found the same album online and listened to it on a train home from work. It held up better than I expected, though I heard it in a new light: the songs were smaller and sadder than my teenage self had realized, and weirdly funny in places. Still, the opening guitar hum remains bittersweet and unmistakable, carrying both the loneliness of that October and the quiet bridge it built between my sister\'s life and mine.',
        craftNote: 'Layers two time frames seamlessly (thirteen-year-old listener and adult commuter), showing how an old favorite changes meaning without losing emotional force.',
      },
    ],
  },

  'c04-006': {
    id: 'c04-006',
    intro: 'Independence rarely arrives with trumpets. More often, it shows up in a quiet room when nobody else is coming to fix a small problem, cook dinner, or make the next call. Trace the exact turning point when standing on your own stopped being an abstract idea.',
    jaIntro: '自立の実感は、華やかな節目の瞬間よりも、誰も代わりに決めてくれない静かな場面でふと訪れることが多いものです。自分で暮らしや判断を引き受けた最初の体験をたどってみましょう。',
    styles: ['Narrative', 'Reflective', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Stepping Out on Your Own',
          jaTheme: '親元を離れ、一人で踏み出す',
          items: [
            {
              term: 'fend for myself',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Take care of your own daily needs and decisions without relying on family.',
              example: 'Moving to a new city at nineteen forced me to fend for myself faster than I expected.',
            },
            {
              term: 'set out on my own',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Leave a familiar home or support system to build an independent path.',
              example: 'I felt equal parts thrilled and rattled the afternoon I set out on my own with two suitcases.',
            },
            {
              term: 'self-reliant',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Capable of trusting your own judgment and handling practical challenges steadily.',
              example: 'That messy first winter made me far more self-reliant than four years of advice ever had.',
            },
            {
              term: 'safety net',
              pos: 'noun',
              depth: 'core',
              meaning: 'Reliable financial, practical, or emotional backup you can fall back on if things fail.',
              example: 'Living three states away meant realizing how much I had leaned on my family\'s quiet safety net.',
            },
            {
              term: 'figure things out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Solve unfamiliar practical problems step by step on your own.',
              example: 'From setting up utilities to fixing a running toilet, I had to figure things out as I went.',
            },
          ],
        },
        {
          theme: 'The Mixed Feelings of Freedom',
          jaTheme: '自由に伴う高揚と心細さ',
          items: [
            {
              term: 'sink in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Be gradually understood and felt deeply after an initial moment of change.',
              example: 'My new independence did not really sink in until my parents\' car turned the corner out of sight.',
            },
            {
              term: 'exhilarating',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Making you feel vividly alive, free, and energized.',
              example: 'Choosing my own groceries at midnight felt oddly exhilarating during my first week alone.',
            },
            {
              term: 'unsettled',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Slightly uneasy or off-balance in a new environment before habits form.',
              example: 'The silence of the studio apartment left me unsettled for the first three nights.',
            },
            {
              term: 'homesick',
              pos: 'adj',
              depth: 'core',
              meaning: 'Missing the comfort, people, and familiarity of home.',
              example: 'I expected to feel homesick on holidays, not while standing in the laundry detergent aisle.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Without fanfare or drama, felt mainly inside yourself.',
              example: 'Once the train pulled out, a steady calm settled quietly over my chest.',
            },
          ],
        },
        {
          theme: 'Finding Your Own Footing',
          jaTheme: '自分の足場をつかむ変化',
          items: [
            {
              term: 'find my footing',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Gradually gain stability and confidence in a new place or chapter of life.',
              example: 'It took two clunky months before I found my footing and stopped calling my dad about every bill.',
            },
            {
              term: 'call the shots',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Be the person who makes the final decisions about your own time and space.',
              example: 'Calling the shots sounds glamorous until you realize nobody else is going to buy dish soap.',
            },
            {
              term: 'grow into',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually become comfortable and capable inside a larger role or identity.',
              example: 'Slowly, I grew into the quiet responsibility of keeping a home running on my own.',
            },
            {
              term: 'quiet pride',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Deep, understated satisfaction in having managed something difficult yourself.',
              example: 'Paying my own rent for the first time brought a quiet pride I still remember clearly.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I had assumed independence would feel like [glamorous expectation], yet it actually arrived when [ordinary moment].',
          note: 'Creates instant maturity by contrasting movie clichés with real life.',
        },
        {
          frame: 'For the first time, there was no one in the next room to [familiar support], so I [action taken].',
          note: 'Pinpoints the exact threshold where reliance turned into agency.',
        },
        {
          frame: 'What changed most was not [external fact], but [internal shift in trust or perspective].',
          note: 'Moves cleanly from surface events to lasting personal growth.',
        },
      ],
      distinctions: [
        {
          pair: 'independent vs. isolated',
          difference: 'Independent means capable of choosing and managing your own path while still welcoming connection; isolated implies being cut off without healthy support.',
        },
        {
          pair: 'freedom vs. responsibility',
          difference: 'Freedom highlights the open choices available to you; responsibility names the practical weight of living with those choices every day.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Threshold Moment',
          prompt: 'When did leaving home or standing alone first feel real to you (a first night in a dorm or apartment, a solo trip, or handling a minor crisis alone)?',
        },
        {
          id: 'w2',
          label: 'The First Small Test',
          prompt: 'What practical task, unexpected snag, or quiet evening forced you to figure things out without a safety net?',
        },
        {
          id: 'w3',
          label: 'Both Sides of the Feeling',
          prompt: 'What felt exciting or liberating about having full say, and what felt unexpectedly lonely or heavy?',
        },
        {
          id: 'w4',
          label: 'How You Looked Back at Home',
          prompt: 'After that experience, how did your view of yourself or your relationship with your parents or caregivers subtly shift?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Burnt Stir-Fry on a Cardboard Box',
        text: 'The first time I truly felt independent was not the day I graduated, but a rainy Tuesday night in my first tiny studio apartment. I had just spent my own paycheck at a neighborhood grocery store and carried two heavy paper bags up three narrow flights of stairs.\n\nI did not own a dining table yet, so I cooked vegetables and tofu in a cheap skillet, slightly burned the garlic, and ate out of a mismatched bowl perched on an unpacked moving box. For a few minutes, the empty room made me feel a little homesick. Then a quiet pride settled in. The meal was imperfect, and the walls were bare, yet every piece of that evening belonged to me. I realized I could fend for myself and make an unfamiliar place feel safe.',
        craftNote: 'Grounds an abstract milestone in specific, modest details (paper grocery bags, burnt garlic, a cardboard box) so the emotional shift feels earned and sincere.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Stranded in Portland at Nineteen',
        text: 'I was nineteen on my first solo trip up the coast when heavy rain washed out the rail line and left our train halted in a city where I knew no one. At first, the station announcements made my chest tighten. Every instinct told me to call my father and let him talk me through a backup plan from three hundred miles away.\n\nInstead, I sat on my duffel bag, took a slow breath, and decided to figure things out myself. I asked a tired station clerk about regional buses, found a clean hostel six blocks away with one bunk left, and navigated slick sidewalks under a broken umbrella. That night, eating warm soup alone at a counter beside a rain-streaked window, an exhilarating steadiness replaced my nerves. I had survived a snag without panic. When I finally called home the next morning, I was no longer asking what to do; I was simply telling my own story.',
        craftNote: 'Uses a concrete travel disruption as a natural crucible for independence, highlighting the subtle shift in that final phone call from asking permission to narrating a life.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'After the Landlord\'s Footsteps Faded',
        text: 'Before I signed my first lease, I imagined independence as something dramatic and bright, like stepping onto a balcony overlooking a wide new avenue. In truth, it arrived in a dimly lit hallway the moment my landlord dropped two brass keys into my palm and his footsteps faded down the stairs. Suddenly, the refrigerator hummed louder than any appliance I had ever heard.\n\nOver the next month, independence revealed itself mostly as an unglamorous stream of small, unshared choices: which bus route shaved six minutes off the morning commute, how to stretch forty dollars until Friday, when to wash the curtains nobody else would ever notice. Calling the shots felt unsettling before it felt liberating. Yet slowly I began to find my footing, and something unexpected happened to how I saw my parents as well. Once I carried the quiet weight of keeping a household running, all the invisible labor they had done for twenty years snapped into sharp focus. Standing on my own did not pull me away from home; it finally let me walk back through their front door as an equal.',
        craftNote: 'Subverts the cliché of glamorous freedom by noticing the hum of a refrigerator and ordinary errands, then turns the reflection outward toward adult gratitude for parents.',
      },
    ],
  },

  'c04-007': {
    id: 'c04-007',
    intro: 'Your first days at school are often your first real encounter with a public world built for strangers, bells, and rules you did not make. Reach back for the scale of the room, the smell of supplies, or the single face that made the day bearable.',
    jaIntro: '学校に通い始めた頃の記憶には、初めて家族以外の大きな世界へ足を踏み入れたときの緊張や驚きが宿っています。教室の匂いや机の大きさ、安心させてくれた誰かの表情を思い出してみましょう。',
    styles: ['Narrative', 'Descriptive', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'First-Day Nerves & Scale',
          jaTheme: '初めての緊張と世界の広がり',
          items: [
            {
              term: 'overwhelming',
              pos: 'adj',
              depth: 'core',
              meaning: 'So big, loud, or unfamiliar that it feels hard to take in all at once.',
              example: 'The echoing hallway lined with tall metal lockers felt overwhelming to a six-year-old.',
            },
            {
              term: 'cling to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Hold tightly onto a person or familiar object for comfort and safety.',
              example: 'I clung to my mother\'s coat sleeve right up until the teacher knelt to say hello.',
            },
            {
              term: 'shy away from',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Hang back or avoid something because it feels intimidating or unfamiliar.',
              example: 'For the first week, I shied away from the noisy reading rug and hovered near the window.',
            },
            {
              term: 'butterflies in my stomach',
              pos: 'idiom',
              depth: 'core',
              meaning: 'A fluttering nervous feeling before an unfamiliar or important moment.',
              example: 'Walking across the blacktop with a new backpack gave me terrible butterflies in my stomach.',
            },
            {
              term: 'hesitantly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Slowly and cautiously, pausing out of uncertainty.',
              example: 'I sat down hesitantly at the round table, keeping my hands folded neatly in my lap.',
            },
          ],
        },
        {
          theme: 'Classroom Sights, Sounds & Smells',
          jaTheme: '教室の風景・音・匂い',
          items: [
            {
              term: 'chalk dust',
              pos: 'noun',
              depth: 'core',
              meaning: 'Fine white powder from chalkboards that hangs in sunlight and clings to fingers.',
              example: 'Even decades later, the faint dryness of chalk dust takes me straight back to Room 104.',
            },
            {
              term: 'linoleum',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Smooth, glossy flooring common in older schools that squeaks under new shoes.',
              example: 'Our brand-new sneakers squeaked loudly across the freshly waxed linoleum floor.',
            },
            {
              term: 'cubby',
              pos: 'noun',
              depth: 'core',
              meaning: 'A small open shelf compartment labeled for each young child\'s coat and backpack.',
              example: 'Seeing my own name taped above a wooden cubby made the classroom feel slightly less strange.',
            },
            {
              term: 'bustle',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Busy, energetic movement and chatter filling a space.',
              example: 'I stood frozen at the doorway watching the cheerful bustle of twenty kids unpacking crayons.',
            },
            {
              term: 'crisp',
              pos: 'adj',
              depth: 'core',
              meaning: 'Fresh, neat, and brand-new, like untouched paper or early autumn air.',
              example: 'I still remember the crisp pages of my wide-ruled notebook before a single letter touched them.',
            },
          ],
        },
        {
          theme: 'Small Kindnesses & Settling In',
          jaTheme: '小さな優しさと打ち解ける瞬間',
          items: [
            {
              term: 'break the ice',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Ease awkward tension and start a friendly connection.',
              example: 'A boy with missing front teeth broke the ice by sliding half a green crayon across my desk.',
            },
            {
              term: 'warm up to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually feel comfortable and trusting around a new person or place.',
              example: 'It took three quiet mornings before I finally warmed up to our soft-spoken teacher.',
            },
            {
              term: 'put at ease',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Help someone stop worrying and feel genuinely welcome.',
              example: 'Mrs. Alvarez had a gentle laugh that put nervous kids at ease within minutes.',
            },
            {
              term: 'sense of belonging',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The comforting feeling that you have a rightful, accepted place in a group.',
              example: 'Being asked to feed the classroom goldfish gave me my first real sense of belonging.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Everything in [the classroom/hallway] seemed built on a bigger scale than home, especially [specific detail].',
          note: 'Captures a young child\'s physical point of view authentically.',
        },
        {
          frame: 'I barely remember [the lesson or teacher\'s speech], yet I clearly remember [one small gesture or sensory detail].',
          note: 'Mirrors how early childhood memory actually preserves feeling over facts.',
        },
        {
          frame: 'All it took to turn dread into curiosity was [small kindness or turning beat].',
          note: 'Creates a crisp emotional pivot without sentimental exaggeration.',
        },
      ],
      distinctions: [
        {
          pair: 'nervous vs. terrified',
          difference: 'Nervous fits ordinary first-day jitters and fluttering uncertainty; terrified signals intense, overwhelming fear that makes it hard to function.',
        },
        {
          pair: 'unfamiliar vs. unwelcoming',
          difference: 'Unfamiliar simply means new and unknown (which can still become warm); unwelcoming suggests coldness or exclusion from the people there.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Doorway Moment',
          prompt: 'Picture the exact threshold of your earliest school memory (the gate, hallway, or classroom door). Who walked you there, and what were you holding or wearing?',
        },
        {
          id: 'w2',
          label: 'The Room Through Small Eyes',
          prompt: 'Which two sensory details stand out most (waxed floors, paste, chalk dust, high windows, loud bells, or painted letters)?',
        },
        {
          id: 'w3',
          label: 'The First Human Bridge',
          prompt: 'Who broke the strangeness first (a calm teacher, a classmate sharing supplies, or an activity that distracted you)?',
        },
        {
          id: 'w4',
          label: 'What Stayed With You',
          prompt: 'Looking back, what does that earliest school morning tell you about how you still enter unfamiliar rooms today?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Half a Green Crayon',
        text: 'My earliest memory of school is standing inside my kindergarten doorway clutching a red plastic lunchbox like a shield. The room felt huge and loud, with giant paper letters above the chalkboard and rows of tiny wooden chairs. I had butterflies in my stomach and clung to my mother\'s sleeve until the teacher led me to a cubby marked with my name.\n\nAfter my mother left, I sat hesitantly at a round table staring at a blank sheet of paper. Then a girl across from me broke the ice without saying a word: she snapped a fat green crayon in half and slid the longer piece toward my hand. I never remembered her last name, yet the room stopped feeling scary after that small trade.',
        craftNote: 'Captures child-height perception through clear concrete objects (red plastic lunchbox, yellow paper duck, snapped crayon) without slipping into baby talk.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Waxed Floors and the Silver Milk Cooler',
        text: 'First grade arrived in a rush of unfamiliar smells: freshly waxed linoleum, sharp yellow pencils, and the faint dry cloud of chalk dust floating in September sunlight. My brand-new sneakers squeaked loudly with every cautious step down the hall, which made me feel certain everyone was staring at my feet.\n\nWhat fascinated and intimidated me most was the cafeteria at noon. A humming silver milk cooler stood near the tray line, and older kids lifted its heavy metal lid with effortless confidence while I worried it might snap shut on my fingers. Our teacher, Mr. Sato, noticed me hovering two steps behind the line and casually propped the lid open with his elbow while asking whether I preferred plain or chocolate. He did not make a fuss or treat me like a baby. That small bit of quiet help put me at ease, and by Friday I was marching down the squeaky hallway like a veteran.',
        craftNote: 'Uses rich sensory atmosphere and a wonderfully specific childhood fear (a heavy metal milk cooler) to bring a distant memory to vivid life.',
      },
      {
        depth: 'Advanced',
        angle: 'Narrative',
        title: 'New Kid in Mid-February',
        text: 'My sharpest early school memory is not kindergarten, but arriving mid-year in third grade after my family moved two towns east. Everyone else already knew the unspoken map of the classroom: whose jacket went on which hook, how hard to crank the wall pencil sharpener, and which kickball rules counted at recess. Standing beside Mrs. Kim\'s oak desk while twenty-four pairs of eyes studied my too-bright winter sweater, I felt less nervous than suddenly visible in a room where everyone else belonged.\n\nFor the first hour, I stared hard at the crisp margins of my borrowed workbook, trying to look busy enough not to be pitied. At morning recess, I hovered near the chain-link fence until a freckled boy named Devon wandered over and asked if I knew any good names for a three-legged beagle. His family was adopting one that weekend. I suggested "Tripod," he laughed so hard he dropped his jump rope, and the ice cracked cleanly in half. Looking back, I realize school was never really about learning the alphabet or multiplication tables first; it was learning that even in an unfamiliar room, one odd question can turn strangers into a place you belong.',
        craftNote: 'Focuses on the subtle social dislocation of entering a pre-formed group, then pivots cleanly on a single humorous line of dialogue rather than explaining friendship abstractly.',
      },
    ],
  },

  // =========================================================================
  // t05-b: Milestones, Gratitude & Turning Points (7 prompts)
  // =========================================================================

  'c01-018': {
    id: 'c01-018',
    intro: 'Your proudest accomplishment does not have to come with a trophy, a promotion, or a crowd cheering at the finish line. Often the achievements that change us most are the quiet, stubborn ones built during ordinary weeks when nobody was watching.',
    jaIntro: '誇らしい達成は、表彰状や周囲の拍手を伴うものとは限りません。誰も見ていない平日にこつこつ積み上げた静かな挑戦こそ、自分の土台を大きく変えてくれることがあります。',
    styles: ['Narrative', 'Reflective', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Quiet Effort & Persistence',
          jaTheme: '地道な積み上げと粘り強さ',
          items: [
            {
              term: 'stick with',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Keep working steadily at something difficult instead of quitting early.',
              example: 'I almost dropped the evening class in October, yet sticking with it changed my whole career.',
            },
            {
              term: 'pay off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Produce a worthwhile result after sustained effort or patience.',
              example: 'Months of practicing scales for twenty minutes before breakfast finally paid off at the recital.',
            },
            {
              term: 'discipline',
              pos: 'noun',
              depth: 'core',
              meaning: 'The steady habit of showing up for a goal even when motivation runs low.',
              example: 'Finishing the half-marathon took far more everyday discipline than natural athletic talent.',
            },
            {
              term: 'chip away at',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Reduce a large, daunting task bit by bit through small regular efforts.',
              example: 'Every Saturday morning I chipped away at restoring the water-stained floorboards one plank at a time.',
            },
            {
              term: 'steadily',
              pos: 'adv',
              depth: 'core',
              meaning: 'At a calm, consistent pace without dramatic stops and starts.',
              example: 'My confidence grew steadily once I stopped chasing overnight progress.',
            },
          ],
        },
        {
          theme: 'Obstacles Along the Way',
          jaTheme: '途中で立ちはだかった壁',
          items: [
            {
              term: 'hit a wall',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Reach a point of exhaustion or frustration where progress suddenly stalls.',
              example: 'Halfway through studying for the state exam, I hit a wall and questioned whether I was cut out for it.',
            },
            {
              term: 'self-doubt',
              pos: 'noun',
              depth: 'core',
              meaning: 'An uneasy belief that you lack the ability to succeed at what you are attempting.',
              example: 'The hardest part of starting my own repair shop was working past quiet self-doubt.',
            },
            {
              term: 'second wind',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'A fresh return of energy or resolve after you feel close to running out.',
              example: 'Passing mile four gave me an unexpected second wind I did not know I had.',
            },
            {
              term: 'trial and error',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Learning by testing different approaches and adjusting after each mistake.',
              example: 'Most of my woodworking skill came from patient trial and error in a cold garage.',
            },
            {
              term: 'daunting',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Intimidatingly large or hard when viewed from the starting line.',
              example: 'Translating an entire local history booklet looked daunting until I broke it into single pages.',
            },
          ],
        },
        {
          theme: 'Earned Pride & Meaning',
          jaTheme: '手応えと静かな誇り',
          items: [
            {
              term: 'hard-earned',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Achieved only through real patience, sacrifice, or repeated effort.',
              example: 'Holding my hard-earned nursing license felt quieter and deeper than I had pictured.',
            },
            {
              term: 'pull off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Manage to succeed at something challenging or uncertain.',
              example: 'I still smile thinking about how our tiny team pulled off the community festival on a shoestring budget.',
            },
            {
              term: 'measure of pride',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A grounded, dignified sense of personal satisfaction.',
              example: 'Walking out of the testing center gave me a quiet measure of pride nobody else needed to validate.',
            },
            {
              term: 'milestone',
              pos: 'noun',
              depth: 'core',
              meaning: 'A significant point marking real progress in a longer journey.',
              example: 'Paying off the last of my student loan was a milestone I celebrated with homemade pasta and a long walk.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'From the outside, [accomplishment] might look small, yet anyone who saw [hidden struggle] knew what it took.',
          note: 'Frames personal pride honestly without sounding boastful.',
        },
        {
          frame: 'What I am proudest of is not [the final trophy/result], but the fact that I [daily habit or refusal to quit].',
          note: 'Shifts focus from external status to genuine character growth.',
        },
        {
          frame: 'There was a week in [month/stage] when I nearly [quit], until [turning point].',
          note: 'Gives an accomplishment narrative real tension instead of a flat victory lap.',
        },
      ],
      distinctions: [
        {
          pair: 'proud vs. boastful',
          difference: 'Proud describes sincere inner satisfaction in earned effort or growth; boastful signals talking loudly about success to impress or outshine others.',
        },
        {
          pair: 'accomplishment vs. luck',
          difference: 'An accomplishment reflects deliberate work, skill, or persistence you shaped yourself; luck refers to favorable timing or chance outside your control.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Starting Line',
          prompt: 'Choose one achievement that genuinely matters to you (public or private). What made it feel daunting or out of reach before you began?',
        },
        {
          id: 'w2',
          label: 'The Unglamorous Middle',
          prompt: 'Describe one specific routine, rainy morning, or dull repetition where you almost stopped but chose to stick with it.',
        },
        {
          id: 'w3',
          label: 'The Moment It Clicked',
          prompt: 'When did you first realize you might actually pull this off, and what concrete scene marked the finish?',
        },
        {
          id: 'w4',
          label: 'What It Proved to You',
          prompt: 'Beyond the result itself, what lasting trust in yourself did this accomplishment leave behind?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Finishing Ten Kilometers in the Rain',
        text: 'One of my greatest accomplishments is finishing a local ten-kilometer race at thirty-two. A year earlier, I got winded jogging two blocks for a bus, so running six miles nonstop sounded absurd. I started slowly, jogging three mornings a week before work, often in chilly drizzle when staying warm in bed felt far more sensible.\n\nPlenty of mornings I hit a wall around the park pond and walked the rest of the loop. Still, I kept lacing up my shoes and chipping away at the distance block by block. On race day, I finished near the back, soaked and breathless, yet crossing that chalk line gave me a calm pride I still carry. It proved I can trust the promises I make to myself.',
        craftNote: 'Keeps vocabulary direct and warm while earning emotional weight through modest realism (finishing near the back of the pack, running in drizzle).',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Bringing Back the Cedar Chest',
        text: 'After a basement leak ruined my grandfather\'s old cedar blanket chest, my uncle suggested hauling it to the curb. The lid was warped, the brass hinges were stiff with green rust, and water had darkened one whole side into gray streaks. I had barely held a hand plane before, yet something made me carry the heavy box into my garage and promise to fix it.\n\nOver four cold winter months, I learned mostly by trial and error. I scraped off flaky old varnish until my knuckles ached, bought the wrong wood stain twice, and nearly ruined a corner joint by rushing with a power sander. One Saturday in March, though, after hours of slow hand-sanding, the pale pink grain of the cedar suddenly surfaced with its clean, sharp forest scent. When I finally carried the finished chest back into my parents\' hallway, the lid clicked shut squarely. It is not museum woodwork, yet every smooth edge feels hard-earned.',
        craftNote: 'Uses tactile physical verbs and honest mistakes (buying the wrong stain twice) so the triumphant emergence of the cedar grain feels vividly sensory.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Quiet Victory of a Second Attempt',
        text: 'If you asked me at twenty what my proudest accomplishment would look like, I would have pictured an effortless first-try triumph. Instead, the milestone that matters most to me happened on a Tuesday afternoon when I passed my state nursing licensing exam on the second attempt.\n\nFailing the first sitting by four points knocked the wind out of me. I was working evening reception shifts at a clinic to pay rent, and studying again meant clearing my tiny kitchen table at ten o\'clock every night while my neighbors\' television murmured through the wall. For weeks, self-doubt sat beside my flashcards like an uninvited roommate. What changed was letting go of the wish to look impressive and focusing simply on steady discipline: twenty practice questions every morning before coffee, honest notes on every missed concept, and asking a senior nurse at work to drill me during slow lunch breaks. When the passing notice finally loaded on my laptop screen, nobody threw confetti. I just closed the lid, washed my coffee mug, and sat still for ten minutes. That quiet measure of pride proved sturdier than applause, because it came from knowing I could stumble publicly and still finish.',
        craftNote: 'Reframes a second-try success as deeper than effortless talent, using understated closing gestures (closing the laptop, washing a mug) for genuine resonance.',
      },
    ],
  },

  'c01-020': {
    id: 'c01-020',
    intro: 'A real life lesson rarely arrives as a neat slogan printed on a mug; it usually gets earned the slow way through friction, embarrassment, or watching someone handle pressure better than you did. Trace the exact experience that taught you a truth you still use.',
    jaIntro: '本当の教訓は、きれいな名言として与えられるものではなく、失敗や戸惑い、誰かの振る舞いを通じて身をもって覚えるものです。いまも判断の軸になっている一つの学びを、きっかけの場面から綴ってみましょう。',
    styles: ['Reflective', 'Personal', 'Narrative'],
    lexicon: {
      groups: [
        {
          theme: 'Learning Through Experience',
          jaTheme: '経験から体得する学び',
          items: [
            {
              term: 'learn the hard way',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Discover an important truth only after making a painful or costly mistake.',
              example: 'I learned the hard way that hiding a small scheduling error always turns it into a bigger crisis.',
            },
            {
              term: 'dawn on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually become clear to your mind after a delay.',
              example: 'It finally dawned on me that saying yes to every favor was making me quietly resentful.',
            },
            {
              term: 'humbling',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Making you realize you are less certain or capable than you assumed, in a healthy way.',
              example: 'Watching a seventeen-year-old apprentice solve the problem in two minutes was genuinely humbling.',
            },
            {
              term: 'blind spot',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An area of habit or character you consistently fail to notice in yourself.',
              example: 'Living with roommates exposed a blind spot I never saw while living alone.',
            },
            {
              term: 'sink in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Move from an idea you merely heard into a truth you genuinely live by.',
              example: 'My coach repeated that advice for three years before it finally sank in.',
            },
          ],
        },
        {
          theme: 'Changing Habits & Perspective',
          jaTheme: '見方や習慣のアップデート',
          items: [
            {
              term: 'take things personally',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Assume someone\'s tone or stress is an attack aimed directly at you.',
              example: 'Stopping myself from taking every blunt email personally saved me hours of unnecessary worry.',
            },
            {
              term: 'benefit of the doubt',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Choosing to assume good or ordinary intentions when you do not yet know the full story.',
              example: 'Giving tired strangers the benefit of the doubt makes everyday errands far calmer.',
            },
            {
              term: 'rethink',
              pos: 'verb',
              depth: 'core',
              meaning: 'Examine an old assumption carefully and revise how you act on it.',
              example: 'One honest conversation forced me to rethink what being a loyal friend actually looks like.',
            },
            {
              term: 'in the long run',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Over an extended period of months or years rather than just today.',
              example: 'Small, steady habits always beat frantic weekend marathons in the long run.',
            },
            {
              term: 'patiently',
              pos: 'adv',
              depth: 'core',
              meaning: 'Calmly and without rushing, even when results take time to show.',
              example: 'I had to remind myself to listen patiently instead of jumping straight into fixing mode.',
            },
          ],
        },
        {
          theme: 'Putting Wisdom Into Practice',
          jaTheme: '日常で生き続ける指針',
          items: [
            {
              term: 'rule of thumb',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A practical, experience-based guideline rather than a rigid textbook law.',
              example: 'My simplest rule of thumb now is to sleep on any frustrated reply before hitting send.',
            },
            {
              term: 'serve me well',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Continue to help and guide you reliably across many different situations.',
              example: 'Admitting quickly when I am out of my depth has served me well in every job since.',
            },
            {
              term: 'outlast',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Continue longer and stay stronger than something flashy or temporary.',
              example: 'Plain consistency almost always outlasts sudden bursts of enthusiasm.',
            },
            {
              term: 'fall back on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Rely on a trusted principle or habit when things get confusing.',
              example: 'Whenever a week gets chaotic, I fall back on tackling the hardest ten-minute task first.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'For years I believed that [old assumption], until [specific incident] proved the opposite.',
          note: 'Creates a clear before-and-after turning point anchored in lived evidence.',
        },
        {
          frame: 'It sounds obvious written down, yet [lesson] only became real to me the afternoon [scene].',
          note: 'Disarms cliché by acknowledging why simple truths must be lived before they sink in.',
        },
        {
          frame: 'Even now, I still catch myself [old reflex], which is when I remember [concrete practice].',
          note: 'Keeps the reflection humble and authentic rather than preaching from perfection.',
        },
      ],
      distinctions: [
        {
          pair: 'lesson vs. advice',
          difference: 'Advice is guidance someone offers you in words (often easy to forget); a lesson is understanding earned directly through lived consequences.',
        },
        {
          pair: 'humble vs. insecure',
          difference: 'Humble means staying open to learning without inflating your ego; insecure means doubting your basic worth or constantly seeking reassurance.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Old Belief',
          prompt: 'Before you learned this lesson, what unhelpful habit or assumption were you quietly operating under?',
        },
        {
          id: 'w2',
          label: 'The Classroom of Real Life',
          prompt: 'What specific conversation, blunder, or season forced that old assumption to break down?',
        },
        {
          id: 'w3',
          label: 'The Plain-English Truth',
          prompt: 'How would you state the lesson in one plain, non-preachy sentence to a close friend?',
        },
        {
          id: 'w4',
          label: 'How It Shows Up Today',
          prompt: 'Where do you actually apply this rule of thumb in an ordinary week now (and when is it still hard to remember)?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Saying "I Do Not Know" Early',
        text: 'One of the best lessons I have learned is how much trouble disappears when you admit early that you do not know something. At nineteen, I took a summer job in a busy bakery cafe and wanted badly to look capable. When the head baker told me to reset the proofing oven, I nodded confidently even though I had no idea which dial controlled the steam.\n\nTen minutes later, forty dinner rolls came out flat and pale like wet crackers. Instead of yelling, the baker sighed and said, "Asking takes ten seconds; fixing a guess takes two hours." That plain line sank in immediately. Ever since, saying "Could you show me once?" has saved embarrassment and served me well in every job.',
        craftNote: 'Avoids abstract lecturing by anchoring a timeless workplace truth in forty ruined dinner rolls and one memorable quoted line.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Not Every Storm Is About You',
        text: 'In my early twenties, I spent far too much energy assuming that anyone who spoke curtly to me was secretly angry at something I had done. My first full-time supervisor, Elena, had a habit of walking past my desk without smiling and replying to emails with two-word answers. For three anxious months, I replayed every conversation on my bus ride home, convinced I was about to be let go.\n\nOne Friday evening, I ran into her in the lobby pharmacy buying bandages and ginger tea, and she quietly mentioned that her father had been in and out of the hospital all spring. It dawned on me in an instant how self-centered my worry had actually been. Her shortness had nothing to do with my spreadsheets; she was simply exhausted. Learning not to take other people\'s weather personally has made me calmer, kinder, and far quicker to offer tired coworkers the benefit of the doubt.',
        craftNote: 'Uses an empathetic shift in perspective ("how self-centered my worry had actually been") to turn a workplace misunderstanding into genuine emotional maturity.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Small Bricks Over Dramatic Overhauls',
        text: 'For most of my twenties, I treated self-improvement like renovating a house in a single weekend. Every January or September, I would buy fresh notebooks, draft strict color-coded schedules, and vow to read an hour a night, cook every meal, and wake at five-thirty. By the third week, one missed evening would unravel the whole plan, and I would quietly shove the notebook into a drawer until the next burst of guilt.\n\nThe lesson that finally stuck came from an unglamorous year of learning Spanish before visiting my cousin in Mexico City. Too busy for grand resolutions, I committed to a laughably small rule of thumb: ten minutes of audio while washing breakfast dishes, plus three written sentences before bed. Nothing heroic happened on any single Tuesday. Yet eight months later, I held a real twenty-minute conversation with a taxi driver about traffic and soccer without freezing. That experience forced me to rethink how change actually works. Dramatic willpower burns bright and dies fast; modest habits you can keep on your worst Wednesday quietly outlast everything else.',
        craftNote: 'Contrasts theatrical New Year overhauls with humble dish-washing audio practice, crafting an insightful, rhythmically assured closing line.',
      },
    ],
  },

  'c04-001': {
    id: 'c04-001',
    intro: 'A major day in your life does not always look dramatic in photographs. Sometimes it is a graduation or a departure; other times it is an afternoon when two conflicting emotions sit side by side and quietly redraw how you see yourself.',
    jaIntro: '人生の忘れられない一日は、華やかな瞬間ばかりとは限りません。祝福の日のこともあれば、ほっとする気持ちと寂しさが同時に押し寄せ、自分の見方を静かに変えた午後のこともあります。',
    styles: ['Narrative', 'Personal', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'When a Moment Stands Apart',
          jaTheme: '日常から際立つ瞬間',
          items: [
            {
              term: 'stand out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Remain sharply noticeable and separate from ordinary days.',
              example: 'Out of four years of college, that rainy Sunday afternoon stands out more clearly than graduation itself.',
            },
            {
              term: 'turning point',
              pos: 'noun',
              depth: 'core',
              meaning: 'A moment when the direction or feeling of your life noticeably changes.',
              example: 'I did not recognize that conversation as a turning point until nearly a year later.',
            },
            {
              term: 'unfold',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Develop and reveal itself gradually, detail by detail.',
              example: 'Everything unfolded quietly, with none of the drama I had rehearsed in my head.',
            },
            {
              term: 'etched',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Fixed sharply and permanently in memory.',
              example: 'The expression on my father\'s face as the train doors slid shut stays etched in my memory.',
            },
            {
              term: 'vividly',
              pos: 'adv',
              depth: 'core',
              meaning: 'With clear, lifelike detail that feels close even years later.',
              example: 'I still recall vividly the warm breeze smelling of pine needles outside the auditorium.',
            },
          ],
        },
        {
          theme: 'Layered & Mixed Emotions',
          jaTheme: '重なり合う複雑な感情',
          items: [
            {
              term: 'mixed feelings',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Having two contrasting emotions about the same event at the same time.',
              example: 'Handing over my apartment keys brought mixed feelings of relief and unexpected grief.',
            },
            {
              term: 'overcome with',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Suddenly filled strongly by a wave of emotion such as gratitude or relief.',
              example: 'When she stepped off the stage holding her diploma, my mom was briefly overcome with quiet tears.',
            },
            {
              term: 'catch my breath',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Pause for a moment to steady yourself physically or emotionally.',
              example: 'I stepped outside onto the empty brick terrace just to catch my breath.',
            },
            {
              term: 'hollow',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Strangely empty inside right after intense anticipation or effort ends.',
              example: 'Once the applause faded, a brief, hollow quiet settled in before the real joy arrived.',
            },
            {
              term: 'surge of relief',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A sudden rush of lightness when tension or fear finally lifts.',
              example: 'Hearing the doctor say the scan looked clean brought an immediate surge of relief.',
            },
          ],
        },
        {
          theme: 'Closing One Chapter, Opening Another',
          jaTheme: '章の区切りと余韻',
          items: [
            {
              term: 'mark a chapter',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Serve as a clear boundary separating one phase of life from the next.',
              example: 'That long silent drive up the coast marked a new chapter for both of us.',
            },
            {
              term: 'sink in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Become fully felt and emotionally real after the rush of the day passes.',
              example: 'The news did not truly sink in until I woke up the next morning in a quiet house.',
            },
            {
              term: 'perspective',
              pos: 'noun',
              depth: 'core',
              meaning: 'A broader way of seeing what truly matters in a situation.',
              example: 'Years later, what matters most about that day looks completely different from a wider perspective.',
            },
            {
              term: 'carry with me',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Keep an insight, comfort, or memory close throughout later life.',
              example: 'I still carry with me the calm way my friend steered us home through that downpour.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On the calendar, it was simply [ordinary date or milestone], yet inside those hours [deeper emotional shift].',
          note: 'Separates public labels from personal truth immediately.',
        },
        {
          frame: 'Two emotions sat side by side all afternoon: [feeling A], and right underneath it, [feeling B].',
          note: 'Invites honest emotional nuance instead of one-note celebration or sadness.',
        },
        {
          frame: 'At the time, I thought the day was about [surface event]; now I realize it was really about [lasting meaning].',
          note: 'Creates a resonant memoir ending by contrasting then and now.',
        },
      ],
      distinctions: [
        {
          pair: 'memorable vs. momentous',
          difference: 'Memorable describes any day that sticks clearly in memory (even a quiet picnic); momentous describes a major event with big public or life-altering consequences.',
        },
        {
          pair: 'relief vs. joy',
          difference: 'Relief is the release of weight when stress or danger ends; joy is active brightness and fullness that rises on its own.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Ten-Minute Centerpiece',
          prompt: 'Inside that whole memorable day, which exact ten-minute window still plays back most clearly in your mind?',
        },
        {
          id: 'w2',
          label: 'Two Feelings at Once',
          prompt: 'Which two emotions showed up together that day, even if they seemed to tug in opposite directions?',
        },
        {
          id: 'w3',
          label: 'The Unplanned Detail',
          prompt: 'What small sensory detail, weather shift, or quiet gesture by someone else made the day feel real rather than staged?',
        },
        {
          id: 'w4',
          label: 'Then vs. Now',
          prompt: 'What part of that day mattered most while you were living it, and what part matters most looking back today?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Wilted Sunflowers in the Hot Bleachers',
        text: 'One day that still stands out clearly is my younger sister\'s college graduation. She was the first person in our family to earn a four-year degree, and the outdoor stadium was packed under a bright May sun. I sat in the metal bleachers between my parents, holding a bunch of sunflowers whose petals were already drooping in the heat.\n\nWhen her name finally echoed across the speakers, she tripped slightly on the hem of her gown, laughed, and waved straight at our section. I expected to cheer loudly, yet instead I looked over at my father wiping his glasses quietly with the corner of his shirt. At the time, we were celebrating her diploma, yet what stays etched in me is the silent pride passing between my parents after twenty years of early shifts.',
        craftNote: 'Focuses on a human reaction beside the main stage (drooping sunflowers, a father wiping his glasses) to give a familiar milestone fresh intimacy.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Above the Fog on Highway 9',
        text: 'The October afternoon after my father worked his last shift at the printing plant, neither of us felt like hosting a noisy retirement party. Instead, we packed two thermoses of black coffee and drove up Highway 9 into the foothills. Low gray fog pressed tightly against the windshield for nearly an hour, turning the pine slopes into soft pale silhouettes.\n\nNear the ridge overlook, though, the road climbed cleanly above the cloud bank. We parked on the gravel shoulder, stepped out into sharp cedar-scented air, and watched sunlit clouds stretch like a white harbor over the valley below. My father leaned against the warm hood, hands tucked into his old denim jacket, and let out the longest sigh I had ever heard from him. Hardly twenty words passed between us all afternoon, yet watching forty years of hurried schedules drop off his shoulders marked a real chapter for both of us.',
        craftNote: 'Uses weather and landscape (climbing out of dense fog into crisp sunlight) as an organic, understated mirror for a father\'s transition into retirement.',
      },
      {
        depth: 'Advanced',
        angle: 'Narrative',
        title: 'Rain Outside the Recital Hall',
        text: 'At thirty-four, after three years of clumsy adult clarinet lessons, I signed up for a five-minute solo at my community music school\'s winter recital. All morning, I wondered why I had volunteered to stand under bright stage lights alongside confident twelve-year-olds. Waiting backstage in a borrowed navy jacket, my fingers felt stiff and damp, and when I finally stepped up to the music stand, my tone cracked unmistakably on the high note in the second section.\n\nFor two terrible seconds I considered stopping, then caught my breath, steadied my reed, and finished the piece cleanly through the last quiet measure. Afterward, standing under the wet awning outside the hall while rain drummed against the sidewalk, two strange emotions sat side by side: a surge of relief that it was over, paired with a hollow little ache that my playing had been imperfect. Then my friend Maya pulled up to the curb with the heater blasting and two warm pork buns on the passenger seat. Riding home through the slick yellow glare of headlights, I realized that day mattered far less for the recital itself than for what it taught me: real courage usually feels awkward, slightly off-key, and well worth driving home from.',
        craftNote: 'Holds mixed feelings honestly after an imperfect performance and lands on a crisp, earned closing realization without forcing a fairy-tale victory.',
      },
    ],
  },

  'c04-017': {
    id: 'c04-017',
    intro: 'Genuine gratitude feels completely different from polite obligation. Think of a moment when someone stepped in without keeping score, or when you suddenly realized how much quiet care had been holding your life up all along.',
    jaIntro: '心の底から湧き上がる感謝は、礼儀としての「ありがとう」とは質が違います。見返りを求めず差し出された親切や、あとから気づいた静かな支えの記憶を丁寧に思い出してみましょう。',
    styles: ['Personal', 'Reflective', 'Narrative'],
    lexicon: {
      groups: [
        {
          theme: 'Unprompted Kindness & Stepping In',
          jaTheme: '見返りのない親切と差し伸べられた手',
          items: [
            {
              term: 'go out of one\'s way',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Make an extra, inconvenient effort purely to help someone else.',
              example: 'He went out of his way in freezing rain just to make sure my spare tire was bolted safely.',
            },
            {
              term: 'without hesitation',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Immediately and willingly, without pausing to calculate the trouble.',
              example: 'When I told my neighbor our basement was flooding, she grabbed two buckets and came over without hesitation.',
            },
            {
              term: 'no strings attached',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Given freely, expecting no favor, credit, or repayment in return.',
              example: 'What moved me most was how completely ordinary her help felt, with no strings attached.',
            },
            {
              term: 'generosity',
              pos: 'noun',
              depth: 'core',
              meaning: 'A willing readiness to give time, patience, or care beyond what is expected.',
              example: 'Simple generosity from a coworker I barely knew shifted my entire first winter in that city.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Without drawing attention to the favor or asking for praise.',
              example: 'She quietly left a hot thermos on my porch and texted only after she was back in her car.',
            },
          ],
        },
        {
          theme: 'The Feeling of Being Supported',
          jaTheme: '支えられていると実感する心',
          items: [
            {
              term: 'take for granted',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Fail to fully notice or appreciate steady care until later or after it is gone.',
              example: 'At sixteen, I took my older brother\'s weekend rides to practice completely for granted.',
            },
            {
              term: 'catch off guard',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Surprise you emotionally when you were expecting something colder or ordinary.',
              example: 'Her handwritten note caught me off guard and made my throat tighten unexpectedly.',
            },
            {
              term: 'steady',
              pos: 'adj',
              depth: 'core',
              meaning: 'Calm, reliable, and reassuring during a stressful moment.',
              example: 'His steady voice beside the dark highway calmed me faster than any lecture could have.',
            },
            {
              term: 'unspoken',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Felt or understood deeply without needing grand speeches.',
              example: 'There was an unspoken kindness in how he refused to let me feel embarrassed.',
            },
            {
              term: 'lift a weight off',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Relieve heavy worry, isolation, or practical stress.',
              example: 'Seeing her headlights pull into my driveway instantly lifted a weight off my shoulders.',
            },
          ],
        },
        {
          theme: 'Carrying Gratitude Forward',
          jaTheme: '感謝を記憶し、次へ渡す',
          items: [
            {
              term: 'pay it forward',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Respond to someone\'s kindness by helping another person in the future.',
              example: 'When I offered him twenty dollars, he waved it away and told me just to pay it forward.',
            },
            {
              term: 'appreciation',
              pos: 'noun',
              depth: 'core',
              meaning: 'Clear recognition of the real value and effort inside someone\'s care.',
              example: 'Growing older turned vague politeness into a much sharper appreciation for my parents\' patience.',
            },
            {
              term: 'stay with me',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Remain warm and influential in memory long after the event.',
              example: 'That small bag of soup and cold medicine has stayed with me for ten years.',
            },
            {
              term: 'belated',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Arriving later than the original moment, yet still sincere.',
              example: 'I sent him a belated thank-you card five years after I finally realized what his Saturday mornings had cost him.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I was feeling [vulnerable/stressed state] when [person] did something surprisingly simple: [specific action].',
          note: 'Contrasts your real need with the unassuming simplicity of the kindness.',
        },
        {
          frame: 'What made me genuinely grateful was not just [practical help], but the fact that [emotional dignity or care].',
          note: 'Deepens a thank-you story by naming how the person protected your pride or ease.',
        },
        {
          frame: 'Only years later, once I had [adult experience], did I realize how much [past care] had quietly cost them.',
          note: 'Ideal for belated gratitude toward family, mentors, or older friends.',
        },
      ],
      distinctions: [
        {
          pair: 'grateful vs. relieved',
          difference: 'Relieved focuses on a problem ending or danger passing; grateful turns outward in warm appreciation toward the person or gift that helped.',
        },
        {
          pair: 'grateful vs. indebted',
          difference: 'Grateful feels open, warm, and freely received; indebted carries a heavier sense of obligation or owing someone a debt.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Need Behind the Moment',
          prompt: 'Where were you when this kindness happened, and what stress, loneliness, or bind were you trying to manage on your own?',
        },
        {
          id: 'w2',
          label: 'The Specific Gesture',
          prompt: 'What exact action, object, or quiet effort did this person offer (avoid vague praise; show what their hands actually did)?',
        },
        {
          id: 'w3',
          label: 'Why It Caught You Off Guard',
          prompt: 'Why did this gesture feel deeply genuine rather than routine politeness or an awkward favor with strings attached?',
        },
        {
          id: 'w4',
          label: 'The Ripple Left Behind',
          prompt: 'How did that moment change the way you notice or help other people when they are quietly struggling?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Ginger Soup on the Doormat',
        text: 'During my first winter living alone in Chicago, a rough flu left me too weak to walk to the pharmacy. I had only worked at my new office for six weeks and barely knew anyone beyond hallway hellos. On Wednesday afternoon, I emailed my team to stay out another day and went back to sleep.\n\nAround six, Rosa from the desk behind mine texted: "Left something outside your door. No need to answer." On my doormat sat a brown paper bag holding hot homemade ginger chicken soup, tissues, and two tangerines. Her kindness came with no strings attached and lifted a heavy loneliness off my chest. I still remember how small a bag of soup is to give, and how huge it feels to receive.',
        craftNote: 'Captures genuine gratitude cleanly through exact details (six weeks at a new job, a brief text, two tangerines) without overstating the emotion.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'A Spare Tire in November Sleet',
        text: 'Two years ago, my rear tire blew out along an unlit stretch of country highway while cold sleet slanted across my windshield. My phone sat at two percent battery, the lug nuts refused to budge with my flimsy trunk wrench, and passing trucks rocked my small hatchback in the dark. I was shaking from cold and frustration when a beat-up pickup pulled onto the gravel shoulder behind me with its hazard lights blinking.\n\nA retired mechanic in a faded flannel jacket climbed out holding a proper hydraulic jack and a bright headlamp. He did not lecture me about tire pressure or act put out by the freezing slush. Instead, he cracked two terrible jokes about November weather while swapping the wheel in ten steady minutes. When I reached for a twenty-dollar bill, he waved it back with a grin and told me just to pay it forward sometime. Driving safely back into town, I felt something much warmer than simple relief: a sharp reminder that strangers still look out for each other in the dark.',
        craftNote: 'Contrasts physical discomfort and helplessness with the stranger\'s calm competence and humor, clearly illustrating the difference between relief and gratitude.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Saturdays I Finally Counted',
        text: 'Some gratitude arrives on the spot; the deeper kind takes ten years to catch up with you. When I was fourteen and determined to make our high school jazz band, my older brother Sam drove me thirty minutes across town every Saturday morning for free rehearsal sessions at a community center. He waited in the parking lot in his rusty sedan reading old paperbacks, or sat near the back radiator sketching while I stumbled through scales. At the time, I thanked him casually and took the rides entirely for granted.\n\nIt was not until my late twenties, working my first demanding job where a free Saturday morning felt as precious as gold, that the real math of his generosity finally hit me. Sam had been nineteen, working night shifts at a warehouse and taking morning community college classes. Those silent hours in a cold folding chair were the only unscheduled rest he had all week, and he handed them to me without once sighing or keeping score. I called him last spring to offer a belated thank-you. He laughed and claimed he barely remembered the cold chairs, yet recognizing his quiet sacrifice reshaped how I measure love in my own life.',
        craftNote: 'Explores delayed adult gratitude by pairing concrete memory with adult realization ("the real math of his generosity"), creating quiet emotional depth.',
      },
    ],
  },

  'c04-019': {
    id: 'c04-019',
    intro: 'Most casual compliments vanish by evening because they could have been said to anyone. The ones that stick usually notice a quiet effort or habit you did not realize showed on the outside. Recall a recent remark that landed cleanly and ask why it mattered.',
    jaIntro: '社交辞令の褒め言葉はすぐ忘れてしまいますが、自分では意識していなかった癖や静かな気配りを見抜かれた一言は長く残ります。最近もらって心に留まった言葉を思い返し、なぜ響いたのかを探ってみましょう。',
    styles: ['Personal', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'When Praise Actually Lands',
          jaTheme: '心に届く褒め言葉の特徴',
          items: [
            {
              term: 'stick with me',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Stay warmly in your mind long after the conversation ends.',
              example: 'It was only a ten-word remark in the hallway, yet it stuck with me all week.',
            },
            {
              term: 'catch off guard',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Surprise you pleasantly when you were not expecting praise at all.',
              example: 'Her compliment caught me off guard right in the middle of washing dinner pans.',
            },
            {
              term: 'sincere',
              pos: 'adj',
              depth: 'core',
              meaning: 'Spoken honestly from real observation rather than polite habit.',
              example: 'Because he rarely hands out compliments, his sincere praise carried twice the weight.',
            },
            {
              term: 'offhand',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Said casually in passing without planning or dramatic buildup.',
              example: 'Sometimes an offhand remark from a child feels truer than a formal review.',
            },
            {
              term: 'spot-on',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Remarkably accurate and perceptive about a subtle quality.',
              example: 'What surprised me was how spot-on her comment felt about a habit I try hard to practice.',
            },
          ],
        },
        {
          theme: 'Awkwardness vs. Receiving Gracefully',
          jaTheme: '褒め言葉を受け取る戸惑いと実感',
          items: [
            {
              term: 'brush off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Quickly dismiss a compliment out of modesty or embarrassment.',
              example: 'My usual reflex is to brush off praise with a joke, though this time I simply said thank you.',
            },
            {
              term: 'feel seen',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Experience the warm relief of someone accurately recognizing your quiet effort.',
              example: 'Hearing her notice my patience made me feel genuinely seen after a draining month.',
            },
            {
              term: 'boost my confidence',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Lift your belief in yourself at a moment when you felt uncertain.',
              example: 'That brief note from a client boosted my confidence right before a stressful presentation.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Privately and steadily inside yourself rather than visibly.',
              example: 'I walked back to my desk feeling quietly steadied for the rest of the afternoon.',
            },
            {
              term: 'modesty',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Unpretentious restraint about your own abilities or good qualities.',
              example: 'False modesty can make it hard to let genuine kindness actually land.',
            },
          ],
        },
        {
          theme: 'Why Specific Observation Matters',
          jaTheme: '具体的な観察がもつ力',
          items: [
            {
              term: 'flattery',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Exaggerated or insincere praise meant mostly to please or charm someone.',
              example: 'Polite flattery fades in five minutes, whereas specific appreciation lingers for months.',
            },
            {
              term: 'reassuring',
              pos: 'adj',
              depth: 'core',
              meaning: 'Removing quiet doubt and making you feel on the right track.',
              example: 'It was deeply reassuring to hear that the care I put into listening actually shows.',
            },
            {
              term: 'pay attention to',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Notice small, ordinary details that most hurried people overlook.',
              example: 'A real compliment proves someone was truly paying attention to how you move through a room.',
            },
            {
              term: 'affirm',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Quietly confirm the value of a choice, habit, or side of yourself.',
              example: 'His comment affirmed that staying calm is not the same as staying invisible.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Normally I brush off compliments without thinking, yet this one stopped me because [specific reason].',
          note: 'Explains naturally why one remark stood out from routine politeness.',
        },
        {
          frame: 'All [person] said was "[exact quote]," yet it landed harder than any formal praise.',
          note: 'Quoting the exact short remark lets the reader feel its authenticity directly.',
        },
        {
          frame: 'What stayed with me was realizing that [quiet habit you practice] actually makes a difference to someone else.',
          note: 'Connects receiving praise to noticing your own quiet impact.',
        },
      ],
      distinctions: [
        {
          pair: 'compliment vs. flattery',
          difference: 'A compliment is honest appreciation rooted in something real; flattery is exaggerated or strategic praise meant to win favor.',
        },
        {
          pair: 'reassured vs. proud',
          difference: 'Reassured means a quiet worry or doubt has been calmed; proud means feeling clear positive satisfaction in who you are or what you did.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Exact Words',
          prompt: 'Who gave you this recent compliment, what were you both doing, and what were the exact (or closest) words they used?',
        },
        {
          id: 'w2',
          label: 'Your Immediate Reaction',
          prompt: 'Did you feel surprised, awkward, tempted to brush it off, or suddenly steadied? What happened in the first ten seconds?',
        },
        {
          id: 'w3',
          label: 'Why It Hit Deeper Than Flattery',
          prompt: 'What quiet effort, insecurity, or unspoken value did those words accidentally confirm for you?',
        },
        {
          id: 'w4',
          label: 'What You Want to Remember',
          prompt: 'How did hearing that remark change the way you treat yourself, or the kind of specific compliments you want to offer others?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Lowering the Temperature of a Room',
        text: 'Last month, after a tense team meeting where two departments disagreed over a missed deadline, a newer coworker walked beside me back to the elevators and said, "Whenever you speak up, the whole room calms down a notch." I usually brush off workplace praise with an awkward laugh, yet her comment caught me completely off guard.\n\nFor years, I worried that speaking slowly and pausing before I answered made me sound unsure compared to louder colleagues. Hearing that someone experienced my steadiness as helpful felt deeply reassuring. I smiled, thanked her plainly, and carried that short sentence with me through the rest of a tiring week. It reminded me not to trade away my natural pace just to sound louder.',
        craftNote: 'Quotes the exact concise compliment early, then reveals the private insecurity it quietly healed in clear, natural adult prose.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Honest Review at the Kitchen Sink',
        text: 'Kids are famously bad at polite flattery, which is why an offhand remark from my eleven-year-old niece last Sunday stuck with me longer than most adult praise. We were rinsing plates after family dinner while she told a winding, wildly detailed story about a drama in her school orchestra. I was mostly nodding, passing her clean forks to dry, and asking a couple of follow-up questions about who played first violin.\n\nOut of nowhere, she bumped my elbow with a dish towel and said, "I like talking to you because you actually listen instead of waiting for your turn to talk." I nearly dropped a saucer. Grown-ups hand out vague compliments about sweaters or haircuts all the time, and they dissolve by Tuesday. Hearing an eleven-year-old notice how carefully I try to pay attention made me feel quietly seen, and honestly made me want to protect that habit around everyone, even when my mind is tired.',
        craftNote: 'Uses a warm, conversational cadence and a lively domestic setting (rinsing dishes) to highlight why uncalculated honesty from a kid lands so strongly.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Rosemary by the Courtyard Gate',
        text: 'Most compliments fail because they aim too wide: "You are so kind," or "You are doing great," pleasant phrases that slide off like rain on glass. The remark that stayed with me recently was far narrower. On a cool Saturday morning, I was trimming the woody lower stems of the overgrown rosemary bush beside our apartment building\'s gate so mail carriers would stop snagging their sleeves. My eighty-year-old neighbor, Mr. Kowalski, paused on his walk with two canvas grocery bags, studied the neat clip marks, and said, "You pay attention to small things nobody gets thanked for."\n\nHe walked on before I could think of a modest deflection, leaving me holding rusty garden shears in the morning shade. What made his sentence linger was not ego, but recognition. Most of adult life consists of small, unrecorded maintenance: returning stray carts, wiping down a shared counter, remembering a friend\'s doctor appointment. You do those things because they make a place livable, never expecting an audience. Yet every so often, someone notices, and their plain accuracy affirms that quiet care really does leave a mark on the shared world.',
        craftNote: 'Opens with an incisive distinction about why generic compliments bounce off, then grounds the reflection in an understated courtyard gesture and its broader human meaning.',
      },
    ],
  },

  'c04-020': {
    id: 'c04-020',
    intro: 'The best gifts rarely win on price tags or wrapping paper; they endure because the giver truly noticed how you live, what you were about to face, or what you would need years later. Look closely at the object itself and the relationship folded inside it.',
    jaIntro: 'いちばん心に残る贈り物は、値段や豪華さではなく、「贈ってくれた人が自分の暮らしや節目をどれほど見ていてくれたか」によって価値が決まります。その品物の手触りと、そこに込められた思いを描いてみましょう。',
    styles: ['Personal', 'Descriptive', 'Narrative'],
    lexicon: {
      groups: [
        {
          theme: 'Thoughtfulness Behind the Gift',
          jaTheme: '贈り物に込められた気遣いとまなざし',
          items: [
            {
              term: 'thoughtful',
              pos: 'adj',
              depth: 'core',
              meaning: 'Chosen with genuine care and close understanding of the person receiving it.',
              example: 'It was not expensive, yet it was easily the most thoughtful gift I have ever unwrapped.',
            },
            {
              term: 'hand-me-down',
              pos: 'noun',
              depth: 'core',
              meaning: 'An item previously owned and used by a family member before being passed on.',
              example: 'That heavy cast-iron skillet was a treasured hand-me-down from my uncle\'s own kitchen.',
            },
            {
              term: 'tailor-made',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Suited so closely to one specific person\'s life that it could not fit anyone else.',
              example: 'Her handwritten margin notes made the recipe book feel tailor-made for my tiny first kitchen.',
            },
            {
              term: 'sentiment',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The quiet affection or personal meaning carried inside an object or gesture.',
              example: 'The real value sat entirely in the sentiment behind the frayed ribbon and faded ink.',
            },
            {
              term: 'carefully',
              pos: 'adv',
              depth: 'core',
              meaning: 'With deliberate patience and loving attention to tiny details.',
              example: 'She had carefully pasted clipped newspaper recipes alongside her own spice adjustments.',
            },
          ],
        },
        {
          theme: 'Physical Texture & Keeping It Close',
          jaTheme: '物の手触りと使い続ける愛着',
          items: [
            {
              term: 'keepsake',
              pos: 'noun',
              depth: 'core',
              meaning: 'A small object kept over years because of the memory or person it represents.',
              example: 'Even across four apartment moves, that brass compass has stayed my favorite keepsake.',
            },
            {
              term: 'wear well',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Stay strong and even grow more appealing with years of honest daily use.',
              example: 'Good tools wear well; every scuff on the leather spine reminds me of where I have carried it.',
            },
            {
              term: 'stained',
              pos: 'adj',
              depth: 'core',
              meaning: 'Marked by splashes, ink, or ordinary cooking use that show real life.',
              example: 'The soup page is now lightly stained with olive oil and tomato sauce from fifty winter dinners.',
            },
            {
              term: 'put to good use',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Use something regularly in a way that honors the person who gave it.',
              example: 'I promised my uncle I would put his old skillet to good use every Sunday morning.',
            },
            {
              term: 'patina',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A soft sheen or darkened surface tone built up slowly on wood, leather, or metal through age.',
              example: 'Decades of steady seasoning had given the iron pan a smooth, dark patina.',
            },
          ],
        },
        {
          theme: 'How a Gift Carries a Relationship',
          jaTheme: '人とのつながりを運ぶ役割',
          items: [
            {
              term: 'pass down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Give a valued object, skill, or story from one generation to the next.',
              example: 'Passing down something you cooked with for thirty years feels far more intimate than buying new.',
            },
            {
              term: 'treasure',
              pos: 'verb',
              depth: 'core',
              meaning: 'Value deeply and protect carefully because of its emotional worth.',
              example: 'I still treasure that plain notebook more than anything fragile or costly I own.',
            },
            {
              term: 'reminder of',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Something tangible that brings a person or belief gently back to mind.',
              example: 'Seeing her slanted handwriting on the counter is a daily reminder of home.',
            },
            {
              term: 'outlast',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Remain useful and meaningful far longer than passing trends or gadgets.',
              example: 'A gift rooted in real attention tends to outlast everything wrapped in shiny foil.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'If you saw it sitting on a shelf, [the gift] would look completely ordinary, until you noticed [hidden personal detail].',
          note: 'Draws the reader in by contrasting humble outward appearance with intimate value.',
        },
        {
          frame: 'What made [gift] unforgettable was not what it cost, but how closely [giver] understood [your situation].',
          note: 'Connects the physical object directly to emotional perception.',
        },
        {
          frame: 'Years later, every time I [daily use of object], I feel as though [giver] is still quietly cheering me on.',
          note: 'Shows the gift living actively in the present rather than gathering dust.',
        },
      ],
      distinctions: [
        {
          pair: 'keepsake vs. heirloom',
          difference: 'A keepsake is any personal item saved for memory (a ticket stub, a handmade mug); an heirloom is a valued object passed down across generations of a family.',
        },
        {
          pair: 'generous vs. thoughtful',
          difference: 'Generous highlights giving abundantly (money, size, or big effort); thoughtful emphasizes close personal perception that fits the recipient uniquely.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Object in Your Hands',
          prompt: 'Name the gift and capture two physical details about it right now (weight, texture, handwriting, wear marks, or sound).',
        },
        {
          id: 'w2',
          label: 'The Occasion & the Giver',
          prompt: 'Who gave it to you, and what transition or chapter of life were you entering when it arrived?',
        },
        {
          id: 'w3',
          label: 'What the Giver Noticed',
          prompt: 'What hidden detail in this gift proved the giver actually understood you or anticipated what you would need?',
        },
        {
          id: 'w4',
          label: 'Its Life Today',
          prompt: 'Where does this gift live in your home today, and what does using or seeing it still bring back?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'A Spiral Notebook of Margin Warnings',
        text: 'The best gift I have ever received cost less than five dollars. The night before I moved away from home for my first job, my mother handed me a plain blue spiral notebook filled with her slanted handwriting. Over the previous month, she had quietly written down twenty-five of our family\'s everyday recipes, from lentil soup to simple pan-fried noodles.\n\nWhat makes it tailor-made for me are the little notes she added in the margins: "Do not rush the onions," "Salt twice, taste once," and "Call me if the rice sticks." Six years later, the pages are lightly stained with soy sauce and olive oil from constant use. Whenever I feel tired or homesick in my own kitchen, opening that battered notebook brings her calm voice straight back into the room.',
        craftNote: 'Uses playful quoted margin notes to show a mother\'s personality and love concretely instead of just stating that she is caring.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Thirty Years of Cast Iron',
        text: 'When I finally moved out of cramped student housing into my first real apartment, my uncle showed up at the door carrying a newspaper-wrapped bundle that felt heavier than a bowling ball. Inside was his ten-inch cast-iron skillet, the exact pan he had used to fry Sunday potatoes and cornbread since before I was born. Decades of careful cooking had smoothed its dark surface into a glassy, almost velvety patina.\n\nHe did not want me wasting money on cheap nonstick pans that peel after a year, he said, and besides, his wrist was getting stiff for heavy cookware. Still, passing down a pan he had used for thirty years felt deeply intimate. I have put it to good use almost every week since. It heats slowly, holds warmth evenly, and sits permanently on my front burner as a solid reminder that some of the finest gifts are already broken in by someone who loves you.',
        craftNote: 'Grounds the gift in weight, texture, and tactile history ("glassy, almost velvety patina"), elevating a practical kitchen hand-me-down into an emotional heirloom.',
      },
      {
        depth: 'Advanced',
        angle: 'Narrative',
        title: 'A Pocket Compass on Graduation Afternoon',
        text: 'Most graduation gifts politely assume you know where you are headed: neat leather folders, monogrammed pens, crisp luggage tags. At eighteen, I had none of that certainty, and my high school art teacher, Ms. Lin, seemed to be the only adult who noticed how panicked I felt behind my borrowed cap and gown. As families scattered across the bright lawn taking photos, she pressed a tiny scratched brass compass and a folded slip of cream paper into my palm.\n\nThe compass had come from a flea market, its needle wobbling slightly before settling north. Her note inside read simply: "You do not need the whole map yet. Just keep checking what feels true." Looking back ten years later, I realize why that small keepsake outlasted every practical gift from that afternoon. She did not hand me an object meant to reward who I had already been in school; she handed me quiet permission to wander honestly while finding my way. It still sits beside my lamp, slightly tarnished, pointing steadily across every desk I have ever worked at.',
        craftNote: 'Contrasts conventional milestone presents with an eccentric, perceptive gift, linking the wobbling compass needle subtly to the uncertainty of early adulthood.',
      },
    ],
  },

  'x04-001': {
    id: 'x04-001',
    intro: 'We tend to picture life\'s turning points as dramatic crossroads with clear signs, yet many of our biggest shifts begin as tiny detours: answering an odd flyer, taking a different street home, or saying yes to a casual favor. Trace the quiet chain of events from a minor moment to where you stand now.',
    jaIntro: '人生の分岐点は劇的な決断の場面ばかりではありません。気まぐれな寄り道や掲示板の小さな張り紙、ちょっとした頼まれ事への返事が、あとになって振り返ると進路を静かに変えていることがあります。',
    styles: ['Narrative', 'Reflective', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Small Detours & Chance Encounters',
          jaTheme: 'ささやかな寄り道と偶然の出会い',
          items: [
            {
              term: 'detour',
              pos: 'noun',
              depth: 'core',
              meaning: 'An unplanned change in route or routine that takes you somewhere unexpected.',
              example: 'A ten-minute detour along the river trail introduced me to a hobby I still love five years later.',
            },
            {
              term: 'on a whim',
              pos: 'idiom',
              depth: 'core',
              meaning: 'On a light, sudden impulse without thinking it would matter much.',
              example: 'On a whim, I stayed ten extra minutes after the workshop to help stack folding chairs.',
            },
            {
              term: 'by sheer chance',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Purely by unscheduled coincidence, with no deliberate plan behind it.',
              example: 'By sheer chance, the seat next to mine on the delayed train belonged to a former editor.',
            },
            {
              term: 'unremarkable',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Completely ordinary in appearance, giving no hint of future importance.',
              example: 'Everything about that drizzly Tuesday seemed unremarkable while I was living through it.',
            },
            {
              term: 'casually',
              pos: 'adv',
              depth: 'core',
              meaning: 'In a light, relaxed way, without treating the choice as weighty.',
              example: 'I casually agreed to cover my roommate\'s volunteer shift, expecting only a dull afternoon.',
            },
          ],
        },
        {
          theme: 'Ripple Effects Over Time',
          jaTheme: '少しずつ広がる波紋と変化',
          items: [
            {
              term: 'set in motion',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Quietly start a chain of later choices and consequences.',
              example: 'Answering that faded bookstore flyer set in motion the three best years of my twenties.',
            },
            {
              term: 'ripple effect',
              pos: 'noun',
              depth: 'core',
              meaning: 'A series of spreading results triggered by a single modest action.',
              example: 'I never predicted the quiet ripple effect of joining a Thursday evening running group.',
            },
            {
              term: 'nudge',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Push something gently by a few degrees rather than forcing a sharp turn.',
              example: 'One stray book recommendation nudged my curiosity toward architecture.',
            },
            {
              term: 'branch off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Separate from an old predictable track onto a fresh path.',
              example: 'Looking back, I can see the exact coffee shop conversation where my twenties branched off.',
            },
            {
              term: 'gradually',
              pos: 'adv',
              depth: 'core',
              meaning: 'Slowly and step by step, so the change is mostly clear only in hindsight.',
              example: 'That small habit gradually reshaped both my weekends and my closest friendships.',
            },
          ],
        },
        {
          theme: 'Looking Back at the Hinge',
          jaTheme: '振り返って見える静かな転機',
          items: [
            {
              term: 'in retrospect',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'When looking back over past events with the clarity of later knowledge.',
              example: 'In retrospect, missing that four o\'clock bus was the luckiest nuisance of the year.',
            },
            {
              term: 'hinge on',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Depend unexpectedly on one small, quiet turning point.',
              example: 'It feels strange how much of my current neighborhood and circle hinged on a borrowed umbrella.',
            },
            {
              term: 'steer toward',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Guide or shift your direction steadily toward a new interest or place.',
              example: 'A single friendly conversation steered me toward applying for a job I had assumed was out of reach.',
            },
            {
              term: 'counterfactual',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An alternate version of events imagining what would have happened if one choice had differed.',
              example: 'Every once in a while I wonder about the counterfactual version of me who kept walking straight home.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'At the time, it looked like nothing more than [minor errand or favor], the kind of afternoon you forget by Monday.',
          note: 'Establishes authentic understatement before revealing the long-term ripple.',
        },
        {
          frame: 'One small thing led quietly to another: [link 1], which led to [link 2], and eventually [new chapter].',
          note: 'Maps a believable causal chain without rushing or melodrama.',
        },
        {
          frame: 'In retrospect, the real turning points rarely announce themselves; they disguise themselves as [ordinary moment].',
          note: 'Offers a clean literary insight grounded directly in your story.',
        },
      ],
      distinctions: [
        {
          pair: 'coincidence vs. turning point',
          difference: 'A coincidence is simply two unexpected events crossing paths; it becomes a turning point only when you follow up on it and let it change your direction.',
        },
        {
          pair: 'detour vs. mistake',
          difference: 'A detour shifts you off your planned line without implying failure (often leading somewhere worthwhile); a mistake highlights an error in judgment.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Unremarkable Moment',
          prompt: 'What tiny decision, mild inconvenience, or casual "yes" seemed completely ordinary on the day it happened?',
        },
        {
          id: 'w2',
          label: 'The Quiet Chain of Links',
          prompt: 'Trace two or three concrete stepping stones between that minor moment and the larger shift that followed.',
        },
        {
          id: 'w3',
          label: 'The Road Not Taken',
          prompt: 'Briefly picture what your ordinary routine would have looked like if you had simply said no, stayed home, or caught the earlier train.',
        },
        {
          id: 'w4',
          label: 'What It Changed in How You Notice Life',
          prompt: 'Knowing how much hinged on a small opening, how does that memory make you treat minor invitations or detours today?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Narrative',
        title: 'Three Rainy Hours at a Book-Swap Table',
        text: 'Four years ago, my friend Tessa caught a cold on a Saturday morning and asked if I could cover her shift at a neighborhood library book swap. It was drizzling and I had planned to stay in pajamas doing laundry, yet I casually agreed because I lived two blocks away.\n\nOnly a dozen people visited all morning. To pass the quiet hours, I started talking with the volunteer beside me, a retired city planner who noticed my book on local transit history. She invited me to a community design meeting the next Tuesday. That small invitation nudged me toward evening urban-planning courses and eventually the municipal job I love today, all from a rainy favor I almost skipped.',
        craftNote: 'Traces a crisp, completely believable chain from a damp Saturday favor to a career shift, letting the quiet sequence speak for itself.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'The Flyer on the River Lamppost',
        text: 'During an exhausting April at an office job I had quietly outgrown, I walked out of the subway station two stops early purely to avoid standing in another crowded car. Taking the longer footpath along the river felt like a tiny, unremarkable detour, just fifteen minutes of cool wind before reheating leftovers.\n\nNear the footbridge, a damp orange flyer stapled crookedly to a lamppost caught my eye: a beginner community rowing group looking for early-morning members. On a whim, I snapped a blurry photo before the ink ran. Showing up at the boathouse that Saturday did not magically fix my job, yet its ripple effect reached nearly every corner of my week. Waking up at six to move an oar in sync with seven friendly strangers gave me fresh energy, introduced me to two close friends, and reminded me I was allowed to start things as a clumsy beginner again. In retrospect, stepping off the train early nudged my whole mood onto a steadier track.',
        craftNote: 'Avoids claiming one flyer magically fixed everything; instead traces realistic, layered ripple effects across energy, friendships, and openness.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Twenty Minutes Before a Dentist Appointment',
        text: 'We like to imagine our lives pivoting on solemn evenings of pros-and-cons lists, yet mine shifted while I was killing twenty minutes before a dental cleaning. To stay out of the February sleet, I ducked into a narrow secondhand bookshop across from the clinic and drifted down the back aisle with no intention of buying anything. Reaching for a biography of a jazz pianist, I accidentally pulled out a thin, misfiled collection of essays on everyday vernacular architecture.\n\nI read six pages standing beside a rattling radiator, bought it for four dollars, and kept thinking about its quiet questions about porches, alleyways, and how rooms shape human speech for months afterward. One small curiosity set another in motion: evening lectures at the local museum, sketches on commuter trains, and eventually a freelance writing beat covering old neighborhood buildings. Every so often I think about the counterfactual afternoon where the dentist ran on time and I never stepped through that bell-hung door. Life\'s real hinges rarely wear warning signs; most of the time they look exactly like mild boredom, a crooked shelf, and twenty spare minutes out of the rain.',
        craftNote: 'Crafts a poised literary arc around a misfiled four-dollar book, balancing crisp sensory detail with a memorable closing observation on how turning points disguise themselves.',
      },
    ],
  },

  // =========================================================================
  // t05-c: Setbacks, Risk & Resilience (8 prompts)
  // =========================================================================

  'c04-009': {
    id: 'c04-009',
    intro: 'Honest writing about a mistake does not rush straight to a tidy moral. Look squarely at the misjudgment itself, what tempted you into it, and how repairing the damage shifted your habits afterward.',
    jaIntro: '失敗について書くときは、きれいな教訓へ急ぐ必要はありません。なぜその判断をしてしまったのか、後始末の中で何が見えたのかを、ごまかさず言葉にしてみましょう。',
    styles: ['Narrative', 'Reflective', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Misjudgment & Slip-Ups',
          jaTheme: '判断ミスとつまずきの瞬間',
          items: [
            {
              term: 'misjudge',
              pos: 'verb',
              depth: 'core',
              meaning: 'Form an inaccurate opinion about a situation, timeline, or someone\'s intentions.',
              example: 'I badly misjudged how long the layout revisions would take and left my coworker scrambling.',
            },
            {
              term: 'jump to conclusions',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Decide too quickly what happened without waiting for the real facts.',
              example: 'When she walked in forty minutes late, I jumped to conclusions instead of asking if she was okay.',
            },
            {
              term: 'cut corners',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Skip important steps to save time or effort, usually lowering quality or safety.',
              example: 'Cutting corners on the final backup cost me an entire Friday evening of rebuilding files.',
            },
            {
              term: 'oversight',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An unintended mistake caused by failing to notice or double-check a detail.',
              example: 'One careless oversight in the shipping address delayed the whole volunteer supply drive.',
            },
            {
              term: 'impulsively',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Suddenly and without pausing to weigh consequences.',
              example: 'I sent that blunt message impulsively before letting my irritation cool for ten minutes.',
            },
          ],
        },
        {
          theme: 'Accountability & Making Amends',
          jaTheme: '責任を引き受け、修復する姿勢',
          items: [
            {
              term: 'own up to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Admit clearly that a mistake was yours without blaming circumstances.',
              example: 'The hardest five minutes were walking into the office to own up to deleting the shared folder.',
            },
            {
              term: 'make amends',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Take concrete action to repair trust or fix harm after letting someone down.',
              example: 'Saying sorry was only the start; making amends meant showing up early to help fix the schedule.',
            },
            {
              term: 'carry quiet regret',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Hold an honest, lingering sadness over a choice you wish you had handled better.',
              example: 'Even though she forgave me quickly, I still carry quiet regret about my impatient tone that night.',
            },
            {
              term: 'defensive',
              pos: 'adj',
              depth: 'core',
              meaning: 'Quick to make excuses or push back instead of listening when criticized.',
              example: 'My first instinct was to get defensive, which only made an awkward conversation worse.',
            },
            {
              term: 'straightforward',
              pos: 'adj',
              depth: 'core',
              meaning: 'Direct, honest, and free of slippery excuses.',
              example: 'People forgive a straightforward apology far faster than a long list of technical alibis.',
            },
          ],
        },
        {
          theme: 'Changing Future Habits',
          jaTheme: '次へ活かす行動の変化',
          items: [
            {
              term: 'catch myself',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Notice an old unhelpful impulse in time to stop before acting on it.',
              example: 'Even now, I occasionally catch myself nodding yes to deadlines I know are unrealistic.',
            },
            {
              term: 'double-check',
              pos: 'verb',
              depth: 'core',
              meaning: 'Verify important work a second time calmly before finalizing it.',
              example: 'Since that messy Friday, I double-check every folder path before hitting delete.',
            },
            {
              term: 'erode trust',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Slowly weaken someone\'s confidence in your word through careless habits.',
              example: 'Polite overpromising erodes trust far more quietly than an honest early refusal.',
            },
            {
              term: 'hard-won',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Gained through uncomfortable experience rather than easy advice.',
              example: 'Pausing before assuming the worst was a hard-won habit I owe directly to that evening.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'The mistake itself took less than [brief time], yet untangling it taught me [lasting habit].',
          note: 'Contrasts the suddenness of error with the depth of what followed.',
        },
        {
          frame: 'What tripped me up was not ignorance, but [human flaw: pride, hurry, wanting to please].',
          note: 'Reaches past surface excuses into honest self-examination.',
        },
        {
          frame: 'Instead of letting the embarrassment turn into excuses, I learned to [concrete repair habit].',
          note: 'Turns regret cleanly into observable behavioral change.',
        },
      ],
      distinctions: [
        {
          pair: 'regret vs. remorse',
          difference: 'Regret covers any choice you wish had gone differently (even an unlucky career move); remorse specifically names deep moral sorrow for hurting or letting down another person.',
        },
        {
          pair: 'mistake vs. negligence',
          difference: 'A mistake can be an honest slip in judgment; negligence implies ignoring clear duties or safety steps you knew mattered.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Setup & the Slip',
          prompt: 'Describe the exact mistake plainly in two sentences. What pressure, hurry, or blind spot led you to make that call?',
        },
        {
          id: 'w2',
          label: 'The Moment You Realized',
          prompt: 'How did you discover what had gone wrong, and what was your first instinct (panic, hiding it, getting defensive, or confessing)?',
        },
        {
          id: 'w3',
          label: 'The Repair',
          prompt: 'How did you own up to it or make amends, and how did the other person respond?',
        },
        {
          id: 'w4',
          label: 'The Concrete Habit That Changed',
          prompt: 'Skip vague slogans ("be more careful"): what exact rule or pause do you now practice because of this blunder?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'The Deleted Newsletter Folder',
        text: 'Two years ago, I volunteered to lay out the monthly newsletter for our community center. Late on a Friday, I rushed to clean duplicate drafts from our shared drive before catching a train. I cut corners, skipped checking the folder names, and permanently erased the print-ready issue instead of my rough notes.\n\nMy stomach dropped immediately. For five miserable minutes, I wondered if I could blame a software glitch. Instead, I called the coordinator, owned up to the oversight plainly, and spent Friday night rebuilding every page from original emails. She was tired, yet far kinder than I feared. Now I never tidy shared folders in a hurry, and I know admitting a blunder quickly shrinks the mess.',
        craftNote: 'Models honest, adult clarity: names the temptation to invent an excuse, chooses direct repair, and ends with a specific practical takeaway.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Forty Minutes Late for Soup',
        text: 'A few winters ago, my friend Dana showed up forty minutes late to a small noodle shop where I had been guarding a cramped corner table through the dinner rush. Tired from a long shift, I jumped to conclusions and greeted her with a chilly, sarcastic remark about how nice it was of her to finally join me. She went quiet, set her wet umbrella down, and told me softly that her mother had slipped on the icy front steps just as she was leaving home and she had waited until her sister arrived from across town.\n\nI have rarely felt smaller. My apology was immediate, and Dana forgave me gracefully over steaming bowls of broth, yet I still carry quiet remorse for letting petty irritation speak before basic curiosity. Since that night, whenever someone runs late or misses a message, I catch myself before assuming disrespect. You almost never know what someone was holding five minutes before walking through the door.',
        craftNote: 'Captures the sting of an interpersonal mistake with restraint, showing how one moment of impatience reshaped the narrator\'s default empathy.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Dishonesty of Polite Yeses',
        text: 'The most instructive mistake of my early career did not look like sabotage; it looked like eagerness to help. During my first year managing print jobs for a small design studio, a new client asked during a Friday call whether we could deliver revised brochures by Monday morning. I knew our printer needed two full business days and our junior designer was already stretched thin, yet I hated disappointing a friendly voice on the line. Impulsively, I promised we would make it work.\n\nBy Sunday midnight, we had turned in rushed, slightly off-color proofs that forced a costly reprint and left my coworker exhausted and resentful. Worse, the client stopped trusting our estimates for months afterward. That quiet fallout forced me to look straight at a flattering myth I held about myself: I thought I was being accommodating, when in truth I was dodging five uncomfortable seconds of saying no. Polite overpromising erodes trust far faster than a clear early boundary. It took a bruised team and a humbling apology to teach me that honesty about limits is not coldness; it is the baseline of respect.',
        craftNote: 'Uncovers the psychological motive behind a subtle workplace mistake ("dodging five uncomfortable seconds of saying no"), delivering crisp analytical and emotional precision.',
      },
    ],
  },

  'c04-010': {
    id: 'c04-010',
    intro: 'Almost everyone carries at least one tiny memory that still ambushes them in the shower years later. Writing about a cringe-worthy moment with honest humor often takes away its sting and shows how much kinder your older self has become.',
    jaIntro: '何年たってもふとした瞬間に思い出して顔が熱くなる失敗は、誰にでもあるものです。少し距離をとってユーモアとともに書き出してみると、当時の恥ずかしさがやわらぎ、今の自分の寛容さも見えてきます。',
    styles: ['Narrative', 'Humorous', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Mortification in the Moment',
          jaTheme: 'その場で凍りつく恥ずかしさ',
          items: [
            {
              term: 'cringe',
              pos: 'verb',
              depth: 'core',
              meaning: 'Wince inwardly or physically when remembering an awkward blunder.',
              example: 'Even seven years later, I still cringe slightly whenever I hear that author\'s last name.',
            },
            {
              term: 'mortified',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Intensely embarrassed, wishing you could vanish through the floor.',
              example: 'I stood in the frozen-food aisle completely mortified while the stranger hugged his actual wife.',
            },
            {
              term: 'put my foot in my mouth',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Accidentally say something tactless or foolish in front of others.',
              example: 'Within ninety seconds of meeting the department chair, I managed to put my foot in my mouth.',
            },
            {
              term: 'sink into the floor',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Wish desperately that you could disappear from an awkward scene.',
              example: 'When the microphone squealed right over my voice crack, I wanted to sink into the floor.',
            },
            {
              term: 'bright red',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Flushed visibly with sudden heat and embarrassment.',
              example: 'My ears turned bright red the moment I noticed nobody else had dressed in costume.',
            },
          ],
        },
        {
          theme: 'Trying Too Hard & Social Blunders',
          jaTheme: '背伸びや勘違いから起きる珍事',
          items: [
            {
              term: 'bluff',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Pretend to know more than you really do in order to sound impressive.',
              example: 'Trying to bluff my way through a conversation about classic opera ended badly within two minutes.',
            },
            {
              term: 'misread the room',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Fail to sense the actual mood or level of formality of a gathering.',
              example: 'I completely misread the room and delivered a solemn toast at a casual pizza goodbye.',
            },
            {
              term: 'fumble',
              pos: 'verb',
              depth: 'core',
              meaning: 'Handle words or objects clumsily because of sudden nerves.',
              example: 'I fumbled my badge, dropped my coffee lid, and blurted out the wrong name all at once.',
            },
            {
              term: 'awkward silence',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A noticeable, tense pause after a remark lands badly.',
              example: 'My terrible pun was met with three full seconds of polite, awkward silence.',
            },
            {
              term: 'overthink',
              pos: 'verb',
              depth: 'core',
              meaning: 'Replay a minor slip endlessly in your head until it feels ten times bigger.',
              example: 'I overthought that clumsy wave for three days, even though the stranger forgot it by checkout.',
            },
          ],
        },
        {
          theme: 'Time, Mercy & Laughing at Yourself',
          jaTheme: '時間がくれる余裕と笑い飛ばす力',
          items: [
            {
              term: 'live it down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Eventually move past an embarrassing incident so people stop teasing you about it.',
              example: 'It took two holiday dinners before my cousins let me live down the burnt lasagna speech.',
            },
            {
              term: 'laugh at myself',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Treat your own past awkwardness with warmth and humor rather than harsh self-criticism.',
              example: 'Learning to laugh at myself took almost all the venom out of my old teenage blunders.',
            },
            {
              term: 'good-naturedly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'With relaxed kindness and amusement rather than mockery.',
              example: 'Now I can tell the story good-naturedly whenever a younger intern worries about making a gaffe.',
            },
            {
              term: 'proportion',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A realistic sense of how small an awkward moment actually is in a whole life.',
              example: 'Distance restores proportion: nobody else keeps a museum of your awkward Thursdays.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'If my brain ever wants to keep me awake at two in the morning, it replays [specific blunder].',
          note: 'Opens with instant, relatable dry humor.',
        },
        {
          frame: 'At the time, I was certain I would never live it down; looking back, [realization about audience or self].',
          note: 'Shows emotional distance and self-kindness clearly.',
        },
        {
          frame: 'The funny part is not just what went wrong, but how hard I tried to [clumsy recovery attempt].',
          note: 'Highlights the classic comic truth that covering up embarrassment usually doubles it.',
        },
      ],
      distinctions: [
        {
          pair: 'embarrassment vs. shame',
          difference: 'Embarrassment is a brief, flushed discomfort over an awkward slip or social misstep; shame cuts deeper, feeling as though something is fundamentally wrong with who you are.',
        },
        {
          pair: 'self-deprecating vs. self-critical',
          difference: 'Self-deprecating humor pokes light, affectionate fun at your own quirks; harsh self-criticism genuinely beats yourself up without warmth.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Innocent Setup',
          prompt: 'Where were you, who was around, and what were you hoping to pull off just before everything turned awkward?',
        },
        {
          id: 'w2',
          label: 'The Exact Second It Landed Badly',
          prompt: 'Freeze-frame the split second you realized your mistake (a wrong word, a misplaced wave, a misread room) and the physical feeling that followed.',
        },
        {
          id: 'w3',
          label: 'The Clumsy Exit',
          prompt: 'How did you try to recover or escape in the next thirty seconds?',
        },
        {
          id: 'w4',
          label: 'How It Feels From Here',
          prompt: 'When that memory pops back up today, what softens it into humor or gentle affection for who you were then?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'The Phantom Wave in Aisle Four',
        text: 'One minor memory that still makes me cringe happened in a quiet grocery store three summers ago. While I pushed my cart past the cereal boxes, a smiling man down the aisle lifted both hands and waved enthusiastically my way. Assuming he was an old coworker whose name I had blanked on, I beamed back, waved an oatmeal box, and called out, "Hey! Long time no see!"\n\nHe looked puzzled, walked right past me, and hugged his wife standing behind my left shoulder. My ears turned bright red, and I ducked into the baking aisle pretending to study flour labels like literature. Now I laugh at myself immediately: nobody remembers our awkward errands for ten seconds except our own dramatic brains.',
        craftNote: 'Uses crisp everyday phrasing and sharp comic timing ("pretending to read flour labels like rare literature") to make a universal blunder fresh.',
      },
      {
        depth: 'Developing',
        angle: 'Humorous',
        title: 'Three Confident Mispronunciations',
        text: 'At twenty-two, eager to look worldly at my first publishing internship reception, I joined a small circle discussing contemporary novels and tried to bluff my way onto higher ground. Hoping to sound well-read, I eagerly praised a celebrated French novelist whose books I had read only in print and never once heard spoken aloud. I pronounced his surname boldly and completely wrong, not once, but three proud times in two minutes while gesturing with a tiny cheese cracker.\n\nOnly after the polite gentleman nodding beside me introduced himself as the author\'s longtime American editor did the awkward silence click into place. He never corrected me aloud, which somehow made me want to sink into the carpet twice as fast. Even today I wince when I spot that writer\'s spine in a bookstore, though I tell the story good-naturedly to new interns now. Trying to sound clever is nearly always the fastest way to look ridiculous, and admitting you read a name before you heard it is a perfectly respectable crime.',
        craftNote: 'Captures the comedy of youthful overreaching with deft understatement ("gesturing with a tiny cheese cracker") and ends with warm perspective.',
      },
      {
        depth: 'Advanced',
        angle: 'Narrative',
        title: 'The Solemn Speech at a Pizza Party',
        text: 'My mind keeps one particular evening in high definition purely to keep my ego humble. When a close friend from my first office moved to Seattle, six of us gathered in a loud bowling-alley pizzeria to send him off. I was twenty-five, over-caffeinated, and privately determined to deliver a toast worthy of a classic movie. When everyone clinked plastic soda cups, I stood up, tapped my fork loudly against a pepper shaker, and launched into a four-minute monologue about youth, impermanence, and the bittersweet tide of change.\n\nHalfway through, I noticed my friend staring politely at his pepperoni slice while a birthday lane cheered wildly behind my head. I had completely misread the room: they wanted goofy jokes about our broken office copier, not a graduation address. I wrapped up in a sweaty rush and sat down to three polite claps. For months, replaying that speech made me physically wince. With time, though, distance restored proportion. Beneath the theatrical wording sat an earnest twenty-five-year-old who simply hated saying goodbye and had not yet learned how to sound natural when he cared.',
        craftNote: 'Moves seamlessly from hilarious scene detail (tapping a fork on a pepper shaker at a bowling alley) to tender, forgiving insight into the younger self underneath the cringe.',
      },
    ],
  },

  'c04-011': {
    id: 'c04-011',
    intro: 'Disappointment carries the exact shape of what you were hoping for. Whether it came from a closed door, a ruined plan, or a relationship quietly shifting out of sync, look honestly at both the expectation and the quiet afternoon afterward.',
    jaIntro: '落胆のかたちは、その直前まで抱いていた期待の大きさをそのまま映し出します。叶わなかった知らせや、思い通りにならなかった予定、静かにすれ違った関係など、期待と現実の落差を丁寧に見つめてみましょう。',
    styles: ['Narrative', 'Reflective', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Expectation & Quiet Build-Up',
          jaTheme: 'ふくらんでいた期待と準備',
          items: [
            {
              term: 'get my hopes up',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Allow yourself to look forward eagerly to an outcome that is not yet certain.',
              example: 'I told myself not to get my hopes up after the final interview, yet I was already picturing the commute.',
            },
            {
              term: 'count on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Rely on a plan or outcome happening as expected.',
              example: 'We had counted on clear autumn weather for our one weekend together on the coast.',
            },
            {
              term: 'pin my hopes on',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Attach too much of your happiness or future to one single result.',
              example: 'Looking back, I had pinned almost all my hopes on that one fellowship opening.',
            },
            {
              term: 'look forward to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Anticipate an upcoming event or meeting with warm eagerness.',
              example: 'I had looked forward to catching up with my old roommate for nearly six months.',
            },
            {
              term: 'eagerly',
              pos: 'adv',
              depth: 'core',
              meaning: 'With keen anticipation and impatient energy.',
              example: 'Every afternoon that week, I refreshed my inbox eagerly expecting good news.',
            },
          ],
        },
        {
          theme: 'When Reality Falls Short',
          jaTheme: '期待が外れたときの感覚',
          items: [
            {
              term: 'fall through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Fail to happen as planned at the last stage.',
              example: 'When the lease fell through three days before moving day, my energy drained completely.',
            },
            {
              term: 'deflated',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Suddenly drained of excitement and energy, like air leaving a balloon.',
              example: 'Reading the polite two-line rejection on the bus left me quietly deflated.',
            },
            {
              term: 'letdown',
              pos: 'noun',
              depth: 'core',
              meaning: 'An experience or outcome that feels noticeably flatter than you hoped.',
              example: 'The reunion was not hostile at all; it was just a subtle, aching letdown.',
            },
            {
              term: 'fall flat',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Fail to produce the warmth, excitement, or connection you anticipated.',
              example: 'Our old inside jokes fell slightly flat once we realized how little our daily worlds overlapped.',
            },
            {
              term: 'hollow',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Quietly empty and muted inside after a hope closes.',
              example: 'Closing the laptop left a hollow hush in the kitchen that lasted until evening.',
            },
          ],
        },
        {
          theme: 'Making Peace & Recalibrating',
          jaTheme: '受け止め直しと次への調整',
          items: [
            {
              term: 'come to terms with',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Gradually accept an unwelcome reality without pretending it did not hurt.',
              example: 'It took two quiet weeks to come to terms with not getting that studio spot.',
            },
            {
              term: 'salvage',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Save what is still good or worthwhile inside a spoiled plan.',
              example: 'We could not walk the pier in the storm, yet we salvaged the trip over hot chowder and card games.',
            },
            {
              term: 'adjust expectations',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Update your mental picture gently to fit the real situation in front of you.',
              example: 'Adjusting my expectations let me appreciate the friend she is now instead of mourning who we were at twenty.',
            },
            {
              term: 'move past',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Let an unhappy outcome settle into the past so it stops dominating today.',
              example: 'Allowing myself one honest evening of disappointment actually helped me move past it cleanly.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'In my head, I had already lived through [imagined version], which made [actual outcome] sting twice as much.',
          note: 'Pinpoints the universal gap between mental rehearsal and real life.',
        },
        {
          frame: 'Nobody did anything wrong, and that almost made the letdown harder to explain.',
          note: 'Captures nuanced adult disappointments where there is no clear villain to blame.',
        },
        {
          frame: 'Once I stopped trying to rescue the original plan, I noticed [quiet consolation or lesson].',
          note: 'Moves gently toward acceptance without fake cheerfulness.',
        },
      ],
      distinctions: [
        {
          pair: 'disappointment vs. bitterness',
          difference: 'Disappointment is an honest, passing ache when a hope does not pan out; bitterness hardens into long-term cynicism or resentment toward others.',
        },
        {
          pair: 'deflated vs. devastated',
          difference: 'Deflated suits ordinary, sharp letdowns (a rejected application, a rained-out trip); devastated belongs to severe, life-shaking loss.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Picture You Were Holding',
          prompt: 'What exactly were you hoping would happen, and why had you started picturing it so vividly in advance?',
        },
        {
          id: 'w2',
          label: 'The Moment the Door Closed',
          prompt: 'Where were you when you realized it was not going to happen, and what physical sensation hit first?',
        },
        {
          id: 'w3',
          label: 'Sitting With the Letdown',
          prompt: 'How did you spend the next hour or evening before trying to cheer yourself up or make a new plan?',
        },
        {
          id: 'w4',
          label: 'What Settled Afterward',
          prompt: 'Once the initial sting faded, what did you salvage from the moment or learn about holding hopes lightly?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Closed Gates at the Old Pier',
        text: 'Last October, I saved vacation days to drive my grandfather back to the coastal boardwalk where he used to fish. I had pictured the afternoon clearly: walking slowly along the weathered planks, buying salted peanuts, and watching boats slip past the lighthouse.\n\nInstead, an autumn storm arrived overnight, and heavy gates locked the entire pier under sheets of sideways rain. Standing in the muddy parking lot, I felt sharply deflated and annoyed at the sky. My grandfather just chuckled and pointed across the street to a steamy diner window. We spent two hours drinking thick coffee, eating warm pie, and trading stories we never would have heard over ocean wind. We lost my plan, yet salvaged an afternoon I would not trade.',
        craftNote: 'Contrasts a carefully imagined scene with sudden weather, then lets a grandparent\'s calm pivot model graceful adjustment without preaching.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Two Sentences on the 42 Bus',
        text: 'Three springs ago, I made it through three rounds of interviews for an education coordinator role at a natural history museum I had loved since childhood. I told myself carefully not to get my hopes up, yet I had already checked bus routes, imagined walking past the fossil hall every morning, and rehearsed how I would thank my current coworkers when giving notice.\n\nThe email arrived on a rainy Thursday while I was riding the crowded 42 bus home. I opened it standing beside the rear doors and saw the unmistakable polite phrasing in the first line: "While we were genuinely impressed..." All the bright anticipation drained straight out of my chest. I stared at raindrops streaking the scratched window for twelve blocks, feeling foolish for mentally moving into a desk that was never mine. Allowing myself that quiet, honest sting on the ride home helped me come to terms with it by Monday, and taught me to prepare wholeheartedly without mistaking hope for a signed offer.',
        craftNote: 'Shows the internal architecture of disappointment clearly ("mentally moving into a desk that was never mine") inside an ordinary urban commute.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'When an Old Rhythm No Longer Fits',
        text: 'The strangest disappointments have no bad news and no villain. Last summer, after four years in different cities, I flew out for a long weekend with Claire, my closest friend from college. I looked forward to the trip for months, expecting our old effortless shorthand to pick up mid-sentence the minute I stepped off the airport curb.\n\nEverything was warm on the surface: good espresso, sunny walks, generous dinners. Yet underneath the polite updates about jobs, mortgages, and weekend schedules, our old banter kept falling subtly flat. Several times we reached awkward half-second pauses where neither of us quite knew which question to ask next. Sitting on my return flight Sunday night, I felt a quiet, hollow letdown I could not blame on either of us. We had not quarreled or grown unkind; we had simply spent four full years becoming adults in very different rooms. Coming to terms with that distance stung, yet it also freed me to adjust my expectations and feel real tenderness for who Claire is today, rather than demanding she stay twenty-one for my comfort.',
        craftNote: 'Explores a subtle, deeply recognizable adult disappointment (outgrowing effortless closeness with an old friend) with emotional intelligence and restraint.',
      },
    ],
  },

  'c04-012': {
    id: 'c04-012',
    intro: 'Failure hits hardest when it cracks a comfortable story we told about ourselves, like "I am a quick learner" or "If I care enough, it will work." Write candidly about a failure that bruised your pride and left a real mark on how you prepare or think.',
    jaIntro: '失敗がこたえるのは、結果そのもの以上に「自分は要領がいい」「頑張ればなんとかなる」という思い込みが揺らぐからです。プライドが傷ついた経験と、そこから組み直したやり方を正直に書いてみましょう。',
    styles: ['Narrative', 'Reflective', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Hitting a Hard Stop',
          jaTheme: '初めての挫折と現実の壁',
          items: [
            {
              term: 'fall short',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Fail to reach a required standard, score, or goal despite trying.',
              example: 'Seeing my test score fall short by twelve points shattered my comfortable high school habits.',
            },
            {
              term: 'flop',
              pos: 'verb',
              depth: 'core',
              meaning: 'Fail noticeably in public or commercial effort, especially after hopeful buildup.',
              example: 'My first weekend booth at the neighborhood street market flopped almost completely.',
            },
            {
              term: 'bruised ego',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Hurt pride after discovering your abilities are not as effortless as you thought.',
              example: 'The hardest part of failing the road test twice was nursing a bruised ego at twenty-one.',
            },
            {
              term: 'unprepared',
              pos: 'adj',
              depth: 'core',
              meaning: 'Lacking the real training, testing, or groundwork a challenge required.',
              example: 'Enthusiasm disguised how unprepared I truly was for running a live stall.',
            },
            {
              term: 'bluntly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Directly and without gentle padding, making reality impossible to ignore.',
              example: 'The red score at the top of page one told me bluntly that memorization was no longer enough.',
            },
          ],
        },
        {
          theme: 'Examining What Actually Failed',
          jaTheme: '原因を冷静に見つめる時間',
          items: [
            {
              term: 'postmortem',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A calm, honest review of what went wrong after a project or effort fails.',
              example: 'Doing a quiet postmortem on Sunday night helped me separate bad luck from my own blind spots.',
            },
            {
              term: 'coast on',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Rely lazily on past talent or easy habits instead of building deeper effort.',
              example: 'For years I had coasted on quick reading without ever learning how to wrestle with dense problems.',
            },
            {
              term: 'humility',
              pos: 'noun',
              depth: 'core',
              meaning: 'Willingness to admit what you still need to learn without collapsing into shame.',
              example: 'Real humility started the afternoon I stopped hiding my mistakes and asked a classmate for help.',
            },
            {
              term: 'separate A from B',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Avoid confusing a failed result with your entire personal worth.',
              example: 'That semester forced me to separate failing an exam from believing I was a failure.',
            },
            {
              term: 'expose',
              pos: 'verb',
              depth: 'core',
              meaning: 'Bring a hidden weakness or gap cleanly into the open so it can be fixed.',
              example: 'Pressure exposed every crack in how I practiced under a ticking clock.',
            },
          ],
        },
        {
          theme: 'Rebuilding Smarter',
          jaTheme: 'やり方を組み直して立ち上がる',
          items: [
            {
              term: 'start from scratch',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Rebuild a method or project cleanly from the foundation rather than patching old flaws.',
              example: 'I threw out my messy flashcards and rebuilt my study routine from scratch.',
            },
            {
              term: 'bounce back',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Recover energy and direction steadily after a setback.',
              example: 'It took a full month of wounded pride before I felt ready to bounce back and try again.',
            },
            {
              term: 'resilient',
              pos: 'adj',
              depth: 'core',
              meaning: 'Able to absorb disappointment, adjust intelligently, and keep moving.',
              example: 'Failing early made me far more resilient than a string of easy A grades ever had.',
            },
            {
              term: 'sturdier',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Stronger and better tested because weak spots have already been repaired.',
              example: 'The confidence I built on my second try felt quieter and much sturdier than before.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Up until [event], I had been able to coast on [old strength], so failing hit harder than the result itself.',
          note: 'Explains the real psychological shock of a first meaningful failure.',
        },
        {
          frame: 'Once the bruised ego cooled down, the failure turned out to be useful data: it showed me [specific flaw].',
          note: 'Replaces vague inspiration with grounded, intelligent reflection.',
        },
        {
          frame: 'I would never choose to fail again, yet I am glad I learned [truth] early while the stakes were still small.',
          note: 'Balances honesty about pain with genuine adult perspective.',
        },
      ],
      distinctions: [
        {
          pair: 'failure vs. setback',
          difference: 'A failure marks an outcome that clearly did not succeed (a failed test, a closed shop); a setback is a temporary obstacle inside an ongoing effort that can still continue.',
        },
        {
          pair: 'perfectionism vs. high standards',
          difference: 'High standards motivate careful craft while accepting mistakes as feedback; perfectionism turns every flaw into proof of personal inadequacy.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'Before the Fall',
          prompt: 'What were you attempting, and what quiet confidence or assumption did you carry into it?',
        },
        {
          id: 'w2',
          label: 'The Concrete Moment It Failed',
          prompt: 'Describe the exact moment you knew you had fallen short (a red grade, an empty stall, an examiner\'s clipboard). How did your body and pride react?',
        },
        {
          id: 'w3',
          label: 'What the Failure Exposed',
          prompt: 'Once the sting faded enough to look honestly, what gap in your method, preparation, or mindset became impossible to ignore?',
        },
        {
          id: 'w4',
          label: 'The Sturdier Way Forward',
          prompt: 'What concrete change did you make afterward, and how does that lesson still protect you today?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Two Curbs Before My Driver\'s License',
        text: 'At twenty-one, I failed my driving road test twice in the same month. Because I had passed the written quiz easily, I assumed driving would go smoothly too. Instead, nerves stiffened my hands on the wheel, and during my second attempt I rolled my rear tire straight onto the curb while parallel parking as the examiner quietly checked her clipboard.\n\nSitting in the DMV lot afterward with a bruised ego, I wanted to blame the strict examiner or the tight street. Finally, I admitted the plain truth: I had practiced only on wide, quiet roads because tight turns made me anxious. For four weekends, my cousin lined up trash cans in an empty lot until I could park calmly. Passing taught me that avoiding a weak spot never hides it under pressure.',
        craftNote: 'Uses an everyday, relatable failure to illustrate the clear difference between blaming circumstances and fixing an avoided weakness.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Three Mugs at the July Street Fair',
        text: 'After two years of evening pottery classes, friends kept praising my speckled stoneware mugs until I convinced myself to rent a corner booth at our town\'s big July craft fair. I spent four months firing sixty pieces, paid the nonrefundable table fee, and pictured steady lines of shoppers admiring my glaze work under a white canopy.\n\nBy Sunday afternoon, my little dream had flopped bluntly. Over sixteen scorching hours, dozens of people smiled politely, picked up a mug, glanced at my overly steep hand-lettered price tags, and wandered next door to buy lightweight iced-tea tumblers. I packed fifty-seven mugs back into cardboard crates feeling exhausted and faintly foolish. Doing a calm postmortem over takeout that night exposed what enthusiasm had hidden: I had priced for my ego rather than my neighborhood, brought only heavy winter mugs to a ninety-degree festival, and never asked real buyers what they actually used. I did not quit clay, yet I never again confused loving a craft with knowing an audience.',
        craftNote: 'Tells a vivid entrepreneurial setback with sharp concrete detail (fifty-seven mugs packed back into crates, heavy winter mugs in ninety-degree heat) and earns its insight.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Fifty-Four Percent in Organic Chemistry',
        text: 'Up until my sophomore autumn of college, I had coasted comfortably on quick reading and last-minute memory, quietly believing that real ability meant never looking strained. Then our first organic chemistry midterm came back face-down on my lecture seat with a neat red "54" circled in the margin. My face went hot so fast I could barely hear the professor explaining the curve.\n\nFor three days, my bruised perfectionism tempted me to drop the course purely to keep my transcript spotless. Looking back, staying in that seat was the smartest stubborn decision of my twenties. Failing bluntly stripped away the fragile pride that made asking questions feel shameful. I rebuilt my habits from scratch: drawing mechanisms on blank scrap paper every evening without peeking at notes, sitting in the front row at office hours, and studying beside two classmates who were unafraid to say "Wait, why does that bond break?" I scraped out a solid B by December, and more importantly gained a sturdier confidence that no easy A ever gave me: the calm proof that hitting the floor does not define your ceiling.',
        craftNote: 'Traces the collapse of fragile perfectionism into resilient craft, grounding the internal shift in specific study behaviors rather than abstractions.',
      },
    ],
  },

  'c04-013': {
    id: 'c04-013',
    intro: 'The point where you nearly walk away is often far quieter than movies make it look: just an ordinary evening of fatigue when quitting starts to sound completely sensible. Describe what pushed you to that edge and what actually happened next, whether you stayed, paused, or pivoted.',
    jaIntro: '諦めかける瞬間は、劇的な挫折よりも、疲れが積もって「もうやめたほうが自然かもしれない」と静かに思ってしまう夜に訪れます。その瀬戸際で何が起き、次の一歩がどう変わったのかを振り返ってみましょう。',
    styles: ['Narrative', 'Reflective', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'At the Edge of Quitting',
          jaTheme: '心が折れかける瀬戸際',
          items: [
            {
              term: 'throw in the towel',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Decide to stop trying and surrender after prolonged struggle.',
              example: 'After freezing during a simple phone call, I was ready to throw in the towel on English classes.',
            },
            {
              term: 'burn out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Become deeply drained physically and emotionally from pushing without relief.',
              example: 'By February, working nights while building a client list had nearly burned me out.',
            },
            {
              term: 'discouraged',
              pos: 'adj',
              depth: 'core',
              meaning: 'Having lost confidence and energy because progress feels painfully slow.',
              example: 'Going six weeks without landing a single interview left me deeply discouraged.',
            },
            {
              term: 'wear thin',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Gradually weaken until patience or determination nearly runs out.',
              example: 'Halfway up the rain-slicked ridge, my enthusiasm had worn completely thin.',
            },
            {
              term: 'bleak',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Cold, empty, and offering little visible encouragement ahead.',
              example: 'Losing two steady accounts in the same week made that January look genuinely bleak.',
            },
          ],
        },
        {
          theme: 'The Small Hinge That Kept You Going',
          jaTheme: '踏ん張りを支えた小さなきっかけ',
          items: [
            {
              term: 'hang in there',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Keep going steadily through a difficult stretch without quitting prematurely.',
              example: 'Her quiet text telling me to hang in there for one more week kept me from canceling.',
            },
            {
              term: 'scale back',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Shrink a goal or workload temporarily so it becomes sustainable instead of quitting completely.',
              example: 'Instead of shutting the business down, I scaled back expenses and took part-time work for six months.',
            },
            {
              term: 'one step at a time',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Focus strictly on the very next manageable action rather than the overwhelming total distance.',
              example: 'Counting twenty steady breaths one step at a time got me past the steepest switchback.',
            },
            {
              term: 'check in on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Reach out kindly to see how someone is holding up.',
              example: 'My tutor checked in on me the next morning without any pressure or disappointment.',
            },
            {
              term: 'stubbornly',
              pos: 'adv',
              depth: 'core',
              meaning: 'With quiet refusal to quit even when pride or comfort urges you to stop.',
              example: 'I stubbornly kept the tiny desk lamp lit for fifteen minutes every night that winter.',
            },
          ],
        },
        {
          theme: 'What Followed Afterward',
          jaTheme: 'その後の展開と残った強さ',
          items: [
            {
              term: 'pull through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Get through a severe struggle or low stretch intact.',
              example: 'Pulling through that lean winter changed how calmly I handle slow months today.',
            },
            {
              term: 'turn a corner',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Pass the hardest stage of a difficult period and begin seeing real improvement.',
              example: 'It was not dramatic, yet by late April the work finally began to turn a corner.',
            },
            {
              term: 'grit',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Quiet, unglamorous endurance that stays steady when excitement disappears.',
              example: 'Real grit turned out to look less like heroic speeches and more like answering one dull email.',
            },
            {
              term: 'sustainable',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Realistic enough to maintain over the long term without exhausting yourself.',
              example: 'Nearly quitting forced me to swap heroic sprints for a far more sustainable pace.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'By [point in time], quitting no longer felt dramatic; it simply started to sound [reasonable/relieving].',
          note: 'Captures the authentic psychology of exhaustion rather than melodrama.',
        },
        {
          frame: 'What stopped me from walking away was not a sudden burst of passion, but [small practical anchor or kind person].',
          note: 'Keeps the turning point believable, humble, and emotionally true.',
        },
        {
          frame: 'Instead of forcing myself to keep the old pace, I [scaled back / narrowed my focus], and slowly [what shifted next].',
          note: 'Shows intelligent endurance rather than blind stubbornness.',
        },
      ],
      distinctions: [
        {
          pair: 'quitting vs. pivoting',
          difference: 'Quitting walks away out of exhaustion or defeat before finishing what still matters; pivoting consciously changes direction or method after honest evidence shows a better path.',
        },
        {
          pair: 'resilience vs. numbness',
          difference: 'Resilience feels the weight of hardship honestly yet finds small ways to adapt and keep going; numbness shuts feeling down completely just to get through.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Slow Drain',
          prompt: 'What were you working toward, and what string of setbacks or dull fatigue brought you close to throwing in the towel?',
        },
        {
          id: 'w2',
          label: 'The Breaking-Point Scene',
          prompt: 'Describe the exact afternoon or night when quitting sounded like sweet relief. What were you holding or staring at?',
        },
        {
          id: 'w3',
          label: 'The Tiny Turning Hinge',
          prompt: 'What happened next (a brief rest, scaling back the plan, a friend checking in, or deciding to try just one more week)?',
        },
        {
          id: 'w4',
          label: 'What You Know About Endurance Now',
          prompt: 'Looking at where that choice led, what did nearly giving up teach you about pacing yourself or asking for support?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Leaving the Pharmacy Empty-Handed',
        text: 'Six months after moving abroad, I nearly gave up on speaking English aloud. One rainy afternoon, I walked into a pharmacy to ask for nondrowsy cough syrup, and my mind went completely blank at the counter. I stumbled while two people waited behind me, muttered "Never mind," and hurried back out into the rain.\n\nAt home, I sat on my bed ready to throw in the towel and cancel my evening class. That night, my tutor texted to check in, and I admitted what had happened. She replied kindly: "Everyone has a pharmacy day. Bring that dialogue Thursday and we will laugh through it." Showing up was hard, yet returning two weeks later and leaving with the right bottle felt quietly huge.',
        craftNote: 'Picks a sharply relatable L2 vulnerability (freezing at a pharmacy counter) and shows how one kind nudge restores courage without dramatizing.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Twenty Steps Up the Switchbacks',
        text: 'Two summers ago, my friends talked me into a twelve-mile mountain ridge hike that looked charming on a trail brochure and felt punishing in actual hiking boots. Around mile seven, cold mist rolled across the slope, my calves started cramping sharply, and the summit still sat hidden behind gray rock switchbacks. My morale wore completely thin. I dropped my pack beside a wet boulder and told my friend Sam to go ahead without me because I was heading back down.\n\nInstead of giving a pep talk, Sam handed me a handful of salted almonds, sat quietly for five minutes, and said, "Do not hike to the top. Just walk to that crooked pine tree twenty paces up, and if you still want to turn back there, I will walk down with you." I made it to the pine, then to a flat orange boulder, taking the ridge literally one step at a time. Reaching the windy crest forty minutes later did not turn me into a mountaineer, yet shrinking overwhelming hills down to twenty paces has rescued me from quitting far bigger tasks since.',
        craftNote: 'Uses realistic physical fatigue and a practical, non-preachy friend to turn a hiking snag into a memorable metaphor for sustainable persistence.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Surviving the Bleak Second Winter',
        text: 'People love dramatic stories where somebody refuses to quit and hits gold the very next morning. My own brush with giving up looked far quieter and much less cinematic. During the second winter of my independent bookkeeping practice, two longtime small-business clients closed within the same week, wiping out nearly half my monthly income overnight. Sitting at my desk staring at a flat spreadsheet while sleet tapped the window, closing shop and sending out corporate resumes stopped feeling like defeat; it sounded like sanity.\n\nWhat kept me from shutting the door was realizing I did not have to choose between heroic suffering and total surrender. Instead of forcing full-time optimism, I scaled back ruthlessly, canceled nonessential software, and took fifteen hours a week stocking shelves at a neighborhood natural grocer to cover rent without panic. That humble bridge removed the desperation from my voice when talking to prospective clients. By late spring, three referrals came through, the practice slowly turned a corner, and I learned a truth rarely printed on motivational posters: sometimes real grit is not charging forward blindly, but shrinking your pride long enough to stay in the game.',
        craftNote: 'Rejects glossy hustle clichés in favor of honest financial pragmatism ("stocking shelves to cover rent"), crafting an unusually mature meditation on endurance.',
      },
    ],
  },

  'c04-014': {
    id: 'c04-014',
    intro: 'Real courage rarely feels fearless; most of the time your pulse stays fast and your knees stay shaky while you move forward anyway. Recall a specific fear you looked straight in the eye, and pay attention to what actually loosened its grip.',
    jaIntro: '本当の勇気は「怖さを感じないこと」ではなく、鼓動が速いままであっても一歩を踏み出す姿勢に宿ります。逃げたい気持ちを自覚しながら向き合った体験と、そのあと心がどうほどけたかを書いてみましょう。',
    styles: ['Narrative', 'Personal', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Physical & Mental Grip of Fear',
          jaTheme: '恐れが心と体に広がる感覚',
          items: [
            {
              term: 'dread',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A heavy, lingering fear of something approaching in the near future.',
              example: 'For three weeks before the departure flight, a quiet dread sat in my stomach every morning.',
            },
            {
              term: 'freeze up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Suddenly become unable to move or speak smoothly because of intense nerves.',
              example: 'Whenever a microphone sat in front of me, my throat tightened and I would freeze up.',
            },
            {
              term: 'hold back',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Keep yourself from doing something worthwhile out of caution or fear.',
              example: 'For twenty years, an old childhood scare held me back from ever stepping into the deep end.',
            },
            {
              term: 'racing pulse',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A noticeably rapid heartbeat triggered by anxiety or danger.',
              example: 'I gripped the wooden podium with a racing pulse and folded index cards damp in my palm.',
            },
            {
              term: 'avoidance',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The quiet habit of steering around anything scary, which often lets fear grow larger.',
              example: 'Years of polite avoidance had turned a six-foot pool into an imaginary ocean in my head.',
            },
          ],
        },
        {
          theme: 'Stepping Forward Despite Nerves',
          jaTheme: '震えながらも向き合う一歩',
          items: [
            {
              term: 'push through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Keep moving forward deliberately even while fear or discomfort remains present.',
              example: 'My voice shook on the first sentence, yet I took a breath and pushed through the page.',
            },
            {
              term: 'brace myself',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Prepare mentally and physically for an intimidating moment.',
              example: 'I braced myself, let go of the wet tile wall, and kicked gently into the deeper lane.',
            },
            {
              term: 'steady myself',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Slow your breath and posture so panic does not take control.',
              example: 'Looking straight at my cousin\'s calm face in row three helped me steady myself.',
            },
            {
              term: 'nerve',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Quiet determination and self-control during a frightening act.',
              example: 'It took every ounce of nerve I had simply to hand my boarding pass to the gate agent.',
            },
            {
              term: 'deliberately',
              pos: 'adv',
              depth: 'core',
              meaning: 'Slowly and intentionally, refusing to let panic rush your movements.',
              example: 'I read the first paragraph deliberately, pausing between sentences just to breathe.',
            },
          ],
        },
        {
          theme: 'What Changes on the Other Side',
          jaTheme: '向き合った先に残る静かな自信',
          items: [
            {
              term: 'loosen its grip',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Gradually lose intense control or power over your mind.',
              example: 'The moment my shoulders floated calmly above the water, a twenty-year fear loosened its grip.',
            },
            {
              term: 'outgrow a fear',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Move past an old anxiety through experience until it feels much smaller.',
              example: 'You rarely outgrow a deep fear by thinking about it; you have to give your body new evidence.',
            },
            {
              term: 'shrink down to size',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Become realistically manageable once faced directly instead of imagined.',
              example: 'Walking out of the airport into ordinary bright sunshine shrank my dread right down to size.',
            },
            {
              term: 'emboldened',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Given quiet fresh courage to try other intimidating things afterward.',
              example: 'Surviving that speech left me quietly emboldened whenever smaller nerves show up at work.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'For years, I arranged my life quietly around avoiding [fear], telling myself [comfortable excuse].',
          note: 'Names the subtle everyday cost of avoidance honestly.',
        },
        {
          frame: 'The fear did not magically disappear before I started; it stood right beside me while I [concrete action].',
          note: 'Defines authentic courage accurately without cartoon heroics.',
        },
        {
          frame: 'Once I gave my body proof that I could survive [scary moment], the fear [how it changed].',
          note: 'Connects physical action directly to lasting emotional change.',
        },
      ],
      distinctions: [
        {
          pair: 'courage vs. fearlessness',
          difference: 'Fearlessness means feeling no fear at all (rare and sometimes unwise); courage means feeling real fear clearly and choosing to act anyway for something that matters.',
        },
        {
          pair: 'anxious vs. afraid',
          difference: 'Afraid usually points to a concrete present threat or task (deep water, speaking onstage); anxious describes a wider, humming unease about uncertain future outcomes.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Shape of the Fear',
          prompt: 'What specific fear had been holding you back, and what quiet excuses or detours did you use to stay safely away from it?',
        },
        {
          id: 'w2',
          label: 'Why Avoiding Stopped Working',
          prompt: 'What person, occasion, or personal desire finally mattered more than staying comfortable?',
        },
        {
          id: 'w3',
          label: 'Inside the Shaky Minute',
          prompt: 'Capture the exact physical moment you stepped toward the fear (breath, pulse, hands, sounds around you) and how you steadied yourself.',
        },
        {
          id: 'w4',
          label: 'Afterward',
          prompt: 'Did the fear vanish completely, or did it shrink down into something you now know you can walk alongside?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Letting Go of the Pool Wall at Twenty-Six',
        text: 'Ever since I swallowed water in a crowded hotel pool at age seven, I avoided deep water completely. At summer cookouts, I stayed safely on dry steps insisting I preferred reading in the shade. At twenty-six, tired of watching friends swim across clear lakes, I joined an adult beginner class at our YMCA.\n\nDuring the fourth lesson, my instructor asked me to float on my back three feet past the depth line. My pulse raced and every muscle wanted the tile edge back. I braced myself, exhaled slowly, and let my ears sink beneath the cool water. To my amazement, the water held me easily. Floating calmly for thirty seconds gave my body brand-new proof that deep water was not my enemy.',
        craftNote: 'Captures both the polite cover story of lifelong avoidance and the concrete physical sensation (ears sinking beneath the cool surface) that broke fear\'s hold.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Three Shaking Index Cards',
        text: 'For most of my life, public speaking terrified me enough that I dropped a college seminar solely to escape a five-minute presentation. When my beloved Aunt Helen passed away three years ago, though, my cousins asked if I would read a short remembrance at her memorial service because she and I had spent so many Sunday mornings gardening together. Saying no felt impossible.\n\nStanding behind the oak lectern in front of eighty quiet faces, my knees trembled under my slacks and the two index cards in my hand rattled audibly against each other. My voice wobbled clearly on the opening line about her crooked tomato stakes. For one awful second I thought I might freeze up completely; then I spotted my uncle smiling gently from the second pew, slowed down deliberately, and finished all three minutes. Walking back to my seat, my hands were still shaking, yet pride warmed my chest. I learned that when love is louder than vanity, you can speak right through a trembling voice.',
        craftNote: 'Grounds overcoming fear in a deeply meaningful motive rather than self-improvement pressure, letting the rattling index cards prove the honesty of the courage.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Packing Fear Into the Carry-On',
        text: 'When I accepted a one-year teaching fellowship in a city ten hours away by plane, friends kept calling me brave, which secretly amused and unsettled me. Nothing about the month before departure felt brave. Every night while folding sweaters into my suitcase, a low, steady dread hummed behind my ribs: fear of failing at the job, of eating lonely dinners in an unfamiliar language, of missing a family emergency back home.\n\nAt the boarding gate, I watched families hugging near the windows and felt a sharp temptation to pretend I had caught a fever and turn straight around to the parking garage. Instead, I handed over my passport with dry palms and walked down the narrow jet bridge anyway. Six months in, walking home with warm groceries along a street whose corners I now knew by heart, I realized how badly I used to misunderstand courage. I had waited years expecting fear to pack up and leave before I made a bold move. In reality, courage never waits for empty skies; it simply stops handing fear the steering wheel and lets it ride quietly in the back seat until the road becomes familiar.',
        craftNote: 'Dismantles the myth of fearless bravery with quiet psychological clarity and closes on an original, resonant image.',
      },
    ],
  },

  'c04-015': {
    id: 'c04-015',
    intro: 'Writing about a genuinely difficult stretch does not require turning pain into a tidy moral. Share only what feels steady and comfortable to put on the page, honoring both what the hardship cost and how you gradually found air inside it.',
    jaIntro: 'この数年で最もつらかった出来事を書くとき、無理に「いい経験だった」とまとめる必要はありません。今の自分が落ち着いて触れられる範囲で、その時期の重みと、そこから少しずつ息をついた過程を静かに言葉にしてみましょう。',
    styles: ['Reflective', 'Personal', 'Narrative'],
    lexicon: {
      groups: [
        {
          theme: 'Weight & Disruption of Hard Seasons',
          jaTheme: '困難がもたらした重みと揺らぎ',
          items: [
            {
              term: 'upend',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Turn ordinary routines and plans upside down suddenly.',
              example: 'My mother\'s fall upended our family\'s schedules for nearly eight months.',
            },
            {
              term: 'disorienting',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Making you feel unmoored and unsure of your normal daily bearings.',
              example: 'Waking up on a Monday with no office to drive to felt strangely disorienting.',
            },
            {
              term: 'take a toll on',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Gradually drain your physical energy, sleep, or emotional reserves.',
              example: 'Months of juggling hospital visits and work shifts took a quiet toll on my patience.',
            },
            {
              term: 'grief',
              pos: 'noun',
              depth: 'core',
              meaning: 'Deep sorrow over losing someone loved or a chapter of life that cannot return.',
              example: 'Grief rarely moved in neat stages; it arrived in sudden waves over ordinary groceries.',
            },
            {
              term: 'unsteady',
              pos: 'adj',
              depth: 'core',
              meaning: 'Fragile and uncertain, as if the ground beneath daily life might shift again.',
              example: 'For half a year after the layoffs, every small household bill made my footing feel unsteady.',
            },
          ],
        },
        {
          theme: 'Living Through the Middle',
          jaTheme: '渦中を一日ずつやり過ごすこと',
          items: [
            {
              term: 'lean on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Accept practical or emotional support honestly from people who care about you.',
              example: 'That winter forced me to stop pretending I was fine and actually lean on close friends.',
            },
            {
              term: 'get through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Endure a painful or exhausting period day by day until the worst eases.',
              example: 'Some weeks, getting through until Friday evening with clean dishes counted as enough.',
            },
            {
              term: 'endurance',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The quiet capacity to keep carrying heavy days without collapsing into bitterness.',
              example: 'Caring for a parent teaches a patient kind of endurance no lecture can prepare you for.',
            },
            {
              term: 'role reversal',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A shift where the person who used to care for you now needs your steady care.',
              example: 'Helping my once-tireless mother button her coat brought a tender, aching role reversal.',
            },
            {
              term: 'honestly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Without forcing false cheerfulness or hiding real fatigue.',
              example: 'It helped enormously to answer "How are you?" honestly with at least two trusted people.',
            },
          ],
        },
        {
          theme: 'How Hardship Reshapes You',
          jaTheme: '困難のあとに残る静かな変化',
          items: [
            {
              term: 'come to terms with',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Gradually make honest peace with a hard reality you could not change.',
              example: 'Coming to terms with her absence meant carrying both love and sorrow together.',
            },
            {
              term: 'rearrange priorities',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Shift sharply what feels genuinely urgent versus what is trivial noise.',
              example: 'Those months in the clinic waiting room rearranged my priorities far more permanently than any book.',
            },
            {
              term: 'soften',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Become less harsh, less rushed, and more compassionate toward human fragility.',
              example: 'Instead of making me cynical, that hard year unexpectedly softened how I judge tired strangers.',
            },
            {
              term: 'make room for',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Allow grief or memory to remain alongside ordinary joy without erasing either.',
              example: 'Over time, life does not erase sorrow; it slowly grows wider to make room for it.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I would never pretend [hardship] happened for a neat reason, yet living through it quietly changed [specific way you see life].',
          note: 'Rejects cheap clichés while still tracing genuine transformation honestly.',
        },
        {
          frame: 'The hardest part was not [single dramatic day], but the long quiet stretch of [everyday strain].',
          note: 'Captures the real lived texture of hardship accurately.',
        },
        {
          frame: 'In the middle of that season, I stopped expecting [old illusion of control] and started noticing [what actually held you up].',
          note: 'Creates grounded emotional honesty without forcing premature closure.',
        },
      ],
      distinctions: [
        {
          pair: 'cope vs. heal',
          difference: 'Cope describes managing daily weight well enough to keep going while pain is active; heal describes the slower, deeper restoration that follows over time.',
        },
        {
          pair: 'endure vs. suffer',
          difference: 'Suffer emphasizes the raw pain itself; endure highlights the steady dignity and persistence with which someone lives through it.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'Choosing Your Safe Boundary',
          prompt: 'Pick one difficult experience from the past five years that you feel ready to examine calmly (a job loss, health scare, move, caregiving stretch, or bereavement). How did it first upend ordinary life?',
        },
        {
          id: 'w2',
          label: 'The Quiet Weight of Ordinary Days',
          prompt: 'Beyond the headline event, what small daily moment showed how heavy that season actually felt?',
        },
        {
          id: 'w3',
          label: 'What Helped You Hold On',
          prompt: 'Who or what offered honest steadiness during that stretch (a friend who did not offer slogans, a small routine, or dropping perfection)?',
        },
        {
          id: 'w4',
          label: 'What Remains True Now',
          prompt: 'Without forcing a fake happy ending, how did walking through that season shift your priorities, boundaries, or empathy?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Silent Mondays After the Layoff',
        text: 'Three years ago, my company eliminated our entire regional department on a Tuesday morning with twenty minutes of notice. After six steady years there, losing both my paycheck and my daily structure felt deeply disorienting. The hardest part was not even the budget math; it was the strange silence of Monday mornings while neighbors drove to work and I sat refreshing job boards.\n\nFor a month, pride kept me from admitting how anxious I felt. Once I spoke honestly with my sister and two former coworkers, they checked in weekly, read my applications, and reminded me my worth was not tied to one spreadsheet. Finding new work took four tiring months, yet that season left me calmer and far quicker to lean on people I love.',
        craftNote: 'Treats job loss with calm adult realism, highlighting the quiet psychological shock of empty Monday mornings and the relief of dropping isolation.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Eight Months of Blue Hospital Socks',
        text: 'Two winters ago, my mother slipped on icy porch steps and fractured her hip badly enough to require surgery and months of slow physical therapy. Almost overnight, my ordinary weeks were upended into a tight relay between my daytime office desk, pharmacy pickups, and the pale green corridors of the rehabilitation center. The exhaustion took a quiet toll on my sleep, yet what stayed with me most was the sudden role reversal: steadying the arm of the woman who had always walked twice as fast as anyone in the grocery store.\n\nSome evenings, sitting beside her bed listening to hallway carts rattle past while she practiced lifting her ankle one inch at a time, I felt impatient and helpless all at once. Still, those slow months stripped away a lot of trivial noise from my life. Watching her quiet stubbornness in blue nonslip socks rearranged my priorities permanently. I argue less over tiny inconveniences now, and I answer the phone when she calls instead of waiting for a better evening.',
        craftNote: 'Avoids saintly caregiving tropes by naming impatience and helplessness alongside tenderness, anchored in sharp sensory detail (nonslip socks, hallway carts).',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Growing Wider Around an Absence',
        text: 'Two Novembers ago, my longtime mentor and close friend Martin died after a brief illness that moved far faster than any of us knew how to absorb. He had been the person I called whenever a big decision felt foggy, the one who brewed awful dark coffee and asked two plain questions that cleared the table. After his funeral, well-meaning acquaintances offered tidy lines about time healing everything or looking for hidden lessons, and every one of those phrases rang faintly hollow.\n\nThe truth is that losing Martin did not carry a neat hidden gift, and I still occasionally reach for my phone on a Sunday evening before remembering there is no one at that number to answer. What actually shifted over the past two years was subtler. Grief did not shrink away neatly; instead, my daily life slowly grew wider around it, making room for laughter, new projects, and ordinary mornings alongside the ache. Walking through that loss softened my hurry and sharpened my presence. Knowing how abruptly a familiar voice can fall silent has made me far less stingy with saying plainly to the living what they mean to me.',
        craftNote: 'Honors bereavement with rare emotional maturity, rejecting platitudes while showing how sorrow and ordinary joy gradually learn to share the same room.',
      },
    ],
  },

  'c04-016': {
    id: 'c04-016',
    intro: 'Taking a real risk means acting before you have a guarantee. Whether your leap paid off, stumbled, or landed somewhere in between, look closely at how you weighed the stakes, what finally tipped the scale, and what the aftermath taught you.',
    jaIntro: '本当の挑戦は、成功の保証がないまま一歩を踏み出すことです。思い通りに進んだ経験でも、予想と違う着地になった経験でも、迷いの天秤が動いた理由と、その後に残った手応えを振り返ってみましょう。',
    styles: ['Narrative', 'Reflective', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Weighing the Stakes',
          jaTheme: 'リスクと安心を天秤にかける',
          items: [
            {
              term: 'play it safe',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Choose the familiar, low-risk option even when it no longer excites or fits you.',
              example: 'I had played it safe in the same administrative cubicle for five comfortable, sleepy years.',
            },
            {
              term: 'weigh the odds',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Assess realistic chances of success and manageable downsides calmly before acting.',
              example: 'Before signing the shop lease, I spent two weeks weighing the odds on foot traffic and rent.',
            },
            {
              term: 'downside',
              pos: 'noun',
              depth: 'core',
              meaning: 'The potential loss, cost, or negative consequence if a choice fails.',
              example: 'Once I wrote down the worst realistic downside, the decision felt far less terrifying.',
            },
            {
              term: 'calculated risk',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A bold step taken after careful research and planning rather than blind impulse.',
              example: 'Taking over the neighborhood bike repair corner was a calculated risk, not a wild gamble.',
            },
            {
              term: 'comfort zone',
              pos: 'noun',
              depth: 'core',
              meaning: 'Familiar routines where you feel secure yet rarely stretch or grow.',
              example: 'Moving across the country pushed both of us well past our familiar comfort zone.',
            },
          ],
        },
        {
          theme: 'Taking the Leap',
          jaTheme: '迷いを越えて踏み出す瞬間',
          items: [
            {
              term: 'take a leap of faith',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Commit to an uncertain choice trusting you will figure things out along the way.',
              example: 'Giving notice without a permanent salary lined up felt like a real leap of faith.',
            },
            {
              term: 'tip the scale',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Provide the final deciding push when two options feel closely balanced.',
              example: 'Realizing I would regret staying put at forty finally tipped the scale.',
            },
            {
              term: 'commit to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Throw your full energy and loyalty behind a choice once made.',
              example: 'Once I committed to the apprenticeship, the background noise of second-guessing dropped sharply.',
            },
            {
              term: 'second-guess',
              pos: 'verb',
              depth: 'core',
              meaning: 'Doubt and criticize your own choice anxiously after making it.',
              example: 'Every rainy Tuesday during my first winter, I caught myself second-guessing the move.',
            },
            {
              term: 'deliberately',
              pos: 'adv',
              depth: 'core',
              meaning: 'With clear-eyed intention rather than carelessness.',
              example: 'I stepped away from the steady paycheck deliberately after saving six months of rent.',
            },
          ],
        },
        {
          theme: 'Outcome & What the Risk Proved',
          jaTheme: '結果とその後に得た手応え',
          items: [
            {
              term: 'pay off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Yield worthwhile rewards after uncertainty and effort.',
              example: 'Financially it took a year to break even, yet emotionally the risk paid off within weeks.',
            },
            {
              term: 'mixed bag',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'An outcome containing both real wins and unexpected headaches.',
              example: 'Our first year in the new city was honestly a mixed bag of great hikes and lonely winters.',
            },
            {
              term: 'no regrets',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Peace with having tried honestly, regardless of whether every piece went smoothly.',
              example: 'Even on tough mornings, I have no regrets about choosing curiosity over stagnation.',
            },
            {
              term: 'self-trust',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Quiet confidence that you can adapt and recover if an experiment goes sideways.',
              example: 'The best return on any honest risk is steadier self-trust the next time an opening appears.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On paper, staying where I was made perfect sense: [safe benefits]; yet quietly [hidden cost of staying].',
          note: 'Shows why "playing it safe" also carries its own silent risk.',
        },
        {
          frame: 'Before making the jump, I tried to separate real danger from simple fear by asking [practical question].',
          note: 'Adds sharp analytical clarity to a personal decision story.',
        },
        {
          frame: 'The result was not a neat fairy tale, yet [honest assessment of what improved and what stayed hard].',
          note: 'Keeps the ending grounded, credible, and emotionally intelligent.',
        },
      ],
      distinctions: [
        {
          pair: 'calculated risk vs. gamble',
          difference: 'A calculated risk studies the facts, limits the worst downside, and relies partly on effort; a gamble leaves the outcome almost entirely to chance.',
        },
        {
          pair: 'uncertainty vs. danger',
          difference: 'Uncertainty simply means you cannot predict every step ahead; danger means genuine serious harm is likely.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'The Safe Option You Left',
          prompt: 'What steady, familiar situation could you have easily kept, and what quiet restlessness made you start eyeing the door?',
        },
        {
          id: 'w2',
          label: 'The Math & the Fear',
          prompt: 'What realistic downsides scared you most, and what small cushion or final realization tipped the scale?',
        },
        {
          id: 'w3',
          label: 'The Messy Reality After Jumping',
          prompt: 'What actually happened in the first few months (both the awkward surprises and the early sparks of rightness)?',
        },
        {
          id: 'w4',
          label: 'The Real Return',
          prompt: 'Whether the external result succeeded, failed, or landed mixed, how did taking that chance change your self-trust?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Narrative',
        title: 'Trading a Quiet Desk for a Hot Kitchen',
        text: 'At twenty-eight, I left a steady scheduling job for a one-year bread bakery apprenticeship at half my salary. Friends asked if I was sure, and I second-guessed myself through every line of my resignation email. Playing it safe made sense on paper: predictable hours, clean shoes, and good benefits.\n\nYet Sunday nights had started filling me with dull dread, and I feared turning forty still wondering whether I could build something with my hands. The first two months were exhausting: five-a.m. flour sacks, aching knees, and a thin bank balance. Still, pulling golden sourdough from the oven as sunrise hit the street left me genuinely awake. Two years later, I run the morning shift and carry zero regret.',
        craftNote: 'Balances honest financial and physical strain against real inner vitality, telling a crisp career-risk arc in clear everyday English.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Buying a Corner Bike Shop With a Spreadsheet',
        text: 'When Mr. Morales announced he was retiring after twenty-five years running the tiny bicycle repair shop at the bottom of my street, I felt an immediate pull to buy his tools and take over the lease. Still, I knew enthusiasm alone closes plenty of small shops within a year, so I treated the idea as a calculated risk rather than a romantic gamble.\n\nOver three weeks, I sat across the street counting morning bike commuters, reviewed three years of his paper receipts, and calculated the exact worst-case downside: if the shop folded in twelve months, I would lose a chunk of savings yet still have my mechanic skills to rejoin a larger store. What tipped the scale was realizing how rarely a loyal neighborhood customer base opens up with modest rent. The first winter was undeniably tight, forcing me to add winter tune-up discounts to cover January utilities. By the second summer, though, the shop broke cleanly into profit. The experience taught me that good risks are rarely fearless leaps off cliffs; they are doors you test carefully before walking through.',
        craftNote: 'Uses an analytical angle cleanly (foot-traffic counts, worst-case downside, seasonal adjustment), showing how practical math and courage work together.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Two Suitcases and an Uneven Map',
        text: 'Four years ago, my partner and I packed everything that fit into a rented hatchback and drove two thousand miles to a city where neither of us had relatives, childhood friends, or permanent job contracts. We had saved carefully for eight months and lined up short-term freelance work, yet the move remained a genuine leap of faith. Everyone we loved asked why we would walk away from a familiar hometown where Sunday dinners and borrowed ladders were ten minutes away.\n\nTo be completely honest, the outcome has been a mixed bag rather than a glowing postcard. Our first winter felt startlingly lonely; my freelance work dipped sharply in February, and twice we sat on our second-hand couch wondering aloud whether we had made an expensive mistake. Yet by year two, the city slowly opened up: a neighborhood library club, two sturdy new friendships, work I never would have found back home, and a far closer partnership forged by solving unfamiliar problems together. Even the bumpy parts paid off in quiet self-trust. Once you prove to yourself that you can land in a strange zip code and build a life from ordinary lumber, staying stuck purely out of fear loses most of its power over you.',
        craftNote: 'Refuses neat victory packaging ("a mixed bag rather than a glowing postcard"), earning deep credibility and closing on a sharp insight about self-trust.',
      },
    ],
  },

  // =========================================================================
  // t05-d: Looking Across Time & Legacy (6 prompts)
  // =========================================================================

  'c04-008': {
    id: 'c04-008',
    intro: 'Growing older rarely replaces who you used to be overnight; instead, some habits fall away quietly while older traits stay stubbornly intact underneath. Look at both sides of the ledger: what you have outgrown and what still feels unmistakably yours.',
    jaIntro: '年齢を重ねても、過去の自分が一夜にして別人に入れ替わるわけではありません。自然と手放した習慣もあれば、昔から変わらず根底に残っている気質もあります。変わった部分と変わらない部分の両方を見比べてみましょう。',
    styles: ['Reflective', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'What Has Shifted & Softened',
          jaTheme: '変化し、角が取れてきた部分',
          items: [
            {
              term: 'outgrow',
              pos: 'verb',
              depth: 'core',
              meaning: 'Move naturally beyond an old habit, worry, or priority that no longer fits you.',
              example: 'Somewhere around twenty-eight, I finally outgrew the urge to win every trivial debate at dinner.',
            },
            {
              term: 'mellow out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Become calmer, gentler, and less quick to stress or judge over time.',
              example: 'My younger self would barely recognize how much I have mellowed out about messy kitchens.',
            },
            {
              term: 'shift priorities',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Change what deserves the biggest share of your time, energy, and care.',
              example: 'Moving closer to family shifted my priorities from chasing prestige to protecting quiet weekends.',
            },
            {
              term: 'selective',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Thoughtful and deliberate about what you say yes to instead of accepting everything.',
              example: 'I am far more selective with my Friday nights now than I was at twenty-two.',
            },
            {
              term: 'gradually',
              pos: 'adv',
              depth: 'core',
              meaning: 'Little by little across years rather than through one sudden turning point.',
              example: 'My anxiety about pleasing strangers faded gradually once real responsibilities crowded it out.',
            },
          ],
        },
        {
          theme: 'The Thread That Stayed the Same',
          jaTheme: '変わらずに残り続ける核',
          items: [
            {
              term: 'at my core',
              pos: 'idiom',
              depth: 'core',
              meaning: 'In your deepest, most steady underlying temperament.',
              example: 'My schedule looks grown-up now, yet at my core I am still the kid who loves rainy window seats.',
            },
            {
              term: 'unmistakably',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'Clearly and recognizably belonging to the same person across time.',
              example: 'Reading my old college margin notes felt unmistakably like listening to my own stubborn voice.',
            },
            {
              term: 'continuity',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An unbroken link connecting earlier chapters of yourself with who you are now.',
              example: 'Flipping through old notebooks showed me a quiet continuity beneath all the outward moves.',
            },
            {
              term: 'quirk',
              pos: 'noun',
              depth: 'core',
              meaning: 'A small, harmless personal habit or odd preference that makes you recognizable.',
              example: 'One stubborn quirk has never budged: I still read restaurant menus online three days early.',
            },
            {
              term: 'intact',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Still whole and unchanged underneath later layers of experience.',
              example: 'Even after ten serious years in an office, my silly streak around close friends remains intact.',
            },
          ],
        },
        {
          theme: 'Comparing Past & Present Kindly',
          jaTheme: '過去と現在を温かく見つめる視点',
          items: [
            {
              term: 'version of myself',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Who you were during a specific past age or life chapter.',
              example: 'I used to judge my nineteen-year-old version of myself harshly; now I mostly feel fond of her.',
            },
            {
              term: 'outlook',
              pos: 'noun',
              depth: 'core',
              meaning: 'Your general attitude and way of interpreting life\'s daily ups and downs.',
              example: 'My outlook is less dramatic today: bad weeks feel like passing weather rather than permanent verdicts.',
            },
            {
              term: 'trade A for B',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Let go of one older habit or desire in exchange for a steadier one.',
              example: 'I happily traded crowded late-night bars for early morning walks and long breakfasts.',
            },
            {
              term: 'layer',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Add new depth and maturity over earlier traits without erasing them.',
              example: 'Growing older does not wipe the chalkboard clean; it simply layers patience over old curiosity.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Ten years ago, I measured a good week by [old standard]; today, I am far happier with [new standard].',
          note: 'Contrasts shifting priorities cleanly through everyday concrete benchmarks.',
        },
        {
          frame: 'For all the habits I have outgrown, one unmistakable trait has stayed intact: [enduring core quirk or value].',
          note: 'Bridges the two halves of the prompt smoothly and warmly.',
        },
        {
          frame: 'My past self was not wrong so much as [honest description], and I still owe [present strength] to that earlier chapter.',
          note: 'Encourages compassionate self-reflection instead of dismissing who you used to be.',
        },
      ],
      distinctions: [
        {
          pair: 'mature vs. jaded',
          difference: 'Mature means calmer, wiser, and steadier while staying open to joy; jaded means worn down into cynicism where nothing feels fresh anymore.',
        },
        {
          pair: 'stubborn vs. consistent',
          difference: 'Stubborn resists reasonable change out of pride or habit; consistent holds steadily onto values or traits that genuinely serve you well.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'Pick Your Anchor Point in Time',
          prompt: 'Which earlier version of yourself are you comparing against today (five years ago, college age, or high school)? Picture a typical Friday evening back then.',
        },
        {
          id: 'w2',
          label: 'Two Concrete Shifts',
          prompt: 'Name two everyday habits, worries, or priorities you have clearly outgrown or traded away since then.',
        },
        {
          id: 'w3',
          label: 'The Stubborn Thread Underneath',
          prompt: 'What quirk, curiosity, or quiet value has remained unmistakably intact across both chapters?',
        },
        {
          id: 'w4',
          label: 'How You Feel Toward Who You Were',
          prompt: 'Looking back across that gap, what would you thank your past self for carrying so you could reach today?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Trading Midnight Noise for Morning Walks',
        text: 'Comparing myself at twenty-one with who I am at thirty-one feels like reading two chapters of the same book written in slightly different ink. Back then, I stayed up past two in the morning almost every night, lived on instant noodles, and said yes to every crowded party because I hated feeling left out. My confidence rose and fell depending on what near-strangers thought of my clothes or opinions.\n\nToday, I have mellowed out considerably. I wake early, take quiet walks before work, and happily trade loud rooms for dinner with two close friends who know me well. Still, the core underneath stayed intact: I am still endlessly curious about strange trivia, still light up during summer rainstorms, and still get way too competitive over board games with my cousins.',
        craftNote: 'Balances clear behavioral contrasts (sleep, socializing, confidence) with warm enduring quirks so the portrait feels genuinely human.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Notes From a Box in the Hall Closet',
        text: 'Last weekend I opened a dusty cardboard box of notebooks from my early twenties and spent half an hour laughing gently at my past self. That version of me had fiercely strong opinions about everything: which indie bands were "authentic," why strict hourly schedules were the secret to greatness, and how every small setback meant my whole future was slipping off track. I was earnest, exhausted, and trying way too hard to look put-together.\n\nTen years on, my outlook has loosened up in the best way. I no longer treat minor mistakes like permanent verdicts, and I have grown far more selective about which arguments deserve my breath. Yet plenty of old quirks refuse to budge. I still misplace my house keys twice a week, still read restaurant menus online days before meeting a friend, and still feel a rush of joy whenever a used bookstore has a cluttered philosophy shelf. I am glad I outgrew the tension without losing the curiosity.',
        craftNote: 'Uses an authentic physical trigger (a box of old notebooks) and affectionate humor to show real growth without mocking the younger self.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Rings Inside the Same Trunk',
        text: 'We often speak about personal change as if we shed an older skin and leave it behind on the trail. Looking honestly at myself across fifteen years, change feels less like replacement and more like rings layering inside the same tree. My twenty-two-year-old self ran on urgency: terrified of falling behind peers, eager to collect impressive job titles, and constantly rehearsing smarter replies in the shower after awkward conversations.\n\nAt thirty-seven, most of that defensive hurry has thinned out. I care far less about appearing effortless and far more about keeping my word, cooking decent weekday dinners, and protecting unhurried afternoons with the people I love. My priorities shifted not through sudden enlightenment, but through ordinary friction: jobs that looked glamorous and felt hollow, friendships that proved their worth in hospital hallways, and quiet years that taught me how fast time actually moves. Still, the continuity underneath surprises me. At my core, I remain the same quiet observer who likes sitting by a cafe window watching rain streak the glass and wondering what stories strangers carry home. Age did not erase that person; it simply gave him steadier footing.',
        craftNote: 'Develops a single restrained organic metaphor ("rings layering inside the same tree") and traces realistic causes of maturation without preaching.',
      },
    ],
  },

  'c04-022': {
    id: 'c04-022',
    intro: 'A good time capsule skips glossy trophies and preserves the small, perishable textures that history books forget: a ticket stub, a recipe stained with sauce, or a private worry that feels huge right now. Choose three or four concrete keepsakes and explain what truth each one locks inside.',
    jaIntro: '心に残るタイムカプセルにふさわしいのは、立派な賞状ではなく、いずれ薄れてしまう日常の手触りを閉じ込めた小さな品です。切符やメモ、使い込んだ道具など数点を選び、そこに宿る記憶を言葉に残してみましょう。',
    styles: ['Personal', 'Reflective', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Objects That Hold Time',
          jaTheme: '時間を閉じ込める品々',
          items: [
            {
              term: 'keepsake',
              pos: 'noun',
              depth: 'core',
              meaning: 'A small personal item saved because it preserves a memory or connection.',
              example: 'I would tuck that cracked ceramic compass inside as my favorite keepsake from college.',
            },
            {
              term: 'memento',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A modest physical souvenir reminding you of a specific trip, person, or season.',
              example: 'A crumpled ferry ticket works better as a memento than any polished souvenir magnet.',
            },
            {
              term: 'dog-eared',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Having folded, softened page corners from repeated affectionate reading.',
              example: 'My dog-eared paperback of short stories still carries tiny pencil checkmarks in the margins.',
            },
            {
              term: 'faded',
              pos: 'adj',
              depth: 'core',
              meaning: 'Softened in color or ink from age, sunlight, and handling.',
              example: 'Even though the receipt ink has nearly faded away, I remember that snowy bakery stop clearly.',
            },
            {
              term: 'tuck away',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Store a meaningful small item safely in a box, drawer, or envelope.',
              example: 'I would tuck away one ordinary handwritten grocery list right beside the family photos.',
            },
          ],
        },
        {
          theme: 'Preserving Ordinary Texture',
          jaTheme: '消えやすい日常の空気を残す',
          items: [
            {
              term: 'ephemeral',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Short-lived and easy to forget unless someone deliberately captures it.',
              example: 'What I want to preserve most are the ephemeral sounds of our kitchen at seven in the morning.',
            },
            {
              term: 'snapshot',
              pos: 'noun',
              depth: 'core',
              meaning: 'A brief, candid picture capturing one honest slice of everyday life.',
              example: 'Together, these four worn items form an honest snapshot of my early thirties.',
            },
            {
              term: 'handwritten',
              pos: 'adj',
              depth: 'core',
              meaning: 'Written by hand in pen or pencil, carrying personal rhythm and warmth.',
              example: 'A handwritten postcard carries personality that a clean printed email never quite matches.',
            },
            {
              term: 'capture',
              pos: 'verb',
              depth: 'core',
              meaning: 'Record a fleeting mood, detail, or era accurately before it slips away.',
              example: 'One blurred Polaroid captures the chaotic joy of our first paint-splattered living room.',
            },
            {
              term: 'vividly',
              pos: 'adv',
              depth: 'core',
              meaning: 'In sharp, sensory detail that brings an entire era rushing back.',
              example: 'Pressing a single dry cedar leaf between wax paper would vividly preserve our autumn walks.',
            },
          ],
        },
        {
          theme: 'Speaking to a Future Reader',
          jaTheme: '未来の読み手へ託す言葉',
          items: [
            {
              term: 'seal',
              pos: 'verb',
              depth: 'core',
              meaning: 'Close a box, envelope, or collection securely to be opened years later.',
              example: 'Before sealing the tin, I would slip in a plain envelope listing three things worrying me today.',
            },
            {
              term: 'unearth',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Discover or lift back out of storage after many years have passed.',
              example: 'Whoever unearths this box in forty years will see that ordinary people worried about rent and soup.',
            },
            {
              term: 'artifact',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An everyday object that later reveals how a person or era actually lived.',
              example: 'A scuffed commuter rail card becomes a surprisingly eloquent artifact once decades go by.',
            },
            {
              term: 'pass along',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Hand a memory, lesson, or warmth forward to someone arriving later.',
              example: 'The final letter would simply pass along what helped me stay steady during uncertain seasons.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'First, I would place [humble object] at the bottom of the box, because without it nobody would know [hidden personal truth].',
          note: 'Transforms an ordinary item into a storytelling anchor immediately.',
        },
        {
          frame: 'Beside [object A], I would add [object B] to balance [mood A] with [mood B].',
          note: 'Creates curated rhythm and emotional range across the time capsule.',
        },
        {
          frame: 'To whoever opens this in [future year], I would leave one final note reminding them that [core message].',
          note: 'Closes the piece with warmth and clear address across time.',
        },
      ],
      distinctions: [
        {
          pair: 'memento vs. souvenir',
          difference: 'A souvenir is usually bought on a trip to mark a place visited; a memento is any personal object (often free or worn) that holds intimate emotional memory.',
        },
        {
          pair: 'archive vs. time capsule',
          difference: 'An archive tries to store complete records systematically; a time capsule curates only a handful of telling pieces meant to speak directly to a future moment.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'Who Will Open the Box?',
          prompt: 'Are you packing this capsule for your own older self twenty years from now, a future child or niece, or an unknown stranger fifty years ahead?',
        },
        {
          id: 'w2',
          label: 'Three Worn Objects, Zero Trophies',
          prompt: 'Pick three modest tangible objects (a key, ticket, kitchen tool, blurred photo, notebook page) that quietly capture your real days right now.',
        },
        {
          id: 'w3',
          label: 'The One Honest Detail People Usually Hide',
          prompt: 'What imperfect or fleeting truth (a current worry, a scratched habit, an unfinished goal) deserves to go inside so the portrait stays real?',
        },
        {
          id: 'w4',
          label: 'The Folded Note on Top',
          prompt: 'Write the one-sentence message you would lay right on top before closing the lid.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Four Small Things in a Tin Lunchbox',
        text: 'If I built a time capsule to open twenty years from now, I would pack an old metal lunchbox with four modest keepsakes from my twenties. First would go my scuffed blue commuter rail pass, reminding me of sleepy mornings reading beside the train window before work. Second, I would tuck in a crooked Polaroid of the secondhand bookshelf my best friend and I spent four sweaty hours assembling upside down.\n\nThird would be my grandmother\'s worn wooden soup spoon, still stained pale orange from winter stews. On top, I would seal a brief handwritten note reminding my future self how sweet this ordinary chapter really was, even when rent felt tight and plans stayed uncertain.',
        craftNote: 'Selects four humble, distinct objects that map work, friendship, family roots, and self-address cleanly in clear everyday English.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Proof of What Worried Us',
        text: 'Most time capsules get filled only with cheerful photographs, which quietly hides how real life actually felt. If I sealed a small cedar box for my sixty-year-old self to unearth someday, I would mix warmth with honest friction. At the bottom, I would lay the spare brass key to the cramped fourth-floor apartment where I first lived alone, alongside a faded wristband from the outdoor summer concert where my partner and I waited out a sudden downpour under a shared rain poncho.\n\nRight beside them, though, I would slip in a scrap of envelope paper listing the exact three worries keeping me awake this week: whether my current project will work, whether I am calling my parents enough, and whether I am saving steadily for the future. Years from now, opening that folded slip will either make me laugh at how temporary most panic turns out to be, or remind me kindly to check on what still matters. A real snapshot of memory needs both the concert rain and the restless Tuesday list.',
        craftNote: 'Elevates the prompt by thoughtfully pairing joyful mementos with an honest list of current anxieties, giving the future reader genuine perspective.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'The Grammar of an Ordinary Tuesday',
        text: 'Should some unknown great-niece or curious stranger unearth this tin box fifty years from now, newspapers will already have told them who won elections and what phones looked like. What vanishes fastest from every century is the quiet, ephemeral grammar of an ordinary Tuesday evening, so that is what I would try to preserve.\n\nFirst, a dog-eared paperback of essays whose back margin carries three penciled words I wrote on a delayed ferry: "Notice the gulls." Second, a single dry eucalyptus leaf pressed between wax paper from the foggy hilltop park where my friends and I walked off heavy weeks. Third, an index card stained with lemon juice holding my uncle\'s clam-noodle recipe, complete with his crossed-out measurements and "taste as you go" scrawled in ballpoint pen. On top of those modest artifacts, I would fold a single letter describing the precise slant of late-October sunlight across my kitchen blinds at four-thirty, the hiss of a kettle warming on the back burner, and the quiet luck of living in a house where nobody locks the porch door before dark. Big eras announce themselves loudly; a human life lives in lemon stains, pressed leaves, and borrowed light.',
        craftNote: 'Frames the time capsule as a preservation of fragile sensory life ("the ephemeral grammar of an ordinary Tuesday") with lyrical restraint and crisp closing cadence.',
      },
    ],
  },

  'c04-023': {
    id: 'c04-023',
    intro: 'Writing to a younger self works best when you resist lecturing from a pedestal and speak to the real person who stood at that crossroads. Remember what they were genuinely afraid of, what they could not yet see, and what quiet reassurance would actually have reached their ears.',
    jaIntro: 'かつての自分への手紙は、上から説教をするのではなく、当時の不安や迷いのそばに腰を下ろして語りかけると真実味が生まれます。その頃のあなたが本当に恐れていたことと、今だからこそ届けられる安心感を書いてみましょう。',
    styles: ['Reflective', 'Personal', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'At a Youthful Crossroads',
          jaTheme: '若い頃の岐路と揺れる心',
          items: [
            {
              term: 'crossroads',
              pos: 'noun',
              depth: 'core',
              meaning: 'A moment where you must choose between uncertain paths without knowing the outcome.',
              example: 'Standing at that post-graduation crossroads, every single option looked permanent and terrifying.',
            },
            {
              term: 'measure up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Feel good enough compared to peers or unspoken expectations.',
              example: 'At seventeen, you spend half your quiet energy wondering whether you measure up.',
            },
            {
              term: 'self-conscious',
              pos: 'adj',
              depth: 'core',
              meaning: 'Uncomfortably aware of how other people might judge your voice, looks, or choices.',
              example: 'You walk through hallways painfully self-conscious, assuming everyone notices every tiny flaw.',
            },
            {
              term: 'permanent',
              pos: 'adj',
              depth: 'core',
              meaning: 'Fixed forever and impossible to revise later.',
              example: 'Almost none of the decisions that feel permanent at nineteen actually lock the door behind you.',
            },
            {
              term: 'desperately',
              pos: 'adv',
              depth: 'core',
              meaning: 'With intense, anxious urgency.',
              example: 'You want so desperately to pick the "right" path that you forget you are allowed to test and adjust.',
            },
          ],
        },
        {
          theme: 'Compassionate Reassurance',
          jaTheme: '肩の力を抜かせる穏やかな言葉',
          items: [
            {
              term: 'ease up on yourself',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Stop criticizing yourself so harshly for normal mistakes or uncertainty.',
              example: 'More than any career tip, I wish I could tell you to ease up on yourself this autumn.',
            },
            {
              term: 'grow into',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually develop the comfort and strength a new stage requires.',
              example: 'You do not have to feel ready today; you will grow into the rooms that scare you now.',
            },
            {
              term: 'weather the storm',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Endure a painful or turbulent season steadily until steadier ground returns.',
              example: 'You will weather this hard summer with far more quiet strength than you believe you have.',
            },
            {
              term: 'unfold',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Open up step by step over time rather than arriving fully mapped in advance.',
              example: 'Let your twenties unfold without treating every side street as a fatal detour.',
            },
            {
              term: 'steadier',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Calmer, firmer, and less easily shaken by temporary storms.',
              example: 'The ground underneath your feet gets noticeably steadier than it feels right now.',
            },
          ],
        },
        {
          theme: 'Wisdom Earned Along the Way',
          jaTheme: 'あとからわかった静かな真実',
          items: [
            {
              term: 'armor',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Emotional distance or toughness built to protect yourself from getting hurt.',
              example: 'The sharp armor you are strapping on right now helps you cope, yet someday it will be safe to set down.',
            },
            {
              term: 'comparison',
              pos: 'noun',
              depth: 'core',
              meaning: 'Measuring your messy internal life against other people\'s polished outsides.',
              example: 'Quiet comparison will steal more good afternoons than any real failure ever will.',
            },
            {
              term: 'outlast',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Remain meaningful long after temporary popularity or pressure fades.',
              example: 'Two loyal, slightly awkward friends will outlast every loud circle you worry about impressing.',
            },
            {
              term: 'breathable',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Open, calm, and unpressured enough to relax and be fully yourself inside.',
              example: 'Even when this house feels tight and tense, your adult life grows wide and wonderfully breathable.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Right now, sitting in [specific scene from youth], you are convinced that [false urgent fear].',
          note: 'Grounds the letter immediately in a vivid moment your younger self would recognize.',
        },
        {
          frame: 'I will not spoil how [future detail] turns out, because you need to walk through it yourself, yet I can tell you [one honest comfort].',
          note: 'Keeps the epistolary voice intimate, respectful, and unsentimental.',
        },
        {
          frame: 'Hold onto [specific quirk/friend/habit], and let go of [unhelpful burden] sooner than I did.',
          note: 'Offers concrete, loving counsel rather than vague abstract advice.',
        },
      ],
      distinctions: [
        {
          pair: 'reassure vs. lecture',
          difference: 'Reassure offers steady warmth that calms fear without erasing agency; lecture talks down from hindsight as if the younger person should have known better.',
        },
        {
          pair: 'uncertainty vs. failure',
          difference: 'Uncertainty simply means you are still gathering experience at a crossroads; failure implies a final bad verdict that has not happened at all.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'Exact Age & Turning Point',
          prompt: 'Address one specific age and setting (e.g., seventeen in the cafeteria, twenty-two staring at a job offer, sixteen on the porch). What exact worry is sitting in their chest?',
        },
        {
          id: 'w2',
          label: 'The False Fear to Gently Untangle',
          prompt: 'What felt permanent, urgent, or shameful back then that you now know turned out far smaller or more reversible?',
        },
        {
          id: 'w3',
          label: 'What to Protect',
          prompt: 'What quiet instinct, awkward friendship, or small curiosity did that younger version already have right?',
        },
        {
          id: 'w4',
          label: 'The Closing Promise',
          prompt: 'Without pretending life became effortless, what honest, breathable truth about the years ahead would calm them most?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'To Seventeen, With Three Highlighters',
        text: 'Dear seventeen-year-old me,\n\nRight now you are sitting at the kitchen table buried in college brochures, convinced that choosing the wrong major this month will lock your future in concrete. Ease up on yourself. Almost none of the decisions that feel permanent at seventeen actually trap you.\n\nYou are also spending too much energy trying to impress the loud table in third-period history. Stop worrying about whether you measure up there. The two slightly awkward friends eating cheap pretzels with you on the bleachers are the ones who will still show up at your door ten years from now. Take one strange elective out of pure curiosity, and trust that you do not need the whole map yet.',
        craftNote: 'Addresses a concrete teenage scene immediately (college brochures, third-period history), offering warm, specific reassurance without condescension.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'For the Quiet Year After Saying No',
        text: 'Dear twenty-three-year-old me,\n\nI know this October feels lonelier than you pictured when you turned down the safe hometown office job to chase an uncertain apprenticeship in a new city. Every time a college classmate posts a shiny promotion online, quiet comparison creeps in and whispers that you threw away stability for nothing. Hear me plainly: an uncertain Tuesday is not proof that you ruined your life.\n\nOver the next two years, you are going to stumble through tight budgets, mediocre roommates, and several awkward projects where you feel completely out of your depth. Yet step by step, you will grow into a steadier, sharper version of yourself than comfort ever could have built. Stop apologizing for taking a winding route, call Mom on Sundays even when you have no big news to report, and let the season unfold without grading every single week. You are building sturdier ground than you can see from this window.',
        craftNote: 'Honors the discomfort of a real post-college crossroads without promising instant success, grounding the comfort in realistic details (tight budgets, Sunday calls).',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Sitting Beside Sixteen on the Porch Steps',
        text: 'Dear sixteen,\n\nYou are sitting on the cool concrete porch steps listening to boxes being taped inside the hallway, trying very hard to look unaffected while the house divides quietly into two addresses. I will not insult you by claiming this summer has a bright hidden lesson, or pretend a letter from the future can spare you the hollow dinners ahead. Some stretches simply have to be weathered honestly.\n\nWhat I can tell you, sitting beside you in the evening damp, is this: you do not have to turn yourself into iron in order to survive it. Right now you are strapping on neat emotional armor, deciding that needing nobody is the safest plan. That armor will carry you steadily through the next few rocky winters, so do not hate yourself for reaching for it. Just remember, when steadier rooms and gentler people arrive in your twenties, that it will eventually be safe to unbuckle it and set it by the door. The house feels tight tonight, yet your life grows wider and far more breathable than you can imagine from these steps. Keep your notebook close; your voice is already truer than you think.',
        craftNote: 'Treats a painful teenage turning point with rare tenderness and restraint, honoring why defensive armor formed while gently promising future breathability.',
      },
    ],
  },

  'c04-024': {
    id: 'c04-024',
    intro: 'Imagining your younger self stepping right into your living room turns abstract personal growth into a concrete scene. Look around your actual space through their eyes: what modest habits would shock them, what dreams changed shape, and what quiet truth would calm them immediately?',
    jaIntro: '昔の自分が今日ふらりと訪ねてきたら、今のあなたの部屋や暮らしを見て何に驚くでしょうか。大きな成功譚よりも、冷蔵庫の中身や話し方、穏やかな日常の風景にこそ、時間の積み重ねが鮮やかに表れます。',
    styles: ['Narrative', 'Reflective', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Seeing Your Life Through Younger Eyes',
          jaTheme: '若い頃の目で今の暮らしを見渡す',
          items: [
            {
              term: 'double take',
              pos: 'noun',
              depth: 'core',
              meaning: 'A surprised second glance when something looks totally different from what you expected.',
              example: 'My fourteen-year-old self would do a double take seeing steamed broccoli on my dinner plate by choice.',
            },
            {
              term: 'catch off guard',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Surprise someone suddenly with an unexpected contrast.',
              example: 'What would catch her off guard most is not my job, but how quiet my apartment feels.',
            },
            {
              term: 'wide-eyed',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Looking around with innocent astonishment, curiosity, or slight disbelief.',
              example: 'He would stand wide-eyed in front of the crowded bookshelves we once only dreamed of owning.',
            },
            {
              term: 'ordinary',
              pos: 'adj',
              depth: 'core',
              meaning: 'Unpretentious and modest rather than dramatic or glamorous.',
              example: 'She might wrinkle her nose at my ordinary brown coat before noticing how warm it keeps me.',
            },
            {
              term: 'incredulously',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'With amused or startled disbelief.',
              example: 'My teenage self would stare incredulously at the alarm clock set voluntarily for six-fifteen.',
            },
          ],
        },
        {
          theme: 'How Dreams Shifted Shape',
          jaTheme: '夢のかたちが変わった理由',
          items: [
            {
              term: 'pan out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Turn out successfully or unfold the way you once imagined.',
              example: 'I would tell her plainly that the flashy journalism plan did not pan out, and explain why I am relieved.',
            },
            {
              term: 'settle for',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Accept less than you truly wanted out of resignation (often contrasted with genuine choice).',
              example: 'At first she might assume I settled for a quieter town, until she saw how deeply happy I am here.',
            },
            {
              term: 'trade-off',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A deliberate exchange where giving up one shiny thing brings something more valuable.',
              example: 'Every adult life involves real trade-offs, yet this quieter pace fits us far better.',
            },
            {
              term: 'grow into',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually become comfortable and at ease inside your own skin.',
              example: 'More than any credential, I would want him to see how comfortably we finally grew into ourselves.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Calm, spacious, and free of constant frantic proving.',
              example: 'He would notice right away how unhurried my laugh sounds compared to our nervous twelve-year-old grin.',
            },
          ],
        },
        {
          theme: 'What Would Reassure Them Most',
          jaTheme: '昔の自分をほっとさせる言葉',
          items: [
            {
              term: 'make it through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Survive a daunting stretch intact and reach calmer days.',
              example: 'Simply standing there pouring tea proves to that nervous kid that we made it through.',
            },
            {
              term: 'at ease',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Relaxed, comfortable, and no longer bracing for criticism.',
              example: 'Watching me chat easily with the neighbor would put his worried shoulders at ease.',
            },
            {
              term: 'good company',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Enjoyable, comforting presence, including being genuinely comfortable alone with yourself.',
              example: 'I would tell her that we eventually became remarkably good company for ourselves.',
            },
            {
              term: 'keep faith with',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Stay loyal to the deepest hopes or values of your younger self even as surface plans change.',
              example: 'Even without the downtown corner office, I kept faith with the things that made her eyes light up.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'The first thing [younger age] me would notice is [unexpected domestic detail], followed immediately by asking "[playful question]?"',
          note: 'Brings the imaginary meeting alive immediately with voice and concrete detail.',
        },
        {
          frame: 'At first, [he/she] might look slightly disappointed by [unfulfilled flashy dream], until I showed them [quieter real joy].',
          note: 'Explores the honest tension between teenage fantasy and adult contentment.',
        },
        {
          frame: 'Before they left, I would not hand over a list of stock tips; I would simply tell them [single grounding truth].',
          note: 'Steers the ending neatly away from gimmicks toward genuine emotional weight.',
        },
      ],
      distinctions: [
        {
          pair: 'content vs. complacent',
          difference: 'Content means peacefully grateful for a good, honest life while staying awake and curious; complacent means stopping effort or curiosity out of dull comfort.',
        },
        {
          pair: 'surprise vs. disappoint',
          difference: 'Surprise means defying expectations (often delightfully or humorously); disappoint implies falling short of what truly mattered.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'Who Walks Through the Door?',
          prompt: 'Pick one crisp age for your visitor (e.g., twelve, fifteen, or twenty). What are they wearing, and what mood are they bringing into your room?',
        },
        {
          id: 'w2',
          label: 'Two Hilarious or Humble Surprises',
          prompt: 'What everyday object in your kitchen, schedule, or closet would make them do an immediate double take?',
        },
        {
          id: 'w3',
          label: 'The Dream That Changed Shape',
          prompt: 'Which big ambition did not pan out the way they pictured, and what unexpectedly better trade-off took its place?',
        },
        {
          id: 'w4',
          label: 'Before They Walk Back Out',
          prompt: 'What would you show or tell them over coffee or a walk that would make their shoulders visibly drop with relief?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Broccoli, Houseplants, and Old Comics',
        text: 'If my fourteen-year-old self stepped into my apartment today, he would immediately do a double take in the kitchen. He would stare incredulously at the pan of roasted broccoli I willingly eat, the three healthy pothos plants on my windowsill, and the alarm set voluntarily for six-thirty on a Saturday. He would probably ask, "Wait, did we become boring?"\n\nI would pour him cold apple cider and point to the living room shelf, where two neat rows of scuffed comic books still sit right beside my cookbooks and tool kit. I did not end up designing video games in a glass tower, yet I genuinely enjoy my work, my friends, and my quiet weeks. Seeing our weird humor intact would put him right at ease.',
        craftNote: 'Combines lively domestic humor with sincere warmth, showing continuity through one vivid visual detail (comic books beside cookbooks).',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Corner Booth Across From Eighteen',
        text: 'If eighteen-year-old me showed up today, I would take her straight to the corner diner two blocks from my house and order two plates of crispy hash browns before she started interrogating me. She would eye my plain wool coat and scuffed boots suspiciously, waiting to hear about the foreign-correspondent press badge she was sure we would earn by twenty-eight.\n\nWhen I admitted that journalism did not pan out the way she drafted it in her spiral notebook, her chin would tighten for a second, worried we had quietly settled for less. So I would tell her the fuller story: how we discovered we loved teaching adults and editing local community magazines far more than chasing breaking news, how we finally stopped begging indifferent people to like us, and how we share a sunny apartment with a partner who makes us laugh before breakfast. Watching her restless shoulders drop slowly over lukewarm diner coffee would be worth every bumpy detour it took to get here.',
        craftNote: 'Uses body language ("her chin would tighten," "her restless shoulders drop") to make an imaginary dialogue feel grounded and emotionally authentic.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Walking Around the Block With Twelve',
        text: 'If my twelve-year-old self visited me this afternoon, I suspect he would care far less about my job title or savings account than I might guess. Walking together down my quiet tree-lined street to buy bread, he would notice smaller, truer clues first: that my shoulders no longer hunch up toward my ears when strangers pass on the sidewalk, that I greet the corner florist by name without rehearsing the hello three times in advance, and that my shoes actually fit without pinching my heels.\n\nAt twelve, so much of daily life felt like bracing for a sudden test nobody had handed me the study sheet for. I would walk him past the community garden, hand him the warm paper loaf to carry, and let him feel the unhurried pace of an ordinary Sunday where nobody is yelling behind a closed door. Before he went back to seventh grade, I would tell him plainly that we made it through, that our odd curiosity kept faith with us, and that the quietest victory of adulthood is realizing you finally feel at ease inside your own skin.',
        craftNote: 'Notices the physical, pre-verbal signs of emotional safety a twelve-year-old would actually register (unhunched shoulders, shoes that fit, unhurried pace), creating deep resonance.',
      },
    ],
  },

  'c04-025': {
    id: 'c04-025',
    intro: 'Thinking about an epitaph is really a quiet exercise in clarity for the living: when resumes, gadgets, and small worries are stripped away, what single line would feel honest over a life well spent? Approach this with whatever tone fits you best, whether tender, philosophical, or lightly wry.',
    jaIntro: '墓碑銘に刻みたい一言を考えることは、死を暗く想像することではなく、「肩書きや雑音をすべて削ぎ落としたとき、どんな生き方を残したいか」を静かに確かめる作業です。率直さや少しのユーモアも交え、自分に似合う言葉を探してみましょう。',
    styles: ['Reflective', 'Philosophical', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Stripping Life Down to Essentials',
          jaTheme: '肩書きを外して残る本質',
          items: [
            {
              term: 'epitaph',
              pos: 'noun',
              depth: 'core',
              meaning: 'A short phrase or sentence inscribed on a tombstone to remember someone\'s life.',
              example: 'A strong epitaph does not read like a LinkedIn profile; it captures how someone felt to know.',
            },
            {
              term: 'distill',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Boil something vast and complex down to its purest essential truth.',
              example: 'Trying to distill eighty noisy years into six plain words forces immediate honesty.',
            },
            {
              term: 'legacy',
              pos: 'noun',
              depth: 'core',
              meaning: 'The lasting warmth, example, or quiet impact a person leaves behind in others.',
              example: 'For most ordinary people, legacy lives inside small habits passed down rather than marble statues.',
            },
            {
              term: 'strip away',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Remove surface distractions, status, and noise so only what matters remains.',
              example: 'Imagining a single stone line strips away petty office politics almost immediately.',
            },
            {
              term: 'plainly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Simply, truthfully, and without decorative exaggeration.',
              example: 'I would want the stone to speak plainly, the way close friends talk over a kitchen table.',
            },
          ],
        },
        {
          theme: 'Quiet Virtues Worth Remembering',
          jaTheme: '記憶されたいささやかな美徳',
          items: [
            {
              term: 'hospitality',
              pos: 'noun',
              depth: 'core',
              meaning: 'Warm, unpretentious generosity that makes people feel genuinely welcome.',
              example: 'Everyday hospitality means keeping an extra chair and warm tea ready without making a fuss.',
            },
            {
              term: 'keep one\'s word',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Follow through reliably on promises both big and small.',
              example: 'Being remembered as someone who kept his word feels far sturdier than being called brilliant.',
            },
            {
              term: 'attentive',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Noticeably present and observant toward people, beauty, and small needs.',
              example: 'I hope the people who knew me felt I lived an attentive life rather than a distracted one.',
            },
            {
              term: 'gentler',
              pos: 'adj',
              depth: 'core',
              meaning: 'Kinder, calmer, and slightly more livable than before.',
              example: 'Leaving small rooms a shade gentler than I found them is ambition enough for one lifetime.',
            },
            {
              term: 'fidelity',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Steady, quiet loyalty to the people and values you care about.',
              example: 'Real fidelity shows up in ordinary phone calls and unglamorous Tuesday favors.',
            },
          ],
        },
        {
          theme: 'Using the End to Guide Today',
          jaTheme: '終わりの言葉から今日を照らす',
          items: [
            {
              term: 'compass',
              pos: 'noun',
              depth: 'core',
              meaning: 'An inner guide helping you check whether daily choices point the right way.',
              example: 'Treating my imagined epitaph as a compass quickly exposes how I waste spare afternoons.',
            },
            {
              term: 'live up to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Match through daily conduct the standard or words you admire.',
              example: 'Choosing a warm six-word line is easy; living up to it on tired Wednesdays is the real craft.',
            },
            {
              term: 'measure of a life',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The true standard by which a person\'s years feel meaningful and complete.',
              example: 'The truest measure of a life is rarely applause; it is whether people breathed easier around you.',
            },
            {
              term: 'understated',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Modest, restrained, and trustworthy precisely because it avoids grand claims.',
              example: 'An understated line with a hint of humor feels far truer to how I hope to live.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'No one puts [status symbol or resume fact] on a stone that anyone visits twice; I would rather it read, "[your line]."',
          note: 'Creates a crisp philosophical contrast right from sentence one.',
        },
        {
          frame: 'Those few words matter to me because they describe not what I owned, but [how people felt around you / how you paid attention].',
          note: 'Unpacks the chosen epitaph thoughtfully without drifting into clichés.',
        },
        {
          frame: 'Of course, writing the line is the easy part; the real test is whether my ordinary [day of week] actually earns it.',
          note: 'Turns mortality reflection back toward honest everyday living.',
        },
      ],
      distinctions: [
        {
          pair: 'legacy vs. fame',
          difference: 'Fame means being widely recognized by strangers; legacy is the genuine, lasting imprint your care, craft, or character leaves on real lives.',
        },
        {
          pair: 'modest vs. small',
          difference: 'Modest describes quiet, grounded dignity free of boasting; small implies lacking generosity or depth. A modest life can still be deeply generous.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'What Falls Away',
          prompt: 'Which job titles, achievements, or worries seem important this week yet would feel completely silly carved in stone?',
        },
        {
          id: 'w2',
          label: 'Draft the Short Line',
          prompt: 'Limit yourself to ten words or fewer. Write the plain, understated epitaph you would actually hope someone says of you honestly.',
        },
        {
          id: 'w3',
          label: 'Concrete Proof of Those Words',
          prompt: 'What two everyday scenes or habits in real life would prove that line was earned rather than polite flattery?',
        },
        {
          id: 'w4',
          label: 'The Compass Check Today',
          prompt: 'Looking honestly at your current weeks, where are you already living up to that line, and where do you still want to grow toward it?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Reflective',
        title: 'She Made Room at the Table',
        text: 'If I could choose one short sentence for my tombstone, I would want it to read simply: "She made room at the table." Nobody looks at a gravestone and feels moved by job titles or salary brackets. What lasts in people\'s memory is how safe, welcome, and heard they felt whenever they spent an hour with you.\n\nTo me, making room at the table means ordinary hospitality: pulling up a folding chair for a new coworker at lunch, hosting messy potluck dinners where nobody worries about matching plates, and remembering how a quiet friend takes their tea. I am not always patient or generous yet, especially when weeks get busy. Still, keeping those six words in mind works like a quiet compass, nudging me to open my door a little wider while I am here.',
        craftNote: 'Grounds a brief, resonant epitaph in warm concrete habits (folding chairs, mismatched potluck plates) and turns it humbly into a daily practice.',
      },
      {
        depth: 'Developing',
        angle: 'Philosophical',
        title: 'A Compass Disguised as Stone',
        text: 'I would want my epitaph to say: "He stayed curious and tried to leave places gentler than he found them." Notice the word "tried." Pretending to be flawless on marble feels dishonest, whereas honest effort is something any flawed human being can actually live up to.\n\nThinking about a tombstone sounds gloomy at first, yet it acts less like a farewell and more like a sharp philosophical filter for today. It immediately strips away the false urgency of winning online arguments or chasing shiny status markers nobody remembers five years later. Staying curious means refusing to let age harden me into cynicism, still asking neighbors about their gardens and reading books outside my own corner of life. Leaving rooms gentler means small, unglamorous fidelity: returning favors quietly, apologizing cleanly when wrong, and softening tense days where I can. An epitaph is wasted if you wait until the end to check whether your ordinary Wednesdays match it.',
        craftNote: 'Examines one single word inside the epitaph ("tried") with philosophical clarity, framing mortality calmly as a guide for present conduct.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Six Plain Syllables',
        text: 'Granite leaves very little room for footnotes, which may be its quiet mercy. Forced to distill an entire noisy, contradictory lifetime into one honest line, I would ask for six plain words: "Paid attention. Laughed easily. Kept his word."\n\nEach phrase names a quiet craft that grows harder, not easier, as decades speed up. To pay attention is to resist sleepwalking through familiar streets and beloved faces, noticing the slant of autumn light on brick and the slight hesitation in a friend\'s voice before they say they are fine. To laugh easily is to hold your own pride loosely enough that bad weather, burned soup, and aging knees never turn you bitter. And to keep your word is the plainest backbone of dignity: showing up at the airport when you promised, honoring confidences, and matching speech with conduct even when nobody is keeping score. None of those three habits builds monuments or headlines. Yet together they describe the only legacy I truly envy: having been fully awake while the light lasted, and trustworthy to the people who shared the road.',
        craftNote: 'Uses crisp triadic compression ("Paid attention. Laughed easily. Kept his word.") and unpacks each beat with concrete sensory and moral precision.',
      },
    ],
  },

  'c04-026': {
    id: 'c04-026',
    intro: 'Imagining a single final day is rarely about dramatic bucket lists; more often, it acts like a bright clearing wind that blows away everything nonessential until only the people, places, and small pleasures you genuinely love remain standing. Follow the hours gently from morning to dusk.',
    jaIntro: '「もし今日が最後の日だとしたら」という問いは、派手な夢を並べるためではなく、日々の余計な雑音を取り払い、本当に大切な人やささやかな風景を浮かび上がらせるための問いです。朝から夕方までの時間の流れを静かにたどってみましょう。',
    styles: ['Reflective', 'Personal', 'Philosophical'],
    lexicon: {
      groups: [
        {
          theme: 'Clarity & Letting Go of Noise',
          jaTheme: '雑音を手放し、大切なものが残る感覚',
          items: [
            {
              term: 'fall away',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Drop off naturally and stop feeling important.',
              example: 'The instant I imagine twenty-four hours left, every inbox errand and petty grudge falls away.',
            },
            {
              term: 'bucket list',
              pos: 'noun',
              depth: 'core',
              meaning: 'A list of dramatic experiences or travels someone hopes to check off before dying.',
              example: 'Oddly, my last day would include nothing from a glamorous bucket list at all.',
            },
            {
              term: 'nonessential',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Not truly necessary to joy, love, or peace once time grows short.',
              example: 'Imagining a single closing day exposes how much of my normal week goes to nonessential hurry.',
            },
            {
              term: 'crystallize',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Become suddenly sharp, plain, and unmistakable in your mind.',
              example: 'One quiet question crystallizes instantly who I would want sitting beside me at noon.',
            },
            {
              term: 'unhurriedly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'At a calm, generous pace without watching the clock in panic.',
              example: 'I would walk through our neighborhood park unhurriedly, stopping at every bench we like.',
            },
          ],
        },
        {
          theme: 'Presence, Taste & Ordinary Rituals',
          jaTheme: '五感で味わういつもの喜び',
          items: [
            {
              term: 'savor',
              pos: 'verb',
              depth: 'core',
              meaning: 'Enjoy a taste, sound, voice, or quiet hour slowly and with full attention.',
              example: 'I would wake early simply to savor fresh coffee while cool morning light hits the table.',
            },
            {
              term: 'linger over',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Stay comfortably longer with a meal, view, or conversation instead of rushing away.',
              example: 'We would linger over warm bread and old family jokes until the lamps came on.',
            },
            {
              term: 'familiar',
              pos: 'adj',
              depth: 'core',
              meaning: 'Well-known and deeply comforting through years of shared life.',
              example: 'I would trade any exotic flight for familiar streets and the voices I love most.',
            },
            {
              term: 'ordinary',
              pos: 'adj',
              depth: 'core',
              meaning: 'Everyday and unspectacular on the surface, yet quietly priceless when truly noticed.',
              example: 'What strikes me most is how thoroughly ordinary my ideal final day looks.',
            },
            {
              term: 'dusk',
              pos: 'noun',
              depth: 'core',
              meaning: 'The soft dimming period just after sunset when evening settles in.',
              example: 'As dusk settled over the porch, I would simply sit listening to everyone talk.',
            },
          ],
        },
        {
          theme: 'Closing Words & Bringing It Back to Today',
          jaTheme: '伝えたい言葉と今日への問い返し',
          items: [
            {
              term: 'leave unsaid',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Fail to express affection, gratitude, or apology while there is still time.',
              example: 'I would write three short letters so no real gratitude was left unsaid.',
            },
            {
              term: 'at peace',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Calm, settled, and free of anxious regret or restlessness.',
              example: 'Ending the evening beside familiar voices would let me close the door feeling at peace.',
            },
            {
              term: 'put off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Delay something meaningful until a mythical "better" time later.',
              example: 'The question leaves an awkward nudge: why do I keep putting off that exact Sunday dinner now?',
            },
            {
              term: 'sufficiency',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The calm feeling that what is already right here is genuinely enough.',
              example: 'A quiet table and honest voices hold a deep sufficiency no rush can improve.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'If today were truly my last, I would not waste a single hour [dramatic or frantic activity]; instead, I would start by [quiet morning ritual].',
          note: 'Subverts loud bucket-list clichés immediately with calm sincerity.',
        },
        {
          frame: 'Around [time of day], I would gather [specific people] not for solemn speeches, but simply to [everyday shared pleasure].',
          note: 'Anchors love in ordinary shared living rather than staged melodrama.',
        },
        {
          frame: 'What catches me off guard is realizing that almost nothing on this list requires [money/travel/a deadline], which raises an honest question about [next ordinary weekend].',
          note: 'Brings a philosophical thought experiment gracefully back to real life today.',
        },
      ],
      distinctions: [
        {
          pair: 'urgent vs. important',
          difference: 'Urgent tasks shout for immediate reaction (emails, errands, minor deadlines); important things carry real lasting worth even when they never ring an alarm.',
        },
        {
          pair: 'savor vs. rush',
          difference: 'Savor slows down to absorb one real moment completely; rush tries to cram ten highlights into a day and barely feels any of them.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の弧と転機（メモワール）',
      steps: [
        {
          id: 'w1',
          label: 'Morning Light (First Quiet Hours)',
          prompt: 'If you woke up knowing you had only today, what disappears from your to-do list instantly, and how would you spend the first calm hour?',
        },
        {
          id: 'w2',
          label: 'The Voices You Want Close',
          prompt: 'Who specifically would you call, write a short note to, or invite over, and what plain thing would you refuse to leave unsaid?',
        },
        {
          id: 'w3',
          label: 'One Ordinary Pleasure to Savor',
          prompt: 'What familiar meal, walk, song, or neighborhood view would mean more to you than any exotic destination?',
        },
        {
          id: 'w4',
          label: 'The Mirror Back to Next Sunday',
          prompt: 'Notice how much of that day is actually possible on an ordinary free weekend. What small piece could you stop putting off right now?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Coffee, a Slow Park Walk, and One Full Table',
        text: 'If today were my last day, I would skip airports and dramatic bucket lists completely. Instead, I would silence my work phone, brew fresh coffee, and walk unhurriedly through the neighborhood park with my partner in the cool morning air. I would notice the bright green of the sycamore leaves and savor a warm almond croissant from our corner bakery.\n\nIn the afternoon, I would call my mother to hear her laugh, then spend two calm hours cooking a big pot of tomato pasta while favorite records played softly. For dinner, I would invite my sister and two closest friends around our wooden table for familiar jokes and warm bread, ending the evening completely at peace.',
        craftNote: 'Follows a gentle dawn-to-dusk structure using accessible, grounded details (sycamore leaves, corner bakery, tomato pasta) so the warmth feels deeply real.',
      },
      {
        depth: 'Developing',
        angle: 'Philosophical',
        title: 'What Disappears by Eight in the Morning',
        text: 'What fascinates me about imagining a final day is not what enters the schedule, but how much nonessential noise vanishes by eight in the morning. Every polite obligation, every half-hearted errand, and every minor annoyance from the past month would fall away without effort. Suddenly, the difference between urgent and important would crystallize cleanly.\n\nI would spend the morning sitting in direct window sun writing three plain handwritten letters to the people who shaped me most, refusing to leave real gratitude unsaid. Around noon, I would return a borrowed book to my neighbor, walk down to the riverfront to watch light glint off the water, and share an early dinner of dumplings and hot tea with family. Yet the sharpest thought arrives right after finishing that picture: not a single piece of my ideal last day costs a fortune or requires waiting for a crisis. It quietly asks why I keep putting off handwritten letters and unhurried river walks until an imagined deadline forces my hand.',
        craftNote: 'Uses the prompt as an honest philosophical mirror, pivoting naturally from the imagined day back to a pointed, humane question about present habits.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'No Need to Chase the Whole World',
        text: 'If I knew dusk tonight were the last one I would watch settle across the rooftops, I doubt I would scramble to cram the whole world into twenty-four frantic hours. Trying to outrun an ending only turns a precious day into an anxious itinerary. Instead, I would move slowly through the small domestic geography I have spent years learning to love.\n\nI would wake before traffic started, stand barefoot on the cool kitchen floorboards while the kettle murmured, and open the window to smell damp morning pavement one more time. Midday would belong to plain repair and tenderness: thanking my older brother without joking it away, laughing with my closest friends on a wooden park bench, and stroking our old gray cat until he fell asleep in a square of afternoon light. As evening cooled, we would sit out on the back porch passing simple bowls of soup and sliced pears while crickets tuned up in the hedge. A quiet table, familiar voices, and unhurried dusk carry a sufficiency no grand expedition could beat; they are already the whole reason being alive felt sweet in the first place.',
        craftNote: 'Rejects frantic bucket-list urgency in favor of quiet sensory sufficiency ("barefoot on the cool kitchen floorboards," "sliced pears"), closing with serene emotional resonance.',
      },
    ],
  },
}
