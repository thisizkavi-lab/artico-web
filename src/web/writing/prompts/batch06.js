// Batch 6 prompt study guides for Artico Writing Lab.
// Covers Category t07 (Home, Places, Nature & Culture, 16 prompts)
// and Category t08 (Food, Senses & Descriptive Observation, 20 prompts).
// Total: 36 prompts.

export const BATCH_06_PROMPTS = {
  // =========================================================================
  // t07-a: Home, Neighborhood & Belonging (6 prompts)
  // =========================================================================

  'c05-001': {
    id: 'c05-001',
    intro: 'Every home is a small negotiation between comfort and compromise. Notice the morning light, the awkward corners, and the noises that have quietly become part of your daily life.',
    jaIntro: 'どんな住まいにも、心地よさと小さな妥協が同居しています。朝の光の入り方や少し不便な角、気づけば暮らしの一部になった生活音に目を向けてみましょう。',
    styles: ['Descriptive', 'Personal', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Space, Light & Layout',
          jaTheme: '空間・光・間取りの感覚',
          items: [
            {
              term: 'sun-drenched',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Filled generously with direct, warm sunlight for much of the day.',
              example: 'The living room is small, yet its two wide windows keep it sun-drenched every afternoon.',
            },
            {
              term: 'cramped',
              pos: 'adj',
              depth: 'core',
              meaning: 'Uncomfortably tight, with too little room to move or store things easily.',
              example: 'Our kitchen feels cramped the moment two people try to cook at the same time.',
            },
            {
              term: 'tucked away',
              pos: 'adj',
              depth: 'core',
              meaning: 'Placed in a quiet, sheltered spot slightly out of the main path.',
              example: 'My desk is tucked away in an alcove beside the balcony door.',
            },
            {
              term: 'drafty',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Letting in thin streams of cold outdoor air around windows or doors.',
              example: 'Older apartments have real character, though the hallway gets drafty by November.',
            },
            {
              term: 'floor plan',
              pos: 'noun',
              depth: 'core',
              meaning: 'The arrangement and flow of rooms inside a home or apartment.',
              example: 'Even without much square footage, the open floor plan makes the place feel airy.',
            },
          ],
        },
        {
          theme: 'Everyday Quirks & Texture',
          jaTheme: '日々の癖と暮らしの手触り',
          items: [
            {
              term: 'lived-in',
              pos: 'adj',
              depth: 'core',
              meaning: 'Showing relaxed, comfortable signs of daily use rather than looking like a showroom.',
              example: 'Books stacked beside the armchair give the apartment a warm, lived-in look.',
            },
            {
              term: 'creak',
              pos: 'verb',
              depth: 'core',
              meaning: 'Make a long, sharp wooden sound when stepped on or shifted.',
              example: 'The third stair always creaks, which makes sneaking out for early coffee impossible.',
            },
            {
              term: 'thin walls',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Walls that allow voices, music, or footsteps from neighbors to carry through.',
              example: 'Because of the thin walls, I know my neighbor plays the cello every Tuesday at seven.',
            },
            {
              term: 'scuffed',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Marked with shallow scrapes from shoes, furniture, or years of movement.',
              example: 'The hardwood floors are scuffed near the front door, yet I prefer them to shiny vinyl.',
            },
            {
              term: 'make the most of',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Use a limited space or situation cleverly and well.',
              example: 'Floating shelves helped me make the most of a narrow hallway.',
            },
          ],
        },
        {
          theme: 'Trade-Offs & Daily Livability',
          jaTheme: '利便性と小さな妥協',
          items: [
            {
              term: 'put up with',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Accept an annoying detail without complaining too much because other benefits outweigh it.',
              example: 'I happily put up with four flights of stairs in exchange for the quiet top floor.',
            },
            {
              term: 'grow on (someone)',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually become more likable or familiar over time.',
              example: 'The mustard-yellow kitchen tiles startled me on day one, but they have grown on me.',
            },
            {
              term: 'storage space',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Closets, cabinets, or shelves available for keeping belongings out of sight.',
              example: 'Lack of storage space forces me to think twice before buying bulky winter gear.',
            },
            {
              term: 'creature comforts',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Small physical conveniences like good water pressure, warmth, or soft lighting.',
              example: 'Good morning light and a reliable shower are the creature comforts I care about most.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'What I love most about the place is [strength], even though it means putting up with [trade-off].',
          note: 'Balances honest affection with realistic everyday flaws.',
        },
        {
          frame: 'At first glance, [room or feature] seems [initial impression], yet once you live here, [lived reality].',
          note: 'Moves beyond a real-estate listing into how a space actually works.',
        },
        {
          frame: 'By [time of day], the [room] changes completely as [light or sound detail].',
          note: 'Anchors a static floor plan in time and sensory atmosphere.',
        },
      ],
      distinctions: [
        {
          pair: 'cozy vs. cramped',
          difference: 'Cozy describes a small space that feels warm, inviting, and well-proportioned; cramped means too tight for comfort, making everyday movement frustrating.',
        },
        {
          pair: 'sparse vs. cluttered',
          difference: 'Sparse means containing very few objects, sometimes feeling bare or calm; cluttered means crowded with too many loose items competing for room.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'One Room Through Three Senses',
          prompt: 'Pick the room where you spend the most hours. Note one detail each for how light enters it, what surfaces feel like, and what sounds reach it.',
        },
        {
          id: 'w2',
          label: 'The Best Detail and the Daily Annoyance',
          prompt: 'Name one feature you would truly miss if you moved out, paired with one quirk or flaw you still negotiate every week.',
        },
        {
          id: 'w3',
          label: 'Traces of Your Own Habits',
          prompt: 'What small objects, furniture placement, or worn spots show that you actually live here rather than someone else?',
        },
        {
          id: 'w4',
          label: 'Your Opening Threshold',
          prompt: 'Draft a first sentence that brings the reader across your front doorway or up to your favorite window.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Fourth Floor, Good Light, No Elevator',
        text: 'I live in a one-bedroom apartment on the fourth floor of an older brick building. The biggest downside is obvious the moment you carry groceries home: there is no elevator, and the hallway is narrow. By the time I reach my door with two heavy bags, I always need a few seconds to catch my breath.\n\nStill, I put up with the stairs because the apartment itself gets wonderful morning light. My kitchen window faces east, so sunlight lands right on the counter while I make coffee. The kitchen is a little cramped, and storage space is tight, which keeps me from buying gadgets I do not need. My favorite spot is the worn sofa pushed close to the living room window. From there, I can hear buses passing below while the room stays warm and calm. It is not a large place, yet after two years it feels completely mine.',
        craftNote: 'Opens with an immediate physical trade-off (groceries on stairs) instead of stating square footage, then balances honest downsides with concrete morning warmth.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'Negotiating With an Old Rental',
        text: 'My current apartment has a personality of its own, mostly because the building went up in the 1960s and refuses to pretend otherwise. The hardwood floors are scuffed near the entryway, the bathroom radiator ticks loudly whenever the heat kicks on, and the walls are thin enough that I know my neighbor prefers jazz on rainy evenings. During my first winter here, the drafty bedroom window nearly convinced me to break my lease.\n\nWhat kept me from moving was how easily the place settled around my routines. My desk is tucked away beside a tall corner window overlooking a strip of sycamore trees, so even gray afternoons feel less closed-in. I learned to make the most of the awkward hallway by lining it with shallow bookshelves, turning wasted space into my favorite corridor. The kitchen tiles are a strange pale green that startled me at first, though they have grown on me. Living here has taught me that comfort rarely comes from perfection; it comes from knowing exactly which floorboards creak and liking the room anyway.',
        craftNote: 'Uses specific acoustic and architectural quirks (radiator ticks, scuffed oak, pale green tiles) to trace how initial frustration softened into familiarity.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'Above the Bakery, Just Under the Roof',
        text: 'My studio sits directly beneath a flat tin roof and two floors above a neighborhood bakery, which means weather and work hours both announce themselves before I check a clock. At five-thirty in the morning, the faint smell of yeasted dough climbs through the stairwell; by noon in July, the ceiling radiates stored heat like a low oven. On paper, the floor plan is barely larger than a long hotel room, with a kitchenette along one wall and a radiator that hisses through January.\n\nYet the space holds a kind of quiet generosity that newer apartments rarely match. Two deep-set windows face a courtyard rather than the avenue, framing three stories of weathered fire escapes and a fig tree someone planted decades ago. Around four o\'clock, late sun turns the plaster wall the color of warm paper, catching the dust motes rising above my kettle. I still curse the shallow closet every time winter coats come out, and I wish the faucet did not shudder when turned halfway. Even so, returning at dusk to that narrow band of pale light feels less like settling for less and more like inhabiting a room scaled to a single unhurried life.',
        craftNote: 'Anchors the apartment between roof and bakery so time of day, smell, temperature, and light govern the description rather than a room-by-room inventory.',
      },
    ],
  },

  'c05-002': {
    id: 'c05-002',
    intro: 'A neighborhood is shaped less by its map than by what happens along a ten-minute walk. Notice the shops that stay open late, the sounds drifting from porches, and the rhythm of the sidewalks.',
    jaIntro: '近所の印象は地図よりも、10分ほど歩いたときの風景や音で決まります。遅くまで明かりのつく店や道ばたの気配、歩道のテンポに目を凝らしてみましょう。',
    styles: ['Descriptive', 'Conversational', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Streets, Landmarks & Walkability',
          jaTheme: '通り・目印・歩きやすさ',
          items: [
            {
              term: 'tree-lined',
              pos: 'adj',
              depth: 'core',
              meaning: 'Bordered along both sides by mature trees that shade the sidewalk.',
              example: 'Two blocks off the main avenue, the noise drops away along quiet tree-lined streets.',
            },
            {
              term: 'walkable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Easy and pleasant to navigate on foot for daily errands and outings.',
              example: 'I chose this neighborhood mainly because it is walkable enough that I rarely drive.',
            },
            {
              term: 'within walking distance',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Close enough to reach comfortably on foot in a few minutes.',
              example: 'Having a produce stand, a hardware store, and a library within walking distance changes my week.',
            },
            {
              term: 'corner shop',
              pos: 'noun',
              depth: 'core',
              meaning: 'A small neighborhood store selling everyday groceries or household essentials.',
              example: 'The owner of the corner shop still keeps fresh mint in a jar by the register.',
            },
            {
              term: 'tucked behind',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Located quietly behind a busier street or larger structure.',
              example: 'A pocket park with four wooden benches sits tucked behind the old post office.',
            },
          ],
        },
        {
          theme: 'Pace, Sound & Street Rhythm',
          jaTheme: '街のテンポ・音・空気感',
          items: [
            {
              term: 'hum of traffic',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The steady, low background sound of cars and buses moving nearby.',
              example: 'At night, only the distant hum of traffic reminds me how close we are to downtown.',
            },
            {
              term: 'bustling',
              pos: 'adj',
              depth: 'core',
              meaning: 'Full of brisk, purposeful movement, voices, and commercial energy.',
              example: 'Saturday mornings turn the main strip into a bustling corridor of strollers and market bags.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Moving at a calm, steady tempo without visible rush or stress.',
              example: 'Even on weekday evenings, the side streets keep an unhurried pace.',
            },
            {
              term: 'die down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually grow quieter and less intense over time.',
              example: 'Once the commuter trains thin out after nine, street noise dies down quickly.',
            },
            {
              term: 'sprawling',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Spread out widely across a large area with loose boundaries.',
              example: 'Unlike the sprawling suburbs I grew up in, everything here sits shoulder to shoulder.',
            },
          ],
        },
        {
          theme: 'Neighbors & Everyday Belonging',
          jaTheme: 'ご近所づきあいと親しみ',
          items: [
            {
              term: 'familiar faces',
              pos: 'collocation',
              depth: 'core',
              meaning: 'People you recognize regularly around your area even if you only exchange greetings.',
              example: 'Walking to the station takes longer now because I pass so many familiar faces.',
            },
            {
              term: 'nod in passing',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Greet someone briefly with a tilt of the head while continuing on your way.',
              example: 'My neighbors and I mostly nod in passing, yet that quiet politeness makes the block feel safe.',
            },
            {
              term: 'run errands',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Take care of routine local tasks like picking up groceries, mail, or dry cleaning.',
              example: 'I can run most of my weekend errands before ten o\'clock without leaving a six-block radius.',
            },
            {
              term: 'cross paths',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Meet someone briefly by chance during daily routines.',
              example: 'I often cross paths with the retired florist watering her sidewalk planters at dawn.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Walk five minutes in one direction and you find [scene A]; turn the other way and [scene B].',
          note: 'Maps contrast cleanly across real geographic edges of a neighborhood.',
        },
        {
          frame: 'What gives the area its real character is not [obvious landmark], but [small recurring habit or sight].',
          note: 'Steers the piece away from brochure descriptions toward observant detail.',
        },
        {
          frame: 'By [time or day], the streets shift from [mood A] to [mood B].',
          note: 'Shows how a neighborhood breathes across the clock.',
        },
      ],
      distinctions: [
        {
          pair: 'lively vs. bustling',
          difference: 'Lively suggests cheerful energy, music, or conversation; bustling emphasizes dense, busy foot traffic and active errands or commerce.',
        },
        {
          pair: 'quiet vs. isolated',
          difference: 'Quiet describes peaceful low noise while still feeling connected; isolated implies feeling cut off from shops, transit, or community life.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Your Ten-Minute Radius',
          prompt: 'List three specific places within walking distance of your door (a shop, bus stop, park, bakery, or intersection) that anchor your routine.',
        },
        {
          id: 'w2',
          label: 'Two Hours, Two Moods',
          prompt: 'How do the sounds and foot traffic on your street differ between an early weekday morning and a weekend afternoon?',
        },
        {
          id: 'w3',
          label: 'A Recurring Local Detail',
          prompt: 'Think of one small habit or recurring sight you notice on your block (a dog walker, a café awning, a chalk menu board, a porch plant).',
        },
        {
          id: 'w4',
          label: 'Opening Walking Beat',
          prompt: 'Write a first sentence that puts the reader on your sidewalk in motion rather than naming your postal district.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Six Blocks That Cover Almost Everything',
        text: 'I live in a modest residential neighborhood about twenty minutes from the city center. What makes it easy to like is how walkable it is. Within five minutes of my front door, there is a small produce market, a pharmacy, a public library branch, and a bakery that sells warm sesame rolls every morning. I can run most of my errands on foot, which makes ordinary weekdays feel less rushed.\n\nThe main street can get bustling around five o\'clock when commuters step off the bus, yet the side streets stay calm and tree-lined. In the evenings, the hum of traffic dies down and you mostly hear screen doors closing and neighbors walking their dogs. I do not know everyone by name, but seeing familiar faces at the corner shop gives the block a steady, welcoming mood.',
        craftNote: 'Uses clear, natural phrasing and grounds "walkable" in four concrete errands rather than repeating general praise.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'Between the Rail Line and the River Park',
        text: 'Walk five minutes north from my apartment and you hit a noisy avenue lined with noodle counters, dry cleaners, and repair shops; turn south instead and the pavement narrows into quiet lanes bordered by low brick houses and overgrown hydrangea bushes. Living right on that border gives my neighborhood a split personality I have grown very fond of.\n\nOn Saturday mornings, I carry a cloth tote up to the corner grocer, where crates of citrus spill halfway onto the sidewalk and two older brothers argue cheerfully over where to stack the melons. By noon, I cross paths with joggers heading toward the river trail tucked behind the elementary school. Nobody here is overly intrusive, yet people nod in passing and hold the heavy crosswalk gate when someone approaches with a stroller. After moving through three impersonal apartment districts in my twenties, this unhurried mix of commerce and quiet porches feels like the first neighborhood that actually notices I live in it.',
        craftNote: 'Structures the portrait around a crisp geographic split (north vs. south) and brings community warmth to life through small observed gestures.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'The Quiet Geography of Elm Street',
        text: 'If you judged my neighborhood only from a passing train window, you might write it off as an ordinary patchwork of aging duplexes, utility poles, and faded storefronts. Up close, though, the area runs on a surprisingly tender logic of small routines. At seven in the morning, the laundromat vents release a cloud of warm soap into the cool air while a bicycle mechanic rolls six frames onto the curb and props a hand-painted sign beside a potted rosemary bush.\n\nWhat gives the district its texture is how unevenly it has aged. A minimalist coffee bar with poured-concrete benches now shares a wall with a watch repair shop whose dusty window still displays pocket watches from the 1980s. Neither quite crowds the other out. Around dusk, kitchen smells drift over low chain-link fences - garlic frying in one house, toasted cumin in the next - blending with the distant rattle of freight cars crossing the bridge. It is neither polished nor picturesque, yet its layered, slightly scuffed honesty makes newer districts feel strangely weightless by comparison.',
        craftNote: 'Looks past a dull first glance to capture architectural contrasts and dusk aromas, ending with an understated reflection on why imperfections create real place.',
      },
    ],
  },

  'c05-003': {
    id: 'c05-003',
    intro: 'Home is not always the address printed on your ID. Sometimes it is a kitchen table, a coastal town you visit once a year, or a quiet ritual that makes your shoulders drop the moment you arrive.',
    jaIntro: '「帰る場所」とは、必ずしも住民票の住所とは限りません。台所のテーブルや年に一度訪れる海辺の町、着いた瞬間に肩の力が抜ける空間を思い浮かべてみましょう。',
    styles: ['Personal', 'Reflective', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Emotional Ease & Grounding',
          jaTheme: '安心感と心がほどける瞬間',
          items: [
            {
              term: 'let your guard down',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Stop feeling tense or watchful because you feel safe and accepted.',
              example: 'It is the one porch where I can sit in silence and let my guard down completely.',
            },
            {
              term: 'sense of belonging',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The quiet certainty that you fit naturally into a place or community.',
              example: 'That small harbor town gave me a sense of belonging I never felt in bigger cities.',
            },
            {
              term: 'exhale',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Release a long breath of physical or mental relief upon arriving somewhere safe.',
              example: 'Every time the train crosses the iron bridge into my hometown, I feel myself exhale.',
            },
            {
              term: 'anchor',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Hold someone steady emotionally when other parts of life feel uncertain.',
              example: 'Walking that narrow mountain trail still anchors me whenever a year feels scattered.',
            },
            {
              term: 'unspoken comfort',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Warm reassurance felt without anyone needing to explain or announce it.',
              example: 'There is unspoken comfort in knowing exactly which cupboard holds the mismatched mugs.',
            },
          ],
        },
        {
          theme: 'Sensory Markers of Familiarity',
          jaTheme: 'なじみ深さを呼び起こす五感',
          items: [
            {
              term: 'familiar rhythm',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A predictable daily pattern of sounds and habits that feels soothing.',
              example: 'My grandmother\'s house ran on a familiar rhythm of kettle whistles and radio news.',
            },
            {
              term: 'worn smooth',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Polished and softened by decades of human hands or footsteps.',
              example: 'The wooden handrail on the back stairs is worn smooth right where it curves.',
            },
            {
              term: 'smell of rain',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The earthy, fresh scent rising from soil, pavement, or leaves when rain starts.',
              example: 'Even halfway across the world, the smell of rain on warm cedar sends me back to Oregon.',
            },
            {
              term: 'slanted light',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Low, angled sunlight in early morning or late afternoon that stretches shadows.',
              example: 'Late afternoon slanted light across the dining table meant dinner prep was starting.',
            },
          ],
        },
        {
          theme: 'Roots, Mobility & Return',
          jaTheme: 'ルーツ・移動・帰還の感覚',
          items: [
            {
              term: 'put down roots',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Build lasting ties, habits, and community in a place where you intend to stay.',
              example: 'After years of short leases, I was finally ready to put down roots near the coast.',
            },
            {
              term: 'homesick',
              pos: 'adj',
              depth: 'core',
              meaning: 'Feeling a quiet ache of longing for a familiar place or the people waiting there.',
              example: 'I rarely feel homesick for buildings, mostly for the sound of my mother\'s kitchen.',
            },
            {
              term: 'come back to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Return physically or mentally to a place that restores you.',
              example: 'No matter how far work takes me, that rocky cove is the place I keep coming back to.',
            },
            {
              term: 'carry with you',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Keep an internal memory or feeling alive wherever you travel.',
              example: 'Eventually I realized home is partly a set of habits you carry with you.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I know I am truly home the second I [small sensory cue or physical habit].',
          note: 'Pinpoints belonging in an instant lived cue instead of an abstract definition.',
        },
        {
          frame: 'Even though I no longer live [there / near it], [place] still feels like home because [reason].',
          note: 'Opens room for complicated modern geography and multiple homes.',
        },
        {
          frame: 'For me, home is less about [physical object or address] and more about [atmosphere or feeling].',
          note: 'Draws a crisp personal distinction that organizes reflection naturally.',
        },
      ],
      distinctions: [
        {
          pair: 'house vs. home',
          difference: 'House refers to the physical building or structure; home refers to the emotional sense of safety, belonging, and lived attachment.',
        },
        {
          pair: 'homesick vs. nostalgic',
          difference: 'Homesick means missing a specific place or people right now; nostalgic describes a bittersweet fondness for a past time or chapter, even if you cannot return to it.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'The Arrival Signal',
          prompt: 'What is the very first smell, sound, or sight that tells your body you have arrived at the place that feels like home?',
        },
        {
          id: 'w2',
          label: 'How Your Body Changes There',
          prompt: 'Notice what shifts physically when you are in that place: your posture, your pace of walking, how you talk, or how silence feels.',
        },
        {
          id: 'w3',
          label: 'One Unremarkable Detail',
          prompt: 'Pick one ordinary feature of this place (a crooked porch step, a train jingle, salt air, a mug rack) that outsiders would barely notice.',
        },
        {
          id: 'w4',
          label: 'What Home Means to You Now',
          prompt: 'In one plain sentence, explain why this specific place holds your sense of belonging more strongly than other addresses.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'My Parents\' Back Porch in October',
        text: 'Even though I have rented my own apartment for six years, my parents\' back porch still feels most like home to me. It is a narrow wooden deck overlooking a messy vegetable garden and a row of tall cedar trees. Nothing about it looks fancy. Two of the folding chairs do not match, and the screen door sticks slightly unless you lift the handle.\n\nI know I am home the second I hear that screen door rattle shut behind me. Out there, nobody checks the clock or asks about work deadlines. My dad usually brings out two mugs of hot tea, and we sit listening to wind move through the cedar branches until the air gets cool. For me, home is less about where my furniture sits and more about the place where I can exhale and let my guard down.',
        craftNote: 'Grounds an emotional idea ("home") in concrete domestic flaws (mismatched chairs, a sticky screen door) and ends with a plain, memorable distinction.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Where the Salt Air Meets the Platform',
        text: 'The place that truly feels like home is not a house at all, but the small coastal town where I spent every August growing up. Whenever I take the local train back there, I watch for the exact bend in the tracks where the rice fields end and a thin gray strip of ocean appears. As soon as the doors slide open at the unstaffed station, the damp smell of brine, rusted railings, and warm asphalt hits me all at once.\n\nThe town runs on a familiar rhythm that has barely shifted in twenty years. Fishing boats clatter softly against rubber tires along the breakwater, and the grocer still calls out prices from behind crates of peaches. Walking down to the stone pier with my shoes in one hand, I feel an unspoken comfort I rarely find in the city where I pay rent. Even when I stay for only forty-eight hours, that stretch of shoreline anchors me for months afterward.',
        craftNote: 'Tracks the physical journey of arrival via train bend, station doors, salt smell, and harbor sounds to show belonging as a sensory experience.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'A Portable Kind of Belonging',
        text: 'When you move cities four times before turning thirty, the word "home" starts to behave differently. For a long while, I assumed I had misplaced mine somewhere between my childhood bedroom and a string of temporary leases. Each time I returned to the town where I grew up, the streets felt slightly smaller than memory had drawn them, as if I were visiting a former version of myself who had already moved out.\n\nWhat finally feels like home to me now is a smaller, quieter territory: my own kitchen table at six-thirty on a Sunday morning, wherever I happen to live. The light comes in slanted across a scarred wooden board I have carried through three moves, a dented stovetop kettle hums on the back burner, and a radio murmurs softly from the windowsill. Around those few worn objects, my shoulders drop without my asking them to. I still carry a deep fondness for the hills I left behind, yet I have come to trust this portable room even more. Home, it turns out, is less a fixed point on a map than the small circle of habits that waits faithfully for you to return.',
        craftNote: 'Challenges the assumption that home must be a single birthplace, tracing an honest adult shift from geographical nostalgia to a portable sanctuary built from worn objects.',
      },
    ],
  },

  'c05-004': {
    id: 'c05-004',
    intro: 'Imagining a place to live is really a way of naming how you want your ordinary Tuesdays to feel. Look past vacation highlights and picture the seasons, errands, and daily tempo of living there.',
    jaIntro: 'いつか住んでみたい場所を思い描くことは、普段の火曜日をどう過ごしたいかを言葉にすることでもあります。観光名所だけでなく、季節の移ろいや日々の買い物の風景まで想像してみましょう。',
    styles: ['Descriptive', 'Personal', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Geography, Climate & Surroundings',
          jaTheme: '地形・気候・周囲の環境',
          items: [
            {
              term: 'coastal',
              pos: 'adj',
              depth: 'core',
              meaning: 'Located along or close to the edge of the sea or ocean.',
              example: 'I have always wanted to spend a few years in a small coastal town with cool summers.',
            },
            {
              term: 'mild climate',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Weather that avoids extreme heat or harsh freezing cold for most of the year.',
              example: 'A mild climate matters to me because I like walking outside in every season.',
            },
            {
              term: 'mountain backdrop',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Hills or peaks rising visibly behind a town or skyline.',
              example: 'Seeing a snowy mountain backdrop at the end of an ordinary street never gets old.',
            },
            {
              term: 'brisk air',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Cool, fresh, energizing outdoor air that wakes you up.',
              example: 'Morning walks in brisk autumn air sound far better to me than endless humidity.',
            },
            {
              term: 'open skyline',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A wide view of the sky unobstructed by dense high-rise towers.',
              example: 'Low buildings and an open skyline make a town feel calmer before you even notice why.',
            },
          ],
        },
        {
          theme: 'Civic Rhythm & Daily Livability',
          jaTheme: '暮らしのテンポと街の設計',
          items: [
            {
              term: 'slower pace',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A calmer, less hurried rhythm to everyday work and social life.',
              example: 'What pulls me toward mid-sized towns is the slower pace without feeling cut off.',
            },
            {
              term: 'bike-friendly',
              pos: 'adj',
              depth: 'core',
              meaning: 'Designed with safe lanes, gentle streets, and racks that make cycling easy.',
              example: 'A bike-friendly layout lets people move through the city without sitting in traffic.',
            },
            {
              term: 'public square',
              pos: 'noun',
              depth: 'core',
              meaning: 'An open shared plaza where locals sit, talk, read, or gather.',
              example: 'I love cities built around a lively public square rather than only shopping malls.',
            },
            {
              term: 'well-connected',
              pos: 'adj',
              depth: 'core',
              meaning: 'Easy to reach other cities or regions by train, bus, or highway.',
              example: 'I want a quieter neighborhood that is still well-connected by rail.',
            },
          ],
        },
        {
          theme: 'Attraction, Idealization & Reality',
          jaTheme: '惹かれる理由と現実のバランス',
          items: [
            {
              term: 'draw (someone) in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Attract someone steadily through atmosphere, beauty, or character.',
              example: 'The mix of old stone libraries and pine forests drew me in right away.',
            },
            {
              term: 'picture yourself',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Imagine actually living and moving through an everyday scene in a place.',
              example: 'It is easy to admire a resort, yet much harder to picture yourself buying groceries there.',
            },
            {
              term: 'romanticize',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Imagine a place as more charming and effortless than real daily life would be.',
              example: 'I try not to romanticize island life, since winter storms and ferry delays are real too.',
            },
            {
              term: 'trade-off',
              pos: 'noun',
              depth: 'core',
              meaning: 'A practical exchange where gaining one benefit means giving up another.',
              example: 'Longer rainy winters would be a fair trade-off for lush parks and friendly neighbors.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'What draws me to [place] is not [tourist attraction], but the idea of [ordinary weekday habit].',
          note: 'Separates wanting to live somewhere from merely wanting to visit it.',
        },
        {
          frame: 'I know I might be romanticizing [aspect], yet even with [realistic downside], [why it still appeals].',
          note: 'Adds adult honesty and nuance to a dream-place piece.',
        },
      ],
      distinctions: [
        {
          pair: 'scenic vs. livable',
          difference: 'Scenic describes a place that looks striking or photogenic; livable focuses on everyday comfort, transit, housing, and community over time.',
        },
        {
          pair: 'visit vs. settle in',
          difference: 'Visit implies a temporary stay focused on highlights; settle in means building routines, learning local rhythms, and belonging to the place.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'An Ordinary Tuesday There',
          prompt: 'Skip sightseeing. Where would you buy bread, walk after work, or sit on a rainy Wednesday in this place?',
        },
        {
          id: 'w2',
          label: 'Landscape, Weather & Light',
          prompt: 'Describe two physical qualities of the setting (hills, harbor, winter mist, wide avenues, cedar smell) that appeal to your body and mood.',
        },
        {
          id: 'w3',
          label: 'The Realistic Trade-Off',
          prompt: 'What real inconvenience (winter rain, long flights home, higher rent, quieter nightlife) would come with living there, and why could you accept it?',
        },
        {
          id: 'w4',
          label: 'What Your Choice Reveals',
          prompt: 'What does wanting to live in this particular city or region say about what you feel is missing right now?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'A Mid-Sized Town Near the Water',
        text: 'If I could choose anywhere to live for a few years, I would pick a quiet coastal town in the Pacific Northwest, somewhere small enough to walk across yet large enough to have a good bookstore and train station. I have spent most of my adult life in crowded inland cities, so the idea of smelling salt air on my way to the grocery store sounds wonderful.\n\nWhat draws me there is the slower pace and the mix of ocean and evergreens. I can easily picture myself pulling on a light jacket for a morning walk along a rocky beach, then stopping at a warm neighborhood cafe before starting work. I know the gray, rainy winters might test my patience after a few months. Still, trading harsh summer heat for mild seasons, brisk air, and a quiet harbor feels like an exchange I would happily make.',
        craftNote: 'Keeps vocabulary clean and natural while grounding the wish in everyday walks, weather trade-offs, and contrast with current city life.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Bicycles, Canals, and Stone Squares',
        text: 'The city I would love to live in is Ghent, in Belgium. I spent only three days there once, yet it left a stronger impression on me than capitals three times its size. Unlike sprawling metro areas where errands eat up half an afternoon in traffic, Ghent feels built to human scale. Brick row houses lean over calm canals, bike-friendly lanes curve around medieval spires, and public squares fill up with students and retirees sitting side by side on stone steps the moment the sun breaks through.\n\nWhat drew me in was not any single museum, but how casually everyday life unfolded in such an old setting. People carried fresh baguettes in bicycle baskets, stopped to chat on narrow footbridges, and lingered over coffee without checking their watches. Of course, I might be romanticizing a place I only saw in mild May weather. Still, living somewhere well-connected by train, where stepping outside feels like entering a shared neighborhood living room, is a daily rhythm I would love to try.',
        craftNote: 'Uses concrete civic observations (bicycle baskets, footbridges, stone steps) and explicitly acknowledges the risk of romanticizing a three-day May visit.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Somewhere With Hills at the End of the Street',
        text: 'When I imagine a place I would genuinely want to settle into, I notice I rarely picture a famous skyline. Instead, I picture a modest university town tucked against low mountains - somewhere like Kanazawa or Boulder, where weather arrives visibly over the ridge before it reaches your porch. Living on flat urban grids for a decade has taught me how much an open skyline and a visible horizon do for the mind. When hills close off the end of an ordinary street, you never quite forget what season it is.\n\nI want a town whose public life happens mostly on foot: a Saturday market beneath damp awnings, a well-worn library with heavy oak tables, and quiet residential blocks where neighbors leave excess tomatoes on their front walls in August. I try to stay honest about the trade-offs. Smaller towns move slowly, job options narrow, and winters can stretch long after the novelty of snow wears off. Even so, the appeal is less about escaping work than changing the frame around it. I would like to live in a place that invites attention - where stepping out to mail a letter still puts you face to face with shifting cloud light and cedar smoke.',
        craftNote: 'Turns a simple preference prompt into an insightful reflection on how physical geography shapes attention, avoiding travel-brochure clichés entirely.',
      },
    ],
  },

  'c05-005': {
    id: 'c05-005',
    intro: 'Designing an ideal home does not require a mansion. Think about proportions, materials you like touching, where morning sun should fall, and how the rooms would welcome both solitude and company.',
    jaIntro: '理想の家は、必ずしも豪華な大豪邸である必要はありません。触れて心地よい素材や朝の光が落ちる場所、一人の時間と誰かを迎える時間の両方に合う間取りを思い描いてみましょう。',
    styles: ['Descriptive', 'Personal', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Architecture, Light & Airflow',
          jaTheme: '建築・採光・風通し',
          items: [
            {
              term: 'south-facing',
              pos: 'adj',
              depth: 'core',
              meaning: 'Positioned toward the south to receive steady natural daylight across the day.',
              example: 'I would design a south-facing kitchen so winter mornings never feel gloomy.',
            },
            {
              term: 'cross-breeze',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A cool current of fresh air moving smoothly between opposite open windows.',
              example: 'With wide casement windows on both sides, the house would catch an easy cross-breeze in July.',
            },
            {
              term: 'wrap-around porch',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A covered wooden veranda extending along two or more sides of a house.',
              example: 'A wrap-around porch gives you shade in the afternoon and a dry place to listen to rain.',
            },
            {
              term: 'high ceilings',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Tall vertical space inside rooms that creates an open, uncrowded feeling.',
              example: 'Even a compact house feels generous when it has high ceilings and tall windows.',
            },
            {
              term: 'sunlit nook',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A sheltered, bright corner built for reading, tea, or quiet rest.',
              example: 'Under the staircase, I would tuck a sunlit nook with a cushioned bench and a reading lamp.',
            },
          ],
        },
        {
          theme: 'Materials & Tactile Warmth',
          jaTheme: '素材と触覚の心地よさ',
          items: [
            {
              term: 'weathered wood',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Timber softened in color and texture by sun, rain, and years of use.',
              example: 'I prefer weathered wood and handmade tile to glossy surfaces that show every fingerprint.',
            },
            {
              term: 'built-in bookshelves',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Shelves constructed directly into the walls so they blend seamlessly with the room.',
              example: 'Floor-to-ceiling built-in bookshelves would line the quiet study off the hallway.',
            },
            {
              term: 'linen curtains',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Light, woven fabric drapes that soften sunlight and stir gently in a breeze.',
              example: 'Pale linen curtains filter harsh midday sun without closing the room off.',
            },
            {
              term: 'age gracefully',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Look richer and more appealing as small marks of wear accumulate over time.',
              example: 'Brass handles, pine floors, and stone counters all age gracefully instead of looking ruined.',
            },
          ],
        },
        {
          theme: 'Hospitality & Everyday Function',
          jaTheme: 'もてなしと暮らしやすさ',
          items: [
            {
              term: 'gather around',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Come together naturally around a table, kitchen island, or fire.',
              example: 'The centerpiece would be a sturdy oak table big enough for eight friends to gather around.',
            },
            {
              term: 'clutter-free',
              pos: 'adj',
              depth: 'core',
              meaning: 'Organized and visually calm, with practical storage keeping loose items out of sight.',
              example: 'A deep mudroom by the entry would keep coats and muddy boots out of sight and the hallway clutter-free.',
            },
            {
              term: 'practical',
              pos: 'adj',
              depth: 'core',
              meaning: 'Designed for real daily habits rather than purely for show.',
              example: 'My dream house is deeply practical, with a wide sink and hooks at shoulder height.',
            },
            {
              term: 'low-maintenance',
              pos: 'adj',
              depth: 'core',
              meaning: 'Easy to care for without constant cleaning, repairs, or upkeep.',
              example: 'Instead of a manicured lawn, I would plant a low-maintenance yard of native herbs and gravel paths.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Rather than [oversized luxury feature], my ideal home would prioritize [quiet, livable quality].',
          note: 'Immediately establishes taste and grounded human priorities.',
        },
        {
          frame: 'The heart of the house would be [room], where [sensory detail and human use].',
          note: 'Gives the layout a clear focal anchor before branching to secondary spaces.',
        },
      ],
      distinctions: [
        {
          pair: 'minimalist vs. stark',
          difference: 'Minimalist describes intentional simplicity that feels calm and functional; stark suggests cold emptiness that feels uninviting or bare.',
        },
        {
          pair: 'spacious vs. cavernous',
          difference: 'Spacious feels comfortably open and easy to breathe in; cavernous feels excessively huge, echoing, and difficult to warm up.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'The Heart of the Floor Plan',
          prompt: 'If you had to design the whole home around one anchor room (kitchen, reading room, courtyard, workshop), which room comes first and why?',
        },
        {
          id: 'w2',
          label: 'Three Materials You Want Underfoot and In Hand',
          prompt: 'Choose three concrete materials (cedar, clay tile, brushed brass, warm plaster, wool, stone) and note why they appeal to you.',
        },
        {
          id: 'w3',
          label: 'One Quiet Corner & One Shared Space',
          prompt: 'Describe where you would retreat alone on a rainy evening, and where friends or family would naturally gather.',
        },
        {
          id: 'w4',
          label: 'What You Would Deliberately Leave Out',
          prompt: 'Name one common "dream house" feature you do NOT want, and what practical comfort you would build instead.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Small Footprint, Wide Windows, Big Table',
        text: 'My dream house is not a huge mansion with rooms nobody ever enters. I would much rather live in a bright, practical single-story house tucked near a park or hillside. High ceilings and wide south-facing windows would matter far more to me than extra bedrooms. I love natural daylight, so pale linen curtains and warm wooden floors would run through the main rooms.\n\nThe heart of the house would be a spacious kitchen with a sturdy wooden table where six or eight people can gather around easily. Right off the back, I would build a covered wooden porch for drinking coffee on cool mornings and watching summer rain. I would also include a simple mudroom near the front door for shoes and coats, keeping the rest of the home calm and clutter-free. Everything would feel easy to clean, warm underfoot, and ready for real daily life.',
        craftNote: 'Uses accessible everyday language to define a clear design philosophy (modest size, strong daylight, practical hosting) with concrete room choices.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'A House Built to Age Without Fuss',
        text: 'Whenever people ask about my ideal home, I notice I always start with the materials rather than the number of rooms. I cannot relax in glossy white spaces where a single coffee ring looks like a crime. My ideal house would be built from things that age gracefully: weathered cedar siding outside, matte stone counters in the kitchen, and pine floorboards that eventually collect a quiet map of scratches.\n\nInside, I would balance one open, lively room with a few sheltered corners. The kitchen and dining room would share a single sun-filled space so whoever is cooking never feels cut off from conversation. Upstairs, a narrow study lined with built-in bookshelves would hold a sunlit nook just wide enough to curl up with a book when rain drums on the roof. Outside, instead of a fussy lawn requiring constant mowing, I would plant rosemary, fig trees, and stepping stones leading to a small workbench. It would be a house made for muddy boots, long dinners, and unhurried afternoons.',
        craftNote: 'Contrasts showroom gloss with materials that age gracefully, pairing lively shared space with a sheltered solo retreat.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'Air, Timber, and a Courtyard in the Middle',
        text: 'The house I keep sketching in the margins of notebooks is neither grand nor strictly minimalist. It sits low on a sloped lot, arranged in a quiet U-shape around a small gravel courtyard with one Japanese maple at its center. Because every major room faces inward toward that tree as well as outward toward the garden, light and weather move through the house from morning to dusk. In July, sliding wooden doors pull back into the walls to invite a cross-breeze smelling faintly of damp moss and cedar.\n\nAt the entryway, a wide stone landing drops two inches below the oak floors, holding umbrellas, garden shears, and walking shoes without letting clutter spill inside. The kitchen counter runs long beneath a strip of clear windows framed at shoulder height so washing dishes lets you watch birds dart through the hedges. There would be no formal dining room saved for holidays - only one heavy, scarred walnut table beneath a low paper lantern, equally suited to weekday notebooks and loud Sunday stews. Above all, the house would feel quiet in the way good craft feels quiet: sturdy hinges, doors that close with a soft weight, and rooms scaled so nothing has to shout to feel alive.',
        craftNote: 'Controls spatial architecture with unusual precision (U-shaped courtyard, sunken entry landing, shoulder-height windows) and closes on tactile craftsmanship.',
      },
    ],
  },

  'c05-006': {
    id: 'c05-006',
    intro: 'Places hold memory stubbornly long after events end. You do not have to share private details; focus on how a street corner, station, or doorway feels in your body now when you pass near it.',
    jaIntro: '出来事が終わったあとも、場所には記憶が静かに残り続けます。詳しい事情まで書く必要はありません。そこへ近づいたときに感じる空気や心の距離に目を向けてみましょう。',
    styles: ['Reflective', 'Personal', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Detours & Physical Distance',
          jaTheme: '回り道と物理的な距離',
          items: [
            {
              term: 'steer clear of',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Intentionally stay away from a place or situation you prefer not to face.',
              example: 'Even years later, I still steer clear of the coffee shop across from my old office.',
            },
            {
              term: 'take the long way',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Choose a longer route specifically to bypass an uncomfortable spot.',
              example: 'I automatically take the long way home through the park rather than cutting past the hospital.',
            },
            {
              term: 'detour',
              pos: 'noun',
              depth: 'core',
              meaning: 'An indirect path taken around an obstacle or unwanted stretch of road.',
              example: 'My five-minute detour has become such a habit that I barely think about it anymore.',
            },
            {
              term: 'set foot in',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Enter a place, often used in the negative to show strong reluctance.',
              example: 'I have not set foot in that train station since the winter I moved away.',
            },
            {
              term: 'keep your distance',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Stay comfortably far away from something that unsettles you.',
              example: 'Keeping my distance from that stretch of riverfront simply makes ordinary days easier.',
            },
          ],
        },
        {
          theme: 'How Places Carry Memory',
          jaTheme: '場所にしみ込んだ記憶の気配',
          items: [
            {
              term: 'bring rushing back',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Cause old feelings or scenes to return suddenly and vividly.',
              example: 'One glimpse of those blue glass doors brings an exhausting autumn rushing back.',
            },
            {
              term: 'lingering',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Remaining faintly present long after the original moment has passed.',
              example: 'The room is sunny enough now, yet a lingering heaviness sits in the hallway for me.',
            },
            {
              term: 'heavy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Emotionally weighed down, somber, or tiring to be around.',
              example: 'Even on a bright Saturday, that intersection feels oddly heavy to cross.',
            },
            {
              term: 'frozen in time',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Seeming unchanged inside memory even though years have passed.',
              example: 'In my head, that waiting room stays frozen in time under pale November rain.',
            },
            {
              term: 'unsettled',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Mildly uneasy, off-balance, or restless without full panic.',
              example: 'Passing the sign does not ruin my day, though it leaves me briefly unsettled.',
            },
          ],
        },
        {
          theme: 'Time, Softening & Reclaiming',
          jaTheme: '時間の経過と向き合い方',
          items: [
            {
              term: 'soften',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Lose sharp emotional sting gradually as time goes by.',
              example: 'The sharpest edge has softened over the years, even if the habit of avoiding it remains.',
            },
            {
              term: 'ordinary again',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Returning to an everyday, neutral status free of heavy associations.',
              example: 'Someday I might walk down that block just to let it feel ordinary again.',
            },
            {
              term: 'reclaim',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Take a place back into your present life by attaching newer, calmer memories to it.',
              example: 'Having lunch there with an old friend finally helped me reclaim the neighborhood.',
            },
            {
              term: 'make peace with',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Accept a difficult memory calmly without fighting or erasing it.',
              example: 'I have mostly made peace with what happened, though I still prefer another route.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On the map it is just [ordinary place], yet for me it still carries [emotional weight].',
          note: 'Captures the quiet gap between an objective place and private memory.',
        },
        {
          frame: 'Without really deciding to, I find myself [small detour habit] whenever I get close.',
          note: 'Shows avoidance through physical movement rather than melodrama.',
        },
      ],
      distinctions: [
        {
          pair: 'avoid vs. dread',
          difference: 'Avoid describes a practical choice or habit of staying away; dread implies intense, anxious fear before encountering something.',
        },
        {
          pair: 'bittersweet vs. heavy',
          difference: 'Bittersweet blends fondness and sadness together; heavy conveys somber weight or exhaustion without much sweetness.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'The Place on an Ordinary Map',
          prompt: 'Describe the spot neutrally as a stranger would see it (a café, subway exit, park bench, mall entrance), keeping private backstory off the page if you prefer.',
        },
        {
          id: 'w2',
          label: 'The Quiet Detour',
          prompt: 'How do you actually navigate around it now (crossing the street, choosing another stop, changing errands)?',
        },
        {
          id: 'w3',
          label: 'One Sensory Trigger',
          prompt: 'What single detail of that place (fluorescent light, smell of coffee, a tile floor, traffic chime) still holds the old mood?',
        },
        {
          id: 'w4',
          label: 'Where Things Stand Today',
          prompt: 'Has the feeling softened over time, or do you imagine walking back through it someday to let it become ordinary again?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Two Extra Blocks Around the South Exit',
        text: 'There is a quiet café near the south exit of my city\'s main train station that I have not set foot in for three years. To anyone else, it is a perfectly pleasant place with wooden booths, warm lighting, and decent pastries. During a difficult stretch of my life, though, I spent several tense afternoons waiting there for phone calls I did not want to receive.\n\nNow, whenever I arrive at that station, I automatically take the north stairs and walk two extra blocks instead. My small detour has become so automatic that I barely notice making it. The memory has softened quite a bit, and I no longer feel upset if I catch sight of its green awning from across the avenue. Still, keeping my distance feels like a simple, gentle kindness to myself on ordinary days.',
        craftNote: 'Maintains complete privacy and dignity while grounding avoidance in a clear everyday habit (choosing the north stairs).',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'The Fluorescent Hallway Near Gate B',
        text: 'On the map, the ground-floor cafeteria inside our city\'s central hospital is just a bright, tidy room serving decent vegetable soup and strong drip coffee. For me, however, the smell of floor polish mixed with toasted bread near its automatic doors still brings an exhausting winter rushing back. Everything from that month remains oddly frozen in time: the pale mint tiles, the slow hum of the vending machines, the strange hush of people carrying paper trays at two in the morning.\n\nEven when I walk past the building on sunny errands now, I cross to the opposite sidewalk where the sycamore trees block the glass facade. It is not dramatic fear - just a lingering heaviness that makes my shoulders tighten for half a block. Once, a friend suggested meeting at the bakery next door, and I steered us three streets west instead. Maybe in another year I will walk past without crossing over, letting those glass doors become ordinary again.',
        craftNote: 'Captures how neutral institutional details (mint tiles, vending machine hum, floor polish) absorb emotional weight without needing to narrate the private crisis.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Stretch of River Path I Skip',
        text: 'Most of the river trail near my neighborhood belongs to uncomplicated mornings: runners passing in thin mist, rowers cutting neat lines through flat water, herons standing motionless beside the reeds. Only one quarter-mile section - between the red footbridge and the old boathouse - still feels slightly off-limits to me. Years ago, a long friendship ended quietly on one of the benches overlooking that bend, with polite sentences and no raised voices at all.\n\nWhat surprises me is how stubbornly geography remembers what the mind has already sorted out. I have made peace with the ending, and I no longer replay the conversation. Yet whenever my weekend walk approaches the red bridge, my pace slows and I turn up the gravel stairs toward the street instead. From the road above, the water looks clean and indifferent, carrying fallen leaves past the benches as if nothing ever happened there. Part of me knows I could reclaim that stretch in ten minutes simply by walking straight through it on a bright Tuesday. Another part respects the quiet boundary for now, recognizing that even healed chapters sometimes keep a small corner of the map to themselves.',
        craftNote: 'Distinguishes emotional healing from spatial memory with quiet elegance, contrasting the indifferent river with the body\'s subtle detour.',
      },
    ],
  },

  // =========================================================================
  // t07-b: Everyday Spaces, Nature & Changing Landscapes (5 prompts)
  // =========================================================================

  'c04-018': {
    id: 'c04-018',
    intro: 'Beauty is easiest to flatten with big adjectives like "amazing" or "unforgettable." Instead, show the exact light, scale, weather, or stillness that made you stop walking.',
    jaIntro: '美しさは「素晴らしい」といった大きな形容詞だけでは薄れてしまいます。思わず足を止めた瞬間の光の角度や静けさ、風の冷たさから描いてみましょう。',
    styles: ['Descriptive', 'Personal', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Horizon, Light & Landscape Scale',
          jaTheme: '広がり・光・風景のスケール',
          items: [
            {
              term: 'sweeping view',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A wide, uninterrupted panorama stretching far across land or water.',
              example: 'Rounding the stone bend opened a sweeping view of green valleys dropping toward the sea.',
            },
            {
              term: 'mist',
              pos: 'noun',
              depth: 'core',
              meaning: 'Thin, low cloud drifting gently over water, fields, or hillsides.',
              example: 'Pale mist clung to the cedar ridges long after the valley road warmed up.',
            },
            {
              term: 'shimmer',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Shine softly with small, moving ripples of reflected light.',
              example: 'Near sunset, the calm bay began to shimmer like hammered tin.',
            },
            {
              term: 'dusk',
              pos: 'noun',
              depth: 'core',
              meaning: 'The brief dim twilight right after the sun dips below the horizon.',
              example: 'The cliffs looked ordinary at noon, yet at dusk they turned deep violet.',
            },
            {
              term: 'vast',
              pos: 'adj',
              depth: 'core',
              meaning: 'Immensely wide or deep, making human scale feel suddenly small.',
              example: 'Standing on the salt flats under a vast sky quieted every small worry in my head.',
            },
          ],
        },
        {
          theme: 'Stillness & Physical Awe',
          jaTheme: '静けさと息をのむ体感',
          items: [
            {
              term: 'take your breath away',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Stop you abruptly with sudden, striking beauty or scale.',
              example: 'The first clear view of the glacier lake genuinely took my breath away.',
            },
            {
              term: 'hushed',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Noticeably quiet, as if the place itself invites lower voices.',
              example: 'Even a crowd of thirty hikers fell into a hushed whisper at the canyon rim.',
            },
            {
              term: 'stop short',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Halt mid-step in sudden surprise or admiration.',
              example: 'We turned down the narrow alley and stopped short at the sight of the harbor below.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Calm and unpressured, inviting slow looking rather than rushed photos.',
              example: 'I want to return someday for an unhurried week instead of a rushed afternoon.',
            },
          ],
        },
        {
          theme: 'Memory & The Pull to Return',
          jaTheme: '記憶に残る余韻と再訪への思い',
          items: [
            {
              term: 'etched in memory',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Preserved vividly in mind long after the trip ends.',
              example: 'The cold wind and bright turquoise water remain etched in memory five years later.',
            },
            {
              term: 'fall short',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Fail to capture the real depth, scale, or mood of an experience.',
              example: 'Every photo on my phone fell short of how huge the valley actually felt.',
            },
            {
              term: 'linger',
              pos: 'verb',
              depth: 'core',
              meaning: 'Stay longer than planned because a moment feels worth holding onto.',
              example: 'We lingered on the wooden pier until the first harbor lights flickered on.',
            },
            {
              term: 'pull back toward',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Feel a quiet emotional draw to visit a place once more.',
              example: 'Something about that quiet northern coastline keeps pulling me back toward it.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'My photos of [place] always fall short because they cannot show [sound, temperature, or scale].',
          note: 'Explains real presence by naming what a camera misses.',
        },
        {
          frame: 'When I go back someday, I want to skip [rushed tourist habit] and simply [slow sensory plan].',
          note: 'Bridges the memory of beauty smoothly into the desire to return.',
        },
      ],
      distinctions: [
        {
          pair: 'pretty vs. breathtaking',
          difference: 'Pretty fits charming, pleasing scenes like a flower garden or village lane; breathtaking suggests dramatic scale or beauty that momentarily stops you.',
        },
        {
          pair: 'stunning vs. serene',
          difference: 'Stunning highlights visual drama and immediate impact; serene emphasizes deep calm, clarity, and emotional stillness.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'The Exact Moment You Stopped',
          prompt: 'Pin down the hour, weather, and angle of light when this place struck you (not a general daytime summary).',
        },
        {
          id: 'w2',
          label: 'What the Camera Missed',
          prompt: 'List two non-visual details (wind temperature, scent of pine or salt, silence, underfoot stone or snow) that photos failed to capture.',
        },
        {
          id: 'w3',
          label: 'One Quiet Contrast',
          prompt: 'What small detail stood beside the grand view (a solitary fishing boat, a chipped bench, a thermos of tea, crows overhead)?',
        },
        {
          id: 'w4',
          label: 'Why You Would Go Back',
          prompt: 'If you returned to this place (or a different favorite spot), what would you do more slowly the second time?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Early Morning Above the Valley Lake',
        text: 'The most beautiful place I have ever seen is a quiet mountain lake in Nagano that my cousin took me to one October morning. We woke up before sunrise and drove up a winding road while thin mist still hung low over the pines. When we stepped out at the overlook, the air was cold enough to make our breath visible, and the lake below looked completely still, reflecting the orange and yellow trees along the far bank.\n\nNo photograph I took came close to capturing that quiet. Only a few birds called from the woods, and the whole valley felt hushed and fresh. We stayed for barely an hour because we had a train to catch, which is the main reason I want to visit again. Next time, I would bring a warm coat, walk the full trail around the shoreline, and sit on the wooden dock until the afternoon light changed the water completely.',
        craftNote: 'Relies on crisp, accessible words (mist, cold air, reflections, wooden dock) instead of vague superlatives, and gives a clear personal reason to return.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Where Chalk Cliffs Meet Cold Water',
        text: 'A few summers ago, I took a local bus out to the southern coast of England and walked along the white chalk cliffs of Seven Sisters right as an afternoon storm cleared. Stepping over the grassy ridge, I stopped short. Below me, pale limestone dropped straight into chalk-blue water streaked with turquoise, while the wind flattened the wild grass in long silver waves across the hillside. Every few minutes, clouds broke open and sent fast bands of sunlight racing across the channel.\n\nWhat stayed etched in memory was not only the sweeping view, but the strange mix of wild wind and open stillness. Salt spray stung my face, gulls hung almost motionless in the updrafts, and the trail ahead looked empty for miles. My photos fell short the moment I scrolled through them on the train back; they showed bright colors yet none of the force of that air. I would love to go back in early spring, pack bread and apples, and linger until dusk turns the cliffs pale gray.',
        craftNote: 'Pairs vivid motion (wind flattening grass, bands of sunlight racing) with tactile force (salt spray, updrafts) to explain why a still photograph could not hold the scene.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Dusk on the Inland Sea',
        text: 'Beauty has a way of ambushing you when you are slightly tired and not looking for a postcard. Mine arrived on a slow ferry crossing Japan\'s Seto Inland Sea in late November. For the first hour, the water was flat steel under low cloud, dotted with small forested islands and rusty cargo ships moving without haste. Most passengers stayed indoors beside the vending machines, leaving the upper deck to the wind and a pair of fishermen sharing tangerines.\n\nTen minutes before we docked, the cloud deck split along the western horizon. Suddenly the sea stopped looking gray and turned into hammered bronze, every small wake catching the low sun as islands stepped back into layered blue silhouettes. Nobody spoke. Even the diesel thrum of the engine seemed to recede beneath that enormous quiet. I still think about going back to one of those outer islands - not to chase the exact same sunset, which never repeats on command, but to wake early in a wooden guesthouse, walk down to the stone jetty while the tide is low, and watch ordinary light assemble itself over water again.',
        craftNote: 'Builds patiently from an unremarkable gray ferry crossing so the sudden break of bronze light feels earned, closing on mature restraint rather than nostalgia.',
      },
    ],
  },

  'c05-007': {
    id: 'c05-007',
    intro: 'The places we return to week after week rarely win design awards. Look closely at the regulars, the chairs you prefer, and the small comfort that draws you back through the door.',
    jaIntro: '何度も通ってしまう場所は、必ずしも派手な名所とは限りません。常連客の気配やつい選んでしまう席、また足が向く小さな理由に目を向けてみましょう。',
    styles: ['Descriptive', 'Conversational', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Familiarity & Regular Habits',
          jaTheme: '行きつけの安心感と習慣',
          items: [
            {
              term: 'regular',
              pos: 'noun',
              depth: 'core',
              meaning: 'A customer or visitor who comes to a place often enough to be recognized.',
              example: 'I have gone to that bakery every Friday for a year, so I finally count as a regular.',
            },
            {
              term: 'usual spot',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The particular table, bench, or corner you naturally gravitate toward.',
              example: 'If my usual spot near the radiator is taken, the morning feels slightly off.',
            },
            {
              term: 'drop by',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Visit casually for a brief time without needing a big plan.',
              example: 'I drop by the used bookstore whenever I have twenty spare minutes between errands.',
            },
            {
              term: 'tucked away',
              pos: 'adj',
              depth: 'core',
              meaning: 'Set quietly off a main street where hurried walkers might miss it.',
              example: 'The tea shop is tucked away down a brick alley behind the movie theater.',
            },
          ],
        },
        {
          theme: 'Atmosphere & Sensory Grounding',
          jaTheme: '空気感と五感の細部',
          items: [
            {
              term: 'clink of cups',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The soft ceramic ringing of mugs and saucers being set down or stacked.',
              example: 'The gentle clink of cups and low radio jazz make it easier to focus than total silence.',
            },
            {
              term: 'mellow',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Warm, relaxed, and free of harsh glare, rush, or noise.',
              example: 'Late afternoon brings a mellow mood to the park benches beside the pond.',
            },
            {
              term: 'scuffed',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Lightly marked from years of elbows, bags, and everyday use.',
              example: 'Its scuffed oak counter feels far more welcoming than polished marble.',
            },
            {
              term: 'steady hum',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A gentle, continuous background sound of voices or machinery.',
              example: 'The steady hum of the espresso machine gives the small room a comforting pulse.',
            },
            {
              term: 'unpretentious',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Simple, honest, and welcoming without trying to impress or feel exclusive.',
              example: 'What keeps me loyal is how unpretentious the whole place feels.',
            },
          ],
        },
        {
          theme: 'Why We Return',
          jaTheme: '何度でも足が向く理由',
          items: [
            {
              term: 'reset',
              pos: 'verb',
              depth: 'core',
              meaning: 'Clear mental fatigue and restore calm focus.',
              example: 'Half an hour under those tall elms resets my mood after a frustrating morning.',
            },
            {
              term: 'people-watch',
              pos: 'verb',
              depth: 'core',
              meaning: 'Sit casually observing passersby and everyday scenes unfold.',
              example: 'The window bar is ideal for sipping iced tea and people-watching on warm Saturdays.',
            },
            {
              term: 'no rush',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An atmosphere where nobody hurries you to leave or move faster.',
              example: 'Unlike busy chain cafes, there is no rush to clear your table the minute your cup empties.',
            },
            {
              term: 'reliable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Consistently steady and dependable every time you return.',
              example: 'In a city where shops vanish overnight, a reliable neighborhood spot feels priceless.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'You would walk right past [place] if you did not know to look for [small sign or clue].',
          note: 'Creates instant intimacy and curiosity in an opening sentence.',
        },
        {
          frame: 'People come for [obvious product or feature], yet what really keeps me coming back is [quieter quality].',
          note: 'Moves cleanly past surface description to real emotional loyalty.',
        },
      ],
      distinctions: [
        {
          pair: 'trendy vs. timeless',
          difference: 'Trendy means fashionable right now and often short-lived; timeless describes an unhurried appeal that feels natural year after year.',
        },
        {
          pair: 'crowded vs. lively',
          difference: 'Crowded suggests uncomfortable tightness and waiting; lively conveys pleasant human buzz and warmth with room to breathe.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'The Doorway & First Impression',
          prompt: 'What greets you in the first five seconds when you step into (or arrive at) this favorite spot?',
        },
        {
          id: 'w2',
          label: 'Your Usual Seat or Path',
          prompt: 'Where do you always sit, stand, or walk here, and what small view or sound makes that exact spot yours?',
        },
        {
          id: 'w3',
          label: 'The Cast of Regulars',
          prompt: 'Describe one or two recurring details about the staff, visitors, or neighborhood rhythm you see there.',
        },
        {
          id: 'w4',
          label: 'What It Gives Your Week',
          prompt: 'Beyond coffee, shade, or shopping, what quiet mental reset does returning here provide?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'The Second Bench Past the Duck Pond',
        text: 'Two or three times a week, I walk over to a small neighborhood park ten minutes from my apartment. It is nothing famous - just a loop of gravel paths, tall oak trees, a narrow pond, and a handful of green wooden benches. My usual spot is the second bench past the little stone bridge, where an overhanging branch blocks the afternoon glare.\n\nWhat keeps me coming back is how reliably calm it feels. Older neighbors walk laps together at a gentle pace, toddlers chase pigeons near the grass, and nobody seems in a hurry. I bring a notebook or simply sit without my phone for twenty minutes to reset my head after work. Even when my week feels messy, watching wind ripple across the pond makes ordinary worries shrink back down to size.',
        craftNote: 'Turns a modest local park into a clear portrait through one chosen bench, recurring walkers, and an honest reason for returning.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'Corner Table at Marigold Roasters',
        text: 'You would walk right past Marigold Roasters if you did not catch the dark, nutty smell drifting out of its propped-open door. Tucked away beneath a dry cleaner\'s sign, the shop holds only six scuffed wooden tables and a narrow window counter facing the bus stop. The floorboards dip slightly near the register, and the menu is still lettered by hand on an aging chalkboard.\n\nPeople drop by for the strong pour-over coffee and warm cardamom buns, yet what really makes me a regular is the unpretentious pace. The owner never rushes anyone out, even when someone stretches one mug across two chapters of a paperback. On Sunday mornings, the steady hum of the grinder blends with the clink of ceramic cups and low conversations from two retirees working through a crossword puzzle. In a neighborhood where sleek cafes open and vanish every six months, stepping into a room that asks nothing more than to let you breathe for an hour feels like quiet luxury.',
        craftNote: 'Contrasts the shop\'s worn, unpretentious details with fast-changing neighborhood trends, capturing sound and warmth naturally.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'Aisle Three at the Used Bookshop',
        text: 'Half a block off the noisy commuter avenue sits a narrow secondhand bookshop whose glass window has yellowed slightly at the corners. Pushing the heavy door trips a brass bell that rings one flat, cheerful note. Inside, the air smells faintly of dry paper, cedar shelving, and raincoats drying near the umbrella stand. Everything stands a little crooked: stacks of travel paperbacks lean beside old cookbooks, and handwritten cardboard dividers mark sections like "Natural History" and "Oddities."\n\nI return at least twice a month, rarely looking for a specific title. What draws me back is the particular hush of a room where nobody is trying to sell you anything urgently. The clerk behind the desk reads behind wire-rimmed glasses, looking up only to nod or answer a question in a calm voice. For thirty minutes, my eyes shift from backlit screens to matte spines and penciled margin notes left by strangers thirty years ago. Stepping back onto the loud avenue with one soft-covered book in my tote bag always feels like re-entering the afternoon from a gentler angle.',
        craftNote: 'Uses layered sensory specifics (a flat brass bell, dry paper and cedar, matte spines) to capture the psychological shift a quiet third place offers.',
      },
    ],
  },

  'c05-012': {
    id: 'c05-012',
    intro: 'Writing well about nature does not require a wilderness expedition. A single shifting season, a tidal shoreline, or five minutes under moving trees can reveal more than a grand speech about "the environment."',
    jaIntro: '自然について書くのに、秘境への大冒険は必要ありません。季節の移ろいの一瞬や潮の満ち引き、木陰を揺らす風など、身近で確かな体験に目を向けてみましょう。',
    styles: ['Descriptive', 'Reflective', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Living Textures & Elements',
          jaTheme: '自然の手触りと要素',
          items: [
            {
              term: 'canopy',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The high overhead layer of tree branches and leaves filtering sunlight.',
              example: 'Sunlight broke through the green maple canopy in moving coins across the trail.',
            },
            {
              term: 'mossy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Covered with soft, damp green moss along rocks, bark, or stone steps.',
              example: 'After three days of rain, every mossy boulder beside the creek looked intensely green.',
            },
            {
              term: 'rustle',
              pos: 'verb',
              depth: 'core',
              meaning: 'Make a soft, dry whispering sound as wind stirs leaves or tall grass.',
              example: 'Bamboo stalks rustled overhead long before I felt the breeze on my face.',
            },
            {
              term: 'tide',
              pos: 'noun',
              depth: 'core',
              meaning: 'The regular rise and fall of ocean water along a shore.',
              example: 'At low tide, wet sand reflected the pale clouds like a dull mirror.',
            },
            {
              term: 'damp earth',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Moist, rich soil releasing a fresh scent after dew or rain.',
              example: 'Turning a spade in spring releases that sharp, clean smell of damp earth.',
            },
          ],
        },
        {
          theme: 'Seasons & Subtle Cycles',
          jaTheme: '季節の移ろいと循環',
          items: [
            {
              term: 'thaw',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Warm gradually so frost, snow, or frozen soil begins to soften and melt.',
              example: 'In late March, the shady edges of the trail finally start to thaw around noon.',
            },
            {
              term: 'first frost',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The initial freezing night of autumn that dusts grass and rooftops white.',
              example: 'After the first frost, the persimmons along the fence turn noticeably sweeter.',
            },
            {
              term: 'turn golden',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Shift gradually into warm yellow-amber tones in autumn or late light.',
              example: 'Within two weeks of October, the ginkgo avenue turns golden from end to end.',
            },
            {
              term: 'unfold',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Open or develop steadily without haste, as leaves or seasons do.',
              example: 'Spring rarely arrives in one day; it unfolds slowly in swollen buds and longer dusk.',
            },
          ],
        },
        {
          theme: 'Attention & Human Scale',
          jaTheme: '観察眼と人の小ささ',
          items: [
            {
              term: 'grounding',
              pos: 'adj',
              depth: 'core',
              meaning: 'Bringing calm stability and clear focus back to a restless mind.',
              example: 'Watching water move patiently around river stones is deeply grounding.',
            },
            {
              term: 'step outside yourself',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Momentarily forget personal worries by attending to something larger.',
              example: 'Listening to ocean surf at night helps me step outside myself faster than anything else.',
            },
            {
              term: 'indifferent',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Continuing calmly on its own rhythm without concern for human schedules.',
              example: 'There is strange relief in how indifferent a pine forest is to my inbox.',
            },
            {
              term: 'pay close attention',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Notice fine shifts in color, sound, or movement with quiet patience.',
              example: 'Walking the exact same trail every week teaches you to pay close attention to small changes.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'What I love most about [natural detail or season] is how quietly it [action or shift].',
          note: 'Focuses attention on living motion rather than static scenery.',
        },
        {
          frame: 'Out there, human urgency shrinks beside [natural scale or rhythm].',
          note: 'Links outer landscape smoothly to inner mental relief.',
        },
      ],
      distinctions: [
        {
          pair: 'quiet vs. hushed',
          difference: 'Quiet simply indicates low noise; hushed implies a gentle, reverent stillness where every small sound (a twig snap, a distant bird) stands out sharply.',
        },
        {
          pair: 'wild vs. untouched',
          difference: 'Wild describes untamed energy and unpredictability (wind, waves, dense woods); untouched implies no visible sign of human roads, structures, or intervention.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Narrow the Frame',
          prompt: 'Instead of "all of nature," choose one specific phenomenon (autumn trees, ocean tide, rain in a wooded park, cold dawn air, birdsong after snow).',
        },
        {
          id: 'w2',
          label: 'Three Concrete Textures or Motions',
          prompt: 'Jot three specific physical details you can see, hear, smell, or touch inside that natural moment.',
        },
        {
          id: 'w3',
          label: 'What Shifts Inside You',
          prompt: 'When you spend twenty minutes with this part of the natural world, what changes in your thoughts or sense of time?',
        },
        {
          id: 'w4',
          label: 'One Living Verb to Open With',
          prompt: 'Start your draft with an active natural detail in motion (water receding, frost melting, leaves turning) rather than "I love nature because..."',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'The Quiet Week After the First Frost',
        text: 'What I love most about nature is the short stretch of late autumn right after the first frost. In the morning, the grass in the park looks pale and stiff, and the air feels crisp enough to sting my ears when I step outside. By ten o\'clock, low sunlight warms the path, releasing a faint smell of damp earth and fallen leaves.\n\nDuring those two weeks, the ginkgo and maple trees turn golden and rust-red almost overnight. When a breeze moves through the canopy, dry leaves rustle and drift across the trail like slow rain. I like walking without headphones on those mornings so I can hear gravel crunching underfoot and crows calling from the bare branches. Even a short twenty-minute walk under cold blue sky feels grounding, reminding me that seasons keep turning steadily no matter how busy my desk looks.',
        craftNote: 'Narrows "nature" to one vivid two-week seasonal window and uses clean sensory cues (stiff frost, crisp air, crunching gravel) throughout.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Lessons From an Indifferent Tide',
        text: 'Growing up far from the coast, I used to think the ocean was mostly about summer beaches and bright blue postcards. It was only after moving within an hour of a rocky bay that I fell in love with the tide itself - especially on cool, gray weekdays when nobody is swimming. Watching the water draw back over dark boulders reveals an entire hidden world of wet seaweed, barnacles, and tiny clear pools left behind in stone hollows.\n\nWhat matters to me about the shoreline is how completely indifferent it is to human deadlines. Whether I have had a productive week or a messy one, the tide slips out and returns on its own exact clock, smoothing footprints off the sand twice a day. Sitting on a flat rock with salt wind tugging at my jacket collar, I feel my attention widen outward. Stepping outside myself for half an hour beside moving water does not solve any practical task waiting at home, yet it gives every worry back its proper size.',
        craftNote: 'Focuses on a specific dynamic process (the tide on gray weekdays) rather than generic scenery, drawing a thoughtful emotional connection to natural indifference.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Rain Under Cedar Branches',
        text: 'People tend to praise forests on clear mornings when sunlight slants photogenically through the trunks, yet my favorite version of the woods arrives in steady rain. Under a dense cedar canopy, a downpour changes texture before it ever reaches the ground. High overhead, thousands of needles catch the first force of the storm and break it into a soft, continuous hiss, punctuated only by heavy single drops falling from ferns onto wet leaf litter.\n\nIn weather like that, color behaves differently. Bark darkens nearly to black, mossy stones brighten to an almost startling green, and every surface smells sharper - crushed pine, wet clay, and old fallen timber slowly returning to soil. Walking a muddy trail with my hood pulled forward, I notice how quickly mental chatter thins out when every step requires actual attention to roots and slick stone. The woods offer neither sympathy nor advice; they simply continue their slow, wet work of growing and decaying, inviting me for an hour to stop managing time and just stand inside it.',
        craftNote: 'Celebrates overlooked weather (steady forest rain) with acute acoustic and color observation, closing with quiet philosophical precision.',
      },
    ],
  },

  'x06-001': {
    id: 'x06-001',
    intro: 'Every train car, waiting gate, or public library table runs on an invisible script. Watch how strangers trade space, silence, and brief glances without ever saying a word.',
    jaIntro: '通勤電車や空港の搭乗口、図書館の大テーブルには、誰も口にしない暗黙のルールがあります。見知らぬ人同士が距離や沈黙を保ち合う細かな所作を観察してみましょう。',
    styles: ['Descriptive', 'Reflective', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Spatial Choreography & Boundaries',
          jaTheme: '空間の距離感と暗黙の所作',
          items: [
            {
              term: 'unspoken agreement',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A shared rule of behavior everyone follows silently without discussing it.',
              example: 'In the morning car, there is an unspoken agreement to keep phone screens dimmed and voices low.',
            },
            {
              term: 'make room',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Shift your bag or shoulders slightly so a stranger can sit or pass comfortably.',
              example: 'Without looking up from her book, she slid her backpack onto her lap to make room.',
            },
            {
              term: 'personal bubble',
              pos: 'noun',
              depth: 'core',
              meaning: 'The invisible circle of physical space people prefer to keep around their bodies.',
              example: 'At rush hour, everyone shrinks their personal bubble to a few inches of careful stillness.',
            },
            {
              term: 'angle away',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Turn your shoulders or gaze slightly aside to grant another person privacy.',
              example: 'Seated across a narrow library table, strangers instinctively angle away while reading.',
            },
            {
              term: 'give (someone) space',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Keep polite distance so a nearby person feels unhurried and unwatched.',
              example: 'Even at a crowded airport counter, travelers try to give each other space when repacking bags.',
            },
          ],
        },
        {
          theme: 'Shared Acoustics & Public Movement',
          jaTheme: '公共空間の音と人の流れ',
          items: [
            {
              term: 'ebb and flow',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Rise, crowd together, and thin out in steady recurring waves.',
              example: 'Footsteps ebb and flow across the concourse every time a regional train pulls in.',
            },
            {
              term: 'fluorescent glare',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Bright, flat overhead light typical of stations, gates, and late-night counters.',
              example: 'Under the fluorescent glare of Gate 14, everyone looked slightly tired and remarkably patient.',
            },
            {
              term: 'murmur',
              pos: 'noun',
              depth: 'core',
              meaning: 'A low, continuous blend of quiet voices with no single word standing out.',
              example: 'The room held a soft murmur broken only by the turn of newspaper pages.',
            },
            {
              term: 'shuffle',
              pos: 'verb',
              depth: 'core',
              meaning: 'Move feet or papers lightly in small adjustments while waiting or settling in.',
              example: 'Coats rustled and commuters shuffled inward a half-step before the chime sounded.',
            },
          ],
        },
        {
          theme: 'Solitude Alongside Strangers',
          jaTheme: '他者のそばにある静かな孤独',
          items: [
            {
              term: 'alone together',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Sharing a physical space peacefully with others while staying inside your own thoughts.',
              example: 'A quiet public library is the finest place on earth to be alone together.',
            },
            {
              term: 'quiet civility',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Understated mutual respect shown through tiny, practical courtesies.',
              example: 'Holding a swinging station door for three strangers behind you is small, quiet civility.',
            },
            {
              term: 'fleeting',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Lasting only a moment before disappearing into the crowd.',
              example: 'We shared one fleeting smile when the overhead loudspeaker crackled mid-sentence.',
            },
            {
              term: 'blend in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Move smoothly within the rhythm of a crowd without drawing attention.',
              example: 'Slipping onto a corner stool at the midnight noodle bar makes it easy to blend in.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Nobody speaks, yet a dozen small adjustments keep the space running: [gesture 1], [gesture 2], and [gesture 3].',
          note: 'Illustrates unspoken choreography through concrete micro-actions.',
        },
        {
          frame: 'Between [arrival cue] and [departure cue], strangers share [brief collective rhythm].',
          note: 'Frames a transit space as a temporary, self-organizing community.',
        },
      ],
      distinctions: [
        {
          pair: 'polite vs. considerate',
          difference: 'Polite refers to following formal manners or phrases ("excuse me"); considerate means anticipating someone else\'s physical comfort before they have to ask.',
        },
        {
          pair: 'crowded vs. packed',
          difference: 'Crowded means filled with many people leaving limited room; packed means pressed tightly shoulder to shoulder with almost no spare space.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Choose One Exact Shared Space & Hour',
          prompt: 'Name your specific setting and time (e.g., 7:45 a.m. commuter train, 5:30 a.m. airport gate, rainy afternoon library table, late-night diner counter).',
        },
        {
          id: 'w2',
          label: 'Three Unspoken Physical Rules',
          prompt: 'List three micro-adjustments people make there without talking (pulling bags onto laps, leaving an empty seat buffer, checking phones instead of staring, stepping aside by doors).',
        },
        {
          id: 'w3',
          label: 'One Small Moment of Quiet Civility',
          prompt: 'Recall or imagine one tiny gesture between strangers that keeps the space humane (a held door, a slid napkin dispenser, a shared look when an announcement glitches).',
        },
        {
          id: 'w4',
          label: 'What Being "Alone Together" Feels Like Here',
          prompt: 'Does sharing this space with strangers feel tiring, oddly comforting, or quietly theatrical to you?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'The 7:40 Morning Train',
        text: 'Every weekday morning, the 7:40 commuter train runs on an unspoken agreement that nobody ever has to explain. As the doors slide open, passengers waiting on the platform split cleanly to either side so people inside can step off first. Once aboard, backpacks swing immediately from shoulders down to hands or chests, shrinking everyone\'s personal bubble by a few careful inches.\n\nInside the car, twenty strangers stand shoulder to shoulder in near silence. Nobody stares directly at anyone else; eyes stay angled toward paperbacks, phone screens, or the passing apartment roofs outside the glass. Whenever the train brakes hard, a small ripple passes through the aisle and someone automatically steadies an elbow without turning around. It looks stiff at first glance, yet there is real kindness in how smoothly everyone makes room so fifty tired people can reach work without bumping into one another.',
        craftNote: 'Breaks down everyday commuter behavior into clear, sequential physical cues (splitting at the doors, lowering backpacks, angling gazes) in plain natural English.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Long Oak Tables on a Rainy Saturday',
        text: 'My favorite place to be alone together is the second-floor reading room of our city library on a wet Saturday afternoon. Four heavy oak tables stretch down the center beneath green glass lamps, each wide enough for eight people to work without crowding. There is an unspoken choreography to claiming a chair. The first person takes an end seat; the second sits diagonally across; nobody sits directly beside a stranger until every open gap is gone.\n\nOnce settled, the room settles into a soft murmur of pencil lead, zipped pouches, and the dry rustle of turning pages. If someone coughs or drops a pen, nearby heads stay courteously lowered, granting them instant privacy. Across from me, a high school student highlights biology diagrams while an older man slowly copies notes from a thick history volume. We will never learn one another\'s names, yet sharing one quiet table under the steady sound of rain against tall windows makes solitary work feel strangely supported.',
        craftNote: 'Maps the exact seating geometry of strangers at a library table and reflects on why anonymous company often eases solitary focus.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Five-Thirty at Gate B12',
        text: 'An airport gate before dawn holds a peculiar truce among strangers. Under flat fluorescent glare, fifty people sit in linked vinyl chairs carrying small private worlds: folded boarding passes, lukewarm paper cups, untangled charger cords stretching toward a single crowded outlet post. Because everyone is half-awake and bound for the same narrow metal tube, social armor drops a notch without quite disappearing.\n\nWatch closely and the quiet civility shows up in tiny calibrations. A business traveler pulls his rolling suitcase two inches tighter against his shins so a parent pushing a stroller can clear the aisle. Two seats over, a college student notices an older woman squinting at the flickering departure screen and quietly tilts his phone so she can see the updated boarding group without making a show of helping. When the gate agent taps the microphone, the whole seating area stirs in one coordinated rustle of zipped jackets and slung straps. For forty minutes we formed an orderly, temporary village; ten minutes after landing, we will dissolve cleanly back into separate cities.',
        craftNote: 'Captures the fragile micro-etiquette of an early boarding gate through precise physical gestures, framing transit strangers as a brief, self-organizing village.',
      },
    ],
  },

  'x06-002': {
    id: 'x06-002',
    intro: 'Returning to a changed street often feels like seeing two photographs laid on top of each other. Show both what stands there now and the older version only your memory still sees.',
    jaIntro: '姿を変えた場所へ戻ると、今の風景の上に古い記憶が重なって見えることがあります。新しくなった街並みと、あなたの頭の中にだけ残る元の風景の両方を描いてみましょう。',
    styles: ['Reflective', 'Descriptive', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Physical & Architectural Change',
          jaTheme: '街並みと建築の変化',
          items: [
            {
              term: 'give way to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Be replaced over time by something newer or larger.',
              example: 'The low wooden shops along the canal gradually gave way to glass-fronted apartments.',
            },
            {
              term: 'tear down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Demolish an older building completely to clear the lot.',
              example: 'They tore down the old cinema last spring to put up a transit plaza.',
            },
            {
              term: 'glass-fronted',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Built with large modern floor-to-ceiling panes facing the street.',
              example: 'Where the dusty hardware store once sat, a sleek glass-fronted gym now glows at night.',
            },
            {
              term: 'redevelop',
              pos: 'verb',
              depth: 'core',
              meaning: 'Rebuild and modernize an older district or block on a large scale.',
              example: 'Once the city redeveloped the station square, half the small diners moved away.',
            },
            {
              term: 'brighter and cleaner',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Noticeably more polished and well-lit than an older, worn version.',
              example: 'I cannot deny the new riverbank is brighter and cleaner, even if I miss its messy weeds.',
            },
          ],
        },
        {
          theme: 'Traces & Survivors',
          jaTheme: '残された痕跡と変わらないもの',
          items: [
            {
              term: 'remnant',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A small surviving piece left over from an earlier era.',
              example: 'Only one stone gatepost remains as a remnant of the schoolyard we knew.',
            },
            {
              term: 'outlast',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Continue standing or operating longer than everything around it.',
              example: 'Somehow the tiny shoe-repair booth managed to outlast three neighboring office towers.',
            },
            {
              term: 'faded sign',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An old painted or metal storefront sign bleached softly by sun and rain.',
              example: 'Above the new cafe, you can still make out the faded sign of the former bakery.',
            },
            {
              term: 'still stands',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Remains physically intact despite changes all around it.',
              example: 'The big camphor tree at the corner still stands, shading a completely different intersection.',
            },
          ],
        },
        {
          theme: 'Mixed Feelings & Memory',
          jaTheme: '懐かしさと複雑な感情',
          items: [
            {
              term: 'bittersweet',
              pos: 'adj',
              depth: 'core',
              meaning: 'Holding genuine fondness and quiet sadness at the exact same moment.',
              example: 'Walking down my childhood shopping street now feels bittersweet rather than purely sad.',
            },
            {
              term: 'double exposure',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The sensation of seeing an older remembered scene layered right over the present one.',
              example: 'Standing outside the station felt like a double exposure of 2004 and today.',
            },
            {
              term: 'outgrow',
              pos: 'verb',
              depth: 'core',
              meaning: 'Change or mature past the size or needs of an earlier chapter.',
              example: 'Maybe towns outgrow their old shapes the same way people do.',
            },
            {
              term: 'hard to reconcile',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Difficult to fit two contrasting versions cleanly together in your mind.',
              example: 'It was hard to reconcile the gleaming mall with the gravel lot where we learned to ride bikes.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Where [old landmark] used to sit, there is now [new feature], leaving only [small survivor] as proof.',
          note: 'Creates crisp visual contrast between past and present in a single sentence.',
        },
        {
          frame: 'Honestly, the new version is [fair advantage], yet part of me still misses [lost sensory detail].',
          note: 'Avoids simplistic nostalgia by holding both progress and loss honestly.',
        },
      ],
      distinctions: [
        {
          pair: 'renovate vs. replace',
          difference: 'Renovate updates and repairs an existing structure while keeping its bones; replace removes the old completely and installs something new.',
        },
        {
          pair: 'nostalgic vs. sentimental',
          difference: 'Nostalgic describes a sincere, bittersweet longing for a remembered past; sentimental suggests overly sweet or rosy emotion that ignores real flaws.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Then vs. Now (Two Concrete Snapshots)',
          prompt: 'Describe one exact street corner, park, or building in two crisp frames: what stood there years ago, and what stands in that exact footprint today.',
        },
        {
          id: 'w2',
          label: 'One Small Survivor',
          prompt: 'What single detail outlasted the change (an old tree, a stone curb, a sloped alley, a clock, the smell of the river)?',
        },
        {
          id: 'w3',
          label: 'What Actually Improved',
          prompt: 'Be fair to the present: what is genuinely safer, livelier, or more useful about the new version?',
        },
        {
          id: 'w4',
          label: 'The Honest Emotion Between Versions',
          prompt: 'Name the mixed feeling sitting between loss and acceptance without forcing a neat moral.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'The Station Square Ten Years Later',
        text: 'Last month I went back to the neighborhood where I spent my middle school years, and for a second I thought I had stepped off at the wrong station. Where the low brick bus terminal and a row of tiny noodle shops used to sit, there is now a wide concrete plaza bordered by glass-fronted cafes and a gleaming ten-story apartment building. The cramped crosswalk that used to flood every rainy season has been widened and paved neatly.\n\nHonestly, the new square is brighter, cleaner, and far easier to walk through with luggage or a stroller. Yet standing by the crosswalk felt strangely bittersweet. Only the big ginkgo tree beside the post office still stands as a remnant of the block I knew. While commuters hurried past checking their phones, I kept picturing the faded red awning of the stationery store where I used to buy notebooks after school. Seeing a place improve does not keep you from missing the rougher version that raised you.',
        craftNote: 'Balances fair recognition of real civic improvements with concrete sensory loss (the flooded crosswalk, faded red awning, surviving ginkgo tree).',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Walking Through a Double Exposure',
        text: 'For twenty years, the west side of my hometown\'s riverfront was a scruffy stretch of gravel parking lots, boat sheds, and tall summer weeds where teenagers sat on the concrete levee eating shaved ice. Three years ago, the city redeveloped the whole bank into a handsome wooden boardwalk lined with string lights, benches, and small craft-beer stalls. Families gather there every evening now, and children ride scooters safely where rusty railings used to lean.\n\nWhen I walk along that boardwalk today, I experience a quiet double exposure. My eyes see tidy cedar planks and clean lanterns, while my memory still supplies the smell of warm river mud and the creak of old wooden rowboats tethered below. I would never argue that the old lot was better; it was dark at night and half-abandoned. Still, it is hard to reconcile how thoroughly a place can erase its own earlier mood. Places belong to the people living in them now, not to whoever left ten years ago, and accepting that truth feels a little like growing up all over again.',
        craftNote: 'Uses the "double exposure" metaphor cleanly to examine the fair tension between civic renewal and private memory.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'What Outlasted the Wrecking Ball',
        text: 'My grandfather\'s street used to be narrow enough that two delivery vans had to fold their side mirrors just to edge past each other. Its low tiled roofs pressed close over potted persimmons, bicycle bells echoed off stucco walls, and every doorway smelled faintly of either soy sauce or damp tatami. When I returned last autumn after six years abroad, half the block had been torn down and consolidated into a single pale apartment complex with automatic gates and trimmed boxwood hedges.\n\nWhat caught me off guard was not the new building itself, which looked perfectly sensible, but how much louder the street sounded without those uneven walls to break the wind and traffic. Yet halfway down the lane, one narrow tobacconist\'s shop had somehow outlasted the redevelopment, its dark timber shutters wedged tightly between two smooth concrete wings like an old paperback kept on a minimalist shelf. Seeing that single crooked roofline steadied something inside me. Change rarely wipes a landscape completely clean; it leaves odd seams where two decades rub shoulders, reminding anyone walking slowly enough that every sleek avenue sits atop an older, quieter neighborhood.',
        craftNote: 'Notices an unexpected acoustic consequence of architectural change (louder wind/traffic without uneven walls) and anchors the close on one surviving wooden storefront.',
      },
    ],
  },

  // =========================================================================
  // t07-c: Travel, Horizons & Cultural Encounters (5 prompts)
  // =========================================================================

  'c05-008': {
    id: 'c05-008',
    intro: 'Everyone recognizes famous landmarks from postcards and screens. Ask yourself what you expect to feel standing in front of that place in real weather, surrounded by real street noise.',
    jaIntro: '有名な名所は写真や画面の中で何度も見かけます。それでも実際にその場に立ち、風や街の音を浴びたとき何を感じるだろうかと想像しながら書いてみましょう。',
    styles: ['Descriptive', 'Conversational', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Landmarks, Scale & Architecture',
          jaTheme: '名所・スケール・建築のディテール',
          items: [
            {
              term: 'weathered stone',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Ancient rock or masonry softened and darkened by centuries of sun and rain.',
              example: 'I want to touch the weathered stone walls rather than just photograph them from a bus.',
            },
            {
              term: 'overlook',
              pos: 'verb',
              depth: 'core',
              meaning: 'Stand high above and look out across a valley, harbor, or city.',
              example: 'The fortress overlooks both the snowy peaks and the red tile roofs below.',
            },
            {
              term: 'archway',
              pos: 'noun',
              depth: 'core',
              meaning: 'A curved passage or entrance framing a view into a courtyard or street.',
              example: 'Sunlight pours through the narrow stone archways in late afternoon.',
            },
            {
              term: 'stand for centuries',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Survive across hundreds of years of shifting history and weather.',
              example: 'Walking inside a hall that has stood for centuries changes how you feel about time.',
            },
          ],
        },
        {
          theme: 'Anticipation & Curiosity',
          jaTheme: '憧れと好奇心',
          items: [
            {
              term: 'top of my list',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Ranked ahead of every other destination you hope to reach.',
              example: 'Lisbon and its hillside trams have sat at the top of my list for nearly ten years.',
            },
            {
              term: 'see up close',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Experience a landmark directly in person, noticing details hidden in wide photos.',
              example: 'Seeing the carved timber joinery up close matters more to me than checking off a checklist.',
            },
            {
              term: 'draw (someone) to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Create a strong, steady curiosity pulling you toward a place.',
              example: 'The contrast of desert canyons and clear night skies draws me to southern Utah.',
            },
            {
              term: 'live up to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Match the high expectations built up before arriving.',
              example: 'Famous monuments sometimes disappoint, yet I think this canyon would still live up to the photos.',
            },
          ],
        },
        {
          theme: 'Beyond the Postcard',
          jaTheme: '絵葉書の奥にある街の素顔',
          items: [
            {
              term: 'off the beaten path',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Away from main sightseeing crowds in quieter, more local corners.',
              example: 'After visiting the main cathedral, I would wander two blocks off the beaten path for lunch.',
            },
            {
              term: 'soak in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Absorb the sounds, warmth, and atmosphere of a place slowly.',
              example: 'I want an extra hour on the stone steps just to soak in the evening bells.',
            },
            {
              term: 'tourist trap',
              pos: 'noun',
              depth: 'core',
              meaning: 'An overpriced, crowded spot built mostly to attract rushed visitors.',
              example: 'Even near a famous plaza, skipping the loud tourist traps reveals quieter local bakeries.',
            },
            {
              term: 'in person',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Physically present there yourself rather than viewing through media.',
              example: 'No documentary can convey how huge those red sandstone arches feel in person.',
            },
            {
              term: 'take your time',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Move slowly without rushing to the next scheduled stop.',
              example: 'If I finally make the flight, I plan to take my time instead of sprinting through five cities.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I have seen [landmark] in dozens of photographs, yet what makes me want to stand there in person is [specific quality].',
          note: 'Bridges familiarity from media to genuine curiosity about physical presence.',
        },
        {
          frame: 'After seeing [famous site], the moment I look forward to just as much is [quiet local scene nearby].',
          note: 'Pairs a celebrated landmark with grounded human travel instincts.',
        },
      ],
      distinctions: [
        {
          pair: 'tourist vs. traveler',
          difference: 'Tourist focuses on brief sightseeing and famous highlights; traveler suggests a slower, more curious openness to local routines and unexpected detours.',
        },
        {
          pair: 'iconic vs. famous',
          difference: 'Famous simply means widely known; iconic means a landmark has become an instantly recognizable visual symbol of an entire city or culture.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の展開と転機',
      steps: [
        {
          id: 'w1',
          label: 'The First Spark of Interest',
          prompt: 'Where did you first encounter this destination or landmark (a film, a book, a friend\'s story, a childhood globe), and why did it stick?',
        },
        {
          id: 'w2',
          label: 'Standing There in Person',
          prompt: 'Describe what you imagine noticing beyond the postcard angle: the weather, crowds, stone texture, height, or surrounding neighborhood.',
        },
        {
          id: 'w3',
          label: 'The Quiet Detour Nearby',
          prompt: 'Once you step away from the famous landmark itself, what ordinary local meal, walk, or street scene do you hope to experience?',
        },
        {
          id: 'w4',
          label: 'Why This Place Calls to You Now',
          prompt: 'What would visiting this place shift in your perspective or satisfy in your curiosity?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Granada and the Quiet Courtyards of the Alhambra',
        text: 'At the top of my travel list sits Granada, in southern Spain, and especially the Alhambra palace complex that overlooks the old city. I first saw photographs of its carved stone archways and calm reflecting pools in a library book years ago, and the images never really left me. Even on a screen, the balance of sunlit water, geometric tilework, and snowy Sierra Nevada peaks in the background looks extraordinary.\n\nWhat makes me want to see it in person is the quiet built into the architecture. I would try to book the very first morning entry before tour buses fill the courtyards, just to listen to the fountains and watch early sunlight hit the weathered red walls. Afterward, I would skip the souvenir strip, walk down into the winding Albaicin neighborhood for strong coffee and oranges, and soak in the slower afternoon rhythm of the hills.',
        craftNote: 'Combines an iconic landmark with clear, realistic travel instincts (booking early entry, stepping into a nearby neighborhood afterward) in clean prose.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Crossing the Timber Bridge at Takayama',
        text: 'While huge capitals grab most travel headlines, the destination calling to me lately is the mountain town of Takayama in central Japan, paired with the steep thatched-roof farmhouses of nearby Shirakawa-go. I have seen dozens of winter photos of those dark cedar roofs weighted down under thick snow, warm amber light glowing from their low windows at dusk. Still, pictures cannot tell you what dry mountain cold feels like in your lungs or how crisp snow crunches along a narrow lane.\n\nI want to see those steep wooden beams up close - built without metal nails so they can flex under heavy snowstorms and stand for centuries. Just as much, though, I look forward to wandering off the beaten path at seven in the morning to browse the riverside morning market, where local farmers sell crisp apples, pickled turnips, and roasted miso on cedar leaves. For me, the real joy of seeing a famous landmark is discovering how everyday life still breathes right beside it.',
        craftNote: 'Pairs vivid architectural curiosity (nail-free joinery under snow) with grounded sensory anticipation at the morning riverside market.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Testing a Postcard Against Real Wind in Istanbul',
        text: 'Some landmarks suffer from being photographed too often; by the time you finally arrive, your eye is merely confirming an image it already owns. Yet the Hagia Sophia in Istanbul keeps pulling at my curiosity precisely because no wide-angle lens seems able to explain its sheer scale or its layered history. Built as a cathedral, transformed into a mosque, converted into a museum, and returned to prayer again, its immense dome has hung above changing empires for nearly fifteen hundred years.\n\nI want to stand beneath that central vault not to tick off an iconic box, but to feel how stone, dust, and slanted shafts of daylight negotiate with human ambition over centuries. Outside its heavy doors, I imagine crossing the Bosphorus on a commuter ferry with locals holding tulip glasses of hot black tea while gulls wheel beside the stern. Famous destinations risk turning into loud tourist traps if you sprint through them. Going there slowly - letting ferry horns, roasted chestnuts, and worn marble steps sit together in one afternoon - feels like the only honest way to let a celebrated place surprise me again.',
        craftNote: 'Opens with an intelligent reflection on over-photographed landmarks, balancing historical awe inside the Hagia Sophia with ordinary commuter life on the Bosphorus.',
      },
    ],
  },

  'c05-009': {
    id: 'c05-009',
    intro: 'The trips we remember longest rarely go strictly according to schedule. Often it is a missed bus, a rainstorm, or an unexpected conversation over dinner that turns a vacation into a real story.',
    jaIntro: 'いちばん記憶に残る旅は、予定通りに進んだ旅とは限りません。乗り遅れたバスや急な雨、偶然の会話など、計画から少し外れた瞬間こそ物語が動き出します。',
    styles: ['Narrative', 'Descriptive', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Journeys, Detours & Mishaps',
          jaTheme: '行程・寄り道・小さなハプニング',
          items: [
            {
              term: 'itinerary',
              pos: 'noun',
              depth: 'core',
              meaning: 'A planned schedule of destinations, transport, and stops for a trip.',
              example: 'Halfway through day two, we folded up our strict itinerary and followed the rain inland.',
            },
            {
              term: 'take a wrong turn',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Head down an unintended road or street, sometimes discovering something better.',
              example: 'Taking a wrong turn near the harbor led us straight to the best bakery of the entire trip.',
            },
            {
              term: 'miss a connection',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Arrive too late to board a scheduled bus, ferry, or train.',
              example: 'Missing our evening train connection forced us to spend an unplanned night in a tiny mountain town.',
            },
            {
              term: 'unplanned',
              pos: 'adj',
              depth: 'core',
              meaning: 'Happening unexpectedly outside your schedule or expectations.',
              example: 'Looking back, the unplanned three-hour walk turned out to be the highlight of our week.',
            },
            {
              term: 'wander',
              pos: 'verb',
              depth: 'core',
              meaning: 'Walk casually without a fixed route, guided by curiosity.',
              example: 'We spent our last afternoon wandering narrow tiled alleys until our feet gave out.',
            },
          ],
        },
        {
          theme: 'Vivid Moments on the Road',
          jaTheme: '旅先で心に残った光景',
          items: [
            {
              term: 'strike up a conversation',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Start chatting naturally with someone you have never met before.',
              example: 'Waiting under a shop awning during a downpour, we struck up a conversation with a retired potter.',
            },
            {
              term: 'sea breeze',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Cool, salty wind moving inland from the ocean.',
              example: 'After hours in a warm rental car, that sudden sea breeze felt like waking up.',
            },
            {
              term: 'linger over',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Stay comfortably over a meal or view without hurrying to finish.',
              example: 'We lingered over grilled fish and cold lemonade while fishing boats slid back into port.',
            },
            {
              term: 'catch off guard',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Surprise you suddenly in a way you did not anticipate.',
              example: 'How quiet the desert became after sunset caught all four of us completely off guard.',
            },
          ],
        },
        {
          theme: 'What Stays After Returning',
          jaTheme: '帰宅後も残り続ける余韻',
          items: [
            {
              term: 'stick with you',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Remain clear and emotionally present in memory long afterward.',
              example: 'The museums blur together now, yet that rainy porch dinner still sticks with me.',
            },
            {
              term: 'outlast',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Stay vivid far longer than souvenirs or phone photos.',
              example: 'Small moments of kindness from strangers always outlast the glossy sightseeing stops.',
            },
            {
              term: 'look back on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Remember and reflect on a past event from a later vantage point.',
              example: 'Whenever I look back on that week in Sicily, I smile at how badly we read the bus timetable.',
            },
            {
              term: 'highlight',
              pos: 'noun',
              depth: 'core',
              meaning: 'The single brightest or most memorable moment inside a longer journey.',
              example: 'Watching dolphins race the ferry bow was an unexpected highlight of our final morning.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Our itinerary was packed with [planned stops], yet the moment I actually remember most happened when [unexpected turn].',
          note: 'Sets up a crisp narrative pivot from plan to real lived story.',
        },
        {
          frame: 'Years later, the sightseeing names have blurred together, while [small concrete detail] remains completely sharp.',
          note: 'Contrasts forgettable checklists with durable sensory memory.',
        },
      ],
      distinctions: [
        {
          pair: 'vacation vs. trip',
          difference: 'Vacation implies leisure, rest, and stepping away from work; trip is broader and can cover business travel, short visits, or rugged journeys.',
        },
        {
          pair: 'memorable vs. eventful',
          difference: 'Eventful means packed with dramatic happenings or twists; memorable simply means leaving a deep, lasting impression, even if the days were quiet.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の展開と転機',
      steps: [
        {
          id: 'w1',
          label: 'The Setup & Expectation',
          prompt: 'Where did you go, who came along (or did you go solo), and what kind of vacation were you expecting before day one?',
        },
        {
          id: 'w2',
          label: 'The Turning Moment or Detour',
          prompt: 'Zoom in on ONE specific afternoon or evening when the trip shifted from ordinary sightseeing into something unforgettable.',
        },
        {
          id: 'w3',
          label: 'Three Sensory Anchors From That Scene',
          prompt: 'Capture one sound, one smell or flavor, and one physical detail (rain, cramped bus seats, warm stone, shared laughter) from that moment.',
        },
        {
          id: 'w4',
          label: 'Why It Still Sticks With You',
          prompt: 'What still comes back cleanly years or months later when you think about that trip?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'Four Quiet Days on Jeju Island',
        text: 'The most memorable vacation I have taken was a four-day autumn trip to Jeju Island with my older sister. We rented a small silver hatchback and packed almost no strict schedule, deciding only to drive along the coast road and stop whenever a view caught our eye. Every morning started with brisk sea breeze, tall silver grass bending across black volcanic rock, and bright orange tangerines stacked in crates beside the road.\n\nWhat I remember most clearly happened on our third evening, when a sudden downpour forced us off a coastal trail. Soaked and laughing, we ducked into a tiny family restaurant with fogged-up windows and ordered two steaming bowls of seafood noodle soup. The broth tasted sharp with scallions and warm shellfish while rain hammered the tin roof overhead. We saw famous waterfalls and dramatic cliffs that week, yet sitting by that steamed window with wet shoes still sticks with me more vividly than anything else.',
        craftNote: 'Balances a wide coastal overview with one cozy, sensory-rich shelter scene, keeping language warm and accessible.',
      },
      {
        depth: 'Developing',
        angle: 'Narrative',
        title: 'Missed Train, Better Evening',
        text: 'Three summers ago, my friend Daniel and I planned an ambitious week hopping by train through northern Italy. Our itinerary looked spotless on paper: two museums a day, timed ferry tickets, and tight transfers. By Wednesday afternoon, exhaustion caught up with us, and after lingering too long over espresso in Verona, we sprinted onto the platform just in time to watch our regional train roll out without us.\n\nWith two hours until the next departure, we dropped our bags at a locker and wandered aimlessly past the tourist square into a quiet residential street lined with pale yellow apartments. Around the corner, a neighborhood jazz trio was warming up in a tiny paved courtyard while locals dragged folding chairs onto the cobblestones. We bought two slices of warm rosemary flatbread from a counter across the lane and sat on a stone curb listening as dusk settled over the roofs. Missing that connection ruined our tidy spreadsheet and saved the whole vacation. Whenever I look back on that trip, I barely remember the famous galleries, yet I can still hear the upright bass echoing off those warm stucco walls.',
        craftNote: 'Uses a classic travel turning point (watching a train roll away) to deliver a clean narrative arc from tight planning to genuine delight.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Slow Boat North',
        text: 'Most of my favorite trips share one strange trait: nothing dramatic actually happens in them, yet time seems to stretch twice as wide. The vacation that has outlasted all others was a solo week riding coastal ferries along Norway\'s western fjords in late May. Instead of booking fast flights between major cities, I packed one waterproof coat, a dog-eared novel, and a thermos, letting small local vessels carry me from one timber pier to the next.\n\nOn the fourth afternoon, the ferry paused for twenty minutes at a tiny village where the road simply ended against a wall of dark granite. No tourists stepped off; only two postal crates and a boy wheeling a blue bicycle moved down the gangplank. Leaning against the cold iron rail, I watched clouds drift halfway down the cliffs while a faint smell of wet birch and diesel hung in the air. Something shifted quietly in me during that unscheduled pause. Until then, I had treated vacations like high-speed errands - collecting views as proof that I had used my days off properly. Watching those postal crates vanish up a quiet gravel lane taught me that the finest gift travel offers is not excitement, but permission to move at the speed of a place that does not know you are visiting.',
        craftNote: 'Reinvents the vacation narrative by finding its turning point inside an ordinary twenty-minute ferry stop, ending with an understated insight about the pace of travel.',
      },
    ],
  },

  'c05-010': {
    id: 'c05-010',
    intro: 'A dream vacation says as much about who you want beside you and how slowly you want to move as where the plane lands. Picture the rhythm of the mornings, not just the destination name.',
    jaIntro: '理想の旅を描くとき、行き先と同じくらい大切なのは「誰と」「どんなスピードで」過ごすかです。名所のリストよりも、朝の迎え方や食事の空気を想像してみましょう。',
    styles: ['Conversational', 'Descriptive', 'Narrative'],
    lexicon: {
      groups: [
        {
          theme: 'Pace & Freedom of Movement',
          jaTheme: '旅のテンポと余白',
          items: [
            {
              term: 'no fixed schedule',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Days kept open without timed bookings or rushed hourly plans.',
              example: 'My dream trip runs on no fixed schedule beyond catching one morning ferry.',
            },
            {
              term: 'base yourself in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Stay in one comfortable town and take easy day trips outward instead of packing daily.',
              example: 'Rather than switching hotels every night, we would base ourselves in one hillside village.',
            },
            {
              term: 'wander aimlessly',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Stroll wherever side streets, shops, or light pull your curiosity.',
              example: 'Half the joy is having two blank afternoons to wander aimlessly with no map open.',
            },
            {
              term: 'unplug',
              pos: 'verb',
              depth: 'core',
              meaning: 'Step away completely from work emails, notifications, and constant news.',
              example: 'For ten days, I want to unplug completely and forget what day of the week it is.',
            },
          ],
        },
        {
          theme: 'Companionship & Shared Tempo',
          jaTheme: '同行者との心地よい歩調',
          items: [
            {
              term: 'travel companion',
              pos: 'noun',
              depth: 'core',
              meaning: 'A friend, partner, or relative whose company makes a journey smoother and warmer.',
              example: 'A great travel companion knows when to laugh at wrong turns and when to walk quietly.',
            },
            {
              term: 'easy silence',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Comfortable quiet shared with someone without needing constant chatter.',
              example: 'Watching countryside pass from a train window in easy silence beats forced conversation.',
            },
            {
              term: 'match someone\'s pace',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Share a similar rhythm for waking up, walking, resting, and eating.',
              example: 'I would go with my younger brother because we match each other\'s pace almost effortlessly.',
            },
            {
              term: 'split up and reconvene',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Follow separate interests for a few hours and meet back joyfully over dinner.',
              example: 'The best group trips let everyone split up in the afternoon and reconvene over dinner stories.',
            },
          ],
        },
        {
          theme: 'Sensory Days & Restorative Moments',
          jaTheme: '五感を満たす旅の風景',
          items: [
            {
              term: 'open-air market',
              pos: 'noun',
              depth: 'core',
              meaning: 'An outdoor gathering of stalls selling seasonal produce, bread, and local specialties.',
              example: 'Every morning would begin at an open-air market buying figs, cheese, and warm loaves.',
            },
            {
              term: 'scenic train',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A railway journey prized for wide windows and shifting landscapes along the route.',
              example: 'Taking a slow scenic train through alpine valleys beats airport security every time.',
            },
            {
              term: 'local fare',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Simple, traditional everyday dishes typical of a specific region.',
              example: 'We would skip white-tablecloth restaurants in favor of lively taverns serving local fare.',
            },
            {
              term: 'soak up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Enjoy warmth, sunlight, or local atmosphere unhurriedly.',
              example: 'After hiking all morning, we would sit by the harbor wall and soak up the late sun.',
            },
            {
              term: 'restorative',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Deeply refreshing so you return home genuinely recharged rather than exhausted.',
              example: 'My ideal vacation feels restorative enough that I do not need a weekend to recover from it.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Instead of packing five cities into a week, I would base myself in [place] and let [daily rhythm] guide the days.',
          note: 'Defines a deliberate, appealing travel philosophy immediately.',
        },
        {
          frame: 'I would bring [companion], because [shared habit or easy rhythm] turns ordinary hours into the best part.',
          note: 'Connects who you travel with directly to how the vacation feels.',
        },
      ],
      distinctions: [
        {
          pair: 'relaxing vs. restorative',
          difference: 'Relaxing describes low-effort comfort in the moment (lounging by a pool); restorative means returning home genuinely renewed in mind and energy.',
        },
        {
          pair: 'itinerary vs. loose plan',
          difference: 'An itinerary locks down times, tickets, and routes hour by hour; a loose plan holds one or two anchor ideas while leaving open room for whim.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の展開と転機',
      steps: [
        {
          id: 'w1',
          label: 'Destination & Base Camp',
          prompt: 'Where would you go, in what season, and would you move between stops or base yourself in one town?',
        },
        {
          id: 'w2',
          label: 'Who Comes With You (or Why Solo)',
          prompt: 'Name your ideal travel companion (or solo mood) and one reason their pace fits yours.',
        },
        {
          id: 'w3',
          label: 'One Full Ideal Day From Dawn to Dusk',
          prompt: 'Sketch one single day in sequence: morning breakfast, midday adventure or detour, and unhurried evening.',
        },
        {
          id: 'w4',
          label: 'The Feeling You Want to Bring Home',
          prompt: 'What would make this trip feel genuinely restorative rather than another exhausting rush?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Two Unhurried Weeks by Rail in Hokkaido',
        text: 'My dream vacation is a slow two-week train trip across Hokkaido in early autumn with my closest friend from college. We have traveled together before, and we match each other\'s pace effortlessly: neither of us enjoys waking up at five for crowded tours, and both of us get excited about small bakeries and quiet trails.\n\nInstead of racing between ten hotels, we would base ourselves in two or three towns and take local scenic trains between them. Our mornings would begin with strong coffee, warm buttered toast, and a loose plan for the day. One afternoon we might rent bicycles around rolling farm hills; the next we might soak in an outdoor hot spring while crisp air blows down from the mountains. At night, we would sit at lively counter stalls eating grilled corn and fresh soup curry, with phones tucked away in our pockets. Returning home actually rested instead of exhausted would be the real luxury.',
        craftNote: 'Pairs a clear destination and companion rationale with concrete, unhurried sensory pleasures across morning, afternoon, and night.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'One Stone House Above the Aegean',
        text: 'If I could design a ten-day escape with no fixed schedule, I would rent a small whitewashed stone house on a quiet Greek island in late September, just after the peak summer crowds leave and the water stays warm. I would bring my partner and two old friends who know how to share an easy silence as happily as a loud dinner table.\n\nEvery day would follow a simple, restorative arc. Around eight, whoever wakes first walks down the stepped lane to the village oven for sesame bread and bitter coffee, carrying it back to a shaded terrace smelling of wild thyme and warm salt. Midday belongs to splitting up and reconvening: two of us swimming off flat pale rocks in clear blue coves while the others read under olive trees or sketch fishing boats in the harbor. As the heat drops at six, we walk into town to choose whatever local fare the fishermen brought in that morning, lingering over grilled octopus and cold watermelon until stars crowd the dark water. Ten days without a single alarm clock sounds close to paradise.',
        craftNote: 'Walks the reader through a full dawn-to-dusk sensory arc (sesame bread, wild thyme, shaded rocks, evening harbor) while showing healthy group travel rhythm.',
      },
      {
        depth: 'Advanced',
        angle: 'Narrative',
        title: 'Fourteen Days Without a Suitcase Rush',
        text: 'My dream vacation begins the moment I leave the airport behind and climb onto a narrow coastal train heading west along the Scottish Highlands, with my father sitting across the small folding table. We have talked for fifteen years about taking a proper trip together, yet work and family calendars always shrink our plans down to hurried holiday weekends. On this trip, there would be no packed checklist and no nervous checking of departure boards.\n\nPicture day four: we wake in a slate-roofed inn overlooking a pale sea loch where mist lifts slowly off the peat hills. After porridge and salty butter, we pull on heavy boots and walk six miles along an old drovers\' track, stopping whenever curlews call or sunlight breaks suddenly across wet heather. Neither of us feels pressured to fill every mile with talk; an easy silence settles in between stories about his childhood that I have never heard all the way through. By five o\'clock, tired legs carry us into a wood-paneled pub smelling of peat smoke and raincoats, where we spread a creased paper map over two bowls of hot lamb stew and decide lazily where tomorrow\'s ferry goes. More than the cliffs or trains, what makes it my dream trip is buying two unhurried weeks of shared attention before time rushes past us both.',
        craftNote: 'Weaves sensory travel description into a quiet personal narrative arc, showing how the real dream lies in unhurried time with a parent.',
      },
    ],
  },

  'c05-011': {
    id: 'c05-011',
    intro: 'Your first close encounter with an unfamiliar culture often reveals as much about your own habits as about the new place. Focus on one small, ordinary moment when expectations quietly collided.',
    jaIntro: '初めて異文化に触れると、新しい土地の習慣だけでなく、自分自身の「当たり前」も浮かび上がります。価値観がそっとすれ違った小さな場面から書き出してみましょう。',
    styles: ['Narrative', 'Reflective', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Arrival & First Disorientation',
          jaTheme: '戸惑いと最初のカルチャーショック',
          items: [
            {
              term: 'culture shock',
              pos: 'noun',
              depth: 'core',
              meaning: 'The disorienting mix of surprise and fatigue when daily social cues suddenly feel unfamiliar.',
              example: 'My real culture shock did not hit at the airport, but inside an ordinary neighborhood grocery store.',
            },
            {
              term: 'caught off guard',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Surprised unexpectedly by a habit or reaction you never anticipated.',
              example: 'I was caught off guard when strangers in the elevator began chatting warmly about the rain.',
            },
            {
              term: 'out of place',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Feeling noticeably unfamiliar with local norms, like an obvious newcomer.',
              example: 'Holding my fork awkwardly at that first family dinner made me feel briefly out of place.',
            },
            {
              term: 'pick up on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Notice subtle social cues, tones, or unspoken patterns by watching carefully.',
              example: 'After a week, I started to pick up on how neighbors used short greetings to show warmth.',
            },
          ],
        },
        {
          theme: 'Everyday Cues & Adapting',
          jaTheme: '日常のサインと歩み寄り',
          items: [
            {
              term: 'unspoken norm',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An unwritten cultural rule about manners, space, or timing that locals absorb automatically.',
              example: 'Queueing quietly without cutting an inch forward turned out to be a strict unspoken norm.',
            },
            {
              term: 'follow someone\'s lead',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Watch how a local host or friend acts and gently copy their rhythm.',
              example: 'When the tea ceremony began, I relaxed and simply followed my host mother\'s lead.',
            },
            {
              term: 'muddle through',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Manage an unfamiliar situation imperfectly yet good-naturedly despite mistakes.',
              example: 'Armed with twenty phrases and plenty of hand gestures, I muddled through my first market trip.',
            },
            {
              term: 'hospitality',
              pos: 'noun',
              depth: 'core',
              meaning: 'Generous, welcoming care shown toward guests or newcomers.',
              example: 'Their warm hospitality turned my clumsy mistakes into shared laughter.',
            },
            {
              term: 'gesture',
              pos: 'noun',
              depth: 'core',
              meaning: 'A physical movement of hands, head, or posture that communicates meaning without words.',
              example: 'A quick nod and a double-handed thank-you carried more warmth than my broken sentences.',
            },
          ],
        },
        {
          theme: 'Shifting Your Own Lens',
          jaTheme: '自分の当たり前を問い直す',
          items: [
            {
              term: 'take for granted',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Assume your own habits are universal simply because you grew up with them.',
              example: 'Living abroad exposed dozens of small habits about personal space that I used to take for granted.',
            },
            {
              term: 'humbling',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Gently reminding you how much you still have to learn, lowering pride.',
              example: 'Struggling to buy a bus ticket in a new script was frustrating at first, yet deeply humbling.',
            },
            {
              term: 'shift your lens',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Change the mental frame through which you interpret familiar behavior.',
              example: 'That single evening shifted my lens on what "being polite" actually looks like.',
            },
            {
              term: 'common ground',
              pos: 'noun',
              depth: 'core',
              meaning: 'Shared human warmth, humor, or care found underneath surface differences.',
              example: 'Despite speaking different languages, cooking together gave us instant common ground.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Where I grew up, [familiar habit] meant [meaning A], so I was caught off guard when [new cultural reality].',
          note: 'Pinpoints cultural surprise crisply without stereotyping either side.',
        },
        {
          frame: 'What felt awkward on day one gradually taught me that [deeper lesson about culture or myself].',
          note: 'Shapes a classic turning-point arc from confusion to genuine insight.',
        },
      ],
      distinctions: [
        {
          pair: 'unfamiliar vs. strange',
          difference: 'Unfamiliar stays curious and neutral, recognizing that the gap is in your own experience; strange can sound dismissive or judgmental toward another culture.',
        },
        {
          pair: 'adapt vs. conform',
          difference: 'Adapt means adjusting thoughtfully and respectfully to a new environment while staying yourself; conform suggests passively copying out of pressure.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の展開と転機',
      steps: [
        {
          id: 'w1',
          label: 'The Setting & First Surprise',
          prompt: 'Where were you, and what ordinary everyday moment (a meal, greeting, bus ride, store checkout, household habit) caught you off guard?',
        },
        {
          id: 'w2',
          label: 'The Clumsy or Awkward Beat',
          prompt: 'How did you misread the unspoken norm at first, and how did you try to muddle through?',
        },
        {
          id: 'w3',
          label: 'The Moment Things Clicked',
          prompt: 'Who helped you understand the cue (or what did you notice by watching closely) that shifted your confusion into curiosity?',
        },
        {
          id: 'w4',
          label: 'What You Saw Differently About Home',
          prompt: 'What habit from your own upbringing did this encounter make visible to you for the first time?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Narrative',
        title: 'Dinner at Ten O\'Clock in Madrid',
        text: 'My first real encounter with a new culture happened during a two-week summer program in Madrid when I was nineteen. On my first evening with my host family, I sat in my bedroom listening for signs of dinner at six-thirty, then seven-thirty, growing hungrier and quieter by the minute. I began to worry that I had misunderstood the house rules. Finally, at nine-forty-five, my host mother knocked cheerfully and called me to the kitchen.\n\nEverything about that meal caught me off guard. Nobody rushed to finish and clear the plates; instead, three generations talked loudly over crusty bread, olive oil, and warm tortilla until nearly eleven-thirty. I felt a little out of place at first, mostly because I was used to quiet, early weeknight dinners back home. By the end of the first week, though, I followed their lead, stopped watching the clock, and started looking forward to those late evenings. That trip taught me that what feels "normal" about something as simple as mealtime is really just a local habit I had always taken for granted.',
        craftNote: 'Builds a relatable, humorous narrative around one concrete cultural collision (mealtime) and lands cleanly on a mature takeaway.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Small Talk in a Minneapolis Checkout Line',
        text: 'Before spending a semester in the American Midwest, I thought I understood American culture fairly well from movies and textbooks. My actual culture shock arrived three days after landing, standing in a brightly lit grocery aisle holding a carton of milk. A woman in a wool parka glanced at my basket, smiled brightly, and asked whether I had tried making soup with the squash I was carrying. Ten minutes later, the cashier asked how my week was going and commented warmly on the snow outside.\n\nComing from a city where keeping quiet in public is an unspoken norm of respect, all that sudden friendliness left me scrambling for natural replies. I muddled through with stiff nods at first, wondering if strangers truly wanted a full answer. Watching closely over the next month, I began to pick up on the rhythm behind it: those brief chats were not intrusive interviews, but a casual form of hospitality meant to warm up cold winter errands. By December, I caught myself complimenting a stranger\'s mittens at a bus stop and realizing my own boundaries had stretched comfortably without breaking.',
        craftNote: 'Avoids grand stereotypes by zooming in on grocery-store small talk, tracing how an unfamiliar social cue became legible through close observation.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Learning to Read Silence in Kyoto',
        text: 'When I moved to Japan for my first job out of college, I expected the hardest barrier to be reading signs or managing train transfers. Instead, what unsettled me most was discovering how differently silence functioned in everyday conversation. During my second week, I eagerly pitched an idea at a small neighborhood bakery workshop and waited for direct feedback. My coworkers nodded gently, murmured "That is an interesting perspective," and let a brief quiet settle over the wooden table before moving smoothly to the next topic.\n\nBack home, warmth often sounded like quick debate and enthusiastic interruption; here, I misread that careful pause as polite indifference. Only weeks later, when a senior colleague quietly invited me for tea and walked through two practical concerns she had been hesitant to voice in front of the group, did the unspoken norm come into focus. Protecting someone from public embarrassment was not evasiveness; it was a disciplined form of care. That humbling realization shifted my lens permanently. Stepping inside another culture does not simply teach you new manners; it holds up a mirror showing how local, provisional, and slightly loud your own assumptions have been all along.',
        craftNote: 'Captures nuanced cross-cultural misunderstanding (direct debate vs. face-saving pause) with genuine respect for both traditions and zero condescension.',
      },
    ],
  },

  'x06-003': {
    id: 'x06-003',
    intro: 'Everyday customs look odd or overly formal until someone explains the quiet care hidden inside them. Act as a warm cultural translator: show the physical gesture first, then unpack what it actually communicates.',
    jaIntro: '日常の習慣や所作は、外から見ると不思議に映ることがあります。まず具体的な動作を描写し、その奥にある相手への気遣いや暗黙の意味を、初めて見る人へ丁寧にほどいてみましょう。',
    styles: ['Analytical', 'Descriptive', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Visible Gesture & Choreography',
          jaTheme: '目に見える所作と手順',
          items: [
            {
              term: 'etiquette',
              pos: 'noun',
              depth: 'core',
              meaning: 'The customary code of polite behavior practiced inside a community or setting.',
              example: 'Slipping off your shoes at the doorway is the very first piece of household etiquette visitors learn.',
            },
            {
              term: 'hand over',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Pass an object, gift, or card intentionally into another person\'s hands.',
              example: 'Handing over a receipt or business card with both hands signals unhurried attention.',
            },
            {
              term: 'ritual',
              pos: 'noun',
              depth: 'core',
              meaning: 'A repeated, meaningful sequence of small actions marking a greeting, meal, or season.',
              example: 'Even a quick coffee invitation carries its own quiet ritual of polite refusal and insistence.',
            },
            {
              term: 'slight nod',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A brief, restrained tilt of the head acknowledging another person.',
              example: 'A slight nod across a crowded elevator says thank you without breaking the quiet.',
            },
          ],
        },
        {
          theme: 'Unspoken Social Logic',
          jaTheme: '言葉にならない社会的意味',
          items: [
            {
              term: 'signal respect',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Communicate genuine consideration and regard through physical behavior.',
              example: 'Waiting until the oldest person lifts their spoon is a simple way to signal respect.',
            },
            {
              term: 'cushion',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Soften the blunt edge of a refusal, request, or awkward moment.',
              example: 'Indirect wording helps cushion a "no" so neither neighbor feels embarrassed.',
            },
            {
              term: 'save face',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Preserve someone\'s dignity and avoid putting them in an awkward spotlight.',
              example: 'Bringing a small wrapped snack lets both host and guest save face during a short visit.',
            },
            {
              term: 'read the room',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Sense the unspoken mood and expectations of the people around you.',
              example: 'Knowing when to stay for a second cup of tea mostly comes down to reading the room.',
            },
            {
              term: 'reciprocity',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A balanced, ongoing exchange of favors, gifts, or kindness over time.',
              example: 'Returning a neighbor\'s food container with fruit inside keeps quiet reciprocity alive.',
            },
          ],
        },
        {
          theme: 'Translating for an Outsider',
          jaTheme: '外の人にわかりやすく伝える表現',
          items: [
            {
              term: 'at first glance',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Based on an initial surface look before knowing the deeper context.',
              example: 'At first glance, arguing playfully over the restaurant bill can look chaotic to a visitor.',
            },
            {
              term: 'take at face value',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Accept spoken words literally without noticing the polite layer beneath them.',
              example: 'If you take a guest\'s first "Oh, please don\'t go to any trouble" at face value, you might miss the custom.',
            },
            {
              term: 'misread',
              pos: 'verb',
              depth: 'core',
              meaning: 'Interpret a polite gesture inaccurately because your home culture uses different rules.',
              example: 'Newcomers often misread quiet reserve as coldness when it is actually meant as courtesy.',
            },
            {
              term: 'more than politeness',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Serving a real emotional or practical social purpose beyond mere rules.',
              example: 'Leaving shoes aligned by the door is more than politeness; it marks the shift into rest.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'To someone encountering [custom] for the first time, it can look like [surface impression], yet underneath it actually communicates [deeper meaning].',
          note: 'Bridges outsider observation and insider meaning cleanly.',
        },
        {
          frame: 'If you ever find yourself in that moment, the simplest rule is to [practical cue] rather than worrying about perfection.',
          note: 'Offers warm, human guidance instead of intimidating etiquette rules.',
        },
      ],
      distinctions: [
        {
          pair: 'custom vs. rule',
          difference: 'A rule is formally enforced with clear penalties; a custom is an inherited social habit kept alive through shared comfort, respect, and mutual understanding.',
        },
        {
          pair: 'polite vs. deferential',
          difference: 'Polite expresses general everyday courtesy between equals; deferential deliberately steps back to show extra respect for age, seniority, or a host\'s authority.',
        },
      ],
    },
    worksheet: {
      archetype: 'Narrative Arc & Turning Point',
      jaArchetype: '物語の展開と転機',
      steps: [
        {
          id: 'w1',
          label: 'The Visible Moment',
          prompt: 'Pick one concrete custom or ritual (removing shoes at an entryway, offering a small gift when visiting, splitting a bill, pouring drinks for others, a seasonal greeting) and describe the exact physical steps.',
        },
        {
          id: 'w2',
          label: 'How an Outsider Might Misread It',
          prompt: 'At first glance, what could seem confusing, stiff, or unnecessary to someone seeing this custom for the first time?',
        },
        {
          id: 'w3',
          label: 'The Unspoken Logic Underneath',
          prompt: 'What care, boundary, warmth, or reciprocity is the gesture actually communicating without words?',
        },
        {
          id: 'w4',
          label: 'A Reassuring Tip for a First-Timer',
          prompt: 'What simple cue helps a newcomer participate gracefully without feeling anxious about getting every detail right?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Never Returning an Empty Dish',
        text: 'Where I grew up, there is a small neighborhood custom that always surprises friends who move here for the first time: you never return a borrowed bowl or food container completely empty. If a neighbor drops off a tin of homemade soup or a plate of summer peaches, you wash the dish cleanly after finishing it, then tuck something modest inside before handing it back - two lemons from your tree, a handful of wrapped candies, or a few tea bags.\n\nAt first glance, it might look like keeping score, as if every gift demands immediate payment. In reality, it means the exact opposite. Sending back one small token is a warm way of saying, "Thank you for thinking of us, and our doors stay open to each other." Nobody expects anything expensive; in fact, putting something too fancy inside would feel awkward. If a neighbor ever hands you a plate of pastries here, a single orange tucked inside the clean dish on your way back says everything you need to say.',
        craftNote: 'Explains a warm domestic custom clearly in plain everyday English, clarifying a likely misunderstanding ("keeping score") and giving a practical tip.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Turning Your Shoes Around at the Genkan',
        text: 'When you step inside a Japanese home for the first time, the ritual happens within three seconds of crossing the doorway. Just past the front door sits the genkan, a sunken entryway tiled in stone or ceramic a few inches below the polished wooden hall. You step out of your street shoes without letting your socks touch the lower tile, climb up into the house, and then turn back briefly to kneel and point the toes of your shoes neatly toward the front door.\n\nTo a newcomer balancing a heavy backpack, that tiny turnaround can feel oddly fussy. Yet the custom carries more than tidiness or clean floors. Physically, it creates a crisp border between the dusty rush of the street and the calm interior of home. Socially, aligning your own shoes shows quiet care for your host so they do not have to bend down after you, while also making your eventual departure effortless. Even if a visitor forgets the turn and leaves sneakers pointing inward, a warm host will quietly straighten them later - never as a scolding, only as a small act of hospitality.',
        craftNote: 'Walks through the exact physical choreography of the entryway before revealing both the spatial boundary and silent care built into the habit.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'The Polite Dance of Refusing Twice',
        text: 'In many East Asian and Middle Eastern households, taking a guest\'s first "No, thank you" at face value is one of the easiest ways to misread a room. Offer a visitor a plate of sliced fruit, a ride to the station, or a small wrapped box of sweets, and you will often hear an immediate, smiling refusal: "Oh, please do not go to any trouble - I am completely fine." To someone raised in a culture that prizes literal directness, insisting a second time can feel pushy, while the guest\'s initial refusal can seem strangely insincere.\n\nLook beneath the surface, however, and this brief verbal choreography solves a delicate social problem. The guest declines first to signal that they are not greedy and do not want to burden the host; the host insists warmly to prove that the offer was genuine rather than a hollow courtesy. Only on the second or third exchange does the real answer surface, cushioned by mutual care so neither side loses dignity. Learning to recognize this rhythm is less about memorizing rigid etiquette than noticing how different societies distribute modesty and generosity. Once you hear the warmth inside the hesitation, what looked at first glance like a roundabout script reveals itself as a small, graceful duet.',
        craftNote: 'Analyzes the social mechanics of polite refusal with clarity and zero jargon, contrasting literal directness with face-saving reciprocity fairly.',
      },
    ],
  },

  // =========================================================================
  // t08-a: Flavor, Cooking & Food Culture (5 prompts)
  // =========================================================================

  'c06-001': {
    id: 'c06-001',
    intro: 'Calling a favorite dish "delicious" barely tells a reader what happens in your mouth. Zoom in on temperature, crunch, broth, steam, and the mood of the counter or table where you eat it.',
    jaIntro: 'お気に入りの味を「おいしい」だけで片づけてしまうのはもったいないものです。湯気や食感、香りの立ち方、そしてその店や席の空気感まで具体的に描いてみましょう。',
    styles: ['Descriptive', 'Personal', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Flavor, Heat & Texture',
          jaTheme: '味覚・温度・食感の描写',
          items: [
            {
              term: 'savory',
              pos: 'adj',
              depth: 'core',
              meaning: 'Deeply flavorful, salty, and rich in herbs, broth, or roasted notes rather than sweet.',
              example: 'Cold evenings always make me crave a savory bowl of mushroom broth over buckwheat noodles.',
            },
            {
              term: 'tangy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Pleasantly sharp and bright with citrus, vinegar, or fermented bite.',
              example: 'A squeeze of fresh lime adds a tangy kick that lifts the rich pork filling.',
            },
            {
              term: 'charred',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Lightly blackened at the edges from high heat, giving a smoky, crisp bite.',
              example: 'The blistered, charred crust on the wood-fired flatbread tastes lightly smoky without turning bitter.',
            },
            {
              term: 'piping hot',
              pos: 'adj',
              depth: 'core',
              meaning: 'Served freshly steaming straight from the stove, oven, or fryer.',
              example: 'They bring the clay pot to the counter piping hot, with oil still snapping softly on top.',
            },
            {
              term: 'broth',
              pos: 'noun',
              depth: 'core',
              meaning: 'A clear or rich seasoned liquid simmered from meat, bones, kelp, or vegetables.',
              example: 'Their ginger-chicken broth tastes clean and bright instead of heavy.',
            },
          ],
        },
        {
          theme: 'Setting & Dining Atmosphere',
          jaTheme: '店の佇まいと食卓の空気',
          items: [
            {
              term: 'hole-in-the-wall',
              pos: 'noun',
              depth: 'core',
              meaning: 'A tiny, modest, easily overlooked eatery known locally for terrific food.',
              example: 'The best dumplings in town come from a six-stool hole-in-the-wall beside the bus depot.',
            },
            {
              term: 'counter seat',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A stool facing the open kitchen where you watch cooks work up close.',
              example: 'Grabbing a counter seat lets you smell toasted garlic before the bowl even lands.',
            },
            {
              term: 'clatter of bowls',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The brisk ceramic percussion of a busy kitchen serving regulars.',
              example: 'Between the clatter of bowls and the hiss of the wok, nobody minds eating shoulder to shoulder.',
            },
            {
              term: 'unassuming',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Plain and modest on the outside, letting the food speak for itself.',
              example: 'From the street it looks completely unassuming, with a faded plastic menu taped inside the glass.',
            },
          ],
        },
        {
          theme: 'Cravings & Loyalty',
          jaTheme: 'また通いたくなる理由',
          items: [
            {
              term: 'go-to',
              pos: 'adj',
              depth: 'core',
              meaning: 'The dependable favorite you turn to first whenever you want something reliably comforting.',
              example: 'After a long Friday, that corner taco truck is my reliable go-to.',
            },
            {
              term: 'hit the spot',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Satisfy hunger, cold, or fatigue with exact, immediate relief.',
              example: 'On a rainy walk home, iced coffee feels wrong, while hot spiced chai hits the spot.',
            },
            {
              term: 'keep coming back',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Return regularly over months or years out of genuine loyalty.',
              example: 'It is the warm hospitality as much as the crispy noodles that keeps me coming back.',
            },
            {
              term: 'never disappoints',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Maintains consistent quality every single time you visit.',
              example: 'I have brought four visiting friends there, and the cardamom toast never disappoints.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'You smell [aroma cue] half a block before you spot [small visual detail of the place].',
          note: 'Drops the reader straight into sensory anticipation.',
        },
        {
          frame: 'What separates their [dish] from ordinary versions is the balance between [texture/flavor A] and [texture/flavor B].',
          note: 'Teaches precise culinary contrast instead of vague praise.',
        },
      ],
      distinctions: [
        {
          pair: 'crispy vs. crunchy',
          difference: 'Crispy describes thin, delicate, brittle texture that shatters lightly (potato chips, fried shallots, flaky pastry); crunchy describes denser, louder chewing resistance (carrots, roasted almonds, thick crust).',
        },
        {
          pair: 'rich vs. heavy',
          difference: 'Rich praises deep, satisfying flavor from butter, cream, or long simmering; heavy suggests food that feels overly greasy or leaves you sluggish afterward.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'The First Bite or Sip',
          prompt: 'Describe the exact contrast of temperature, texture, and flavor in the first bite or sip (without using "good" or "delicious").',
        },
        {
          id: 'w2',
          label: 'The Room, Cart, or Table Around It',
          prompt: 'Where do you eat this favorite? Note two details about the seating, lighting, steam, or kitchen sounds.',
        },
        {
          id: 'w3',
          label: 'The Secret Balance',
          prompt: 'What single small garnish, seasoning, or cooking step makes this version better than ordinary ones?',
        },
        {
          id: 'w4',
          label: 'The Mood That Sends You Back',
          prompt: 'What kind of day, weather, or feeling makes you crave returning to this exact dish or spot?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Tuesday Nights at the Dumpling Counter',
        text: 'My favorite eating spot in the city is a tiny hole-in-the-wall dumpling shop two streets over from the subway. It has only ten counter seats, a steamed-up glass window, and a menu printed on a single yellow sheet taped beside the register. You smell toasted sesame oil and ginger the moment you pull open the heavy aluminum door.\n\nI almost always order the pan-fried pork and chive dumplings along with a small bowl of hot sour soup. What makes them my go-to meal is the contrast in every bite: the bottoms come off the iron skillet golden and crispy, while the tops stay soft and chewy, bursting with savory broth as soon as you dip them in tangy black vinegar. The cooks work fast, bowls clatter behind the counter, and nobody minds if you eat alone in a winter coat. After a long workday, ten minutes on one of those vinyl stools hits the spot every single time.',
        craftNote: 'Replaces generic praise with crisp culinary contrast (crispy bottom vs. soft chewy top, savory broth vs. tangy vinegar) and lively counter details.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'Why I Cross Town for One Iced Hojicha Latte',
        text: 'Most people have a favorite dinner restaurant; mine is a quiet tea stand wedged beside a florist where I stop every Saturday afternoon for an iced roasted green tea latte. The owner whisks finely ground hojicha by hand into warm water before pouring it slowly over cold oat milk and clear ice cubes. Unlike sugary chain drinks that taste mostly like vanilla syrup, hers stays earthy, lightly smoky, and barely sweet, letting the toasted tea leaf carry the whole cup.\n\nPart of why I keep coming back has nothing to do with caffeine. The stand has no indoor seating - only a narrow wooden ledge along the brick wall and two milk crates turned upside down in the shade. Leaning there with a cold cup sweating against my palm while customers carry out bundles of eucalyptus next door has become my favorite weekend pause. Whenever out-of-town friends ask where I actually spend my own money, I walk them straight to that brick wall first.',
        craftNote: 'Describes the preparation and flavor profile with clean precision, then connects the drink to an unhurried Saturday neighborhood ritual.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'Smoke, Lime, and Folding Plastic Stools',
        text: 'Every Friday at dusk, a charcoal grill flares to life beneath a blue vinyl tarp beside the hardware store parking lot, sending woodsmoke and toasted cumin drifting halfway down the block. There is no sign, no reservations list, and no table taller than your knees - only red plastic stools arranged around a cart where a husband-and-wife team press fresh corn masa into thin tortillas and lay thin strips of marinated beef directly over glowing embers.\n\nStanding in line, you watch the choreography up close: a quick hiss as meat hits iron, the sharp chop of raw white onion and cilantro on a scarred tree-trunk block, the bright snap of fresh lime squeezed right into your paper-lined basket. The tortillas arrive warm and pliable, cradling meat charred faintly at the edges yet tender inside, cut cleanly by a tangy green salsa that wakes up the back of your throat without drowning out the corn. Everything about the setup is completely unassuming, yet sitting on a low red stool under streetlights with lime juice drying on your fingertips feels far richer than half the candlelit dining rooms downtown.',
        craftNote: 'Uses layered sensory detail (woodsmoke, scarred chopping block, pliable masa, tangy green salsa) to celebrate street-food craft without calling it "tasty" once.',
      },
    ],
  },

  'c06-002': {
    id: 'c06-002',
    intro: 'A home recipe rarely sounds like a laboratory manual. It lives in visual cues, pan sounds, and the voice of the person who stood beside the stove showing you when to lower the heat.',
    jaIntro: '家庭のレシピは実験の手順書とは違います。鍋の湯気や焼き色のサイン、そして隣で「そろそろ弱火に」と教えてくれた誰かの声と一緒に思い出してみましょう。',
    styles: ['Descriptive', 'Personal', 'Narrative'],
    lexicon: {
      groups: [
        {
          theme: 'Stovetop Verbs & Heat Control',
          jaTheme: '火加減と調理の動詞',
          items: [
            {
              term: 'simmer',
              pos: 'verb',
              depth: 'core',
              meaning: 'Cook gently just below a full boil so tiny bubbles break calmly along the edges.',
              example: 'Lower the flame and let the tomato sauce simmer uncovered for fifteen minutes.',
            },
            {
              term: 'saute',
              pos: 'verb',
              depth: 'core',
              meaning: 'Cook chopped ingredients briskly in a thin coat of hot oil while stirring often.',
              example: 'Saute the sliced garlic and ginger just until fragrant, before the edges brown.',
            },
            {
              term: 'whisk',
              pos: 'verb',
              depth: 'core',
              meaning: 'Beat eggs, batter, or dressing swiftly to blend air and smooth out lumps.',
              example: 'Whisk three eggs with a pinch of salt and a splash of cold water until pale yellow.',
            },
            {
              term: 'drizzle',
              pos: 'verb',
              depth: 'core',
              meaning: 'Pour a light, thin ribbon of oil, honey, or sauce slowly over food.',
              example: 'Finish the warm soup by drizzling toasted sesame oil across the top.',
            },
            {
              term: 'turn golden',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Brown gently into a crisp, warm amber shade in a pan or oven.',
              example: 'Leave the onions untouched for two minutes until their edges turn golden.',
            },
          ],
        },
        {
          theme: 'Timing, Proportion & Kitchen Feel',
          jaTheme: '目分量と五感のタイミング',
          items: [
            {
              term: 'a pinch of',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The tiny amount of salt or spice held cleanly between thumb and forefinger.',
              example: 'Add a pinch of red pepper flakes right before turning off the burner.',
            },
            {
              term: 'eyeball',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Measure ingredients casually by sight rather than using measuring spoons.',
              example: 'My grandmother never owned a measuring cup; she taught me to eyeball the soy sauce by color.',
            },
            {
              term: 'by feel',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Judge texture, heat, or readiness through touch, smell, and sound rather than a timer.',
              example: 'After making pancakes twenty Sundays in a row, you flip them completely by feel.',
            },
            {
              term: 'come together',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Blend smoothly from separate ingredients into a finished, cohesive dish.',
              example: 'Once you stir in a ladle of starchy pasta water, the sauce comes together in seconds.',
            },
          ],
        },
        {
          theme: 'Passing Recipes Down',
          jaTheme: '味を受け継ぎ、自分のものにする',
          items: [
            {
              term: 'hand down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Pass a family recipe, skill, or tradition to a younger generation.',
              example: 'My aunt handed down her skillet cornbread recipe on an oil-stained index card.',
            },
            {
              term: 'by heart',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Known completely from memory without needing to check written steps.',
              example: 'It is the one weeknight stew I can cook half-asleep completely by heart.',
            },
            {
              term: 'tweak',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Adjust a recipe gently to fit your own taste or pantry.',
              example: 'I still follow my roommate\'s base method, though I tweak it with extra lemon zest.',
            },
            {
              term: 'staple',
              pos: 'noun',
              depth: 'core',
              meaning: 'A simple, dependable dish or ingredient kept regularly in your weekly rotation.',
              example: 'Scallion egg fried rice became a weekday staple the month I moved into my first studio.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'You know it is ready not by checking a timer, but when [visual, scent, or sound cue].',
          note: 'Captures how real home cooks read heat and timing.',
        },
        {
          frame: '[Person] never wrote the measurements down; instead, they showed me how to [practical sensory cue].',
          note: 'Weaves the human teacher directly into the cooking instructions.',
        },
      ],
      distinctions: [
        {
          pair: 'simmer vs. boil',
          difference: 'Boil means rapid, churning bubbles at full heat (great for pasta); simmer means gentle, occasional bubbles at low heat so broths stay clear and ingredients soften without breaking apart.',
        },
        {
          pair: 'season vs. spice',
          difference: 'Season usually refers to balancing overall flavor with salt, pepper, and acid; spice means adding aromatic spices or chili heat.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'The Dish & Its Teacher',
          prompt: 'Name the simple dish (5-7 ingredients max) and recall who taught you - or what kitchen moment forced you to learn it.',
        },
        {
          id: 'w2',
          label: 'Three Sensory Checkpoints',
          prompt: 'Instead of only listing minutes, jot three cues that tell you each step worked (smell of garlic, glossy sauce, crisp edges, tiny bubbles).',
        },
        {
          id: 'w3',
          label: 'The One Easy Mistake to Avoid',
          prompt: 'What tiny slip ruins this simple dish (pan too hot, crowding the skillet, skipping salt) that your teacher warned you about?',
        },
        {
          id: 'w4',
          label: 'Your Own Small Tweak',
          prompt: 'How do you make the recipe slightly yours today when you cook it alone?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'My Roommate\'s Ten-Minute Tomato Egg Stir-Fry',
        text: 'The simplest recipe I cook by heart is Chinese-style tomato and scrambled eggs over hot white rice. My first college roommate, Lin, taught me how to make it during finals week when our refrigerator held almost nothing else. All it takes is three eggs, two ripe tomatoes cut into wedges, a chopped scallion, a pinch of salt, and half a teaspoon of sugar.\n\nFirst, you whisk the eggs gently and scramble them in a warm oiled skillet until they are just set and still glossy, then slide them onto a plate. Next, you saute the tomato wedges in the same pan until their juices soften into a bright red sauce. Once you fold the eggs back in with a pinch of sugar to balance the sharp acidity, everything comes together in less than two minutes. Whenever I feel too tired to cook properly, this ten-minute pan meal still rescues my evening.',
        craftNote: 'Walks cleanly through a 5-ingredient method using accurate stovetop verbs (whisk, scramble, saute, fold) while grounding the dish in a college friendship.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Garlic, Olive Oil, and Starchy Pasta Water',
        text: 'When I moved into my first apartment, my older brother came over with a bag of bronze-cut spaghetti and taught me aglio e olio, warning me that a four-ingredient recipe leaves nowhere to hide. You boil heavily salted water, slice four cloves of garlic paper-thin, and warm them slowly in generous olive oil over the lowest possible flame. The whole secret lies in patience: you let the garlic shimmer gently with a pinch of chili flakes until the kitchen smells sweet and nutty, stopping the second the edges hint at turning golden.\n\nJust before the pasta finishes, you scoop out half a mug of cloudy cooking water, lift the noodles straight into the oil, and toss briskly off the heat while drizzling in splashes of that starchy water. Almost like magic, the oil and water thicken into a light, silky glaze that clings cleanly to every strand. Finish with chopped parsley and cracked black pepper. My brother never used a measuring spoon once; he simply told me to trust my nose and pull the pan early whenever garlic smells sharp. Years later, I still tweak it with lemon zest, yet his low-flame patience remains the whole recipe.',
        craftNote: 'Highlights kitchen technique through sensory checkpoints (cloudy water, sweet vs. sharp garlic smell, silky glaze) rather than dry bullet points.',
      },
      {
        depth: 'Advanced',
        angle: 'Narrative',
        title: 'Measuring Miso by Color',
        text: 'My grandmother never owned a single measuring spoon she trusted. On winter afternoons when I stood beside her low tiled stove watching her make radish and tofu miso soup, my attempts to scribble neat quantities into a notebook only made her laugh. "Taste the pot, not the paper," she would say, nudging a small wooden tasting spoon toward my wrist.\n\nHer method depended entirely on timing and listening. First, a strip of dried kombu soaked quietly in cold water until tiny pearl bubbles lined the bottom of the pot; she lifted the kelp out just before a boil could turn it bitter. Next came thin half-moons of daikon simmered gently until a wooden chopstick slid cleanly through a slice without resistance. Only after shutting the burner completely off did she hold a mesh strainer beneath the surface and press two spoonfuls of red and white miso through with the back of a ladle, eyeballing the broth until it clouded into warm pale amber. Letting miso boil, she warned, scares away its fragrance. Today, living an ocean away from her kitchen, I still turn off the flame before stirring the paste in, letting that rising cedar-savory steam remind me how much real teaching happens quietly beside a stove.',
        craftNote: 'Turns a simple soup recipe into a tender portrait of intergenerational teaching, anchoring every step in physical cues (pearl bubbles, chopstick test, amber cloud).',
      },
    ],
  },

  'c06-003': {
    id: 'c06-003',
    intro: 'Recommending a traditional dish is a chance to share both craft and context. Describe how the flavors layer together, when people gather to eat it, and why a single bowl can feel like a season or memory.',
    jaIntro: '伝統料理を紹介するときは、味の重なり方だけでなく、どんな季節や集まりで食べられるのかも添えてみましょう。一皿の奥にある暮らしの風景が立ち上がります。',
    styles: ['Descriptive', 'Personal', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Craft, Balance & Deep Flavor',
          jaTheme: '手間・調和・奥行きのある味',
          items: [
            {
              term: 'slow-cooked',
              pos: 'adj',
              depth: 'core',
              meaning: 'Simmered or braised patiently over low heat until flavors deepen and meld.',
              example: 'Good beef pho depends on a slow-cooked bone broth scented with charred star anise.',
            },
            {
              term: 'fragrant',
              pos: 'adj',
              depth: 'core',
              meaning: 'Releasing a warm, inviting aroma of herbs, citrus, rice, or spices.',
              example: 'Lifting the bamboo lid lets out a wave of fragrant steamed ginger and scallion.',
            },
            {
              term: 'fermented',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Aged naturally with salt or cultures to create tangy, savory depth.',
              example: 'Well-aged fermented kimchi gives the stew a lively sharpness that fresh cabbage never could.',
            },
            {
              term: 'layered flavor',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Taste that reveals several distinct notes (sweet, smoky, bright, savory) in sequence.',
              example: 'Each spoonful carries layered flavor: mild sweetness first, followed by warm toasted spice.',
            },
          ],
        },
        {
          theme: 'Seasonality & Gathering',
          jaTheme: '季節感と囲む食卓',
          items: [
            {
              term: 'communal',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Shared straight from central pots or platters rather than plated separately.',
              example: 'Hot pot is a deeply communal winter meal where everyone reaches into the same bubbling clay pot.',
            },
            {
              term: 'pass around',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Hand dishes, garnishes, or flatbreads from person to person around the table.',
              example: 'Before anyone eats, we pass around bowls of pickled onions, herbs, and lime wedges.',
            },
            {
              term: 'centerpiece',
              pos: 'noun',
              depth: 'core',
              meaning: 'The main shared dish anchoring a celebration or family gathering.',
              example: 'A whole braised fish serves as the centerpiece of every Lunar New Year table.',
            },
            {
              term: 'seasonal',
              pos: 'adj',
              depth: 'core',
              meaning: 'Closely tied to a specific time of year when key ingredients peak.',
              example: 'Cold buckwheat noodles dipped in chilled broth feel strictly seasonal once July humidity arrives.',
            },
          ],
        },
        {
          theme: 'Heritage & Personal Meaning',
          jaTheme: '受け継ぐ文化と自分の記憶',
          items: [
            {
              term: 'comfort food',
              pos: 'noun',
              depth: 'core',
              meaning: 'Familiar traditional cooking that brings immediate warmth and emotional relief.',
              example: 'For me, simple rice porridge with pickled plum remains the ultimate comfort food.',
            },
            {
              term: 'regional variation',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Noticeable local differences in ingredients or style from one province or town to another.',
              example: 'Ask five families how to make New Year soup and you will hear five proud regional variations.',
            },
            {
              term: 'rooted in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Shaped historically by local climate, harvests, and everyday necessity.',
              example: 'Pickling root vegetables for winter is rooted in centuries of long snowy months.',
            },
            {
              term: 'carry memory',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Hold family voices, holidays, and childhood scenes inside a single familiar taste.',
              example: 'Even one spoonful of toasted sesame rice cake carries the memory of my grandfather\'s laugh.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'If you visit [country or region] for the first time, skip [overexposed cliché] and look instead for [traditional dish].',
          note: 'Hooks the reader with generous, insider-style recommendation.',
        },
        {
          frame: 'What makes [dish] special is not rare ingredients, but the way [cooking method or gathering habit] brings people together.',
          note: 'Links culinary simplicity directly to cultural warmth.',
        },
      ],
      distinctions: [
        {
          pair: 'traditional vs. authentic',
          difference: 'Traditional describes long-standing customs passed across generations; authentic means faithful to original ingredients and methods rather than simplified for mass appeal.',
        },
        {
          pair: 'hearty vs. filling',
          difference: 'Hearty praises warm, robust, deeply nourishing meals (stews, thick soups, baked grains); filling simply means heavy enough to end hunger quickly.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'The Dish You Recommend First',
          prompt: 'Pick one traditional dish from your home culture (everyday or celebratory) that you wish an outsider could try properly.',
        },
        {
          id: 'w2',
          label: 'How It Tastes, Smells & Looks',
          prompt: 'Explain the key ingredients and textures plainly to someone who has never eaten it before.',
        },
        {
          id: 'w3',
          label: 'When and How People Eat It',
          prompt: 'Is it eaten during cold winters, summer festivals, Sunday family lunches, or late-night stalls? How is it served or shared?',
        },
        {
          id: 'w4',
          label: 'What It Means to You Personally',
          prompt: 'Attach one small personal scene or family habit that explains why this dish stays close to your heart.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Winter Evenings Around a Pot of Oden',
        text: 'If you ever visit Japan in December or January, I strongly recommend trying oden, a traditional winter simmered dish that you can find both in family kitchens and steaming behind shop counters. It looks very simple at first: large pieces of white daikon radish, boiled eggs, fish cakes, tofu, and chewy konjac slowly cooked in a light, golden dashi broth made from kelp and bonito.\n\nWhat makes oden wonderful is how patiently every ingredient absorbs the fragrant savory broth. The radish turns soft enough to split cleanly with chopsticks, and a tiny dab of sharp yellow mustard on the edge of the bowl wakes up the mild flavors. For me, oden is pure comfort food. Growing up, my mother kept a big clay pot warming on the stove whenever sleet tapped the windows, and we would ladle out our favorite pieces together around the low table. It is not flashy banquet food, yet nothing feels more welcoming on a freezing night.',
        craftNote: 'Explains an unfamiliar dish clearly without jargon, naming exact textures, condiment contrast (sharp yellow mustard), and seasonal family context.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'A Sunday Pot of Kimchi Jjigae',
        text: 'When friends ask which traditional Korean dish really explains home cooking to me, I skip the dramatic barbecue grills and point straight to kimchi jjigae - a bubbling, deeply savory stew made from well-fermented napa cabbage kimchi, sliced pork belly, soft tofu, and scallions. The trick is using older, sour kimchi that has sat in the refrigerator for weeks; fresh crisp kimchi makes a flat soup, whereas aged kimchi unlocks a bright, tangy depth as it simmers.\n\nIn my family, this stew never waited for a formal holiday. It appeared whenever the air turned brisk, whenever someone came home with a cold, or whenever all four of us finally overlapped on a Sunday evening. Served communal-style right in the center of the table alongside steaming short-grain rice and small side dishes we pass around, the red broth smells fiercely of garlic, chili, and toasted sesame. Every household swears by its own regional variation - some add canned tuna, others swear by anchovy stock - yet for me, the sound of that clay pot still sizzling when it lands on the wooden trivet carries every noisy, affectionate winter dinner I grew up with.',
        craftNote: 'Highlights an authentic culinary secret (aged sour kimchi vs. fresh) and blends communal dining habits cleanly with warm family memory.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'Tamales and the Assembly Line of December',
        text: 'You cannot understand Mexican tamales properly if you only meet one unwrapped on a restaurant plate. At their simplest, tamales are tender parcels of whipped corn masa filled with slow-cooked shredded pork in earthy red chili sauce, or roasted poblano strips and melting cheese, folded inside soaked dried corn husks and steamed until fragrant. When you peel the damp husk back, steam curls upward carrying the sweet, nutty scent of nixtamalized corn and toasted guajillo peppers, and the masa yields gently under a fork without crumbling.\n\nYet the real heart of the dish is communal labor. In my mother\'s family, making tamales is a December centerpiece that turns the entire kitchen into an unhurried assembly line spanning three generations. My aunts soak husks and argue fondly over how much salt the salsa needs; cousins spread smooth ribbons of masa with the backs of metal spoons; younger kids sneak bites of warm filling before the tall aluminum steamer goes onto the stove. Rooted in centuries of harvest celebration, tamales taste richer because you literally taste the hours of shared conversation folded inside every husk. Recommending one means inviting someone not just to a flavor, but to a table where nobody eats alone.',
        craftNote: 'Moves effortlessly from sensory anatomy of the food (damp husk, sweet corn steam, yielding masa) into the communal kitchen choreography that gives the dish its meaning.',
      },
    ],
  },

  'c06-008': {
    id: 'c06-008',
    intro: 'Street food and spicy heat both invite strong personal preferences. Rather than just saying "I like it" or "it is too hot," describe the exact sizzle, aroma, level of heat, and personal boundary where pleasure meets overload.',
    jaIntro: '屋台料理や辛い食べ物には、それぞれの好みと許容ラインがあります。単に「好き・苦手」と言うだけでなく、鉄板の音や香りの立ち方、辛さが心地よい境界線まで描いてみましょう。',
    styles: ['Conversational', 'Descriptive', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Street-Stall Energy & Craft',
          jaTheme: '屋台の活気と手さばき',
          items: [
            {
              term: 'sizzle',
              pos: 'verb',
              depth: 'core',
              meaning: 'Make a sharp, energetic hissing sound as oil, batter, or meat hits hot iron.',
              example: 'Thin rice crepes sizzle across the flat griddle while customers lean over the counter.',
            },
            {
              term: 'fresh off the griddle',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Handed to you immediately from the hot cooking plate, still crisp and steaming.',
              example: 'Scallion pancakes taste twice as lively when eaten fresh off the griddle in a paper sleeve.',
            },
            {
              term: 'charcoal grill',
              pos: 'noun',
              depth: 'core',
              meaning: 'An open brazier burning glowing wood embers that infuse skewers with smoke.',
              example: 'Smoke from the sidewalk charcoal grill draws commuters half a block out of their way.',
            },
            {
              term: 'bustling stall',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A lively roadside food stand surrounded by brisk orders and quick hands.',
              example: 'I always trust a bustling stall with a short, focused menu over an empty dining room.',
            },
          ],
        },
        {
          theme: 'Shades & Rhythms of Heat',
          jaTheme: '辛さの質と広がり方',
          items: [
            {
              term: 'slow burn',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Warm chili heat that builds gradually after several bites rather than shocking instantly.',
              example: 'I prefer a fragrant slow burn to sauces designed purely to make your eyes water.',
            },
            {
              term: 'tingle',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Create a bright, buzzing prickle across the tongue and lips, as Sichuan peppercorn does.',
              example: 'Crushed Sichuan peppercorns make your lips tingle even before the red chili kicks in.',
            },
            {
              term: 'fiery',
              pos: 'adj',
              depth: 'core',
              meaning: 'Intensely spicy and hot right from the first taste.',
              example: 'One spoonful of that fiery green papaya salad had me reaching immediately for sticky rice.',
            },
            {
              term: 'mellow out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Soften sharp heat with rich, cool, or starchy ingredients like coconut milk or yogurt.',
              example: 'A spoonful of cool cucumber yogurt helps mellow out the roasted chili paste.',
            },
            {
              term: 'tolerance',
              pos: 'noun',
              depth: 'core',
              meaning: 'How much chili heat your palate can comfortably enjoy.',
              example: 'My spice tolerance climbed dramatically after spending a summer eating street noodles in Taipei.',
            },
          ],
        },
        {
          theme: 'Flavor Balance & Personal Boundaries',
          jaTheme: '味の調和と自分の境界線',
          items: [
            {
              term: 'overpower',
              pos: 'verb',
              depth: 'core',
              meaning: 'Drown out delicate underlying flavors with excessive heat, salt, or grease.',
              example: 'When heat overpowers the herbs and broth, eating turns into a stunt instead of dinner.',
            },
            {
              term: 'brighten',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Wake up rich or heavy flavors with a sharp touch of chili, ginger, or lime.',
              example: 'A tiny dash of chili oil brightens plain noodle soup immediately.',
            },
            {
              term: 'draw the line at',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Set a clear personal limit you prefer not to cross.',
              example: 'I love warm curries, yet I draw the line at novelty wings served with a waiver.',
            },
            {
              term: 'take a chance on',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Try an unfamiliar stall or dish out of curiosity rather than playing it safe.',
              example: 'Taking a chance on a crowded night-market cart usually pays off.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When spice [brightens / complements] a dish, I love it; the moment it starts to overpower [other flavors], I step back.',
          note: 'Articulates a nuanced palate boundary cleanly.',
        },
        {
          frame: 'Half the pleasure of street food is watching [specific craft detail] happen inches away before eating it warm in your hands.',
          note: 'Captures the theater and immediacy of roadside cooking.',
        },
      ],
      distinctions: [
        {
          pair: 'spicy vs. hot',
          difference: 'Hot is ambiguous because it means either high temperature (steaming soup) or chili heat; spicy clearly points to chili peppers or aromatic warming spices.',
        },
        {
          pair: 'flavorful vs. overpowering',
          difference: 'Flavorful praises vivid, balanced taste where ingredients work together; overpowering means one element (heat, garlic, vinegar) dominates so hard that everything else disappears.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Your Honest Relationship With Street Food',
          prompt: 'Do open-air stalls and night markets excite your curiosity, or do crowds, standing up to eat, and food safety concerns make you cautious?',
        },
        {
          id: 'w2',
          label: 'Where Your Spice Line Sits',
          prompt: 'Describe your real heat threshold: mild ginger warmth, medium slow burn, lip-tingling peppercorns, or full fiery sweat?',
        },
        {
          id: 'w3',
          label: 'One Vivid Stall or Spicy Dish',
          prompt: 'Recall one concrete street snack or spicy plate (sound of the griddle, paper wrapper, flavor after three bites) that proves your point.',
        },
        {
          id: 'w4',
          label: 'The Ideal Balance',
          prompt: 'What turns heat or roadside eating from a reckless dare into genuine pleasure for you?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Love the Night Market, Respect the Chili Spoon',
        text: 'I am a huge fan of street food, mostly because everything is cooked right in front of you and handed over fresh off the griddle. Watching a vendor flip crispy takoyaki balls with two steel picks or slide skewers off a charcoal grill makes eating feel lively and immediate. You usually get one focused dish the cook has practiced thousands of times, served hot in a simple paper boat for a few dollars.\n\nWith spicy food, however, I know my exact limit. I enjoy a warm slow burn that brightens soup or noodles, like fresh ginger, black pepper, or a modest spoonful of red chili oil. Once a dish turns fiercely fiery, though, heat overpowers everything else on the plate and I stop tasting the herbs or broth. For me, the best street meal sits right in that cheerful middle ground: crisp, steaming, lightly spicy, and eaten standing near the curb with a cold drink in the other hand.',
        craftNote: 'Separates enthusiastic enjoyment of street-food immediacy from a clear, honest personal spice boundary using natural conversational rhythm.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'How I Learned to Trust a Medium Flame',
        text: 'Growing up in a household where black pepper counted as adventurous, I avoided spicy food well into my twenties. That changed during a rainy evening at a bustling street market in Bangkok, where a friend coaxed me into taking a chance on a roadside stall turning out smoky stir-fried wide noodles. The vendor asked for my heat level, held up a single dried red chili with a raised eyebrow, and tossed it into the screaming-hot wok alongside charred greens, garlic, and sweet dark soy.\n\nTwo bites in, my face warmed up, yet instead of burning blindly, the chili woke up the sweetness of the caramelizing noodles and the sharp squeeze of lime on the side. That plate showed me the difference between thoughtful spice and macho heat. I still draw the line at extreme pepper challenges that leave you gulping milk in misery, and I remain a bit picky about street stalls - I always look for high turnover and a blazing grill. Even so, trading cautious habits for a modest spoonful of toasted chili flakes has opened up half the neighborhood kitchens around me.',
        craftNote: 'Uses a specific turning-point plate of street noodles to contrast flavorful heat with novelty stunts, while staying honest about practical street-food habits.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'Theater Under Bare Bulbs',
        text: 'A formal restaurant hides its labor behind swinging kitchen doors; street food turns cooking into open-air percussion. Stand beside a busy night-market cart after rain and every sense wakes at once: oil snapping in seasoned cast iron, shallots blistering sweet and crisp, white steam fogging bare overhead bulbs while a vendor parcels out skewers without dropping a beat. Because space is tight and margins are thin, great street stalls strip cooking down to pure instinct - heat, timing, acid, and crunch.\n\nSpice belongs naturally inside that rhythm when it works like a lens rather than a wall. Take good Sichuan cold noodles dressed in dark vinegar, sesame paste, and roasted chili oil steeped with star anise and numbing peppercorns. The first forkful cools the tongue; the second brings a citrusy tingle across the lips; only by the fourth bite does a steady, glowing heat rise up to carry the nutty richness of the sauce. When spice is layered with that kind of restraint, even a paper bowl eaten on a crooked plastic stool feels less like a snack than a small, exhilarating act of culinary balance.',
        craftNote: 'Contrasts formal dining with open-air craft, then traces a single dish across four successive bites to demonstrate layered heat rather than mere intensity.',
      },
    ],
  },

  'c06-009': {
    id: 'c06-009',
    intro: 'Cooking for someone you care about is a quiet way of paying attention. Think less about showing off complicated techniques and more about what would make that specific person relax the second they sit down.',
    jaIntro: '大切な人のために料理を選ぶことは、その人を思い浮かべる時間でもあります。難しい技巧を競うより、相手が席に着いた瞬間にほっと笑顔になる一皿を考えてみましょう。',
    styles: ['Personal', 'Descriptive', 'Narrative'],
    lexicon: {
      groups: [
        {
          theme: 'Thoughtful Preparation & Pacing',
          jaTheme: '心を込めた下ごしらえと段取り',
          items: [
            {
              term: 'from scratch',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Prepared entirely from basic fresh ingredients rather than packaged mixes.',
              example: 'For her birthday, I would simmer the mushroom broth from scratch the evening before.',
            },
            {
              term: 'prep ahead',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Chop, marinate, or cook parts of a meal early so you can relax with your guest.',
              example: 'Choosing a stew I can prep ahead means I am sitting at the table instead of stressing at the stove.',
            },
            {
              term: 'marinate',
              pos: 'verb',
              depth: 'core',
              meaning: 'Soak fish, meat, or tofu in herbs, citrus, or sauce so flavor sinks deeply in.',
              example: 'I would marinate the salmon in white miso and ginger overnight before broiling it.',
            },
            {
              term: 'set the table',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Arrange plates, cloth napkins, glasses, and lighting thoughtfully before guests arrive.',
              example: 'Setting the table with mismatched ceramic bowls and two small candles changes the whole room.',
            },
          ],
        },
        {
          theme: 'Table Warmth & Atmosphere',
          jaTheme: '食卓のぬくもりと会話の余白',
          items: [
            {
              term: 'second helping',
              pos: 'noun',
              depth: 'core',
              meaning: 'Another serving scooped gladly after finishing the first plate.',
              example: 'Seeing a guest quietly reach for a second helping is the highest compliment in any kitchen.',
            },
            {
              term: 'linger over',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Stay comfortably talking around the table long after plates are empty.',
              example: 'We would linger over sliced pears and hot roasted tea until midnight.',
            },
            {
              term: 'unhurried',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Relaxed and unpressured, leaving room for conversation between courses.',
              example: 'The goal is an unhurried evening rather than a stiff five-course performance.',
            },
            {
              term: 'warmth',
              pos: 'noun',
              depth: 'core',
              meaning: 'Both cozy kitchen heat and affectionate emotional ease.',
              example: 'A bubbling casserole brings immediate warmth into a drafty January apartment.',
            },
          ],
        },
        {
          theme: 'Attention & Care Through Food',
          jaTheme: '料理に込める思いやり',
          items: [
            {
              term: 'tailor to',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Adapt ingredients or flavors thoughtfully to one specific person\'s tastes.',
              example: 'I would tailor the menu to my dad\'s tastes: crisp salads, light broth, and zero heavy cream.',
            },
            {
              term: 'labor of love',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Something time-consuming done joyfully for someone rather than for convenience.',
              example: 'Folding sixty dumplings by hand on a Saturday afternoon is a quiet labor of love.',
            },
            {
              term: 'crowd-pleaser',
              pos: 'noun',
              depth: 'core',
              meaning: 'A dependable, generous dish nearly everyone enjoys without hesitation.',
              example: 'Roast chicken with lemon and potatoes is an honest crowd-pleaser that never feels fussy.',
            },
            {
              term: 'show care',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Express affection through practical, attentive action rather than speeches.',
              example: 'Remembering someone hates raw cilantro is a small, real way to show care.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I would skip anything fussy that traps me at the stove and cook [dish] instead, because [reason tied to this guest].',
          note: 'Shows thoughtful hosting instinct immediately.',
        },
        {
          frame: 'Because [person] has spent years cooking for everyone else, I want them to sit down with [drink or comfort] while [kitchen scene].',
          note: 'Frames the meal around emotional reciprocity.',
        },
      ],
      distinctions: [
        {
          pair: 'homemade vs. from scratch',
          difference: 'Homemade means cooked at home (which can still use good store-bought broth or pasta); from scratch stresses building key components (dough, stock, sauce) entirely from raw basics.',
        },
        {
          pair: 'generous vs. extravagant',
          difference: 'Generous describes abundant, welcoming warmth (extra bread, second helpings, unhurried care); extravagant suggests costly, showy luxury meant to impress.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Who Is Sitting Across From You?',
          prompt: 'Choose one real person (a parent, partner, close friend, mentor, or sibling) and note two small facts about what they love or avoid eating.',
        },
        {
          id: 'w2',
          label: 'The Menu Chosen Specifically for Them',
          prompt: 'Pick one main dish and one simple side or drink tailored to their tastes (not an intimidating restaurant stunt).',
        },
        {
          id: 'w3',
          label: 'The Kitchen Smells & Table Mood',
          prompt: 'What would greet them when they walk through your front door (smell of roasted rosemary, warm light, quiet music, an apron waiting)?',
        },
        {
          id: 'w4',
          label: 'What You Are Quietly Saying With This Meal',
          prompt: 'If this meal stood in for a thank-you or reassurance you rarely say aloud, what would it communicate?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Roast Chicken and Warm Bread for My Mother',
        text: 'If I could cook one unhurried dinner for someone special, I would cook for my mother, who spent twenty years making weeknight meals for our whole family without ever making a fuss about it. Instead of trying something complicated that would keep me stressed over four pans, I would make a simple roast chicken tucked over potatoes, carrots, and halved lemons, along with a crisp green salad and a warm loaf of crusty bread.\n\nBecause the chicken roasts quietly in the oven for an hour, I could prep ahead and actually sit beside her at the kitchen table with two cups of hot tea while the apartment fills with the smell of rosemary and garlic. My mom hates being fussed over, so I would keep the table relaxed: cloth napkins, low lamplight, and zero rush to clear the plates. Seeing her lean back, enjoy a second helping, and not wash a single dish all night would say thank you better than any store-bought gift.',
        craftNote: 'Centers the menu choice directly on the guest\'s personality (no fuss, unhurried time together) using warm, grounded everyday English.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Handmade Mushroom Ravioli on a Rainy Birthday',
        text: 'For my closest friend Maya, who has worked exhausting hospital shifts all winter, I would spend a quiet Saturday afternoon making brown-butter mushroom ravioli completely from scratch. Mixing flour and egg yolks into smooth yellow dough, rolling it paper-thin, and pressing roasted cremini mushrooms and thyme inside each little square is a genuine labor of love - the kind of patient kitchen work nobody has time to do for themselves after twelve hours on their feet.\n\nWhen she stepped inside out of the cold, I would hand her a glass of chilled sparkling water with a twist of grapefruit and tell her to drop her backpack on the sofa. Five minutes later, I would slip the tender pasta into simmering salted water while butter foamed gently in a wide skillet with crisp sage leaves until it smelled toasted and nutty. Served in warmed stoneware bowls topped with shaved Parmesan and cracked black pepper, each bite is rich, earthy, and gentle. We would eat slowly, trade messy stories from the week, and linger over sliced blood oranges long after the plates went cold.',
        craftNote: 'Captures the tactile care of making pasta from scratch alongside rich aroma cues (foaming brown butter, crisp sage, grapefruit twist).',
      },
      {
        depth: 'Advanced',
        angle: 'Narrative',
        title: 'A Quiet Table for Two After a Hard Month',
        text: 'Cooking for my younger brother takes careful calibration: he loves bold food, notices every shortcut, and gets embarrassed the second an evening feels too sentimental. Knowing he just wrapped up a grueling licensing exam, I would tailor the night to quiet celebration rather than speeches. By three o\'clock, I would have a pot of Japanese curry simmering slowly from caramelized onions, grated apple, ginger, and toasted spices, paired with a crisp cabbage slaw dressed in rice vinegar to cut cleanly through the warmth.\n\nWhen his knuckles rap twice on the apartment door at seven, the hallway already smells deep and savory, telling him dinner is nearly ready without my having to announce it. I would set the table with two deep bowls, cold barley tea, and small dishes of crunchy red pickles we used to fight over as kids. As soon as he scoops the first spoonful of steaming rice and glossy sauce, his shoulders drop an inch - the exact quiet signal I hoped for. Good hosting rarely needs white tablecloths or grand toasts; sometimes it simply means noticing someone is tired, prepping ahead so the room stays calm, and placing a hot, generous bowl squarely in front of them.',
        craftNote: 'Treats cooking as nuanced emotional literacy, grounding affection in specific fraternal quirks, aroma, and one physical cue ("his shoulders drop an inch").',
      },
    ],
  },

  // =========================================================================
  // t08-b: Everyday Meals, Cravings & Sensory Kitchens (5 prompts)
  // =========================================================================

  'c06-004': {
    id: 'c06-004',
    intro: 'An ideal breakfast is half menu and half morning mood. Notice the contrast between warm bread and cool fruit, the first sound of a kettle, and what it feels like to sit down with nowhere to rush.',
    jaIntro: '理想の朝ごはんは、メニューだけでなく朝の空気そのものです。焼きたてのパンや湯気、冷たい果実のコントラスト、急かされない時間の心地よさまで描いてみましょう。',
    styles: ['Descriptive', 'Personal', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Morning Plates & Textures',
          jaTheme: '朝の食卓の食感と温もり',
          items: [
            {
              term: 'crusty',
              pos: 'adj',
              depth: 'core',
              meaning: 'Having a crisp, crackly outer shell around a soft, warm interior.',
              example: 'Two thick slices of crusty sourdough toast need little more than salted butter.',
            },
            {
              term: 'runny yolk',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A softly cooked egg center that flows warm and rich across toast or rice.',
              example: 'Breaking a glossy, runny yolk over crisp fried potatoes is half the joy of Sunday.',
            },
            {
              term: 'flaky',
              pos: 'adj',
              depth: 'core',
              meaning: 'Baked in delicate, buttery layers that separate lightly with each bite.',
              example: 'A warm, flaky croissant leaves a small snowfall of crumbs across the napkin.',
            },
            {
              term: 'piping hot',
              pos: 'adj',
              depth: 'core',
              meaning: 'Freshly steamed or toasted, still releasing warmth as it hits the plate.',
              example: 'I love a bowl of piping hot miso soup paired with crisp grilled mackerel.',
            },
            {
              term: 'toasted',
              pos: 'adj',
              depth: 'core',
              meaning: 'Lightly browned by dry heat until fragrant and crisp.',
              example: 'The smell of toasted sesame and bread wakes the kitchen faster than an alarm.',
            },
          ],
        },
        {
          theme: 'Beverages, Steam & Aroma',
          jaTheme: '飲み物・湯気・朝の香り',
          items: [
            {
              term: 'freshly brewed',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Just made from ground coffee beans or loose tea leaves.',
              example: 'A mug of freshly brewed dark roast anchors the whole table before anyone speaks.',
            },
            {
              term: 'aroma',
              pos: 'noun',
              depth: 'core',
              meaning: 'A warm, rich, inviting smell rising from food, coffee, or baking bread.',
              example: 'The toasted aroma of coffee and cinnamon drifts down the hallway by seven.',
            },
            {
              term: 'steep',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Let tea leaves rest in hot water so flavor and color unfold gently.',
              example: 'While the eggs cook, I let roasted green tea steep in a small clay pot.',
            },
            {
              term: 'sip slowly',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Drink small, unhurried amounts while enjoying warmth and stillness.',
              example: 'On rare free mornings, I sit by the window and sip slowly without glancing at email.',
            },
          ],
        },
        {
          theme: 'Unhurried Morning Rhythm',
          jaTheme: '急かされない朝の過ごし方',
          items: [
            {
              term: 'no alarm',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Waking naturally with daylight instead of a jolting clock.',
              example: 'My ideal breakfast starts with no alarm and sunlit curtains stirring gently.',
            },
            {
              term: 'set the tone',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Establish the calm mood or pace for the rest of the day.',
              example: 'Taking twenty quiet minutes over warm toast and fruit sets the tone for the whole weekend.',
            },
            {
              term: 'savor',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Taste and appreciate food or a quiet moment attentively rather than rushing.',
              example: 'Instead of gulping coffee on the train platform, I actually get to savor it.',
            },
            {
              term: 'linger',
              pos: 'verb',
              depth: 'core',
              meaning: 'Stay happily at the table for a second cup even after finishing your plate.',
              example: 'Half of a great breakfast is having time to linger over a second cup of tea.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On weekdays I grab [rushed habit], so my ideal breakfast begins with the simple luxury of [unhurried cue].',
          note: 'Creates crisp contrast between ordinary rushed mornings and an ideal one.',
        },
        {
          frame: 'What pulls the plate together is the balance between [warm/savory item] and [bright/cool item].',
          note: 'Explains why a breakfast feels complete through sensory contrast.',
        },
      ],
      distinctions: [
        {
          pair: 'aroma vs. scent',
          difference: 'Aroma refers specifically to rich, appetizing smells of cooking, coffee, herbs, or baked goods; scent is broader and often delicate (flowers, soap, rain, cedar).',
        },
        {
          pair: 'crispy vs. flaky',
          difference: 'Crispy describes firm, thin crunchiness (toasted bread edges, hash browns); flaky describes delicate, layered pastry that separates softly (croissants, biscuits).',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'The Plate in Three Contrasts',
          prompt: 'Choose 3-4 items on your ideal breakfast table that contrast nicely (warm vs. cool, crisp vs. soft, savory vs. bright fruit).',
        },
        {
          id: 'w2',
          label: 'The Mug or Glass Beside It',
          prompt: 'What exact drink completes this morning (pour-over coffee, roasted tea, cold orange juice, oat milk), and how does it smell or feel?',
        },
        {
          id: 'w3',
          label: 'Light, Sound & Seat',
          prompt: 'Where are you sitting (sunny kitchen counter, balcony chair, quiet diner booth), and what sounds accompany the meal?',
        },
        {
          id: 'w4',
          label: 'What Makes It Ideal Beyond the Food',
          prompt: 'What rushed weekday habit is absent on this morning so the whole meal actually sets a calm tone?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Sourdough, Soft Eggs, and a Quiet Kitchen',
        text: 'Most weekdays, my breakfast is a rushed banana eaten while putting on my shoes. That is why my ideal breakfast is really about time as much as food. It begins with no alarm on a cool Saturday morning, sunlight coming through the kitchen blinds, and a full pot of freshly brewed coffee filling the room with a warm, nutty aroma.\n\nOn my plate, I want two thick slices of crusty sourdough toast spread generously with salted butter while they are still hot, paired with a softly fried egg whose runny yolk mixes into the bread. Beside that sits a small bowl of chilled sliced oranges and a few crisp radishes sprinkled with sea salt. Nothing is complicated or overly sweet. Sitting at the wooden table to sip slowly and read a newspaper sets the tone for the entire weekend.',
        craftNote: 'Contrasts weekday rush with weekend stillness, using simple, crisp sensory balance (warm buttered toast, runny yolk, chilled oranges).',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'Grilled Fish, Steaming Rice, and No Watch',
        text: 'Whenever people ask about my dream breakfast, they usually expect pancakes or hotel buffets. Mine is quieter and much closer to how my grandparents ate: a traditional Japanese morning tray eaten slowly beside an open screen door. At the center sits a warm ceramic bowl of freshly steamed short-grain rice, glossy and lightly sweet, next to a small fillet of salted salmon broiled until the skin blisters crisp.\n\nAlongside the fish come three modest companions: piping hot miso soup with tofu and green onions, a tiny dish of crunchy pickled cucumber, and a bright yellow rolled omelet folded just off the pan. I let roasted green tea steep in a clay pot while cool breeze drifts in from the balcony. What makes this meal feel restorative is how clean and balanced it tastes - warm, savory, crisp, and light enough to leave me energized rather than sluggish. On a morning like that, I do not glance at my phone once until the teacup is empty.',
        craftNote: 'Challenges common hotel-breakfast clichés with a grounded, vivid cultural morning tray emphasizing cleanliness of flavor and unhurried focus.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'Eight O\'Clock on a Corner Patio',
        text: 'My ideal breakfast takes place outdoors on a crisp October morning, at a small metal cafe table dappled with early sun and cool enough that a wool sweater feels right. Before any plate arrives, the waiter sets down a tall glass of cold water and a small porcelain cup of bitter black coffee whose steam lifts straight into the chill air. Two minutes later comes a warm, flaky cardamom bun pulled barely ten minutes from the oven, dusted lightly with pearl sugar, alongside a shallow dish of plain thick yogurt swirled with tart blackberry compote and toasted hazelnuts.\n\nEverything works through small temperature shocks: the sharp bite of cool yogurt against tender, spice-scented pastry; the bright snap of roasted nuts against bitter espresso; cold morning air brushing my knuckles while my palms cup warm ceramic. Down the street, shopkeepers hose down sidewalks and a delivery truck idles softly at the corner. Nobody asks me where I need to be by nine. Lingering there until the last pastry crumb disappears feels less like fueling up for errands and more like claiming the quietest hour of the week cleanly for myself.',
        craftNote: 'Builds sensory intensity around subtle temperature and texture contrasts (warm cardamom pastry, cold tart yogurt, bitter steam, cool air) with calm, literary cadence.',
      },
    ],
  },

  'c06-005': {
    id: 'c06-005',
    intro: 'Healthy food sounds dull only when we describe it like medicine. Focus on crisp crunch, bright acidity, quick assembly, and how cleanly your body feels an hour after eating it.',
    jaIntro: '体にいい食事も、栄養の説明だけでは味気なく響きます。シャキッとした歯ごたえや柑橘の香り、手軽な作り方、そして食後の軽やかさまで生き生きと書いてみましょう。',
    styles: ['Conversational', 'Descriptive', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Freshness & Clean Texture',
          jaTheme: 'みずみずしさと軽やかな食感',
          items: [
            {
              term: 'crisp',
              pos: 'adj',
              depth: 'core',
              meaning: 'Firm, fresh, and snappy when bitten, especially raw fruit or vegetables.',
              example: 'Cold honeycrisp apple slices stay crisp right down to the core.',
            },
            {
              term: 'crunchy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Making a firm, audible crunch when chewed, like toasted seeds or nuts.',
              example: 'A handful of crunchy toasted pumpkin seeds turns a plain bowl of greens into lunch.',
            },
            {
              term: 'bright',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Clean, lively, and refreshing in taste, often thanks to lemon, herbs, or ginger.',
              example: 'Grating fresh lemon zest over roasted chickpeas keeps the bowl tasting bright.',
            },
            {
              term: 'juicy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Full of fresh, cool natural moisture that bursts lightly when bitten.',
              example: 'Halved cherry tomatoes add a sweet, juicy pop beside creamy avocado.',
            },
          ],
        },
        {
          theme: 'Low-Fuss Everyday Assembly',
          jaTheme: '手間をかけない普段の支度',
          items: [
            {
              term: 'throw together',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Prepare a simple meal in a few minutes using whatever fresh staples are on hand.',
              example: 'Even between back-to-back calls, I can throw together a grain bowl in five minutes.',
            },
            {
              term: 'toss',
              pos: 'verb',
              depth: 'core',
              meaning: 'Mix greens, beans, or chopped vegetables gently so dressing coats them evenly.',
              example: 'I toss sliced cucumber, dill, and cooked lentils with olive oil and vinegar.',
            },
            {
              term: 'handful of',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A casual, practical measure of nuts, berries, greens, or herbs.',
              example: 'A handful of roasted almonds and two mandarins live in my backpack every afternoon.',
            },
            {
              term: 'drizzle',
              pos: 'verb',
              depth: 'core',
              meaning: 'Pour a thin ribbon of honey, olive oil, or tahini evenly across the top.',
              example: 'Drizzle sesame dressing over warm steamed broccoli and sprinkle toasted nori on top.',
            },
          ],
        },
        {
          theme: 'Steady Energy & Satisfaction',
          jaTheme: '満ち足りた軽やかさと持続力',
          items: [
            {
              term: 'tide (someone) over',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Satisfy mid-afternoon hunger calmly until the next full meal.',
              example: 'Plain yogurt with walnuts and cinnamon easily tides me over until a late dinner.',
            },
            {
              term: 'steady energy',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Calm, lasting focus without a sudden sugar spike or drowsy crash.',
              example: 'Eating protein and fiber at lunch gives me steady energy all afternoon.',
            },
            {
              term: 'nourishing',
              pos: 'adj',
              depth: 'core',
              meaning: 'Wholesome, restorative, and genuinely satisfying to eat.',
              example: 'A simple bowl of warm ginger vegetable soup feels deeply nourishing without feeling heavy.',
            },
            {
              term: 'weighed down',
              pos: 'adj',
              depth: 'core',
              meaning: 'Feeling overly full, sluggish, or sleepy after a greasy meal.',
              example: 'I love a lunch that leaves me satisfied without feeling weighed down at three o\'clock.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When four o\'clock hits and my focus slips, I reach for [simple snack] instead of [heavy alternative].',
          note: 'Situates the snack inside a realistic daily moment.',
        },
        {
          frame: 'It takes five minutes to throw together, yet combining [texture A], [flavor B], and [fresh detail C] keeps it from ever tasting dull.',
          note: 'Shows why simple wholesome food stays genuinely appealing.',
        },
      ],
      distinctions: [
        {
          pair: 'light vs. bland',
          difference: 'Light praises clean, refreshing food that digests easily while staying flavorful; bland criticizes food that lacks seasoning, contrast, or character.',
        },
        {
          pair: 'filling vs. heavy',
          difference: 'Filling means genuinely satisfying hunger for several hours; heavy implies excess oil, sugar, or starch that leaves you sluggish afterward.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'The Exact Moment You Crave It',
          prompt: 'When in your week do you actually make or grab this healthy meal/snack (mid-afternoon desk slump, post-walk lunch, late-night bite)?',
        },
        {
          id: 'w2',
          label: 'The Simple Ingredient List & Prep',
          prompt: 'List the 3 to 5 humble ingredients and the quick verbs (slice, toast, drizzle, toss, sprinkle) that bring it together.',
        },
        {
          id: 'w3',
          label: 'Why It Never Tastes Like a Chore',
          prompt: 'Pinpoint the crunch, saltiness, bright acidity, or natural sweetness that makes you genuinely look forward to eating it.',
        },
        {
          id: 'w4',
          label: 'How You Feel an Hour Later',
          prompt: 'Describe the quiet physical payoff (steady energy, clear head, not weighed down) compared to grabbing a pastry or chips.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Apple Slices, Almond Butter, and Sea Salt',
        text: 'Around four o\'clock every weekday afternoon, my concentration starts to drop and I feel tempted to grab something sugary from the corner store. Over the past year, I replaced that habit with a snack that takes two minutes to prepare: one cold, crisp tart apple sliced thin, a spoonful of unsweetened roasted almond butter, and a tiny sprinkle of flaky sea salt on top.\n\nIt sounds almost too simple, yet the balance of textures keeps it genuinely enjoyable. You get the cool, juicy snap of the apple right alongside creamy, nutty richness and just enough salt to wake up the sweetness. A small handful of walnuts or a mug of hot peppermint tea beside it easily tides me over until dinner. Best of all, it gives me steady energy to finish my workday without leaving me sluggish or weighed down an hour later.',
        craftNote: 'Frames a 3-ingredient snack inside a recognizable four-o\'clock slump and explains its appeal through crisp texture and flavor contrast.',
      },
      {
        depth: 'Developing',
        angle: 'Personal',
        title: 'My Five-Minute Warm Chickpea Bowl',
        text: 'I used to think healthy lunches meant sad, watery salads that left me hungry again by three. What finally changed my mind was learning to throw together a warm Mediterranean grain bowl using pantry staples already waiting in my kitchen. I scoop cooked brown rice or quinoa into a shallow dish, rinse half a can of chickpeas, and warm them briefly in a skillet with olive oil, cumin, and smoked paprika until their skins turn lightly crisp.\n\nOver the warm base go cold, crunchy diced cucumbers, halved cherry tomatoes, chopped parsley, and a spoonful of cool lemon-garlic yogurt. A quick squeeze of fresh lemon and cracked black pepper pull the whole bowl together so it tastes bright rather than bland. The contrast between warm spiced chickpeas and cool juicy vegetables makes it feel like a real meal rather than a duty. Whenever I eat this at noon, I step back to my desk feeling genuinely nourished and clear-headed all afternoon.',
        craftNote: 'Debunks the "sad salad" stereotype using pantry realism and lively hot-cold, crisp-creamy contrast.',
      },
      {
        depth: 'Advanced',
        angle: 'Descriptive',
        title: 'Chilled Tofu With Ginger and Scallions',
        text: 'In the thickest humidity of August, turning on an oven feels nearly hostile, yet skipping dinner leaves you irritable by ten. That is when I turn to hiyayakko - a cold block of silky Japanese tofu lifted straight from its chilled water onto a pale stoneware plate and dressed like a tiny garden. On its own, plain tofu can strike newcomers as quiet to the point of blankness; its entire gift is how cleanly it carries sharp, fragrant toppings.\n\nI grate a thumb of fresh ginger until its citrusy heat stings my fingertips, slice green scallions into papery rings, and scatter toasted sesame seeds, finely shaved bonito flakes, and a light drizzle of soy sauce over the trembling white square. Each spoonful slips cool and clean across the tongue before the ginger snaps awake and the scallions add a crisp green crunch. Paired with a small bowl of steamed edamame speckled with coarse salt, the meal requires zero stove heat, takes four minutes from refrigerator to table, and leaves my body feeling cooled, steady, and effortlessly light.',
        craftNote: 'Elevates an ultra-simple dish into attentive culinary writing through summer atmosphere, sharp herb contrasts, and physical sensation.',
      },
    ],
  },

  'c06-006': {
    id: 'c06-006',
    intro: 'Food dislikes, allergies, and repeated kitchen failures make surprisingly lively stories. Be specific about the offending texture or the exact moment a dish goes sideways, and let a little self-aware humor breathe.',
    jaIntro: '苦手な食べ物やアレルギー、何度作っても失敗する料理には、不思議と面白い物語が宿ります。受けつけない食感や台所でつまずく瞬間を、少しユーモアを交えて書いてみましょう。',
    styles: ['Conversational', 'Humorous', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Difficult Textures & Strong Flavors',
          jaTheme: '苦手な食感とクセの強い味',
          items: [
            {
              term: 'mushy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Unpleasantly soft, waterlogged, and lacking crisp structure.',
              example: 'Overcooked okra turns mushy and slick in a way my brain still refuses to forgive.',
            },
            {
              term: 'pungent',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Having a sharp, intense, unmistakable smell that fills the room immediately.',
              example: 'Even sealed inside two glass containers, the pungent smell of blue cheese finds me.',
            },
            {
              term: 'rubbery',
              pos: 'adj',
              depth: 'core',
              meaning: 'Tough, bouncy, and frustratingly chewy from overcooking.',
              example: 'One extra minute on the grill turns tender squid completely rubbery.',
            },
            {
              term: 'acquired taste',
              pos: 'noun',
              depth: 'core',
              meaning: 'A bold flavor most people dislike at first before possibly learning to appreciate it.',
              example: 'Friends insist black licorice is an acquired taste; after thirty years, I have not acquired it.',
            },
            {
              term: 'chalky',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Dry, powdery, and faintly gritty on the tongue.',
              example: 'Most protein bars leave a stubborn chalky coating across the roof of my mouth.',
            },
          ],
        },
        {
          theme: 'Kitchen Failures & Stovetop Defeat',
          jaTheme: '台所の失敗と敗北の瞬間',
          items: [
            {
              term: 'scorch',
              pos: 'verb',
              depth: 'core',
              meaning: 'Burn the outer surface or bottom of a pan quickly with excessive heat.',
              example: 'Somehow I manage to scorch the outside of every pancake while the center stays raw.',
            },
            {
              term: 'fall flat',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Collapse physically (as dough or cake) or disappoint completely.',
              example: 'My sourdough loaf rose proudly for ten minutes, then fell flat into a dense Frisbee.',
            },
            {
              term: 'salvage',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Rescue a ruined dish partially so it becomes at least edible.',
              example: 'I tried to salvage the broken omelet by calling it rustic scrambled eggs.',
            },
            {
              term: 'turn out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'End up looking or tasting a particular way after cooking.',
              example: 'No matter how carefully I follow the video, my homemade crepes turn out ragged.',
            },
          ],
        },
        {
          theme: 'Boundaries & Making Peace',
          jaTheme: '食の境界線と折り合い',
          items: [
            {
              term: 'steer clear of',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Quietly avoid an ingredient or menu item whenever possible.',
              example: 'Because of a mild shellfish allergy, I steer clear of mystery broths when traveling.',
            },
            {
              term: 'pick around',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Move an unwanted ingredient carefully aside on your plate while eating the rest.',
              example: 'As a polite guest, I quietly pick around raw celery instead of making a speech.',
            },
            {
              term: 'give up on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Accept defeat and stop attempting to master a particular recipe.',
              example: 'After three ruined pots of caramel, I happily gave up on candy making and bought a jar.',
            },
            {
              term: 'make peace with',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Stop fighting a limitation or dislike and accept it with good humor.',
              example: 'I have finally made peace with the fact that I am a stew cook, not a pastry baker.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'People always insist I just have not tried [food] prepared "properly," yet even the finest version still [specific sensory reaction].',
          note: 'Sets up witty, relatable pushback against well-meaning food evangelists.',
        },
        {
          frame: 'On paper, [dish] takes three humble ingredients; in my kitchen, it consistently turns into [humorous outcome].',
          note: 'Builds clean comedic contrast for a cooking disaster story.',
        },
      ],
      distinctions: [
        {
          pair: 'pungent vs. foul',
          difference: 'Pungent describes an intensely sharp smell that some people actually love (fermented beans, aged cheese, garlic); foul means genuinely spoiled, rotten, or universally unpleasant.',
        },
        {
          pair: 'dislike vs. intolerant of',
          difference: 'Dislike reflects personal preference or taste; intolerant of (or allergic to) means your body reacts physically and cannot safely digest or handle the food.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Pick Your Culinary Nemesis',
          prompt: 'Choose one specific food you dislike, an allergy you navigate, OR one deceptively simple dish you cannot cook right.',
        },
        {
          id: 'w2',
          label: 'The Exact Sensory Offender (or Breaking Point)',
          prompt: 'Pin down precisely what goes wrong: the mushy or chalky texture, pungent smell, sticky mess, or the exact second in the pan when disaster strikes.',
        },
        {
          id: 'w3',
          label: 'One Memorable Incident',
          prompt: 'Recall a dinner party, family kitchen moment, or hopeful Sunday attempt that cemented your complicated history with this food.',
        },
        {
          id: 'w4',
          label: 'Your Current Truce',
          prompt: 'Have you given up forever, found a polite workaround, or sworn to try one more time someday?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'My Lifelong Standoff With Raw Cilantro',
        text: 'I am generally an adventurous eater who enjoys bold spices and unfamiliar dishes, yet one tiny green herb stops me cold every time: fresh cilantro. Friends who love it describe bright citrus and clean garden flavor. To my tongue, however, even two chopped leaves taste unmistakably like warm dish soap.\n\nFor years, I thought I was just being stubborn or picky. At family dinners or neighborhood taco shops, I quietly picked around the green flecks so I would not seem rude. Eventually, I learned that a real genetic quirk makes cilantro taste soapy to a small slice of the population, which felt like a huge relief. Even today, people still tell me I simply have not tried it paired with the right salsa. I smile politely, ask for extra lime and scallions instead, and happily let everyone else have my share.',
        craftNote: 'Explains a quirky aversion clearly and politely without whining, grounding the sensory mismatch ("bright citrus" vs. "warm dish soap") cleanly.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'Navigating Restaurants With a Tree-Nut Allergy',
        text: 'Having a tree-nut allergy means developing a complicated, watchful relationship with some of the friendliest foods in the world: bakery pastries, pesto pasta, rich curry sauces, and holiday cookie tins. I do not actually dislike the flavor of nuts - in fact, toasted hazelnuts smell wonderful walking past a winter market. Still, one careless bite turns an ordinary evening into an urgent medical problem, so I have learned to steer clear of anything with mystery fillings or glossy glazes.\n\nThe hardest part is rarely the food itself; it is the quiet social awkwardness of asking three follow-up questions while everyone else has already ordered. Over time, I stopped apologizing for speaking up clearly to servers and hosts. Carrying my own favorite dark chocolate bar in my coat pocket when traveling also removes half the stress. Avoiding nuts has even made me a more creative home cook, swapping toasted pumpkin seeds and sunflower butter into sauces until nobody at the table misses the original recipe.',
        craftNote: 'Treats a serious food allergy with grounded honesty and practical adaptability rather than self-pity, highlighting both social friction and home-cooking creativity.',
      },
      {
        depth: 'Advanced',
        angle: 'Humorous',
        title: 'Why French Omelets Refuse to Respect Me',
        text: 'I can braise short ribs, bake crusty country loaves, and simmer clear stock without breaking a sweat. Yet a classic French omelet - three eggs, one tablespoon of butter, and two minutes over medium heat - remains my undefeated kitchen nemesis. Every cooking video makes it look insultingly serene: the chef shakes the pan gently with one wrist, rolls a pale yellow cylinder smooth as silk onto a warmed plate, and wipes the rim with quiet pride.\n\nIn my apartment, the exact same ingredients stage an immediate mutiny. Either the butter browns too fast and scorches the bottom into a leathery brown crepe, or I panic, yank the burner too low, and watch the eggs sulk into damp curds before tearing straight down the middle the second my spatula touches them. I have tried nonstick pans, carbon steel, wooden chopsticks, and deep breathing exercises. Every Sunday attempt ends the same way: I fold the ragged wreckage defensively onto toast, sprinkle an absurd amount of chopped chives over the evidence, and announce briskly that I felt like having rustic scrambled eggs anyway. Some cooks conquer their flaws; I have made peace with mine and accepted that neat French cylinders belong strictly to other kitchens.',
        craftNote: 'Uses brisk comedic contrast (chef\'s serene video vs. pan mutiny) and exact texture verbs (scorch, sulk, tear) to deliver genuine adult humor.',
      },
    ],
  },

  'c06-007': {
    id: 'c06-007',
    intro: 'Whether you write about tasting something genuinely surprising or choosing one practical desert-island staple, skip gimmicks and examine real flavor, curiosity, and survival logic.',
    jaIntro: '珍しい味に挑戦した体験でも、無人島に一品だけ持っていく想像でも、奇をてらうより「実際にどんな味や香りがするか」「なぜそれに惹かれるか」を丁寧に掘り下げてみましょう。',
    styles: ['Conversational', 'Descriptive', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'Curiosity & Adventurous Eating',
          jaTheme: '未知の味への好奇心と挑戦',
          items: [
            {
              term: 'adventurous eater',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Someone eager to taste unfamiliar local specialties with an open mind.',
              example: 'I never considered myself an adventurous eater until a friend talked me into trying sea urchin.',
            },
            {
              term: 'brace yourself',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Prepare mentally for a bold, surprising, or intense first bite.',
              example: 'I braced myself for sharp bitterness, yet the roasted fern tips tasted mildly grassy and sweet.',
            },
            {
              term: 'delicacy',
              pos: 'noun',
              depth: 'core',
              meaning: 'A prized regional specialty often considered rare, seasonal, or subtly complex.',
              example: 'What looks intimidating to a newcomer is often a beloved autumn delicacy to locals.',
            },
            {
              term: 'surprisingly',
              pos: 'adv',
              depth: 'core',
              meaning: 'In a way that overturns nervous expectations pleasantly.',
              example: 'Freshly steamed bamboo shoots turned out surprisingly crisp and sweet.',
            },
          ],
        },
        {
          theme: 'Complex & Unfamiliar Flavor Notes',
          jaTheme: '奥深い風味と独特の香り',
          items: [
            {
              term: 'earthy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Tasting richly of mushrooms, root vegetables, damp forest floor, or roasted grain.',
              example: 'Black garlic loses its raw sting and turns deeply earthy and lightly balsamic.',
            },
            {
              term: 'funky',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Carrying a bold, fermented, cheese-like or pungent tang prized by enthusiasts.',
              example: 'Good fish sauce smells faintly funky in the bottle yet turns broth astonishingly savory.',
            },
            {
              term: 'lingering finish',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A secondary taste or aroma that stays calmly on the palate after swallowing.',
              example: 'Aged fermented tea leaves a clean, slightly sweet lingering finish.',
            },
            {
              term: 'velvety',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Smooth, plush, and melting softly across the tongue.',
              example: 'Ripe durian surprised me with a velvety custard texture once I got past the sharp smell.',
            },
          ],
        },
        {
          theme: 'Desert-Island Logic & Versatility',
          jaTheme: '無人島の一品を選ぶ現実的視点',
          items: [
            {
              term: 'versatile',
              pos: 'adj',
              depth: 'core',
              meaning: 'Adaptable enough to prepare or combine in many ways without boredom.',
              example: 'If I am stuck with one food forever, potatoes win simply for being endlessly versatile.',
            },
            {
              term: 'grow tired of',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Lose enjoyment after eating the exact same taste day after day.',
              example: 'Rich chocolate cake sounds tempting until you grow tired of sugar by day three.',
            },
            {
              term: 'hold up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Stay appealing, nourishing, and practical across hundreds of repeats.',
              example: 'Simple steamed rice holds up far better across months than flashier treats.',
            },
            {
              term: 'practical choice',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A sensible selection driven by nutrition and variety rather than impulse.',
              example: 'Choosing warm soup dumplings is romance; choosing eggs is the practical choice.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Everything about [unusual food] warned my nervous brain to back off, yet one honest bite revealed [unexpected texture/flavor].',
          note: 'Builds clean narrative suspense around tasting something unfamiliar.',
        },
        {
          frame: 'Most people pick their favorite indulgence for a desert island, forgetting that by week two you would desperately miss [contrast or balance].',
          note: 'Launches a playful, clever argument for a surprising desert-island pick.',
        },
      ],
      distinctions: [
        {
          pair: 'unusual vs. weird',
          difference: 'Unusual stays curious and respectful toward foods outside your routine; weird can sound dismissive toward another region\'s treasured everyday ingredient.',
        },
        {
          pair: 'delicacy vs. novelty',
          difference: 'A delicacy is a respected culinary specialty valued for craft or seasonality; a novelty is eaten mainly for shock value, bragging rights, or trends.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Pick Your Path',
          prompt: 'Decide whether you are writing about (A) an unusual food you tasted or want to taste, OR (B) your one desert-island food.',
        },
        {
          id: 'w2',
          label: 'First Impression vs. Reality',
          prompt: 'For unusual food: contrast how it looked or smelled before tasting with what actually happened on your tongue. For desert island: contrast an impulsive choice with your smarter pick.',
        },
        {
          id: 'w3',
          label: 'Texture, Aroma & Staying Power',
          prompt: 'Name two concrete sensory traits (earthy, velvety, crisp, salty, versatile) that justify your curiosity or survival strategy.',
        },
        {
          id: 'w4',
          label: 'The Twist or Honest Verdict',
          prompt: 'Would you happily order it again next week, or admit one proud taste was enough? (Or how would day thirty on the island actually feel?)',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Why I Would Bring Potatoes to a Desert Island',
        text: 'Whenever friends play the desert-island food game, most people immediately shout "pizza," "sushi," or "chocolate ice cream." Those all sound great on day one, yet I think I would grow tired of rich cheese or sugar before the first week ended. If I had to live on only one food, I would make the practical choice and pick plain, humble potatoes.\n\nNothing else in the kitchen is quite as versatile. Over a small campfire, I could roast them until the skins turned crispy and smoky, boil them soft with a pinch of sea salt from the ocean, or slice them thin on a hot flat rock for crunchy chips. Potatoes have a mild, comforting earthy flavor that never feels overpowering, and they actually keep you full and energized. It is not the most glamorous answer at a dinner party, yet while everyone else is regretting their melted ice cream on day four, I would still be looking forward to dinner.',
        craftNote: 'Uses accessible, warm humor to defend an unglamorous desert-island pick through texture variety and clear survival logic.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'My First Spoonful of Fresh Natto',
        text: 'For years, fermented soybeans - natto - sat on my list of foods I respected from a safe distance. Anyone who has opened a small styrofoam pack knows why: the beans gleam with sticky silver threads and release an earthy, funky aroma reminiscent of roasted coffee grounds and sharp aged cheese. Watching my host father stir them vigorously with chopsticks until they turned pale and frothy over hot white rice, I braced myself for pure shock.\n\nInstead, that first careful mouthful surprised me completely. Stirred with a drop of sweet soy sauce, a dab of sharp mustard, and chopped green onions, the sticky texture felt velvety against the hot, firm grains of rice, and the flavor landed deeply savory and nutty rather than harsh. It is definitely an acquired taste, and I still prefer it cold weather mornings over humid summers. Still, overcoming that initial hesitation taught me how often smell warns off curiosity right before a genuinely complex delicacy begins.',
        craftNote: 'Describes a polarizing delicacy with vivid sensory fairness (silver threads, roasted-coffee aroma, velvety contrast against firm rice) and zero mockery.',
      },
      {
        depth: 'Advanced',
        angle: 'Humorous',
        title: 'The Case Against Romanticizing Street Durian (Mostly)',
        text: 'Travel essays love turning unusual foods into instant badges of courage, as if chewing something intimidating automatically confers wisdom. I carried none of that dignity in Penang when a taxi driver insisted I pull over beside a fruit stall stacked high with thorny green durians the size of bowling balls. Even ten feet from the wooden table, the air hung heavy with a strange, pungent perfume combining sweet overripe onion, warm caramel, and faint natural gas. My instincts politely suggested getting back in the car.\n\nThen the vendor split a shell cleanly with a short machete and lifted out a pale yellow lobe that felt cool and smooth in my fingers. One cautious bite dissolved every neat category in my head. The flesh was astonishingly velvety - richer than pastry cream - tasting first of toasted almonds and ripe mango, followed by a brief garlicky echo and a clean, lingering sweet finish. Did I suddenly convert into a lifelong fanatic who smuggles durian onto buses? Not quite; two lobes were plenty for one humid evening. Yet standing beneath bare yellow light bulbs licking sweet custard off my thumb, I felt quiet gratitude for saying yes to a fruit loud enough to scare half the block.',
        craftNote: 'Blends self-aware travel wit with precise flavor choreography (four distinct tasting stages) to celebrate culinary curiosity without false bravado.',
      },
    ],
  },

  'x07-005': {
    id: 'x07-005',
    intro: 'Banning lazy praise words like "delicious" forces your prose to do real sensory work. Let heat, smoke, bubbling oil, steam, crisp crust, and kitchen clatter carry every bit of appetite.',
    jaIntro: '「おいしい」という便利な言葉を封印すると、描写の解像度が一気に上がります。熱気や香り、油のはぜる音、表面のカリッとした手触りだけで食欲を呼び起こしてみましょう。',
    styles: ['Descriptive', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Heat, Steam & Open Flame',
          jaTheme: '熱気・湯気・直火の描写',
          items: [
            {
              term: 'blister',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Form tiny puffed, crisp bubbles across flatbread, peppers, or crust under fierce heat.',
              example: 'Thin dough hits the clay oven wall and begins to blister within twenty seconds.',
            },
            {
              term: 'billow',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Rise and roll upward in thick, shifting clouds of white steam or woodsmoke.',
              example: 'Lifting the wooden lid sends white steam billowing across the low counter lamps.',
            },
            {
              term: 'radiate heat',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Give off steady, tangible warmth felt on skin even from a step away.',
              example: 'Cast-iron skillets stacked near the range radiate heat into the narrow aisle.',
            },
            {
              term: 'charred',
              pos: 'adj',
              depth: 'core',
              meaning: 'Darkened crisply along ridges by flame or hot iron.',
              example: 'Scallions come off the grate limp in the center and crisply charred at the tips.',
            },
          ],
        },
        {
          theme: 'Aroma, Spice & Sharp Scent',
          jaTheme: '香り・スパイス・鼻を抜ける気配',
          items: [
            {
              term: 'waft',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Drift gently through the air in warm, shifting waves.',
              example: 'Crushed coriander and browned butter waft straight through the propped-open doorway.',
            },
            {
              term: 'toasted',
              pos: 'adj',
              depth: 'core',
              meaning: 'Warm, nutty, and dry-roasted in scent or taste.',
              example: 'A sharp wave of toasted sesame rises the instant the ladle hits the bowl.',
            },
            {
              term: 'citrusy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Clean, bright, and sharp with lemon, lime, yuzu, or orange oil.',
              example: 'Grating fresh yuzu peel releases a cool, citrusy mist over the steaming broth.',
            },
            {
              term: 'smoky',
              pos: 'adj',
              depth: 'core',
              meaning: 'Infused with wood fire, roasted embers, or seared iron.',
              example: 'The narrow alley smells smoky with oak embers and dripping chicken fat.',
            },
            {
              term: 'pungent',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Intensely sharp and immediate to the nose, like raw garlic, vinegar, or ginger.',
              example: 'Splashing black vinegar into a hot wok sends up a pungent, mouth-watering cloud.',
            },
          ],
        },
        {
          theme: 'Kitchen Percussion & Tactile Texture',
          jaTheme: '調理の音と手触り・舌触り',
          items: [
            {
              term: 'crackle',
              pos: 'verb',
              depth: 'core',
              meaning: 'Pop lightly with tiny crisp snaps, like cooling bread crust or hot frying skin.',
              example: 'Fresh loaves crackle softly on the wire rack as their dark crusts contract.',
            },
            {
              term: 'hiss',
              pos: 'verb',
              depth: 'core',
              meaning: 'Produce a sharp burst of steam sound when liquid or cold food meets hot metal.',
              example: 'Water droplets hiss and dance across the seasoned flat-top before vanishing.',
            },
            {
              term: 'glossy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Shining smoothly with reduced glaze, butter, or fresh broth.',
              example: 'Tossed once more, the braised eggplant turns dark, tender, and glossy.',
            },
            {
              term: 'brittle',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Thin and delicately crisp so it snaps cleanly under gentle pressure.',
              example: 'Paper-thin caramel shards snap brittle between the teeth.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Before a single plate reaches the counter, [sound cue] and [aroma cue] tell the whole room what is coming.',
          note: 'Builds hunger purely through anticipation and sensory evidence.',
        },
        {
          frame: 'Heat hits [ingredient], turning [initial texture] into [transformed texture] while [scent rises].',
          note: 'Uses active physical transformation in place of empty evaluation words.',
        },
      ],
      distinctions: [
        {
          pair: 'aroma vs. scent vs. odor',
          difference: 'Aroma highlights rich, appetizing kitchen smells (bread, roasted coffee, simmering stew); scent is delicate or neutral (herbs, rain, lemon peel); odor usually leans clinical, stale, or unpleasant.',
        },
        {
          pair: 'seared vs. charred',
          difference: 'Seared means browned quickly on high heat to lock in a crisp savory crust; charred goes slightly further, creating smoky blackened spots along edges or skins.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Pick One Lively Food Scene',
          prompt: 'Choose a tight 5-minute window: a morning bakery oven, a sizzling noodle wok, a weekend fish market, or a Sunday home kitchen.',
        },
        {
          id: 'w2',
          label: 'Map Heat & Sound First',
          prompt: 'List three specific temperatures or cooking sounds (radiating oven warmth, sharp knife chop, boiling hiss, cooling crust crackle).',
        },
        {
          id: 'w3',
          label: 'Layer Two Contrasting Aromas & Two Textures',
          prompt: 'Pair a sharp aroma (vinegar, ginger, citrus) with a deep one (charred wood, browned butter), plus two tactile textures (brittle, glossy, pillowy, flaky).',
        },
        {
          id: 'w4',
          label: 'Enforce the Ban',
          prompt: 'Review every sentence afterward and cut any vague praise word ("good," "tasty," "delicious," "yummy," "amazing") so raw sensation makes the reader hungry on its own.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'Six O\'Clock at the Bakery Rack',
        text: 'At six in the morning, the small corner bakery radiates heat straight out onto the cool sidewalk. Inside, the heavy deck oven opens with a metallic clank, and a wave of dry warmth smelling of toasted wheat and melted butter rolls across the tiled floor. The baker slides a wooden paddle under six round country loaves and lifts them onto a wire rack beside the counter.\n\nAs the bread meets cooler air, the dark brown crusts begin to crackle softly, tiny crisp snaps rising one after another across the tray. Flour dusts the baker\'s knuckles and settles lightly along the warm wooden counter. When she slices the first loaf for an early customer, faint white steam curls upward from the pale, pillowy crumb while the jagged outer edge stays brittle and crunchy under the serrated knife. Nobody waiting in line says much; everyone simply breathes in that toasted warmth and watches butter melt into soft yellow pools on the sample plate.',
        craftNote: 'Honors the prompt ban strictly (zero evaluation adjectives) while triggering immediate appetite via heat, cooling crust crackles, steam, and melting butter.',
      },
      {
        depth: 'Developing',
        angle: 'Observational',
        title: 'Noon Rush Over a Seasoned Wok',
        text: 'Behind the narrow steel counter, the gas burner roars like a low jet engine whenever the cook taps the knee pedal. Oil shimmers across the black iron wok until thin wisps of smoke lift toward the humming hood. In goes a handful of smashed garlic and sliced ginger; the metal answers with an instant, sharp hiss, sending pungent warmth straight into the cramped dining room.\n\nNext come cold rice noodles, bean sprouts, and ribbons of dark leafy greens, tossed high with a rhythmic clatter of ladle against curved steel. A splash of soy sauce and black vinegar hits the scorching rim, vaporizing immediately into a tangy, smoky mist that makes two waiting customers shift closer to the pass. Thirty seconds later, the noodles slide into a warm ceramic bowl, glossy with dark glaze, speckled with charred scallion tips and brittle crushed peanuts. When chopsticks lift the first tangle, heat brushes your chin and toasted chili oil sharpens the air.',
        craftNote: 'Tracks a ninety-second stir-fry strictly through thermal shifts, percussion (roar, hiss, clatter), vaporized vinegar, and tactile texture without once praising the dish.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Ice, Brine, and Charcoal at the Morning Market',
        text: 'Long before noon softens the harbor breeze, the narrow covered market splits into two rival climates: raw cold along the fish tables, fierce heat down the grilling lane. On the left, crushed ice hisses faintly as water drains through wooden slats onto wet concrete, carrying the clean, metallic scent of kelp, cold brine, and scrubbed cedar. Vendors lift silver mackerel by the tail, scales catching flat fluorescent light, while heavy cleavers thud rhythmically into scarred cypress blocks.\n\nTwenty paces farther, temperatures invert. Red charcoal beds pulse beneath wire grates, radiating dry heat against your shins as thick rice cakes puff, split, and blister pale tan around their edges. A woman brushes each hot square with dark fermented soy glaze; droplets strike the embers below, leaping up in brief smoky sparks smelling of toasted grain and burnt sugar. Beside her, huge bamboo baskets exhale billowing columns of ginger-scented steam while folded parchment slips hot and slick with sesame oil between chilled fingers. Walking the aisle from ice to flame leaves salt on your lips, cedar smoke in your sleeves, and a slow, unmistakable tightening of hunger.',
        craftNote: 'Builds an atmospheric market portrait around thermal contrast (crushed ice vs. pulsing charcoal) with disciplined sensory prose and zero generic praise words.',
      },
    ],
  },

  // =========================================================================
  // t08-c: Objects, Color & Sensory Memory (4 prompts)
  // =========================================================================

  'c02-013': {
    id: 'c02-013',
    intro: 'A color never exists on a flat paint chip alone; it changes completely depending on surface, light, and surroundings. Notice the exact shade you love and the real places where it catches your eye.',
    jaIntro: '色は色見本の中だけに存在するのではなく、素材や光の加減で表情を変えます。あなたが惹かれる具体的な色調と、日常のどこでその色に出会うと心が動くかを書いてみましょう。',
    styles: ['Descriptive', 'Personal', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Shades, Depth & Undertone',
          jaTheme: '色調・深み・ニュアンス',
          items: [
            {
              term: 'muted',
              pos: 'adj',
              depth: 'core',
              meaning: 'Softened and understated rather than loud or neon-bright.',
              example: 'I rarely wear bright green, yet I keep buying sweaters in muted sage and olive.',
            },
            {
              term: 'earthy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Warm and natural in tone, reminiscent of clay, bark, sand, or dry leaves.',
              example: 'Earthy terracotta pots look right at home against weathered gray brick.',
            },
            {
              term: 'deep',
              pos: 'adj',
              depth: 'core',
              meaning: 'Dark, rich, and saturated with strong presence.',
              example: 'Deep indigo dyed into coarse cotton fades gently with every wash.',
            },
            {
              term: 'washed-out',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Softened into a pale, gentle version by sun, salt, or repeated laundering.',
              example: 'I love the washed-out sky blue of an old denim work shirt.',
            },
            {
              term: 'undertone',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A subtle secondary tint showing quietly beneath the main color.',
              example: 'Good forest green holds a cool slate undertone rather than looking like plastic grass.',
            },
          ],
        },
        {
          theme: 'How Color Meets Surface & Light',
          jaTheme: '光と素材によって変わる表情',
          items: [
            {
              term: 'catch the light',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Reflect sunlight or lamplight briefly, making a color brighten or shift.',
              example: 'Wet slate rooftops catch the late sun and flash pale silver.',
            },
            {
              term: 'stand out against',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Appear crisp and striking beside a contrasting backdrop.',
              example: 'Warm amber leaves stand out sharply against a dark November storm sky.',
            },
            {
              term: 'fade',
              pos: 'verb',
              depth: 'core',
              meaning: 'Lose brightness softly over seasons, often gaining gentler charm.',
              example: 'Painted wooden shutters fade gracefully in coastal wind.',
            },
            {
              term: 'matte',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Smooth and soft-finished with little or no shiny glare.',
              example: 'Glazed ceramic looks nice, yet matte stoneware lets ochre feel calm and grounded.',
            },
          ],
        },
        {
          theme: 'Mood & Everyday Sightings',
          jaTheme: '気分との響き合いと日常の発見',
          items: [
            {
              term: 'gravitate toward',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Find yourself naturally choosing a shade without consciously planning to.',
              example: 'Open my closet and you can tell immediately I gravitate toward slate blue.',
            },
            {
              term: 'draw the eye',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Pull visual attention naturally across a room or street.',
              example: 'One dark red persimmon hanging on a bare branch draws the eye from half a block away.',
            },
            {
              term: 'unexpected pop',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A brief, lively burst of color appearing inside mostly neutral surroundings.',
              example: 'A yellow bicycle chained to a concrete railing gives a gray street an unexpected pop.',
            },
            {
              term: 'quiet presence',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A calm visual steadiness that soothes without demanding spotlight.',
              example: 'Dark cedar brown holds a quiet presence that lets brighter details breathe.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When I say my favorite color is [broad color], I do not mean [garish version]; I mean the exact shade of [real-world object].',
          note: 'Immediately sharpens a common color word into visual precision.',
        },
        {
          frame: 'I love seeing [shade] best when it sits beside [contrasting texture or light].',
          note: 'Shows how context brings a color genuinely alive.',
        },
      ],
      distinctions: [
        {
          pair: 'bright vs. vivid',
          difference: 'Bright emphasizes high light intensity or cheerfulness (a bright yellow raincoat); vivid highlights rich, crisp saturation and lively depth (vivid autumn maples after rain).',
        },
        {
          pair: 'muted vs. dull',
          difference: 'Muted praises calm, softened elegance (muted sage, muted clay); dull criticizes lifelessness, flatness, or fatigue.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Narrow the Exact Shade',
          prompt: 'Go past "blue" or "green." Name the exact tone you mean by comparing it to two real things (sea glass, wet moss, cinnamon, winter dusk, burnt orange).',
        },
        {
          id: 'w2',
          label: 'Three Real Places Where It Lives',
          prompt: 'List three specific places you love spotting this color (in clothing, nature, architecture, ceramics, street signs, or food).',
        },
        {
          id: 'w3',
          label: 'Light & Contrast',
          prompt: 'What kind of light or neighboring color makes your favorite shade look its best?',
        },
        {
          id: 'w4',
          label: 'How It Shifts Your Mood',
          prompt: 'What quiet feeling does encountering this color give you on an ordinary weekday?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'The Quiet Green of Moss and Pine',
        text: 'If you open my closet or glance around my desk, you can see immediately that I gravitate toward deep, muted green - not neon highlighter green, but the calm shade of wet pine needles, olive branches, and moss growing along shaded stone steps. Whenever I need to buy a notebook, a wool scarf, or a coffee mug, my hand almost always reaches for that exact range without thinking.\n\nI love seeing deep green best outdoors right after rain, when wet tree bark darkens and every leaf looks cleaner and richer. Indoors, I like it in natural matte surfaces: a heavy ceramic tea canister on my shelf, a weathered canvas tote bag, or a single fern sitting beside a sunny window. To me, muted green feels steady and restful, like stepping into cool shade on a noisy afternoon.',
        craftNote: 'Immediately narrows "green" away from neon toward exact organic anchors (wet pine needles, shaded stone moss, matte stoneware) using calm, accessible language.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Where Warm Ochre Shows Up in Autumn',
        text: 'When I say my favorite color is yellow, I do not mean the sharp lemon shade of traffic signs or highlighter pens. I mean warm, earthy ochre - the color of toasted mustard seed, unbleached linen in late sun, and ginkgo leaves piled along wet asphalt in November. It carries just enough brown undertone to feel grounded rather than loud.\n\nMy favorite place to spot ochre is against cool gray surfaces. A single mustard-colored wool coat walking across a foggy subway platform draws the eye immediately without shouting. I love seeing it in glazed clay bowls holding dark soup, in the worn spine of an old paperback, and across stucco house walls in Mediterranean towns where summer sunlight has softened the paint over decades. On dreary winter mornings, an unexpected pop of ochre feels like pocketed sunlight - cheerful, honest, and warm without trying too hard.',
        craftNote: 'Distinguishes one exact shade (warm ochre) from harsher relatives, showing how cool gray surroundings bring it alive.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Indigo After Ten Washings',
        text: 'Most colors look cleanest the day they leave a factory; indigo only starts telling the truth once it begins to fade. Deep navy-indigo is the color I trust most, precisely because it refuses to sit flat. Fresh from a dye vat, it looks nearly black, solemn as deep harbor water under winter cloud. Give a cotton jacket or woven table runner three seasons of rain, elbow creases, and wash cycles, however, and pale sky-blue seams emerge along the cuffs and collar, mapping out exactly how the fabric has moved through a life.\n\nOutside of textiles, I keep finding that same shifting shade in the brief ten minutes after sunset when streetlights flicker on yet the sky has not fully given over to night. During that narrow window, brick walls and tree silhouettes stand out sharply against an indigo dome that feels simultaneously crisp and deep. Whether stretched over an evening avenue or stitched into a washed-out denim apron hanging on a kitchen hook, indigo holds a quiet presence - dark enough to calm a cluttered room, yet alive with light the second you look closely.',
        craftNote: 'Treats color as a living, aging material rather than a static swatch, linking fading dyed cloth seamlessly to the ten-minute twilight sky.',
      },
    ],
  },

  'c04-021': {
    id: 'c04-021',
    intro: 'Smell, sound, and touch bypass tidy timelines and drop you straight back into an earlier year. Start with the exact instant the trigger strikes in the present before letting the memory open up.',
    jaIntro: '香りや音、手触りは理屈を飛び越えて、一瞬で過去の時間へ連れ戻してくれます。まず「いま」その刺激に出会った瞬間から書き始め、記憶の風景を広げましょう。',
    styles: ['Descriptive', 'Reflective', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Sudden Sensory Recall',
          jaTheme: '五感が記憶を呼び覚ます瞬間',
          items: [
            {
              term: 'stop you in your tracks',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Make you pause abruptly mid-step from sudden emotion or recognition.',
              example: 'Catching the scent of wet chalk outside an elementary school stopped me in my tracks.',
            },
            {
              term: 'catch a whiff of',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Smell a brief, faint trace carried past on the air.',
              example: 'Walking past an open garage, I caught a whiff of cedar sawdust and motor oil.',
            },
            {
              term: 'flood back',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Return vividly and all at once after years without thinking about it.',
              example: 'One metallic chime from the ferry ramp made an entire childhood summer flood back.',
            },
            {
              term: 'transport',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Carry your mind instantly back into another time or room.',
              example: 'Cold orange peel under my fingernails still transports me straight to my grandmother\'s porch.',
            },
            {
              term: 'out of nowhere',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Arriving unexpectedly during an ordinary errand with no warning.',
              example: 'Memories rarely wait for photo albums; they ambush you out of nowhere on a Tuesday.',
            },
          ],
        },
        {
          theme: 'Specific Physical Triggers',
          jaTheme: '記憶の引き金になる具体的な刺激',
          items: [
            {
              term: 'chlorine',
              pos: 'noun',
              depth: 'core',
              meaning: 'The sharp, clean chemical scent of public swimming pools.',
              example: 'Even a faint trace of warm chlorine brings back July mornings with damp towels.',
            },
            {
              term: 'scratchy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Slightly rough against bare skin, like coarse wool blankets or dry grass.',
              example: 'The scratchy wool edge of a camp blanket immediately reminds me of mountain nights.',
            },
            {
              term: 'faint',
              pos: 'adj',
              depth: 'core',
              meaning: 'Delicate, subtle, and barely noticeable until you pause.',
              example: 'A faint smell of pencil shavings lingered inside the wooden drawer.',
            },
            {
              term: 'metallic',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Sharp and cool in sound, smell, or taste, like old coins, rain on iron, or garden hose water.',
              example: 'One quick sip of cold, slightly metallic hose water sends me straight back to age eight.',
            },
          ],
        },
        {
          theme: 'Time, Distance & Echo',
          jaTheme: '時間の隔たりと余韻',
          items: [
            {
              term: 'vivid',
              pos: 'adj',
              depth: 'core',
              meaning: 'Sharp, clear, and detailed as if happening moments ago.',
              example: 'Dates fade easily, yet that single afternoon stays remarkably vivid.',
            },
            {
              term: 'before you know it',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Happening quickly before conscious thought catches up.',
              example: 'Before I knew it, I was standing outside a bakery remembering my first bicycle.',
            },
            {
              term: 'faded',
              pos: 'adj',
              depth: 'core',
              meaning: 'Softened and slightly dim around the edges with passing years.',
              example: 'The names of classmates have faded, though the smell of floor wax in the gym has not.',
            },
            {
              term: 'linger',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Stay gently present in your mood even after walking past the trigger.',
              example: 'Long after I left the hardware store, that calm childhood afternoon lingered with me.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'All it takes is one [faint smell, sound, or touch] and I am immediately [age] again, standing in [specific place].',
          note: 'Bridges present trigger directly into past scene without stiff setup.',
        },
        {
          frame: 'I have forgotten almost everything about [that year], yet [exact physical detail] stayed intact.',
          note: 'Highlights the strange selectivity of sensory memory.',
        },
      ],
      distinctions: [
        {
          pair: 'scent vs. smell',
          difference: 'Smell is the plainest everyday noun for any odor (good, bad, or neutral); scent sounds slightly softer and often describes faint, lingering traces (pine, old soap, cedar).',
        },
        {
          pair: 'recall vs. relive',
          difference: 'Recall means consciously retrieving a fact or memory from the past; relive means experiencing the sensory immediacy of a moment so strongly it feels present again.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'The Trigger in the Present',
          prompt: 'Pick one hyper-specific trigger (wet asphalt in summer, mosquito coils, pencil shavings, damp wool, citrus peel, a certain screen-door snap) and where you encounter it today.',
        },
        {
          id: 'w2',
          label: 'Where It Drops You Instantly',
          prompt: 'Which exact room, season, or age does your body return to within one second of sensing it?',
        },
        {
          id: 'w3',
          label: 'Two Surrounding Details Inside the Memory',
          prompt: 'Once the memory opens, what else was in the room or yard (a voice, light through blinds, sticky fingers, radio noise)?',
        },
        {
          id: 'w4',
          label: 'How the Echo Feels When You Return to Today',
          prompt: 'After the trigger passes and you are back on an adult sidewalk, what quiet feeling lingers?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'Warm Chlorine and July Afternoons',
        text: 'Every June, when I walk past the community swimming pool near my subway stop and catch a whiff of warm chlorine mixed with sunscreen, it stops me in my tracks. In less than a second, I am nine years old again, sitting on a hot concrete deck with my legs dangling over the blue edge while my wet hair drips down my back.\n\nThat smell brings back an entire stretch of childhood summers I barely think about during the rest of the year. I remember the sting of bright afternoon sun on my shoulders, the sticky orange popsicles my grandfather bought from the snack window, and the long, sleepy walk home in oversized flip-flops. Even the sound of kids shouting across the water comes rushing back clearly. By the time I reach the next street corner, the scent has faded into city air, yet a light, sun-warmed calm lingers with me for the rest of my errand.',
        craftNote: 'Starts cleanly in the present moment outside a subway stop, then lets one unmistakable smell unlock a vivid cluster of childhood textures.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Fresh Cedar Shavings Outside a Workshop',
        text: 'Last Tuesday, walking down an unfamiliar side street to mail a package, I passed an open garage door where a carpenter was planing pale boards on a sawhorse. Out of nowhere, the crisp, dry scent of freshly shaved cedar rolled across the sidewalk, and before I knew it, twenty years collapsed like folded paper. Suddenly I was standing inside my uncle\'s cramped backyard shed, watching curls of pale wood pile around his boots while a small AM radio murmured baseball scores from a dusty shelf.\n\nWhat astonishes me about sensory memory is how faithfully it stores textures I never meant to memorize. I have forgotten most of the conversations we had in that shed, yet I can still feel the cool smooth weight of his brass level in my small hands and hear the steady rasp of sandpaper against pine. My uncle sold that house a decade ago, and the shed is long gone. Still, whenever raw cedar finds me on an ordinary errand, that sheltered afternoon steps quietly back beside me, sharp as woodsmoke.',
        craftNote: 'Captures the suddenness of involuntary recall and highlights how physical textures (curled shavings, brass level, sandpaper rasp) outlast spoken words.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Dry Snap of an Old Bus Ticket',
        text: 'People usually expect memory triggers to be poetic things - baking bread, sea salt, a favorite piece of music. Mine is almost absurdly modest: the faint smell of warm vinyl upholstery combined with diesel exhaust on a humid morning. Whenever I step onto an older regional bus whose windows have sat closed in early heat, that exact mix transports me straight back to my nineteenth autumn, riding ninety minutes each way from my parents\' coastal town to my first university classes.\n\nInside that instant, I do not merely recall that year; I briefly relive the exact weight of my overpacked canvas bag against my knees and the nervous, excited fog of half-understood lectures. I remember fogged glass wiping clean under my sleeve as factories gave way to tiled rooftops, the slight metallic taste of canned coffee from the station machine, and the strange solitude of sitting between office workers while wondering what kind of adult I might turn into. Now, fifteen years later, I rarely think of that commuter line consciously. Yet one breath of sun-warmed vinyl reminds me how tenderly our bodies keep track of who we were while we were busy becoming someone else.',
        craftNote: 'Chooses an unglamorous, hyper-specific trigger (warm vinyl + diesel) and builds a deeply resonant reflection on selfhood across time.',
      },
    ],
  },

  'c14-001': {
    id: 'c14-001',
    intro: 'Slow down and look at something sitting within arm\'s reach as if you had never seen one before. Let weight, temperature, surface grain, and tiny overlooked flaws replace broad generalizations.',
    jaIntro: '手を伸ばせば届く身近なモノを、生まれて初めて見るかのようにじっくり観察してみましょう。重みや冷たさ、表面のわずかな凹凸、普段見過ごしている細部から言葉を起こします。',
    styles: ['Descriptive', 'Literary', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Shape, Weight & Balance',
          jaTheme: 'かたち・重み・手の中の収まり',
          items: [
            {
              term: 'heft',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Satisfying, noticeable physical weight felt clearly when lifted in the hand.',
              example: 'Despite its small size, the solid brass padlock carries a reassuring heft.',
            },
            {
              term: 'tapered',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Gradually narrowing cleanly from one end to the other.',
              example: 'Its tapered cedar handle fits lightly between thumb and forefinger.',
            },
            {
              term: 'compact',
              pos: 'adj',
              depth: 'core',
              meaning: 'Neatly sized and solidly built without wasted bulk.',
              example: 'Folded shut, the pocket ruler feels compact enough to vanish inside a coat seam.',
            },
            {
              term: 'rest in the palm',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Sit comfortably against the hollow of your hand.',
              example: 'A ripe pear rests in the palm with cool, gentle weight.',
            },
          ],
        },
        {
          theme: 'Surface, Material & Touch',
          jaTheme: '表面の質感と触覚',
          items: [
            {
              term: 'grooved',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Marked with narrow, parallel ridges or carved channels.',
              example: 'Tiny grooved teeth run unevenly along the edge of the apartment key.',
            },
            {
              term: 'cool to the touch',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Noticeably chilly against fingertips before absorbing body warmth.',
              example: 'Unpolished stone coasters stay cool to the touch even in mid-July.',
            },
            {
              term: 'brushed',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Finished with fine, soft directional grain rather than mirror shine.',
              example: 'The brushed steel lid resists harsh glare under my desk lamp.',
            },
            {
              term: 'matte',
              pos: 'adj',
              depth: 'core',
              meaning: 'Dull-finished and velvety rather than glossy or reflective.',
              example: 'A matte glaze gives the earthenware cup a slight sandy grip beneath the rim.',
            },
            {
              term: 'glossy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Smooth and bright enough to catch tiny warped reflections.',
              example: 'The apple\'s glossy skin holds a miniature curved windowpane near its shoulder.',
            },
          ],
        },
        {
          theme: 'Function & Overlooked Details',
          jaTheme: '役割と見過ごされがちな細部',
          items: [
            {
              term: 'at a glance',
              pos: 'idiom',
              depth: 'core',
              meaning: 'During a quick, casual look that misses fine craft or wear.',
              example: 'At a glance it looks plain black, yet bright light shows faint navy flecks.',
            },
            {
              term: 'hairline',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Thin as a single strand of hair, describing delicate cracks or seams.',
              example: 'A faint hairline craze spiderwebs gently through the pale inner glaze.',
            },
            {
              term: 'fit snugly',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Slide or nest tightly into place with quiet precision.',
              example: 'The cork stopper fits snugly into the bottle neck with a dry whisper.',
            },
            {
              term: 'unremarkable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Ordinary enough to pass unnoticed dozens of times a day.',
              example: 'An unremarkable tin pencil sharpener reveals surprising geometry once you hold it still.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'At a glance, [object] looks completely unremarkable, yet holding it up to the light reveals [overlooked detail].',
          note: 'Invites the reader to zoom in from casual glance to close scrutiny.',
        },
        {
          frame: 'Between [surface A] and [surface B], you can feel exactly how it was designed to be held.',
          note: 'Connects physical craft directly to human ergonomics and use.',
        },
      ],
      distinctions: [
        {
          pair: 'smooth vs. slick',
          difference: 'Smooth feels even, calm, and pleasant under fingertips (sanded maple, warm stoneware); slick implies slippery shine or moisture that resists grip (wet plastic, oiled metal).',
        },
        {
          pair: 'heavy vs. hefty',
          difference: 'Heavy can feel tiring or burdensome to carry; hefty usually praises solid, trustworthy weight that signals durability.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Pick One Real Object Within Reach',
          prompt: 'Hold an actual object right now (a mug, key, apple, pen, pair of headphones, stapler, tea tin) and inspect it for thirty quiet seconds.',
        },
        {
          id: 'w2',
          label: 'Weight, Temperature & Surface Contrast',
          prompt: 'Note at least two contrasting tactile traits on the same object (e.g., glossy glaze vs. gritty unglazed ring; cold metal vs. warm leather ear pad).',
        },
        {
          id: 'w3',
          label: 'The Tiny Overlooked Detail',
          prompt: 'What subtle seam, tiny stamped number, sound when clicked/tapped, or faint scent would someone miss at a casual glance?',
        },
        {
          id: 'w4',
          label: 'Its Quiet Sound or Motion in Use',
          prompt: 'Describe the exact physical interaction when your hand actually uses this object (turning, clicking, warming, lifting).',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'One Brass Apartment Key',
        text: 'Sitting beside my laptop is the small brass key to my apartment door. At a glance, it looks completely unremarkable - barely two inches long, thin as two stacked coins, and light enough to disappear inside a coat pocket. When I pick it up, however, it feels surprisingly cool to the touch and carries a slight metallic smell that stays faintly on my fingertips.\n\nIts rounded top is stamped with tiny faded numbers and a raised ridge that fits neatly between my thumb and index finger. Running a fingernail down the lower blade, you feel five sharp grooved notches cut at uneven depths, each sloped edge catching pale light from the window. Slide it into the front lock after a long day, and it turns with one crisp mechanical click. For such a plain strip of metal, it holds the quiet border between a crowded street and my own warm room.',
        craftNote: 'Uses clean, accessible detail (size relative to coins, faint metallic smell, five grooved notches, crisp click) to turn an overlooked object into vivid writing.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'My Heavy Blue Ceramic Mug',
        text: 'Every morning begins before I am fully awake, wrapped around a thick ceramic mug I bought at a neighborhood pottery sale four years ago. It is slightly wider at the base than the rim, giving it a calm, grounded heft even when empty. Its outer wall is glazed a deep slate blue that looks matte in shadow yet catches soft pale flecks under kitchen light. Turn it upside down, though, and the unglazed bottom ring feels raw and sandy, exposing pale speckled clay right where it rests on the wooden counter.\n\nWhat most people overlook is the faint web of hairline marks inside the pale cream lining, stained gently tan by hundreds of pots of roasted tea and dark coffee. The handle is slightly thicker than a factory cup\'s, shaped with a subtle thumb dip along its upper curve that feels engineered specifically for cold hands at six-thirty. Holding it each dawn reminds me how quietly well-made everyday tools serve us: never asking for admiration, simply turning boiling water and loose leaves into ten steady minutes of warmth.',
        craftNote: 'Contrasts glazed slate exterior with raw sandy base clay and subtle interior patina, linking ceramic craft smoothly to quiet morning ritual.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'An Apple on the Desk Before Noon',
        text: 'Resting beside my closed notebook is a single Honeycrisp apple I rinsed an hour ago and forgot to eat. Left still in flat window light, it stops looking like generic fruit and starts behaving like a tiny painted planet. Its skin is nowhere near uniform red; streaks of pale lemon-gold bleed upward from the narrow dimple at its base into dusty crimson, freckled with pinhead dots of tan russet that roughen slightly beneath a thumb. Near its upper shoulder, where the wax shines glossiest, a miniature curved reflection of my windowpane hangs upside down.\n\nLifted off the wood, it settles cool and dense inside the hollow of my palm - heavier than its modest size predicts, promising tight water-packed flesh underneath. At the top hollow, a dry brown stem leans stubbornly to one side like a tiny crooked twig, still smelling faintly of orchard bark and cold storage if you draw it close. Soon enough a knife will break that taut skin with one crisp, juicy crack, releasing sweet tart mist across the page. For a minute longer, though, it simply sits there: compact, sealed, and quietly astonishing.',
        craftNote: 'Transforms the humblest fruit through visual precision (freckled russet, upside-down window reflection, crooked stem scent), earning its understated closing beat.',
      },
    ],
  },

  'x07-006': {
    id: 'x07-006',
    intro: 'Every scratch, fray, crease, and amateur repair is quiet biography. Read a worn object like a detective: describe the physical marks closely and let the reader deduce the years of habit behind them.',
    jaIntro: '傷や擦り切れ、折り目、不器用な修繕の跡は、そのモノが歩んできた静かな履歴書です。探偵のように細かな痕跡を読み解き、背景にある人の癖や歳月を浮かび上がらせてみましょう。',
    styles: ['Descriptive', 'Literary', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Marks of Wear & Friction',
          jaTheme: '摩擦と使い込みの痕跡',
          items: [
            {
              term: 'scuffed',
              pos: 'adj',
              depth: 'core',
              meaning: 'Roughened with shallow scrapes along edges or toes from movement and impact.',
              example: 'The left toe of his work boot is scuffed pale gray from propping open heavy gates.',
            },
            {
              term: 'frayed',
              pos: 'adj',
              depth: 'core',
              meaning: 'Unraveling into soft loose threads along cuffs, straps, or woven edges.',
              example: 'Along the shoulder seam, the canvas strap has frayed into a fuzzy white fringe.',
            },
            {
              term: 'creased',
              pos: 'adj',
              depth: 'core',
              meaning: 'Folded or lined permanently along spots bent hundreds of times.',
              example: 'Its leather spine is deeply creased right where the book opens to the soup chapter.',
            },
            {
              term: 'chipped',
              pos: 'adj',
              depth: 'core',
              meaning: 'Missing a tiny flake of enamel, glaze, or paint from an accidental knock.',
              example: 'A thumbnail-sized chipped edge exposes dark iron beneath the white camping mug.',
            },
            {
              term: 'worn smooth',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Polished pale and silky over years of repeated palms or footsteps.',
              example: 'The cedar armrests on the park bench are worn smooth where generations have leaned.',
            },
          ],
        },
        {
          theme: 'Patina, Repair & Survival',
          jaTheme: '味わいと修繕・生き残りの証',
          items: [
            {
              term: 'patina',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A soft sheen or rich color shift earned slowly through age, touch, and use.',
              example: 'Years of pocket change turned the raw copper lighter a deep, warm patina.',
            },
            {
              term: 'mended',
              pos: 'adj',
              depth: 'core',
              meaning: 'Repaired patiently by hand rather than discarded when damaged.',
              example: 'Three neat blue stitches across the mended elbow tell you the coat was worth keeping.',
            },
            {
              term: 'weathered',
              pos: 'adj',
              depth: 'core',
              meaning: 'Darkened, cracked, or bleached naturally by sun, wind, and rain.',
              example: 'Weathered silver slats bow slightly at the center of the station bench.',
            },
            {
              term: 'telltale',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Quietly revealing a hidden habit or past event to an observant eye.',
              example: 'Telltale circular rings along the back cover show how often a coffee mug rested there.',
            },
          ],
        },
        {
          theme: 'Reading Quiet Human History',
          jaTheme: '痕跡から人の習慣を読む',
          items: [
            {
              term: 'give away',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Unintentionally reveal a habit, stance, or recurring routine.',
              example: 'The worn outer heel gives away a slight roll in the walker\'s stride.',
            },
            {
              term: 'bear the marks of',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Carry visible physical traces of past work, travel, or weather.',
              example: 'The maple cutting board bears the marks of ten thousand weeknight dinners.',
            },
            {
              term: 'hold together',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Remain sturdy and functional despite visible age and strain.',
              example: 'Bound with black cloth tape along its cracked hinge, the atlas still holds together.',
            },
            {
              term: 'outlast',
              pos: 'verb',
              depth: 'core',
              meaning: 'Continue working faithfully longer than newer replacements.',
              example: 'That dented aluminum kettle has outlasted three electric models.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Look closely at [specific worn spot], and you can trace [the recurring human habit that shaped it].',
          note: 'Connects physical wear directly to inferred human movement.',
        },
        {
          frame: 'Rather than ruining [object], the [repair or scar] turns it into [personal record].',
          note: 'Reframes imperfection as lived meaning without becoming sentimental.',
        },
      ],
      distinctions: [
        {
          pair: 'worn vs. shabby',
          difference: 'Worn respects honest traces of steady, well-cared-for use (a worn leather satchel); shabby implies neglect, grime, or falling apart beyond care.',
        },
        {
          pair: 'repaired vs. patched up',
          difference: 'Repaired suggests careful, durable restoration; patched up implies a quick, visible, improvised fix meant to keep something going a little longer.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Choose One Scarred or Mended Object',
          prompt: 'Pick a real weathered item (scuffed boots, a taped paperback, a stained chopping board, a chipped bench, a mended wool sweater).',
        },
        {
          id: 'w2',
          label: 'Catalog Three Specific Marks',
          prompt: 'Inspect it closely and name three exact physical flaws (e.g., worn outer heel, rust flecks near a bolt, knife hollows in the center, crooked hand stitches).',
        },
        {
          id: 'w3',
          label: 'Deduce the Habit Behind Each Mark',
          prompt: 'What human gesture, weather, or daily routine carved each mark into that exact spot?',
        },
        {
          id: 'w4',
          label: 'Why It Has Not Been Replaced',
          prompt: 'What quiet loyalty, comfort, or story makes keeping this imperfect object better than buying a shiny new one?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'My Five-Year-Old Canvas Backpack',
        text: 'Hanging on the hook behind my door is a dark green canvas backpack I bought five years ago before my first solo train trip. Nothing about it looks crisp anymore. The bottom corners are scuffed pale gray from countless wet subway platforms and gravel curbs, and the front pocket zipper pulls sideways unless you tug it gently upward with two fingers. Along the right shoulder strap, the thick woven padding has flattened noticeably thinner than the left, giving away my bad habit of slinging the whole bag over one shoulder whenever I rush for a bus.\n\nNear the top loop sits a crooked line of thick navy thread where my aunt mended a torn seam two winters ago. Inside, a faint purple ink blot lingers near the inner seam from an uncapped pen during a long lecture. I could easily order a sleek new pack online, yet every fray and dark stain maps out miles of real errands and journeys. It still holds together cleanly, and slipping its worn straps over my coat feels like greeting an old travel partner.',
        craftNote: 'Reads concrete wear marks like clues (asymmetrical strap padding, crooked navy mend, ink blot) to reveal owner habits naturally.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'The Hollow in the Maple Cutting Board',
        text: 'Lay a straight ruler across my father\'s heavy maple cutting board and you will spot a shallow dip right in the middle, nearly a quarter-inch deep where decades of chef\'s knives have met wood. Around that pale, slightly fuzzy center, thousands of fine criss-crossed knife scars catch the kitchen light, telling you immediately he slices onions faster than he chops herbs. Along one edge, a dark crescent burn marks the Thanksgiving evening someone set a smoking cast-iron skillet down half a second too fast.\n\nFlip the board over and two neat brass dowels show where he clamped and glued a lengthwise split back together ten years ago instead of throwing it out. After each wash, he still rubs a thin coat of mineral oil into the grain so the timber darkens into a warm honey patina rather than cracking dry. Newer plastic boards stay flat and spotless, then end up warped in the trash after two years. This scarred slab of maple bears the marks of ten thousand ordinary meals, proving that useful things grow more honest the harder they work.',
        craftNote: 'Uses an exact measurement test (laying a ruler across the dip) and concrete kitchen scars to explore repair versus disposable perfection.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Bench Four Along the Pier',
        text: 'Of the six timber benches facing the ferry basin, the fourth one carries the fullest biography. Its cedar slats have weathered from warm reddish-brown to uneven driftwood silver, split finely along the grain where summer heat follows salt fog. Run a palm across the seat and you notice two subtle pale depressions worn smooth as river stone - spaced just far enough apart for two commuters or a pair of elderly walkers to share the afternoon without crowding knees. On the left armrest, faint overlapping rings of darkened wood show where paper coffee cups have rested through countless misty crossings.\n\nLook lower and the iron legs tell a quieter story of maintenance. Rust blooms orange beside three recessed bolts, while the fourth bolt gleams bright new galvanized steel - someone from the city crew knelt here recently with a wrench to keep the frame from wobbling. Near the outer corner, someone long ago carved two tidy initials barely half an inch tall, now half-erased by rain and sleeves until only the vertical strokes remain legible. Nobody owns a public bench, yet every smoothed groove and patched hinge records thousands of brief, anonymous rests held steadily above the tide.',
        craftNote: 'Reads a public bench purely through physical weathering, ergonomic polish, and municipal repair, turning anonymous daily rests into quiet literature.',
      },
    ],
  },

  // =========================================================================
  // t08-d: Atmosphere, Sound, Light & Close Observation (6 prompts)
  // =========================================================================

  'c02-011': {
    id: 'c02-011',
    intro: 'Weather is never merely a number on a phone screen. Pay attention to how the air feels against your wrists, what color the pavement turns, and how the sky quietly edits your plans and energy.',
    jaIntro: '天気は画面上の気温やマークだけではありません。肌に触れる空気の重さやアスファルトの色、そして予定や気分の揺れ方まで一緒に観察してみましょう。',
    styles: ['Descriptive', 'Personal', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Sky, Wind & Precipitation',
          jaTheme: '空模様・風・雨の表情',
          items: [
            {
              term: 'overcast',
              pos: 'adj',
              depth: 'core',
              meaning: 'Covered completely by a flat, even sheet of gray clouds with no direct sun.',
              example: 'Under an overcast sky, brick walls and wet hedges look unexpectedly calm.',
            },
            {
              term: 'drizzle',
              pos: 'noun',
              depth: 'core',
              meaning: 'Very fine, misty rain falling lightly without loud drops.',
              example: 'A steady drizzle dampens coat shoulders without ever feeling heavy enough for a proper umbrella.',
            },
            {
              term: 'gusty',
              pos: 'adj',
              depth: 'core',
              meaning: 'Marked by sudden, uneven bursts of wind tugging at trees and awnings.',
              example: 'Gusty crosswinds at the intersection turn every umbrella inside out.',
            },
            {
              term: 'glare',
              pos: 'noun',
              depth: 'core',
              meaning: 'Harsh, bright sunlight bouncing sharply off concrete, glass, or hoods of cars.',
              example: 'By one o\'clock, midday glare makes squinting unavoidable along the open avenue.',
            },
          ],
        },
        {
          theme: 'Air Weight & Bodily Feel',
          jaTheme: '空気の質感と体感温度',
          items: [
            {
              term: 'muggy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Warm, damp, and heavy with sticky humidity that lingers on the skin.',
              example: 'Muggy August mornings make even a ten-minute walk to the train feel slow.',
            },
            {
              term: 'brisk',
              pos: 'adj',
              depth: 'core',
              meaning: 'Cool, dry, and pleasantly sharp, encouraging a quicker walking pace.',
              example: 'Stepping into brisk October air wakes me up faster than a second espresso.',
            },
            {
              term: 'damp chill',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Cold moist air that seems to slip right beneath light jackets.',
              example: 'A damp chill settled in around four, convincing me to trade my errand for hot soup.',
            },
            {
              term: 'hang heavy',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Sit still and thick in the air, especially before a summer storm.',
              example: 'Low humidity and heat hung heavy over the courtyard while leaves stayed motionless.',
            },
          ],
        },
        {
          theme: 'Mood, Tempo & Adjusted Plans',
          jaTheme: '気分の変化と予定の組み替え',
          items: [
            {
              term: 'invigorating',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Lively and refreshing, lifting energy and mental clarity.',
              example: 'A bright, windswept morning after rain feels genuinely invigorating.',
            },
            {
              term: 'sluggish',
              pos: 'adj',
              depth: 'core',
              meaning: 'Slow-moving, slightly drowsy, and low on urgent momentum.',
              example: 'Three straight days of gray humidity always leave my afternoons feeling sluggish.',
            },
            {
              term: 'stay put',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Remain comfortably indoors rather than forcing unnecessary trips outside.',
              example: 'Once the sleet picked up, I canceled my cross-town errand and happily stayed put.',
            },
            {
              term: 'slow the day down',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Gently lower your pace and grant permission for quieter tasks.',
              example: 'Steady afternoon rain slows the day down in a way I secretly appreciate.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Today\'s weather is not dramatic enough for a headline - just [specific sky/air detail] - yet it has quietly reshaped my whole afternoon.',
          note: 'Shows how subtle ordinary weather governs mood just as strongly as big storms.',
        },
        {
          frame: 'When the air feels [tactile quality], my original plan to [task A] naturally gives way to [quieter or brisker plan B].',
          note: 'Connects physical sensation cleanly to human choices.',
        },
      ],
      distinctions: [
        {
          pair: 'drizzle vs. downpour',
          difference: 'Drizzle is whisper-fine, light mist that dampens surfaces gradually; downpour is sudden, heavy, loud rain that floods gutters within minutes.',
        },
        {
          pair: 'chilly vs. brisk',
          difference: 'Chilly highlights slight physical discomfort from cold air; brisk frames cool air positively as crisp, clean, and energizing.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Look Outside Right Now',
          prompt: 'Skip the forecast app. Describe the actual color of the sky, how trees or flags are moving, and how the light hits the street or window.',
        },
        {
          id: 'w2',
          label: 'How the Air Feels on Skin',
          prompt: 'Is today brisk, muggy, dry, sharp, or damp? What clothing or small adjustment did it ask of you?',
        },
        {
          id: 'w3',
          label: 'The Quiet Edit to Your Plans',
          prompt: 'What errand, walk, drink, or indoor task shifted because of today\'s weather?',
        },
        {
          id: 'w4',
          label: 'Inner Weather Match or Contrast',
          prompt: 'Does your mood mirror the sky outside today, or push cheerfully against it?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal',
        title: 'A Fine Drizzle and a Quiet Afternoon',
        text: 'Today has been overcast since sunrise, with a pale gray sky sitting low over the apartment roofs and a fine drizzle speckling the glass every hour or so. It is not heavy enough to rattle the windowpanes, yet stepping onto the balcony brings a damp chill that slips straight through a cotton sweater. Down on the sidewalk, pavement has turned dark slate, and umbrellas open and fold again as people try to guess whether the mist counts as real rain.\n\nEarlier in the week, I planned to bike across town for groceries and drop off a stack of library books. Looking at the slick road, I happily decided to stay put instead and handle only what is within five minutes on foot. Rainy, quiet days like this slow the day down in a way I genuinely welcome. With a pot of ginger tea warming beside my desk and no pressure to rush outdoors, the gray afternoon feels less gloomy than sheltered.',
        craftNote: 'Captures modest, in-between weather (fine drizzle and umbrellas opening/closing) and links it naturally to a welcome change in plans.',
      },
      {
        depth: 'Developing',
        angle: 'Descriptive',
        title: 'Brisk Wind After Yesterday\'s Storm',
        text: 'Yesterday\'s downpour washed every trace of haze out of the valley, leaving behind a sky so sharp and clear it almost hurts to look directly upward. The air today is dry, brisk, and gusty - cool enough that my jacket collar stays zipped, yet bright enough that sunlight warms the south side of brick buildings while shadows stay crisp and cold. Across the street, maple branches whip sideways and send scattered wet leaves skittering across the dry curb.\n\nWeather like this changes my posture before I even finish locking my front door. Instead of feeling sluggish over morning errands, I find myself walking faster, breathing deeper, and tacking an extra twenty-minute loop through the park onto my way home. Everything feels freshly rinsed and edged in high contrast. On bright, windswept days, tasks I kept postponing all week suddenly seem manageable, as if the invigorating air cleared a bit of clutter out of my own head too.',
        craftNote: 'Uses crisp sensory contrasts (sun-warmed brick vs. cold shadows, skittering leaves) to show how clear post-storm weather physically lifts momentum.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Heavy Pause Before Thunder',
        text: 'By two o\'clock this afternoon, the air outside has stopped moving altogether. Pale white glare bleaches the rooftops, cicadas buzz in unbroken metallic waves from the park elms, and humidity hangs heavy enough that the laundry hanging on my neighbor\'s rail refuses to stir an inch. On days this muggy, even simple choices carry strange friction; water beads immediately along the outside of a cold glass, and stepping outdoors feels like pushing gently against a warm curtain.\n\nI used to fight weather like this, trying to force brisk productivity out of a drowsy room with iced coffee and stubborn lists. Lately I have learned to read the barometer more cooperatively. Instead of sprinting through errands in midday glare, I drew the linen curtains halfway, cleared two quiet desk tasks that ask for patience rather than speed, and waited for the bruised gray cloud bank now assembling along the western ridge. There is quiet relief in admitting we are not sealed off from the sky - that sometimes the smartest adjustment is lowering your pace to match the stillness until the thunder finally breaks.',
        craftNote: 'Evokes pre-storm heat with tactile stillness (unmoving laundry, warm curtain of air) and closes with a mature reflection on working with weather rather than against it.',
      },
    ],
  },

  'c05-013': {
    id: 'c05-013',
    intro: 'Most of us lean heavily on sight while letting the other four senses drift on autopilot. Pause outside for five full minutes and let sound, air temperature, scent, and even a subtle trace of taste take equal space on the page.',
    jaIntro: '私たちはつい視覚ばかりに頼って、ほかの感覚を流し聞き・流し嗅ぎにしがちです。外の世界に5分だけ立ち止まり、音や肌ざわり、香り、かすかな味覚まで丁寧に拾い上げてみましょう。',
    styles: ['Descriptive', 'Literary', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Sight, Light & Distance',
          jaTheme: '光・動き・遠くの輪郭',
          items: [
            {
              term: 'dappled',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Patterned with shifting patches of bright sunlight and soft shadow.',
              example: 'Dappled light flickered across the concrete steps beneath the sycamore leaves.',
            },
            {
              term: 'glint',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Send off a tiny, crisp spark of reflected light from metal, glass, or water.',
              example: 'Bicycle spokes glinted briefly as riders turned past the corner bakery.',
            },
            {
              term: 'silhouette',
              pos: 'noun',
              depth: 'core',
              meaning: 'A dark, clean outline seen against a brighter sky or lit window.',
              example: 'Power lines and perched sparrows formed sharp silhouettes against the pale dusk.',
            },
            {
              term: 'drift',
              pos: 'verb',
              depth: 'core',
              meaning: 'Move gently without hurry on wind, water, or open air.',
              example: 'White dandelion seeds drifted sideways over the iron fence.',
            },
          ],
        },
        {
          theme: 'Soundscapes & Open-Air Scents',
          jaTheme: '外の音と風に乗る香り',
          items: [
            {
              term: 'hum of traffic',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The steady, low background murmur of distant tires and engines.',
              example: 'Beneath the birdsong, a faint hum of traffic reminded me the highway lay two miles east.',
            },
            {
              term: 'carried on the breeze',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Brought faintly toward you through shifting outdoor air.',
              example: 'The smell of freshly cut grass and damp cedar arrived carried on the breeze.',
            },
            {
              term: 'briny',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Salty, crisp, and clean with sea spray or tidal seaweed.',
              example: 'A briny gust brushed my face the moment I reached the stone seawall.',
            },
            {
              term: 'rustle',
              pos: 'verb',
              depth: 'core',
              meaning: 'Stir softly with dry papery friction as wind passes through leaves.',
              example: 'Dry oak leaves rustled steadily along the gutter.',
            },
          ],
        },
        {
          theme: 'Touch, Temperature & Subtle Taste',
          jaTheme: '肌触り・温度・かすかな味覚',
          items: [
            {
              term: 'gritty',
              pos: 'adj',
              depth: 'core',
              meaning: 'Rough with fine sand, stone dust, or concrete grain beneath fingertips.',
              example: 'The low stone parapet felt sun-warmed and slightly gritty under my elbows.',
            },
            {
              term: 'cool breeze',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A gentle flow of refreshing air brushing across neck or wrists.',
              example: 'A cool breeze lifted the edges of my collar as clouds crossed the sun.',
            },
            {
              term: 'metallic',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Clean, sharp, and faintly mineral on the tongue, like cold rain or frosty air.',
              example: 'Breathing in winter mist left a faint metallic coolness across the back of my tongue.',
            },
            {
              term: 'take in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Absorb details slowly and consciously through all your senses.',
              example: 'Stopping at the crosswalk for one full minute let me take in the entire street.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'First my eyes settle on [visual anchor], then [sound cue] and [scent/touch cue] begin to surface underneath.',
          note: 'Layers the five senses progressively instead of listing them mechanically ("I see... I hear...").',
        },
        {
          frame: 'Even taste finds its way in when [natural subtle taste detail - rain, salt mist, lingering drink, cold air].',
          note: 'Integrates taste honestly and organically outdoors without sounding forced.',
        },
      ],
      distinctions: [
        {
          pair: 'hear vs. listen for',
          difference: 'Hear describes sounds reaching your ears passively; listen for conveys active, deliberate attention searching out subtle layers beneath obvious noise.',
        },
        {
          pair: 'breeze vs. draft',
          difference: 'Breeze feels pleasant, natural, and open outdoors; draft usually describes an unwanted narrow stream of cool air slipping through an indoor crack or hallway.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Pick One Outdoor Vantage Point',
          prompt: 'Stand at a real doorway, balcony, park bench, seawall, or street corner rather than inventing a generic landscape.',
        },
        {
          id: 'w2',
          label: 'Sight & Sound (Foreground + Background)',
          prompt: 'Note one close visual detail and one distant one, paired with one crisp nearby sound and one low background drone.',
        },
        {
          id: 'w3',
          label: 'Touch & Smell',
          prompt: 'Notice what your palms or feet press against (gritty rail, damp grass, cool breeze on neck) and two faint smells carried on the air.',
        },
        {
          id: 'w4',
          label: 'An Honest Trace of Taste',
          prompt: 'Avoid forced metaphors: include one real taste present right there (salt spray on lips, cool raindrop, lingering mint/coffee, cold mineral air).',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'Five Minutes on the Front Steps After Rain',
        text: 'Stepping onto my front porch right after an afternoon shower, the whole street looks freshly washed. Sunlight breaks through thin clouds, scattering dappled light across wet gray pavement while puddles reflect bright triangles of blue sky and red brake lights at the corner. Two sparrows shake silver droplets off the hedge and hop along the iron gate.\n\nWhen I pause and listen closely, water still ticks steadily from the aluminum gutter onto a plastic recycling bin, layered over the soft hiss of car tires rolling along the wet avenue. Leaning against the wooden railing, I feel cool damp wood beneath my palm and a crisp breeze brushing my forearms. Carried on the breeze comes the earthy scent of wet soil, crushed rosemary from the planter beside the steps, and faint toasted garlic from a neighbor\'s open kitchen window. Lifting my mug of hot black tea to my lips, the warm, slightly bitter sip contrasts sharply with the clean cold air, anchoring all five senses cleanly in one ordinary porch minute.',
        craftNote: 'Weaves all five senses naturally without mechanical checklist phrasing ("I see... I smell..."), anchoring taste honestly via a hot mug of tea on the porch.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Low Tide Along the Stone Breakwater',
        text: 'At six in the evening, the narrow stone breakwater behind our town splits the harbor neatly from the open bay. Visually, the scene is all pale motion: low sun glinting off gentle ripples, white gulls wheeling against lilac clouds, and dark green kelp swaying just beneath the clear edge of the tide. A wooden fishing skiff rocks steadily beside a rust-streaked buoy.\n\nClose your eyes for three seconds and the water announces itself by ear: rhythmic slaps against wet granite blocks, the hollow clank of rigging tapping an aluminum mast, and the distant hum of highway traffic fading behind the bluff. Underfoot, barnacles and gritty salt-dried stone grip the soles of my sneakers while a brisk wind tugs cool curls of hair against my cheek. The air smells sharply briny, blending wet seaweed with faint pine resin drifting down from the hillside above. When a sudden splash sends fine mist across the rocks, I catch a clean, unmistakable taste of cold sea salt on my lower lip - proof that stepping outside with real attention turns a routine walk into a complete reset.',
        craftNote: 'Integrates all five modalities organically at a harbor wall, letting fine sea mist provide a completely natural taste detail.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'October Noon at the Farmers Market Edge',
        text: 'Stand just beyond the white canvas canopies of the Saturday park market and the world arrives in overlapping layers rather than a single picture. Overhead, tall plane trees drop pale ochre leaves that drift slowly past strung twine and wooden crates heaped with dusty purple plums, bright ginger roots, and dark leafy kale beaded with spray-bottle water. Sunlight catches the brass balance scales and flashes sharply off stacked glass honey jars.\n\nBeneath the bright surface moves a steady civic orchestra: the crisp snap of paper bags shaken open, coins ringing into tin cash boxes, a toddler laughing near the fountain, and dry leaves rustling underfoot along the gravel border. My fingers rest on a cold, slightly damp stone bench while sun warms the back of my wool coat, dividing my body neatly between shade and autumn heat. Each shift of wind trades one scent for another - first woodsmoke and roasted chestnuts from the corner brazier, then sharp damp soil and bruised basil stems from the herb table ten paces away. Biting straight into a chilled orchard apple handed across the crate, tart crisp juice bursts across my tongue alongside the faint smoky sweetness still hanging in the air, folding the entire afternoon into one bright, grounded moment.',
        craftNote: 'Balances rich five-sense density with architectural clarity, closing cleanly as the tart apple folds smell, temperature, sound, and taste together.',
      },
    ],
  },

  'x07-001': {
    id: 'x07-001',
    intro: 'Shutting off sight changes everything you notice. Listen for the quiet machinery underneath a room, the cadence of passing footsteps, and the exact shape of the silences between sounds.',
    jaIntro: '視覚を閉じて耳を澄ますと、いつもの部屋や通りの輪郭がまったく違って聞こえてきます。奥で鳴り続ける小さな機械音、足音のリズム、そして音と音のあいだの静寂を書き出してみましょう。',
    styles: ['Descriptive', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Continuous Drones & Low Machinery',
          jaTheme: '背景に響き続ける低い音',
          items: [
            {
              term: 'low hum',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A steady, soft vibration produced continuously by appliances, vents, or distant roads.',
              example: 'After midnight, the low hum of the refrigerator becomes the heartbeat of the apartment.',
            },
            {
              term: 'tick',
              pos: 'verb',
              depth: 'core',
              meaning: 'Produce tiny, crisp, evenly spaced metallic clicks.',
              example: 'Hot radiator pipes tick softly as steam moves through the walls.',
            },
            {
              term: 'muffled',
              pos: 'adj',
              depth: 'core',
              meaning: 'Softened and blunted by walls, closed doors, snow, or distance.',
              example: 'Only the muffled bass of a neighbor\'s radio reaches across the stairwell.',
            },
            {
              term: 'rattle',
              pos: 'verb',
              depth: 'core',
              meaning: 'Shake with quick, loose knocking sounds against a frame or surface.',
              example: 'Loose shutters rattle briefly whenever a bus accelerates past the alley.',
            },
          ],
        },
        {
          theme: 'Sharp & Punctuated Sounds',
          jaTheme: '静けさを区切る瞬間的な音',
          items: [
            {
              term: 'click shut',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Close crisply with one clean mechanical latch sound.',
              example: 'Downstairs, the front entry door clicks shut and locks with a short metallic snap.',
            },
            {
              term: 'scrape',
              pos: 'verb',
              depth: 'core',
              meaning: 'Drag with dry friction across tile, stone, or wood.',
              example: 'A kitchen chair scrapes lightly across floorboards one floor up.',
            },
            {
              term: 'chime',
              pos: 'noun',
              depth: 'core',
              meaning: 'A brief melodic ring from a crosswalk, elevator, clock, or shop bell.',
              example: 'Every ninety seconds, the pedestrian crosswalk sends out its gentle two-note chime.',
            },
            {
              term: 'creak',
              pos: 'verb',
              depth: 'core',
              meaning: 'Groan gently with drawn-out wooden strain under shifting weight.',
              example: 'The hallway planks creak twice in familiar rhythm as someone heads toward the kettle.',
            },
          ],
        },
        {
          theme: 'Cadence, Distance & Silence',
          jaTheme: 'リズム・距離感・沈黙の厚み',
          items: [
            {
              term: 'hush',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A sudden, deep quiet that makes tiny lingering sounds feel sharper.',
              example: 'When the air conditioner switches off, a sudden hush drops over every corner.',
            },
            {
              term: 'swell and fade',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Grow steadily louder as something nears, then taper smoothly into distance.',
              example: 'Express trains swell and fade along the embankment every twelve minutes.',
            },
            {
              term: 'steady beat',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A calm, repeating acoustic rhythm like dripping water, footsteps, or rain.',
              example: 'Drops from the eaves tap out a steady beat on the tin awning.',
            },
            {
              term: 'echo',
              pos: 'verb',
              depth: 'core',
              meaning: 'Bounce faintly off hard walls or empty halls after the source stops.',
              example: 'A single cough echoes briefly down the empty stairwell before vanishing.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Before anything louder arrives, the room holds only [continuous background sound] and [tiny repeating tick or pulse].',
          note: 'Establishes the baseline floor of an acoustic scene before layering sharper sounds.',
        },
        {
          frame: 'Then [sudden sound] breaks the quiet, followed by a brief hush where even [faintest detail] stands out.',
          note: 'Uses contrast between sound and silence to create natural rhythm without sight.',
        },
      ],
      distinctions: [
        {
          pair: 'quiet vs. hushed',
          difference: 'Quiet indicates low volume overall; hushed suggests an expectant, deliberate stillness (such as a room just before rain or a theater before curtain rise).',
        },
        {
          pair: 'hum vs. buzz',
          difference: 'Hum is low, smooth, and soothing (a refrigerator, a distant engine, a gentle voice); buzz is higher, sharper, and faintly vibrating (a bee, a fluorescent tube, a phone on wood).',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Close Your Eyes & Name the Acoustic Baseline',
          prompt: 'Pick one familiar room, street, or season. What continuous low drone sits underneath everything else (fridge hum, wind, distant highway, boiler)?',
        },
        {
          id: 'w2',
          label: 'List Five Distinct Sounds by Proximity',
          prompt: 'Sort five real sounds from closest (breathing, pen scratch, kettle rumble) to farthest (train horn, crows, sirens, rain on a roof).',
        },
        {
          id: 'w3',
          label: 'Map One Silence or Pause',
          prompt: 'Notice a specific moment when a machine cycles off or traffic stops at a red light: what does the sudden hush reveal?',
        },
        {
          id: 'w4',
          label: 'Zero-Sight Audit',
          prompt: 'Read your finished draft and cut EVERY color, light word, visual verb ("see," "look," "glow," "shadow"), or purely visual appearance word so sound alone carries the entire world.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'Six-Fifteen From the Next Room',
        text: 'At six-fifteen on a weekday morning, our apartment wakes up sound by sound before anyone speaks a word. Underneath everything sits the steady low hum of the refrigerator, paired with the quiet tick of the wall clock in the hallway. Then the bedroom door creaks gently open, followed by the soft pad of socked feet moving down the corridor.\n\nFrom the kitchen comes a familiar sequence: the sharp metallic snap of the gas stove igniter, the hollow rush of water filling the kettle, and the faint clink of two ceramic mugs lifted onto the counter. A cabinet hinge squeaks briefly and shuts with a dull wooden thud. Soon the kettle begins to murmur, rising from a gentle rumble into a thin, impatient whistle before clicking silent all at once. In the sudden hush afterward, water pours in a steady stream, a spoon rings twice against porcelain, and somewhere down on the avenue a bus sighs loudly at its stop and pulls away.',
        craftNote: 'Strictly obeys the zero-sight constraint (zero colors, light words, or visual verbs), mapping an entire morning routine purely through pitch, sequence, and silence.',
      },
      {
        depth: 'Developing',
        angle: 'Observational',
        title: 'Saturday Morning Along Elm Street',
        text: 'Our neighborhood announces Saturday purely through cadence. On weekdays, footsteps hurry past in crisp, uneven bursts; today, soles shuffle more slowly, pausing whenever two voices overlap in easy laughter. Every ninety seconds, the crosswalk at the intersection sends out its cheerful two-note chime, immediately answered by the soft whirr of bicycle chains and the dry slap of a basketball bouncing across the alley.\n\nNearer at hand, a metal shop gate rolls upward with a rattling roar that makes two pigeons clap their wings briskly into the air. A coffee grinder starts up next door, whining high for ten seconds before dropping into a sudden, welcoming hush. Inside that pause, smaller sounds surface: dry leaves scraping along the gutter, a dog collar jingling lightly as paws trot past the stoop, and the muffled voice of a radio announcer reading weekend weather through an upstairs doorway. Around noon, a delivery bell chimes once, car doors thump shut in pairs, and the street settles into an unhurried afternoon murmur.',
        craftNote: 'Builds a complete neighborhood portrait strictly through sound, distance, and tempo contrast (weekday bursts vs. Saturday cadence) with zero visual intrusion.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'How Autumn Rain Moves Through the Building',
        text: 'In late October, rain reaches my fifth-floor room in three distinct movements. First comes warning rather than water: wind gathers along the eaves, pressing a low, hollow sigh against the casement latches while dry sycamore leaves skitter rapidly across the concrete terrace like whispered static. Inside, the radiator ticks once, twice, then falls still, leaving a taut hush where even the steady beat of my own breathing feels louder.\n\nThen the opening drops arrive - sparse, heavy taps striking the aluminum ledge in hesitant intervals before doubling, tripling, and stitching together into a continuous drumming chorus overhead. Below the balcony, rainwater finds the downspout, tumbling through hidden tin elbows with an eager, gurgling rush that swells and fades with every gust. Through the hallway walls, the whole building adjusts its acoustics: muffled footsteps pause by the doormat to shake an umbrella with three sharp snaps, a neighbor\'s latch clicks shut, and the distant freight train along the river sounds softer, wrapped in wet air. When the squall eases twenty minutes later, only slow residual drips linger on the gutter, spacing themselves farther and farther apart until silence claims the corridor once more.',
        craftNote: 'Orchestrates a storm across three musical movements (warning, chorus, residual drips) using pure acoustic geometry and zero visual language.',
      },
    ],
  },

  'x07-002': {
    id: 'x07-002',
    intro: 'A room never stays the same room from dawn to midnight. Put one exact place side by side in two contrasting lights and watch how geometry, color, and emotional mood shift without a single piece of furniture moving.',
    jaIntro: '同じ部屋や街角でも、朝と夜、晴れと雨ではまったく別の場所に見えます。家具も建物も動いていないのに、光の質だけで空気や感情が一変する対比を描き分けてみましょう。',
    styles: ['Descriptive', 'Literary', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Morning, Direct & Sharp Light',
          jaTheme: '朝の光・直射・くっきりした影',
          items: [
            {
              term: 'slanted',
              pos: 'adj',
              depth: 'core',
              meaning: 'Falling at a low diagonal angle across walls, tables, or floors.',
              example: 'At seven o\'clock, slanted sunlight cuts clean bright rectangles across the kitchen tiles.',
            },
            {
              term: 'crisp shadow',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A sharp-edged dark outline cast by strong, direct sun.',
              example: 'Noon sun drops crisp shadows directly beneath every parked bicycle.',
            },
            {
              term: 'wash over',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Spread cleanly and evenly across an entire surface or wall.',
              example: 'Pale morning daylight washes over the plaster, revealing every brush stroke.',
            },
            {
              term: 'glare',
              pos: 'noun',
              depth: 'core',
              meaning: 'Intense, flat brightness that bleaches colors and sharpens surfaces.',
              example: 'At two in the afternoon, harsh glare turns the bus shelter glass into a white sheet.',
            },
          ],
        },
        {
          theme: 'Evening, Rain & Artificial Glow',
          jaTheme: '夕暮れ・雨天・人工の明かり',
          items: [
            {
              term: 'amber',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Warm golden-honey in tone, typical of sunset or soft table lamps.',
              example: 'One paper lamp fills the corner with a gentle amber glow after nine.',
            },
            {
              term: 'long shadows',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Stretched, dramatic silhouettes reaching far across ground near sunrise or dusk.',
              example: 'By five-thirty, parked benches throw long shadows all the way across the brick lane.',
            },
            {
              term: 'cast a glow',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Spread soft, colored illumination gently onto nearby objects.',
              example: 'Wet asphalt mirrors the bakery sign and casts a warm glow onto passersby.',
            },
            {
              term: 'fluorescent',
              pos: 'adj',
              depth: 'core',
              meaning: 'Cool, steady, slightly pale white artificial tube light.',
              example: 'Under overhead fluorescent light, the corner laundromat looks stark and wide awake.',
            },
          ],
        },
        {
          theme: 'How Light Transforms Mood',
          jaTheme: '光がもたらす空間の変容',
          items: [
            {
              term: 'soften',
              pos: 'verb',
              depth: 'core',
              meaning: 'Make sharp edges, flaws, or clutter look gentler and more welcoming.',
              example: 'Evening lamplight softens the chipped paint along the bookshelf.',
            },
            {
              term: 'recede',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Step quietly back into shadow so only central details stay prominent.',
              example: 'Once the desk lamp clicks on, the unwashed dishes in the far sink mercifully recede.',
            },
            {
              term: 'sharpen',
              pos: 'verb',
              depth: 'core',
              meaning: 'Bring cracks, dust, outlines, or contrasts into sudden crisp focus.',
              example: 'Direct morning sun sharpens every watermark ring on the oak table.',
            },
            {
              term: 'altogether different',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Changed so thoroughly in mood that it feels like a second place entirely.',
              example: 'Rain turns that hurried intersection into an altogether different scene.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'At [hour/weather A], [place] feels [mood A], every surface [visual behavior]. Come [hour/weather B], the exact same room turns [mood B].',
          note: 'Builds an architectural two-part hinge that keeps both halves tightly anchored to one spot.',
        },
        {
          frame: 'Not a single chair moves, yet changing the light turns [specific flaw or detail] from [impression A] into [impression B].',
          note: 'Highlights the central insight of the exercise: light rewrites perception.',
        },
      ],
      distinctions: [
        {
          pair: 'glare vs. glow',
          difference: 'Glare is harsh, blinding, and exposes flaws or forces squinting; glow is warm, gentle, and inviting, wrapping surfaces softly.',
        },
        {
          pair: 'dim vs. shadowy',
          difference: 'Dim describes low overall brightness across a whole space; shadowy highlights strong uneven contrast between dark pockets and lit edges.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Lock Down One Exact Place & Three Fixed Objects',
          prompt: 'Choose one room, window, or street corner, and name three fixed details inside it (e.g., table, kettle, tile wall; or bench, awning, puddle) that will appear in BOTH halves.',
        },
        {
          id: 'w2',
          label: 'Light A (Hour or Weather #1)',
          prompt: 'Describe how your first light hits those three fixed objects: direction, color temperature, shadows, and emotional mood.',
        },
        {
          id: 'w3',
          label: 'Light B (Contrasting Hour or Weather #2)',
          prompt: 'Return to those exact same three objects in the second light. What sharpens, softens, reflects, or recedes into shadow?',
        },
        {
          id: 'w4',
          label: 'The Mood Shift',
          prompt: 'In one closing thought, name what the contrast reveals about how differently you inhabit the same space.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'My Kitchen Table at Seven and at Ten',
        text: 'At seven o\'clock on a clear weekday morning, my small kitchen feels brisk, honest, and wide awake. Slanted sunlight clears the building next door and washes directly across the pale wooden table, exposing every faint scratch, coffee ring, and drifting speck of dust above the toaster. The white wall tiles gleam brightly, the steel kettle flashes silver, and crisp shadows from the window blinds stripe the linoleum floor. Sitting there in that clean brightness makes me sit straighter, finish breakfast briskly, and get moving.\n\nReturn to that exact same table at ten o\'clock at night and it feels like an altogether different room. With the overhead light switched off and only the small amber lamp glowing beside the fruit bowl, the cluttered counter and unwashed pan in the sink quietly recede into soft shadow. The wood grain looks deeper and warmer, the dark window turns into a soft mirror holding the lamp\'s reflection, and all the daytime urgency disappears. Not a single chair has moved, yet morning light pushes you out into the world while evening light gathers you quietly back inside.',
        craftNote: 'Carries three fixed anchors (wooden table, kettle/sink, window) cleanly across both hours to show light transforming mood without moving furniture.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Corner Bus Stop: Midday Glare vs. Wet Twilight',
        text: 'At one in the afternoon in July, the corner bus stop outside the pharmacy has almost no charm at all. Harsh overhead glare bleaches the gray concrete curb nearly white and flattens the chipped green paint on the metal bench. Under direct sun, the scratched plastic shelter panel shows every old sticker mark and smudge of street dust, while shadows shrink down into thin dark strips right beneath waiting shoes. People squint toward the empty avenue, fanning themselves with folded receipts and looking slightly irritable.\n\nCatch that exact same corner at six-thirty on a rainy October evening, and the city performs a quiet magician\'s trick. Twilight turns the sky deep slate blue while red taillights, amber pharmacy letters, and white streetlamps spill across the wet asphalt in long, trembling ribbons of color. Beads of rain soften the scratched shelter glass into a glowing curtain, and the green bench looks dark and sheltered beneath the roof. Standing there with my umbrella folded inside the small pool of warm light, the hurried sidewalk I resent at noon feels oddly tender - almost like a tiny lit stage where strangers rest together before heading home.',
        craftNote: 'Tracks the exact same bench, shelter panel, and curb from unforgiving July glare to reflective rainy twilight, earning a warm closing shift.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Two Seasons Inside the Reading Room',
        text: 'Nothing inside the west reading room of the municipal library has changed since 1978: the same tall arched windows, the same oak tables rubbed dark along their edges, the same rows of clothbound reference volumes lining the pale plaster walls. Yet the room lives two completely separate lives depending on what kind of sky leans against the glass.\n\nOn a flat overcast morning in January, light enters without direction or drama, cool and silver as damp slate. There are almost no shadows at all. Book spines read cleanly in muted blues and greens, brass lamp bases sit dull and understated, and every page lies evenly lit with calm, businesslike clarity. You feel invisible inside that diffuse gray light - free to think steadily for three hours without noticing time move.\n\nCome back at four-thirty on a clear October afternoon, however, and the entire room catches fire slowly. Low sun pours through the tall arches at a steep diagonal, turning pale plaster warm honey and setting floating dust motes turning gently inside bright slanted columns. Long shadows stretch from chair legs half the width of the hall while gilded lettering along the upper shelves wakes up one spine at a time. Suddenly the serious study hall turns theatrical and bittersweet, reminding every reader glancing up from a margin note how briefly that exact golden angle lasts before the glass cools back to blue.',
        craftNote: 'Contrasts diffuse January silver with low October diagonal fire across one unchanged civic room, turning shifting daylight into a meditation on attention and time.',
      },
    ],
  },

  'x07-003': {
    id: 'x07-003',
    intro: 'Avoid telling the reader that someone is "kind," "strict," or "nervous." Watch their hands, collar creases, posture, stride, and vocal cadence closely enough that the reader deduces their entire character without a single label.',
    jaIntro: '「優しい」「厳しい」「緊張している」といった性格の形容詞を封印してみましょう。手元の癖、姿勢、歩幅、話し方の間、衣服のしわだけで人物像が立ち上がる描写に挑戦します。',
    styles: ['Descriptive', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Hands, Micro-Habits & Objects',
          jaTheme: '手元・小さな癖・モノの扱い',
          items: [
            {
              term: 'fold neatly',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Crease paper, napkins, or cloth along tidy, deliberate edges.',
              example: 'After paying, he folds the paper receipt into neat quarters before sliding it into his breast pocket.',
            },
            {
              term: 'tap',
              pos: 'verb',
              depth: 'core',
              meaning: 'Strike fingertips, a heel, or a pen lightly and rhythmically against a surface.',
              example: 'Her ring finger taps twice against the teacup rim before she lifts it.',
            },
            {
              term: 'adjust',
              pos: 'verb',
              depth: 'core',
              meaning: 'Shift glasses, sleeves, or objects by a tiny fraction until they sit right.',
              example: 'He adjusts his steel spectacles with one knuckle and lines the salt shaker parallel to the menu.',
            },
            {
              term: 'rest on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Place hands or elbows steadily on a counter, knee, or shoulder.',
              example: 'Both broad palms rest flat on the butcher block while he listens to each order.',
            },
          ],
        },
        {
          theme: 'Posture, Gait & Physical Presence',
          jaTheme: '姿勢・歩き方・身体の佇まい',
          items: [
            {
              term: 'upright',
              pos: 'adj',
              depth: 'core',
              meaning: 'Held straight through the spine and shoulders without slumping.',
              example: 'Even on the last bench of the commuter train, she sits upright with both ankles crossed.',
            },
            {
              term: 'lean forward',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Angle the upper body slightly closer to hear or inspect something closely.',
              example: 'Whenever a child steps up to the counter, he leans forward onto his forearms to meet eye level.',
            },
            {
              term: 'tilt one\'s head',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Angle the head slightly sideways while listening or studying a detail.',
              example: 'She tilts her head a fraction to the left and waits two beats before replying.',
            },
            {
              term: 'unhurried stride',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Even, unpressured footsteps that neither rush nor drag.',
              example: 'He crosses the busy station concourse with an unhurried stride while others weave past.',
            },
          ],
        },
        {
          theme: 'Voice Cadence & Clothing Traces',
          jaTheme: '声のテンポと衣服のディテール',
          items: [
            {
              term: 'measured pace',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Speaking in even, unhurried phrases with clear pauses between thoughts.',
              example: 'She delivers every answer at a measured pace, never raising volume to claim the floor.',
            },
            {
              term: 'pause before answering',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Let a brief beat of silence sit before speaking.',
              example: 'He pauses a full second before answering even the simplest question about the weather.',
            },
            {
              term: 'rolled-up sleeves',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Shirt cuffs folded cleanly back to the forearms, ready for practical hands-on work.',
              example: 'Even in November, she works in a pale blue cotton shirt with neatly rolled-up sleeves.',
            },
            {
              term: 'pressed collar',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A freshly ironed shirt neckline showing crisp, deliberate care.',
              example: 'Under an old wool cardigan sits a starched white shirt with a sharply pressed collar.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Before [action], [he/she] always [tiny recurring gesture with hands or posture].',
          note: 'Reveals inner temperament immediately through repeated physical choreography.',
        },
        {
          frame: 'When speaking, [his/her] voice [cadence/pitch detail], leaving just enough silence for [listener reaction].',
          note: 'Shows personality through rhythm of speech rather than trait labels.',
        },
      ],
      distinctions: [
        {
          pair: 'gesture vs. habit',
          difference: 'A gesture is a single physical movement communicating something in a moment (sliding a chair out); a habit is a recurring pattern repeated unconsciously across days (clicking a pen, aligning coasters).',
        },
        {
          pair: 'stride vs. shuffle',
          difference: 'Stride conveys long, clean, purposeful steps; shuffle describes short, low steps where soles graze the floor from fatigue, age, or hesitation.',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Pick One Observable Person in Motion',
          prompt: 'Choose a real person you know or observe regularly (a neighborhood shopkeeper, relative, teacher, coworker, bus driver) doing an everyday task.',
        },
        {
          id: 'w2',
          label: 'Hands & Clothing Clues',
          prompt: 'List three concrete details about their fingers, knuckles, sleeves, shoes, or how they handle an ordinary tool (pen, kettle, keys, cloth).',
        },
        {
          id: 'w3',
          label: 'Posture, Eye Line & Speech Cadence',
          prompt: 'How do they stand, lean, breathe, or pace their sentences when talking or listening? Skip every abstract adjective!',
        },
        {
          id: 'w4',
          label: 'Zero-Label Audit',
          prompt: 'Scan your finished piece and cut every personality word ("kind," "strict," "nervous," "patient," "confident," "shy," "warm," "organized") so the reader infers the person completely from physical evidence.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'Behind the Counter at Six-Thirty',
        text: 'Mr. Sato runs the dry-cleaning shop on the corner in a faded gray cardigan whose cuffs are pushed neatly back to his forearms. Whenever the door bell rings, he sets his steaming iron upright on its metal heel, wipes both palms down the sides of his trousers, and steps straight to the counter before the customer reaches the mat. His shoulders curve slightly forward from forty years over the pressing board, yet his chin stays level.\n\nWhen handing back a pressed coat, he lifts the wire hanger by its hook with his left hand while his right brushes one invisible speck off the lapel. He counts change slowly onto the green rubber tray, coin by coin, sliding each silver piece forward with his thumb before looking straight up into the customer\'s face. On rainy Tuesdays, he always pulls a folded paper towel from beneath the register and lays it beside the pen dish without saying a word. If someone rushes in holding a wrinkled shirt five minutes past closing, he checks the wall clock once, unlatches the glass door, and reaches for the ticket pad.',
        craftNote: 'Reveals deep reliability, craftsmanship, and generosity purely through concrete counter actions (wiping palms, brushing lapels, sliding coins, unlatching the door) with zero personality adjectives.',
      },
      {
        depth: 'Developing',
        angle: 'Observational',
        title: 'Waiting in Chair Four',
        text: 'The man in the fourth lobby chair wears a newly pressed navy blazer whose left cuff still holds a faint horizontal crease from the garment bag. Both heels rest squarely on the tiled floor, yet his right knee bounces three quick beats, stops whenever footsteps pass the hallway glass, then resumes four seconds later. Across his lap sits a slim cardboard folder with a brass clip aligned dead-center along its upper edge.\n\nEvery minute or so, he lifts a black ballpoint pen, twists the barrel open until the tip clicks out, looks at the blank line across his notepad, and twists it shut again without writing a letter. When the receptionist says his name, his thumb brushes once across his collar button before he stands in one smooth upward motion. Walking down the corridor behind her, his shoulders square back, his pace slows by half a step to match hers, and his first "Good morning" lands low, clear, and evenly spaced without a trace of hurry.',
        craftNote: 'Captures inner tension shifting into outward steadiness entirely via garment creases, knee rhythm, pen clicks, and vocal pacing without using "nervous," "anxious," or "composed."',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Hands Over the Violin Bridge',
        text: 'Before a lesson begins, Elena stands beside the music stand with her ankles together and her arms folded loosely below her ribs, listening until the final note stops vibrating off the bare plaster walls. She wears dark wool trousers, scuffed leather flats, and a linen blouse buttoned all the way to the collarbone, its silver watchband sitting slack around a narrow wrist. When a phrase drifts sharp, she neither frowns nor raises her voice; she simply lifts one forefinger half an inch from her sleeve and holds it still in midair until the bow halts on its own.\n\nOnly then does she step closer. Her knuckles are prominent, the nails trimmed short and bare along both hands. With two fingertips, she adjusts a student\'s left elbow barely a quarter-inch inward, pauses a full beat, and murmurs four words at a measured pace: "Again, from bar twelve." If the third attempt catches the right resonance, the corner of her mouth lifts for barely half a second, her shoulders drop an inch, and she reaches behind her to turn the sheet music ahead without looking down. At the end of the hour, she wipes rosin dust from the chinrest with a square of washed cotton, folds the cloth along its exact old creases, and holds the heavy studio door open until the student\'s footsteps reach the bottom stair.',
        craftNote: 'Constructs a vivid portrait of rigor and understated devotion strictly through physical choreography (a raised forefinger, a quarter-inch elbow shift, rosin cloth folds) without a single trait label.',
      },
    ],
  },

  'x07-004': {
    id: 'x07-004',
    intro: 'Real observation happens across minutes, not frozen snapshots. Choose one tiny physical change unfolding right in front of you and track its opening cue, middle turning point, and quiet finish.',
    jaIntro: '観察とは静止画ではなく、数分間の変化を追いかけることです。乾いた舗道に落ちる最初の雨粒や茶葉が開く様子など、目の前で進む小さな変容を始点・転換点・余韻まで丁寧に追ってみましょう。',
    styles: ['Descriptive', 'Literary', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Gradual Motion & Progression',
          jaTheme: 'ゆるやかな変化と広がり',
          items: [
            {
              term: 'unfold',
              pos: 'verb',
              depth: 'core',
              meaning: 'Open slowly out of a curled or tight shape over moments.',
              example: 'Hot water hits the tight green pearls, and within a minute whole leaves begin to unfold.',
            },
            {
              term: 'creep',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Advance slowly and almost invisibly across a floor, wall, or sky.',
              example: 'Sunlight creeps inch by inch across the rug until it touches the chair leg.',
            },
            {
              term: 'deepen',
              pos: 'verb',
              depth: 'core',
              meaning: 'Grow richer, darker, or more saturated steadily over time.',
              example: 'Clear water deepens from pale straw to warm copper as the tea steeps.',
            },
            {
              term: 'gradually',
              pos: 'adv',
              depth: 'core',
              meaning: 'Happening in smooth, continuous stages rather than jumping suddenly.',
              example: 'Footsteps gradually thin out until only two stragglers remain near the turnstile.',
            },
          ],
        },
        {
          theme: 'Threshold & Tipping Moments',
          jaTheme: '変化が切り替わる臨界点',
          items: [
            {
              term: 'give way to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Transition completely from an earlier state into a new dominant one.',
              example: 'Scattered dark dots on the sidewalk suddenly give way to a single shiny sheet of water.',
            },
            {
              term: 'all at once',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Cross a tipping point suddenly after slow buildup.',
              example: 'For two minutes nothing seems to move, then all at once the whole cloud of steam lifts.',
            },
            {
              term: 'turn from ... to ...',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Track an exact color, sound, or texture transformation cleanly.',
              example: 'Within ninety seconds, dry gray concrete turns from dusty matte to slick charcoal.',
            },
            {
              term: 'settle',
              pos: 'verb',
              depth: 'core',
              meaning: 'Come calmly to rest after swirling, rising, or bustling motion.',
              example: 'Swirling leaves finally settle flat along the curved bottom of the glass pot.',
            },
          ],
        },
        {
          theme: 'Micro-Sensory Shifts',
          jaTheme: '細かな視覚・質感の移ろい',
          items: [
            {
              term: 'speckle',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Dot a dry or even surface with scattered small spots.',
              example: 'The first hesitant raindrops speckle the dusty hood of the parked car.',
            },
            {
              term: 'swirl',
              pos: 'verb',
              depth: 'core',
              meaning: 'Twist smoothly in soft rising or circling currents.',
              example: 'Pale threads of cream swirl through dark espresso before vanishing into tan.',
            },
            {
              term: 'dissipate',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Thin out smoothly and disappear into open air.',
              example: 'Breath mist dissipates off the cold mirror from the outer edges inward.',
            },
            {
              term: 'thin out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Become less dense and more spaced apart, as crowds, fog, or smoke do.',
              example: 'Three minutes after the express departs, the packed platform thins out to six quiet benches.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'For the first [brief time], almost nothing seems to happen except [tiny cue]; then [tipping shift] begins.',
          note: 'Builds genuine micro-narrative suspense across two or three ordinary minutes.',
        },
        {
          frame: 'By the time [closing marker] arrives, [original state] has quietly given way to [new state].',
          note: 'Closes the observation with a clean before-and-after arc.',
        },
      ],
      distinctions: [
        {
          pair: 'spread vs. seep',
          difference: 'Spread moves openly and visibly across a wide surface (shadows, puddles, ripples); seep moves slowly, quietly, and deeply through tiny pores or cracks (water into dry earth, color out of tea leaves).',
        },
        {
          pair: 'fade vs. dissipate',
          difference: 'Fade describes light, sound, or color growing weaker gradually while still holding shape; dissipate means breaking apart, thinning out, and scattering completely into the air (steam, fog, crowd tension).',
        },
      ],
    },
    worksheet: {
      archetype: 'Sensory & Spatial Observation',
      jaArchetype: '五感と空間の観察',
      steps: [
        {
          id: 'w1',
          label: 'Pick One Two-to-Five Minute Event',
          prompt: 'Choose a real physical change you can watch from start to finish (tea steeping, ice melting, rain hitting dry pavement, bread browning, fog clearing on glass, a platform emptying).',
        },
        {
          id: 'w2',
          label: 'Minute Zero: The Starting State',
          prompt: 'Establish the baseline before anything moves: color, dryness, stillness, density, or temperature.',
        },
        {
          id: 'w3',
          label: 'The Middle Threshold',
          prompt: 'Pinpoint the exact middle instant when hesitant change accelerates or crosses over (dots merging into sheen, tight leaves sinking and opening, doors closing and crowd breaking).',
        },
        {
          id: 'w4',
          label: 'The Settled Aftermath',
          prompt: 'Describe the quiet new state left behind once the short transformation finishes.',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Descriptive',
        title: 'Three Minutes in a Glass Teapot',
        text: 'Before hot water enters the clear glass teapot, the rolled oolong tea leaves look dry, dark, and tightly curled like tiny pebbles rattling softly against the bottom. The moment the kettle tilts and steaming water pours over them, tiny silver bubbles cling to every knot, lifting half the leaves up toward the surface in a gentle swirl while clear mist clouds the upper rim of the glass.\n\nFor the first thirty seconds, the water stays almost completely colorless. Then pale yellow threads begin to seep downward from the floating leaves, slowly stretching and blending until the whole pot deepens into warm honey gold. One by one, the soaked knots grow heavier, release their air bubbles, and sink steadily back to the floor of the pot. As they settle, they gradually unfold into wide, ruffled green leaves twice their dry size, releasing a clean, floral aroma through the spout. Within three quiet minutes, a spoonful of dry dark crumbs has turned into a calm amber garden waiting to be poured.',
        craftNote: 'Follows a three-minute transformation chronologically from dry pebbles through floating bubbles and downward color threads to settled open leaves.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'First Rain on July Asphalt',
        text: 'All afternoon, the paved lane outside my porch has stayed pale dusty gray, radiating stored heat back into the still air. The shift starts so quietly you almost miss it: one dark coin-sized spot appears near the white crosswalk stripe, then three more speckle the curb beside a fallen leaf. For nearly a minute, the dry asphalt drinks each scattered drop immediately, shrinking the dark marks back around their edges while the sharp, earthy smell of warm stone and dust rises straight up to the railing.\n\nThen the threshold tips. Drops begin landing faster than the hot pavement can absorb them, overlapping into uneven chains until pale matte concrete gives way all at once to a slick, dark charcoal sheet. Fine mist lifts half an inch above the surface, tiny silver rings bloom and collide across a shallow hollow by the drain, and the steady hiss of water drowns out the cicadas in the elm trees. Watching five minutes of dry glare surrender completely to gleaming darkness feels unexpectedly calming - a quiet reminder that even stubborn summer heat yields cleanly when its turn arrives.',
        craftNote: 'Captures the exact tipping point between scattered absorbed dots and a unified dark sheen, grounding reflection directly in micro-observation.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Platform Four After the Express Pulls Out',
        text: 'At six-twelve on a weekday evening, Platform Four is a tightly compressed ribbon of shoulders, briefcases, damp umbrellas, and lowered eyes standing three rows deep behind the yellow warning strip. Air hangs warm and faintly metallic beneath the concrete canopy as the headlight swells out of the tunnel, pushing a sudden dry wind across everyone\'s ankles. Brakes sigh, doors glide open in unison, and for forty brisk seconds the platform behaves like an hourglass turned upside down: incoming commuters step out along the center line while waiting lines fold smoothly inward around them.\n\nThen the melody chimes, rubber edges meet with a soft thud, and the lighted cars pull past in accelerating rectangles until the red tail lamps dwindle around the bend. Almost instantly, the acoustic and physical shape of the station transforms. The dense shuffle breaks into loose, uneven currents heading toward the escalators; coats stop brushing; scuffed gray tiles reappear beneath receding shoes. Within ninety seconds, the muffled drone of two hundred people thins out to the isolated click of one late runner\'s heels, then settles into near emptiness. Only a folded free newspaper drifting against a steel pillar and six quiet passengers waiting for the local train remain, leaving the wide platform suddenly cool, spacious, and faintly echoing under the fluorescent tubes.',
        craftNote: 'Maps a three-minute civic transformation with surgical attention to density, airflow, sound, and reappearing floor tiles as crowd gives way to echoing calm.',
      },
    ],
  },
}
