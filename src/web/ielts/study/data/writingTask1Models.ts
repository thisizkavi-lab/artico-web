import type { Task1AcademicModel, Task1GtLetterModel } from '../types'

export const TASK1_ACADEMIC_MODELS: Task1AcademicModel[] = [
  {
    id: 'ac-t1-line',
    visualType: 'line',
    typeLabel: 'Line Graph',
    title: 'Global Installed Power Capacity: Solar PV, Wind, and Coal (2005-2025)',
    prompt:
      'The line graph below shows global installed electricity generation capacity for solar PV, wind, and coal in gigawatts (GW) between 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    visual: {
      kind: 'line',
      title: 'Global Installed Power Capacity: Solar PV, Wind & Coal (2005-2025)',
      unit: 'GW',
      xLabels: ['2005', '2009', '2013', '2017', '2021', '2025'],
      yMin: 0,
      yMax: 2400,
      yStep: 400,
      series: [
        { name: 'Coal', values: [1280, 1560, 1840, 2020, 2110, 2140], color: '#52657a' },
        { name: 'Solar PV', values: [5, 25, 140, 410, 950, 2260], color: '#b86b2c' },
        { name: 'Wind', values: [60, 160, 320, 540, 840, 1180], color: '#285bc0' },
      ],
      caption: 'Cumulative installed global generation capacity in gigawatts (GW) at four-year intervals.',
    },
    plan: {
      visualJob:
        'Compare three power sources over twenty years, pinpointing crossover moments and contrasting exponential renewable expansion with plateauing coal capacity.',
      overviewPoints: [
        'All three sources grew overall, but solar PV accelerated from a negligible base to overtake both wind and coal by the end of the period.',
        'Coal led for most of the timeframe before levelling off, while wind maintained steady upward growth throughout.',
      ],
      body1Grouping:
        'Renewable trajectories (solar PV and wind), highlighting their low starting levels, the 2017-2021 crossover, and solar PV doubling in the final four years.',
      body2Grouping:
        'Coal capacity from its high starting base through rapid mid-period expansion to its post-2017 slowdown behind solar PV.',
      tenseAndUnits: 'Past simple throughout (completed 2005-2025 range); figures in gigawatts (GW).',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'The line graph compares global installed power capacity for solar PV, wind, and coal, measured in gigawatts, at four-year intervals between 2005 and 2025.',
        annotations: [
          {
            phrase: 'compares global installed power capacity',
            tag: 'ta',
            note: 'Paraphrases the prompt accurately without copying "electricity generation" word for word.',
          },
          {
            phrase: 'measured in gigawatts, at four-year intervals',
            tag: 'gra',
            note: 'A concise past-participle modifier embeds both the measurement unit and the x-axis cadence cleanly.',
          },
        ],
      },
      {
        role: 'Overview',
        text: 'Overall, although all three power sources expanded over the two decades, solar PV experienced by far the fastest acceleration, climbing from a negligible share to overtake both wind and coal by the final year. Coal retained the lead for most of the timeframe before levelling off, while wind posted steady gains throughout.',
        annotations: [
          {
            phrase: 'although all three power sources expanded',
            tag: 'gra',
            note: 'A concessive subordinate clause balances the shared upward trend against the divergent speeds of growth.',
          },
          {
            phrase: 'climbing from a negligible share to overtake both wind and coal',
            tag: 'ta',
            note: 'Captures the headline rank reversal clearly without inserting any raw figures into the overview.',
          },
          {
            phrase: 'before levelling off, while wind posted steady gains',
            tag: 'lr',
            note: 'Pairs an accurate trend verb ("levelling off") with natural collocation ("posted steady gains").',
          },
        ],
      },
      {
        role: 'Body 1',
        text: "In 2005, renewable capacity was minimal, with solar PV at just 5 GW and wind at 60 GW. Wind expanded steadily to 540 GW in 2017 and 1,180 GW by 2025, almost twenty times its starting figure. Solar PV trailed wind at 410 GW in 2017 before overtaking it to reach 950 GW in 2021 against wind's 840 GW, then more than doubling to 2,260 GW by 2025.",
        annotations: [
          {
            phrase: 'with solar PV at just 5 GW and wind at 60 GW',
            tag: 'gra',
            note: 'Uses a compact "with + noun + prepositional phrase" structure to pair both starting figures smoothly.',
          },
          {
            phrase: 'almost twenty times its starting figure',
            tag: 'ta',
            note: 'Converts raw numbers (60 GW to 1,180 GW) into a proportional comparison rather than listing points mechanically.',
          },
          {
            phrase: "before overtaking it to reach 950 GW in 2021 against wind's 840 GW",
            tag: 'cc',
            note: 'Anchors the exact crossover window while linking both renewable lines in one tight comparative clause.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: 'By contrast, coal started from a high base of 1,280 GW in 2005 and rose briskly to 2,020 GW in 2017. Growth then slowed sharply, adding just 90 GW by 2021 and 30 GW more to end at 2,140 GW in 2025, leaving it 120 GW behind solar PV.',
        annotations: [
          {
            phrase: 'By contrast, coal started from a high base',
            tag: 'cc',
            note: 'Signals a clean thematic pivot from fast-growing renewables to mature fossil-fuel capacity.',
          },
          {
            phrase: 'adding just 90 GW by 2021 and 30 GW more',
            tag: 'ta',
            note: 'Quantifies the deceleration directly via interval increments rather than reciting every intermediate tick.',
          },
          {
            phrase: 'leaving it 120 GW behind solar PV',
            tag: 'gra',
            note: 'A resultative participle clause closes the report with an exact end-of-period gap comparison.',
          },
        ],
      },
    ],
    lexicon: [
      { phrase: 'at four-year intervals', note: 'Crisp way to describe evenly spaced x-axis dates.' },
      { phrase: 'climbing from a negligible share', note: 'Captures a near-zero starting point without repeating "very low".' },
      { phrase: 'levelling off', note: 'Precise phrasal verb for a line that stops rising steeply and flattens.' },
      { phrase: 'almost twenty times its starting figure', note: 'Turns raw endpoints into a high-value proportional comparison.' },
      { phrase: 'trailed wind ... before overtaking it', note: 'Natural pair of verbs for reporting a line-graph crossover.' },
      { phrase: 'started from a high base', note: 'Explains why large absolute numbers still represent slower relative growth.' },
    ],
    avoidTrap:
      'Do not narrate every single data point year by year from left to right; group lines logically and highlight crossovers, turning points, and exact margins.',
  },
  {
    id: 'ac-t1-bar',
    visualType: 'bar',
    typeLabel: 'Grouped Bar Chart',
    title: 'Average Daily Sleep and Recreational Screen Time by Age Group',
    prompt:
      'The bar chart below compares average daily hours spent sleeping and using screens for leisure across five age groups in a national time-use survey. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    visual: {
      kind: 'bar',
      title: 'Average Daily Sleep & Recreational Screen Time by Age Group',
      unit: 'hours / day',
      categories: ['13-17', '18-29', '30-44', '45-64', '65+'],
      yMax: 10,
      yStep: 2,
      series: [
        { name: 'Daily Sleep', values: [8.4, 7.6, 7.1, 7.3, 8.1], color: '#285bc0' },
        { name: 'Screen Time', values: [4.8, 5.2, 3.6, 3.2, 4.1], color: '#b86b2c' },
      ],
      caption: 'Mean daily hours recorded in a 2024 national time-use survey across five age brackets.',
    },
    plan: {
      visualJob:
        'Compare two daily habits across five age brackets in a static snapshot, focusing on extremes, mid-life dips, and the margin between sleep and screen use.',
      overviewPoints: [
        'Sleep exceeded leisure screen time in every age bracket, though the gap between them shifted markedly by age.',
        'Sleep followed a U-shaped pattern (longest among teenagers and older adults), whereas screen use peaked in young adulthood before dropping in middle age and rebounding at 65+.',
      ],
      body1Grouping:
        'Sleep duration across all five brackets, pairing the two highest groups (13-17 and 65+) against the shorter working-age averages.',
      body2Grouping:
        'Recreational screen time and the resulting sleep-to-screen gaps (narrowest at 18-29, widest at 45-64, plus the 65+ rebound).',
      tenseAndUnits: 'Past simple (2024 survey snapshot) with static comparative language; avoid time-trend phrasing; units in hours per day.',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'The bar chart compares average daily hours spent sleeping and using screens for leisure across five age brackets in a 2024 national survey.',
        annotations: [
          {
            phrase: 'average daily hours spent sleeping and using screens for leisure',
            tag: 'lr',
            note: 'Paraphrases "recreational screen time" naturally with balanced gerund phrasing.',
          },
          {
            phrase: 'across five age brackets in a 2024 national survey',
            tag: 'ta',
            note: 'Anchors both the categorical x-axis and the static survey date so the past-simple tense makes sense.',
          },
        ],
      },
      {
        role: 'Overview',
        text: 'Overall, sleep exceeded recreational screen time in every age group, though the gap varied widely. Sleep was longest at both ends of the age spectrum and shortest in mid-adulthood, whereas screen use peaked among young adults before falling in middle age and rebounding in retirement.',
        annotations: [
          {
            phrase: 'sleep exceeded recreational screen time in every age group',
            tag: 'ta',
            note: 'Establishes the primary cross-series relationship before moving to age-based variation.',
          },
          {
            phrase: 'at both ends of the age spectrum',
            tag: 'lr',
            note: 'Synthesises the 13-17 and 65+ highs into one crisp conceptual grouping with zero raw figures.',
          },
          {
            phrase: 'whereas screen use peaked among young adults',
            tag: 'cc',
            note: 'Uses a direct contrastive conjunction to separate the two series shapes cleanly.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: 'Teenagers aged 13-17 slept the most at 8.4 hours per day, closely followed by the 65+ group at 8.1 hours. Across working-age brackets, daily sleep was shorter, standing at 7.6 hours among 18-29 year olds, falling to a low of 7.1 hours for 30-44 year olds, and sitting at 7.3 hours for those aged 45-64.',
        annotations: [
          {
            phrase: 'closely followed by the 65+ group at 8.1 hours',
            tag: 'cc',
            note: 'Groups the two highest values together rather than marching mechanically left to right across the axis.',
          },
          {
            phrase: 'Across working-age brackets, daily sleep was shorter',
            tag: 'ta',
            note: 'Labels the three middle age groups with an accurate collective phrase to frame the data.',
          },
          {
            phrase:
              'standing at 7.6 hours among 18-29 year olds, falling to a low of 7.1 hours for 30-44 year olds, and sitting at 7.3 hours for those aged 45-64.',
            tag: 'gra',
            note: 'Three parallel participle clauses present all three working-age figures concisely in one sentence.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: 'Recreational screen use peaked at 5.2 hours among 18-29 year olds and reached 4.8 hours among teenagers, leaving young adults with the narrowest sleep-to-screen margin at 2.4 hours. Usage was lowest among adults aged 30-44 (3.6 hours) and 45-64 (3.2 hours, producing the widest gap at 4.1 hours), before rising to 4.1 hours among the 65+ cohort.',
        annotations: [
          {
            phrase: 'leaving young adults with the narrowest sleep-to-screen margin at 2.4 hours',
            tag: 'ta',
            note: 'Calculates the exact difference (7.6 minus 5.2) to highlight a key comparison not printed directly on the bars.',
          },
          {
            phrase: '45-64 (3.2 hours, producing the widest gap at 4.1 hours)',
            tag: 'gra',
            note: 'Uses parenthetical detail efficiently to integrate both the bar value and its derived margin.',
          },
          {
            phrase: 'before rising to 4.1 hours among the 65+ cohort',
            tag: 'lr',
            note: 'Varies group labels ("teenagers", "young adults", "adults aged", "the 65+ cohort") to avoid repetition.',
          },
        ],
      },
    ],
    lexicon: [
      { phrase: 'at both ends of the age spectrum', note: 'Elegant phrasing for U-shaped age distributions.' },
      { phrase: 'Across working-age brackets', note: 'Groups multiple middle categories logically in one phrase.' },
      { phrase: 'narrowest sleep-to-screen margin', note: 'Precise comparative noun phrase for the smallest gap between paired bars.' },
      { phrase: 'producing the widest gap', note: 'Connects a minimum bar value directly to the largest cross-series spread.' },
      { phrase: 'rebounding in retirement', note: 'Captures a secondary rise in the oldest age bracket concisely.' },
      { phrase: 'the 65+ cohort', note: 'Natural academic synonym for "people aged 65 and over".' },
    ],
    avoidTrap:
      'Because the x-axis shows age groups rather than years, never imply change over time ("sleep increased between 30-44 and 65+"); frame every move as a comparison across cohorts.',
  },
  {
    id: 'ac-t1-pie',
    visualType: 'pie',
    typeLabel: 'Pie Charts',
    title: 'International Tourist Expenditure Shares in New Zealand (2004 vs. 2024)',
    prompt:
      'The two pie charts below show the proportion of international tourist spending across five categories in New Zealand in 2004 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    visual: {
      kind: 'pie',
      title: 'International Tourist Expenditure Shares in New Zealand (2004 vs. 2024)',
      pies: [
        {
          label: '2004 (%)',
          slices: [
            { name: 'Accommodation', value: 34 },
            { name: 'Food & Dining', value: 22 },
            { name: 'Domestic Transport', value: 21 },
            { name: 'Tours & Activities', value: 11 },
            { name: 'Retail', value: 12 },
          ],
        },
        {
          label: '2024 (%)',
          slices: [
            { name: 'Accommodation', value: 31 },
            { name: 'Food & Dining', value: 26 },
            { name: 'Domestic Transport', value: 15 },
            { name: 'Tours & Activities', value: 21 },
            { name: 'Retail', value: 7 },
          ],
        },
      ],
      caption: 'Percentage share of total inbound visitor expenditure by category in New Zealand (totals = 100%).',
    },
    plan: {
      visualJob:
        'Compare five budget shares across two snapshots twenty years apart, contrasting expanding experience/dining slices against shrinking transport and retail slices.',
      overviewPoints: [
        'Accommodation and dining together took up more than half of visitor budgets in both years, with accommodation staying the single largest category.',
        'Over the two decades, spending shifted sharply toward tours and dining, while domestic transport and retail lost ground.',
      ],
      body1Grouping:
        'Leading and expanding categories: accommodation (top in both years despite a mild dip), food and dining (steady second), and tours and activities (sharpest surge).',
      body2Grouping:
        'Contracting categories: domestic transport (falling from third to fourth) and retail (becoming the smallest share).',
      tenseAndUnits: 'Past simple throughout (2004 and 2024); percentages and percentage-point shifts (never confuse with absolute dollars).',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'The two pie charts compare how international visitors divided their spending across five expenditure categories in New Zealand in 2004 and 2024.',
        annotations: [
          {
            phrase: 'compare how international visitors divided their spending',
            tag: 'lr',
            note: 'Shifts the prompt from a passive noun phrase ("proportion of tourist spending") into an active, natural clause.',
          },
          {
            phrase: 'across five expenditure categories in New Zealand in 2004 and 2024',
            tag: 'ta',
            note: 'Clearly identifies the number of slices, country, and both comparison years.',
          },
        ],
      },
      {
        role: 'Overview',
        text: 'Overall, accommodation and dining accounted for the majority of tourist budgets in both years, with accommodation remaining the single largest outlay. However, spending shifted markedly toward experiences and dining over the twenty-year gap, as tours and activities recorded the sharpest expansion while retail and domestic transport both lost share.',
        annotations: [
          {
            phrase: 'accounted for the majority of tourist budgets in both years',
            tag: 'ta',
            note: 'Synthesises the top two slices (56% and 57%) into a clean figure-free generalisation.',
          },
          {
            phrase: 'with accommodation remaining the single largest outlay',
            tag: 'lr',
            note: 'Uses "outlay" accurately as a varied synonym for "spending" and "expenditure".',
          },
          {
            phrase: 'as tours and activities recorded the sharpest expansion while retail and domestic transport both lost share',
            tag: 'cc',
            note: 'Previews the exact Body 1 (rising/dominant) versus Body 2 (falling) split.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: 'In 2004, accommodation absorbed just over a third of visitor expenditure at 34%, before edging down by three percentage points to 31% in 2024. Food and dining maintained second place throughout, climbing from 22% to 26%. The most dramatic rise occurred in tours and activities, whose share nearly doubled from 11%, the smallest slice in 2004, to 21% twenty years later, moving it into third position.',
        annotations: [
          {
            phrase: 'absorbed just over a third of visitor expenditure at 34%',
            tag: 'lr',
            note: 'Pairs an accurate fraction ("just over a third") with the exact percentage for lexical variety.',
          },
          {
            phrase: 'edging down by three percentage points to 31%',
            tag: 'ta',
            note: 'Correctly uses "percentage points" rather than "percent" when stating the arithmetic gap between two shares.',
          },
          {
            phrase: 'whose share nearly doubled from 11%, the smallest slice in 2004, to 21%',
            tag: 'gra',
            note: 'Combines a possessive relative clause ("whose share") with an embedded appositive rank note.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: 'By contrast, the remaining two categories contracted steadily. Domestic transport fell by six percentage points, from 21% in 2004 to 15% in 2024, dropping from third to fourth place. Retail experienced a comparable decline, shrinking from 12% to just 7% and replacing tours as the smallest spending segment by the end of the period.',
        annotations: [
          {
            phrase: 'By contrast, the remaining two categories contracted steadily.',
            tag: 'cc',
            note: 'Opens Body 2 with a crisp topic sentence announcing the two declining slices.',
          },
          {
            phrase: 'dropping from third to fourth place',
            tag: 'ta',
            note: 'Reports ranking shifts alongside exact percentages so the comparison feels analytical.',
          },
          {
            phrase: 'replacing tours as the smallest spending segment',
            tag: 'gra',
            note: 'Links both charts together by noting which category inherited the bottom rank in 2024.',
          },
        ],
      },
    ],
    lexicon: [
      { phrase: 'single largest outlay', note: 'Formal, precise substitute for "biggest expense".' },
      { phrase: 'absorbed just over a third', note: 'Smooth verb + fraction pairing for shares around 34-36%.' },
      { phrase: 'by three percentage points', note: 'Essential precision when subtracting one percentage from another.' },
      { phrase: 'whose share nearly doubled', note: 'Compact relative clause that captures proportional growth cleanly.' },
      { phrase: 'lost share', note: 'Accurate pie-chart phrasing because a smaller slice does not prove total spending fell.' },
      { phrase: 'smallest spending segment', note: 'Varied noun phrase for the lowest slice in a budget pie.' },
    ],
    avoidTrap:
      'Pie charts show proportions only, never total dollar volume; saying "tourists spent less money on retail in 2024" is factually unsupported unless total expenditure is given.',
  },
  {
    id: 'ac-t1-table',
    visualType: 'table',
    typeLabel: 'Data Table',
    title: 'Commercial Aviation Hubs: Passenger Volume, Punctuality, Runways, and Transfer Time',
    prompt:
      'The table below compares five major international airports across four operational indicators in 2024: annual passenger traffic, on-time departure rate, runway count, and average connecting transfer time. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    visual: {
      kind: 'table',
      title: 'Operational Indicators Across Five International Aviation Hubs (2024)',
      columns: ['Airport Hub', 'Annual Passengers (m)', 'On-Time Rate (%)', 'Runways', 'Avg Transfer Time (min)'],
      rows: [
        ['Tokyo Haneda', '85.4', '88.2%', '4', '34'],
        ['Singapore Changi', '67.7', '84.5%', '3', '38'],
        ['Amsterdam Schiphol', '66.8', '76.1%', '6', '52'],
        ['London Heathrow', '83.9', '74.3%', '2', '64'],
        ['Dubai International', '92.3', '79.6%', '2', '48'],
      ],
      caption: '2024 annual operational benchmarks; transfer time reflects average terminal-to-gate minimum connection time.',
    },
    plan: {
      visualJob:
        'Organise a 5x4 table by indicator pairs (scale/infrastructure vs. operational efficiency) rather than reading airport by airport.',
      overviewPoints: [
        'High passenger volume did not correspond to a larger number of runways or slower performance.',
        'The two Asian hubs led on both punctuality and connection speed, whereas the European hubs trailed on both efficiency metrics.',
      ],
      body1Grouping:
        'Traffic scale and runway infrastructure: contrasting two-runway mega-hubs (Dubai, Heathrow) against six-runway Schiphol, plus Haneda and Changi.',
      body2Grouping:
        'Efficiency benchmarks (on-time rate and transfer duration): Asian leaders (Haneda, Changi), mid-table Dubai, and lagging European hubs (Schiphol, Heathrow).',
      tenseAndUnits: 'Past simple (2024 figures); millions of passengers, percentages, runway counts, and minutes.',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'The table compares five major international airports in 2024 across annual passenger volume, on-time departure performance, runway count, and average connecting transfer time.',
        annotations: [
          {
            phrase: 'compares five major international airports in 2024',
            tag: 'ta',
            note: 'Identifies the number of hubs and benchmark year succinctly without copying prompt syntax.',
          },
          {
            phrase: 'annual passenger volume, on-time departure performance, runway count, and average connecting transfer time',
            tag: 'lr',
            note: 'Paraphrases all four column headers cleanly in one balanced parallel list.',
          },
        ],
      },
      {
        role: 'Overview',
        text: 'Overall, passenger throughput did not correlate directly with runway capacity or operational efficiency. The two Asian hubs combined the highest punctuality with the fastest transfers, whereas the European hubs experienced slower connections and lower on-time performance despite handling fewer passengers than the busiest airports.',
        annotations: [
          {
            phrase: 'passenger throughput did not correlate directly with runway capacity',
            tag: 'ta',
            note: 'Extracts the central cross-column insight from the table instead of summarising isolated cells.',
          },
          {
            phrase: 'The two Asian hubs combined the highest punctuality with the fastest transfers',
            tag: 'cc',
            note: 'Groups airports geographically to reveal a clear regional pattern across two columns at once.',
          },
          {
            phrase: 'despite handling fewer passengers than the busiest airports',
            tag: 'gra',
            note: 'Adds a compact prepositional concession ("despite + -ing") to sharpen the European comparison.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: 'Dubai International led in traffic at 92.3 million passengers, ahead of Tokyo Haneda (85.4 million) and London Heathrow (83.9 million). Both Dubai and Heathrow ran on just two runways, whereas Amsterdam Schiphol operated six while serving 66.8 million travellers, the lowest total. Singapore Changi handled a nearly identical 67.7 million across three runways, and Haneda used four.',
        annotations: [
          {
            phrase: 'ahead of Tokyo Haneda (85.4 million) and London Heathrow (83.9 million)',
            tag: 'cc',
            note: 'Ranks the top three passenger hubs immediately so every subsequent figure has context.',
          },
          {
            phrase: 'Both Dubai and Heathrow ran on just two runways, whereas Amsterdam Schiphol operated six',
            tag: 'ta',
            note: 'Highlights the sharpest structural anomaly in the table by pairing opposite extremes.',
          },
          {
            phrase: 'handled a nearly identical 67.7 million across three runways',
            tag: 'lr',
            note: 'Links Schiphol and Changi naturally rather than leaving Changi as an isolated leftover fact.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: "In operational performance, Haneda led on both efficiency measures, posting an 88.2% on-time rate and a 34-minute average transfer. Changi ranked second on each metric at 84.5% and 38 minutes. By contrast, Heathrow recorded the weakest punctuality at 74.3% and the slowest transfers at 64 minutes, almost double Haneda's figure. Dubai sat in the middle at 79.6% and 48 minutes, while Schiphol trailed at 76.1% and 52 minutes.",
        annotations: [
          {
            phrase: 'In operational performance, Haneda led on both efficiency measures',
            tag: 'cc',
            note: 'Frames Body 2 around the remaining two columns so the two body paragraphs divide the table cleanly.',
          },
          {
            phrase: "almost double Haneda's figure",
            tag: 'ta',
            note: 'Adds a clear proportional comparison between the fastest (34 min) and slowest (64 min) transfers.',
          },
          {
            phrase: 'Dubai sat in the middle at 79.6% and 48 minutes, while Schiphol trailed at 76.1% and 52 minutes.',
            tag: 'gra',
            note: 'Balances both remaining hubs in one parallel clause so all twenty cells are reported without clutter.',
          },
        ],
      },
    ],
    lexicon: [
      { phrase: 'passenger throughput', note: 'Concise aviation term for annual passenger volume.' },
      { phrase: 'did not correlate directly with', note: 'High-precision phrasing when two table columns diverge.' },
      { phrase: 'ran on just two runways', note: 'Emphasises an unexpected constraint with natural phrasing.' },
      { phrase: 'a nearly identical 67.7 million', note: 'Connects two close figures (66.8m and 67.7m) seamlessly.' },
      { phrase: 'weakest punctuality', note: 'Avoids repeating "lowest on-time rate" in back-to-back sentences.' },
      { phrase: 'sat in the middle at', note: 'Natural way to place an intermediate benchmark between extremes.' },
    ],
    avoidTrap:
      'Never read a table row by row ("First, Tokyo Haneda had... Next, Singapore Changi had..."); group columns by theme and rank extremes so the examiner sees real comparison.',
  },
  {
    id: 'ac-t1-process',
    visualType: 'process',
    typeLabel: 'Process Diagram',
    title: 'How a Binary-Cycle Geothermal Power Station Generates Electricity',
    prompt:
      'The diagram below illustrates how a binary-cycle geothermal power station produces electricity. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    visual: {
      kind: 'process',
      title: 'Binary-Cycle Geothermal Power Generation (6 Stages)',
      cyclic: true,
      steps: [
        { label: 'Hot Brine Pumped', detail: '150 C water raised' },
        { label: 'Heat Exchanger', detail: 'Warms secondary fluid' },
        { label: 'Fluid Vaporises', detail: 'Pressurised gas forms' },
        { label: 'Turbine Driven', detail: 'Generator feeds grid' },
        { label: 'Vapour Condensed', detail: 'Cooled back to liquid' },
        { label: 'Brine Re-injected', detail: 'Returned to deep rock' },
      ],
      caption:
        'Closed-loop six-stage binary-cycle geothermal plant: hot underground brine heats a separate low-boiling working fluid before being re-injected.',
    },
    plan: {
      visualJob:
        'Describe a six-stage closed-loop engineering cycle clearly in sequence, showing how heat passes from underground brine to a separate working fluid without the two mixing.',
      overviewPoints: [
        'The plant operates through two linked closed loops that keep geothermal water separate from the generating machinery.',
        'Underground heat vaporises a secondary fluid to drive electricity generation, after which both fluids are recycled continuously.',
      ],
      body1Grouping:
        'Stages 1-3 (heat extraction and phase change): pumping 150 C brine, transferring heat in the exchanger, and vaporising the secondary fluid.',
      body2Grouping:
        'Stages 4-6 (power generation and dual recycling): spinning the turbine and generator, condensing the vapour back into liquid, and re-injecting cooled brine.',
      tenseAndUnits: 'Present simple passive for mechanical actions ("is pumped", "is cooled") + active for physical phase changes ("vaporises", "enters"); temperature in degrees C.',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'The diagram outlines the six-stage closed-loop process by which a binary-cycle geothermal power station converts underground thermal energy into electricity.',
        annotations: [
          {
            phrase: 'six-stage closed-loop process',
            tag: 'ta',
            note: 'Identifies both the stage count and the cyclical nature of the system in the very first sentence.',
          },
          {
            phrase: 'by which a binary-cycle geothermal power station converts underground thermal energy into electricity',
            tag: 'gra',
            note: 'Uses a formal preposition + relative pronoun clause ("by which") to define the mechanism cleanly.',
          },
        ],
      },
      {
        role: 'Overview',
        text: 'Overall, the system operates through two linked closed circuits that keep underground water separate from the power equipment. Thermal energy is extracted from hot brine to vaporise a secondary fluid, which drives electricity generation before both fluids are recycled continuously.',
        annotations: [
          {
            phrase: 'two linked closed circuits that keep underground water separate',
            tag: 'ta',
            note: 'Captures the defining principle of a binary-cycle plant rather than merely saying "there are six steps".',
          },
          {
            phrase: 'Thermal energy is extracted from hot brine to vaporise a secondary fluid',
            tag: 'lr',
            note: 'Combines accurate process vocabulary ("extracted", "vaporise") with crisp passive framing.',
          },
          {
            phrase: 'before both fluids are recycled continuously',
            tag: 'cc',
            note: 'Signals the closed-loop return of both the working fluid and the geothermal brine.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: 'In the initial thermal-transfer stages, geothermal brine at 150 C is pumped up from deep rock reservoirs to the surface. This hot water is then piped into a heat exchanger, where its heat is transferred to a separate secondary fluid with a lower boiling point. As a result, the working fluid rapidly vaporises into pressurised gas.',
        annotations: [
          {
            phrase: 'In the initial thermal-transfer stages',
            tag: 'cc',
            note: 'Groups Stages 1-3 under a clear functional heading rather than starting with a mechanical "First,".',
          },
          {
            phrase: 'is pumped up from deep rock reservoirs',
            tag: 'gra',
            note: 'Uses present simple passive accurately because the machinery, not an unnamed operator, is the focus.',
          },
          {
            phrase: 'where its heat is transferred to a separate secondary fluid',
            tag: 'lr',
            note: 'Connects Stage 1 to Stage 2 smoothly with a relative adverb ("where") and exact technical terms.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: 'In the generation and recovery stages, this pressurised vapour is directed through a turbine, spinning an attached generator that supplies electricity to the grid. Once it exits the turbine, the vapour enters a condenser, where it is cooled back into liquid form for reuse in the heat exchanger. Simultaneously, the cooled brine is re-injected into the deep rock layer to be reheated, completing the closed cycle.',
        annotations: [
          {
            phrase: 'spinning an attached generator that supplies electricity to the grid',
            tag: 'gra',
            note: 'Chains a present participle clause and a defining relative clause to link turbine motion directly to output.',
          },
          {
            phrase: 'Once it exits the turbine, the vapour enters a condenser',
            tag: 'cc',
            note: 'Uses a temporal subordinator ("Once") to keep stage transitions varied instead of repeating "Then".',
          },
          {
            phrase: 'Simultaneously, the cooled brine is re-injected into the deep rock layer to be reheated',
            tag: 'ta',
            note: 'Covers the parallel return loop cleanly and closes the six-stage cycle back to Stage 1.',
          },
        ],
      },
    ],
    lexicon: [
      { phrase: 'closed-loop process', note: 'Precise engineering phrase for a system that recycles its working medium.' },
      { phrase: 'is piped into a heat exchanger', note: 'Natural industrial passive verb for moving liquids through equipment.' },
      { phrase: 'rapidly vaporises into pressurised gas', note: 'Accurate active verb for an automatic physical phase change.' },
      { phrase: 'Once it exits the turbine', note: 'Cleaner, higher-band sequence transition than "After that".' },
      { phrase: 'cooled back into liquid form', note: 'Explains condensation clearly without redundant jargon.' },
      { phrase: 'is re-injected into the deep rock layer', note: 'Exact verb for returning spent geothermal water underground.' },
    ],
    avoidTrap:
      'Never skip a stage or switch into past tense on a process diagram; every shown component must appear in logical order using present simple passive and active forms.',
  },
  {
    id: 'ac-t1-map',
    visualType: 'map',
    typeLabel: 'Map Comparison',
    title: 'Redevelopment of Coral Bay Island Resort (1998 vs. Present)',
    prompt:
      'The two maps below show the layout of Coral Bay Island Resort in 1998 and how it has been redeveloped at the present time. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    visual: {
      kind: 'map',
      title: 'Redevelopment of Coral Bay Island Resort: 1998 vs. Present',
      panels: [
        {
          label: '1998',
          zones: [
            { label: 'Coral Lagoon (Open Fishing)', x: 10, y: 34, w: 186, h: 46, tone: 'water' },
            { label: 'Limestone Cliff', x: 202, y: 34, w: 78, h: 86, tone: 'accent' },
            { label: 'Dense Palm Woodland', x: 10, y: 86, w: 186, h: 34, tone: 'green' },
            { label: 'Timber Cottages', x: 10, y: 126, w: 126, h: 48, tone: 'build' },
            { label: 'Reception Hut & Track', x: 142, y: 126, w: 138, h: 48, tone: 'build' },
            { label: 'Small Timber Jetty', x: 10, y: 180, w: 126, h: 42, tone: 'build' },
            { label: 'Unpaved Beachfront', x: 142, y: 180, w: 138, h: 42, tone: 'green' },
          ],
        },
        {
          label: 'Present',
          zones: [
            { label: 'Protected Marine Reserve', x: 10, y: 34, w: 186, h: 46, tone: 'water' },
            { label: 'Limestone Cliff', x: 202, y: 34, w: 78, h: 86, tone: 'accent' },
            { label: 'Boardwalk Lagoon Trail', x: 10, y: 86, w: 186, h: 34, tone: 'green' },
            { label: 'Upgraded Eco-Cottages', x: 10, y: 126, w: 126, h: 48, tone: 'new' },
            { label: 'Visitor Pavilion & Cafe', x: 142, y: 126, w: 138, h: 48, tone: 'new' },
            { label: 'Expanded Ferry Jetty', x: 10, y: 180, w: 126, h: 42, tone: 'new' },
            { label: 'Waterfront Promenade', x: 142, y: 180, w: 138, h: 42, tone: 'new' },
          ],
        },
      ],
      caption: 'North is at the top of both resort maps; the limestone cliff in the north-east remains unchanged.',
    },
    plan: {
      visualJob:
        'Compare a past map (1998) with the present layout using compass bearings, clear spatial grouping (north vs. south), and present perfect passive verbs.',
      overviewPoints: [
        'Coral Bay has evolved from a simple, rustic retreat into a modern eco-tourism resort combining upgraded guest infrastructure with marine conservation.',
        'Almost every zone has been redeveloped or rezoned, leaving only the limestone cliff in the north-east unchanged.',
      ],
      body1Grouping:
        'Northern half of the island: open-fishing lagoon becoming a Protected Marine Reserve, palm woodland gaining a Boardwalk Lagoon Trail, and the unchanged Limestone Cliff.',
      body2Grouping:
        'Southern half and coastline: Eco-Cottages, Visitor Pavilion and Cafe replacing the reception hut and track, Expanded Ferry Jetty, and Waterfront Promenade.',
      tenseAndUnits: 'Present perfect passive ("has been designated", "have been rebuilt", "has remained unchanged") for past-to-present map comparisons.',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'The two maps compare the layout of Coral Bay Island Resort in 1998 with its present-day redeveloped form.',
        annotations: [
          {
            phrase: 'compare the layout of Coral Bay Island Resort in 1998',
            tag: 'ta',
            note: 'States the place and baseline year clearly without copying the prompt sentence structure.',
          },
          {
            phrase: 'its present-day redeveloped form',
            tag: 'lr',
            note: 'Concise noun phrase replacing "how it has been redeveloped at the present time".',
          },
        ],
      },
      {
        role: 'Overview',
        text: 'Overall, the island has shifted from a basic, rustic getaway into a structured eco-tourism destination with upgraded visitor facilities and formal conservation zoning. Almost every coastal and inland area has been modified, leaving only the limestone cliff in the north-east completely untouched.',
        annotations: [
          {
            phrase: 'has shifted from a basic, rustic getaway into a structured eco-tourism destination',
            tag: 'ta',
            note: 'Captures the overarching purpose of the changes rather than listing individual buildings.',
          },
          {
            phrase: 'formal conservation zoning',
            tag: 'lr',
            note: 'Accurate planning vocabulary capturing the switch from open fishing to a protected reserve.',
          },
          {
            phrase: 'leaving only the limestone cliff in the north-east completely untouched',
            tag: 'cc',
            note: 'Balances total redevelopment against the single preserved landmark right inside the overview.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: 'In the northern half of the island, the open fishing waters of Coral Lagoon have been designated as a Protected Marine Reserve. Immediately south of this shoreline, the dense palm woodland has been opened up with a Boardwalk Lagoon Trail to guide foot traffic. By contrast, the Limestone Cliff occupying the north-eastern corner has remained unchanged across the entire period.',
        annotations: [
          {
            phrase: 'In the northern half of the island',
            tag: 'cc',
            note: 'Uses a clear geographical frame so the reader can follow the map from north to south effortlessly.',
          },
          {
            phrase: 'have been designated as a Protected Marine Reserve',
            tag: 'gra',
            note: 'Present perfect passive is the ideal tense for changes linking a past date (1998) to the present.',
          },
          {
            phrase: 'Immediately south of this shoreline',
            tag: 'lr',
            note: 'Relative spatial anchoring connects adjacent zones instead of listing isolated coordinates.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: 'Further south, guest and arrival facilities have been modernised substantially. On the western side, the original Timber Cottages have been rebuilt as Upgraded Eco-Cottages, while the Reception Hut and Track to the east have been replaced by a Visitor Pavilion and Cafe. Along the southern shore, the Small Timber Jetty has been extended into an Expanded Ferry Jetty, and the neighbouring Unpaved Beachfront has been converted into a Waterfront Promenade.',
        annotations: [
          {
            phrase: 'Further south, guest and arrival facilities have been modernised substantially.',
            tag: 'cc',
            note: 'Opens Body 2 with a cohesive topic sentence grouping accommodation, visitor services, and shore access.',
          },
          {
            phrase: 'have been rebuilt as Upgraded Eco-Cottages, while the Reception Hut and Track to the east have been replaced by',
            tag: 'gra',
            note: 'Contrasts west-side renovation against east-side replacement in one balanced complex sentence.',
          },
          {
            phrase: 'has been extended into an Expanded Ferry Jetty, and the neighbouring Unpaved Beachfront has been converted into',
            tag: 'lr',
            note: 'Uses distinct transformation verbs ("rebuilt", "replaced", "extended", "converted") matched accurately to each change.',
          },
        ],
      },
    ],
    lexicon: [
      { phrase: 'formal conservation zoning', note: 'Precise land-use phrase for newly protected natural habitats.' },
      { phrase: 'completely untouched', note: 'Crisp expression for a map landmark that underwent zero alteration.' },
      { phrase: 'have been designated as', note: 'Accurate verb when a natural area changes legal status rather than being built.' },
      { phrase: 'Immediately south of this shoreline', note: 'Anchors one zone relative to the zone just described.' },
      { phrase: 'have been rebuilt as', note: 'Distinguishes modernisation on the same footprint from demolition for a different use.' },
      { phrase: 'Along the southern shore', note: 'Clean compass locator for waterfront features.' },
    ],
    avoidTrap:
      'Do not use simple past ("was converted") when the second map shows the Present; past-to-present maps require present perfect passive ("has been converted") alongside compass directions, not "on the left/right".',
  },
  {
    id: 'ac-t1-mixed',
    visualType: 'mixed',
    typeLabel: 'Mixed Charts',
    title: 'Global Cocoa Bean Production by Region and Retail Chocolate Bar Price Breakdown',
    prompt:
      'The bar chart below shows annual cocoa bean production across four world regions in 2023, while the pie chart illustrates how the retail price of a standard chocolate bar is divided across five supply-chain stages. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    visual: {
      kind: 'mixed',
      parts: [
        {
          kind: 'bar',
          title: 'Global Cocoa Bean Production by Region (2023)',
          unit: 'thousand tonnes',
          categories: ['West Africa', 'Latin America', 'Asia & Oceania', 'Other'],
          yMax: 4000,
          yStep: 1000,
          series: [{ name: 'Annual Output', values: [3650, 960, 290, 100], color: '#246b4b' }],
          caption: 'Estimated 2023 global harvest volume by producing region (total = 5,000 thousand tonnes).',
        },
        {
          kind: 'pie',
          title: 'Share of Retail Chocolate Bar Price by Supply-Chain Stage (2023)',
          pies: [
            {
              label: 'Retail Price Share (%)',
              slices: [
                { name: 'Retailers', value: 44 },
                { name: 'Local Traders', value: 5 },
                { name: 'Manufacturers', value: 35 },
                { name: 'Transport & Tax', value: 10 },
                { name: 'Cocoa Farmers', value: 6 },
              ],
            },
          ],
          caption: 'Percentage distribution of a standard retail chocolate bar price across supply-chain actors (total = 100%).',
        },
      ],
    },
    plan: {
      visualJob:
        'Connect two complementary charts in one cohesive story: extreme geographical concentration of raw cocoa supply versus downstream concentration of retail value.',
      overviewPoints: [
        'West Africa dominated global cocoa bean production by a wide margin over every other producing region.',
        'Value distribution ran in the opposite direction: downstream retailers and manufacturers captured the overwhelming majority of the shelf price, while farmers and local traders received minor shares.',
      ],
      body1Grouping:
        'Bar chart data: total global harvest (5,000 thousand tonnes), West Africa at 73%, Latin America at just over a quarter of West Africa, and smaller Asian/other shares.',
      body2Grouping:
        'Pie chart breakdown linked back to Body 1: combined 79% downstream share (retailers + manufacturers), 10% transport and tax, and combined 11% for farmers and local traders.',
      tenseAndUnits: 'Past simple (2023 data) for production and present/past consistently for price split; thousand tonnes (bar) and percentages (pie).',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'The bar chart illustrates global cocoa bean output across four regions in 2023, while the pie chart breaks down the retail price of a chocolate bar across five supply-chain stages.',
        annotations: [
          {
            phrase: 'global cocoa bean output across four regions in 2023',
            tag: 'ta',
            note: 'Introduces the first visual concisely with a clean lexical swap ("output" for "production").',
          },
          {
            phrase: 'while the pie chart breaks down the retail price',
            tag: 'gra',
            note: 'Joins both visuals in a single balanced complex sentence rather than writing two choppy opener sentences.',
          },
        ],
      },
      {
        role: 'Overview',
        text: 'Overall, cocoa cultivation was heavily concentrated in West Africa, yet value capture tilted sharply away from producing regions. Downstream retailers and manufacturers claimed the vast majority of the final shelf price, leaving cocoa farmers and local traders with only minor shares.',
        annotations: [
          {
            phrase: 'heavily concentrated in West Africa, yet value capture tilted sharply away from producing regions',
            tag: 'ta',
            note: 'Synthesises both charts into one unified insight, which is the hallmark of a Band 9 mixed-chart overview.',
          },
          {
            phrase: 'Downstream retailers and manufacturers',
            tag: 'lr',
            note: 'Uses accurate supply-chain terminology to group the two dominant pie slices naturally.',
          },
          {
            phrase: 'leaving cocoa farmers and local traders with only minor shares',
            tag: 'gra',
            note: 'Closes the overview with a participle clause highlighting the low upstream return without quoting numbers.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: "Out of 5,000 thousand tonnes harvested worldwide in 2023, West Africa produced 3,650 thousand tonnes, representing 73% of global supply. Latin America ranked a distant second at 960 thousand tonnes, just over a quarter of West Africa's volume, while Asia and Oceania contributed 290 thousand tonnes. All remaining producers combined accounted for only 100 thousand tonnes.",
        annotations: [
          {
            phrase: 'Out of 5,000 thousand tonnes harvested worldwide in 2023',
            tag: 'ta',
            note: 'Establishes the total harvest upfront so regional proportions make immediate quantitative sense.',
          },
          {
            phrase: "just over a quarter of West Africa's volume",
            tag: 'lr',
            note: 'Converts 960 vs. 3,650 into an exact, readable ratio (26.3%) rather than merely reciting two raw figures.',
          },
          {
            phrase: 'while Asia and Oceania contributed 290 thousand tonnes',
            tag: 'cc',
            note: 'Flows smoothly down the regional ranking before rounding off the minor "Other" bar.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: "Despite this geographical concentration of raw supply, the pie chart reveals that downstream firms retained 79% of a chocolate bar's retail price, split between retailers at 44% and manufacturers at 35%. Transport and taxes absorbed a further 10%. By contrast, cocoa farmers received just 6% of the retail value, barely ahead of local traders at 5%, meaning origin-country participants together captured only 11%.",
        annotations: [
          {
            phrase: 'Despite this geographical concentration of raw supply',
            tag: 'cc',
            note: 'Explicitly bridges Body 2 back to Body 1 so the two charts read as one integrated report.',
          },
          {
            phrase: 'retained 79% of a chocolate bar\'s retail price, split between retailers at 44% and manufacturers at 35%',
            tag: 'ta',
            note: 'Aggregates the top two slices (44% + 35%) before unpacking each share cleanly.',
          },
          {
            phrase: 'meaning origin-country participants together captured only 11%',
            tag: 'gra',
            note: 'Uses a concluding participle clause to pair the two smallest slices (6% + 5%) into a sharp takeaway.',
          },
        ],
      },
    ],
    lexicon: [
      { phrase: 'value capture tilted sharply away from', note: 'High-precision phrasing for linking supply-side and pricing visuals.' },
      { phrase: 'ranked a distant second at', note: 'Captures a huge drop-off between the #1 and #2 bars.' },
      { phrase: 'just over a quarter of', note: 'Natural fractional comparison for 960 against 3,650 thousand tonnes.' },
      { phrase: 'Despite this geographical concentration', note: 'Cohesive link bridging two different chart types into one narrative.' },
      { phrase: 'split between ... and ...', note: 'Clean way to present a combined subtotal alongside its component slices.' },
      { phrase: 'origin-country participants', note: 'Accurate umbrella phrase grouping farmers and local traders.' },
    ],
    avoidTrap:
      'Do not treat a mixed visual as two disconnected mini-essays; your overview must mention both visuals together, and Body 2 should open with a sentence linking back to Body 1.',
  },
]

export const TASK1_GT_LETTER_MODELS: Task1GtLetterModel[] = [
  {
    id: 'gt-t1-formal-baggage',
    register: 'formal',
    registerLabel: 'Formal',
    purpose: 'Compensation claim',
    title: 'Claiming Reimbursement for Delayed Business Luggage',
    scenario:
      "Your checked suitcase was delayed for three days on an international flight, forcing you to buy formal clothing for a business conference. Write a letter to the airline's customer relations department.",
    bullets: [
      'give details of your flight and the delayed suitcase',
      'explain the problems the delay caused and what you had to purchase',
      'state what compensation you expect and how the airline should contact you',
    ],
    plan: {
      salutation: 'Dear Sir or Madam,',
      signOff: 'Yours faithfully,',
      toneRule:
        'Strictly formal and factual throughout: zero contractions, calm firmness, and verifiable details (flight code, report number, receipts, and deadline).',
      bulletMap: [
        'Flight NA418 on 12 March (London Heathrow to Zurich), booking K7M2Q9, PIR ZRH-88412, delivered 15 March.',
        'Delivered a client presentation next morning without business clothes; bought blazer, shirt, shoes, and toiletries (285 Swiss francs).',
        'Enclosed itemised receipts; request 285 Swiss francs by bank transfer within 14 working days; provide email and phone.',
      ],
    },
    paragraphs: [
      {
        role: 'Opening',
        text: 'Dear Sir or Madam, I am writing to request reimbursement for essential expenses incurred after my checked luggage was delayed on a recent flight with your airline.',
        annotations: [
          {
            phrase: 'Dear Sir or Madam,',
            tag: 'ta',
            note: 'Matches an unnamed corporate department and requires "Yours faithfully," at the end.',
          },
          {
            phrase: 'request reimbursement for essential expenses incurred',
            tag: 'lr',
            note: 'Formal legal-commercial collocations establish register and purpose in the very first sentence.',
          },
        ],
      },
      {
        role: 'Bullet 1',
        text: 'I travelled on flight NA418 from London Heathrow to Zurich on 12 March, booking reference K7M2Q9. Upon arrival, my dark-grey hardshell suitcase did not appear on the carousel, and staff issued Property Irregularity Report ZRH-88412. Although your courier eventually delivered the bag on 15 March, I was left without my belongings for three full days.',
        annotations: [
          {
            phrase: 'flight NA418 from London Heathrow to Zurich on 12 March, booking reference K7M2Q9',
            tag: 'ta',
            note: 'Supplies realistic, concrete flight identifiers to cover Bullet 1 completely.',
          },
          {
            phrase: 'Although your courier eventually delivered the bag on 15 March',
            tag: 'gra',
            note: 'A concessive clause keeps the tone measured and factual rather than aggressive.',
          },
        ],
      },
      {
        role: 'Bullet 2',
        text: 'Because I had flown to Zurich to deliver a client presentation the following morning, the delay caused significant disruption. With all of my business attire inside the missing case, I had no choice but to purchase a tailored blazer, a shirt, formal shoes, and basic toiletries, amounting to 285 Swiss francs.',
        annotations: [
          {
            phrase: 'Because I had flown to Zurich to deliver a client presentation',
            tag: 'gra',
            note: 'Past perfect ("had flown") positions the trip purpose accurately prior to the disruption.',
          },
          {
            phrase: 'had no choice but to purchase',
            tag: 'lr',
            note: 'Justifies the emergency purchases politely and persuasively in formal register.',
          },
          {
            phrase: 'amounting to 285 Swiss francs',
            tag: 'ta',
            note: 'Quantifies the claim precisely so the requested sum in Bullet 3 is fully substantiated.',
          },
        ],
      },
      {
        role: 'Bullet 3',
        text: 'I have enclosed itemised receipts for every purchase and request full reimbursement of 285 Swiss francs by bank transfer within fourteen working days. Please confirm receipt of this claim by email at c.bennett@mail.org or by telephone on +44 7700 900412.',
        annotations: [
          {
            phrase: 'enclosed itemised receipts for every purchase',
            tag: 'lr',
            note: 'Authentic formal phrasing showing clear documentary support.',
          },
          {
            phrase: 'within fourteen working days',
            tag: 'ta',
            note: 'Sets a reasonable, concrete resolution timeframe alongside explicit contact details.',
          },
        ],
      },
      {
        role: 'Closing',
        text: 'I trust this matter will be resolved promptly. Yours faithfully, Claire Bennett',
        annotations: [
          {
            phrase: 'I trust this matter will be resolved promptly.',
            tag: 'cc',
            note: 'Polite, assertive formal closing line without sounding rude or overly demanding.',
          },
          {
            phrase: 'Yours faithfully, Claire Bennett',
            tag: 'ta',
            note: 'Pairs accurately with "Dear Sir or Madam," and includes a full formal signature.',
          },
        ],
      },
    ],
    lexicon: [
      { phrase: 'request reimbursement for', note: 'More formal and precise than "ask my money back for".' },
      { phrase: 'essential expenses incurred', note: 'Natural formal collocation in insurance and travel claims.' },
      { phrase: 'caused significant disruption', note: 'Measured, professional way to describe severe inconvenience.' },
      { phrase: 'had no choice but to purchase', note: 'Explains necessity cleanly without emotional exaggeration.' },
      { phrase: 'itemised receipts', note: 'Exact phrase for detailed purchase documentation.' },
      { phrase: 'I trust this matter will be resolved promptly', note: 'Classic Band 9 formal complaint closing.' },
    ],
    avoidTrap:
      'Never sign off "Yours sincerely" after "Dear Sir or Madam", and avoid angry phrasing ("your terrible airline ruined my trip") that breaks formal register.',
  },
  {
    id: 'gt-t1-formal-course',
    register: 'formal',
    registerLabel: 'Formal',
    purpose: 'Academic enquiry',
    title: 'Enquiring About a Part-Time Postgraduate Scholarship and Credit Transfer',
    scenario:
      "You plan to apply for a part-time Master's programme at a university while continuing to work. Write a letter to the university admissions officer.",
    bullets: [
      'introduce your academic background and why you want to join this programme',
      'ask about eligibility for part-time merit scholarships',
      'enquire whether your previous postgraduate module can count toward prerequisite credit',
    ],
    plan: {
      salutation: 'Dear Admissions Officer,',
      signOff: 'Yours faithfully,',
      toneRule:
        'Formal academic correspondence: zero contractions, indirect polite questions, and accurate higher-education vocabulary.',
      bulletMap: [
        'BSc Environmental Engineering + four years in municipal stormwater design; evening climate-resilience seminars fit current role.',
        "Ask whether part-time students qualify for a pro-rata Dean's Merit Bursary and confirm its deadline.",
        'Completed a 15-credit GIS module in 2023; ask if it satisfies the spatial analysis prerequisite and what documents to include.',
      ],
    },
    paragraphs: [
      {
        role: 'Opening',
        text: 'Dear Admissions Officer, I am writing to enquire about funding options and credit recognition ahead of my application for the part-time MSc in Urban Sustainability starting this September.',
        annotations: [
          {
            phrase: 'enquire about funding options and credit recognition',
            tag: 'lr',
            note: 'Uses crisp British academic phrasing to preview both key questions immediately.',
          },
          {
            phrase: 'ahead of my application for the part-time MSc in Urban Sustainability',
            tag: 'ta',
            note: 'Establishes the exact programme, study mode, and intake date cleanly.',
          },
        ],
      },
      {
        role: 'Bullet 1',
        text: 'I hold a Bachelor of Science in Environmental Engineering and have spent the past four years designing stormwater networks for a municipal consultancy. Your part-time curriculum appeals directly to me because its evening seminars on climate-resilient infrastructure align closely with my current responsibilities.',
        annotations: [
          {
            phrase: 'hold a Bachelor of Science in Environmental Engineering',
            tag: 'lr',
            note: 'Formal verb collocation ("hold a degree") instead of informal "I finished my uni degree".',
          },
          {
            phrase: 'align closely with my current responsibilities',
            tag: 'ta',
            note: 'Gives a concrete professional reason for selecting this specific part-time programme.',
          },
        ],
      },
      {
        role: 'Bullet 2',
        text: "Although the prospectus highlights the Dean's Merit Bursary for incoming postgraduates, it does not state whether part-time candidates are eligible. Could you clarify whether part-time students may apply for a pro-rata tuition award, and confirm the deadline for supporting statements?",
        annotations: [
          {
            phrase: "Although the prospectus highlights the Dean's Merit Bursary",
            tag: 'cc',
            note: 'Shows the writer has already read the brochure, making the enquiry focused and realistic.',
          },
          {
            phrase: 'Could you clarify whether part-time students may apply for a pro-rata tuition award',
            tag: 'gra',
            note: 'An embedded indirect question ("clarify whether...") keeps the request courteous and formal.',
          },
        ],
      },
      {
        role: 'Bullet 3',
        text: 'Furthermore, I completed an accredited fifteen-credit module in Geographic Information Systems at Northbridge University in 2023. I would be grateful to know whether this qualification can be recognised toward your spatial analysis prerequisite, and whether an official transcript and syllabus should accompany my main application.',
        annotations: [
          {
            phrase: 'Furthermore, I completed an accredited fifteen-credit module',
            tag: 'cc',
            note: 'Signals a clean transition to the second distinct enquiry without abrupt topic jumping.',
          },
          {
            phrase: 'I would be grateful to know whether this qualification can be recognised',
            tag: 'gra',
            note: 'Varies the polite question structure ("would be grateful to know whether") alongside passive voice.',
          },
          {
            phrase: 'official transcript and syllabus should accompany my main application',
            tag: 'lr',
            note: 'Exact university admissions collocations demonstrate Band 9 lexical control.',
          },
        ],
      },
      {
        role: 'Closing',
        text: 'Thank you in advance for your guidance, and I look forward to your reply. Yours faithfully, Daniel Osei',
        annotations: [
          {
            phrase: 'Thank you in advance for your guidance',
            tag: 'lr',
            note: 'Natural, respectful closing formula suited to an academic enquiry.',
          },
          {
            phrase: 'Yours faithfully, Daniel Osei',
            tag: 'ta',
            note: 'Matches the unnamed title salutation ("Dear Admissions Officer,") accurately.',
          },
        ],
      },
    ],
    lexicon: [
      { phrase: 'credit recognition', note: 'Accurate higher-education term for transferring prior coursework.' },
      { phrase: 'align closely with my current responsibilities', note: 'Polished way to justify studying part-time while employed.' },
      { phrase: 'pro-rata tuition award', note: 'Specific, natural funding term for part-time scholarships.' },
      { phrase: 'Could you clarify whether', note: 'Polite indirect enquiry frame for formal letters.' },
      { phrase: 'an accredited fifteen-credit module', note: 'Adds realistic academic specificity to Bullet 3.' },
      { phrase: 'official transcript and syllabus', note: 'Exact documents admissions offices check for prerequisite waivers.' },
    ],
    avoidTrap:
      'Do not stack direct blunt questions ("Can part-time students get money? When is the deadline?"); vary polite indirect forms ("Could you clarify whether...", "I would be grateful to know whether...").',
  },
  {
    id: 'gt-t1-semi-neighbour',
    register: 'semi-formal',
    registerLabel: 'Semi-Formal',
    purpose: 'Apology & goodwill',
    title: 'Apologising to a Neighbour for Unexpected Weekend Kitchen Repairs',
    scenario:
      'Over the weekend, emergency plumbing work in your kitchen created much more noise than you had warned your next-door neighbour about. Write a letter to your neighbour.',
    bullets: [
      'apologise for the unexpected level of noise and disruption',
      'explain why the work became louder and lasted longer than planned',
      'offer a practical gesture to make up for the inconvenience',
    ],
    plan: {
      salutation: 'Dear Mr. Tanaka,',
      signOff: 'Yours sincerely,',
      toneRule:
        'Warm, respectful, and accountable: polite personal language that avoids stiff corporate phrasing and casual slang alike.',
      bulletMap: [
        'Apologise for continuous drilling on Saturday afternoon and Sunday morning beside his adjoining living room wall.',
        'Simple tap change uncovered a corroded pipe behind plasterboard, needing masonry cutting and a Sunday seal.',
        'Confirm noisy work is over; enclose an Elm Street bakery voucher and offer parcel collection or plant care anytime.',
      ],
    },
    paragraphs: [
      {
        role: 'Opening',
        text: 'Dear Mr. Tanaka, I am writing to apologise sincerely for the excessive noise coming from my kitchen over the weekend, particularly after I had assured you it would be a brief repair.',
        annotations: [
          {
            phrase: 'Dear Mr. Tanaka,',
            tag: 'ta',
            note: 'Uses surname salutation for a known neighbour, setting up "Yours sincerely," at the end.',
          },
          {
            phrase: 'particularly after I had assured you it would be a brief repair',
            tag: 'gra',
            note: 'Past perfect acknowledges the earlier broken promise directly, making the apology feel genuine.',
          },
        ],
      },
      {
        role: 'Bullet 1',
        text: 'I realise how disruptive the continuous drilling must have been across Saturday afternoon and Sunday morning, especially as our kitchen walls adjoin your living room. I am genuinely sorry that your weekend rest was interrupted in that way.',
        annotations: [
          {
            phrase: 'must have been across Saturday afternoon and Sunday morning',
            tag: 'gra',
            note: 'Past modal of deduction ("must have been") shows natural empathy in semi-formal English.',
          },
          {
            phrase: 'especially as our kitchen walls adjoin your living room',
            tag: 'lr',
            note: 'Precise housing verb ("adjoin") grounds the apology in a concrete shared-wall detail.',
          },
        ],
      },
      {
        role: 'Bullet 2',
        text: 'What began as a straightforward tap replacement turned far more complicated once the plumber spotted a corroded pipe leaking behind the plasterboard. To prevent water damage from spreading toward your side of the wall, he had to cut through the masonry and return early Sunday to finish sealing the joint.',
        annotations: [
          {
            phrase: 'What began as a straightforward tap replacement',
            tag: 'gra',
            note: 'A nominal "What..." clause frames the contrast between the original plan and the emergency cleanly.',
          },
          {
            phrase: 'To prevent water damage from spreading toward your side of the wall',
            tag: 'cc',
            note: 'Explains why the plumber could not stop halfway, reassuring the neighbour the work protected his home too.',
          },
        ],
      },
      {
        role: 'Bullet 3',
        text: 'All structural work is now completely finished, so there will be no further hammering. As a small token of apology, I have enclosed a voucher for the bakery on Elm Street, and I would be glad to take in parcels or look after your porch plants whenever you are away.',
        annotations: [
          {
            phrase: 'All structural work is now completely finished',
            tag: 'ta',
            note: 'Reassures the neighbour immediately before presenting the goodwill gesture.',
          },
          {
            phrase: 'As a small token of apology, I have enclosed a voucher',
            tag: 'lr',
            note: 'Natural semi-formal idiom ("token of apology") hits the exact warmth required for a neighbour.',
          },
          {
            phrase: 'take in parcels or look after your porch plants',
            tag: 'ta',
            note: 'Adds an ongoing neighbourly favour alongside the voucher to round out Bullet 3 fully.',
          },
        ],
      },
      {
        role: 'Closing',
        text: 'Thank you again for your patience and understanding. Yours sincerely, Rachel Morales',
        annotations: [
          {
            phrase: 'Thank you again for your patience and understanding.',
            tag: 'cc',
            note: 'Graceful semi-formal closing that reinforces good neighbourly relations.',
          },
          {
            phrase: 'Yours sincerely, Rachel Morales',
            tag: 'ta',
            note: 'Correct sign-off pairing with a named recipient ("Dear Mr. Tanaka,").',
          },
        ],
      },
    ],
    lexicon: [
      { phrase: 'apologise sincerely for', note: 'Direct, natural opening for a semi-formal apology.' },
      { phrase: 'must have been', note: "Empathetic past modal acknowledging someone else's experience." },
      { phrase: 'adjoin your living room', note: 'Exact verb for neighbouring rooms sharing a wall.' },
      { phrase: 'a corroded pipe leaking behind the plasterboard', note: 'Specific, plausible household detail that makes Bullet 2 convincing.' },
      { phrase: 'As a small token of apology', note: 'Warm semi-formal phrase introducing a goodwill gesture.' },
      { phrase: 'take in parcels', note: 'Idiomatic British neighbourly phrasing.' },
    ],
    avoidTrap:
      'Do not write to a neighbour like a lawyer ("Hereby accept my formal regret") or like a teenager ("Sorry dude, my bad"); semi-formal letters blend courtesy with genuine warmth.',
  },
  {
    id: 'gt-t1-semi-mentor',
    register: 'semi-formal',
    registerLabel: 'Semi-Formal',
    purpose: 'Gratitude & update',
    title: 'Thanking a Former Supervisor for a Job Reference',
    scenario:
      'Your former university supervisor wrote a strong reference that helped you secure a new position. Write a letter to thank them.',
    bullets: [
      'share the good news about the job offer and role',
      'explain how their reference specifically helped during the selection process',
      'suggest a way to stay in touch and thank them in person',
    ],
    plan: {
      salutation: 'Dear Dr. Evans,',
      signOff: 'Yours sincerely,',
      toneRule:
        'Warm professional gratitude: appreciative and respectful toward an academic mentor, with natural phrasing and clear structure.',
      bulletMap: [
        'Accepted Junior Data Analyst role at Meridian Health Analytics starting next month, focused on hospital forecasting.',
        'Hiring manager specifically highlighted remarks on cleaning clinical datasets and clear reporting to non-technical teams.',
        'Offer to buy coffee at the courtyard cafe next Friday afternoon and stay in touch once settled.',
      ],
    },
    paragraphs: [
      {
        role: 'Opening',
        text: 'Dear Dr. Evans, I am writing to share some wonderful news and to thank you warmly for acting as my referee during my recent job search.',
        annotations: [
          {
            phrase: 'Dear Dr. Evans,',
            tag: 'ta',
            note: "Respects the former supervisor's academic title while setting a semi-formal register.",
          },
          {
            phrase: 'thank you warmly for acting as my referee',
            tag: 'lr',
            note: 'Uses the exact British English collocation ("acting as my referee") warmly and naturally.',
          },
        ],
      },
      {
        role: 'Bullet 1',
        text: 'Yesterday morning, I accepted an offer to join Meridian Health Analytics as a Junior Data Analyst, starting on the first of next month. The team works on hospital capacity forecasting, which draws directly on the quantitative methods you taught me during my final-year dissertation.',
        annotations: [
          {
            phrase: 'join Meridian Health Analytics as a Junior Data Analyst, starting on the first of next month',
            tag: 'ta',
            note: 'Provides company, job title, and start date to make the news feel authentic.',
          },
          {
            phrase: 'which draws directly on the quantitative methods you taught me',
            tag: 'gra',
            note: "A non-defining relative clause ties the new role gracefully back to the supervisor's mentoring.",
          },
        ],
      },
      {
        role: 'Bullet 2',
        text: 'When the hiring manager called with the offer, she mentioned how persuasive your reference had been. In particular, your comments on my ability to clean messy clinical datasets and explain findings clearly to non-technical audiences convinced the panel that I could contribute straight away.',
        annotations: [
          {
            phrase: 'she mentioned how persuasive your reference had been',
            tag: 'gra',
            note: 'Reported speech with past perfect ("had been") handles the timeline accurately.',
          },
          {
            phrase: 'In particular, your comments on my ability to clean messy clinical datasets',
            tag: 'cc',
            note: 'Moves cleanly from general praise to the specific evidence requested by Bullet 2.',
          },
          {
            phrase: 'convinced the panel that I could contribute straight away',
            tag: 'lr',
            note: 'Natural workplace phrasing showing concrete hiring impact.',
          },
        ],
      },
      {
        role: 'Bullet 3',
        text: 'I would love to thank you properly in person before I start the new role. If you have a free hour near campus next Friday afternoon, could I treat you to coffee at the courtyard cafe? Either way, I hope we can stay in touch as I settle into the position.',
        annotations: [
          {
            phrase: 'If you have a free hour near campus next Friday afternoon, could I treat you to coffee',
            tag: 'gra',
            note: 'A polite conditional invitation gives a specific time and place without pressuring a busy academic.',
          },
          {
            phrase: 'Either way, I hope we can stay in touch as I settle into the position.',
            tag: 'cc',
            note: 'Covers both halves of Bullet 3 (meeting in person + staying in touch) with an easy opt-out.',
          },
        ],
      },
      {
        role: 'Closing',
        text: 'Thank you once again for all your guidance and support. Yours sincerely, Priya Nair',
        annotations: [
          {
            phrase: 'for all your guidance and support',
            tag: 'lr',
            note: 'Warm yet dignified mentor-focused gratitude.',
          },
          {
            phrase: 'Yours sincerely, Priya Nair',
            tag: 'ta',
            note: 'Consistent semi-formal sign-off matching "Dear Dr. Evans,".',
          },
        ],
      },
    ],
    lexicon: [
      { phrase: 'acting as my referee', note: 'Standard, idiomatic phrase for someone who provides a job reference.' },
      { phrase: 'draws directly on', note: 'Elegant verb phrase linking new work to past training.' },
      { phrase: 'how persuasive your reference had been', note: 'Polished way to report positive feedback from a hiring panel.' },
      { phrase: 'explain findings clearly to non-technical audiences', note: 'Authentic workplace competency detail.' },
      { phrase: 'could I treat you to coffee', note: 'Warm, courteous way to offer to pay for a thank-you meet-up.' },
      { phrase: 'as I settle into the position', note: 'Natural phrasal verb for adjusting to a new job.' },
    ],
    avoidTrap:
      'Do not leave Bullet 2 vague ("Your letter really helped me get hired"); name the exact qualities the supervisor praised and how the interview panel reacted.',
  },
  {
    id: 'gt-t1-informal-birthday',
    register: 'informal',
    registerLabel: 'Informal',
    purpose: 'Personal apology',
    title: 'Apologising to a Close Friend for Missing Their Milestone Birthday',
    scenario:
      "You had to miss your close friend's thirtieth birthday dinner at the last minute because of sudden food poisoning. Write a letter to your friend.",
    bullets: [
      'apologise for missing the celebration and say how disappointed you feel',
      'explain what happened on the evening of the dinner',
      'propose a specific plan to celebrate together soon',
    ],
    plan: {
      salutation: 'Hi Maya,',
      signOff: 'Warmly,',
      toneRule:
        'Relaxed, affectionate, and conversational: natural contractions, everyday idioms, and genuine warmth without text-speak abbreviations.',
      bulletMap: [
        'Apologise for missing her 30th; gutted not to raise a glass with the whole gang.',
        'Lunchtime prawn sandwich triggered severe food poisoning by 5 pm; stuck under a blanket all evening.',
        'Propose a Saturday day trip to Brighton with seafront walk and dinner at her favourite Thai place, on me.',
      ],
    },
    paragraphs: [
      {
        role: 'Opening',
        text: "Hi Maya, I'm so sorry I missed your thirtieth birthday dinner on Saturday night, and I hope you still had the brilliant celebration you deserved.",
        annotations: [
          {
            phrase: "Hi Maya, I'm so sorry I missed",
            tag: 'ta',
            note: 'Immediate first-name greeting and natural contraction establish informal register from word one.',
          },
          {
            phrase: 'the brilliant celebration you deserved',
            tag: 'lr',
            note: "Warm, personal phrasing suited to a close friend's milestone birthday.",
          },
        ],
      },
      {
        role: 'Bullet 1',
        text: "I'm honestly gutted not to have been there to raise a glass with you and catch up with the whole gang. After weeks of looking forward to it, staring at your photos the next morning made me wish even more that I'd made it.",
        annotations: [
          {
            phrase: "I'm honestly gutted not to have been there",
            tag: 'lr',
            note: 'Idiomatic informal adjective ("gutted") paired with a perfect infinitive ("not to have been") shows Band 9 range.',
          },
          {
            phrase: "made me wish even more that I'd made it",
            tag: 'gra',
            note: 'Past-unreal "wish + past perfect" expresses regret naturally in conversational style.',
          },
        ],
      },
      {
        role: 'Bullet 2',
        text: "Everything went sideways about two hours before I was meant to set off. I'd grabbed a quick prawn sandwich near the office at lunchtime, and by five o'clock I came down with awful food poisoning. I spent the entire evening shivering under a blanket and couldn't face getting on the bus, let alone sitting through a three-course meal.",
        annotations: [
          {
            phrase: 'Everything went sideways about two hours before',
            tag: 'lr',
            note: 'Natural colloquial expression for plans collapsing unexpectedly.',
          },
          {
            phrase: 'came down with awful food poisoning',
            tag: 'lr',
            note: 'Accurate everyday phrasal verb ("come down with") for falling suddenly ill.',
          },
          {
            phrase: "couldn't face getting on the bus, let alone sitting through a three-course meal",
            tag: 'gra',
            note: 'Uses the emphatic informal structure "let alone" cleanly to convey how unwell the writer was.',
          },
        ],
      },
      {
        role: 'Bullet 3',
        text: "Now that I'm back on my feet, I'd love to make it up to you properly. Are you free next Saturday for a day trip down to Brighton? We could wander along the seafront in the afternoon and have an early dinner at that Thai place you love, completely on me.",
        annotations: [
          {
            phrase: "Now that I'm back on my feet",
            tag: 'cc',
            note: 'Bridges smoothly from the illness explanation to the make-up proposal using a recovery idiom.',
          },
          {
            phrase: 'wander along the seafront in the afternoon and have an early dinner at that Thai place you love, completely on me',
            tag: 'ta',
            note: 'Provides a concrete date, destination, activity, and treat to satisfy Bullet 3 thoroughly.',
          },
        ],
      },
      {
        role: 'Closing',
        text: 'Let me know if that works, and happy belated birthday again! Warmly, Leo',
        annotations: [
          {
            phrase: 'Let me know if that works, and happy belated birthday again!',
            tag: 'cc',
            note: 'Natural friendly wrap-up prompting a quick reply while circling back to the birthday theme.',
          },
          {
            phrase: 'Warmly, Leo',
            tag: 'ta',
            note: 'First-name sign-off matches the close-friend register cleanly.',
          },
        ],
      },
    ],
    lexicon: [
      { phrase: 'honestly gutted', note: 'Natural informal British expression for feeling deeply disappointed.' },
      { phrase: 'went sideways', note: 'Conversational idiom meaning plans suddenly went wrong.' },
      { phrase: 'came down with', note: 'Everyday phrasal verb for catching a sudden illness.' },
      { phrase: 'let alone sitting through', note: 'High-value emphatic connector that sounds effortless in informal writing.' },
      { phrase: 'back on my feet', note: 'Idiomatic phrase for recovering after being ill.' },
      { phrase: 'completely on me', note: "Warm informal way to insist on paying for a friend's meal." },
    ],
    avoidTrap:
      'Do not stiffen up an informal letter with phrases like "I regret to inform you of my absence" or "Yours sincerely", and never use texting slang ("u", "thx", "lol") in IELTS.',
  },
  {
    id: 'gt-t1-informal-petsit',
    register: 'informal',
    registerLabel: 'Informal',
    purpose: 'Personal request',
    title: 'Asking a Close Friend to Look After Your Cat and Houseplants',
    scenario:
      'You have to go away on a five-day work trip next month and want to ask a close friend to look after your cat and houseplants. Write a letter to your friend.',
    bullets: [
      'explain why and when you will be away',
      'describe what looking after your cat and plants involves',
      'offer something in return and suggest meeting beforehand to hand over the keys',
    ],
    plan: {
      salutation: 'Hi Ben,',
      signOff: 'Best,',
      toneRule:
        'Friendly, appreciative, and low-pressure: use contractions and warm everyday phrasing while giving clear, easy care steps.',
      bulletMap: [
        'Five-day trade conference in Edinburgh, Monday 14 to Friday 18 October; cattery booked solid at short notice.',
        'Pop round twice daily for Milo (wet food, water refill, quick feather-wand play) and water balcony ferns on Wednesday.',
        'Stock fridge with snacks, bring Edinburgh shortbread, return the favour anytime; grab Sunday lunch to hand over keys.',
      ],
    },
    paragraphs: [
      {
        role: 'Opening',
        text: "Hi Ben, Hope your week's going well! I'm writing to ask a huge favour next month if your schedule's looking fairly light.",
        annotations: [
          {
            phrase: "Hope your week's going well!",
            tag: 'ta',
            note: 'Opens with warm personal small talk before making a request, just as real friends do.',
          },
          {
            phrase: "ask a huge favour next month if your schedule's looking fairly light",
            tag: 'lr',
            note: 'Polite, relaxed framing softens the request so it never feels demanding.',
          },
        ],
      },
      {
        role: 'Bullet 1',
        text: "My company has just asked me to cover a five-day trade conference in Edinburgh from Monday 14 to Friday 18 October. Because it came up at short notice, the local cattery is already booked solid, and you're the one person Milo actually trusts.",
        annotations: [
          {
            phrase: 'from Monday 14 to Friday 18 October',
            tag: 'ta',
            note: 'Specifies exact trip dates and duration to answer Bullet 1 completely.',
          },
          {
            phrase: 'booked solid, and you\'re the one person Milo actually trusts',
            tag: 'lr',
            note: 'Idiomatic phrase ("booked solid") plus a warm personal touch explains why the writer asked Ben.',
          },
        ],
      },
      {
        role: 'Bullet 2',
        text: "Would you mind popping round twice a day to keep him company? His routine's dead simple: half a tin of wet food at breakfast and dinner, a quick refill of his water bowl, and ten minutes with his feather wand so he doesn't claw the sofa. If you could also give the ferns on the balcony a quick soak on Wednesday, they'll be fine.",
        annotations: [
          {
            phrase: 'Would you mind popping round twice a day',
            tag: 'gra',
            note: 'Polite request with gerund ("mind popping round") fits an informal favour naturally.',
          },
          {
            phrase: "His routine's dead simple:",
            tag: 'cc',
            note: 'Introduces the care checklist concisely with a colon so three tasks read clearly in one sentence.',
          },
          {
            phrase: "give the ferns on the balcony a quick soak on Wednesday, they'll be fine",
            tag: 'ta',
            note: 'Covers the second part of Bullet 2 (houseplants) specifically instead of forgetting them after describing the cat.',
          },
        ],
      },
      {
        role: 'Bullet 3',
        text: "Of course, I'll stock the fridge with your favourite snacks before I leave, bring back proper Edinburgh shortbread, and happily repay the favour next time you head off. Could we grab lunch this Sunday so I can hand over the spare keys?",
        annotations: [
          {
            phrase: 'stock the fridge with your favourite snacks',
            tag: 'lr',
            note: 'Thoughtful, natural phrasing that shows genuine appreciation.',
          },
          {
            phrase: 'repay the favour next time you head off',
            tag: 'lr',
            note: 'Pairs an idiomatic reciprocation phrase with a relaxed phrasal verb ("head off").',
          },
          {
            phrase: 'grab lunch this Sunday so I can hand over the spare keys',
            tag: 'ta',
            note: 'Proposes a clear meet-up time and purpose to cover both parts of Bullet 3.',
          },
        ],
      },
      {
        role: 'Closing',
        text: "No pressure at all if you're busy, just let me know! Best, Sam",
        annotations: [
          {
            phrase: "No pressure at all if you're busy",
            tag: 'cc',
            note: 'Keeps the tone warm and considerate right to the final line.',
          },
          {
            phrase: 'Best, Sam',
            tag: 'ta',
            note: 'Concise informal sign-off matched accurately to "Hi Ben,".',
          },
        ],
      },
    ],
    lexicon: [
      { phrase: 'ask a huge favour', note: 'Natural informal opener for requesting help from a friend.' },
      { phrase: 'at short notice', note: 'Clean idiomatic phrase explaining why standard plans fell through.' },
      { phrase: 'booked solid', note: 'Conversational alternative to "fully reserved".' },
      { phrase: 'popping round twice a day', note: 'Relaxed British phrasal verb for brief home visits.' },
      { phrase: 'repay the favour', note: 'Natural way to offer reciprocal help.' },
      { phrase: "No pressure at all if you're busy", note: 'Keeps a personal favour light and respectful.' },
    ],
    avoidTrap:
      'Watch out for two-part bullets: Bullet 2 asks about BOTH your cat and your houseplants, and Bullet 3 asks for BOTH a thank-you offer and a key hand-over arrangement; missing any half caps Task Achievement.',
  },
]
