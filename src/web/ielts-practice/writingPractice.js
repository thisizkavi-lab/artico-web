/**
 * Artico IELTS Practice Bank: Writing (Academic Task 1 visuals + General Training Task 1 letters)
 * Expands the Writing workspace across every visual family (Bar, Map, Process, Pie)
 * and all three GT register families (Formal, Semi-Formal, Informal), plus GT Writing Mock.
 */

export const expandedWritingTasks = [
  // Academic Task 1 Visual Families
  {
    id: 'w-a1-solar-bar',
    skill: 'writing',
    track: 'academic',
    part: 'Academic Task 1',
    title: 'Home solar-battery installations (Bar Chart)',
    kind: 'data',
    minutes: 20,
    minimum: 150,
    visualId: 'solar-battery-bar',
    label: 'Academic Task 1 · Grouped Bar Chart · at least 150 words',
    prompt:
      'The bar chart compares the number of home solar-battery systems installed per 1,000 dwellings across four fictional states in 2019 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    objectives: [
      'Write a clear overview capturing universal growth AND Southland overtaking Queensland.',
      'Report exact rates per 1,000 dwellings rather than inventing absolute household counts.',
      'Group high-adoption states against lower-adoption Tasmania logically.',
    ],
    review:
      'All four states recorded substantial increases between 2019 and 2024. A Band 7+ overview notes both this universal expansion and the leadership shift: Queensland led in 2019 (19 vs. Southland\'s 14), but Southland more than tripled to lead by 2024 (46 vs. 39). Victoria nearly quadrupled (9 to 34), while Tasmania grew more than twofold (6 to 15) yet remained well below the others.',
  },
  {
    id: 'w-a1-harbour-map',
    skill: 'writing',
    track: 'academic',
    part: 'Academic Task 1',
    title: 'Northgate Harbour redevelopment (Before/After Map)',
    kind: 'data',
    minutes: 20,
    minimum: 150,
    visualId: 'port-redev-map',
    label: 'Academic Task 1 · Before/After Map · at least 150 words',
    prompt:
      'The maps illustrate changes made to Northgate Harbour between 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    objectives: [
      'Capture the overarching shift from industrial freight port to mixed residential and leisure waterfront.',
      'Use accurate passive transformation verbs ("was demolished", "was converted into", "remained intact").',
      'Highlight the one preserved structure (Customs House repurposed as Maritime Museum).',
    ],
    review:
      'Overall, Northgate Harbour transformed completely from a working industrial freight zone into a residential, recreational, and commuter waterfront. Key details: the Timber Yard became Riverside Park; Coal Storage Sheds were replaced by Apartments and Shops; Freight Rail Sidings gave way to a Pedestrian Promenade; the Cargo Basin became a Public Marina with a new Ferry Pier; and only the historic Customs House building survived, repurposed as a Maritime Museum.',
  },
  {
    id: 'w-a1-geothermal-process',
    skill: 'writing',
    track: 'academic',
    part: 'Academic Task 1',
    title: 'Closed-loop geothermal power station (Process Diagram)',
    kind: 'data',
    minutes: 20,
    minimum: 150,
    visualId: 'geothermal-process',
    label: 'Academic Task 1 · Cyclical Process Diagram · at least 150 words',
    prompt:
      'The diagram illustrates how electricity is generated inside a closed-loop binary geothermal power station. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    objectives: [
      'State clearly in the overview that this is a continuous six-stage closed cycle divided into underground heating and surface generation.',
      'Use present simple passive consistently ("is pumped", "is heated", "is transferred").',
      'Include every stage cleanly without inventing external engineering steps.',
    ],
    review:
      'Strong process reports open with an overview noting six cyclical stages split between subsurface water heating (Stages 1 to 3) and above-ground power generation via a secondary fluid (Stages 4 to 6). Emphasise the loop returning from the Cooling Condenser back into the Injection Well.',
  },
  {
    id: 'w-a1-waste-pies',
    skill: 'writing',
    track: 'academic',
    part: 'Academic Task 1',
    title: 'Municipal waste disposal in Verdale (Dual Pie Charts)',
    kind: 'data',
    minutes: 20,
    minimum: 150,
    visualId: 'pie-pair-waste',
    label: 'Academic Task 1 · Dual Pie Charts · at least 150 words',
    prompt:
      'The pie charts show the proportions of municipal waste disposed of by four methods in the town of Verdale in 2010 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    objectives: [
      'Highlight the decisive shift away from landfill toward recycling as the dominant disposal method.',
      'Distinguish percentage points (landfill fell by 36 percentage points, from 60% to 24%) from relative ratios (more than halving).',
      'Do not omit minor categories (composting nearly doubled from 12% to 22%; incineration edged up from 8% to 11%).',
    ],
    review:
      'In 2010, landfill accounted for three-fifths of Verdale\'s waste (60%), whereas by 2025 recycling had overtaken it to represent the single largest share (43%, up from 20%). Composting rose by 10 percentage points (12% to 22%) and incineration increased modestly (8% to 11%), leaving landfill down by 36 percentage points at 24%.',
  },

  // General Training Task 1 Letter Families (Formal, Semi-Formal, Informal)
  {
    id: 'w-gt-formal-complaint',
    skill: 'writing',
    track: 'gt',
    part: 'General Training Task 1',
    title: '[GT] Formal complaint: recurring commuter train cancellations',
    kind: 'letter',
    minutes: 20,
    minimum: 150,
    label: 'General Training Task 1 · Formal Letter · at least 150 words',
    prompt:
      'Over the past month, your regular morning commuter train has been cancelled repeatedly without adequate notice. Write a formal letter to the customer service manager of the rail company. In your letter: (1) provide details of the route and dates affected, (2) explain how these disruptions have affected your work commitments, and (3) state what compensation and service improvements you expect. You do NOT need to write any addresses. Begin your letter as follows: Dear Sir or Madam,',
    objectives: [
      'Use matching formal conventions ("Dear Sir or Madam," / "Yours faithfully,").',
      'Keep an objective, measured formal tone without angry slang or exclamation marks.',
      'Develop BOTH halves of Bullet 3: compensation AND service improvements.',
    ],
    review:
      'Check three Band 7+ Task Achievement essentials: (1) Purpose stated in Sentence 1 with concrete route/date details; (2) Specific workplace impact explained rather than vague complaints; (3) Both a refund/partial pass credit AND concrete operational fixes (earlier alerts or replacement buses) requested in polite formal register.',
  },
  {
    id: 'w-gt-semiformal-landlord',
    skill: 'writing',
    track: 'gt',
    part: 'General Training Task 1',
    title: '[GT] Semi-formal letter: kitchen dampness to your landlord',
    kind: 'letter',
    minutes: 20,
    minimum: 150,
    label: 'General Training Task 1 · Semi-Formal Letter · at least 150 words',
    prompt:
      'You rent an apartment and have noticed a patch of dampness spreading behind the kitchen cabinets. Write a letter to your landlord, Mr Takahashi. In your letter: (1) describe where the problem is and when you first noticed it, (2) explain what steps you have already taken to prevent further damage, and (3) suggest convenient times for a plumber or inspector to visit. You do NOT need to write any addresses. Begin your letter as follows: Dear Mr Takahashi,',
    objectives: [
      'Match named recipient conventions ("Dear Mr Takahashi," / "Yours sincerely,").',
      'Maintain cooperative, respectful semi-formal language suitable for an ongoing tenant-landlord relationship.',
      'Extend every bullet with realistic practical detail (ventilation, clearing the cupboard, specific weekday/weekend windows).',
    ],
    review:
      'Verify tone consistency: avoid stiff legal threats on one hand and overly casual greetings ("Hi there!") on the other. Confirm all three bullets have their own developed detail and that you offered concrete inspection windows.',
  },
  {
    id: 'w-gt-informal-friend',
    skill: 'writing',
    track: 'gt',
    part: 'General Training Task 1',
    title: '[GT] Informal letter: staying with a friend during a conference',
    kind: 'letter',
    minutes: 20,
    minimum: 150,
    label: 'General Training Task 1 · Informal Letter · at least 150 words',
    prompt:
      'An old university friend living in another city has offered to let you stay at their apartment while you attend a three-day work conference next month. Write a letter to your friend. In your letter: (1) thank them and confirm your arrival and departure details, (2) explain what your conference schedule will look like each day, and (3) suggest how you could spend an evening together and thank them. You do NOT need to write any addresses. Begin your letter as follows: Dear ...,',
    objectives: [
      'Use warm, natural informal register ("Dear Sam,", contractions like "I\'d", "can\'t", natural everyday idioms, "Warmly," / "All the best,").',
      'Avoid text-message shorthand ("u", "thx", "LOL") even in an informal letter.',
      'Cover all three bullets naturally without sounding like a corporate memo.',
    ],
    review:
      'Informal GT letters lose marks when writers keep stiff formal phrasing ("I am writing to express my gratitude regarding your accommodation offer"). Check that your opening sounds like a genuine friend, contractions feel effortless, and all three bullets are warmly developed.',
  },
]

export const writingMockGt = {
  id: 'mock-writing-gt-one',
  skill: 'writing',
  track: 'gt',
  title: 'General Training Writing rehearsal 01',
  kind: 'writing-mock',
  minutes: 60,
  label: 'GT Task 1 Letter + Task 2 Essay · shared 60-minute clock · self-review',
  prompt:
    'Complete both General Training Writing tasks in one shared 60-minute sitting (recommended 20 min for Task 1 Letter, 40 min for Task 2 Essay). Spellcheck is disabled as in Computer-Delivered IELTS.',
  tasks: [
    expandedWritingTasks.find((t) => t.id === 'w-gt-formal-complaint'),
    {
      id: 'w-gt-mock-essay',
      skill: 'writing',
      track: 'gt',
      title: 'Community volunteering in schools',
      kind: 'essay',
      minutes: 40,
      minimum: 250,
      label: 'Task 2 Essay · at least 250 words',
      prompt:
        'Some educators believe unpaid community volunteering should be a compulsory part of secondary school, while others argue that volunteering loses its value if students are forced to participate. Discuss both these views and give your own opinion.',
      objectives: [
        'Develop BOTH views fairly (civic habits & practical empathy vs. authentic motivation & scheduling burdens).',
        'Make your own qualified position transparent from the introduction.',
      ],
      review:
        'Strong GT Task 2 essays avoid memorised templates, address both viewpoints with explicit mechanisms, and sustain a clear position (for instance, supporting structured choice-based service credits rather than rigid unchosen chores).',
    },
  ],
  objectives: [
    'Switch register cleanly from Formal Letter (Task 1) to Discursive Essay (Task 2).',
    'Manage one shared 60-minute clock without running short on Task 2 (worth two-thirds of the Writing mark).',
  ],
}
