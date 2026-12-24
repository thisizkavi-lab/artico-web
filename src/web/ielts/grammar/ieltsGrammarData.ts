export interface IeltsGrammarExample {
  context: 'Writing Task 1' | 'Writing Task 2' | 'Speaking Part 1' | 'Speaking Part 2' | 'Speaking Part 3'
  sentence: string
  highlight: string
  why: string
}

export interface IeltsGrammarDrill {
  id: string
  prompt: string
  options: string[]
  answer: number
  explanation: string
}

export interface IeltsGrammarChapter {
  id: string
  code: string
  title: string
  summary: string
  targetSkill: string
  rule: string
  band6: string
  band8: string
  band8Focus: string
  note: string
  examples: IeltsGrammarExample[]
  drills: IeltsGrammarDrill[]
}

export const IELTS_GRAMMAR_CHAPTERS: IeltsGrammarChapter[] = [
  {
    id: 'hedging',
    code: '01',
    title: 'Hedging, Modals & Academic Caution',
    summary: 'Soften absolute claims so your essays and Part 3 answers sound measured and analytical.',
    targetSkill: 'Writing Task 2 · Speaking Part 3',
    rule: 'Examiners penalise sweeping claims ("always", "everybody", "will destroy") as weak reasoning. Pair cautious verbs (tend to, appear to), modal verbs (may, might, could), and frequency modifiers (broadly, largely, in many cases) to state accurate limits.',
    band6: 'Remote work destroys office teamwork and makes all young employees lonely.',
    band8: 'Prolonged remote work can weaken informal mentoring and may leave some early-career staff feeling isolated.',
    band8Focus: 'can weaken informal mentoring and may leave some',
    note: 'Hedge the strength of a claim, not your thesis itself. Your overall opinion stays decisive while your supporting evidence stays realistic.',
    examples: [
      {
        context: 'Writing Task 2',
        sentence: 'Higher fuel taxes tend to reduce short urban car trips, although rural drivers often lack viable alternatives.',
        highlight: 'tend to reduce',
        why: 'Shows a realistic general pattern without falsely claiming every driver stops driving.',
      },
      {
        context: 'Speaking Part 3',
        sentence: 'I think short-form video may partly explain why some readers struggle with longer books.',
        highlight: 'may partly explain',
        why: 'Sounds reflective and nuanced in Part 3 without stiff textbook phrasing.',
      },
      {
        context: 'Writing Task 2',
        sentence: 'Banning smartphones in schools is unlikely to solve attention issues on its own.',
        highlight: 'is unlikely to solve',
        why: 'Clean adjective hedging ("unlikely to") delivers a measured critique naturally.',
      },
    ],
    drills: [
      {
        id: 'hd-1',
        prompt: 'Choose the most accurate Band 8 academic claim for a Task 2 paragraph on congestion charges:',
        options: [
          'Congestion charges always eliminate traffic jams in every big city immediately.',
          'Congestion charges can noticeably curb peak-hour traffic when paired with reliable public transit.',
          'Maybe congestion charges are somewhat kind of good sometimes for cars.',
        ],
        answer: 1,
        explanation: '"Can noticeably curb ... when paired with" hedges cleanly with a realistic condition instead of exaggerating or sounding vague.',
      },
      {
        id: 'hd-2',
        prompt: 'Which sentence balances a clear opinion with measured academic caution?',
        options: [
          'Although tuition subsidies appear to broaden access, they rarely close regional attainment gaps on their own.',
          'Tuition subsidies probably might possibly help some people maybe.',
          'Tuition subsidies definitely fix every problem in higher education.',
        ],
        answer: 0,
        explanation: 'Never stack three hedges ("probably might possibly"). One clean hedge ("appear to", "rarely") sounds authoritative.',
      },
      {
        id: 'hd-3',
        prompt: 'Select the best Part 3 Speaking reply to "Will paper books disappear?"',
        options: [
          'Yes, nobody reads paper books anymore because everyone uses tablets.',
          'They are unlikely to vanish altogether, though everyday reference reading has largely shifted online.',
          'Paper books are 100 percent guaranteed to remain forever unchanged.',
        ],
        answer: 1,
        explanation: '"Unlikely to vanish altogether" + "has largely shifted" demonstrates natural Band 8 lexical and modal precision.',
      },
      {
        id: 'hd-4',
        prompt: 'Which revision removes over-generalisation without weakening the argument?',
        options: [
          'Advertisements force children to buy unhealthy snacks.',
          'Targeted food marketing tends to steer young viewers toward sugary snacks.',
          'Advertisements have no effect at all on children.',
        ],
        answer: 1,
        explanation: '"Tends to steer" replaces the unrealistic claim "force" while keeping the causal link strong.',
      },
    ],
  },
  {
    id: 'concession',
    code: '02',
    title: 'Concession, Contrast & Counter-Arguments',
    summary: 'Weigh opposing views inside one clean sentence using although, whereas, and despite.',
    targetSkill: 'Writing Task 1 & 2 · Speaking Part 3',
    rule: 'Band 7+ writers integrate contrast inside complex sentences instead of splitting every idea with "But..." or "However...". Use although / while / whereas + full clause (subject + verb), and despite / in spite of + noun phrase or -ing form.',
    band6: 'Although rail tickets are expensive, but trains are faster than buses. Despite it rained, attendance stayed high.',
    band8: 'Although rail tickets remain costly, trains cut travel times sharply. Despite heavy rain, attendance stayed high.',
    band8Focus: 'Although rail tickets remain costly, ... Despite heavy rain,',
    note: 'Never combine "although" and "but" in the same sentence, and never put a bare subject + verb straight after "despite" (write "despite the fact that..." or switch to a noun phrase).',
    examples: [
      {
        context: 'Writing Task 1',
        sentence: 'Rail patronage climbed steadily across all four cities, whereas bus ridership eased slightly over the same decade.',
        highlight: 'whereas bus ridership eased',
        why: 'Compares opposite trends inside one compact comparative sentence.',
      },
      {
        context: 'Writing Task 2',
        sentence: 'Despite initial resistance from shopkeepers, pedestrianised streets generally attract higher weekend footfall.',
        highlight: 'Despite initial resistance',
        why: 'Packs a counter-argument cleanly into a crisp opening noun phrase.',
      },
      {
        context: 'Speaking Part 3',
        sentence: 'Admittedly, hosting major sports events boosts global visibility, yet the stadium debt often lingers for decades.',
        highlight: 'Admittedly, ... yet',
        why: 'Signals balanced evaluation naturally during spoken discussion.',
      },
    ],
    drills: [
      {
        id: 'cn-1',
        prompt: 'Choose the grammatically error-free concession sentence:',
        options: [
          'Although housing costs rose rapidly, but young families still moved to the coast.',
          'Although housing costs rose rapidly, young families continued moving to the coast.',
          'Despite housing costs rose rapidly, young families continued moving to the coast.',
        ],
        answer: 1,
        explanation: 'Never pair "although" with "but", and never follow "despite" directly with a conjugated clause ("costs rose").',
      },
      {
        id: 'cn-2',
        prompt: 'Complete the sentence: "___ substantial public investment, rural broadband speeds still lag behind urban averages."',
        options: ['Although', 'Despite', 'Whereas'],
        answer: 1,
        explanation: '"Substantial public investment" is a noun phrase, which takes "Despite".',
      },
      {
        id: 'cn-3',
        prompt: 'Which Task 1 sentence contrasts two opposing trends cleanly?',
        options: [
          'Solar output doubled between 2015 and 2025, whereas coal generation fell by nearly half.',
          'Solar output doubled. On the other hand, coal fell. And gas stayed same.',
          'Despite solar doubled, coal generation fell by nearly half.',
        ],
        answer: 0,
        explanation: '"Whereas" joins two directly contrasting clauses smoothly for Task 1 comparisons.',
      },
      {
        id: 'cn-4',
        prompt: 'Pick the accurate way to use "despite" with a verb idea:',
        options: [
          'Despite they reduced ticket prices, weekday cinema visits remained flat.',
          'Despite reducing ticket prices, cinemas saw weekday attendance remain flat.',
          'Despite to reduce ticket prices, weekday visits remained flat.',
        ],
        answer: 1,
        explanation: 'Follow "despite" with a gerund (-ing) when both clauses share the same subject ("cinemas").',
      },
    ],
  },
  {
    id: 'passive-process',
    code: '03',
    title: 'Passive Voice for Processes & Map Changes',
    summary: 'Keep Task 1 process diagrams and before/after maps objective and smoothly sequenced.',
    targetSkill: 'Academic Writing Task 1',
    rule: 'In Task 1 processes and maps, the material or place matters more than the unnamed workers. Use present simple passive (is washed, are heated) for manufacturing cycles, and past simple or present perfect passive (was demolished, has been replaced by) for map redevelopment.',
    band6: 'First, workers collect glass bottles and they wash them. Then the city destroyed the old factory and built a park.',
    band8: 'First, used bottles are collected and sorted by colour. By 2025, the former factory had been demolished to make way for a riverside park.',
    band8Focus: 'are collected and sorted ... had been demolished',
    note: 'Do not force passive voice onto natural intransitive verbs: write "water evaporates" or "trees grow", never "water is evaporated" or "changes were happened".',
    examples: [
      {
        context: 'Writing Task 1',
        sentence: 'Once the sorted glass has been crushed into cullet, it is melted in a furnace at roughly 1,500 degrees Celsius.',
        highlight: 'has been crushed ... is melted',
        why: 'Present perfect passive ("Once ... has been crushed") signals one stage completes before the next begins.',
      },
      {
        context: 'Writing Task 1',
        sentence: 'The row of storage sheds on the eastern pier was cleared and replaced by a pedestrian promenade.',
        highlight: 'was cleared and replaced by',
        why: 'Cleanly links removal and replacement in a single past-passive clause.',
      },
      {
        context: 'Writing Task 1',
        sentence: 'While the historic main hall remains intact, the surrounding car park has been converted into landscaped gardens.',
        highlight: 'remains intact ... has been converted into',
        why: 'Contrasts an unchanged landmark (active present) with a completed upgrade (present perfect passive).',
      },
    ],
    drills: [
      {
        id: 'pv-1',
        prompt: 'Select the strongest opening stage for a linear manufacturing process:',
        options: [
          'First, you pick the ripe coffee cherries by hand and dry them in the sun.',
          'Initially, ripe coffee cherries are harvested by hand before being spread out to dry.',
          'Firstly, ripe coffee cherries are harvesting by farmers in sun.',
        ],
        answer: 1,
        explanation: 'Avoid personal "you" in Academic Task 1; "are harvested ... before being spread" combines two passive actions smoothly.',
      },
      {
        id: 'pv-2',
        prompt: 'Which map sentence avoids an ungrammatical passive verb?',
        options: [
          'Major changes were happened to the harbour between 2000 and 2025.',
          'The harbour underwent major redevelopment between 2000 and 2025.',
          'A new footbridge was appeared across the canal in 2020.',
        ],
        answer: 1,
        explanation: '"Happen" and "appear" are intransitive and never take passive voice. "Underwent redevelopment" is natural academic English.',
      },
      {
        id: 'pv-3',
        prompt: 'Choose the best sentence for a Before (1990) vs. Today map showing a new tram stop:',
        options: [
          'Since 1990, the disused freight depot has been replaced by a light-rail interchange.',
          'Since 1990, the disused freight depot was replacing by a light-rail interchange.',
          'Since 1990, the disused freight depot is replace with a light-rail interchange.',
        ],
        answer: 0,
        explanation: '"Since 1990" connecting past to present calls for present perfect passive ("has been replaced by").',
      },
      {
        id: 'pv-4',
        prompt: 'Complete the process link: "Once the pulp ___ thoroughly, it is pressed into thin sheets."',
        options: ['has been washed', 'washed', 'is washing'],
        answer: 0,
        explanation: '"Once + present perfect passive" cleanly marks a completed prerequisite stage.',
      },
    ],
  },
  {
    id: 'relative-clauses',
    code: '04',
    title: 'Complex Clauses & Non-Defining Relatives',
    summary: 'Link causes, outcomes, and extra detail without choppy sentences or comma splices.',
    targetSkill: 'Writing Task 1 & 2 · Speaking Part 2 & 3',
    rule: 'Use defining relative clauses (no commas) to narrow which noun you mean, and non-defining clauses (with commas + which/who, never "that") to add an outcome or commentary on the entire preceding clause.',
    band6: 'Cities build wider highways, this encourages more people to drive, it increases pollution.',
    band8: 'Widening urban highways often encourages additional car trips, which ultimately leaves congestion unchanged.',
    band8Focus: ', which ultimately leaves congestion unchanged',
    note: 'Never join two independent sentences with only a comma (a comma splice). Replace ", this" with ", which" or "; this" or ", thereby + -ing".',
    examples: [
      {
        context: 'Writing Task 2',
        sentence: 'Subsidising home insulation lowers winter heating bills, which directly relieves pressure on lower-income households.',
        highlight: ', which directly relieves',
        why: 'Sentential ", which" refers smoothly to the entire preceding clause.',
      },
      {
        context: 'Writing Task 1',
        sentence: 'Denmark, which opened at 48 Mbps in 2012, held second place throughout the twelve-year period.',
        highlight: ', which opened at 48 Mbps in 2012,',
        why: 'Embeds baseline data cleanly inside a non-defining relative clause.',
      },
      {
        context: 'Speaking Part 2',
        sentence: 'We visited an old tool shop run by Piotr, who spent ten minutes sharpening my chipped kitchen knife.',
        highlight: ', who spent ten minutes',
        why: 'Natural spoken extension that keeps Part 2 storytelling fluid.',
      },
    ],
    drills: [
      {
        id: 'rc-1',
        prompt: 'Fix the comma splice: "Local shops face rising rents, this forces independent owners to close."',
        options: [
          'Local shops face rising rents, that forces independent owners to close.',
          'Local shops face rising rents, which forces many independent owners to close.',
          'Local shops face rising rents, which forcing many independent owners to close.',
        ],
        answer: 1,
        explanation: 'Non-defining clauses after a comma use "which" (never "that") followed by a singular verb ("forces") when referring to the whole clause.',
      },
      {
        id: 'rc-2',
        prompt: 'Choose the sentence with accurate punctuation for extra non-essential detail:',
        options: [
          'Lyon, which recorded 102 million rail trips in 2025, led all four cities.',
          'Lyon, that recorded 102 million rail trips in 2025, led all four cities.',
          'Lyon which recorded 102 million rail trips in 2025 led all four cities.',
        ],
        answer: 0,
        explanation: 'Proper nouns ("Lyon") take a non-defining clause wrapped in commas using "which".',
      },
      {
        id: 'rc-3',
        prompt: 'Which option packs a Task 2 cause-and-effect link most cleanly?',
        options: [
          'Night flights disturb nearby schools, thereby reducing children\'s sleep quality.',
          'Night flights disturb nearby schools, this reduces children\'s sleep quality.',
          'Night flights disturb nearby schools, which it reduces sleep quality.',
        ],
        answer: 0,
        explanation: '", thereby + -ing" avoids both comma splices and pronoun duplication ("which it").',
      },
      {
        id: 'rc-4',
        prompt: 'Spot the error in: "The policy targets commuters who they drive alone every weekday."',
        options: [
          'Remove "they" so "who" acts directly as the subject of "drive".',
          'Change "who" to "which".',
          'Add a comma before "who".',
        ],
        answer: 0,
        explanation: 'Do not repeat the subject pronoun ("they") after a relative pronoun ("who").',
      },
    ],
  },
  {
    id: 'data-comparisons',
    code: '05',
    title: 'Data Comparisons, Multipliers & Proportions',
    summary: 'Report Task 1 figures with accurate prepositions, multipliers, and comparative frames.',
    targetSkill: 'Academic Writing Task 1',
    rule: 'Exact prepositions separate Band 6 from Band 8 in Task 1: rise FROM X TO Y (start/end), rise BY Z (size of change), stand AT X (static level), a rise OF Z (noun form). Pair these with multipliers (twice as high as, threefold, just over a third) rather than repeating "more than".',
    band6: 'In 2020 rail was 55% and car was 26%. Rail rose to 35% since 2000 and was much more bigger than car.',
    band8: 'By 2020, rail commuting had risen by 35 percentage points to 55%, more than double the 26% share travelling by car.',
    band8Focus: 'risen by 35 percentage points to 55%, more than double',
    note: 'When comparing percentages, distinguish "rose by 20 percent" (relative multiplier) from "rose by 20 percentage points" (from 30% to 50%).',
    examples: [
      {
        context: 'Writing Task 1',
        sentence: 'At 228 Mbps, South Korea finished 26 Mbps ahead of Denmark and over thirteen times above Portugal\'s 2012 baseline.',
        highlight: 'finished 26 Mbps ahead of ... over thirteen times',
        why: 'Combines an exact gap with a relative multiplier in one sentence.',
      },
      {
        context: 'Writing Task 1',
        sentence: 'Older adults devoted roughly seven times as many weekly hours to gardening as the 18-34 cohort.',
        highlight: 'seven times as many weekly hours ... as',
        why: 'Countable plural noun ("hours") pairs accurately with "as many ... as".',
      },
      {
        context: 'Writing Task 1',
        sentence: 'Bus ridership declined from 78 million trips in 2015 to 66 million in 2025, a fall of 12 million.',
        highlight: 'from 78 million ... to 66 million ... a fall of 12 million',
        why: 'Shows spotless mastery of verb prepositions ("from/to") vs. noun prepositions ("a fall of").',
      },
    ],
    drills: [
      {
        id: 'dc-1',
        prompt: 'A figure moves from 20% to 50%. Which sentence reports the change accurately?',
        options: [
          'The share increased by 30 percentage points to reach 50%.',
          'The share increased to 30% from 20%.',
          'The share increased of 30% to 50%.',
        ],
        answer: 0,
        explanation: 'Verb "increase" takes "by" for the gap (+30 percentage points) and "to" for the endpoint (50%).',
      },
      {
        id: 'dc-2',
        prompt: 'Choose the grammatically accurate multiplier for uncountable "electricity":',
        options: [
          'Town A consumed twice as many electricity as Town B.',
          'Town A consumed twice as much electricity as Town B.',
          'Town A consumed two times higher electricity than Town B.',
        ],
        answer: 1,
        explanation: 'Uncountable nouns ("electricity", "water", "time") require "as much ... as".',
      },
      {
        id: 'dc-3',
        prompt: 'Which noun-phrase summary uses exact prepositions?',
        options: [
          'There was a steady decline of 14% in car commuting between 2012 and 2020.',
          'There was a steady decline by 14% for car commuting.',
          'Car commuting saw a steady decline at 14%.',
        ],
        answer: 0,
        explanation: 'Noun form: "a decline OF [amount] IN [topic]".',
      },
      {
        id: 'dc-4',
        prompt: 'Select the clean way to compare two static figures (45% vs. 15%):',
        options: [
          'Borrowing books accounted for 45%, exactly three times the 15% recorded for computer use.',
          'Borrowing books was 45% and computer use was 15%, which is triple more.',
          'Borrowing books accounted 45%, three times bigger with computer use.',
        ],
        answer: 0,
        explanation: '"Accounted for" requires "for", and "three times the 15% recorded for..." avoids clumsy "triple more".',
      },
    ],
  },
  {
    id: 'participles',
    code: '06',
    title: 'Participle Clauses & Compact Academic Framing',
    summary: 'Open sentences smoothly with -ing / -ed phrases while keeping the subject aligned.',
    targetSkill: 'Writing Task 1 & 2',
    rule: 'Participle clauses compress background context or results ("Starting from just 10 Mbps...", "Compared with 2005...", "Driven by rising fuel costs..."). The implied subject of the participle MUST match the subject immediately after the comma.',
    band6: 'Compared with 2010, there was a much higher number of cyclists in 2025. Facing higher costs, the policy failed.',
    band8: 'Compared with 2010 figures, cycling levels were far higher in 2025. Facing rising energy costs, small manufacturers delayed expansion.',
    band8Focus: 'Compared with 2010 figures, cycling levels ... Facing rising energy costs, small manufacturers',
    note: 'Check the noun right after the comma: "Facing higher costs, the policy..." implies the policy itself faces costs (dangling modifier). Put the actual actor ("small manufacturers") right after the comma.',
    examples: [
      {
        context: 'Writing Task 1',
        sentence: 'Starting at just 10 Mbps in 2012, Portugal climbed more than thirteenfold to reach 134 Mbps by 2024.',
        highlight: 'Starting at just 10 Mbps in 2012, Portugal',
        why: '"Portugal" is the exact subject that started at 10 Mbps.',
      },
      {
        context: 'Writing Task 2',
        sentence: 'Equipped with transparent repair scores, consumers can choose longer-lasting appliances with confidence.',
        highlight: 'Equipped with transparent repair scores, consumers',
        why: 'Past-participle opener packs a conditional advantage crisply before the main subject.',
      },
      {
        context: 'Writing Task 1',
        sentence: 'Rail trips rose sharply to 102 million, overtaking bus patronage across both cities.',
        highlight: ', overtaking bus patronage',
        why: 'Trailing -ing clause expresses an immediate visual outcome cleanly.',
      },
    ],
    drills: [
      {
        id: 'pc-1',
        prompt: 'Identify the sentence with NO dangling modifier:',
        options: [
          'Having lowered bus fares, commuter car traffic fell by 15 percent.',
          'Having lowered bus fares, the municipal council recorded a 15 percent drop in car traffic.',
          'Lowered bus fares, the city saw fewer cars.',
        ],
        answer: 1,
        explanation: 'The council (not "car traffic") lowered bus fares, so "the municipal council" must be the subject after the comma.',
      },
      {
        id: 'pc-2',
        prompt: 'Choose the best trailing participle result clause for Task 1:',
        options: [
          'Portugal accelerated after 2015, closing the gap with Canada to just 30 Mbps.',
          'Portugal accelerated after 2015, closed the gap with Canada.',
          'Portugal accelerated after 2015, it closing the gap with Canada.',
        ],
        answer: 0,
        explanation: 'A bare -ing clause after a comma expresses result cleanly without needing "it".',
      },
      {
        id: 'pc-3',
        prompt: 'Complete the Task 2 sentence: "___ properly, urban trees can lower summer pavement temperatures by several degrees."',
        options: ['Maintaining', 'Maintained', 'To maintaining'],
        answer: 1,
        explanation: 'Urban trees receive the action ("are maintained"), so use past participle "Maintained".',
      },
      {
        id: 'pc-4',
        prompt: 'Which opener frames a Task 1 comparison most accurately?',
        options: [
          'Measured in millions of journeys, Lyon operated the busiest network in both years.',
          'Measuring in millions of journeys, Lyon operated the busiest network.',
          'Measure by millions of journeys, Lyon operated the busiest network.',
        ],
        answer: 0,
        explanation: 'Passive participle "Measured in..." introduces the chart unit crisply.',
      },
    ],
  },
  {
    id: 'speaking-tenses',
    code: '07',
    title: 'Tense Control & Conditionals in Speaking',
    summary: 'Shift naturally across present perfect, narrative past, and hypothetical conditionals.',
    targetSkill: 'Speaking Parts 1, 2 & 3',
    rule: 'Speaking prompts deliberately test tense flexibility: Part 1 probes ongoing habits (have been + -ing, used to), Part 2 demands narrative depth (past perfect for background + past continuous for scene-setting + past simple for events), and Part 3 invites speculation (would / could / might if...).',
    band6: 'I live here for three years. Last year I go to a concert and it rains before we arrive. If cities have more parks, people are healthier.',
    band8: 'I have been living here for three years. By the time we arrived, it had already started pouring. If cities invested in shaded walkways, residents would walk far more often.',
    band8Focus: 'have been living ... had already started ... invested ... would walk',
    note: 'Listen to the exact tense inside the examiner\'s question ("Has your town changed...?", "If you could...?") and mirror that time frame in your opening sentence.',
    examples: [
      {
        context: 'Speaking Part 1',
        sentence: 'I have been working as a logistics coordinator for the past three years, though I originally trained in accounting.',
        highlight: 'have been working ... originally trained',
        why: 'Links an ongoing duration cleanly to a finished past milestone.',
      },
      {
        context: 'Speaking Part 2',
        sentence: 'We had spent weeks checking elevation maps, so standing on the platform watching the train cancel felt deflating.',
        highlight: 'had spent weeks ... felt deflating',
        why: 'Past perfect sets up prior preparation before the sudden disruption.',
      },
      {
        context: 'Speaking Part 3',
        sentence: 'If local councils offered small repair grants, independent craft shops might stand a better chance against rising rents.',
        highlight: 'If local councils offered ... might stand',
        why: 'Second conditional with hedged "might" elevates Part 3 speculation.',
      },
    ],
    drills: [
      {
        id: 'st-1',
        prompt: 'Examiner: "How long have you lived in your neighbourhood?" Pick the Band 8 reply:',
        options: [
          'I am living in this neighbourhood since four years.',
          'I have been living here for roughly four years, ever since I switched offices.',
          'I lived here for four years now and still stay here.',
        ],
        answer: 1,
        explanation: 'Ongoing duration up to now takes present perfect (continuous) + "for" (a span) or "since" (a starting point).',
      },
      {
        id: 'st-2',
        prompt: 'Choose the best Part 2 narrative opening setting up a disrupted plan:',
        options: [
          'We had already booked the trailhead hostel weeks ahead when overnight gales brought down the rail cables.',
          'We booked the hostel weeks ahead and gales bring down the cables.',
          'We have booked the hostel last October when gales happened.',
        ],
        answer: 0,
        explanation: 'Past perfect ("had already booked") clarifies what happened before the past simple disruption ("brought down").',
      },
      {
        id: 'st-3',
        prompt: 'Examiner: "If you could change one thing about your city, what would it be?"',
        options: [
          'If I can change one thing, I will add wider cycle lanes along the river.',
          'If I could change one thing overnight, I would add shaded cycle lanes along the river.',
          'If I changed one thing, I add wider cycle lanes.',
        ],
        answer: 1,
        explanation: 'Hypothetical present/future takes second conditional: "If + past simple ..., would + base verb".',
      },
      {
        id: 'st-4',
        prompt: 'Pick the natural past-habit contrast for "Has your hometown changed since childhood?"',
        options: [
          'We used to walk straight into open orchards, whereas now a light-rail line runs through that entire edge of town.',
          'We use to walk into orchards, and now light-rail runs.',
          'We were used to walk into orchards when I am young.',
        ],
        answer: 0,
        explanation: '"Used to + base verb" contrasts past habits cleanly against present "whereas now".',
      },
    ],
  },
  {
    id: 'cohesion-articles',
    code: '08',
    title: 'Referencing, Articles & Cohesion Without Clutter',
    summary: 'Connect paragraphs naturally with summary nouns and accurate article control.',
    targetSkill: 'Writing Task 1 & 2 · Reading',
    rule: 'Instead of opening every sentence with heavy linkers ("Furthermore", "Moreover", "In addition"), chain ideas using "this / these / such + summary noun" (this shift, such incentives, the former). Master zero article for general uncountable/plural concepts ("education", "public transport") vs. "the" for specified instances ("the education system in Finland").',
    band6: 'Firstly, buses are slow. Moreover, buses are crowded. Therefore, the people choose the cars for the convenience.',
    band8: 'Because urban buses frequently stall in mixed traffic, commuters often default to private cars. Reversing this pattern requires dedicated bus lanes.',
    band8Focus: 'Reversing this pattern',
    note: 'A single summary noun ("this shift", "such policies", "this trade-off") creates Band 8 cohesion AND shows Lexical Resource at the same time.',
    examples: [
      {
        context: 'Writing Task 2',
        sentence: 'Short-term rentals can raise landlord income, yet this shift often squeezes long-term housing supply for local workers.',
        highlight: 'this shift',
        why: 'Summarises the preceding situation smoothly without a mechanical linker.',
      },
      {
        context: 'Writing Task 1',
        sentence: 'Both Leeds and Brno remained bus-led in 2025, though the former nearly reached parity between bus and rail.',
        highlight: 'the former',
        why: 'Avoids repeating "Leeds" while keeping the reference unambiguous.',
      },
      {
        context: 'Writing Task 2',
        sentence: 'Public trust depends on transparent data, whereas the trust placed in anonymous online reviews is often misplaced.',
        highlight: 'Public trust ... the trust placed in',
        why: 'Zero article for general "Public trust"; definite "the" once post-modified ("placed in...").',
      },
    ],
    drills: [
      {
        id: 'ca-1',
        prompt: 'Replace the repetitive linker: "Cities are planting street trees. Moreover, planting trees lowers summer heat."',
        options: [
          'Cities are expanding street tree canopies, an approach that noticeably lowers summer pavement heat.',
          'Cities are planting trees. Furthermore, moreover, they lower heat.',
          'Cities are planting trees. It lowers the heat of the summer.',
        ],
        answer: 0,
        explanation: 'An appositive summary noun ("an approach that...") links ideas seamlessly without filler transitions.',
      },
      {
        id: 'ca-2',
        prompt: 'Choose the sentence with accurate IELTS article usage:',
        options: [
          'The technology has transformed the education across the society.',
          'Digital technology has transformed access to higher education, especially for working adults.',
          'A digital technology transformed education in the general.',
        ],
        answer: 1,
        explanation: 'Abstract uncountable nouns used generally ("technology", "education", "society") take zero article.',
      },
      {
        id: 'ca-3',
        prompt: 'Which reference phrase avoids repeating "subsidising home heat pumps and upgrading insulation"?',
        options: [
          'Such measures can cut winter emissions dramatically.',
          'Those things can cut emissions.',
          'The aforementioned items above can cut emissions.',
        ],
        answer: 0,
        explanation: '"Such measures" is concise, idiomatic academic cohesion; avoid stiff legalisms like "aforementioned".',
      },
      {
        id: 'ca-4',
        prompt: 'When is "the" required before an abstract noun like "research" or "information"?',
        options: [
          'Never, because uncountable nouns cannot take "the".',
          'When the noun is defined specifically (e.g. "the research published by Okafor\'s team").',
          'Always at the start of a Task 2 essay.',
        ],
        answer: 1,
        explanation: 'Uncountable nouns drop "a/an" always, drop "the" when general, and take "the" when specified.',
      },
    ],
  },
]
