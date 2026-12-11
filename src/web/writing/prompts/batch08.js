// Batch 8 Writing Lab prompt details:
// Category t13: Fiction, Imagination & Storytelling (25 prompts)
// Subcategories: t13-a (7), t13-b (7), t13-c (7), t13-d (4)

export const BATCH_08_PROMPTS = {
  // =========================================================================
  // t13-a: Scene Craft, Dialogue & Point of View (7 prompts)
  // =========================================================================

  'c13-008': {
    id: 'c13-008',
    intro: 'A forgotten birthday rarely hurts because of missing cake; it hurts because of what the silence seems to imply about where you stand. You might play the moment for dry domestic comedy, quiet restraint, or a sharp turning point where you discover the other person is carrying an unseen worry of their own.',
    jaIntro: '誕生日を忘れられた寂しさは、ケーキや贈り物の有無よりも「相手の中で自分の存在はどう見えているのか」という揺らぎから生まれます。さりげない皮肉、静かな我慢、あるいは相手の事情に気づく転換点など、多彩な温度で描いてみましょう。',
    styles: ['Narrative', 'Literary', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Waiting, Hints & the Quiet Sting',
          jaTheme: '期待と小さなほのめかし、胸のチクリ',
          items: [
            {
              term: 'drop a hint',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Mention something indirectly so another person might remember without being told outright.',
              example: 'I casually mentioned how nice the October weather was this year, hoping to drop a hint without sounding needy.',
            },
            {
              term: 'play it cool',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Act calm and unbothered on the outside while feeling hurt or anxious inside.',
              example: 'When he asked why I dressed up for a regular Wednesday, I smiled and tried to play it cool.',
            },
            {
              term: 'hollow',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Feeling empty or slightly bruised emotionally beneath a polite surface.',
              example: 'Checking my phone at nine o\'clock left a small, hollow feeling behind my ribs.',
            },
            {
              term: 'brush off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Dismiss a hurt or slight quickly as if it does not matter.',
              example: 'I told myself I was too old to care about birthdays and tried to brush it off.',
            },
            {
              term: 'check the time',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Glance repeatedly at a clock or watch while waiting for something to happen.',
              example: 'By eight-thirty, I had stopped checking the time and started washing the dinner plates.',
            },
          ],
        },
        {
          theme: 'Awkward Dialogue & Unspoken Friction',
          jaTheme: 'ぎこちない会話と行間の気まずさ',
          items: [
            {
              term: 'bite back a reply',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Stop yourself just before saying something sharp, sarcastic, or resentful.',
              example: 'When she asked if we had any plans this weekend, I had to bite back a reply.',
            },
            {
              term: 'glance sideways',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Look briefly toward someone out of the corner of your eye to gauge their reaction.',
              example: 'He glanced sideways at the florist ribbon sticking out of the trash can, still oblivious.',
            },
            {
              term: 'catch on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Finally realize what someone is hinting at or what has been overlooked.',
              example: 'It took the waitress lighting a single candle on the cheesecake for him to finally catch on.',
            },
            {
              term: 'stiffly',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'In a tense, formal, or unnaturally controlled manner.',
              example: 'I thanked him stiffly for picking up groceries and set the bags on the counter.',
            },
            {
              term: 'awkward pause',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A brief, uncomfortable silence in conversation where both people sense tension.',
              example: 'An awkward pause stretched across the table while the ice melted in our glasses.',
            },
          ],
        },
        {
          theme: 'Grace, Honesty & Repair',
          jaTheme: '本音の伝え方と関係の手当て',
          items: [
            {
              term: 'let it slide',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Choose not to confront someone over a mistake or slight.',
              example: 'Looking at the dark circles under her eyes, I decided to let it slide tonight.',
            },
            {
              term: 'clear the air',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Talk honestly about a misunderstanding so tension disappears.',
              example: 'Rather than sulking through dessert, I took a breath and spoke up to clear the air.',
            },
            {
              term: 'make it up to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Do something thoughtful later to repair a disappointment you caused.',
              example: 'He looked miserable the moment he realized, swearing he would make it up to me on Saturday.',
            },
            {
              term: 'swallow one\'s pride',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Set aside wounded ego in order to be direct or generous.',
              example: 'I swallowed my pride and admitted I had been waiting for his call all afternoon.',
            },
            {
              term: 'unspoken expectation',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A quiet hope you hold about someone else without ever stating it aloud.',
              example: 'Half the hurt came from an unspoken expectation that she still kept the date circled in red.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'By [time of day], I stopped [hopeful habit] and started [ordinary fallback].',
          note: 'Shows the quiet drop in expectation through physical action rather than explaining sadness.',
        },
        {
          frame: 'I could have said [sharp remark], yet looking at [small visual detail about the other person], I [chosen action].',
          note: 'Captures a character\'s turning point mid-scene by pairing impulse with observation.',
        },
        {
          frame: '"[Ordinary sentence]," [he/she] said, [small oblivious gesture].',
          note: 'Builds sharp dramatic irony when the reader knows what the speaker has forgotten.',
        },
      ],
      distinctions: [
        {
          pair: 'brush off vs. forgive',
          difference: 'Brushing something off hides or minimizes the sting without addressing it; forgiving acknowledges that it actually mattered and chooses to release the grudge.',
        },
        {
          pair: 'drop a hint vs. confront',
          difference: 'Dropping a hint tests whether the other person will notice on their own; confronting names the hurt openly, risking awkwardness for the sake of clarity.',
        },
      ],
    },
    worksheet: {
      archetype: 'Fiction Scene & Dramatic Tension',
      jaArchetype: 'フィクションの場面とドラマの緊張',
      steps: [
        {
          id: 'w1',
          label: 'Who Forgot and Why It Matters',
          prompt: 'Decide who forgot (a spouse, sibling, best friend, or aging parent) and what makes their lapse sting more than a stranger\'s.',
        },
        {
          id: 'w2',
          label: 'The Tell-Tale Setting & Hour',
          prompt: 'Pick the exact moment the silence becomes unmistakable: an evening kitchen, a casual lunch, or a phone call at 9:40 p.m.',
        },
        {
          id: 'w3',
          label: 'Your Response: Guarded, Playful, or Direct?',
          prompt: 'Choose what your narrator does next: drop an ironic hint, speak up honestly, or discover a reason to stay gentle.',
        },
        {
          id: 'w4',
          label: 'The Closing Beat',
          prompt: 'Sketch a small final gesture (a single match lit, two plates set down, a quiet laugh) that shows where the relationship lands.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Two Slices of Peach Pie',
        text: 'By seven o\'clock, my phone had buzzed with texts from coworkers, my dentist\'s automated reminder, and even my gym, but nothing from my older sister, Nina. Normally she calls at breakfast and sings terribly on purpose. All afternoon I tried to brush it off, reminding myself that her baby was only six weeks old and she was barely sleeping three hours at a stretch.\n\nStill, when I knocked on her apartment door with groceries, a small part of me hoped she would look up and catch on. Instead, she opened the door in a stained sweatshirt, hair clipped crookedly on top of her head, and thanked me with watery eyes for bringing diapers and milk. Seeing how exhausted she looked, I decided to let it slide.\n\n"I brought pie too," I said, pulling a white bakery box from the bag. "Mostly because I turned thirty-one today and did not feel like eating it alone."\n\nNina froze with a baby bottle in her hand, her face crumpling in horror. Before she could apologize ten times, I handed her a fork. "Sit down," I told her. "You can sing badly next year." We ate straight from the box while the baby slept, and honestly, it felt like the best birthday I had in a long time.',
        craftNote: 'Keeps prose clear and conversational while balancing genuine hurt against real adult empathy; uses specific details (automated dentist text, crooked hair clip) to make forgiveness earned rather than sentimental.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'An Ordinary Tuesday for Tacos',
        text: 'At six-fifteen, Daniel walked through the front door tossing his keys into the bowl and announced, "Tell me you do not feel like cooking. Let\'s get street tacos. Treat ourselves for surviving a completely random Tuesday."\n\nI leaned against the kitchen counter, holding a birthday card from my mom behind my back like contraband. "A completely random Tuesday," I repeated evenly.\n\n"Exactly," he said, kicking off his sneakers. "Nothing special going on. Just two tired adults earning guacamole."\n\nI bit back a reply and decided to see how far he would go. During the walk to El Sol, I dropped two modest hints. First, I remarked how strange it felt to be another year closer to forty. Daniel nodded warmly and launched into a speech about stretching his hamstrings. Next, I pointed out a bakery window full of frosted cakes. He squinted and said buttercream always gave him heartburn.\n\nI was halfway through my second carne asada taco when our waiter emerged from the kitchen balancing a plate of churros stabbed with a sputtering sparkler, courtesy of my friend Maya, who had called the restaurant ahead. Daniel glanced sideways at the sparks, then at my face, and went completely pale. "Oh," he whispered, setting down his lime wedge. "Oh no."\n\n"Happy random Tuesday," I said, pulling the biggest churro onto my plate. "You are doing dishes until November."',
        craftNote: 'Uses escalating comic timing and crisp dialogue beats; lets Daniel\'s oblivious lines create dry dramatic irony before an outside interruption springs the trap cleanly.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary & Restrained',
        title: 'Yellow Chrysanthemums on a Thursday',
        text: 'I stopped expecting my father to remember dates sometime last winter, around the week he began putting the electric kettle inside the refrigerator after tea. Knowing something in theory, though, does not brace you for the small, stubborn drop in your stomach when you walk into his sunroom carrying a bakery box tied with twine and he looks up pleasantly from his newspaper.\n\n"Well, this is a surprise," he said, folding the sports page along its neat crease. "Did I forget a doctor\'s appointment?"\n\n"No, Dad," I said, setting the box beside a glass jar of pencils. "Just wanted to visit."\n\nFor a beat, an old childish instinct rose in my throat: I wanted to say the date out loud, to watch recognition flicker back across his eyes the way it used to when he arrived at my school gate with a thermos of cocoa and an extra scarf. He reached out and touched the yellow chrysanthemums I had brought, smiling with polite delight, the smile you give a courteous neighbor.\n\nI swallowed my pride, along with a sharper grief that had nothing to do with cake, and went to his kitchen for two clean plates. When I returned, he was already humming an old radio tune while untying the bakery string carefully so he could save it in his drawer. I cut two uneven slices of lemon sponge and slid the larger one across the table. Neither of us sang, and the afternoon light stayed warm across his knuckles.',
        craftNote: 'Elevates a familiar premise into quiet literary territory by reframing forgetfulness around memory loss; communicates complex grief through concrete domestic actions (saving twine, cutting uneven slices) without melodrama.',
      },
    ],
  },

  'c13-009': {
    id: 'c13-009',
    intro: 'That single sentence from a doctor instantly turns every small excuse you made over the past week into dramatic tension. Focus on the human reasons people postpone bad news: stubborn pride, a deadline that felt too urgent, fear of looking foolish, or simply convincing yourself it would fade by morning.',
    jaIntro: '医師のその一言は、それまで自分が積み上げてきた小さな言い訳すべてを一瞬で張り詰めた物語に変えます。忙しさ、意地、大げさだと思われたくない気持ちなど、受診を先延ばしにした心の動きに焦点を当ててみましょう。',
    styles: ['Narrative', 'Literary', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Minimizing the Symptoms',
          jaTheme: '違和感をやり過ごす言い訳',
          items: [
            {
              term: 'shrug off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Treat a worrying symptom or warning as minor and unimportant.',
              example: 'On Monday I shrugged off the stiff jaw as a sign I had been clenching my teeth in my sleep.',
            },
            {
              term: 'dull throb',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A steady, rhythmic, low-grade ache that refuses to fade completely.',
              example: 'By Wednesday night, a dull throb sat behind my left temple every time I bent to tie my shoes.',
            },
            {
              term: 'push through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Keep working or moving forward despite growing pain or exhaustion.',
              example: 'With two days left before the store opening, I swallowed two painkillers and decided to push through.',
            },
            {
              term: 'talk oneself out of',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Convince yourself not to take a sensible action by inventing excuses.',
              example: 'Twice I dialed the clinic number, and twice I talked myself out of making a fuss.',
            },
            {
              term: 'nagging',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Persistent and quietly troubling, refusing to leave your thoughts.',
              example: 'Beneath the stubbornness sat a nagging sense that ordinary bruises do not feel warm to the touch.',
            },
          ],
        },
        {
          theme: 'The Exam Room & Sudden Stillness',
          jaTheme: '診察室の空気と静かな緊張',
          items: [
            {
              term: 'stomach drop',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Feel a sudden cold wave of fear or dread.',
              example: 'My stomach dropped when the nurse stopped chatting and went to fetch the senior physician.',
            },
            {
              term: 'quiet dread',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A calm, heavy fear that settles in without loud panic.',
              example: 'A quiet dread filled the narrow room while the fluorescent light hummed overhead.',
            },
            {
              term: 'measure one\'s words',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Choose phrasing slowly and carefully to avoid causing panic while staying truthful.',
              example: 'She pulled her rolling stool closer and seemed to measure her words before speaking.',
            },
            {
              term: 'crinkle',
              pos: 'verb',
              depth: 'core',
              meaning: 'Make a crisp rustling sound, like paper stretched across an exam table.',
              example: 'The white exam-table paper crinkled loudly every time I shifted my weight.',
            },
            {
              term: 'tilt the screen',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Angle a monitor away or toward someone, subtly signaling gravity or caution.',
              example: 'He tilted the monitor slightly toward himself and zoomed in on the pale gray shadow.',
            },
          ],
        },
        {
          theme: 'Hindsight & Confronting Denial',
          jaTheme: '後悔と先延ばしの正体',
          items: [
            {
              term: 'put off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Delay an unpleasant or inconvenient task until later.',
              example: 'It is astonishing how neatly we can put off anything we do not want named out loud.',
            },
            {
              term: 'in hindsight',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Understanding a past sequence more clearly only after the outcome is visible.',
              example: 'In hindsight, waking up at three in the morning to hold ice to my cheek was not minor.',
            },
            {
              term: 'sobering',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Suddenly making you serious, quiet, and aware of real stakes.',
              example: 'Her calm tone was more sobering than any lecture could have been.',
            },
            {
              term: 'catch early',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Discover a medical or practical problem before it grows complicated.',
              example: 'If you catch an infection early, a simple prescription usually handles it in a week.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On [first day], I told myself it was only [harmless excuse]; by [later day], I was [telltale workaround].',
          note: 'Builds rapid chronological escalation showing how denial grows step by step.',
        },
        {
          frame: 'The [sensory clinic detail] felt oddly loud while [he/she] [small deliberate action].',
          note: 'Slows time down right before the decisive line lands.',
        },
        {
          frame: 'I had walked in hoping to hear [reassuring phrase]; instead, [doctor\'s quiet reaction].',
          note: 'Sharpens the gap between the narrator\'s expectation and reality.',
        },
      ],
      distinctions: [
        {
          pair: 'ache vs. throb',
          difference: 'An ache is steady, heavy, and continuous; a throb pulses in rhythm with your heartbeat, signaling acute pressure or inflammation.',
        },
        {
          pair: 'denial vs. neglect',
          difference: 'Denial actively invents comforting stories to avoid facing a fear; neglect simply lets care slide because other demands crowd it out.',
        },
      ],
    },
    worksheet: {
      archetype: 'Fiction Scene & Dramatic Tension',
      jaArchetype: 'フィクションの場面とドラマの緊張',
      steps: [
        {
          id: 'w1',
          label: 'The Physical Clue & Daily Workarounds',
          prompt: 'Pick one concrete symptom (toothache, strange bruise, blurred vision, nagging cough) and list two tiny workarounds your character used to hide it.',
        },
        {
          id: 'w2',
          label: 'The Real Reason for Waiting',
          prompt: 'What made seeing a doctor feel impossible or inconvenient this week: money, pride, an upcoming event, or fear of what an X-ray might confirm?',
        },
        {
          id: 'w3',
          label: 'The Breaking Point',
          prompt: 'What ordinary moment finally forced them through the clinic door (dropping a mug, waking at 3 a.m., a coworker noticing)?',
        },
        {
          id: 'w4',
          label: 'The Silent Second After the Line',
          prompt: 'Right after the doctor says "I wish you had come sooner," what sensory detail in the room does your character fixate on?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Candid & Grounded',
        title: 'Chewing on the Left Side',
        text: 'It started two weeks before Thanksgiving as a sharp pinch in my lower right molar whenever I drank cold water. I work the early shift at a neighborhood bakery, and November is the busiest month of our year. Missing a morning meant leaving my boss short-handed with sixty pie orders on the board, so I shrugged it off.\n\nWithout really thinking about it, I rearranged my whole day around one bad tooth. I let my coffee cool to lukewarm, chewed toast carefully on the left side, and kept extra ibuprofen in my apron pocket. Every evening I told myself it felt slightly better, even when a dull throb woke me before my alarm.\n\nOn Friday morning, my cheek swelled enough that my coworker took one look at me over the flour bin and called her dentist herself. An hour later, I sat under bright overhead lights while Dr. Patel studied my X-ray. When he turned back to me, his voice stayed kind, yet serious. "I wish you had come sooner," he said quietly. "We can still save it, maybe, but we are out of easy fixes." Listening to the paper crinkle beneath my elbows, I realized how badly I had mixed up being dependable with taking care of myself.',
        craftNote: 'Traces believable human escalation through everyday workarounds (lukewarm coffee, apron ibuprofen) before landing on an honest, unforced realization.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative Tension',
        title: 'Four Days Before the Starting Line',
        text: 'When my front bike tire slid on wet maple leaves Monday evening, I popped right back up before the delivery truck behind me could even honk. My handlebars took the worst of it, or so I insisted. By Tuesday morning, a purple bruise the width of a saucer bloomed across my lower ribs, tender every time I laughed or reached for a cabinet.\n\nStill, I had trained six months for Sunday\'s half-marathon. If I walked into urgent care, someone with a clipboard might tell me to rest, and once a sentence like that is spoken aloud, you cannot pretend you never heard it. I taped an ice pack beneath my sweater, shortened my strides during a four-mile jog, and talked myself out of calling the clinic three times.\n\nThursday night, taking a deep breath felt like sliding a dry hinge across gravel. I finally dragged myself into Dr. Lin\'s office at eight the next morning, half-hoping for a neat wrap and permission to run slowly. Instead, she pressed gently along my seventh rib, paused, and wheeled back to glance at the scan on her screen. "I wish you had come sooner," she murmured, measuring her words. "You have a hairline fracture sitting right beside a bruised lung lining. No race this weekend. Not even stairs fast." Outside her window, runners were already setting up orange cones along the park loop, and my stomach dropped.',
        craftNote: 'Explores the psychology of athletic stubbornness ("once spoken aloud, you cannot pretend") and uses an exact sensory simile ("dry hinge across gravel") to heighten physical tension.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary & Uncanny',
        title: 'The Mark Behind the Left Ear',
        text: 'I first noticed it on a Sunday while pinning my hair up before calling my mother: a crescent-shaped smudge behind my left ear, slate-blue like fountain-pen ink pressed too hard into cotton paper. I scrubbed it with soap until the skin flushed pink, decided my new wool scarf had bled dye in the rain, and put it out of mind.\n\nOver the next ten days, I grew weirdly protective of my own ignorance. I wore my hair down at work. I stopped tilting the bathroom mirror to check the back of my neck. Whenever the skin tightened with a faint, dry heat, usually right after I smiled through another client meeting I hated, I told myself stress did strange things to everyone in their thirties. In hindsight, what kept me away from the clinic was not lack of time. It was a quiet dread that a stranger in a white coat would look behind my ear and ask a question I had no polite answer for.\n\nWhen the smudge finally crept past my hairline into plain sight on a Wednesday morning, I sat under the cool hum of Dr. Cho\'s magnifying lamp. The plastic chair felt slick beneath my palms. She parted my hair with two gloved fingers, leaned closer, and stayed silent long enough for the hallway footsteps outside to fade completely. When she turned off the lamp, her expression was unreadable. "How long has this been spreading?" she asked softly, before adding, "I wish you had come sooner."',
        craftNote: 'Leans lightly into psychological uncanniness without breaking realism; pairs the spreading mark with emotional avoidance so the doctor\'s final line rings with double meaning.',
      },
    ],
  },

  'c13-013': {
    id: 'c13-013',
    intro: 'A character\'s first brush with death often registers through unexpectedly small, ordinary details: shoes lined up by a front door, an untouched teacup, or the baffling fact that buses keep running on schedule. Let the quiet notice of one physical thing carry the weight instead of spelling out big speeches about mortality.',
    jaIntro: '人が初めて「死」に触れる瞬間は、壮大な言葉よりも、玄関に並んだままの靴や普段どおり走るバスの音といった、驚くほど日常的な細部を通して胸に迫ることがあります。ひとつの静かな違和感から心の変化を立ち上げてみましょう。',
    styles: ['Literary', 'Narrative', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Unfinished Ordinary Details',
          jaTheme: '取り残された日常の細部',
          items: [
            {
              term: 'eerie stillness',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A strange, noticeable quiet in a place normally filled with small sounds of life.',
              example: 'An eerie stillness hung over the back porch where the radio usually played baseball games.',
            },
            {
              term: 'half-finished',
              pos: 'adj',
              depth: 'core',
              meaning: 'Left incomplete mid-task, suggesting someone expected to return.',
              example: 'A half-finished crossword puzzle still sat open beside his reading glasses.',
            },
            {
              term: 'out of place',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Seeming strangely mismatched with the solemn mood of a moment.',
              example: 'The bright yellow delivery van idling outside the house looked absurdly out of place.',
            },
            {
              term: 'stop short',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Halt suddenly upon noticing something unexpected or sobering.',
              example: 'She stopped short at the kitchen doorway, staring at the calendar still turned to April.',
            },
            {
              term: 'linger',
              pos: 'verb',
              depth: 'core',
              meaning: 'Stay present longer than expected, like a scent, sound, or faint memory.',
              example: 'The faint smell of cedar shavings lingered in the workshop long after the door closed.',
            },
          ],
        },
        {
          theme: 'Disbelief & Suspended Time',
          jaTheme: '実感の遅れと止まった感覚',
          items: [
            {
              term: 'sink in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually become emotionally real after you first hear the facts.',
              example: 'He nodded politely when his parents told him, though the news did not sink in until bedtime.',
            },
            {
              term: 'numb',
              pos: 'adj',
              depth: 'core',
              meaning: 'Temporarily unable to feel strong emotion because of shock.',
              example: 'She felt strangely numb during the service, noticing only how tightly her new shoes pinched.',
            },
            {
              term: 'at a loss',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Unsure what to say, do, or feel in an unfamiliar emotional situation.',
              example: 'Standing beside the adults in black coats, eleven-year-old Leo felt completely at a loss.',
            },
            {
              term: 'drift through',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Move through a room or day feeling slightly detached from your surroundings.',
              example: 'All afternoon she drifted through the living room, carrying plates she forgot to set down.',
            },
          ],
        },
        {
          theme: 'Quiet Shift & Aftermath',
          jaTheme: '見え方の変化と残るもの',
          items: [
            {
              term: 'fragility',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The delicate, easily broken nature of life and ordinary routines.',
              example: 'Watching his grandfather\'s watch keep ticking taught him the strange fragility of a day.',
            },
            {
              term: 'hold onto',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Keep a memory, habit, or object close because it matters deeply.',
              example: 'After that autumn, he held onto small conversations instead of rushing past them.',
            },
            {
              term: 'raw',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Tender, exposed, and freshly sensitive, like skin after a scrape.',
              example: 'Everything outside the hospital doors looked oddly bright and raw.',
            },
            {
              term: 'carry with',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Keep an experience quietly inside you as you move forward in life.',
              example: 'It was a quiet evening, yet he carried the sound of that closing gate with him for years.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'What stayed with [character] was not [expected big moment], but [small ordinary object].',
          note: 'Anchors grief in one unforgettable physical image instead of abstract sadness.',
        },
        {
          frame: 'Outside, [ordinary world detail] went on as if nothing had happened.',
          note: 'Captures the classic disorientation of loss: private stillness set against public motion.',
        },
        {
          frame: 'Before that afternoon, [character] had always assumed [childhood certainty]; afterward, [subtle shift].',
          note: 'Frames the quiet coming-of-age shift without preaching a heavy moral.',
        },
      ],
      distinctions: [
        {
          pair: 'stillness vs. silence',
          difference: 'Silence refers only to the absence of sound; stillness includes lack of movement and carries an atmospheric weight you can feel in a room.',
        },
        {
          pair: 'numb vs. indifferent',
          difference: 'Indifferent means you genuinely do not care; numb means shock has temporarily muted feelings that are actually very deep.',
        },
      ],
    },
    worksheet: {
      archetype: 'Fiction Scene & Dramatic Tension',
      jaArchetype: 'フィクションの場面とドラマの緊張',
      steps: [
        {
          id: 'w1',
          label: 'Who Experiences the Loss (and Their Age)',
          prompt: 'Choose your character (a child, teenager, or young adult) and who or what has died (a neighbor, grandparent, stray animal, or patient).',
        },
        {
          id: 'w2',
          label: 'One Unfinished Object',
          prompt: 'Pick one ordinary thing left behind (muddy garden gloves, a half-read book, an empty leash) that makes the absence suddenly real.',
        },
        {
          id: 'w3',
          label: 'The Strange Contrast of Normal Life',
          prompt: 'What everyday sound or sight keeps going right outside (a lawnmower, cafeteria chatter, rain on a bus shelter) while the character feels suspended?',
        },
        {
          id: 'w4',
          label: 'How Their Gaze Changes',
          prompt: 'Without writing a big speech, show one small thing your character notices or does differently afterward.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Reflective',
        title: 'The Gloves on the Porch Rail',
        text: 'Sam was nine when his next-door neighbor, Mr. Sato, died overnight in his sleep. At breakfast, Sam\'s mother spoke softly and offered him extra toast, as if warm butter could make the word easier to hold. Sam nodded and finished his juice. He understood what death meant from cartoons and history class, so at first he felt oddly calm, even a little guilty for not crying.\n\nIt did not sink in until he walked into the backyard after school. Normally, Mr. Sato was already out by the tomatoes in his wide straw hat, ready to toss a cherry tomato over the fence if Sam caught it one-handed. That afternoon, an eerie stillness sat over the garden. Nobody had refilled the wooden birdfeeder, and two muddy cotton gardening gloves rested neatly side by side on the porch rail, still curved slightly in the shape of Mr. Sato\'s fingers.\n\nSam stood by the fence for a long time watching a sparrow hop onto the empty feeder and fly off again. That evening, before his mother asked, he helped set the dinner table carefully and lingered a few extra minutes talking with his dad about work. For the first time, Sam understood that people did not always stay simply because they had been there yesterday.',
        craftNote: 'Captures a child\'s delayed realization honestly; the gloves curved in the shape of fingers carry the entire emotional weight cleanly and accessibly.',
      },
      {
        depth: 'Developing',
        angle: 'Sensory & Descriptive',
        title: 'What Everyone\'s Shoes Looked Like',
        text: 'At fourteen, Hannah thought a funeral home would feel dark and dramatic, like an old movie. Instead, it smelled faintly of lemon furniture polish and damp wool coats, and the carpet was a quiet, dusty rose. Standing near the folding chairs after her grandmother\'s service, she felt too numb to cry, so her eyes drifted downward.\n\nShe noticed shoes. Her uncle wore polished loafers with a fresh scuff across the toe, as if he had rushed out of his driveway. Her younger cousin kept tapping bright white sneakers that looked glaringly out of place beneath dark dress pants. Near the doorway, two older women she did not recognize whispered about parking validation and passed a tissue back and forth with practiced ease.\n\nOutside the tall narrow window, a city bus hissed to a stop, let three shoppers climb aboard, and pulled smoothly back into traffic. Hannah stopped short by the coffee urn, stunned by how casually the street kept moving. Walking back to her parents\' car later, she slipped her cold hand into her mother\'s coat pocket without speaking. Her mother\'s fingers were warmer than she expected, and Hannah held onto them all the way across the wet parking lot.',
        craftNote: 'Uses downward sensory focus (shoes, carpet, a passing city bus) to convey shock far more persuasively than describing tears, closing on a subtle physical gesture of comfort.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'After the Last Appointment',
        text: 'Three months into her job as a veterinary assistant, Maya thought she had prepared herself. She knew the chart abbreviations, where to stack the folded fleece blankets, and how to lower the exam-room dimmer switch half a notch so the light felt less clinical. None of it prepared her for how abruptly weight changes when breath leaves a body.\n\nThe spaniel was sixteen, gray-muzzled, and smelled of old wool and rain. His owner, a retired postman who had carried him inside like a sleeping child, kept one large freckled thumb resting gently behind the dog\'s ear while the vet spoke in a low, steady voice. Maya held the front paw. One second there was a faint, stubborn pulse under her fingertips; the next, only soft fur cooling slowly against stainless steel.\n\nShe stayed twenty minutes past her shift to wipe down the counter and rinse two ceramic water bowls. Stepping out into the November drizzle, the street felt sharply raw, almost too loud. Brake lights smeared red across the wet asphalt; a bakery worker slammed a metal shutter down and laughed at something on his phone. Maya walked three extra blocks past her bus stop just to feel cold air filling her lungs, startlingly aware of the fierce, ordinary heat of everything still moving around her.',
        craftNote: 'Grounds a first encounter with mortality in exact tactile craft ("how abruptly weight changes") and lets the closing walk through rainy city life reveal transformation through heightened sensory awareness.',
      },
    ],
  },

  'c13-016': {
    id: 'c13-016',
    intro: 'Dual point of view is one of fiction\'s sharpest laboratories: the exact same three seconds of screeching tires can feel like pure catastrophe in one car and absurd interruption in the other. Let each narrator\'s voice, worries, and blind spots color what they notice before either driver even opens their door.',
    jaIntro: '同じ追突事故の3秒間でも、運転席ごとに見える世界と抱えている事情はまるで違います。ふたりの語り口や視線の癖、互いへの思い込みを対比させることで、視点の力を鮮やかに体感してみましょう。',
    styles: ['Narrative', 'Humorous', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'The Split Second of Impact',
          jaTheme: '衝突の瞬間と身体の反応',
          items: [
            {
              term: 'slam on the brakes',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Press a car\'s brake pedal suddenly and as hard as possible.',
              example: 'By the time he slammed on the brakes, the wet asphalt offered almost no grip.',
            },
            {
              term: 'jolt',
              pos: 'noun',
              depth: 'core',
              meaning: 'A sudden, rough push or shake that knocks you off balance.',
              example: 'A sharp jolt threw the grocery bags forward against the dashboard.',
            },
            {
              term: 'screech',
              pos: 'verb',
              depth: 'core',
              meaning: 'Make a high, harsh scraping or skidding sound, like tires on pavement.',
              example: 'Tires screeched behind us half a second before the bumper shuddered.',
            },
            {
              term: 'crumple',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Bend, fold, or crush inward under sudden force.',
              example: 'He dreaded stepping out to see how badly the front hood had crumpled.',
            },
            {
              term: 'snap forward',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Lurch sharply ahead before a seatbelt catches you.',
              example: 'My shoulder snapped forward against the strap as the brake lights flared.',
            },
          ],
        },
        {
          theme: 'Instant Blame & Defensive Instincts',
          jaTheme: 'とっさの決めつけと身構え',
          items: [
            {
              term: 'jump to conclusions',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Form a hasty judgment before knowing the actual facts.',
              example: 'Seeing the sleek silver hood in her rearview mirror, she immediately jumped to conclusions.',
            },
            {
              term: 'brace oneself',
              pos: 'verb',
              depth: 'core',
              meaning: 'Prepare physically or emotionally for an unpleasant shock or confrontation.',
              example: 'I unbuckled slowly and braced myself for someone stepping out ready to yell.',
            },
            {
              term: 'flare up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Rise suddenly in heat, anger, or panic.',
              example: 'Embarrassment flared up faster than anger when he spotted the scratch on his uncle\'s bumper.',
            },
            {
              term: 'size up',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Look someone over quickly to judge their mood, status, or intentions.',
              example: 'Both drivers stood beside the curb for a second, sizing each other up in the rain.',
            },
            {
              term: 'blurt out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Say something hastily before thinking through how it sounds.',
              example: 'He meant to ask if everyone was hurt, yet blurted out an excuse about the yellow light instead.',
            },
          ],
        },
        {
          theme: 'The Shift Across Perspectives',
          jaTheme: '視点を変えて見える背景',
          items: [
            {
              term: 'tunnel vision',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Narrow focus on one immediate worry that hides everything around you.',
              example: 'Late for a client pitch, he had been driving with total tunnel vision since the highway exit.',
            },
            {
              term: 'catch one\'s breath',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Pause briefly to recover calm after shock or adrenaline.',
              example: 'She gripped the steering wheel for five seconds just to catch her breath.',
            },
            {
              term: 'double-take',
              pos: 'noun',
              depth: 'core',
              meaning: 'A surprised second look when reality contradicts what you expected to see.',
              example: 'The teenager in the back seat did a double-take when the sports-car driver turned out to be crying.',
            },
            {
              term: 'soften',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Become less rigid, angry, or guarded upon seeing another person\'s vulnerability.',
              example: 'Her posture softened the moment she saw the trembling hands holding his insurance card.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'From behind [his/her] wheel, [the other car] looked like [stereotype or assumption].',
          note: 'Highlights how each character misreads the stranger before they speak.',
        },
        {
          frame: 'The first thing [he/she] checked was not [expected worry], but [revealing personal object].',
          note: 'Instantly reveals a character\'s priorities through one sharp physical beat.',
        },
        {
          frame: 'When the other door finally swung open, [character] expected [cliche], not [human surprise].',
          note: 'Creates a satisfying bridge tying the two halves of the scene together.',
        },
      ],
      distinctions: [
        {
          pair: 'glance vs. glare',
          difference: 'A glance is a quick, neutral or nervous look; a glare is a fixed, hostile stare meant to signal blame or anger.',
        },
        {
          pair: 'flustered vs. furious',
          difference: 'Flustered describes rattled confusion and embarrassment (fumbling with papers, talking too fast); furious describes sharp, focused anger.',
        },
      ],
    },
    worksheet: {
      archetype: 'Fiction Scene & Dramatic Tension',
      jaArchetype: 'フィクションの場面とドラマの緊張',
      steps: [
        {
          id: 'w1',
          label: 'POV 1: Who Drives the Sports Car (and What Distracted Them)?',
          prompt: 'Subvert or sharpen the stereotype: is the driver arrogant, borrowing a relative\'s car, exhausted from a shift, or trying to impress someone?',
        },
        {
          id: 'w2',
          label: 'POV 2: Who Rides in the Minivan (and What Is Inside)?',
          prompt: 'Pick one fragile, noisy, or hilarious cargo item inside the minivan (a frosting-covered cake, choir singers, a sleeping toddler, a cello).',
        },
        {
          id: 'w3',
          label: 'One Shared Anchor Detail',
          prompt: 'Choose one concrete moment (a horn honk, a flashing yellow light, an object rolling onto the street) that appears in both halves from opposite angles.',
        },
        {
          id: 'w4',
          label: 'The Moment the Doors Open',
          prompt: 'Decide how the face-to-face encounter surprises both people once they step out onto the asphalt.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Narrative',
        title: 'Borrowing Uncle Ray\'s Coupe',
        text: 'Part 1: The Sports Car\nUncle Ray had given me exactly one rule when he lent me his red coupe for my job interview: "Do not scratch it." Ten minutes from downtown, my phone slid off the passenger seat onto the floor mat. I reached down for half a second, heard tires screech, and looked up just as the light ahead turned red. I slammed on the brakes, felt a sickening jolt, and stared at the silver minivan\'s tailgate inches from Uncle Ray\'s hood. My hands shook so hard I could barely unbuckle. Whoever stepped out of that van was going to destroy me.\n\nPart 2: The Minivan\nMy four-year-old, Ben, had finally fallen asleep in his car seat, and a lopsided dinosaur birthday cake sat balanced on the passenger floor when something thumped hard into our rear bumper. The car lurched forward, my shoulder snapped against the strap, and the cake box slid cleanly against the glove compartment. Amazingly, Ben did not even stir. Bracing myself for an angry guy in sunglasses yelling about his luxury paint job, I stepped out into the crosswalk. Instead, a pale kid in a slightly oversized suit climbed out looking ready to faint. "Is everyone okay?" he blurted out, staring past me at the cake frosting smeared on the box lid. "My uncle is going to kill me." Looking at his crooked tie, my anger vanished. "We are fine," I told him, checking the tiny dent. "Just breathe. And maybe help me straighten the dinosaur."',
        craftNote: 'Uses parallel beats (the red light, bracing for anger, the cake) so the shift in perspective immediately flips the reader\'s assumptions with warmth and clarity.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Matte Black Meets the Choir Van',
        text: 'Part 1: The Sports Car\nNobody stops at a fresh yellow light on Oak Avenue. Nobody except a dusty beige minivan with a stick-figure family decal spanning the whole back window. I was six minutes late to show a penthouse condo, nursing a double espresso between my knees, when the minivan braked cleanly at the stripe like a saint. My leased coupe slid three glorious feet on damp leaves and kissed their hitch with a crisp metallic crunch. Espresso leaped onto my cuffs. Fantastic. I opened my door preparing my calmest, most reasonable voice to deal with a panicked suburban parent.\n\nPart 2: The Minivan\n"Well, that woke up my knees," Helen announced from the middle row as the van gave a brisk little jolt. Beside me, Marjorie checked her sheet music before checking her seatbelt. Our 2011 Odyssey already bore two dents from church bake sales and one mysterious scrape from a shopping cart, so a slight bump at Fifth and Oak barely registered. What did irritate me was my iced peach tea tipping straight into my purse. I clicked on the hazard lights, stepped out, and sized up the frazzled man dabbing brown spots off a very expensive beige jacket. "Are you hurt, sweetheart?" I asked. He blinked, looking from my purple choir cardigan to the three seventy-year-old women waving politely through the tinted sliding door. "You... did not run the yellow," he stammered. "Of course not," I said brightly, pulling a notepad from my damp bag. "We have alto rehearsal, not a fire. Now come grab a napkin before that coffee sets."',
        craftNote: 'Contrasts voice sharply through rhythm and diction: the realtor\'s clipped, caffeine-fueled urgency versus the grandmother\'s unbothered, dryly comedic poise.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary & Empathetic',
        title: 'Both Sides of the Hazard Lights',
        text: 'Part 1: The Sports Car\nAfter twenty-eight hours on surgical rotation, traffic lights stop feeling like rules and start looking like small colored marbles floating in dark water. I had bought the dark blue roadster during my first year as an attending, back when I still believed speed could outrun exhaustion. At the corner of Pine, my foot found the brake a fraction too late. The jolt was modest, hardly loud, yet the hollow thud against the minivan\'s bumper cracked whatever thin shell had held me together since losing a patient at four in the morning. I sat staring at my own knuckles on the leather wheel, unable to stop them from trembling, fully aware of what I looked like from the outside: impatient, careless, insulated by money.\n\nPart 2: The Minivan\nFrom the minivan\'s third row, sixteen-year-old Tessa watched the low blue hood come up too fast in the rain-streaked back glass. When the bump hit, her father swore under his breath, already rehearsing his speech as he switched on the blinkers. "Watch," he muttered, unbuckling. "Always the flashy ones texting."\n\nTessa watched through the windshield as the sports car\'s door swung open. No sunglasses, no shouted excuse. A tired woman in wrinkled green hospital scrubs stepped onto the wet pavement, holding her registration with both hands because one alone was shaking too badly. She asked twice if the kids in the back were unhurt before even glancing at her bent fender. Out by the curb, Tessa saw her father\'s rigid shoulders drop an inch as he reached into our open door for the spare umbrella. Looking at the two strangers standing under one plaid canopy in the drizzle, Tessa realized how quickly we invent villains out of metal and paint.',
        craftNote: 'Subverts class and traffic cliches cleanly; uses a quiet teenage observer in the second half to register the subtle softening of adult judgment without spelling out a lecture.',
      },
    ],
  },

  'c13-017': {
    id: 'c13-017',
    intro: 'Great story openings often begin inside an ordinary habit that tilts two degrees off normal. Start with the exact tactile feel of the first thing your hand reaches for at dawn (glasses, a mug, a phone, a shoe, a house key), then introduce one small detail that makes the morning impossible to leave as usual.',
    jaIntro: '引き込まれる物語の冒頭は、ありふれた朝の習慣がほんの少しだけズレた瞬間から始まることがあります。眼鏡、マグカップ、スマホ、鍵など、手が最初に触れるモノの質感から入り、普段と違う小さな違和感を仕込んでみましょう。',
    styles: ['Narrative', 'Descriptive', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Half-Awake Hands & Muscle Memory',
          jaTheme: '目覚めの手触りと無意識の習慣',
          items: [
            {
              term: 'grope for',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Reach blindly with your hand before your eyes have fully adjusted.',
              example: 'Before my eyes were even open, my right hand groped for my glasses on the nightstand.',
            },
            {
              term: 'muscle memory',
              pos: 'noun',
              depth: 'core',
              meaning: 'Automatic physical familiarity built by repeating a small motion hundreds of times.',
              example: 'Pure muscle memory guided my thumb straight to the chipped edge of the coffee mug.',
            },
            {
              term: 'familiar weight',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The recognizable heaviness of an object you hold almost every day.',
              example: 'The brass kettle lacked its familiar weight, yet something light rattled inside when I lifted it.',
            },
            {
              term: 'cool to the touch',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Feeling noticeably cold or crisp against warm waking skin.',
              example: 'The steel doorknob felt unusually cool to the touch, as if the hallway window stood open.',
            },
            {
              term: 'blink awake',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Gradually clear sleep from your eyes and register the room around you.',
              example: 'I blinked awake, expecting pale ceiling light, and saw a folded envelope balanced on my pillow.',
            },
          ],
        },
        {
          theme: 'The Small Crack in Routine',
          jaTheme: '日常に入った小さなひび',
          items: [
            {
              term: 'off-kilter',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Slightly unbalanced, out of alignment, or subtly wrong.',
              example: 'Nothing was broken, yet the neat angle of the chair felt faintly off-kilter.',
            },
            {
              term: 'do a double-take',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Look once casually, then jerk your eyes back in sudden surprise.',
              example: 'I set my phone down to stretch, then did a double-take at the timestamp on the draft.',
            },
            {
              term: 'catch one\'s eye',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Draw your attention suddenly because something looks unusual.',
              example: 'A smear of red clay along the rim of my sneakers caught my eye immediately.',
            },
            {
              term: 'freeze',
              pos: 'verb',
              depth: 'core',
              meaning: 'Stop moving completely in a rush of shock, focus, or unease.',
              example: 'My fingers froze halfway to the light switch when the kettle lid clicked by itself.',
            },
          ],
        },
        {
          theme: 'Momentum & Pulling the Reader In',
          jaTheme: '物語が動き出す気配',
          items: [
            {
              term: 'turn over in one\'s hands',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Inspect a small object slowly from every side while thinking.',
              example: 'I turned the tarnished brass key over in my hands, trying to recognize the tiny stamped crest.',
            },
            {
              term: 'unravel',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Slowly come undone or reveal a hidden sequence piece by piece.',
              example: 'One misplaced hair clip was enough to make the whole tidy alibi begin to unravel.',
            },
            {
              term: 'set in motion',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Trigger a chain of events that cannot easily be paused.',
              example: 'Picking up that wrong umbrella from the hallway stand set the whole afternoon in motion.',
            },
            {
              term: 'trace',
              pos: 'verb',
              depth: 'core',
              meaning: 'Follow a line, groove, or clue lightly with your fingers or mind.',
              example: 'She traced the unfamiliar initials scratched lightly into the silver watch back.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Every morning at [time], I reach for [object] without looking; this morning, [tiny unexpected difference].',
          note: 'Establishes normal baseline and breaks it within a single crisp opening sentence.',
        },
        {
          frame: 'At first I blamed [rational explanation], until I noticed [second detail that rules it out].',
          note: 'Locks the reader into curiosity by closing off the easy dismissal.',
        },
        {
          frame: 'Still barefoot in the [room], I [small investigative action].',
          note: 'Keeps the opening physically grounded in the vulnerable half-awake texture of morning.',
        },
      ],
      distinctions: [
        {
          pair: 'notice vs. spot',
          difference: 'Notice implies gradually registering a subtle shift or mood; spot implies catching sight of a specific, sharp visual clue quickly.',
        },
        {
          pair: 'odd vs. ominous',
          difference: 'Odd signals mild curiosity or playful mystery; ominous carries a heavier sense of threat or approaching trouble.',
        },
      ],
    },
    worksheet: {
      archetype: 'Fiction Scene & Dramatic Tension',
      jaArchetype: 'フィクションの場面とドラマの緊張',
      steps: [
        {
          id: 'w1',
          label: 'Your First Morning Object',
          prompt: 'Name the exact object your narrator touches first (glasses, phone, watch, kettle, slippers, house key) and two physical details about how it normally feels.',
        },
        {
          id: 'w2',
          label: 'The Tiny Disruption',
          prompt: 'What single thing is wrong or surprising about it today (a rattle inside, a smudge of dirt, a missing scratch, an extra message)?',
        },
        {
          id: 'w3',
          label: 'The Rejected Explanation',
          prompt: 'What sensible excuse does your narrator try first before realizing it cannot explain what they are holding?',
        },
        {
          id: 'w4',
          label: 'The First Step Into the Story',
          prompt: 'What small choice right before breakfast launches the rest of the plot?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Narrative',
        title: 'Between the Lenses',
        text: 'Every morning at six-thirty, before my feet even touch the floor, I grope for my glasses on the narrow oak nightstand. Without them, my bedroom is just soft gray blocks of window and dresser. That Thursday, my fingers brushed the plastic frames as usual, only to bump something crisp and papery folded right across the bridge.\n\nI blinked awake, slid the glasses onto my nose, and stared at what had fallen into my palm: a miniature paper crane no wider than a quarter, folded from a pale green subway receipt. I live alone on the third floor. My deadbolt was still turned horizontally from the night before, and the latch on my single bedroom window had been painted shut two summers ago.\n\nAt first I blamed myself, wondering if I had folded it half-asleep after a late train ride. Then I turned the crane over in my hands and spotted three tiny words inked neatly along the inside of one wing: "Check the radiator." Still barefoot in my oversized T-shirt, I knelt beside the cold iron ribs under the window and looked into the dusty gap behind it.',
        craftNote: 'Hooks the reader immediately by violating a private routine; moves smoothly from tactile waking detail to a sharp narrative question.',
      },
      {
        depth: 'Developing',
        angle: 'Suspenseful',
        title: 'Draft Saved at 3:41 a.m.',
        text: 'My phone is always the first thing I pick up, mostly to silence the buzzing alarm before it wakes my dog. On Tuesday, the glass felt cool to the touch, and the alarm never went off because the screen was already open to my Notes app.\n\nI sat up squinting against the blue glare. A fresh note sat at the top of the list, timestamped 3:41 a.m. It contained six words typed with none of my usual typos: "Do not answer the blue van."\n\nMy first instinct was to laugh it off as a strange pocket-dial or half-asleep dream note, until I checked my bedroom hallway. My winter boots, which I always leave lined against the closet, stood beside the front door with wet pine needles clinging to the rubber soles. I do not live near pine trees. My dog, usually eager for breakfast, was sitting completely still by the parlor curtains, staring down into the quiet street. Before I could even put the kettle on, an engine idled low outside the hedge, and a faint reflection of cobalt blue slid across my ceiling.',
        craftNote: 'Stacks two small, undeniable physical clues (the timestamped note and pine needles on boots) so the mundane morning tilts effortlessly into thriller territory.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary & Atmospheric',
        title: 'The Kettle From the Rented House',
        text: 'In the coastal cottage I had rented for three quiet weeks to finish translating a stubborn novel, mornings began with the chipped blue enamel kettle. Pure muscle memory guided my left hand to its curved handle while dawn still pooled gray across the floorboards. Only when I lifted it toward the sink did I pause. The kettle was empty, yet as it tilted, something small and metallic slid along the dry bottom with a bright, dry click.\n\nI pried off the tight lid and shook it gently over my open palm. Out dropped a brass room key, rubbed smooth at the bow and stamped with the number 14. The cottage had three rooms total, none of them numbered, and my landlord lived two hours inland in Providence. I stood by the cold tap turning the key over in my hands, feeling the odd chill of a detail that belonged to another century.\n\nOn the narrow tag wired to its ring, faded pencil letters remained barely legible beneath a smudge of thumb oil: "North Boathouse - High Tide Only." Beyond the kitchen glass, mist was already lifting off the tidal flats, exposing a narrow strip of wet stone path I had sworn was underwater yesterday afternoon.',
        craftNote: 'Builds rich atmospheric mystery through sensory economy (the dry metallic click, pencil under thumb oil) while setting up a landscape that feels immediately alive.',
      },
    ],
  },

  'x12-001': {
    id: 'x12-001',
    intro: 'Real people rarely announce their deepest grievances in neat speeches; instead, they argue with surgical politeness over dish towels, garlic, or who ordered the sparkling water. Let the mundane chore occupy the spoken lines while pauses, overly careful courtesy, and tiny physical actions reveal the true fault line underneath.',
    jaIntro: '現実の人間関係では、本当の不満がそのまま言葉にされることは案外少なく、皿の分け方や料理の手順をめぐる丁寧すぎる会話の奥に隠れることがあります。表面の作業と行間の本音のズレを味わうシーンを書いてみましょう。',
    styles: ['Literary', 'Narrative', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Polite Surface & Careful Deflection',
          jaTheme: '礼儀正しい表面と話題の回避',
          items: [
            {
              term: 'keep it civil',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Maintain polite, calm manners even when strong resentment sits underneath.',
              example: 'Both of them seemed determined to keep it civil while clearing out the hall closet.',
            },
            {
              term: 'skirt around',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Carefully avoid mentioning the real sensitive topic during a conversation.',
              example: 'For twenty minutes they skirted around the transfer letter sitting on the hallway bench.',
            },
            {
              term: 'clipped',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Short, crisp, and slightly tight in tone, signaling controlled irritation.',
              example: '"Fine by me," she answered in a clipped voice, never looking up from the tape gun.',
            },
            {
              term: 'overly polite',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Noticeably more formal or courteous than two close people normally are.',
              example: 'When siblings turn overly polite, everyone in the kitchen knows an argument is overdue.',
            },
            {
              term: 'change the subject',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Steer a conversation quickly toward a safer, neutral topic.',
              example: 'He changed the subject to garlic bread the second she mentioned next winter.',
            },
          ],
        },
        {
          theme: 'Micro-Gestures & Controlled Body Language',
          jaTheme: '所作に出るこわばりと視線',
          items: [
            {
              term: 'tight smile',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A brief, strained smile that signals courtesy rather than warmth.',
              example: 'She offered a tight smile and slid the receipt closer to the center of the table.',
            },
            {
              term: 'set down carefully',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Place an object down with exaggerated gentleness to keep anger from showing.',
              example: 'He set the chef\'s knife down carefully beside the cutting board before answering.',
            },
            {
              term: 'avoid eye contact',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Keep your gaze fixed on an object or task to dodge emotional scrutiny.',
              example: 'Both of them avoided eye contact by studying the bubble wrap with intense focus.',
            },
            {
              term: 'hesitate',
              pos: 'verb',
              depth: 'core',
              meaning: 'Pause slightly before speaking or acting, betraying inner second thoughts.',
              example: 'Her hand hesitated over the blue stoneware mugs before she wrapped them in newspaper.',
            },
          ],
        },
        {
          theme: 'Subtext Leaking Through',
          jaTheme: '行間からにじみ出る本音',
          items: [
            {
              term: 'leave unsaid',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Deliberately omit a crucial truth that both speakers are fully aware of.',
              example: 'Everything they left unsaid grew louder with every strip of packing tape.',
            },
            {
              term: 'loaded',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Carrying hidden accusation, history, or emotional weight beneath plain words.',
              example: '"You always do travel light," she said, the compliment suddenly sounding loaded.',
            },
            {
              term: 'hang in the air',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Linger noticeably in the silence after a revealing remark.',
              example: 'His apology for forgetting the soup ladle hung in the air far heavier than a spoon deserved.',
            },
            {
              term: 'thinly veiled',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Barely disguised under polite phrasing.',
              example: 'Her praise for his "sudden independence" was thinly veiled frustration.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: '"[Polite question about the chore]?" [speaker] asked, [quiet physical action showing tension].',
          note: 'Pairs bland dialogue with telling stage business so subtext stays visual.',
        },
        {
          frame: '"You take [ordinary object]," [he/she] said. "[Phrase with double meaning about the relationship]."',
          note: 'Lets one mundane item stand in quietly for the larger unspoken fracture.',
        },
        {
          frame: 'Neither of them mentioned [real conflict]; instead, they spent three minutes debating [trivial detail].',
          note: 'Calls gentle attention to the avoidance without explaining every feeling.',
        },
      ],
      distinctions: [
        {
          pair: 'mutter vs. murmur',
          difference: 'Mutter carries quiet irritation, complaint, or defensiveness under one\'s breath; murmur sounds softer, calmer, or more intimate.',
        },
        {
          pair: 'polite vs. cordial',
          difference: 'Polite covers basic courteous manners (and can feel icy between intimates); cordial implies genuine, if slightly formal, warmth.',
        },
      ],
    },
    worksheet: {
      archetype: 'Fiction Scene & Dramatic Tension',
      jaArchetype: 'フィクションの場面とドラマの緊張',
      steps: [
        {
          id: 'w1',
          label: 'The Two Speakers & the Forbidden Subject',
          prompt: 'Name the relationship (roommates, siblings, ex-partners, longtime friends) and the one real conflict neither person is allowed to mention directly.',
        },
        {
          id: 'w2',
          label: 'The Physical Chore',
          prompt: 'Pick a hands-busy task (packing kitchenware, chopping carrots, folding a tent, dividing a bill) that gives both characters props to hold and look at.',
        },
        {
          id: 'w3',
          label: 'One Loaded Line',
          prompt: 'Draft a single polite sentence about the chore that secretly refers to the real grievance ("You always pack faster when you are ready to leave").',
        },
        {
          id: 'w4',
          label: 'The Unresolved Final Beat',
          prompt: 'End the scene on a small action rather than a neat confession so the tension lingers naturally.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Who Keeps the Skillet',
        text: '"Do you want the cast-iron pan?" Maya asked, holding it out with both hands as if it might burn her.\n\n"No, you take it," Tessa said smoothly. She folded another sheet of newsprint around a coffee mug. "You actually know how to season it. I would just ruin it in a week."\n\n"Are you sure? We bought it together at that flea market in June." Maya hesitated, still holding the heavy pan over the cardboard box.\n\n"Definitely. Besides, it is heavy. No sense hauling extra weight across three states." Tessa taped the flap shut with one loud rip. Neither of them mentioned that Maya had accepted the Seattle job two weeks before telling her, or that Tessa had only learned about the moving van from the landlord\'s email.\n\n"Well, thank you," Maya said softly, setting the skillet into her own crate. "Do you need the extra tape? I bought two rolls."\n\n"I am fine," Tessa said with a tight smile, reaching for the broom. "I have plenty of time to finish packing my side."',
        craftNote: 'Uses clear everyday dialogue where the real betrayal surfaces only through tiny slips ("extra weight across three states", "plenty of time") rather than loud shouting.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative Tension',
        title: 'Cutting Carrots for Sunday',
        text: '"Those slices are a little thick, Owen," Claire said, keeping her voice bright as she stirred the broth. "They will take forever to soften."\n\nOwen paused with the paring knife mid-air, then set it down carefully beside the wooden board. "I can cut them thinner. Sorry. I am out of practice in this kitchen."\n\n"Well, you are not here very often anymore," Claire murmured, reaching over him for the salt cellar without quite making eye contact. "Not that anyone expects you to drive three hours every weekend."\n\n"I offered to split the weekday appointments," he said evenly, picking up the next carrot. "You said it was simpler if one person kept track of the folders."\n\n"It is simpler," Claire answered, perhaps a shade too quickly. She adjusted the burner flame down half an inch. "Somebody has to remember which pills Mom takes with food and which ones make her dizzy. Here, hand me the celery. No, the inner stalks. The outer ones are stringy."\n\nOwen passed the stalks across the counter. Their fingers did not touch. Overhead, the kitchen clock ticked through an awkward pause while the soup began to simmer. "Smells good," he offered at last. "Just like hers."\n\n"Almost," Claire said, tasting a spoonful and adding another pinch of thyme. "It always takes longer than people think."',
        craftNote: 'Weaves caregiver resentment directly into cooking instructions ("out of practice", "always takes longer than people think"), using concrete kitchen props to pace every emotional beat.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Itemizing the Check',
        text: 'The waiter left the leather folder halfway between their water glasses, and for three polite seconds neither Daniel nor Priya reached for it. Earlier that morning, at a bare conference table four blocks away, they had signed six pages without raising their voices once. Lunch had been Daniel\'s idea, an attempt to prove two sensible adults could end nine years without theater.\n\n"Let me get this," Daniel said, opening the folder cleanly.\n\n"No, let\'s split it," Priya said, already pulling her reading glasses from her coat. "I had the trout and the sparkling water. You only had the sandwich."\n\n"Priya, it is a four-dollar difference."\n\n"Still. I prefer to keep things square." She angled the paper slip toward the window light, running her neat thumbnail down the printed numbers. "Plus the pot of mint tea was mine. Though you did have half a cup."\n\nDaniel leaned back, folding his linen napkin into an exact square. "You really are keeping track down to half a cup of tea?"\n\nShe looked up then, her expression impeccably calm, almost cordial. "Funny," she said softly, sliding two crisp twenties onto the tray. "I used to be terrible at keeping track. Look how quickly people learn."\n\nHe stared at the folded bills, then reached for his wallet and placed a twenty beside hers. Neither of them touched the two mint candies resting at the edge of the dish.',
        craftNote: 'Constructs piercing subtext around meticulous courtesy; the debate over half a cup of tea quietly encapsulates nine years of unbalanced emotional labor, closing on an unspoken image.',
      },
    ],
  },

  'x12-002': {
    id: 'x12-002',
    intro: 'Starting in mid-sentence drops the reader directly into an existing pulse of tension. Let the public setting (a coffee counter, a train platform, a laundromat) press against the private urgency of the speakers, using interruptions, dropped gazes, and small gestures to reveal why that one line matters.',
    jaIntro: '会話の途中から物語を始めると、読者は一瞬でその場の緊張に引き込まれます。カフェや駅のホーム、コインランドリーなどの公共空間を舞台に、沈黙や遮り、指先のしぐさで「何が懸かっているのか」を浮かび上がらせてみましょう。',
    styles: ['Narrative', 'Conversational', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Overhearing in a Public Space',
          jaTheme: '雑踏の中で拾う言葉の断片',
          items: [
            {
              term: 'drift over',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Carry lightly across a room or crowd into someone else\'s earshot.',
              example: 'Between the hiss of the espresso machine, her final sentence drifted over the wooden partition.',
            },
            {
              term: 'lower one\'s voice',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Drop suddenly to a quieter volume so strangers cannot hear.',
              example: 'Spotting the waitress approaching, both men lowered their voices immediately.',
            },
            {
              term: 'catch a fragment',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Hear only a brief, incomplete strip of someone else\'s conversation.',
              example: 'I only caught a fragment before the express train roared past the far track.',
            },
            {
              term: 'pretend not to listen',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Keep your eyes fixed on a book or phone while concentrating on nearby speakers.',
              example: 'Three commuters near the bench pretended not to listen while reading the same weather forecast.',
            },
            {
              term: 'lean in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Move closer across a table to signal secrecy or urgency.',
              example: 'He leaned in until his sleeves nearly brushed the salt shaker.',
            },
          ],
        },
        {
          theme: 'Pauses, Interruptions & Nerves',
          jaTheme: '間・遮り・落ち着かない仕草',
          items: [
            {
              term: 'cut off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Interrupt someone before they can finish their sentence.',
              example: 'She cut him off with a sharp shake of her head before he could say the address.',
            },
            {
              term: 'trail off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually lose volume and stop speaking mid-thought.',
              example: 'His voice trailed off as he noticed the folded ticket sticking out of her pocket.',
            },
            {
              term: 'fidget with',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Twist, tear, or tap a small object repeatedly out of nervousness.',
              example: 'All through the explanation, she fidgeted with the cardboard coffee sleeve until it tore.',
            },
            {
              term: 'hold a beat',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Pause deliberately for one tense second before answering.',
              example: 'He held a beat, weighing whether to tell her the truth right there by the dryer.',
            },
            {
              term: 'hushed',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Quiet, low, and tense in tone, as if avoiding public attention.',
              example: 'They carried on the entire dispute in hushed tones over two untouched scones.',
            },
          ],
        },
        {
          theme: 'Revealing the Stakes',
          jaTheme: '背後に見える切迫感',
          items: [
            {
              term: 'exchange a look',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Share a quick silent glance carrying mutual understanding or alarm.',
              example: 'The two sisters exchanged a look the instant the departure bell chimed.',
            },
            {
              term: 'tense up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Stiffen physically when something threatening or sensitive comes up.',
              example: 'His shoulders tensed up the moment a gray coat passed the cafe window.',
            },
            {
              term: 'give away',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Accidentally reveal a secret feeling or fact through a small slip.',
              example: 'Her calm voice sounded rehearsed, yet the tremor in her spoon gave her away.',
            },
            {
              term: 'read between the lines',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Sense the real urgency hidden underneath guarded phrasing.',
              example: 'Even without knowing their names, I could read between the lines of that quiet warning.',
            },
            {
              term: 'eavesdrop',
              pos: 'verb',
              depth: 'core',
              meaning: 'Listen quietly to a nearby conversation you were not meant to hear.',
              example: 'I had no intention to eavesdrop until the word "piano" floated over the booth divider.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: '"[Intriguing opening sentence]." [Interruption from public environment], and [telling physical gesture].',
          note: 'Anchors the hook immediately inside a vivid, breathing physical location.',
        },
        {
          frame: '"I never said-" / "You did not have to," [speaker] cut in, [action with everyday prop].',
          note: 'Uses clean interruption and hand business to accelerate tension without melodrama.',
        },
        {
          frame: 'When [public distraction] passed, neither of them went back to [casual topic].',
          note: 'Shows how real stakes quietly take over the scene after a brief interruption.',
        },
      ],
      distinctions: [
        {
          pair: 'whisper vs. hiss',
          difference: 'Whisper signals secrecy, tenderness, or quiet politeness; hiss signals urgent warning, sharp anger, or suppressed panic through clenched teeth.',
        },
        {
          pair: 'glance vs. peer',
          difference: 'Glance is swift and light; peer suggests leaning forward and looking closely with curiosity, caution, or poor light.',
        },
      ],
    },
    worksheet: {
      archetype: 'Fiction Scene & Dramatic Tension',
      jaArchetype: 'フィクションの場面とドラマの緊張',
      steps: [
        {
          id: 'w1',
          label: 'The Hook Line',
          prompt: 'Write one intriguing spoken sentence that raises an immediate question without explaining the whole backstory.',
        },
        {
          id: 'w2',
          label: 'The Public Stage & Interruptions',
          prompt: 'Choose a lively public place (bakery booth, rainy train platform, coin laundry, hospital elevator) and one everyday interruption that forces the speakers to pause.',
        },
        {
          id: 'w3',
          label: 'What Their Hands Are Doing',
          prompt: 'Give each speaker a small physical habit (tearing a sugar packet, gripping a briefcase strap, folding warm towels) that leaks their real nerves.',
        },
        {
          id: 'w4',
          label: 'The Shift at the End',
          prompt: 'How does the listener (or the person overhearing) know by the final line that a choice has just been made?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Corner Booth at Three O\'Clock',
        text: '"If Grandma finds out you sold the upright piano, do not bother showing up to Thanksgiving."\n\nThe espresso grinder roared to a stop, leaving the sentence hanging cleanly above the pastry case. Two booths over, a tall man in a denim jacket dropped his fork onto his blueberry muffin and stared across the table at a woman who looked suspiciously like his sister.\n\n"First of all," he muttered, lowering his voice, "it was out of tune in four keys. Second, I did not sell it. I donated it to a community center."\n\n"Without telling anyone!" she hissed, fidgeting with a paper sugar packet until white grains spilled onto the laminate. "That piano has been in Mom\'s hallway since 1988."\n\n"Wait, you said last August nobody ever-" He stopped abruptly as a cheerful server leaned in with a glass carafe. "Top-ups here?" Both of them sat straight up, wearing identical bright smiles, until the server moved on.\n\nThe sister waited half a beat, then pulled her phone from her purse. "The community center closes at five," she said softly. "You have ninety minutes to buy it back, or I am calling Aunt Carol." Slowly, the brother reached for his car keys.',
        craftNote: 'Opens with an irresistible line, uses a real coffee-shop interruption to sharpen comedic tension, and conveys family stakes cleanly through posture and props.',
      },
      {
        depth: 'Developing',
        angle: 'Suspenseful',
        title: 'Track Four, 7:42',
        text: '"Just hand him the yellow envelope and do not look inside."\n\nI pretended to check the weather on my phone, though from the shelter of the concrete pillar I could see both men clearly under the flickering platform lights. The older one wore a dry gray trench coat and kept his hands buried in his pockets. The younger one, barely twenty-five, stood with wet rain darkening his shoulders, clutching a thick manila mailer against his chest as if it might blow away.\n\n"You told me Tuesday it was only blueprints," the younger man said, his voice tight.\n\n"It is paperwork," the older man cut in calmly. "Sign-off forms. Nothing that concerns your department."\n\nAn automated chime echoed across the wet tracks: "Local train to Harbor Station now arriving on Track Four." Both men looked up at the yellow approach beam sliding through the mist. The younger man hesitated, thumb rubbing the red wax clasp on the flap. He glanced at the open doors, then back at his boss\'s blank, steady face.\n\n"Last chance," the older man murmured as the warning tones began to beep.\n\nThe doors slid shut with a heavy sigh. Standing alone in the sudden rush of wind, the younger man watched the red taillights shrink into the rain, exhaled once, and broke the clasp open.',
        craftNote: 'Uses an eavesdropping observer, train announcements as pacing ticks, and a single physical decision (breaking the clasp after the doors close) to signal a major moral pivot.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Spin Cycle at Midnight',
        text: '"I told the nurse I live with my sister, because it sounded easier than explaining."\n\nThe words drifted over the steady thump of Dryer Six. Across the narrow folding table, an older woman in a neatly buttoned cardigan paused with a warm blue towel gathered against her collarbone. The young man beside her, still wearing creased navy hospital scrubs, stopped matching gray socks and glanced sideways, careful not to stare.\n\n"They ask a lot of questions at discharge," he offered quietly, smoothing a sock flat.\n\nShe gave a small, sheepish shrug. "My sister moved to Arizona nine years ago. I just hated watching that poor girl hover over the emergency-contact box with her pen." She folded the towel into sharp thirds, then trailed off as the fluorescent tube overhead gave a tired buzz. "You work nights over at Mercy?"\n\n"Lab tech," he said, holding a beat. "Mostly quiet after eleven." He reached into his canvas basket, hesitated, and lifted out two plastic-wrapped ginger cookies from a vending machine. "They stale out in my locker anyway. If you want one while your sheets finish."\n\nHer hand hovered above the folded linen for a second before she took the little package, her thumb pressing softly against the crinkled wrapper. "Only if you take the other," she said, her voice steadier now. Neither of them hurried when the buzzer sounded.',
        craftNote: 'Turns a fragile overheard confession into an understated study of loneliness and hospitality; relies on spare dialogue, ambient laundry rhythm, and a small shared offering.',
      },
    ],
  },

  // =========================================================================
  // t13-b: Moral Dilemmas, Twists & Human Drama (7 prompts)
  // =========================================================================

  'c13-004': {
    id: 'c13-004',
    intro: 'This premise thrives on a classic moral vise: you care enough to feel alarmed, yet enough time has passed since school that speaking up might look like jealousy or meddling. Decide what exact piece of proof (or unsettling memory) connects you to the name, and whether your narrator reaches out with caution, urgency, or dread.',
    jaIntro: 'かつての親友への思いやりと、時間が空いた今さら口を出してよいのかという迷いの板挟みが、この題材の核心です。相手の名前にどんな記憶や証拠が結びついているのか、そして自分がどう踏み出すのかを丁寧に描いてみましょう。',
    styles: ['Narrative', 'Literary', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'The Shock of Recognition',
          jaTheme: '名前に気づいた瞬間の戦慄',
          items: [
            {
              term: 'ring a bell',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Sound vaguely familiar at first before the exact memory locks into place.',
              example: 'The groom\'s surname rang a bell immediately, though I could not place why until I saw his middle initial.',
            },
            {
              term: 'freeze mid-motion',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Stop suddenly in the middle of an ordinary action as shock hits.',
              example: 'Holding the cream envelope over the kitchen counter, I froze mid-motion.',
            },
            {
              term: 'double-check',
              pos: 'verb',
              depth: 'core',
              meaning: 'Verify a detail twice to be certain you have not misread it.',
              example: 'I opened my laptop and double-checked the old court docket twice before letting myself panic.',
            },
            {
              term: 'cold certainty',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A stark, unmistakable realization that leaves no room for hopeful excuses.',
              example: 'When the photo loaded on his LinkedIn profile, a cold certainty settled in my chest.',
            },
            {
              term: 'stomach twist',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Feel a tight knot of dread or nausea when bad news registers.',
              example: 'My stomach twisted as I reread the gold lettering promising "forever".',
            },
          ],
        },
        {
          theme: 'Weighing Loyalty Against Interference',
          jaTheme: '友情と干渉のあいだの葛藤',
          items: [
            {
              term: 'torn between',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Caught painfully between two competing loyalties or risky options.',
              example: 'All week I felt torn between protecting an old friend and staying out of a life I barely knew anymore.',
            },
            {
              term: 'speak up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Voice an uncomfortable truth rather than staying politely silent.',
              example: 'If she found out later that I knew and never spoke up, silence would look worse than meddling.',
            },
            {
              term: 'burn a bridge',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Damage a relationship permanently through a blunt action or disagreement.',
              example: 'Calling her fiance dishonest might burn the last bridge between us for good.',
            },
            {
              term: 'benefit of the doubt',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Assume someone is innocent or has changed until solid evidence proves otherwise.',
              example: 'People grow up in ten years, I told myself, trying hard to give him the benefit of the doubt.',
            },
          ],
        },
        {
          theme: 'Careful Proof & Reckoning',
          jaTheme: '慎重な確認と向き合い方',
          items: [
            {
              term: 'tread lightly',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Approach a delicate conversation with great care and restraint.',
              example: 'Knowing how defensive people get about someone they love, I resolved to tread lightly.',
            },
            {
              term: 'rehearse',
              pos: 'verb',
              depth: 'core',
              meaning: 'Practice phrasing quietly in your head before a difficult conversation.',
              example: 'I rehearsed three calm openings in the car and forgot every single one the moment she hugged me.',
            },
            {
              term: 'come forward',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Step up voluntarily to share sensitive information or testimony.',
              example: 'Nobody else from our old dorm knew enough to come forward, which left the choice on my desk.',
            },
            {
              term: 'complicit',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Quietly sharing responsibility for harm by choosing not to act.',
              example: 'Checking the "Happily Accepts" box on the RSVP card suddenly felt complicit.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'At first I hoped it was only a common name; then I checked [specific verifiable detail].',
          note: 'Builds realistic investigative progression instead of jumping instantly to melodrama.',
        },
        {
          frame: 'We had not spoken since [past milestone], which made calling out of nowhere feel [emotional tension].',
          note: 'Clarifies why the distance between former best friends raises the stakes.',
        },
        {
          frame: 'If I stayed silent, [one consequence]; if I told her, [another risk].',
          note: 'Crystallizes the genuine dilemma so neither option feels easy.',
        },
      ],
      distinctions: [
        {
          pair: 'meddle vs. intervene',
          difference: 'Meddle implies intrusive curiosity where you do not belong; intervene implies stepping in with restraint to prevent genuine harm.',
        },
        {
          pair: 'suspicion vs. proof',
          difference: 'Suspicion is an uneasy hunch that could still be mistaken; proof rests on concrete, verifiable facts you can show cleanly.',
        },
      ],
    },
    worksheet: {
      archetype: 'Fiction Scene & Dramatic Tension',
      jaArchetype: 'フィクションの場面とドラマの緊張',
      steps: [
        {
          id: 'w1',
          label: 'The Card & the Name',
          prompt: 'Describe the invitation briefly, then explain exactly why the fiance\'s name triggers alarm (an unpaid debt, an old betrayal, a secret marriage, or a past cruelty).',
        },
        {
          id: 'w2',
          label: 'Why You Drifted Apart',
          prompt: 'How long has it been since you and your former best friend were close, and why does that gap make speaking up awkward?',
        },
        {
          id: 'w3',
          label: 'Checking the Facts',
          prompt: 'Show one concrete step your narrator takes to verify it is really the same person before contacting anyone.',
        },
        {
          id: 'w4',
          label: 'The Chosen Move',
          prompt: 'Does your narrator ask to meet for coffee, send one careful question, show up with proof, or confront the fiance directly?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Coffee Before the RSVP Deadline',
        text: 'I was thrilled when Maya\'s heavy cream envelope landed in my mailbox. We had been inseparable through high school, then slowly drifted into birthday texts and holiday cards once college took us to different states. I smiled at the gold date on the invitation, right up until my eyes dropped to the groom\'s name: Trevor Halstead.\n\nThe name rang a bell immediately. Two summers ago, my cousin Gabe hired a small web contractor named Trevor Halstead to build his bakery\'s online store. Trevor collected a four-thousand-dollar deposit, delivered three broken pages, and vanished so completely that Gabe had to take him to small-claims court. I prayed it was a coincidence and searched Maya\'s wedding website. One click on the engagement photos confirmed it: same crooked grin, same dimple on the left cheek.\n\nFor two days I stared at the RSVP card, torn between staying out of it and speaking up. Maybe Trevor had grown up. Or maybe he still left people holding unpaid bills. On Saturday morning, I did not send an angry text or dump court links on her phone. Instead, I called Maya, asked if she had thirty minutes for coffee next week, and promised myself I would tell her calmly, stick strictly to the facts, and let her decide what to do next.',
        craftNote: 'Keeps the stakes grounded in realistic everyday fraud rather than soap-opera villainy, showing thoughtful adult judgment in how the narrator verifies proof first.',
      },
      {
        depth: 'Developing',
        angle: 'Suspenseful',
        title: 'Four Drafts and One Question',
        text: 'The invitation sat propped against my spice rack for three days while I pretended not to see it. Chloe had been my freshman-year roommate, the person who shared soup with me during finals and talked me down from switching majors twice. Her fiance\'s name, Julian Vance-Kerr, was too unusual to mistake.\n\nIn my junior year, before Chloe transferred abroad, a guy with that exact hyphenated last name ran an anonymous campus photo blog that posted cruel candid shots of students to humiliate them for clicks. When the dean finally tracked down the server, Julian blamed a younger friend and walked away with a quiet warning. Seeing his tuxedoed smile beside Chloe\'s laughing face on her wedding registry made my stomach twist.\n\nI typed four different messages on my laptop and deleted every one. Message one sounded bitter. Message two read like gossip from a decade ago. What if he had actually changed? Worse, what if she thought I was trying to ruin her happiness out of old resentment? At midnight, I typed a fifth draft, kept it to two lines, and hit send before I could lose my nerve: "So happy you are getting married, Chloe. Quick strange question: did Julian go to Mercer State around 2016?" Within thirty seconds, three typing dots appeared, vanished, and then reappeared.',
        craftNote: 'Uses the relatable rhythm of drafting and deleting texts to map inner conflict, ending on the live tension of three typing dots.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Embossed Linen and an Unpaid Ring',
        text: 'The paper was thick cotton stock, the kind you keep on a dresser out of respect for whoever paid the printer. Across the center, in dark green ink, my childhood best friend Nadia invited me to celebrate her marriage to Martin Rowe. I stood by the kitchen sink holding the card by its corners while dishwater cooled around my wrists.\n\nFive years ago, Martin Rowe lived in my older sister\'s apartment for fourteen months, borrowed her savings to launch a restaurant supply business that existed only on letterhead, and moved out on a Tuesday afternoon while she was visiting our mother in the hospital. My sister never filed charges; she was too exhausted and too ashamed of having believed him. She simply changed the locks, took a second shift at the clinic, and stopped talking about men altogether.\n\nNadia and I had grown polite over the years, reduced to cheerful comments beneath vacation photos. If I showed up now carrying my sister\'s grief into Nadia\'s bright spring wedding, I knew exactly how it could sound: sudden, theatrical, unwanted. Yet laying the invitation flat beside the toaster, I remembered twelve-year-old Nadia lending me her winter coat without asking why mine was torn. I dried my hands, picked up my keys, and called my sister first, not to gossip, but to ask whether I had her permission to tell one more woman what Martin Rowe leaves behind when he packs lightly.',
        craftNote: 'Deepens the dilemma by adding a second layer of loyalty (the narrator\'s sister\'s privacy), elevating a thriller hook into humane literary drama.',
      },
    ],
  },

  'c13-005': {
    id: 'c13-005',
    intro: 'Catching a careless cheat is easy; catching your most admired, hardworking student turns discipline into heartbreak. Explore the invisible pressure driving a star performer to cut corners, and decide whether your mentor confronts them publicly, privately, or with an unexpected test of conscience.',
    jaIntro: '怠け者の不正を叱るのは簡単ですが、誰より努力してきた教え子の裏切りに気づいたとき、指導者の胸には複雑な痛みが走ります。相手を追い詰めた見えない重圧と、指導者としての誠実さのあいだで揺れる瞬間を描いてみましょう。',
    styles: ['Narrative', 'Reflective', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Spotting the Tell-Tale Flaw',
          jaTheme: '違和感と証拠に気づく瞬間',
          items: [
            {
              term: 'something feels off',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Sense a subtle mismatch or irregularity before you can prove why.',
              example: 'Reading the third paragraph of his essay, something felt off about the sudden shift in rhythm.',
            },
            {
              term: 'telltale',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Unintentionally revealing a hidden truth or mistake.',
              example: 'A telltale footnote format matched an out-of-print journal I kept on my own shelf.',
            },
            {
              term: 'cross-check',
              pos: 'verb',
              depth: 'core',
              meaning: 'Compare two records or sources carefully to verify accuracy.',
              example: 'I stayed after fifth period to cross-check her stopwatch times against the pool deck video.',
            },
            {
              term: 'red flag',
              pos: 'noun',
              depth: 'core',
              meaning: 'A clear warning sign that something dishonest or wrong may be happening.',
              example: 'By itself, one clean answer was normal; three identical typos were an unmistakable red flag.',
            },
            {
              term: 'unmistakable',
              pos: 'adj',
              depth: 'core',
              meaning: 'So clear and exact that there is no realistic room for doubt.',
              example: 'Once I played the fourth measure slowly, the borrowed melody was unmistakable.',
            },
          ],
        },
        {
          theme: 'Pressure, Pride & Cracking Under Weight',
          jaTheme: '期待の重圧と追い詰められた心',
          items: [
            {
              term: 'cut corners',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Take a dishonest or hasty shortcut to reach a goal faster.',
              example: 'What saddened me most was knowing she had the talent to win without cutting corners.',
            },
            {
              term: 'crack under',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Lose judgment or composure because expectations have grown too heavy.',
              example: 'Even disciplined teenagers can crack under the quiet panic of a scholarship deadline.',
            },
            {
              term: 'live up to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Match the high standard that parents, peers, or coaches expect of you.',
              example: 'Being called a prodigy makes it terrifying to admit you cannot live up to the label.',
            },
            {
              term: 'let down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Disappoint someone who placed deep trust in you.',
              example: 'He looked less afraid of losing the trophy than of letting his teammates down.',
            },
          ],
        },
        {
          theme: 'Accountability & Quiet Mentorship',
          jaTheme: '誠実な向き合い方と責任',
          items: [
            {
              term: 'turn a blind eye',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Deliberately pretend not to see wrongdoing because confronting it is painful.',
              example: 'If I turned a blind eye today, I would teach him that winning outranks honesty.',
            },
            {
              term: 'hold accountable',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Expect someone to face the honest consequences of their actions.',
              example: 'Real respect means holding a bright student accountable instead of shielding them from growth.',
            },
            {
              term: 'come clean',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Admit the whole truth openly after hiding a mistake.',
              example: 'I wanted to give her one quiet afternoon to come clean on her own terms.',
            },
            {
              term: 'weigh heavily',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Sit persistently on someone\'s mind and conscience.',
              example: 'The decision weighed heavily on me all weekend while the tournament bracket sat on my desk.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'If it had been anyone else, I would have [routine response]; because it was [student], I [paused reaction].',
          note: 'Highlights how admiration complicates clean rule enforcement.',
        },
        {
          frame: 'I did not raise my voice; I simply slid [piece of evidence] across the table and waited.',
          note: 'Builds dramatic stillness that lets the student\'s own conscience fill the silence.',
        },
        {
          frame: 'Part of me wanted to protect [their future/dream], yet protecting a lie protects [sharper truth].',
          note: 'Frames the ethical core cleanly without slipping into stiff sermonizing.',
        },
      ],
      distinctions: [
        {
          pair: 'strict vs. fair',
          difference: 'Strict focuses on rigid obedience to every rule regardless of context; fair balances honest standards with proportion and human dignity.',
        },
        {
          pair: 'confess vs. admit',
          difference: 'Admit can be reluctant and narrow (acknowledging only what has already been proven); confess implies laying the whole truth open from genuine remorse.',
        },
      ],
    },
    worksheet: {
      archetype: 'Fiction Scene & Dramatic Tension',
      jaArchetype: 'フィクションの場面とドラマの緊張',
      steps: [
        {
          id: 'w1',
          label: 'The Arena & the Proof',
          prompt: 'Choose your setting (debate club, track team, science lab, music studio) and the exact small flaw that exposed the cheating.',
        },
        {
          id: 'w2',
          label: 'Why This Student Hurts Most',
          prompt: 'Recall one genuine habit or past kindness that made you admire this student before today.',
        },
        {
          id: 'w3',
          label: 'The Private Conversation',
          prompt: 'How do you open the confrontation: with direct proof, a quiet question, or a silent gesture that invites them to speak first?',
        },
        {
          id: 'w4',
          label: 'Consequence vs. Grace',
          prompt: 'What honest price must the student pay, and what path back to integrity do you leave open?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Reflective',
        title: 'Five Minutes After Practice',
        text: 'Devon was the captain every debate coach hopes for: polite to nervous freshmen, always first to stack chairs after practice, and sharp enough to win rounds without raising his voice. That is why my stomach sank on Thursday evening when I cross-checked the economic statistics in his regional finals brief. Three of his strongest citations did not exist in the government report he listed. Worse, I found the exact phrasing word for word in a college blog post written two years ago.\n\nNobody on the judging panel would ever catch it before Saturday\'s tournament. For ten minutes I sat alone in the empty classroom staring at the printed page, tempted to pretend I had never checked. Devon\'s family was counting on debate awards to strengthen his scholarship applications.\n\nInstead, after Friday\'s drill ended and the hallway cleared, I asked Devon to stay five minutes. I did not lecture him. I simply laid his brief beside the printed blog post on my desk. For five long seconds, he stared at the highlighter marks without breathing. Then his shoulders dropped, and he admitted he had panicked after bombing a mock round the week before. "I will tell the judges we have to pull the brief," he said quietly, his voice rough. It cost us Saturday\'s trophy, yet watching him own the truth honestly felt worth far more than another plastic ribbon.',
        craftNote: 'Establishes genuine affection for the student before introducing the discrepancy, allowing quiet silence and an honest choice to resolve the scene cleanly.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Two Seconds on the Deck Clock',
        text: 'When you coach high school swimming for twelve years, your eyes memorize how a swimmer\'s shoulders look at fifty meters when they hit twenty-seven seconds versus twenty-nine. So when Elena handed me her self-timed morning log showing three consecutive personal bests during an unsupervised lane session, something felt off immediately.\n\nOut of quiet habit, I checked the natatorium\'s automatic pool-deck camera before lunch. On screen, Elena touched the wall cleanly at twenty-nine point four, glanced quickly toward the empty lifeguard chair, and penciled twenty-seven point one onto her clipboard. A college recruiter from Ohio was visiting our Friday meet specifically because of her spring splits.\n\nThat afternoon, I met her by the bleachers while the younger squad warmed up in the shallow end. I held out the clipboard without accusing her in front of the team. "Elena," I said softly, "if the recruiter puts you in lane four on Friday expecting twenty-seven flat, both of us know what happens at the turn." Her knuckles whitened around her goggles. She did not deny it; instead, she whispered that her dad had already worked extra night shifts to pay for her club fees. I sat down beside her on the aluminum bench. "We are crossing those three lines off the sheet before I email Ohio," I told her firmly. "You are fast enough to earn a seat honestly, even if it takes one more season."',
        craftNote: 'Uses specialized sensory knowledge of coaching (shoulder rhythm, deck clocks) and weaves family financial pressure into the student\'s mistake without excusing dishonesty.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Transposed a Half-Step Down',
        text: 'At sixty-eight, I no longer flinch at technical mistakes in a conservatory studio; stiff wrists and rushed trills can be cured with patience. What stopped my breath on Tuesday afternoon was beauty I recognized from forty years ago. Julian, my prize composition student, sat smiling slightly as the final chord of his "Autumn Prelude" faded across the tall studio windows. The jury would adore it. Every phrase breathed with effortless restraint.\n\nIt was also, bar for bar from measure twelve onward, an almost forgotten 1924 nocturne by a Czech pianist whose scores have been out of print since my own youth, transposed down from F-sharp minor into F minor to disguise the key signature.\n\nWhen Julian finished, I did not touch his neat manuscript. I asked him to slide left on the bench, set my fingers onto the ivory in F-sharp minor, and played the middle section slowly from memory, restoring every original suspension he had altered. By the fourth measure, Julian\'s breath stopped beside me. When my hands lifted from the keys, traffic hummed faintly three floors below.\n\n"The fellowship deadline is Monday," he murmured at last, staring at the wood grain.\n\n"It is," I said gently, closing the fallboard. "Which leaves you five days to decide whether you want to submit something smaller that actually belongs to you." I rose and went to put the kettle on, leaving him alone with the blank staff paper.',
        craftNote: 'Turns the confrontation itself into a musical act rather than an argument; the teacher\'s restraint grants the young artist both unflinching truth and the space to reclaim his own voice.',
      },
    ],
  },

  'c13-006': {
    id: 'c13-006',
    intro: 'A fairy-tale bargain only grips an adult reader when the wish feels intensely personal and the price hits someone or something concrete rather than a vague "bad thing". Let your character test excuses in real time, watching how temptation bends logic until the final decision snaps clear.',
    jaIntro: '「願いと引き換えの代償」という古典的な構図を大人の物語にする鍵は、願いの切実さと代償の具体性にあります。言い訳を探しながら揺れる心の動きを追い、最後に下す決断の重みを見つめてみましょう。',
    styles: ['Narrative', 'Literary', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Lure, Bargain & Temptation',
          jaTheme: '魅力的な取引と誘惑',
          items: [
            {
              term: 'within reach',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Close enough to obtain immediately after years of waiting or effort.',
              example: 'After seven years of rejection letters, the studio contract sat cleanly within reach.',
            },
            {
              term: 'strings attached',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Hidden conditions or painful obligations tied to an attractive offer.',
              example: 'Nobody offers a miracle without strings attached, even when the fine print sounds polite.',
            },
            {
              term: 'at a steep price',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Requiring a painful emotional, moral, or human cost in return.',
              example: 'Genius arrived on a silver tray, yet it came at a steep price paid by someone else.',
            },
            {
              term: 'lure',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A powerful, tempting pull toward something desirable despite known danger.',
              example: 'The lure was not fame; it was simply watching her smile without forgetting my name.',
            },
            {
              term: 'too good to be true',
              pos: 'idiom',
              depth: 'core',
              meaning: 'So generous or effortless that it signals a hidden catch.',
              example: 'The terms sounded too good to be true until he turned the contract page over.',
            },
          ],
        },
        {
          theme: 'Moral Reckoning & Self-Deception',
          jaTheme: '良心の呵責と自己正当化',
          items: [
            {
              term: 'collateral damage',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Innocent people or cherished places harmed as a side effect of someone\'s ambition.',
              example: 'Calling a forty-year-old neighborhood bakery "collateral damage" made the ink taste bitter.',
            },
            {
              term: 'justify',
              pos: 'verb',
              depth: 'core',
              meaning: 'Try to make a selfish or harmful choice sound reasonable.',
              example: 'I spent an hour trying to justify the trade before admitting I was only bargaining with my conscience.',
            },
            {
              term: 'gnaw at',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Trouble or erode someone\'s peace persistently from inside.',
              example: 'Even a quiet victory would gnaw at me every time I saw her empty chair.',
            },
            {
              term: 'live with oneself',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Remain at peace with your own choices and character afterward.',
              example: 'Getting everything you wanted means nothing if you cannot live with yourself afterward.',
            },
          ],
        },
        {
          theme: 'Choice, Refusal & Aftermath',
          jaTheme: '選択・拒絶・引き受ける重さ',
          items: [
            {
              term: 'hollow victory',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A success that feels empty or spoiled because of what it destroyed.',
              example: 'Standing on a grand stage bought by my sister\'s silence would be a hollow victory.',
            },
            {
              term: 'weigh the cost',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Measure carefully what a decision will destroy alongside what it grants.',
              example: 'Sitting across from the unopened pen, he weighed the cost in complete silence.',
            },
            {
              term: 'walk away',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Leave an offer behind cleanly despite how badly you wanted it.',
              example: 'Walking away felt heavier than losing, yet my lungs opened the moment I shut the door.',
            },
            {
              term: 'turn down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Refuse an opportunity or proposal firmly.',
              example: 'She turned down the deal, knowing she would have to climb the slow, uncertain way instead.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'All I had to do was [simple physical act of acceptance], and [cherished wish] would finally be mine.',
          note: 'Makes the temptation dangerously easy so the restraint feels active.',
        },
        {
          frame: 'In return, [specific human or sensory cost], and nobody else would ever know why.',
          note: 'Heightens the private moral test when secrecy removes external punishment.',
        },
        {
          frame: 'I pictured [the dream realized], only to realize [exact way the cost would taint it].',
          note: 'Connects desire and consequence organically instead of tacking on a neat moral.',
        },
      ],
      distinctions: [
        {
          pair: 'temptation vs. ambition',
          difference: 'Ambition is a sustained drive you are willing to earn through time and effort; temptation promises the reward instantly at the expense of your values.',
        },
        {
          pair: 'sacrifice vs. compromise',
          difference: 'Compromise trims part of your goal to preserve balance; sacrifice gives up something vital and irreplaceable in exchange for another outcome.',
        },
      ],
    },
    worksheet: {
      archetype: 'Fiction Scene & Dramatic Tension',
      jaArchetype: 'フィクションの場面とドラマの緊張',
      steps: [
        {
          id: 'w1',
          label: 'The Specific Wish',
          prompt: 'Name one deeply personal wish (not generic "wealth", but saving a failing craft, restoring a loved one\'s health, or mastering an instrument).',
        },
        {
          id: 'w2',
          label: 'The Exact Human Cost',
          prompt: 'Design a price that directly mirrors or tests the wish (taking someone else\'s joy, erasing your own memories, condemning a beloved place).',
        },
        {
          id: 'w3',
          label: 'The Moment of Self-Deception',
          prompt: 'What almost-convincing excuse does your character tell themselves while reaching for the pen or shaking hands?',
        },
        {
          id: 'w4',
          label: 'The Choice & Lingering Image',
          prompt: 'Does your character refuse or accept, and what quiet sensory image closes the scene?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Reflective',
        title: 'The Quiet Trade',
        text: 'If a stranger in a bookstore coat offered me flawless mastery of the cello tomorrow morning, I would normally laugh and keep walking. Yet after five years of sore fingertips, stiff auditions, and polite rejection letters, my hands stayed frozen over the small brass tuning fork he held out. "One strike," he said mildly, "and every orchestra in the country will hear something unforgettable when you play."\n\n"What is the catch?" I asked, already knowing there had to be strings attached.\n\n"Nothing violent," he assured me. "Simply a transfer of spark. Your younger sister will wake up tomorrow completely bored by singing. She will still be healthy and happy, just quiet in the kitchen. She will never miss what she no longer wants."\n\nFor a terrible minute, I almost justified it. Lily did not even plan to sing professionally; she only belted radio ballads while frying eggs or folding towels. Who would notice? Then I pictured coming home from my grand debut, setting my case inside the front door, and hearing an empty, tuneless kitchen. Every clean note I ever played would remind me whose voice I had stolen to pay for it. I closed my fingers over my own calloused palm, stepped back from the brass fork, and went home to practice my clumsy third-position shifts the slow way.',
        craftNote: 'Frames a classic supernatural bargain around an intimate sibling detail ("belted radio ballads while frying eggs"), making refusal feel genuinely earned.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Parcel Fourteen on Cedar Street',
        text: 'At thirty-nine, after a decade designing bland strip-mall parking structures, I finally held the offer I had dreamed of since architecture school: lead designer for the city\'s new riverfront cultural center, full creative freedom, my firm\'s name carved into limestone. The developer slid the site map across the oak conference table, smiling warmly. "Just sign the zoning endorsement before Friday\'s council vote," he said. "Smooth sailing."\n\nMy pen hovered an inch above the dotted line before my eyes caught the red boundary box labeled Parcel Fourteen. Right inside the planned delivery driveway sat Solis Bakery, the narrow brick storefront where my grandmother had kneaded sweet rolls every dawn for forty years, and where Mr. Solis still slipped warm bread to neighborhood kids walking home from school. Under the zoning variance, his lease would be voided in sixty days to clear the lot.\n\n"He is near retirement anyway," the developer offered casually, reading my face. "The city gets a museum. One old shop is minor collateral damage."\n\nI drove past Cedar Street that evening instead of heading home. Warm cinnamon fogged the narrow front glass while two nurses laughed over paper cups inside. Walking into a gleaming concrete hall I had built over that warmth would gnaw at me for the rest of my career. At eight o\'clock the next morning, I emailed my counter-proposal redrawing the service alley around Parcel Fourteen, knowing full well the developer would hand the museum to someone more flexible by noon.',
        craftNote: 'Grounds the "terrible cost" in realistic civic temptation rather than fantasy magic, pairing ambitious longing with concrete neighborhood texture.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Only One of Us Remembers',
        text: 'The terms were stated with clinical kindness, as if the woman across the cafe booth were describing a routine mortgage. Tomorrow morning, my mother\'s fog would lift completely. She would wake knowing every street in our hometown, every recipe in her stained tin box, every joke my father used to tell at the sink. She would live out her remaining years sharp, unafraid, and wholly herself.\n\n"And the price?" I asked, folding a paper napkin into neat triangles.\n\n"Symmetry," she said. "To restore her store of memory, yours must be cleared of her entirely. You will know her name on paper, of course, as one knows a cousin\'s landlord. You will simply keep none of the afternoons: not the yellow raincoat, not the hospital corridor in 2004, not the sound of her laugh from the garden. You will look at her across a dinner table and feel polite affection for a pleasant older stranger."\n\nFor twenty minutes I sat beside the steamed glass while rain blurred the streetcar cables. Part of me argued fiercely that love should not demand a receipt: if she felt whole again, what did my private archive matter? Yet another voice whispered that half of who I was had been shaped inside those remembered kitchens. When I walked into her care room an hour later, she was humming off-key while straightening a blue quilt, her eyes momentarily frightened because she could not recall why Tuesday felt late. Watching her shoulders ease the second she heard my voice, I realized the trade had already chosen itself. I reached into my coat pocket, turned the small silver token face up on my palm, and listened carefully to her voice one last time before the warmth began to thin.',
        craftNote: 'Takes the bold choice of acceptance rather than neat refusal; examines memory as the currency of love with restrained lyricism and aching human clarity.',
      },
    ],
  },

  'c13-007': {
    id: 'c13-007',
    intro: 'Being applauded for someone else\'s work feels strange twice over: first because the praise stings with impostor guilt, and second because correcting a room full of beaming people is surprisingly awkward. Decide whether the real contributor wants the spotlight or actually needs to stay hidden, which transforms an easy virtue test into real drama.',
    jaIntro: '他人の功績で拍手を浴びる気まずさは、良心の痛みだけでなく、祝福ムードの場を止める難しさにもあります。本来の功労者が前に出たがっているのか、あるいはあえて影に留まりたい事情があるのかで、物語の深みが大きく変わります。',
    styles: ['Narrative', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Unwanted Applause & Spotlight',
          jaTheme: '居心地の悪い喝采と脚光',
          items: [
            {
              term: 'in the spotlight',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Receiving intense public attention and praise in front of others.',
              example: 'Standing in the spotlight while holding a glass trophy I barely earned made my collar feel tight.',
            },
            {
              term: 'hollow applause',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Clapping and cheers that sound empty because they rest on a misunderstanding.',
              example: 'The hollow applause rolled across the banquet room while I searched the back table for Priya.',
            },
            {
              term: 'shift uncomfortably',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Move restlessly in your seat or stance out of guilt or awkwardness.',
              example: 'Every time the vice president praised my "late-night code fixes", I shifted uncomfortably.',
            },
            {
              term: 'bask in',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Enjoy warmth, flattery, or public admiration thoroughly.',
              example: 'A weaker version of me might have smiled, accepted the handshake, and basked in the praise.',
            },
            {
              term: 'credit',
              pos: 'noun',
              depth: 'core',
              meaning: 'Public acknowledgment that someone deserves praise for a specific achievement.',
              example: 'Getting credit for someone else\'s weekend labor turns an honor into an embarrassment.',
            },
          ],
        },
        {
          theme: 'The Unseen Contributor',
          jaTheme: '舞台裏で支えた本当の功労者',
          items: [
            {
              term: 'behind the scenes',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Quietly doing essential work out of public view.',
              example: 'She fixed three server crashes behind the scenes without ever copying the executives on an email.',
            },
            {
              term: 'do the heavy lifting',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Carry out the hardest, most demanding share of a shared effort.',
              example: 'My name sat at the top of the report, yet everyone on the fourth floor knew Leo did the heavy lifting.',
            },
            {
              term: 'unsung',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Deserving deep praise yet rarely noticed or celebrated publicly.',
              example: 'Literary translators remain the unsung architects of almost every book readers call lyrical.',
            },
            {
              term: 'overlooked',
              pos: 'adj',
              depth: 'core',
              meaning: 'Failed to be noticed or properly rewarded despite real merit.',
              example: 'Quiet competence is far too easily overlooked in rooms that reward loud presentations.',
            },
          ],
        },
        {
          theme: 'Correcting the Record',
          jaTheme: '事実を正し、拍手を渡す瞬間',
          items: [
            {
              term: 'give credit where it is due',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Acknowledge clearly who actually earned a success.',
              example: 'It takes thirty seconds at a microphone to give credit where it is due.',
            },
            {
              term: 'correct the record',
              pos: 'collocation',
              depth: 'core',
              meaning: 'State the accurate truth publicly to fix a false impression.',
              example: 'I waited for the clapping to dip, leaned into the mic, and corrected the record cleanly.',
            },
            {
              term: 'pass the mic',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Step aside deliberately so someone else can speak and be seen.',
              example: 'Sometimes leadership looks like walking onstage only long enough to pass the mic.',
            },
            {
              term: 'clear one\'s conscience',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Take honest action to relieve inner guilt.',
              example: 'Sending a private thank-you email later would not clear my conscience if the whole department still thought the work was mine.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When the announcer read [specific achievement], my eyes went straight to [real earner] sitting [location].',
          note: 'Creates immediate visual connection between the false recipient and the unseen hero.',
        },
        {
          frame: 'I could have thanked [him/her] vaguely as part of "the team", yet [sharper honest impulse].',
          note: 'Pinpoints the subtle dishonesty of generic team thanks versus naming real ownership.',
        },
        {
          frame: 'The room went curiously still when I set [trophy/plaque] down and said, "[Truthful line]."',
          note: 'Builds clean theatrical tension at the podium.',
        },
      ],
      distinctions: [
        {
          pair: 'humble vs. honest',
          difference: 'Humble downplays your own genuine contribution politely; honest refuses to claim work that does not belong to you at all.',
        },
        {
          pair: 'recognition vs. validation',
          difference: 'Recognition is public credit from peers or institutions; validation is the deeper inner sense that your unseen effort genuinely mattered.',
        },
      ],
    },
    worksheet: {
      archetype: 'Fiction Scene & Dramatic Tension',
      jaArchetype: 'フィクションの場面とドラマの緊張',
      steps: [
        {
          id: 'w1',
          label: 'The Mix-Up',
          prompt: 'What exact award or honor did your character receive, and how did the credit get tangled (hierarchy, bad reporting, translation, modesty)?',
        },
        {
          id: 'w2',
          label: 'Where the Real Hero Is Sitting',
          prompt: 'Put the real contributor physically in the room (or just outside it) and capture their expression when your name is called.',
        },
        {
          id: 'w3',
          label: 'The Hidden Complication',
          prompt: 'What makes correcting the record tricky: embarrassing the host, risking a promotion, or protecting someone who genuinely wants to stay out of sight?',
        },
        {
          id: 'w4',
          label: 'The Podium Moment (or Quiet Afterward)',
          prompt: 'Decide exactly what your narrator says or does with the trophy, and how the real earner reacts.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Wrong Name on the Glass',
        text: 'When our regional director announced the Innovation Award at the annual dinner, I clapped warmly along with everyone else until I heard my own name echo through the speakers. Because I was listed as team lead on the billing software overhaul, leadership assumed I had written the fix that saved our clients from three days of downtime last winter.\n\nIn truth, I had spent that snowed-in weekend stuck in an airport in Denver. The person who actually rebuilt the database over fourteen straight hours of cold pizza was Hannah, our quiet junior analyst sitting near the back door. She was smiling politely and clapping for me without a trace of bitterness, which somehow made my collar feel twice as tight.\n\nWalking up the carpeted steps, I felt the hollow applause press against my ears. I shook the director\'s hand, accepted the heavy glass plaque, and stepped up to the microphone. "Thank you," I said, keeping my tone warm so nobody felt scolded. "I am proud of our team, though I need to correct the record before we slice dessert. While I was sleeping on an airport bench in Denver, Hannah Park sat alone in our office rebuilding every line of that patch. Hannah, please come get your trophy." The silence lasted one stunned heartbeat before the back tables erupted into real cheers, and Hannah finally walked forward grinning from ear to ear.',
        craftNote: 'Models natural, generous workplace grace: avoids embarrassing the boss while naming Hannah\'s specific labor unmistakably.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'The Photo in the County Paper',
        text: 'The town council wanted to pin a brass civic medal onto my winter jacket because a passerby snapped a blurry photo of me wrapping a shivering golden retriever in my hoodie beside Miller\'s Pond. What the camera missed by thirty seconds was who actually went into the waist-deep February water when the thin ice cracked.\n\nIt was Mateo, the quiet dish-room guy from the diner where I bus tables. He had dropped his cigarette, sprinted across the frozen mud, hauled the dog out by its collar, and shoved the dripping animal into my arms the second sirens wailed down Main Street. "Stay here with the dog," he muttered, teeth chattering, already backing toward the alley. "I do not need my picture in any paper, man. My papers are still pending."\n\nNow the mayor beamed beside a folding table while two local reporters adjusted their lenses. If I told the whole room Mateo\'s full name and address, I would not be honoring him; I would be handing trouble to a man who had trusted me with his safety. When the mayor handed me the tiny velvet box, I looked straight at the reporter\'s notebook. "I only held the towel," I said evenly. "A neighbor who asked to stay anonymous jumped into freezing water and disappeared before anyone could thank him. I am accepting this to keep behind the diner counter until he knows the whole town is grateful." Later that night, Mateo slid the brass medal quietly into his apron pocket and bought me a slice of cherry pie without saying a word.',
        craftNote: 'Complicates the simple "tell the truth" formula with genuine real-world stakes: honoring someone\'s courage while respecting their vulnerability.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Table Nine',
        text: 'The jury\'s citation praised my novel\'s "spare, wind-scoured cadence" and singled out a paragraph in chapter four where winter light crosses a harbor wall. Listening from the stage of the bookshop banquet, I felt a quiet heat rise along my neck. In my original manuscript, that passage had been serviceable, slightly clumsy even. The cadence the judges had fallen in love with belonged almost entirely to Clara, the meticulous translator who had carried my book into English over eleven underpaid months of back-and-forth margin notes.\n\nFrom the podium I spotted her at table nine, lifting her water glass with a calm, practiced smile. She had lived inside this literary bargain for twenty years: invisible when a book soared, blamed only when a sentence stumbled. Even the embossed program placed her name in eight-point italic on the back cover while mine spanned the banner overhead.\n\n"A book in another language is never written by one pair of hands," I said, resting both palms on the wooden lectern as the room grew attentive. I read the harbor passage aloud slowly, then looked down at table nine. "My original draft did not sing like that. Clara Reyes found that music and lent it to me. Half the check is already going to her studio, and if the committee does not mind, I would rather she hold the silver pen tonight." Clara did not look dramatic or tearful; she simply looked startled, then rose slowly to meet me halfway across the floor, where the light fell evenly on both of us.',
        craftNote: 'Explores an authentic literary-world ethical tension (author vs. translator visibility) with understated poise and resonant closing imagery.',
      },
    ],
  },

  'c13-011': {
    id: 'c13-011',
    intro: 'A misdelivered ransom note instantly hands an ordinary bystander the steering wheel of a thriller, a cozy neighborhood mystery, or sharp suburban comedy. Notice how every small physical clue on the paper (cut letters, tidy typing, postal ink, or crayon smudges) tells your narrator what kind of danger they have just stumbled into.',
    jaIntro: '誤配された身代金要求の手紙は、ごく普通の住人を一瞬でサスペンスやユーモア推理劇の当事者に変えます。切り抜き文字かタイプライターか、あるいは子どもの筆跡か。紙面の細部から事件の正体と次の一手を組み立ててみましょう。',
    styles: ['Narrative', 'Conversational', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Discovery & Sudden Adrenaline',
          jaTheme: '発見の衝撃と高鳴る鼓動',
          items: [
            {
              term: 'heart skip a beat',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Feel a brief, sharp flutter of shock or alarm.',
              example: 'My heart skipped a beat when the unfolded sheet demanded ten thousand dollars by sundown.',
            },
            {
              term: 'chill down one\'s spine',
              pos: 'idiom',
              depth: 'core',
              meaning: 'A sudden cold sensation of dread or fear.',
              example: 'Seeing the clipped magazine letters sent a chill down my spine despite the warm afternoon sun.',
            },
            {
              term: 'crinkled envelope',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A cheap or hastily handled envelope covered in small creases.',
              example: 'Wedged behind two electric bills sat a plain, crinkled envelope with no return address.',
            },
            {
              term: 'block letters',
              pos: 'noun',
              depth: 'core',
              meaning: 'Plain, separate capital letters often written to disguise handwriting.',
              example: 'The apartment number had been printed hastily in thick black block letters.',
            },
            {
              term: 'double-take',
              pos: 'noun',
              depth: 'core',
              meaning: 'An abrupt second glance when your brain finally catches up with what you saw.',
              example: 'I nearly tossed it with the grocery flyers before doing a double-take at the word "ransom".',
            },
          ],
        },
        {
          theme: 'Reading the Clues & Second-Guessing',
          jaTheme: '手がかりの解読と疑念',
          items: [
            {
              term: 'misdelivered',
              pos: 'adj',
              depth: 'core',
              meaning: 'Placed in the wrong mailbox or handed to the wrong address by mistake.',
              example: 'Our new substitute carrier had been dropping misdelivered letters between 4B and 4D all month.',
            },
            {
              term: 'connect the dots',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Piece together scattered clues until the larger picture becomes clear.',
              example: 'Glancing at the green ink and my neighbor\'s missing pug, I connected the dots in five seconds.',
            },
            {
              term: 'second-guess',
              pos: 'verb',
              depth: 'core',
              meaning: 'Doubt your own initial interpretation or worry you might be overreacting.',
              example: 'Halfway to dialing 911, I second-guessed myself, wondering if it was an elaborate theater prop.',
            },
            {
              term: 'sleight of hand',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Clever misdirection or subtle trickery meant to fool an observer.',
              example: 'The polite phrasing felt like verbal sleight of hand hiding a very real threat.',
            },
          ],
        },
        {
          theme: 'Urgency & Taking Action',
          jaTheme: '冷静な判断と次の一手',
          items: [
            {
              term: 'handle by the edges',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Hold paper carefully by its rim to avoid smudging fingerprints or ink.',
              example: 'Remembering every crime novel I had ever read, I pinched the sheet gently by the edges.',
            },
            {
              term: 'keep a cool head',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Stay calm and clear-thinking during an alarming emergency.',
              example: 'Panic would waste ten minutes we did not have, so I forced myself to keep a cool head.',
            },
            {
              term: 'race the clock',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Act quickly against a tight deadline before something irreversible happens.',
              example: 'With the drop-off set for six o\'clock, we were racing the clock.',
            },
            {
              term: 'step in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Become actively involved in someone else\'s crisis to help.',
              example: 'Walking upstairs to knock on a stranger\'s door meant deciding to step in.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Between [two ordinary pieces of mail], I found [unusual envelope detail].',
          note: 'Grounds the surreal shock cleanly in mundane mail-checking routine.',
        },
        {
          frame: 'At first I assumed it was [harmless prank/flyer], until my eyes hit [specific chilling or comic detail].',
          note: 'Establishes your chosen genre tone (thriller vs. comedy vs. noir) within two sentences.',
        },
        {
          frame: 'The deadline was [time], which gave me [short interval] to decide whether to [Option A] or [Option B].',
          note: 'Injects immediate clock tension into the narrator\'s next step.',
        },
      ],
      distinctions: [
        {
          pair: 'suspicion vs. paranoia',
          difference: 'Suspicion reacts proportionately to tangible clues; paranoia spirals beyond evidence into seeing threats in every shadow.',
        },
        {
          pair: 'prank vs. threat',
          difference: 'A prank aims for a harmless scare or laugh; a threat carries real coercion, stakes, or potential harm that cannot safely be laughed off.',
        },
      ],
    },
    worksheet: {
      archetype: 'Fiction Scene & Dramatic Tension',
      jaArchetype: 'フィクションの場面とドラマの緊張',
      steps: [
        {
          id: 'w1',
          label: 'Choose Your Tone & What Was Taken',
          prompt: 'Decide if this is a tense thriller (a missing pet or heirloom), a comedy (a kidnapped garden gnome or lunchbox), or eerie literary noir.',
        },
        {
          id: 'w2',
          label: 'The Physical Look of the Note',
          prompt: 'Describe two revealing clues on the note itself (paper texture, odd spelling, typewriter flaw, smeared ink, or wrong apartment number).',
        },
        {
          id: 'w3',
          label: 'The Intended Recipient',
          prompt: 'Who lives down the hall or road whose mailbox looks just like yours, and what do you already know (or suspect) about them?',
        },
        {
          id: 'w4',
          label: 'Your First Move Before the Deadline',
          prompt: 'Show your narrator acting quickly: knocking on a door, calling police, spotting a clue in the hallway, or laying a clever trap.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Narrative',
        title: 'Box 4B Instead of 4D',
        text: 'Between my electric bill and a hardware store coupon, I pulled a plain white envelope from mailbox 4B with "4D" scrawled faintly across the front in pencil. I almost walked it straight down the hall without opening it, except the flap had never been sealed properly, and a folded scrap of yellow legal pad slipped halfway out onto the lobby tile.\n\nWhen I picked it up, my heart skipped a beat. Thick black block letters filled the page: "IF YOU WANT MOCHI BACK SAFE, LEAVE $800 IN SMALL BILLS BEHIND THE PARK FOUNTAIN BY 6 PM. NO COPS."\n\nMochi was the cheerful elderly dachshund belonging to Mrs. Alvarez in 4D. Earlier that afternoon, I had noticed her balcony door slightly ajar while carrying up my laundry. Remembering not to smear anything, I handled the paper by the edges, slipped it gently into a clean plastic produce bag from my grocery tote, and hurried upstairs. Mrs. Alvarez opened her door already red-eyed with Mochi\'s empty red leash looped over her wrist. I showed her the bag, kept a cool head while she sat down on the entryway bench, and dialed the non-emergency police line right beside her. Half an hour later, when an officer glanced at the lobby security footage, we spotted the building\'s former handyman slipping out the side gate holding a suspiciously wiggly gym bag.',
        craftNote: 'Moves briskly with sensible, believable action (produce bag for evidence, checking lobby cameras), building tension without unrealistic heroics.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'The Abduction of Barnaby',
        text: 'Every spring, my neighbor Arthur polishes a two-foot ceramic garden gnome named Barnaby and sets him beside the hydrangeas like a tiny bearded sentry. So when a crinkled notebook page slipped out of my mailbox on Saturday morning reading, "BRING 20 DOLLARS AND TWO BAGS OF SOUR GUMMY WORMS TO THE OAK TREE BY 4:00 IF YOU EVER WANT TO SEE BARNABY IN ONE PIECE," I did a slow double-take.\n\nThe note had clearly been meant for 214 Maple instead of 216, delivered in haste by someone who had spelled "piece" as "peece" and drawn a remarkably cheerful stick-figure gnome waving from a cardboard box. I leaned over my porch railing and glanced next door. Sure enough, the hydrangea patch stood tragically empty, and Arthur\'s twelve-year-old nephew, Owen, was pretending to read a comic book on the porch steps while glancing every ten seconds toward the backyard shed.\n\nInstead of spoiling the negotiation, I walked straight to the corner store, bought two bags of sour gummy worms, and wrote a grave reply on official-looking tan stationery: "THE NEIGHBORHOOD COUNCIL DOES NOT NEGOTIATE WITH GNOME BANDITS. RETURN BARNABY BY 3:45 OR THE GUMMY WORMS GO TO YOUR SISTER." I folded the note neatly into Arthur\'s mailbox, waited twenty minutes behind my kitchen curtain, and watched a sheepish figure in neon sneakers dart quietly back out of the shed cradling a suspiciously clean ceramic hat.',
        craftNote: 'Uses playful forensic details (misspelling, gummy worms, stick-figure ransom drawing) to flip a thriller prompt into crisp suburban comedy.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary Noir',
        title: 'A Bent Lowercase E',
        text: 'Out on Alder Creek Road, the four rusted tin mailboxes lean together beside the gravel turnoff like tired teeth, and our carrier often slips Mr. Hale\'s correspondence in with mine. Most weeks it is auction catalogs or crisp linen letters from European bookbinders. Tuesday afternoon, it was an unstamped gray envelope sealed with clear tape.\n\nInside lay a single sheet of heavy bond paper, typed on a vintage manual machine whose lowercase "e" struck half a millimeter high. The phrasing was startlingly polite: "Mr. Hale, you have until Thursday dusk to return the silver astrolabe to the boathouse shelf where you found it, along with four thousand in used twenties. Your nephew\'s boat engine has already been inspected for leaks. Do not test our patience."\n\nA cold stillness dropped over my kitchen. I did not know much about Arthur Hale, other than that he kept his porch light off after eight and spoke with quiet old-world courtesy whenever we met fetching wood. Yet looking closely at the page under my desk lamp, my thumb froze against the table edge. Three weeks ago, when Mr. Hale left a typed thank-you card on my doorstep for plowing his driveway after the March storm, every lowercase "e" on that card had lifted half a millimeter above the baseline too. Slowly I folded the ransom note back along its crease, wondering whether I was looking at a crime aimed at my neighbor, or a stage set he had quietly typed for himself.',
        craftNote: 'Delivers a sleek noir twist built entirely from one concrete physical clue (the bent typewriter key), transforming bystander suspense into psychological enigma.',
      },
    ],
  },

  'c13-014': {
    id: 'c13-014',
    intro: 'Classic comic fiction adores a schemer who works twice as hard dodging a chore as the chore itself would have taken. Borrow the energy of Tom Sawyer whitewashing the fence, then let the target prove sharper, luckier, or more enthusiastic than your narrator bargained for.',
    jaIntro: '嫌な仕事を押しつけようとして、かえって本業以上に頭をひねる企みは、古今東西の喜劇の王道です。相手が予想以上に鋭かったり、運が良すぎたりして企みが鮮やかに裏目に出る展開を楽しく描いてみましょう。',
    styles: ['Narrative', 'Humorous', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'The Pitch & Smooth Persuasion',
          jaTheme: 'うまい口車と持ち上げ作戦',
          items: [
            {
              term: 'talk someone into',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Persuade someone to agree to something they did not initially plan to do.',
              example: 'I managed to talk my cousin into sweeping the garage by calling it an antique treasure hunt.',
            },
            {
              term: 'lay it on thick',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Exaggerate praise or flattery heavily to steer someone\'s ego.',
              example: 'He laid it on thick about my "natural eye for color" before handing me the paint roller.',
            },
            {
              term: 'butter up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Flatter someone warmly just before asking them for an awkward favor.',
              example: 'Bringing me an iced coffee at nine in the morning was a classic attempt to butter me up.',
            },
            {
              term: 'sly',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Quietly clever and mildly mischievous when steering a scheme.',
              example: 'He gave a sly glance at the broom closet and framed the mess as an "executive showcase".',
            },
            {
              term: 'pitch',
              pos: 'verb',
              depth: 'core',
              meaning: 'Present an ordinary or dull task as an exciting opportunity.',
              example: 'She pitched organizing three years of damp receipts as "hands-on financial detective work".',
            },
          ],
        },
        {
          theme: 'The Complication & Reversal',
          jaTheme: '計画のほころびと逆転劇',
          items: [
            {
              term: 'backfire',
              pos: 'verb',
              depth: 'core',
              meaning: 'Produce the exact opposite of the clever outcome you planned.',
              example: 'The plan backfired gloriously the moment the vice president noticed how neatly the shelves looked.',
            },
            {
              term: 'turn the tables',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Flip a disadvantageous situation so the schemer ends up on the losing side.',
              example: 'Within twenty minutes, my brother-in-law had turned the tables and handed me the paint scraper.',
            },
            {
              term: 'call one\'s bluff',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Challenge a boast or pretense directly, forcing the speaker to back it up.',
              example: 'She smiled brightly and called my bluff by insisting I supervise every box personally.',
            },
            {
              term: 'dig oneself deeper',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Make an awkward trap even worse by sticking stubbornly to a lie.',
              example: 'Rather than confessing, I kept nodding along and dug myself deeper into the committee.',
            },
          ],
        },
        {
          theme: 'Comic Karma & Sheepish Surrender',
          jaTheme: '自業自得と苦笑いの降参',
          items: [
            {
              term: 'sheepish',
              pos: 'adj',
              depth: 'core',
              meaning: 'Slightly embarrassed and guilty after being caught out.',
              example: 'I stood there holding twelve soggy garbage bags with a sheepish grin.',
            },
            {
              term: 'eat humble pie',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Accept defeat or embarrassment gracefully after acting too clever.',
              example: 'Paying my cousin fifty dollars to buy back my own old guitar felt like eating humble pie.',
            },
            {
              term: 'fair and square',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Won honestly according to the exact rules you yourself proposed.',
              example: 'I had promised him "finders keepers", so he walked away with the rare baseball card fair and square.',
            },
            {
              term: 'outsmart',
              pos: 'verb',
              depth: 'core',
              meaning: 'Defeat someone\'s scheme with sharper wit or calmer patience.',
              example: 'Being outsmarted by an energetic nineteen-year-old intern was genuinely humbling.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'All I had to do was rebrand [miserable chore] as "[flattering grand title]".',
          note: 'Sets up comic self-delusion cleanly in one punchy sentence.',
        },
        {
          frame: 'For the first [short time], I congratulated myself on my genius; then [unexpected twist].',
          note: 'Delivers classic comic reversal right at the peak of the narrator\'s smugness.',
        },
        {
          frame: 'By the end of the afternoon, [target] walked away with [unexpected reward], while I was stuck [worse version of original chore].',
          note: 'Lands crisp ironic symmetry in the final paragraph.',
        },
      ],
      distinctions: [
        {
          pair: 'persuade vs. manipulate',
          difference: 'Persuade argues openly for a genuine shared benefit; manipulate hides your real motive behind flattery or misleading framing.',
        },
        {
          pair: 'clever vs. sly',
          difference: 'Clever admires quick intelligence broadly; sly adds a playful, slightly sneaky wink of self-interest.',
        },
      ],
    },
    worksheet: {
      archetype: 'Fiction Scene & Dramatic Tension',
      jaArchetype: 'フィクションの場面とドラマの緊張',
      steps: [
        {
          id: 'w1',
          label: 'The Dreaded Chore',
          prompt: 'Pick one vividly unpleasant task (cleaning a spider-filled garage, reorganizing a supply closet, scraping a blistering porch, running a dull booth).',
        },
        {
          id: 'w2',
          label: 'Your Clever Rebrand',
          prompt: 'How does your narrator dress the chore up to tempt the target (flattery, exclusivity, fake challenge, or "treasure hunt")?',
        },
        {
          id: 'w3',
          label: 'How the Target Flips the Script',
          prompt: 'Does the target actually find something valuable, impress the boss so much it traps you, or quietly recognize the trick and steer you into worse work?',
        },
        {
          id: 'w4',
          label: 'The Final Ironic Image',
          prompt: 'Picture the closing tableau where the schemer pays the comic price while the target walks off smiling.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Finders Keepers in Aunt Linda\'s Garage',
        text: 'Last Saturday, Aunt Linda asked me to clean out her cramped back garage, which had not been swept since the late nineties and smelled strongly of wet cardboard and ambitious spiders. Naturally, I looked for a volunteer. My fourteen-year-old cousin, Toby, was bored on the porch scrolling on his phone.\n\nI leaned over the rail and pitched the job like a TV show. "Too bad I have to sort through Uncle Frank\'s old storage boxes alone," I sighed. "He used to collect vintage sports stuff in the eighties. Aunt Linda said whoever clears the shelves keeps anything cool they find." Toby\'s eyes lit up instantly. Within three minutes, he had grabbed the work gloves and marched straight into the cobwebs while I sat on a folding chair sipping lemonade.\n\nFor forty minutes, I felt like a master strategist. Then Toby emerged dusting off a small tin box tucked inside a rusty tackle kit. Inside lay a mint-condition 1986 rookie baseball card in a hard plastic sleeve, plus an unopened box of vintage camera lenses. He pulled up a price guide on his phone, whistled softly, and grinned at me. "Finders keepers, right? Oh, and the back corner is just twelve wet bags of old newspapers. Good luck!" He pocketed roughly four hundred dollars\' worth of treasure fair and square, leaving me holding a broom and a very sheepish smile.',
        craftNote: 'Delivers clean, rhythmic comic karma using a simple, recognizable premise and snappy dialogue.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'The Operations Visibility Initiative',
        text: 'When our office manager asked me to inventory the basement supply room before quarterly audits, I stared down at forty leaning towers of toner cartridges and dry highlighters and felt my soul exit my body. Then I spotted Kevin, our wildly enthusiastic summer intern, hovering near the printer asking if anyone needed help with "strategic workflow".\n\nI laid it on thick. "Kevin," I said, lowering my voice conspiratorially, "most interns never get real exposure to physical supply-chain logistics. If you map out the basement inventory and cut duplicate orders, leadership notices people who own the unglamorous systems."\n\nKevin practically sprinted down the stairwell with a clipboard. I returned to my desk smugly, expecting two quiet days of peace. Instead, by Thursday afternoon, Kevin had built a color-coded spreadsheet, discovered our office was paying three separate vendors for identical copy paper, and saved the branch six thousand dollars a year. At Friday\'s all-hands meeting, our vice president beamed at me across the conference table. "Brilliant delegation, Sam! Since you clearly have such a sharp vision for operations, I am appointing you permanent chair of the monthly multi-floor inventory audit. Kevin returns to school in August, so you will have the whole basement to yourself!" I clapped weakly while Kevin gave me two sincere thumbs up from across the room.',
        craftNote: 'Satirizes corporate jargon ("physical supply-chain logistics") to fuel the scheme, then lets the intern\'s genuine competence spring a hilarious boomerang trap.',
      },
      {
        depth: 'Advanced',
        angle: 'Wry & Literary',
        title: 'Primer Coat on the South Porch',
        text: 'My mother\'s back porch needed stripping, sanding, and two full coats of cream enamel before the autumn rains, a weekend of blistered palms and paint flecks in the eyelashes I was prepared to dodge by almost any diplomatic means. Luckily, my brother-in-law, Gerald, possesses two dependable traits: immaculate woodworking skills and an absolute inability to watch anyone else do a task slightly wrong.\n\nAt nine o\'clock on Saturday, I wandered onto the lawn carrying a cheap bristle brush and remarked mildly to Gerald over his coffee that I planned to paint straight over the flaking old varnish because "nobody really looks at the spindles anyway." Gerald set his mug down with an audible clink. Within ten minutes, he had gently confiscated my brush, lectured me briefly on oil-based primer, and set up his folding sawhorses with theatrical authority.\n\nI retreated toward the hammock, savoring a quiet victory, until Gerald called out pleasantly from the top step. "Since you do not have the wrist for trim work, Owen, I grabbed you the heavy wire brush and knee pads from my trunk. Crawl underneath the lattice and scrape the damp joists before noon so I can prime cleanly. Oh, and Laura brought iced coffee for the crew, once you finish down there." Peering back from under the cobwebbed crawlspace an hour later, I saw Gerald chatting comfortably in the sunshine with two admiring neighbors while my forehead collected a fresh stripe of peeling beige dust.',
        craftNote: 'Turns psychological manipulation into a dry battle of manners; Gerald\'s serene counter-move elevates the farce into crisp character comedy.',
      },
    ],
  },

  'c13-015': {
    id: 'c13-015',
    intro: 'Flowers arriving at a workplace turn an ordinary afternoon into instant office theater: everyone peeks over their monitors, invents a romance, and waits for you to open the tiny envelope. Play with that public curiosity by steering the mystery toward warmth, workplace comedy, or an unexpected plot twist nobody in the room sees coming.',
    jaIntro: '職場に届く差出人不明の花束は、フロア全体をたちまち好奇心の渦に巻き込みます。周囲がロマンスを期待して見守る中、小さなカードの文面が温かな再会なのか、笑える仕掛けなのか、あるいは緊迫した合図なのか、意外な着地を狙ってみましょう。',
    styles: ['Narrative', 'Conversational', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'Office Buzz & Public Curiosity',
          jaTheme: '職場のざわめきと好奇の視線',
          items: [
            {
              term: 'turn heads',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Attract immediate, noticeable stares as something striking passes by.',
              example: 'The florist carrying two dozen crimson roses turned heads all the way from reception to my desk.',
            },
            {
              term: 'crane one\'s neck',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Stretch your neck subtly to get a better view of something happening nearby.',
              example: 'Three accountants craned their necks over the cubicle dividers pretending to ask about spreadsheets.',
            },
            {
              term: 'buzz with gossip',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Fill quickly with whispered speculation and playful guesses.',
              example: 'By lunchtime, the entire fourth floor was buzzing with gossip about my mysterious admirer.',
            },
            {
              term: 'raise an eyebrow',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Signal quiet surprise, skepticism, or amused curiosity.',
              example: 'My manager walked past, spotted the huge vase beside my keyboard, and raised an eyebrow.',
            },
            {
              term: 'play coy',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Pretend to be shy or secretive while enjoying people\'s curiosity.',
              example: 'Even though I was genuinely baffled, everyone assumed I was just playing coy.',
            },
          ],
        },
        {
          theme: 'The Envelope & Cryptic Clue',
          jaTheme: '小さなカードと意味深な文面',
          items: [
            {
              term: 'cryptic',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Mysterious and deliberately hard to decode at first glance.',
              example: 'The unsigned card held only one cryptic line printed in crisp block letters.',
            },
            {
              term: 'unsigned',
              pos: 'adj',
              depth: 'core',
              meaning: 'Lacking any sender name or initials at the bottom.',
              example: 'Flipping the small square card over twice confirmed it was completely unsigned.',
            },
            {
              term: 'slanted handwriting',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Distinctive penmanship leaning at a recognizable angle.',
              example: 'Only after studying the slanted handwriting a third time did I spot the tiny circles over the i\'s.',
            },
            {
              term: 'crisp cardstock',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Firm, smooth heavy paper used for gift cards or formal notes.',
              example: 'I slid the crisp cardstock from its miniature envelope while four coworkers watched.',
            },
          ],
        },
        {
          theme: 'Unmasking the Twist',
          jaTheme: '意外な正体と種明かし',
          items: [
            {
              term: 'put two and two together',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Connect small details suddenly and figure out the true answer.',
              example: 'When the florist handed over a box of glaze donuts too, I finally put two and two together.',
            },
            {
              term: 'burst out laughing',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Laugh suddenly and loudly as tension breaks into amusement.',
              example: 'Expecting a love poem, I read the punchline and burst out laughing at my desk.',
            },
            {
              term: 'plot twist',
              pos: 'noun',
              depth: 'core',
              meaning: 'An unexpected turn that completely reframes what everyone assumed.',
              example: 'Nobody in marketing expected the bouquet\'s plot twist to involve an unpaid sports bet.',
            },
            {
              term: 'unexpected source',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A sender or origin you would never have guessed first.',
              example: 'Sometimes the most thoughtful reminder arrives from an unexpected source.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'The flowers themselves were [unexpected detail]; it was the tiny card tucked inside that made [reaction].',
          note: 'Uses the flowers\' specific style (tulips, roses, dried thistles) to foreshadow the reveal.',
        },
        {
          frame: 'Across the aisle, [coworkers\' comic reaction], completely convinced that [false assumption].',
          note: 'Builds social momentum so the real sender lands with sharper contrast.',
        },
        {
          frame: 'I read the line twice before recognizing [small personal signature or hidden clue].',
          note: 'Lets the narrator earn the realization actively rather than having it handed over.',
        },
      ],
      distinctions: [
        {
          pair: 'cryptic vs. vague',
          difference: 'Vague means accidental lack of clarity or lazy phrasing; cryptic means intentionally coded for one specific reader to decipher.',
        },
        {
          pair: 'flattered vs. suspicious',
          difference: 'Flattered glows warmly at unexpected admiration; suspicious tightens up and scans for a hidden prank, catch, or warning.',
        },
      ],
    },
    worksheet: {
      archetype: 'Fiction Scene & Dramatic Tension',
      jaArchetype: 'フィクションの場面とドラマの緊張',
      steps: [
        {
          id: 'w1',
          label: 'The Flowers & Office Reaction',
          prompt: 'Choose the exact flowers (cheerful tulips, dramatic roses, strange winter thistles) and show two coworkers reacting immediately.',
        },
        {
          id: 'w2',
          label: 'The Exact Words on the Card',
          prompt: 'Draft the short unsigned message (1 to 2 lines) so it sounds mysterious or romantic on first read, then shifts meaning at the reveal.',
        },
        {
          id: 'w3',
          label: 'The Clue That Unlocks It',
          prompt: 'Plant one small detail (handwriting quirk, flower choice, inside joke, or date) that lets your narrator identify the sender.',
        },
        {
          id: 'w4',
          label: 'The Reveal (Warm, Funny, or Suspenseful)',
          prompt: 'Decide who actually sent it (a retired mentor, a competitive coworker, a whistleblower source, or an estranged sibling) and end on a crisp beat.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'White Tulips in Tax Season',
        text: 'February fourteenth falls right in the middle of our accounting firm\'s busiest stretch, when desks vanish under yellow folders and everyone smells faintly of burnt break-room coffee. I was staring blearily at a client spreadsheet when our receptionist set a bright glass pitcher of crisp white tulips beside my monitor. Immediately, two junior associates craned their necks over the divider, grinning.\n\n"Secret admirer?" whispered Jason, tossing a paperclip onto my desk.\n\n"Unlikely," I laughed, pulling the tiny envelope from its plastic fork. Inside, the card was unsigned: "For surviving another February without losing your laugh. Remember to step outside before five. - A Fellow Refugee."\n\nEveryone around me buzzed with gossip, guessing names from the sales floor or my neighborhood gym. I smiled and played coy, mostly because I had already put two and two together. Nobody else in the building knew that white tulips were my favorite, and only one person I had ever worked with dotted his lowercase i\'s with tiny hollow circles instead of dots: Arthur, my mentor of six years, who had retired to Oregon last autumn. I snapped a quick photo of the flowers beside my messy stack of folders and texted him back: "Still here, still laughing. Thanks, boss."',
        craftNote: 'Uses warm workplace detail and one subtle handwriting clue (hollow circles over the i\'s) to subvert romance expectations into enduring mentorship.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Two Dozen Roses and a Freight Elevator',
        text: 'Nothing disrupts an open-plan marketing office faster than a delivery driver carrying two dozen dramatic red roses wrapped in glossy black paper. By the time he set the monstrous bouquet next to my coffee mug, six coworkers had magically invented urgent reasons to walk past my cubicle.\n\nI slid out the crisp cardstock, braced for a delivery mistake, and read the bold slanted writing: "You beat me fair and square on Sunday. Meet me by the freight elevator at 3:00 for the rest of what I owe you." Naturally, I read that line with a completely deadpan expression, tucked the card smoothly into my blazer pocket, and went back to typing. Within ten minutes, half the floor was whispering like characters in a period drama.\n\nAt exactly three o\'clock, with two brave volunteers pretending to check the recycling bin near the service corridor, the heavy metal freight doors rattled open. Out stepped Marcus from analytics wearing a sour grin and balancing a massive pink bakery box of maple crullers. "Enjoy your ridiculous victory," he muttered, shoving the box into my chest. "And next year I am not letting you pick the coin toss AND the final score. Also, the florist gave me half off because a wedding canceled." I bit into a warm donut while my spying coworkers stared in stunned disappointment.',
        craftNote: 'Plays deliberately with office eavesdropping, keeping the narrator deadpan so the mundane sports-bet payoff lands with crisp comic contrast.',
      },
      {
        depth: 'Advanced',
        angle: 'Suspenseful',
        title: 'Winter Thistles for the Metro Desk',
        text: 'Every Valentine\'s Day, the newsroom turned briefly cheerful as bouquets drifted between editors\' desks like brightly colored apologies. Nobody ever sent flowers to the municipal records desk, which is why the courier\'s arrival stopped two reporters mid-sentence. What he placed beside my stack of city-council binders was not roses at all, but a stark, sculptural bundle of dried silver eucalyptus and pale blue winter thistles wrapped in plain butcher paper.\n\n"Well, somebody has dark taste," joked Luis from the sports desk, leaning over my shoulder to peek. "Read the card."\n\nI slipped the small white square out cleanly, shielding it slightly with my elbow. There was no signature, no florist logo, only two neat lines printed on cheap office-laser paper: "Pretty flowers for a quiet holiday. Stop digging in the 2022 permits. Try the 2019 harbor ledger instead."\n\nMy pulse steadied into cool, sudden focus. For three weeks I had been chasing a stalled waterfront paving contract that seemed to disappear into thin air after 2021. Smiling brightly for Luis\'s sake, I tucked the card into my inner coat pocket and murmured, "Just my weird cousin from Portland." Once the afternoon chatter moved back to dinner reservations, I logged into the archived city basement index, typed "2019 Harbor", and watched forty-two misfiled invoices flicker onto my screen.',
        craftNote: 'Matches the flowers themselves (dried eucalyptus and thistles) to an investigative thriller tone, contrasting bright newsroom romance against cold journalistic stakes.',
      },
    ],
  },

  // =========================================================================
  // t13-c: Speculative Worlds, Supernatural & What-Ifs (7 prompts)
  // =========================================================================

  'c13-001': {
    id: 'c13-001',
    intro: 'Flipping a ghost story into the ghost\'s own eyes immediately changes the rules of horror: the real intruders are often the noisy, oblivious living people unpacking cardboard boxes in your hallway. Play your ghost as wistfully affectionate, hilariously petty about bad home renovations, or quietly atmospheric and fading at the edges of memory.',
    jaIntro: '怪談を幽霊の視点に裏返すと、不気味な侵入者はむしろ土足で暮らし始める「生きた人間」のほうに変わります。新住民を温かく見守る幽霊、趣味の悪い模様替えに憤慨する幽霊、記憶が薄れゆく静かな幽霊など、独自の気質を与えてみましょう。',
    styles: ['Narrative', 'Literary', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'Unseen Presence & Quiet Haunting',
          jaTheme: '目に見えぬ気配と静かな佇まい',
          items: [
            {
              term: 'linger',
              pos: 'verb',
              depth: 'core',
              meaning: 'Remain behind in a room or place longer than you were meant to stay.',
              example: 'Most spirits moved on by autumn, yet I lingered near the sunroom windows out of sheer stubbornness.',
            },
            {
              term: 'eerie stillness',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A noticeable, hushed quiet that settles when something unseen enters a room.',
              example: 'Whenever I passed through the upstairs landing, an eerie stillness followed my hem.',
            },
            {
              term: 'drift through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Pass effortlessly across walls, doorways, or air without weight.',
              example: 'It took me three months to remember I could drift through locked cellar doors instead of knocking.',
            },
            {
              term: 'chill the air',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Make a room noticeably colder simply by standing nearby.',
              example: 'I never meant to chill the air around her shoulders; I only leaned closer to read her soup recipe.',
            },
            {
              term: 'unnoticed',
              pos: 'adj',
              depth: 'core',
              meaning: 'Present in plain sight yet completely missed by everyone living.',
              example: 'After forty years of going unnoticed, even a stray glance from a cat felt startling.',
            },
          ],
        },
        {
          theme: 'Watching the Living & Small Mischief',
          jaTheme: '生者の観察とささやかないたずら',
          items: [
            {
              term: 'oblivious',
              pos: 'adj',
              depth: 'core',
              meaning: 'Completely unaware of someone standing right beside them.',
              example: 'The new owner whistled happily while painting my walnut paneling beige, totally oblivious to my outrage.',
            },
            {
              term: 'make oneself at home',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Settle comfortably into a space and rearrange it to suit your own habits.',
              example: 'Within two days of closing escrow, the young couple had made themselves at home in my kitchen.',
            },
            {
              term: 'rearrange',
              pos: 'verb',
              depth: 'core',
              meaning: 'Shift objects quietly out of their expected spots.',
              example: 'Every Thursday I spent twenty exhausting minutes rearranging his cheap plastic coasters.',
            },
            {
              term: 'peer over',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Lean closely behind someone\'s shoulder to inspect what they are doing.',
              example: 'I peered over his laptop, horrified to see him ordering velvet bar stools online.',
            },
          ],
        },
        {
          theme: 'Memory, Tether & Letting Go',
          jaTheme: '記憶の糸と手放すとき',
          items: [
            {
              term: 'unfinished business',
              pos: 'noun',
              depth: 'core',
              meaning: 'An unresolved emotional tie or regret keeping someone from moving on.',
              example: 'Books claim ghosts stay for dramatic unfinished business; mine was mostly worrying about the oak floorboards.',
            },
            {
              term: 'tethered',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Quietly anchored to one room, person, or season as if by an invisible cord.',
              example: 'I remained tethered to platform two long after the brass station clock stopped keeping accurate time.',
            },
            {
              term: 'fade',
              pos: 'verb',
              depth: 'core',
              meaning: 'Grow thinner, paler, or dimmer in sound, memory, or shape.',
              example: 'My own middle name had faded years ago, leaving only the smell of wet cedar and salt air.',
            },
            {
              term: 'let go',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Release attachment peacefully and accept moving onward.',
              example: 'Watching them finally season the stew properly made it oddly easier to let go.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Living people always assume ghosts want [cliche]; in truth, all I ever wanted was [specific human quirk].',
          note: 'Immediately establishes an original voice by subverting standard haunted-house expectations.',
        },
        {
          frame: 'It takes [unexpected effort] just to move [tiny physical object], so I save my strength for [petty or tender moment].',
          note: 'Creates crisp speculative rules that ground the ghost\'s actions in real stakes.',
        },
        {
          frame: 'For the first time in [years], [living character] paused and looked [almost directly at the ghost].',
          note: 'Delivers a spine-tingling or deeply moving turn without needing loud jump scares.',
        },
      ],
      distinctions: [
        {
          pair: 'eerie vs. terrifying',
          difference: 'Eerie creates quiet, lingering strangeness and goosebumps; terrifying triggers sharp panic and dread.',
        },
        {
          pair: 'haunt vs. linger',
          difference: 'Haunt implies actively unsettling or claiming a place; linger suggests remaining softly out of fondness, habit, or reluctance to leave.',
        },
      ],
    },
    worksheet: {
      archetype: 'Speculative Worldbuilding',
      jaArchetype: '思弁的世界観の構築',
      steps: [
        {
          id: 'w1',
          label: 'Your Ghost\'s Temperament & Rule',
          prompt: 'Decide your ghost\'s personality (affectionate elder, fussy artisan, lonely commuter) and one concrete limit on what they can touch or affect.',
        },
        {
          id: 'w2',
          label: 'What the Living Miss',
          prompt: 'Describe two sensory details your ghost notices in the space (radiator ticks, router glow, salt air, wet mug rings) that living people ignore.',
        },
        {
          id: 'w3',
          label: 'The Quiet Disruption Tonight',
          prompt: 'What happens today that breaks the ghost\'s routine: a renovation disaster, a terrible recipe, or someone nearly noticing them?',
        },
        {
          id: 'w4',
          label: 'The Final Gesture',
          prompt: 'Choose one tiny physical trace the ghost leaves behind (a slid coaster, a tilted frame, a warmed bench) to end the scene.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Mind the Salt, Sweetheart',
        text: 'Movies make being a ghost look exhausting: rattling chains, howling in attics, slamming doors for no sensible reason. Frankly, I had enough housework when I was alive. I stayed in my old yellow farmhouse simply because the morning sun hits the kitchen tile so nicely, and I enjoy seeing who moves in next.\n\nThe newest tenants are a young married couple in their late twenties who adore the house and have absolutely no idea how to cook. For three weeks I hovered near the pantry, unnoticed, watching them burn garlic twice and boil pasta until it looked discouraged. Last Tuesday, the husband stood frowning over a pot of tomato soup, muttering that it tasted flat. Moving physical things takes real concentration for me, like pushing a heavy marble uphill with my chin, yet I could not bear to watch another sad dinner.\n\nWhile he turned to grab a ladle, I gathered a cool breath and slid the ceramic salt jar two inches closer to the stove, along with the dried basil. He turned back, blinked at the jars, and looked sheepishly at his wife. "Did you move these?" he asked. She laughed from the doorway and shook her head. Still, he shrugged, added a pinch of both, tasted the spoon, and smiled wide. Leaving a clean wooden coaster beside his mug on my way back to the sunlit armchair, I thought maybe I would stick around at least until they figured out pie crust.',
        craftNote: 'Uses warm, accessible adult voice and an imaginative physical rule ("like pushing a heavy marble uphill") to create an endearing domestic ghost.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Three Degrees to the Left',
        text: 'I spent four honest decades hand-planing the walnut wainscoting in this townhouse before a weak heart took me in 1923. Imagine my disbelief when two cheerful software consultants bought the place in April, walked straight past my dovetailed bookshelves, and announced they were going for "minimalist coastal gray".\n\nI tried the classic haunting techniques first, purely out of architectural self-defense. I chilled the parlor air to fifty-four degrees while they tested matte paint swatches. They merely put on fleece vests and praised the "vintage draft charm". Next, I flickered the dining-room chandelier during dinner. The taller one immediately pulled out his phone and ordered smart LED strips to replace my brass fixture. Unbelievable.\n\nSince scaring modern homeowners is clearly a lost art, I pivoted to psychological warfare within my modest energy budget. Every morning at three, I float into the hallway and tilt their framed motivational print ("Hustle Quietly") precisely three degrees to the left. Every evening, the shorter consultant straightens it with a tiny brass level, muttering about foundation settling. Last night I also hid their spare Wi-Fi router cord behind the antique radiator and turned their espresso machine switch off twice. If they touch my walnut trim with a single coat of primer tomorrow, I am learning how to unspool toilet paper.',
        craftNote: 'Mines crisp generational satire by pitting a proud 1920s craftsman against modern home-renovation tropes, keeping the ghost\'s petty tactics hilariously specific.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary & Atmospheric',
        title: 'Bench Three, Northbound',
        text: 'After enough decades, a ghost does not remember the cause of death or even the color of his own coat; what remains is texture. I am tethered to the third wooden bench on the northbound coastal platform, made mostly of salt wind off the breakwater, the dry rattle of November oak leaves, and the soft brass click of suitcases snapping shut before the 10:15 local.\n\nMost evenings pass cleanly through me. Commuters hurry past with headphones sealing out the surf, looking straight through my shoulders at the digital departure board. I do not resent them. Watching living faces brighten when a loved one steps down from the lighted carriage is a thin, decent kind of warmth, like standing near a bakery vent in winter.\n\nTonight, though, sleet slanted beneath the tin canopy, and only one woman waited on the platform, her wool coat damp along the collar and her eyes hollowed by the quiet fatigue of a hospital visit. She sat on the left side of bench three, pulled her scarf tighter, and stared out at the empty dark rails. Out of old, half-remembered courtesy, I drifted to the far edge so the chill around me would not reach her hands. Yet as the express horn sounded far down the marsh, she paused, glanced sideways at the empty wet planks beside her, and carefully shifted her canvas tote onto her lap to leave room. Neither of us spoke. When the train pulled in, the air around my chest felt briefly, startlingly light, as if a rusted latch had finally loosened.',
        craftNote: 'Trades plot gimmickry for pure sensory atmosphere and restrained human grace; shows memory thinning into texture and ends on a hushed, resonant hint of release.',
      },
    ],
  },

  'c13-002': {
    id: 'c13-002',
    intro: 'Skipping the superhero cape makes accidental flight ten times more vivid: think of the startled stumble off a porch step, the sudden terror of dropping your shoes, or the odd practical problem of where to land without alerting half the neighborhood. Anchor impossible physics in grounded physical sensation.',
    jaIntro: 'ヒーローのマントを脱ぎ捨てて「偶然飛べてしまった日常」として描くと、物語は一気にリアルな手触りを帯びます。玄関の段差で足を踏み外した瞬間の浮遊感、周囲の目への焦り、着地のぎこちなさなど、身体感覚から空を立ち上げてみましょう。',
    styles: ['Narrative', 'Descriptive', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'First Lift & Weightless Sensation',
          jaTheme: '浮き上がる瞬間と無重力の感触',
          items: [
            {
              term: 'weightless',
              pos: 'adj',
              depth: 'core',
              meaning: 'Completely free of the usual pull of gravity.',
              example: 'For two dizzy seconds, my boots hung weightless above the wet gravel driveway.',
            },
            {
              term: 'hover',
              pos: 'verb',
              depth: 'core',
              meaning: 'Remain suspended steadily in midair without climbing or falling.',
              example: 'Instead of hitting the stairs, I hovered awkwardly beside the porch light.',
            },
            {
              term: 'stomach lurch',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Feel a sudden rolling drop inside your gut, like cresting a hill too fast.',
              example: 'My stomach lurched the second my toes cleared the top of the maple hedge.',
            },
            {
              term: 'catch a draft',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Be lifted gently upward or sideways by a passing current of air.',
              example: 'Leaning left made me catch a warm evening draft rising off the bakery roof.',
            },
            {
              term: 'buoyant',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Light, effortlessly supported, as if resting on deep invisible water.',
              example: 'The cool October air felt oddly buoyant beneath my ribs, holding me like a calm tide.',
            },
          ],
        },
        {
          theme: 'Balance, Panic & Learning Control',
          jaTheme: '戸惑い・バランス・飛び方の習得',
          items: [
            {
              term: 'flail',
              pos: 'verb',
              depth: 'core',
              meaning: 'Wave arms or legs wildly while trying to regain control.',
              example: 'Flailing my elbows only spun me slowly in a dignified circle above the mailbox.',
            },
            {
              term: 'steady oneself',
              pos: 'verb',
              depth: 'core',
              meaning: 'Calm panicked movement and find a balanced posture again.',
              example: 'I exhaled slowly, tucked my chin, and steadied myself parallel to the telephone wires.',
            },
            {
              term: 'get the hang of',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Gradually learn the physical trick of doing something unfamiliar.',
              example: 'Within twenty minutes, I began to get the hang of banking left by shifting my shoulders.',
            },
            {
              term: 'heady',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Exciting in an intense, slightly dizzying way.',
              example: 'A heady rush replaced fear the first time I drifted past the fourth-floor windows.',
            },
          ],
        },
        {
          theme: 'Secrecy & the View From Above',
          jaTheme: '秘密の保持と上空からの景色',
          items: [
            {
              term: 'keep under wraps',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Keep an astonishing secret hidden from public view.',
              example: 'My first serious thought at twenty feet was how to keep this completely under wraps.',
            },
            {
              term: 'bird\'s-eye view',
              pos: 'noun',
              depth: 'core',
              meaning: 'A wide, clear downward perspective seen from high above.',
              example: 'From a bird\'s-eye view, my tangled neighborhood looked calm, green, and surprisingly small.',
            },
            {
              term: 'unseen',
              pos: 'adj',
              depth: 'core',
              meaning: 'Moving quietly above or apart where nobody notices you.',
              example: 'Drifting unseen above glowing kitchen skylights felt like sneaking behind the curtain of the city.',
            },
            {
              term: 'exhilaration',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Clean, bright joy mixed with physical adrenaline.',
              example: 'Once the panic faded, pure exhilaration steadied my breath.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I braced for [ordinary impact or fall], only to realize [impossible physical stillness].',
          note: 'Creates crisp comedic or breathless astonishment right at the discovery beat.',
        },
        {
          frame: 'Nobody tells you that flying feels less like [movie cliche] and more like [grounded sensory comparison].',
          note: 'Makes the speculative physics immediately believable through tactile metaphor.',
        },
        {
          frame: 'Below me, [tiny mundane neighborhood sight], while I hung [height] in the [light/weather].',
          note: 'Contrasts domestic normalcy below against the surreal freedom above.',
        },
      ],
      distinctions: [
        {
          pair: 'float vs. soar',
          difference: 'Float implies gentle, low, somewhat tentative drifting; soar implies confident, sweeping speed high across open air.',
        },
        {
          pair: 'dizzying vs. exhilarating',
          difference: 'Dizzying leans toward disorientation and vertigo; exhilarating combines sharp height with clean joy and aliveness.',
        },
      ],
    },
    worksheet: {
      archetype: 'Speculative Worldbuilding',
      jaArchetype: '思弁的世界観の構築',
      steps: [
        {
          id: 'w1',
          label: 'The Accidental Trigger',
          prompt: 'Pick the unglamorous ordinary moment flight first happens (tripping with laundry, leaping a puddle, stepping off a curb, leaning into wind).',
        },
        {
          id: 'w2',
          label: 'How Flight Actually Feels in the Body',
          prompt: 'Describe the physical rule: does it feel like treading deep water, leaning on a bicycle, or holding your breath?',
        },
        {
          id: 'w3',
          label: 'The Immediate Practical Problem',
          prompt: 'What interrupts the wonder right away: a neighbor walking a dog, street cameras, slipping shoes, or figuring out how to get back down?',
        },
        {
          id: 'w4',
          label: 'What You See Before Touching Down',
          prompt: 'Capture one striking sight from above (rooftop gardens, illuminated apartments, a quiet highway) that changes how your character feels about home.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Narrative',
        title: 'Two Feet Above the Gravel',
        text: 'I did not discover I could fly on a mountain cliff. I discovered it on a Tuesday evening while carrying an overflowing plastic basket of warm towels down my back porch steps. My wet sandal caught the wooden edge, my legs kicked out, and I squeezed my eyes shut waiting for bruised knees on the gravel.\n\nThe impact never arrived. Opening one eye cautiously, I found myself hovering two feet above the walkway, still hugging the laundry basket against my chest while a single rolled sock tumbled harmlessly onto the grass below. My stomach lurched. When I flailed my elbow to grab the railing, I merely drifted backward three feet and bumped gently against the cedar hedge.\n\nFor ten breathless minutes, I forgot about dinner entirely. Holding my breath slightly made me rise; relaxing my shoulders lowered me back toward the daisies, almost like treading calm water in a deep pool. Just as I floated up level with the gutter to retrieve a tennis ball I had lost two summers ago, my neighbor\'s beagle trotted around the fence corner and barked once in deep confusion. I dropped hastily onto the lawn, grabbed my basket, and marched straight inside with my heart pounding, wondering how on earth I was going to wait until dark to try the roof.',
        craftNote: 'Grounds wonder in crisp backyard details (warm towels, a lost tennis ball, a puzzled beagle) and gives flight clear physical mechanics.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Airspace Violations on Eighth Street',
        text: 'Every comic book skips the deeply awkward logistical phase of flight. For instance, when I hopped cleanly over a rain-filled crosswalk puddle on my way to the 8:15 train and simply forgot to come back down, my first thought was not "I can save the world." My first thought was "My left loafer is loose, and if it hits a taxi windshield, I will never live it down."\n\nHovering eighteen inches above the white crosswalk stripe while a delivery cyclist coasted smoothly underneath me, I tried to look casual, which is surprisingly difficult when your knees are dangling horizontally over midtown traffic. Thankfully, nine out of ten commuters never look above shoulder height before coffee. Only a toddler in a stroller pointed silently at my hovering briefcase and applauded.\n\nBanking awkwardly into a narrow alley beside a dry cleaner, I finally got the hang of lowering my altitude by tucking my heels and thinking heavily about taxes. Once my soles kissed concrete again, I stood panting beside a dumpster, patting my blazer flat. Clearly I would need to keep this under wraps: no aviation license, terrible core strength, and winter wind chill at fifty feet sounded miserable. Still, glancing up at the gridlocked morning avenue, I figured hovering four inches above puddles might save me forty dollars a year in shoe repair.',
        craftNote: 'Explores the comedic logistics of unexpected powers with sharp urban observation and self-deprecating restraint.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary & Sensory',
        title: 'Above the Lit Kitchens',
        text: 'It happened on the top deck of the municipal parking garage three evenings after my aunt\'s funeral, when the town below was settling into that soft slate-blue hour between headlights and lamps. I had climbed the concrete stairwell simply to get away from polite casseroles and hushed living rooms. Leaning my forearms along the low parapet, I let a warm October gust push against my collarbone, stepped half a foot higher onto the concrete curb, and felt gravity quietly unfasten.\n\nThere was no wind roar, no sudden lunge, only a cool, buoyant lift beneath my ribs as if the dusk itself had grown dense enough to hold me. For a terrified heartbeat I clutched the concrete edge with white fingers; then I let go and drifted three yards out past the stairwell roof. Below, the parking deck shrank into tidy painted lines.\n\nI did not climb toward the clouds. Instead, steadying myself with tiny shifts of my palms, I glided softly at fourth-story height down the length of Maple Avenue. Through uncurtained upper windows, strangers moved inside bright yellow squares: an old man stirring a silver pot, two kids wrestling over a couch cushion, a woman watering fern fronds beside a glowing radio. Nobody looked up. Suspended unseen in the cool cedar-scented dark, the tight grief behind my sternum eased for the first time all week, lightened simply by watching how much quiet life kept burning behind glass.',
        craftNote: 'Transforms a classic wish-fulfillment premise into luminous literary prose, anchoring altitude in quiet grief and intimate glimpses of ordinary life below.',
      },
    ],
  },

  'c13-003': {
    id: 'c13-003',
    intro: 'Being trapped inside a game or smartphone app becomes unforgettable when you lean into its literal interface rules: invisible boundary walls, three-line NPC dialogue loops, overdue notification banners, or blurred map tiles. Let your character escape not by raw strength, but by exploiting the program\'s own quirky logic.',
    jaIntro: 'ゲームやアプリの内部に閉じ込められる設定の醍醐味は、「見えない壁」「3行しか話さない住民」「しつこい通知バナー」といったシステム固有のルールを物理空間として描くことにあります。力技ではなく、仕様の抜け道を突いて脱出を試みましょう。',
    styles: ['Narrative', 'Descriptive', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'Interface Turned Physical World',
          jaTheme: '物理空間になった画面と仕様',
          items: [
            {
              term: 'invisible wall',
              pos: 'noun',
              depth: 'core',
              meaning: 'An unseen barrier at the edge of a digital map that blocks movement abruptly.',
              example: 'Two steps past the painted meadow fence, my palms smacked flat against a humming invisible wall.',
            },
            {
              term: 'loop',
              pos: 'verb',
              depth: 'core',
              meaning: 'Repeat the exact same phrase, motion, or soundtrack endlessly.',
              example: 'The cheerful shopkeeper looped the same four words about turnip prices every time I asked for help.',
            },
            {
              term: 'glitch',
              pos: 'noun',
              depth: 'core',
              meaning: 'A brief visual or behavioral flaw where digital reality flickers or breaks.',
              example: 'Near the northern pier, a tiny shimmering glitch exposed raw white grid lines underneath the grass.',
            },
            {
              term: 'render',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Draw and materialize visually as you move closer inside a digital space.',
              example: 'Faraway pine trees refused to render properly, hanging like flat cardboard cutouts in the mist.',
            },
            {
              term: 'pixelated',
              pos: 'adj',
              depth: 'core',
              meaning: 'Visibly composed of crisp square blocks instead of smooth natural edges.',
              example: 'Looking down at my sleeves, I realized even my wool cardigan had turned softly pixelated.',
            },
          ],
        },
        {
          theme: 'Testing Logic & Finding Exploits',
          jaTheme: '仕組みの検証とバグの発見',
          items: [
            {
              term: 'exploit a loophole',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Use an unintended gap in the rules to achieve something supposedly impossible.',
              example: 'If brute force failed, my only way out was to exploit a loophole in the reward counter.',
            },
            {
              term: 'trigger',
              pos: 'verb',
              depth: 'core',
              meaning: 'Set off a programmed reaction, cutscene, or hidden system prompt.',
              example: 'Handing the blacksmith an uncataloged item might trigger an error screen.',
            },
            {
              term: 'hit a dead end',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Reach a point where your current plan cannot go any further.',
              example: 'Every stairwell inside the calendar app hit a dead end at midnight on December 31.',
            },
            {
              term: 'work around',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Find a clever detour past a rigid restriction.',
              example: 'I could not delete the overdue tasks, so I had to work around the streak penalty instead.',
            },
          ],
        },
        {
          theme: 'Persistence & Breaking Out',
          jaTheme: '試行錯誤とログアウトへの道',
          items: [
            {
              term: 'trial and error',
              pos: 'noun',
              depth: 'core',
              meaning: 'Testing multiple strategies patiently until one finally succeeds.',
              example: 'Escaping a stubborn menu system took an hour of patient trial and error.',
            },
            {
              term: 'keep one\'s wits',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Stay alert, observant, and clever under disorienting pressure.',
              example: 'The cheerful flute soundtrack was maddening, yet I forced myself to keep my wits.',
            },
            {
              term: 'break the cycle',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Interrupt a repeating script so something genuinely new can happen.',
              example: 'Breaking the cycle meant refusing to harvest a single radish and walking straight into the error void.',
            },
            {
              term: 'snap back',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Return abruptly to normal physical reality.',
              example: 'The glowing white screen cracked outward, and I snapped back onto my living-room couch.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Everything looked delightfully familiar until I tried to [simple real-world action] and ran straight into [digital limit].',
          note: 'Turns cozy familiarity into sharp uncanny stakes within one clean sentence.',
        },
        {
          frame: 'The rules inside [game/app] were ruthlessly simple: [Rule 1], [Rule 2], and no [normal human option].',
          note: 'Defines the playground clearly so the reader can puzzle out the escape alongside your narrator.',
        },
        {
          frame: 'If the system could not handle [unexpected input], it would have to [forced crash/exit].',
          note: 'Signals clever problem-solving rather than lucky rescue.',
        },
      ],
      distinctions: [
        {
          pair: 'glitch vs. crash',
          difference: 'A glitch is a minor, survivable quirk or crack in how a system behaves; a crash shuts the entire system down abruptly.',
        },
        {
          pair: 'stuck vs. trapped',
          difference: 'Stuck feels frustrating and temporary (often comic); trapped carries higher claustrophobic stakes and real urgency to escape.',
        },
      ],
    },
    worksheet: {
      archetype: 'Speculative Worldbuilding',
      jaArchetype: '思弁的世界観の構築',
      steps: [
        {
          id: 'w1',
          label: 'Choose the Exact Game or App',
          prompt: 'Pick one specific environment (a cozy farming RPG, a ruthless habit-tracker app, a silent 3D street-map app, a chess app, or a recipe timer).',
        },
        {
          id: 'w2',
          label: 'Three Sensory Details of Digital Physics',
          prompt: 'What looks, sounds, or feels weirdly wrong when experienced at human scale (flat sky, looping flute music, giant floating red badges)?',
        },
        {
          id: 'w3',
          label: 'The Failed Escape Attempt',
          prompt: 'Show one sensible try (walking past the border, asking an NPC, hitting "Back") that fails cleanly because of the app\'s design.',
        },
        {
          id: 'w4',
          label: 'The Clever Exploit',
          prompt: 'What loophole, edge case, or honest completion forces the program to release your character?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Narrative',
        title: 'Day Four of Turnip Season',
        text: 'At first, waking up inside my favorite cozy farming game seemed almost like a vacation. The pixelated sunshine smelled faintly of warm clover, nobody sent work emails, and my backpack somehow held twenty iron watering cans without feeling heavy. By afternoon, though, the bright eight-note flute melody looping overhead began to fray my nerves.\n\nWalking east past the turnip beds, my nose bumped flat against an invisible wall. Every villager I grabbed for help smiled kindly and looped the exact same sunny greeting: "Lovely weather for radishes! Visit the festival Saturday!" Nobody had a Settings menu. Nobody even blinked.\n\nIf I wanted to snap back to my couch, I had to break the script. Remembering an old player forum post about a memory bug in version 1.4, I marched down to the river, caught three identical silver minnows, and tried to hand one to the grumpy village blacksmith at precisely 5:59 p.m., right while his walking path switched from anvil to tavern. Normally, he only accepts copper ore or apple pie. Holding out the wet fish froze his boots mid-step. His cheerful dialogue box flickered into blank gray brackets, the bright blue sky split cleanly down the center into lines of glowing white code, and with a soft chime I tumbled backward onto my living-room rug, still clutching my warm game controller.',
        craftNote: 'Uses authentic game mechanics (inventory logic, looping NPCs, timing a pathfinding bug) so the escape feels genuinely clever and earned.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Overdue Since November 2022',
        text: 'I never should have downloaded a habit-tracker app with a cartoon owl mascot that wears a whistle. One minute I was angrily tapping "Snooze" on my couch; the next, I was standing barefoot inside a blindingly white corridor lined with giant floating red notification bubbles humming ominously at ceiling height.\n\n"WELCOME, SAM!" boomed a cheerful thirty-foot owl perched atop a glowing pillar labeled STREAK: 0 DAYS. "YOU HAVE FORTY-SEVEN OVERDUE TASKS! COMPLETE ONE TO UNLOCK THE DOOR!"\n\nI sprinted straight for the gray "Log Out" archway at the end of the hall, only for a translucent pop-up box to slam across my shins: "ARE YOU SURE YOU WANT TO ABANDON YOUR BEST SELF?" There was no "Yes" button, only "Keep Going!" and "Remind Me in 5 Minutes." Trapped by passive-aggressive UX design, I scrolled despairingly up the towering glass list: "Learn Italian", "Clean oven", "Cancel gym membership", "Floss daily (overdue by 842 days)".\n\nThen I spotted a loophole buried down in my lazy 2021 entries: a single tiny checkbox I had once typed purely to feel productive: "Drink one glass of water." Sprinting past a hovering banner nagging me about Spanish verbs, I spotted a virtual fountain beside the hydration tab, gulped down a curiously pixel-flavored cup of cold water, and slapped the massive glowing green checkmark. Confetti exploded from nowhere, the owl burst into approving chimes, and while the celebration animation froze the corridor for three glorious seconds, I dove straight through the tiny gray gear icon in the upper-right corner and landed back in bed.',
        craftNote: 'Transforms modern app UI frustrations (dark-pattern buttons, nagging streaks, trivial checklist hacks) into fast-paced physical slapstick.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary & Surreal',
        title: 'Outside the Downloaded Tile',
        text: 'The worst part of being stranded inside my phone\'s 3D street-map app was not danger; it was permanent bright noon in July. Every brick storefront along Fourth Avenue stood frozen in sharp sunlight, every pedestrian\'s face smoothed into a pale polite blur, every parked delivery van cast a shadow that never lengthened by a millimeter.\n\nFor two hours I walked north searching for a boundary, hearing only the crisp click of my sneakers echoing without wind or traffic. At the edge of the river district, the avenue simply ended. Beyond the crosswalk lay no bridge, only a clean, pale gray grid stretching into featureless fog: the border of my offline city download. Whenever I stepped one toe across the dashed border line, my ankles snapped gently back onto the sunlit curb.\n\nSitting on the frozen marble steps of the library to keep my wits, I realized static photographs could never let me out. I needed something still connected to the live world outside the glass. Scanning the silent avenue, I noticed a tiny translucent blue dot pulsing faintly two blocks east, moving steadily along the empty asphalt despite the frozen taxis: a live bus-tracker pin updating in real time. I sprinted down the silent boulevard, stepped squarely into the pulsing blue light as it slid through the intersection, and felt the flat noon heat fracture into cool evening rain, wet shoes, and the sudden, blessed roar of a real city bus splashing past my knees.',
        craftNote: 'Creates haunting surreal atmosphere out of familiar map-app visual cues (blurred faces, frozen shadows, offline map borders, a live transit pin).',
      },
    ],
  },

  'c13-010': {
    id: 'c13-010',
    intro: 'Inconvenient superpowers are comedy gold because they collide straight into ordinary adult etiquette: job interviews, crowded subways, polite white lies, or quiet elevator rides. Give your power one crisp, involuntary trigger, watch it wreck a normal Tuesday, and see if a weird silver lining sneaks in by sunset.',
    jaIntro: 'ちょっと不便で気まずい超能力は、面接や満員電車、お世辞の場面といった大人の礼儀作法と衝突した瞬間に最高の喜劇になります。自分では止められない発動条件をひとつ決め、平穏な一日がどう崩れるか描いてみましょう。',
    styles: ['Narrative', 'Humorous', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Involuntary Triggers & Mild Chaos',
          jaTheme: '止められない発動と小さなパニック',
          items: [
            {
              term: 'kick in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Activate abruptly and start taking effect on its own.',
              example: 'My terrible gift always kicks in thirty seconds before a polite silence starts.',
            },
            {
              term: 'at the worst possible moment',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Precisely when social grace or composure matters most.',
              example: 'Of course the paper-towel sensors triggered at the worst possible moment during the handshake.',
            },
            {
              term: 'set off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Cause an alarm, chain reaction, or awkward event to erupt.',
              example: 'Even mild social panic sets off every automatic sliding door within fifteen feet.',
            },
            {
              term: 'spiral out of control',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Escalate rapidly from a tiny embarrassment into full comic disaster.',
              example: 'What began as one tiny dandelion sprouting from my cuff quickly spiraled out of control.',
            },
            {
              term: 'unpredictable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Impossible to anticipate reliably or shut off at will.',
              example: 'Living with an unpredictable quirk teaches you to carry spare safety pins and fast excuses.',
            },
          ],
        },
        {
          theme: 'Awkward Cover-Ups & Damage Control',
          jaTheme: '取り繕いと気まずい回避',
          items: [
            {
              term: 'play it off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Pretend an obvious blunder was intentional or completely normal.',
              example: 'I tried to play it off by complimenting the building\'s "remarkably responsive plumbing".',
            },
            {
              term: 'draw stares',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Cause nearby strangers to stop and look at you in confusion.',
              example: 'Humming along to a stranger\'s secret earworm tends to draw stares on a quiet morning train.',
            },
            {
              term: 'mortified',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Deeply, vividly embarrassed to the point of wanting to vanish through the floor.',
              example: 'Watching five motion-sensor faucets roar to life at once left me completely mortified.',
            },
            {
              term: 'improvise',
              pos: 'verb',
              depth: 'core',
              meaning: 'Invent a quick explanation or rescue move on the spot.',
              example: 'I smiled brightly, stuffed the yellow weeds back into my lapel, and improvised a story about gardening.',
            },
          ],
        },
        {
          theme: 'Reluctant Acceptance & Silver Lining',
          jaTheme: '諦めと意外な使い道',
          items: [
            {
              term: 'silver lining',
              pos: 'idiom',
              depth: 'core',
              meaning: 'A small, genuine upside hidden inside an otherwise annoying problem.',
              example: 'Being forced to abandon polite white lies had one unexpected silver lining: my friends trusted every compliment.',
            },
            {
              term: 'work around',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Design daily habits that minimize the trouble caused by a limitation.',
              example: 'Over the years I learned to work around the noise by wearing foam earplugs in grocery lines.',
            },
            {
              term: 'quirk',
              pos: 'noun',
              depth: 'core',
              meaning: 'An odd, personal trait or strange habit that sets someone apart.',
              example: 'Eventually you stop treating a minor supernatural quirk like a curse and just pack an umbrella.',
            },
            {
              term: 'unexpectedly useful',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Turning out to help in a strange situation you never predicted.',
              example: 'For ten glorious seconds in the bridal hallway, my absurd talent proved unexpectedly useful.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Whenever I [ordinary emotional trigger], [absurd physical consequence] within [distance/time].',
          note: 'States the comic premise crisply in the opening paragraph so the scene can immediately accelerate.',
        },
        {
          frame: 'Normally I manage this by [careful daily workaround]; today, however, [unavoidable public event].',
          note: 'Establishes routine control right before breaking it for maximum comedy.',
        },
        {
          frame: 'Trying to explain [embarrassing scene] without sounding unstable left me with only one option: [bold or honest pivot].',
          note: 'Steers the climax cleanly from panic to a clever resolution.',
        },
      ],
      distinctions: [
        {
          pair: 'awkward vs. mortifying',
          difference: 'Awkward is mild, survivable social stiffness; mortifying is bright-red, sink-into-the-floor humiliation.',
        },
        {
          pair: 'quirk vs. curse',
          difference: 'Quirk sounds affectionate, manageable, and mildly comic; curse frames the same trait as an exhausting burden.',
        },
      ],
    },
    worksheet: {
      archetype: 'Speculative Worldbuilding',
      jaArchetype: '思弁的世界観の構築',
      steps: [
        {
          id: 'w1',
          label: 'The Power & Its Involuntary Trigger',
          prompt: 'Invent a strangely specific, embarrassing ability (activating every motion sensor when nervous, hearing people\'s stuck earworms, sprouting weeds when telling white lies).',
        },
        {
          id: 'w2',
          label: 'Your Everyday Workarounds',
          prompt: 'List two funny habits your character uses on normal days to hide the power from coworkers or strangers.',
        },
        {
          id: 'w3',
          label: 'The High-Stakes Ordinary Event',
          prompt: 'Drop your character into a room where composure matters (job interview, wedding lobby, farewell party, quiet elevator) and let the power misfire.',
        },
        {
          id: 'w4',
          label: 'The Unexpected Upside (or Honest Pivot)',
          prompt: 'End with either a surprising moment where the silly gift helps someone or a funny personal lesson learned.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Quietly Humorous',
        title: 'Never Nervous Near Automatic Doors',
        text: 'Most superheroes get laser eyes or super strength. Whenever my pulse jumps past ninety from nervousness, I accidentally activate every infrared motion sensor within twenty feet. Normally I work around this by choosing older cafes with heavy brass handles and avoiding modern airports whenever possible.\n\nUnfortunately, my big job interview on Thursday took place inside a gleaming glass office tower engineered entirely around touchless technology. Things went sideways the second I stepped into the lobby. Sweating slightly in my pressed blazer, I stood three yards from the entrance while all four glass sliding doors hissed open, shut, and opened again in frantic rhythm as gusts of chilly autumn air blew pamphlets off the reception desk.\n\n"Windy today," I chirped, mortified, hurrying toward the restroom to splash cold water on my wrists. Big mistake. The instant I walked past the marble sinks, five touchless faucets roared to life simultaneously, three soap dispensers spat foam onto the counter, and two wall-mounted paper-towel machines began unrolling crisp white curtains onto the tile. When the hiring manager finally called my name five minutes later, I took three deep slow breaths, accepted that I had nothing left to lose, and walked in oddly relaxed. Halfway through the interview, she mentioned they had been hunting for someone who stayed calm during technical glitches. I smiled warmly and did not mention the flooded third-floor sink.',
        craftNote: 'Escalates clean visual slapstick step by step (sliding doors → faucets → paper towel curtains) while landing on a sharp ironic punchline.',
      },
      {
        depth: 'Developing',
        angle: 'Wry & Conversational',
        title: 'Ten Feet of Unwanted Radio',
        text: 'Telepathy sounds mysterious until you get the bargain-bin version: I cannot read anyone\'s deep secrets, financial passwords, or romantic feelings. I can only hear the exact annoying song currently stuck on loop inside the head of anyone standing within ten feet of me.\n\nRiding the eight-fifteen subway is an acoustic nightmare. On Tuesday morning, the stern corporate lawyer clutching my left pole was mentally blasting a 1998 boy-band chorus at stadium volume, while the elderly gentleman reading economics across from me played a local mattress-store jingle on infinite repeat. Trying not to tap my foot to other people\'s mental commercials takes heroic restraint.\n\nStill, the quirk turned out unexpectedly useful on Saturday afternoon outside my cousin\'s wedding chapel. Waiting in the coat hall, I overheard a familiar frantic melody bouncing off the bride\'s closed dressing-room door: not wedding marches, but the bouncy cartoon theme song from a childhood show my cousin used to watch whenever she was terrified before piano recitals. Knowing she was three seconds from a full panic attack, I knocked lightly, slid two cold water bottles through the crack, and hummed the silly chorus out loud until she burst out laughing through the door. "How on earth did you know?" she asked when she stepped out calm again. "Just lucky guessing," I lied, politely ignoring the florist\'s brain blasting nineties disco behind us.',
        craftNote: 'Balances funny commuter texture with an unexpected tender twist, showing how a ridiculous flaw can still serve genuine human connection.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary Satire',
        title: 'Pocket Dandelions',
        text: 'Society runs less on grand honesty than on twenty polite fibs a day: "Traffic was brutal," "That shade of mustard really suits you," "We should grab coffee soon." Since my twenty-sixth birthday, every single white lie I speak causes one stubborn yellow dandelion to sprout instantly out of my left coat pocket, complete with pale fuzzy stem and faint garden soil.\n\nSurviving office small talk requires extreme tactical discipline. At my director\'s farewell reception on Friday, I clutched a sparkling water like armor and prepared to speak strictly in literal facts. Within four minutes, Gerald from accounting cornered me beside the cheese tray holding a lukewarm bowl of his experimental beet dip. "Be straight with me," he beamed. "Best thing on the table, right?"\n\nOut of reflex, my mouth betrayed me. "Delicious, Gerald," I said warmly. Immediately, two bright yellow petals poked briskly past my breast-pocket seam like cheerful witnesses. Mortified, I shoved them down with my napkin, which only made my pocket bulge suspiciously. Across the room, my coworker Nadia watched the green stem snap straight back up beside my lapel pin and raised a quiet eyebrow. When she wandered over and asked if I was sad to see the quarterly reorganization begin, I took a breath, let my pocket stay flat, and told her the unvarnished truth: I was exhausted and thinking of applying elsewhere. She exhaled with sudden relief and whispered that she had updated her resume last night too. Telling the truth turned out strangely light, even if I still had to sweep pollen off my cuff before catching the train.',
        craftNote: 'Turns an absurd magical-realist symptom into crisp social satire about workplace politeness, closing on a subtle emotional shift toward candor.',
      },
    ],
  },

  'c13-012': {
    id: 'c13-012',
    intro: 'Resist the urge to begin with explosions or dramatic sirens; the most unforgettable "last person on earth" stories start with one tiny missing sound, like a regular morning bus that never squeaks past your bedroom window. Follow how your narrator moves from ordinary annoyance to quiet panic, strange freedom, and deeper longing.',
    jaIntro: '爆発音やサイレンから始めるのではなく、「毎朝7時に通るゴミ収集車の音がしない」といったささやかな欠落から描き始めると、静かな戦慄がいっそう際立ちます。苛立ち、戸惑い、奇妙な解放感、そして人の気配への恋しさへと移ろう一日を辿ってみましょう。',
    styles: ['Narrative', 'Descriptive', 'Philosophical'],
    lexicon: {
      groups: [
        {
          theme: 'Uncanny Quiet & Suspended Motion',
          jaTheme: '異様な静けさと止まった日常',
          items: [
            {
              term: 'eerie stillness',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An unsettling, heavy quiet where daily human noise has vanished completely.',
              example: 'An eerie stillness stretched across all six lanes of Main Street at eight in the morning.',
            },
            {
              term: 'mid-motion',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Abandoned abruptly in the middle of an everyday task.',
              example: 'Inside the corner cafe, a half-steamed pitcher of milk stood abandoned mid-motion on the bar.',
            },
            {
              term: 'echo',
              pos: 'verb',
              depth: 'core',
              meaning: 'Bounce back clearly through an empty street or large hollow building.',
              example: 'My sneakers echoed sharply across the wide marble lobby of the train station.',
            },
            {
              term: 'abandoned',
              pos: 'adj',
              depth: 'core',
              meaning: 'Left suddenly empty with everyday belongings still resting in place.',
              example: 'Three delivery bicycles leaned against an abandoned fruit stand still misting lettuce.',
            },
            {
              term: 'hum',
              pos: 'verb',
              depth: 'core',
              meaning: 'Emit a low, steady mechanical sound that suddenly grows loud in silence.',
              example: 'With no voices left, the refrigerator compressors hummed like tiny engines down every aisle.',
            },
          ],
        },
        {
          theme: 'Disbelief, Calling Out & Realization',
          jaTheme: '呼びかけと現実が沈み込む時間',
          items: [
            {
              term: 'call out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Shout loudly into an empty house or street hoping someone answers back.',
              example: 'I stood in the middle of the intersection and called out twice, embarrassed by how small my voice sounded.',
            },
            {
              term: 'no sign of',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Complete absence of any visible trace or movement.',
              example: 'Checking three apartment blocks and the firehouse turned up no sign of a single neighbor.',
            },
            {
              term: 'sink in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Slowly register emotionally once every ordinary explanation fails.',
              example: 'Only when the noon news anchor never appeared on any channel did the truth begin to sink in.',
            },
            {
              term: 'quiet dread',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A cool, spreading fear unaccompanied by sudden danger.',
              example: 'Quiet dread replaced curiosity the moment dusk started darkening every unlit apartment window.',
            },
          ],
        },
        {
          theme: 'Solitude, Habit & Stubborn Hope',
          jaTheme: '孤独の重みと小さな習慣',
          items: [
            {
              term: 'take stock',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Pause calmly to assess what remains and what you should do next.',
              example: 'Sitting on the library steps at four o\'clock, I drank bottled water and tried to take stock.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Moving gently without deadlines, clocks, or social rush.',
              example: 'For one strange hour, walking unhurried down the center of the highway felt almost peaceful.',
            },
            {
              term: 'hollow',
              pos: 'adj',
              depth: 'core',
              meaning: 'Lacking warmth or purpose once nobody else exists to share it.',
              example: 'Unlocking the fancy pastry display case felt strangely hollow with no baker behind the counter.',
            },
            {
              term: 'settle over',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Descend slowly across a town or mood as evening arrives.',
              example: 'An unfamiliar dark settled over the valley once streetlights flickered on to empty sidewalks.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I realized something was wrong not from [dramatic sign], but because [tiny missing morning sound].',
          note: 'Draws the reader straight into grounded realism before scaling up the mystery.',
        },
        {
          frame: 'Machines kept keeping their promises: [traffic light / escalator / sprinkler] still [quiet ongoing action] for nobody.',
          note: 'Creates unforgettable visual contrast between automated order and human absence.',
        },
        {
          frame: 'Out of stubborn habit, I still [small civilized gesture], even with no one left to see.',
          note: 'Reveals character tenderness and deep attachment to community without spelling it out.',
        },
      ],
      distinctions: [
        {
          pair: 'empty vs. deserted',
          difference: 'Empty is neutral and physical (an empty room); deserted highlights that people belonged here and abruptly vanished.',
        },
        {
          pair: 'solitude vs. isolation',
          difference: 'Solitude can feel calm, restorative, and freely chosen; isolation feels involuntary, heavy, and cut off from human echo.',
        },
      ],
    },
    worksheet: {
      archetype: 'Speculative Worldbuilding',
      jaArchetype: '思弁的世界観の構築',
      steps: [
        {
          id: 'w1',
          label: 'The First Missing Sound',
          prompt: 'Pick one tiny habitual noise (a garbage truck, upstairs footsteps, a commuter train, morning chatter) whose absence first wakes your character\'s curiosity.',
        },
        {
          id: 'w2',
          label: 'Machines Running for Nobody',
          prompt: 'Describe two concrete sights in the deserted street (cycling traffic lights, an idling radio, pigeons strutting across asphalt, warm coffee left on a counter).',
        },
        {
          id: 'w3',
          label: 'The Shift From Curiosity to Weight',
          prompt: 'Show one small temptation your character tries (entering a locked place, taking something free) and why the thrill fades faster than expected.',
        },
        {
          id: 'w4',
          label: 'Dusk & One Small Human Act',
          prompt: 'As evening falls, what quiet, civilized, or hopeful gesture does your character make (leaving money on a counter, turning on a porch light, writing a note)?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Narrative',
        title: 'Five Dollars on the Register',
        text: 'I noticed something was wrong at seven-fifteen because my upstairs neighbor\'s dog did not drop its rubber ball onto the floorboards, and the Tuesday recycling truck never rattled down Elm Street. Pulling back my blinds, I saw three parked cars with morning dew undisturbed on their windshields and not a single jogger on the sidewalk.\n\nI called my mom, then my best friend; both rang straight to voicemail. Stepping outside in my jacket, an eerie stillness pressed against my ears. Down at the corner cafe, the wooden "Open" sign hung on the glass and soft jazz played from the ceiling speakers, yet nobody stood behind the espresso bar. A paper cup sat half-filled beside the grinder, still faintly warm to the touch. I called out twice into the empty bakery hallway, feeling foolish as my own voice bounced back from the tiled wall.\n\nOver the next four hours I walked two miles downtown, finding unlocked bookshops, cycling traffic lights, and pigeons walking calmly across empty lanes, yet no sign of another person. Around noon I returned to the quiet cafe, poured myself a cup of lukewarm drip coffee, and stood staring at the silent register. Even though money probably meant nothing anymore, I pulled a crumpled five-dollar bill from my jeans and tucked it neatly beneath the tip jar before walking back outside to look again.',
        craftNote: 'Anchors an immense premise in crisp, honest details (a missing dog toy, warm espresso cup, paying five dollars anyway) that keep the voice deeply human.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive & Atmospheric',
        title: 'Escalators for Nobody',
        text: 'By ten o\'clock, panic gave way to a strange, light-headed disbelief. I walked straight down the painted yellow center line of Market Avenue while stoplights patiently blinked green, yellow, red for miles of parked buses. Without voices or engines, smaller mechanical life took over the city: crosswalk chirp-boxes ticking at empty corners, grocery mist-sprayers hissing faithfully over crisp spinach, a neon barber pole turning calmly behind locked glass.\n\nInside the grand downtown department store, the brass escalators kept gliding upward step by silver step for zero shoes. I rode to the fourth floor just to listen to the soft rubber hum of the handrail, then wandered into the piano gallery and pressed one hesitant C major chord on a polished black grand. The sound swelled across three deserted floors and lingered so long my skin prickled.\n\nAt two in the afternoon, I carried a folding chair up to the roof of the central library to take stock. From seven stories up, the entire grid stretched bright and spotless under cool clouds, birds already claiming the wide plazas like new landlords. I had spent years complaining about crowded subways, noisy coffee lines, and impatient elbows. Watching a plastic shopping bag tumble alone across an empty six-lane avenue, I would have traded every unlocked rooftop in town for the ordinary irritation of someone bumping my shoulder and muttering sorry.',
        craftNote: 'Builds haunting visual richness through automated urban machines running faithfully without humans, turning from awe into aching appreciation of ordinary crowds.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical & Literary',
        title: 'Porch Lights at Dusk',
        text: 'During the bright middle hours of the first day, a solitary mind plays tricks with freedom. I walked into the botanical conservatory without a ticket, sat on the director\'s leather sofa reading rare plant plates from 1890, and stood barefoot in the middle of the river bridge watching barges drift quietly against their moorings. Nothing forbade me. Every door, every orchard, every shelf of books belonged cleanly to one pair of hands.\n\nYet by five o\'clock, as cool violet shadow slid across the brick tenements, I understood something nobody learns while the world is crowded: a city is not built out of stone, transit maps, or glass towers. It is held upright minute by minute by small, invisible agreements between strangers. A baker waking at four; a bus driver waiting three extra seconds when someone sprints across the crosswalk; an old neighbor watering geraniums while you pass underneath. Without those tiny exchanges, even the grandest museum felt like an abandoned theater set after the crew struck the lights.\n\nWhen darkness settled over my own block, every window along Oak Street stayed black. I climbed my front steps, left my own curtains unlatched, switched on the warm yellow hallway lamp, and then walked next door to flip on Mrs. Chen\'s porch light too, and the porch light beside hers, until half the block glowed gently against the cold dark. Perhaps nobody was walking home down the hill tonight. Still, leaving the lights burning felt like the truest answer left.',
        craftNote: 'Moves smoothly from sensory scene-setting into lucid philosophical reflection, culminating in a quietly luminous closing action (turning on neighbors\' porch lights).',
      },
    ],
  },

  'x12-004': {
    id: 'x12-004',
    intro: 'The finest speculative worldbuilding avoids explaining history textbooks in paragraph one; instead, change one single quiet rule of nature or custom, then drop the reader into an ordinary afternoon where characters treat that rule as completely normal. Notice how small habits, polite etiquette, and tiny annoyances make an invented world immediately believable.',
    jaIntro: '説得力のある世界観構築は、設定を冒頭で講義するのではなく「たったひとつの静かなルール」を変え、住人たちがそれを当然の日常として生きる午後の風景を描くことで立ち上がります。礼儀作法や小さな不便さに注目してみましょう。',
    styles: ['Literary', 'Descriptive', 'Philosophical'],
    lexicon: {
      groups: [
        {
          theme: 'Normalizing the Strange Rule',
          jaTheme: '不思議なルールを日常として扱う感覚',
          items: [
            {
              term: 'second nature',
              pos: 'idiom',
              depth: 'core',
              meaning: 'A habit or custom so deeply ingrained that people perform it without thinking.',
              example: 'Checking the pale silver band on a landlord\'s wrist had become second nature to every renter.',
            },
            {
              term: 'customary',
              pos: 'adj',
              depth: 'core',
              meaning: 'Standard, expected, and politely accepted within a community.',
              example: 'It was customary in October to pack fragile glassware before the timber skids arrived.',
            },
            {
              term: 'matter-of-fact',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Calm, practical, and completely unimpressed by something outsiders would call magical.',
              example: 'The apothecary measured out forty minutes of deep dreamless sleep in a matter-of-fact voice.',
            },
            {
              term: 'built around',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Shaped in daily architecture, schedules, and habits around one central condition.',
              example: 'Every stairwell and porch in Port Alder was built around the autumn migration inland.',
            },
            {
              term: 'everyday ritual',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A small repeated practice embedded into ordinary community life.',
              example: 'Comparing promise-marks over tea was an everyday ritual among older merchants.',
            },
          ],
        },
        {
          theme: 'Unwritten Etiquette & Small Trade-Offs',
          jaTheme: '暗黙の礼儀と小さな代償',
          items: [
            {
              term: 'unwritten rule',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A shared social boundary everyone understands even without formal laws.',
              example: 'There was an unwritten rule against staring too openly at a stranger\'s sleeves.',
            },
            {
              term: 'trade-off',
              pos: 'noun',
              depth: 'core',
              meaning: 'An unavoidable exchange where gaining one benefit requires surrendering another.',
              example: 'Selling two hours of Sunday sleep paid the rent, yet the trade-off showed in his slow blink.',
            },
            {
              term: 'faint trace',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A delicate, barely visible mark left behind by a spoken word or event.',
              example: 'Every serious promise left a faint silver trace around the speaker\'s left wrist until kept.',
            },
            {
              term: 'quiet economy',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An understated network of exchanges, favors, and values running beneath daily life.',
              example: 'A quiet economy of borrowed naps kept night-shift nurses and new parents standing upright.',
            },
          ],
        },
        {
          theme: 'Sensory World Texture',
          jaTheme: '世界の手触りを支える細部',
          items: [
            {
              term: 'weather-worn',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Softened, scratched, or faded by repeated exposure to seasons and use.',
              example: 'The weather-worn iron rails gleamed beneath three hundred moving timber houses.',
            },
            {
              term: 'flicker',
              pos: 'verb',
              depth: 'core',
              meaning: 'Shine briefly, softly, or unsteadily like candlelight or fragile ink.',
              example: 'Whenever someone hesitated over a vow, the silver line flickered pale before settling.',
            },
            {
              term: 'carry weight',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Possess tangible seriousness and visible consequence.',
              example: 'In a city where broken vows never fade, casual assurances carry real weight.',
            },
            {
              term: 'etiquette',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The unwritten code of polite conduct governing a specific custom.',
              example: 'Good etiquette required rolling your sleeves down before entering a bank or bakery.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Nobody calls it magic; around here, [speculative rule] is treated with the same practical fuss as [ordinary chore like weather or taxes].',
          note: 'Grounds the speculative premise instantly in realistic adult tone.',
        },
        {
          frame: 'You can always tell [social class/character flaw] by [subtle physical consequence of the rule].',
          note: 'Reveals social depth and character conflict through worldbuilding details rather than exposition.',
        },
        {
          frame: 'On an ordinary [day/season] afternoon, [mundane errand] runs straight into [quiet emotional beat created by the rule].',
          note: 'Keeps the piece focused on one breathing human scene instead of a lore encyclopedia.',
        },
      ],
      distinctions: [
        {
          pair: 'custom vs. law',
          difference: 'A law is formally enforced by courts or officials; a custom is maintained gently and powerfully through neighborhood expectation and habit.',
        },
        {
          pair: 'trace vs. stain',
          difference: 'A trace is delicate, subtle, and sometimes luminous; a stain feels heavier, permanent, and harder to hide with dignity.',
        },
      ],
    },
    worksheet: {
      archetype: 'Speculative Worldbuilding',
      jaArchetype: '思弁的世界観の構築',
      steps: [
        {
          id: 'w1',
          label: 'Your Single Changed Rule',
          prompt: 'State one quiet rule in a single clean sentence (e.g., sleep hours can be bottled, promises leave silver wrist threads, houses slide inland every autumn).',
        },
        {
          id: 'w2',
          label: 'One Mundane Consequence or Etiquette',
          prompt: 'Invent a tiny practical tool, shop, or polite habit people built around this rule (clinic vials, long sleeves, folding shutters).',
        },
        {
          id: 'w3',
          label: 'The Ordinary Afternoon Scene',
          prompt: 'Choose one modest character running a Tuesday errand (buying groceries, repairing a clock, visiting a clinic) where the rule quietly matters.',
        },
        {
          id: 'w4',
          label: 'The Human Meaning Underneath',
          prompt: 'Without lecturing, let the final beat hint at what this strange custom reveals about love, trust, or labor.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'Forty-Five Minutes Before the Recital',
        text: 'On Elm Avenue, the sleep dispensary sits neatly between the dry cleaner and the corner florist, with cool blue awnings and glass vials arranged in tidy wooden racks behind the counter. Most people sell spare Sunday mornings when rent is tight, and buy them back during finals week or newborn winters. It is treated with the same matter-of-fact courtesy as buying milk.\n\nAt four o\'clock on a rainy Wednesday, Mateo walked in still wearing his city-bus driver jacket, his eyes rimmed pink from two straight double shifts. "Afternoon, Clara," he said softly, setting three crumpled bills beside the register. "Just forty-five minutes of plain mid-afternoon rest, if you have anything gentle. No heavy dreams."\n\nClara checked the chilled shelf and picked a pale amber vial stamped "Retired Baker - Quiet Rain". "Best batch we got all week," she told him warmly, handing over a paper cup alongside it. "Big evening?"\n\nMateo smiled tiredly. "My daughter has her first violin recital at six. I refuse to nod off in the front row while she plays Twinkle Twinkle." He uncapped the tiny bottle, breathed in the cool lavender-scented mist, and leaned against the counter for three slow seconds while the stiffness melted clean out of his neck. Paying his tip with steady fingers, he stepped back into the wet street awake enough to catch every shaky bow stroke.',
        craftNote: 'Treats a lyrical premise (bottled sleep) with everyday neighborhood warmth and concrete detail ("Retired Baker - Quiet Rain"), making the fantasy instantly relatable.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Beneath a Wool Sleeve',
        text: 'Ever since anyone could remember, a spoken promise made in earnest left a faint silver thread circling the speaker\'s left wrist, cool as damp silk, vanishing only on the day the promise was fulfilled. Children collected bright tangles over summer vows to share marbles; polite adults learned to phrase plans cautiously ("I will try for Thursday") so their skin stayed clear.\n\nOn a bright Tuesday afternoon in our bakery, Mr. Hollis, the cheerful landlord who owned half the storefronts on Canal Street, leaned across the pastry glass asking to buy six lemon tarts for a city council lunch. Reaching out with a crisp twenty, his heavy wool coat sleeve caught briefly on the brass bell, tugging back two inches.\n\nMy apprentice, Mina, froze mid-reach with her tongs. Around Mr. Hollis\'s pale wrist sat not one or two threads, as any busy merchant might wear, but at least seven dull, knotted bands stacked tight against his watch strap, some so old they had tarnished nearly slate gray. Good etiquette said you never stared at a customer\'s wrist. Quickly, Mr. Hollis shook his cuff down, smiled broadly, and assured Mina he would have our leaking back roof repaired "definitely by Friday, you have my word." Mina watched no fresh silver appear at his cuff edge at all, handed him his paper box smoothly, and turned toward the back office to start searching for a new storefront lease before winter.',
        craftNote: 'Uses one small accidental glimpse beneath a cuff to transform a poetic world rule into crisp character suspense and practical revelation.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary & Philosophical',
        title: 'Moving Day in Port Alder',
        text: 'Every second Thursday in October, before the salt fog thickens enough to rust door hinges through the ribs, the coastal town of Port Alder lifts its wooden houses onto greased iron skids and hauls itself three miles inland to the orchard valley. Nobody thinks of the migration as romantic. It smells of wet pine resin, mule sweat, and scorched coffee, and it always starts arguments about shade.\n\nAt two in the afternoon, I sat cross-legged on my kitchen floor wrapping brass clock pendulums in flannel while the entire cottage gave a familiar shudder and eased two feet off its summer stone footings. Outside my sash window, the harbor pharmacy slid smoothly past at walking speed, its glass jars of peppermint clinking softly in unison behind bolted storm shutters. Down in the muddy lane, Mrs. Sato and the retired harbor pilot were already gesturing politely with folding maps over whose front porch deserved the sunny western corner beside the pear trees this winter.\n\nLiving in a town that travels teaches an odd, light-handed affection for walls. You stop treating an address like a monument and start seeing it as a good wool coat you carry from wind to shelter. When our parlor finally settled onto the inland timber blocks just before dusk, my kitchen window opened onto a brand-new view of red maples and my cousin\'s blue chimney forty paces away. I unwrapped the tall wall clock, set the pendulum swinging, and boiled tea for whoever dropped by first.',
        craftNote: 'Captures the tactile pragmatism of a migrating town (greased skids, clinking jars, neighbor disputes over sunny corners), letting a quiet philosophy of home emerge naturally.',
      },
    ],
  },

  'x12-005': {
    id: 'x12-005',
    intro: 'One ordinary object can carry an entire unseen civilization on its back. Whether you write a future archaeologist earnestly misreading a twenty-first-century relic, a formal field log from an alternate history, or a tender salvage scene, let the gap between what the object is and what the finder imagines reveal both worlds at once.',
    jaIntro: 'たったひとつの日用品が、見えない文明全体を背負って語ることがあります。未来の学者が現代の品を大真面目に誤読する記録、別世界のフィールドログ、あるいは海から引き揚げられた遺物の物語など、「物」と「使い手の想像」のズレから世界を浮かび上がらせてみましょう。',
    styles: ['Narrative', 'Literary', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Inspecting the Physical Artifact',
          jaTheme: '遺物の観察と手触り',
          items: [
            {
              term: 'weathered',
              pos: 'adj',
              depth: 'core',
              meaning: 'Worn smooth, faded, or lightly pitted by long exposure to water, wind, or hands.',
              example: 'The weathered brass dial still turned smoothly despite three decades under marsh mud.',
            },
            {
              term: 'etched',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Carved or engraved thinly into metal, glass, or stone.',
              example: 'Tiny crescent marks had been etched along the inner rim where only a thumb would rest.',
            },
            {
              term: 'casing',
              pos: 'noun',
              depth: 'core',
              meaning: 'The protective outer shell holding delicate gears, glass, or paper inside.',
              example: 'Cracking the salt-encrusted casing revealed a bright red plastic shell shaped like a garden fruit.',
            },
            {
              term: 'tarnished',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Dulled or darkened along metal surfaces by age and air.',
              example: 'Her thumb rubbed a small clean crescent across the tarnished copper clasp.',
            },
            {
              term: 'inspect',
              pos: 'verb',
              depth: 'core',
              meaning: 'Examine something methodically from every angle for small clues.',
              example: 'Holding the paper rectangle under the bright archivist lamp, he inspected all nine tiny punched stars.',
            },
          ],
        },
        {
          theme: 'Inference, Hypothesis & Misreading',
          jaTheme: '推理・仮説・愛おしい誤読',
          items: [
            {
              term: 'piece together',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Reconstruct a larger hidden story out of tiny physical fragments.',
              example: 'From two scratched numbers and a faded stamp, she tried to piece together its daily purpose.',
            },
            {
              term: 'misinterpret',
              pos: 'verb',
              depth: 'core',
              meaning: 'Reach a mistaken conclusion by reading a clue through your own culture\'s habits.',
              example: 'It is remarkably easy for scholars to misinterpret an everyday joke as a solemn temple rite.',
            },
            {
              term: 'speculate',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Form an educated, imaginative guess when direct records have vanished.',
              example: 'My field notes can only speculate why twenty-first-century citizens carried tiny mechanical tomatoes.',
            },
            {
              term: 'take for',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Mistake one kind of object or symbol for something completely different.',
              example: 'At first glance, the junior courier took the cracked cloud-glass for an ordinary pocket watch.',
            },
          ],
        },
        {
          theme: 'Echoes of a Vanished Era',
          jaTheme: '過ぎ去った時代の残響',
          items: [
            {
              term: 'remnant',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A small surviving trace left behind from a vanished city or era.',
              example: 'Even a cheap laminated card becomes a moving remnant once the street that printed it sits underwater.',
            },
            {
              term: 'obsolete',
              pos: 'adj',
              depth: 'core',
              meaning: 'No longer used because newer customs or tools replaced it.',
              example: 'Though paper stamps had grown obsolete two centuries ago, the ink smelled faintly of patience.',
            },
            {
              term: 'outlast',
              pos: 'verb',
              depth: 'core',
              meaning: 'Survive intact long after its makers and original city are gone.',
              example: 'Cheap kitchen steel somehow managed to outlast the entire apartment block around it.',
            },
            {
              term: 'glimpse',
              pos: 'noun',
              depth: 'core',
              meaning: 'A brief, vivid flash of understanding into another life or time.',
              example: 'Winding the tiny spring offered a sudden glimpse of someone calmly waiting for soup to simmer.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Item #[number] / Recovered from [location]: [plain physical description before naming any guess].',
          note: 'Works brilliantly for field-log or museum-catalog framing with authentic documentary weight.',
        },
        {
          frame: 'At first glance it resembled [familiar object], except [one detail that refuses to fit].',
          note: 'Hooks curiosity immediately by inviting the reader to solve the object faster than the narrator.',
        },
        {
          frame: 'Whatever its makers called it, [character] kept it beside [place] because [unexpected new human meaning].',
          note: 'Gives the closing line quiet tenderness even when the original purpose is misread.',
        },
      ],
      distinctions: [
        {
          pair: 'artifact vs. relic',
          difference: 'Artifact sounds archaeological, observational, and coolly curious; relic carries deeper emotional or near-sacred reverence for the past.',
        },
        {
          pair: 'obsolete vs. ancient',
          difference: 'Obsolete simply means replaced by newer habits (even something from twenty years ago); ancient stretches back across centuries.',
        },
      ],
    },
    worksheet: {
      archetype: 'Speculative Worldbuilding',
      jaArchetype: '思弁的世界観の構築',
      steps: [
        {
          id: 'w1',
          label: 'The Object & Its True Era',
          prompt: 'Choose either a mundane modern item misread in the distant future (a coffee punch card, kitchen timer) OR an invented everyday gadget from an alternate past (a pocket cloud-barometer).',
        },
        {
          id: 'w2',
          label: 'Who Finds or Uses It (and Their Format)',
          prompt: 'Pick the narrator and voice: a pompous future museum intern, an anxious alternate-history courier writing a field log, or a quiet salvage diver.',
        },
        {
          id: 'w3',
          label: 'The Telling Misunderstanding',
          prompt: 'Describe the exact physical clues (nine punched stars, a sixty-minute wind-up tick, a cracked barometer dial) and the plausible, revealing mistake the character makes.',
        },
        {
          id: 'w4',
          label: 'The World Revealed Behind the Object',
          prompt: 'Let one closing detail quietly hint at what the narrator\'s own society looks like (submerged cities, airship borders, scarce coffee).',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Quietly Humorous',
        title: 'Accession Note 409: The Nine-Star Vow',
        text: 'Museum of Coastal Antiquities - Junior Archivist Log, Year 2348.\n\nRecovered intact inside a sealed leather pouch from the sunken subway district of Old Boston: one rectangular stiff paper card, 8.5 by 5 centimeters, printed with a stylized steaming cup and ten small outlined circles. Nine of the circles have been carefully pierced with a tiny five-pointed star punch. The tenth circle remains unbroken beside the faint ceremonial motto: "Tenth Cup Free."\n\nSenior scholars disagree on the social rank of its former owner, yet the ritual discipline here is unmistakable. Early twenty-first-century urban dwellers clearly had to prove steady devotion across nine separate visits to a neighborhood "Beanery" before earning full civic admission to the tenth, unpurchased vessel of roasted bitter broth. What moves me most is the tragic timing: whoever carried this laminated talisman through nine patient mornings vanished right before achieving their final star. I have placed Item 409 inside the climate-controlled display tray beside the plastic green stirring straws, wondering whether the ancients prayed while waiting in line, or simply stood in quiet awe of the espresso machine.',
        craftNote: 'Uses straight-faced academic tone to turn an ordinary coffee loyalty card into affectionate satire on how historians read fragments of daily life.',
      },
      {
        depth: 'Developing',
        angle: 'Speculative Field Log',
        title: 'Field Log 114: The Cracked Cloud-Glass',
        text: 'October 19, 1914 - Border Ferry Crossing, North Air-Channel.\n\nMy apprentice courier handed me his pocket cloud-glass before boarding the night dirigible, proud of the tarnished silver casing he bought secondhand in Antwerp. Every mail runner carries one: a palm-sized barometer chamber filled with pale blue mercury mist that chimes softly at three distinct pitches when high-altitude storm fronts drop pressure ahead of the mooring masts. Trust your cloud-glass, our guild manual warns, before you trust the sky.\n\nHalf an hour out over the gray channel, the apprentice\'s dial gave two crisp silver pings and settled calm. Relieved, he unstrapped his storm harness to brew tea over the gondola stove. Only when I stepped closer to inspect the etched glass face did my stomach drop. A hairline crack ran right across the 740-millimeter notch, letting cabin warmth leak inside so the blue mist stayed falsely clear while real lightning flared silently along the eastern cloud bank.\n\nI grabbed the leather lifeline and hooked his belt back to the brass rail ten seconds before the wind shear hit the hull sideways. He stared at the shattered glass on the floorboards, finally realizing how dangerous a polite, reassuring instrument can be when nobody checks the seal.',
        craftNote: 'Weaves alternate-history worldbuilding smoothly through a compact field log, anchoring suspense in one tactile invented tool.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Heartbeat From the Third Floor',
        text: 'At low slack tide, when the bay flattens over the drowned apartment towers of Lower Harbor, salvage divers rarely bother with kitchens. Porcelain shatters, wood rots, and tin dissolves into rust flakes. Still, paddling back toward my skiff with a net bag of brass plumbing valves, I spotted a flash of glossy red wedged inside a silt-packed drawer three fathoms down.\n\nBack on deck, I rinsed the salt mud clean and turned the strange little sphere over in my palms. It was shaped like a plum tomato, though none of us had seen a real fresh tomato outside northern greenhouse barges in fifteen years. Tiny worn numerals ran around its equator from zero to sixty. Out of idle curiosity, I twisted the upper stem half a turn clockwise.\n\nInstantly, a crisp, steady mechanical ticking woke inside the hollow plastic: tick-tick-tick-tick, brisk and remarkably calm against the slap of gray harbor water on my hull. Setting it beside my lantern while evening mist hid the flooded roof spires, I realized what the old drowned city must have built it for. Not measuring distance or tide, clearly; a pocket-sized mechanical heartbeat, wound whenever a lonely night watch stretched too quiet. Five minutes later, its tiny brass bell gave one bright, startling ring across the dark bay, and I laughed out loud for the first time in a week before winding the red stem carefully back to ten.',
        craftNote: 'Turns a modest plastic kitchen timer into a deeply moving post-submergence relic, revealing an entire drowned world purely through what the diver misses and imagines.',
      },
    ],
  },

  // =========================================================================
  // t13-d: Voice, Lyric Poetry & Creative Nonfiction (4 prompts)
  // =========================================================================

  'x12-003': {
    id: 'x12-003',
    intro: 'An unreliable narrator never winks at the audience or announces "I am lying"; they sound completely convinced of their own reasonableness while tiny details, overly tidy alibis, and defensive side comments betray them. Let the gap between how your speaker describes themselves and what actually happened create sharp comedy or quiet chill.',
    jaIntro: '「信頼できない語り手」は自ら嘘をついているとは言いません。自分は完全に理性的で正しいと信じきって語るほど、さりげない矛盾や言い訳がちな括弧書きが真実を暴き出します。語り手の自己弁護と事実のズレから生まれる笑いや冷ややかさを設計してみましょう。',
    styles: ['Literary', 'Humorous', 'Narrative'],
    lexicon: {
      groups: [
        {
          theme: 'Self-Justification & Smooth Spin',
          jaTheme: '自己弁護と都合のよい言い換え',
          items: [
            {
              term: 'for the record',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Used defensively to insist your version of events is the official truth.',
              example: 'For the record, I was standing beside the slow cooker purely to admire the aroma.',
            },
            {
              term: 'strictly speaking',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Used to hide behind a narrow technicality while bending the honest truth.',
              example: 'Strictly speaking, the persimmon branch was leaning two inches over my side of the fence.',
            },
            {
              term: 'blown out of proportion',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Claimed dismissively to make someone else\'s legitimate anger look silly.',
              example: 'My neighbors have blown one minor ladder misunderstanding completely out of proportion.',
            },
            {
              term: 'gloss over',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Pass quickly over an embarrassing or guilty fact as if it barely matters.',
              example: 'Notice how casually he glossed over why the dining-room lock had been changed.',
            },
            {
              term: 'reasonable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Fair and sensible, often overused by people actively behaving unfairly.',
              example: 'Anyone who knows me agrees I am a reasonable person, which is why I threw away her boxes early.',
            },
          ],
        },
        {
          theme: 'Telling Slips & Accidental Clues',
          jaTheme: 'うっかりこぼれるボロと手がかり',
          items: [
            {
              term: 'let slip',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Accidentally reveal a hidden detail while talking confidently.',
              example: 'In paragraph two, she let slip that she already owned the spare receipt before the meeting.',
            },
            {
              term: 'conveniently',
              pos: 'adv',
              depth: 'nuanced',
              meaning: 'In a suspiciously well-timed way that benefits the speaker.',
              example: 'My phone conveniently ran out of battery right before my sister called about the blue dresser.',
            },
            {
              term: 'coincidentally',
              pos: 'adv',
              depth: 'core',
              meaning: 'Claimed as pure chance when the reader can clearly tell it was intentional.',
              example: 'Coincidentally, I happened to be holding a spice jar of cinnamon when the lid fell off.',
            },
            {
              term: 'give oneself away',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Expose your own secret motive through one careless remark.',
              example: 'Bragging about how crisp the persimmons tasted gave him away instantly.',
            },
          ],
        },
        {
          theme: 'Blind Spots & Controlling Voice',
          jaTheme: '思い込み・自己正当化・盲点',
          items: [
            {
              term: 'insist',
              pos: 'verb',
              depth: 'core',
              meaning: 'Repeat a claim forcefully, often making listeners more doubtful rather than less.',
              example: 'The harder he insisted he never cared about winning, the clearer his jealousy became.',
            },
            {
              term: 'defensive',
              pos: 'adj',
              depth: 'core',
              meaning: 'Quick to argue back or justify yourself before anyone has even accused you.',
              example: 'Opening a friendly letter with three defensive disclaimers immediately alerts the reader.',
            },
            {
              term: 'blind spot',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An area of self-awareness a character simply cannot see about themselves.',
              example: 'His greatest blind spot was mistaking quiet control for family generosity.',
            },
            {
              term: 'twist the facts',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Reframe real events subtly so blame lands on everyone except the narrator.',
              example: 'Without telling one outright lie, she managed to twist the facts into pure innocence.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'First of all, anyone who knows me knows I am not [flaw]; I only [guilty action] because [self-serving excuse].',
          note: 'Instantly flags comedic or psychological unreliability in the narrator\'s own confident rhythm.',
        },
        {
          frame: 'It was pure coincidence that I happened to have [incriminating object] in my [bag/hand] at [suspicious hour].',
          note: 'Plants concrete physical proof that lets the reader outsmart the narrator.',
        },
        {
          frame: 'People can be remarkably sensitive about [thing the narrator actually ruined] (though, frankly, [dismissive aside]).',
          note: 'Uses casual parenthetical remarks to expose real cruelty or selfishness subtly.',
        },
      ],
      distinctions: [
        {
          pair: 'explain vs. excuse',
          difference: 'To explain is to offer honest context while still owning your part; to excuse is to repackage fault until you look innocent.',
        },
        {
          pair: 'oversight vs. deceit',
          difference: 'An oversight is a genuine accidental slip; deceit is deliberate concealment dressed up afterward to look like an accident.',
        },
      ],
    },
    worksheet: {
      archetype: 'Voice, Lyric & Creative Nonfiction',
      jaArchetype: '語りの声・詩とクリエイティブノンフィクション',
      steps: [
        {
          id: 'w1',
          label: 'The Real Event vs. the Narrator\'s Version',
          prompt: 'Write one blunt line stating what actually happened (sabotaged chili, stolen fruit, controlling family sale), then state how your narrator claims it happened.',
        },
        {
          id: 'w2',
          label: 'Three Concrete Clues They Accidentally Drop',
          prompt: 'List three specific physical details (a ladder at 6 a.m., an unplugged cord, a sold heirloom) the narrator mentions casually while insisting they are innocent.',
        },
        {
          id: 'w3',
          label: 'The Narrator\'s Favorite Self-Compliment',
          prompt: 'What virtue does your narrator keep claiming ("I am always helpful", "I value peace", "I handle the hard work") that directly clashes with their actions?',
        },
        {
          id: 'w4',
          label: 'The Final Give-Away Line',
          prompt: 'Draft a closing sentence where the narrator signs off smugly while confirming the reader\'s worst suspicion.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Quietly Humorous',
        title: 'Only Trying to Help With the Chili',
        text: 'For the record, I do not even care about winning the Oak Street Chili Cook-Off. A plastic blue ribbon means nothing to me. I only walked past Brenda\'s folding table at eleven o\'clock because I am a helpful neighbor, and anyone could smell that her pot needed a little warmth.\n\nBrenda says I "sabotaged" her recipe, which is completely blown out of proportion. All I did while she went to fetch napkins was open her lid to check the texture and, purely out of generosity, shake in four generous spoonfuls of sweet baking cinnamon I happened to have in my apron pocket from breakfast. Cinnamon is a lovely spice. How was I supposed to know she had already added smoky chipotle? And yes, my shoe may have brushed her extension cord out of the patio outlet on my way back to my own booth, though honestly, cold chili lets the flavors settle.\n\nWhen the judges scrunched their noses at Brenda\'s lukewarm sweet soup and awarded first place to my classic beef chili ten minutes later, I felt genuinely terrible for her. Some people simply cannot handle constructive teamwork in the kitchen. Next year I will probably skip the neighborhood contest altogether, assuming Brenda stops glaring at my shiny new blue ribbon from across the driveway.',
        craftNote: 'Builds effortless comic irony through blatantly implausible "helpful" coincidences (carrying baking cinnamon in an apron pocket, unplugging a cord by accident).',
      },
      {
        depth: 'Developing',
        angle: 'Wry & Conversational',
        title: 'Regarding Mr. Cho\'s Persimmons',
        text: 'Dear Neighborhood Committee: I am writing to clear up a ridiculous rumor started by Mr. Cho at 18 Birch Lane. Strictly speaking, I have never stolen a single piece of fruit in my life, and calling an emergency backyard meeting over nine missing persimmons seems deeply dramatic.\n\nYes, Mr. Cho\'s tree stands on his side of the wooden fence. However, several lower branches lean a full four inches into my airspace, which creates a mild leaf hazard for my lawn mower. When I stepped outside at five-forty-five on Sunday morning in dark athletic clothes (my usual brisk stretching hour), I noticed the fruit looked dangerously heavy and ready to bruise on my grass. Out of basic neighborly courtesy, I fetched my aluminum ladder and gently relieved the upper boughs of their burden before a strong breeze could snap his lovely tree.\n\nMr. Cho claims he heard branches shaking and saw a large canvas tote disappearing over the slats, yet he admits he was not wearing his reading glasses at the time. Frankly, squirrels in this zip code are remarkably bold this autumn. If anyone on the committee would like to stop by my kitchen this weekend to discuss property lines over fresh warm sourdough and homemade persimmon jam, my door is always open.',
        craftNote: 'Uses crisp formal-letter polish ("Dear Neighborhood Committee", "my airspace") paired with incriminating slips (5:45 a.m., aluminum ladder, homemade persimmon jam).',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Keeping the Estate Simple',
        text: 'My younger sister Claire has always had a theatrical streak, so I was disappointed, though hardly surprised, when she stopped answering my calls after we cleared out our father\'s house in May. Somebody had to stay practical while everyone else cried over cracked soup bowls, and as the oldest, that burden naturally fell to me.\n\nClaire claims I rushed the estate sale before she could fly back from Chicago, which is unfair. I texted her on Tuesday morning that the dealer was coming Thursday, and if she had checked her messages between hospital shifts, she could easily have caught a red-eye. Besides, I saved her a generous box of Dad\'s paperback mysteries and his old brass barometer. As for Mother\'s painted blue dresser, yes, I know Claire mentioned wanting it years ago when she lived in that tiny studio, yet frankly it was scratched along one corner and would have clashed terribly with her modern oak floor. Selling it early to the antique buyer spared her the shipping fee (and covered my parking costs cleanly, though I never bothered billing her for my gas).\n\nI sent her a warm birthday card last week reminding her that family is too short for petty bookkeeping over furniture. She returned it unopened, which only proves how hard it is to reason with someone who refuses to appreciate all the quiet work done on their behalf.',
        craftNote: 'Shifts unreliable narration from comedy into subtle psychological drama; tiny self-justifying asides ("between hospital shifts", "covered my parking costs") expose quiet emotional control.',
      },
    ],
  },

  'x12-006': {
    id: 'x12-006',
    intro: 'In poetry and lyric prose, one ordinary concrete image carries more emotional voltage than ten lines explaining how sad or grateful you feel. Choose a single physical anchor (rain racing down a bus window, hands at work, an open doorway, a midnight train timetable) and let cadence, sound, and small shifts in light do the speaking.',
    jaIntro: '詩や散文詩では、感情を長々と説明するよりも、たったひとつの確かな心象（窓を伝う雨粒、働く手、終電の時刻表など）のほうがはるかに深く胸に響きます。リズムと音、光の変化に気持ちを委ねて紡いでみましょう。',
    styles: ['Literary', 'Descriptive', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Sensory Anchors & Crisp Physical Detail',
          jaTheme: '感覚の錨となる具体的な細部',
          items: [
            {
              term: 'bead',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Gather into small, distinct glistening drops along glass, skin, or metal.',
              example: 'Cold evening rain beaded along the scratched bus window, blurring the streetlights into amber streaks.',
            },
            {
              term: 'grain',
              pos: 'noun',
              depth: 'core',
              meaning: 'The natural fine lines and texture running through wood, stone, or paper.',
              example: 'Forty years of warm sleeves had polished the pine grain along the kitchen doorframe.',
            },
            {
              term: 'catch the light',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Reflect a brief gleam of sun, lamp, or passing headlights.',
              example: 'Flour dust caught the pale winter light above her moving wrists.',
            },
            {
              term: 'weathered',
              pos: 'adj',
              depth: 'core',
              meaning: 'Marked gently by age, work, seasons, and repeated use.',
              example: 'Her weathered knuckles still folded cotton napkins into exact corners without looking.',
            },
            {
              term: 'frame',
              pos: 'verb',
              depth: 'core',
              meaning: 'Enclose a view or figure cleanly like a doorway or windowpane.',
              example: 'The narrow hallway doorway framed three seasons of wet coats and muddy boots.',
            },
          ],
        },
        {
          theme: 'Cadence, Repetition & the Quiet Turn',
          jaTheme: '響き・反復・静かな転調',
          items: [
            {
              term: 'refrain',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A repeated phrase, image, or beat returning slightly altered across a piece.',
              example: 'The clicking train board acts as a quiet refrain measuring how late the night has grown.',
            },
            {
              term: 'linger',
              pos: 'verb',
              depth: 'core',
              meaning: 'Stay suspended softly in ear, eye, or air after the moment passes.',
              example: 'The scent of cedar and wet asphalt lingered long after the door clicked shut.',
            },
            {
              term: 'shift',
              pos: 'verb',
              depth: 'core',
              meaning: 'Change angle, shade, or emotional weight subtly without abrupt drama.',
              example: 'By the third stanza, the same rain on glass shifts from weariness into quiet shelter.',
            },
            {
              term: 'pause',
              pos: 'noun',
              depth: 'core',
              meaning: 'A deliberate breath or line break that lets an image settle.',
              example: 'A clean stanza break creates a pause the reader can actually hear.',
            },
          ],
        },
        {
          theme: 'Emotional Restraint & Resonance',
          jaTheme: '言い切らない余韻と静けさ',
          items: [
            {
              term: 'understated',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Expressed with quiet economy so feeling feels larger than the words themselves.',
              example: 'An understated closing image often stays with a reader longer than an exclamation.',
            },
            {
              term: 'evoke',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Call up a vivid memory, mood, or ache indirectly through sensory detail.',
              example: 'Just naming the blue ink on a timetable can evoke an entire year of late commutes.',
            },
            {
              term: 'hold still',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Pause long enough inside a fleeting moment to see it cleanly.',
              example: 'For three lines, the poem asks the hurried evening simply to hold still.',
            },
            {
              term: 'quietly',
              pos: 'adv',
              depth: 'core',
              meaning: 'Without fanfare or force, letting small changes speak softly.',
              example: 'Hands that lifted groceries all morning now rest quietly open beside a saucer.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'First [sensory image in one light/hour] / later [same image shifted by time or motion].',
          note: 'Creates classic lyrical movement by letting the recurring object evolve across the piece.',
        },
        {
          frame: 'Nothing is explained, only [concrete sound], [tactile detail], and [final quiet turn].',
          note: 'Reminds the writer to trust juxtaposed images instead of summarizing the emotion.',
        },
        {
          frame: 'Between [one concrete edge] and [another], [the recurring image] keeps [steady modest verb].',
          note: 'Gives compressed lyric prose crisp musical balance.',
        },
      ],
      distinctions: [
        {
          pair: 'image vs. metaphor',
          difference: 'An image lets a real sensory object stand sharply on its own (wet glass, flour on knuckles); a metaphor compares it explicitly to something else.',
        },
        {
          pair: 'sparse vs. bare',
          difference: 'Sparse means deliberately trimmed until every remaining word hums with weight; bare feels thin or unfinished.',
        },
      ],
    },
    worksheet: {
      archetype: 'Voice, Lyric & Creative Nonfiction',
      jaArchetype: '語りの声・詩とクリエイティブノンフィクション',
      steps: [
        {
          id: 'w1',
          label: 'Pick One Physical Image',
          prompt: 'Choose one concrete, repeatable sight (rain on bus glass, hands at work, a doorway threshold, a train timetable, steam over tea).',
        },
        {
          id: 'w2',
          label: 'Three Angles or Hours',
          prompt: 'Note three tiny ways that single image changes as time passes (color of light, speed, warmth, weight, or sound).',
        },
        {
          id: 'w3',
          label: 'Choose Form & Rhythm',
          prompt: 'Decide whether this breathes best as free verse, neat short stanzas, or one dense musical paragraph of lyric prose.',
        },
        {
          id: 'w4',
          label: 'Cut the Explanation Line',
          prompt: 'Identify any sentence that explains the feeling ("This shows life moves fast") and replace it with one closing physical detail.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'Rain on the 7:40 Bus',
        text: 'Two drops meet halfway down the scratched glass,\njoin into one heavier bead,\nand slide crookedly past the red bakery awning.\n\nInside, wet coats smell of wool and iron.\nSomeone turns a paperback page;\nthe heater clicks beneath my damp heels.\n\nAt every red light, the raindrops pause,\ncatching green neon, then orange brake lights,\nlittle moving lanterns on a dark pane.\n\nI rest my forehead against the cool edge,\nwatching the glass carry the storm for us\nall the way home to Elm Street.',
        craftNote: 'Accessible free verse using clean, everyday vocabulary; lets raindrops pausing at stoplights carry quiet end-of-day fatigue and shelter without ever naming "tiredness".',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Four Hours of Her Hands',
        text: 'At six, her hands are pale with flour,\npressing dough against the cedar board,\nknuckles quick as sparrows in the quiet.\n\nAt noon, they lift wet shirts from the basket,\nshaking out blue cotton in the yard,\nclothespins tucked neatly between two fingers.\n\nAt dusk, they turn a cracked mug slowly,\nwarming around black tea at the table\nwhile rain taps softly on the screen.\n\nAt midnight, I pass her open door\nand see them resting palms-up on the quilt,\nempty at last, and strangely small.',
        craftNote: 'Uses four crisp three-line stanzas anchored to one recurring motif across a full day; the final shift ("empty at last, and strangely small") delivers quiet emotional force.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Timetable at 11:48',
        text: 'Above platform six, the backlit commuter timetable hums in pale blue aluminum, its neat rows of towns glowing like salt crystals in an empty hall. At noon those columns meant errands, missed lunches, wet umbrellas jostling through turnstiles; at 11:48 p.m., almost every column has thinned to blank white space. Only three final departures remain: Millbrook, Pine Crossing, Harbor End.\n\nWait long enough beneath a midnight timetable and the station stops feeling like an address and begins feeling like a hinge. Down the concrete stairs, someone drags a canvas wheelie bag whose rhythm echoes once, then drops into silence. A moth circles the fluorescent seam beside 11:55, tapping gently against plastic glass as if trying to enter a town printed in eight-point type. Looking up at the single line left before morning, you feel the clean, unhurried ache of standing between the day you finished and the door you have not yet unlocked.',
        craftNote: 'Demonstrates compressed lyric prose: tight acoustic rhythm, fresh visual precision ("glowing like salt crystals"), and emotional resonance carried purely through nocturnal station texture.',
      },
    ],
  },

  'x12-007': {
    id: 'x12-007',
    intro: 'Inspired by Pablo Neruda\'s elemental odes to socks, onions, and spoons, this prompt invites you to elevate an overlooked everyday companion with affectionate grandeur or dry humor. Celebrate its scuffs, creaks, buzzing lights, and unglamorous loyalty without turning falsely sentimental.',
    jaIntro: 'パブロ・ネルーダが靴下や玉ねぎに賛歌を捧げたように、普段は誰も褒めない地味な日常の相棒に、ユーモアと敬意を込めて光を当てる練習です。傷や軋み、蛍光灯の唸り声さえも愛おしく見える目線で書いてみましょう。',
    styles: ['Literary', 'Humorous', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Playful Grandeur & Mock-Heroic Praise',
          jaTheme: 'ユーモラスな賛美と敬意',
          items: [
            {
              term: 'unsung',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Faithfully doing vital work while rarely receiving applause or poems.',
              example: 'Let us raise a paper cup to the unsung hero of 2:00 a.m.: the flickering corner store.',
            },
            {
              term: 'steadfast',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Loyal, steady, and refusing to quit through years of ordinary wear.',
              example: 'Fashionable gadgets break in eighteen months, yet the dented green kettle stays steadfast.',
            },
            {
              term: 'pay tribute to',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Offer affectionate respect and gratitude in words.',
              example: 'Rarely do writers pause to pay tribute to the scuffed wooden stairs that carry us home.',
            },
            {
              term: 'humble',
              pos: 'adj',
              depth: 'core',
              meaning: 'Plain, unpretentious, and free of flashy decoration.',
              example: 'A humble pocket notebook asks for neither Wi-Fi nor charging cords.',
            },
            {
              term: 'faithful',
              pos: 'adj',
              depth: 'core',
              meaning: 'Consistently dependable day after day without complaint.',
              example: 'Through three apartments and four winter colds, that faithful whistle never failed once.',
            },
          ],
        },
        {
          theme: 'Honest Wear & Unglamorous Texture',
          jaTheme: '使い込まれた質感と生活の跡',
          items: [
            {
              term: 'scuffed',
              pos: 'adj',
              depth: 'core',
              meaning: 'Lightly scratched and dulled along the surface from countless touches or footsteps.',
              example: 'The scuffed oak edge of the third stair dips slightly where forty winters of boots landed.',
            },
            {
              term: 'dog-eared',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Having curled, folded page corners from frequent handling.',
              example: 'Its dog-eared pages hold grocery lists right beside half-finished poems.',
            },
            {
              term: 'creak',
              pos: 'verb',
              depth: 'core',
              meaning: 'Give a dry, recognizable groan of settling wood or metal.',
              example: 'No matter how softly you tiptoe past midnight, the third step creaks like an honest watchman.',
            },
            {
              term: 'fluorescent',
              pos: 'adj',
              depth: 'core',
              meaning: 'Lit by cool, bright, slightly humming tube lamps.',
              example: 'Under pale fluorescent tubes, rows of rice balls glow like calm midnight lanterns.',
            },
            {
              term: 'well-worn',
              pos: 'adj',
              depth: 'core',
              meaning: 'Softened and shaped comfortably by years of faithful use.',
              example: 'The well-worn black plastic handle fits my sleepy right palm better than any designer spout.',
            },
          ],
        },
        {
          theme: 'Quiet Dignity & Everyday Grace',
          jaTheme: '静かな品格とさりげない支え',
          items: [
            {
              term: 'quiet dignity',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Calm worthiness that needs no glossy spotlight.',
              example: 'An unpolished iron railing holds a quiet dignity gleaming chrome never quite learns.',
            },
            {
              term: 'ask for nothing',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Serve steadily without demanding maintenance, praise, or updates.',
              example: 'The hallway step asks for nothing except a broom sweep every second Sunday.',
            },
            {
              term: 'hold together',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Keep scattered scraps, habits, or tired days anchored cleanly.',
              example: 'With one bent rubber band, that pocket notebook held my whole chaotic autumn together.',
            },
            {
              term: 'outlast',
              pos: 'verb',
              depth: 'core',
              meaning: 'Endure calmly beyond trends, seasons, and newer replacements.',
              example: 'Somehow the chipped enamel kettle outlasted two laptops and three roommates.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Others write songs for [grand cliche]; tonight, let me praise [unglamorous object] instead.',
          note: 'Creates classic playful ode energy immediately in the opening move.',
        },
        {
          frame: 'You have carried [mundane detail 1], [mundane detail 2], and [quietly tender emotional moment].',
          note: 'Builds lyrical momentum through a three-part catalog that climbs gently from ordinary to moving.',
        },
        {
          frame: 'Never gleaming, never [trendy trait], you simply [faithful concrete verb] whenever [time of need].',
          note: 'Celebrates honesty and wear without sliding into overblown sentimentality.',
        },
      ],
      distinctions: [
        {
          pair: 'humble vs. shabby',
          difference: 'Humble honors plain, honest usefulness with affection; shabby implies neglect, decay, or poor care.',
        },
        {
          pair: 'tender vs. sentimental',
          difference: 'Tender notices real specific details with genuine warmth; sentimental forces big, generic sweetness onto something without earning it.',
        },
      ],
    },
    worksheet: {
      archetype: 'Voice, Lyric & Creative Nonfiction',
      jaArchetype: '語りの声・詩とクリエイティブノンフィクション',
      steps: [
        {
          id: 'w1',
          label: 'Your Overlooked Hero',
          prompt: 'Pick one unglamorous thing you rarely thank (an old stovetop kettle, a 2:00 a.m. convenience store, a creaking stair, a folding umbrella, a kitchen sponge).',
        },
        {
          id: 'w2',
          label: 'Its Flaws & Battle Scars',
          prompt: 'List three honest wear marks (a dent, a faint hum, a chipped rim, buzzing lights, curled pages) that actually make it lovable.',
        },
        {
          id: 'w3',
          label: 'Three Moments It Showed Up for You',
          prompt: 'Mix one funny or mundane occasion with one genuinely vulnerable hour (a 2:00 a.m. headache, a winter cold, a late shift home).',
        },
        {
          id: 'w4',
          label: 'Tone Choice: Playful Ode or Tender Tribute?',
          prompt: 'Choose direct address ("You...") in verse or luminous lyric prose, and end with a crisp toast or quiet closing image.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Ode to the Chipped Green Kettle',
        text: 'No glossy kitchen catalog would ever invite you\nonto a marble island for a photograph.\nYour enamel rim wears two gray chips,\nyour bottom is ringed with pale stove-smoke,\nand your tin whistle sticks slightly\nbefore finding its high, stubborn note.\n\nYet who stood faithfully beside me\nthrough three February colds,\ntwo apartments with stubborn heaters,\nand every foggy Monday before six?\n\nNot the fancy espresso machine I returned in a week.\nOnly you, round green friend,\nturning cold tap water into rising steam,\nasking for nothing but a match\nand four patient minutes on the burner.',
        craftNote: 'Warm, clear direct-address free verse; celebrates realistic wear marks (gray chips, sticking whistle) to earn genuine affection without big words.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Hymn to the 2:00 a.m. Convenience Store',
        text: 'Poets praise cathedrals and mountain inns,\nyet neither sells AA batteries and clear plastic umbrellas\nin a sideways November downpour at two in the morning.\n\nBlessed be your sliding glass doors,\nyour welcoming two-tone doorbell chime,\nand your bright fluorescent mercy shining onto wet asphalt\nwhen every respectable restaurant has bolted its chairs.\n\nHere stand the sacred aisles:\nlukewarm corn soup in stout tin cans,\ntriangles of cold salmon rice wrapped in crisp sea-green armor,\ntravel-sized ibuprofen, one heroic phone cable,\nand a sleepy night clerk who gazes upon plaid pajama pants\nwith the calm, nonjudgmental grace of a seasoned philosopher.\n\nMay your hot-water dispenser never run dry,\nlittle lighthouse on the corner of Fourth and Pine.',
        craftNote: 'Uses joyful mock-heroic diction ("cathedrals", "fluorescent mercy", "crisp sea-green armor") to celebrate an unmistakably modern nocturnal refuge.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'The Third Step From the Landing',
        text: 'Nobody rents a walk-up apartment for its staircase, yet after four years you know every plank by sole before your hand even touches the light switch. Most of the flight keeps polite silence. Only the third step from the second-floor landing refuses discretion, bowing a quarter inch beneath its scuffed pine lip and letting out a dry, two-note creak whenever weight crosses it.\n\nAt first I treated that stair like an adversary, hopping cleanly from the second step to the fourth whenever I came home past midnight with wet boots and a sleeping neighbor downstairs. Only later did I realize what an honest keeper of the building\'s calendar it really was. That dry wooden voice announced my grocery hauls up from the corner market, the slow steady climb of Mr. Alvarez returning from night janitorial shifts, and the sudden quick double-step of the student in 3B running back down because she had forgotten her keys again.\n\nShiny concrete lobbies erase every footstep the instant the door clicks shut. The third step remembers. Softened into a slight crescent by decades of tired shoes, it asks for no carpet and no varnish, offering instead a small wooden greeting in the dark: you made it back upstairs; almost home.',
        craftNote: 'Elevates an ordinary creaking stair through sensory precision and quiet neighborhood community, turning a small nuisance into a tender prose ode.',
      },
    ],
  },

  'x12-008': {
    id: 'x12-008',
    intro: 'Braided creative nonfiction sets two separate moments side by side (something vivid you noticed this week, and an older memory or quiet question) and lets them speak to each other across the white space. Resist tying them up with a neat sermon at the end; trust the resonance between the two threads to glow on its own.',
    jaIntro: '「編み込みエッセイ」は、今週目にした鮮やかな現実の光景と、昔の記憶や答えの出ない問いのふたつの糸を交互に織り合わせる手法です。最後に教訓でまとめようとせず、ふたつの場面が響き合う余白を信じて書いてみましょう。',
    styles: ['Literary', 'Reflective', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Present-Tense Observation & Spark',
          jaTheme: '今週の風景と目が止まった瞬間',
          items: [
            {
              term: 'catch sight of',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Notice a brief, striking detail unexpectedly during an ordinary errand.',
              example: 'Waiting by the produce scale on Tuesday, I caught sight of an older man testing pears with slow care.',
            },
            {
              term: 'in passing',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Briefly encountered while moving along through a routine day.',
              example: 'Often the scene that stays with you all week is one you barely glimpsed in passing.',
            },
            {
              term: 'stop short',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Pause abruptly because a small sight unexpectedly pulls your full attention.',
              example: 'At the crosswalk, I stopped short to watch a street violinist re-tune a single flat string.',
            },
            {
              term: 'linger over',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Spend unhurried, quiet focus on a small tactile action.',
              example: 'All Sunday afternoon I lingered over sanding one pale line of glue along a cracked soup bowl.',
            },
            {
              term: 'ordinary',
              pos: 'adj',
              depth: 'core',
              meaning: 'Everyday and unremarkable until placed beside the right memory.',
              example: 'Under bright supermarket lights, an ordinary errand suddenly tilted backward twenty years.',
            },
          ],
        },
        {
          theme: 'The Memory Thread & Surfacing',
          jaTheme: '呼び起こされる記憶の糸',
          items: [
            {
              term: 'surface',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Rise gently back into conscious thought without being deliberately searched for.',
              example: 'The smell of cold ceramic dust made my first winter in Montreal surface unexpectedly.',
            },
            {
              term: 'circle back to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Return naturally to an earlier thread or image from a fresh angle.',
              example: 'In the final paragraph, the essay circles back to the weight of two pears inside a cloth tote.',
            },
            {
              term: 'echo',
              pos: 'verb',
              depth: 'core',
              meaning: 'Mirror an older experience softly through shape, rhythm, or gesture.',
              example: 'The violinist\'s unhurried calm echoed everything my fourteen-year-old self lacked at the piano.',
            },
            {
              term: 'still recall',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Carry a clear sensory memory cleanly years later.',
              example: 'Even now I still recall the exact hollow thump my grandfather listened for in July melons.',
            },
          ],
        },
        {
          theme: 'Open-Ended Restraint & Resonance',
          jaTheme: '教訓に閉じない余白と響き合い',
          items: [
            {
              term: 'side by side',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Placed cleanly next to each other so comparison happens silently.',
              example: 'Setting two quiet moments side by side lets the reader feel the connection themselves.',
            },
            {
              term: 'leave open',
              pos: 'collocation',
              depth: 'core',
              meaning: 'End an essay with space for wonder rather than a closed moral.',
              example: 'A fine vignette leaves the central question open rather than wrapping it in advice.',
            },
            {
              term: 'unresolved',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Honest about remaining unfinished, tender, or still in progress.',
              example: 'Keeping the old regret slightly unresolved feels truer than pretending I outgrew it neatly.',
            },
            {
              term: 'resist',
              pos: 'verb',
              depth: 'core',
              meaning: 'Hold back deliberately from summarizing or explaining too much.',
              example: 'She resisted writing "and that taught me patience", letting the tuned string finish the piece.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On [recent day], I watched [small concrete scene]. / Years ago, [parallel older gesture or memory].',
          note: 'Establishes the clean alternating rhythm of a two-thread braid.',
        },
        {
          frame: 'I did not think of [older memory] until [small sensory hinge: a sound, weight, or smell] brought both rooms together.',
          note: 'Links the two timelines through a sensory bridge rather than clunky explanation.',
        },
        {
          frame: 'Back in [present setting], [final physical detail carrying both threads quietly].',
          note: 'Closes on a grounded image that leaves the emotional resonance open.',
        },
      ],
      distinctions: [
        {
          pair: 'memory vs. nostalgia',
          difference: 'Memory recalls concrete details honestly, including awkwardness or grit; nostalgia polishes the past into soft, idealized longing.',
        },
        {
          pair: 'hint vs. moralize',
          difference: 'To hint trusts two concrete images to illuminate each other silently; to moralize steps in at the end to tell the reader what lesson to take home.',
        },
      ],
    },
    worksheet: {
      archetype: 'Voice, Lyric & Creative Nonfiction',
      jaArchetype: '語りの声・詩とクリエイティブノンフィクション',
      steps: [
        {
          id: 'w1',
          label: 'Thread A: One Observation From This Week',
          prompt: 'Describe one modest, real sight from the last seven days (someone picking fruit, a busker tuning an instrument, mending a chipped bowl, watching rain at a bus stop).',
        },
        {
          id: 'w2',
          label: 'Thread B: An Older Memory or Lingering Question',
          prompt: 'Choose one older moment or open personal question that unexpectedly rhymes with Thread A, even if the topics look completely different on the surface.',
        },
        {
          id: 'w3',
          label: 'The Sensory Hinge',
          prompt: 'Find one physical detail (a sound, a pair of hands, a small repair, a steady wait) shared by both threads so transitions feel effortless.',
        },
        {
          id: 'w4',
          label: 'The Open Closing Image',
          prompt: 'Return to Thread A in the final two sentences and end on a tangible image with ZERO moral summary ("I realized that...").',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Testing the Pears',
        text: 'Tuesday evening at the fluorescent supermarket, I stood beside the fruit table watching an elderly man in a faded corduroy cap choose pears. He did not squeeze them hastily or toss them straight into a plastic bag. He lifted each green stem gently, pressed one thumb just near the neck, smelled the skin for a second, and set three back down before picking two.\n\nTwenty summers ago, in a dry backyard outside Fresno, my grandfather did nearly the exact same thing with cantaloupes. He would kneel in the warm dirt, thump the pale netted rind twice with his middle knuckle, and listen with his head tilted slightly sideways. "Too hollow means wait," he told me, letting me knock my small fist against the same melon until I pretended I could hear the difference.\n\nBack under the supermarket lamps, the man in the corduroy cap tied his thin produce bag neatly and wheeled off toward the bakery aisle. I reached into the wooden crate, lifted two greenish-gold pears, pressed my thumb softly near each stem, and dropped them into my canvas tote. Walking home through the cool October air, I liked the modest, solid weight knocking quietly against my hip.',
        craftNote: 'Braids two clean, accessible moments across twenty years using one shared gesture (testing fruit by touch), ending cleanly on physical weight rather than explaining love for a grandfather.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Tuning at the Crosswalk',
        text: 'Waiting for the walk signal on Third Avenue yesterday, I caught sight of a young street violinist standing beside the subway stairs with her coat collar turned up against a sharp gust. Halfway through a bright folk tune, her E string slipped noticeably flat. She did not wince or rush past it. Calmly, in front of thirty impatient commuters, she lowered her bow, turned the wooden peg a fraction of a millimeter, plucked once, listened, and turned it back half a hair until the note rang clear again.\n\nAt fourteen, during my autumn piano recital in a hot church basement, I hit two sour notes inside the opening measure of a Chopin waltz. Heat rushed instantly across my ears. Rather than steadying my tempo, I sped up furiously, stumbled through the final page, bowed stiffly to polite clapping, and closed the bench lid at home that evening convinced I had no real ear for music. Within three months I had quit lessons altogether.\n\nOn Third Avenue, the crosswalk chime beeped green. The violinist raised her bow cleanly, caught the same phrase right where she had paused, and let the bright clear melody carry out into the wind behind us as the crowd stepped off the curb.',
        craftNote: 'Juxtaposes a street musician\'s calm mid-song adjustment with a teenager\'s embarrassed retreat, letting the two scenes illuminate perfectionism and patience without preaching a lesson.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'The Pale Seam',
        text: 'On Sunday afternoon I sat at my kitchen table sanding dried white ceramic glue along the hairline crack of a blue soup bowl I dropped last month. The directions on the tube promised an "invisible mend", yet no matter how lightly I worked the fine grit paper, a faint matte ridge remained across the glaze, catchable by a fingernail in bright light.\n\nDuring my first winter living in another language, every simple errand felt like handing strangers pieces of chipped crockery. At the post office, at the clinic, over coffee with kind coworkers, sentences I had shaped smoothly inside my head snapped cleanly in half the instant I opened my mouth. I spent months apologizing before anyone asked me to, convinced fluency meant erasing every trace of effort, accent, or pause until nobody could tell the seam had ever been glued.\n\nI wiped the white dust from the blue porcelain with a damp dish towel and held the bowl under the warm kitchen tap to test it. Not a single drop leaked along the underside. When evening cooled outside the glass, I ladled hot ginger broth right up to the rim, curled both palms around the warm curve, and felt the slight pale ridge steady under my left thumb as I carried it to the table.',
        craftNote: 'Achieves crisp literary elegance by braiding tactile craft (mending ceramic) with the lived ache of second-language fluency, ending on a warm physical test that leaves meaning gracefully open.',
      },
    ],
  },
}
