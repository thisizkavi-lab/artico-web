import type { Task2EssayModel } from '../types'

// Flagship Band 9 annotated Task 2 essay models (Part B: Essays 6-10).
// Clarity-first IELTS Advantage structure: Question Analysis -> 8-minute outline -> 4 crisp paragraphs.

export const TASK2_ESSAYS_PART_B: Task2EssayModel[] = [
  {
    id: 't2-adv-mega-sports',
    essayType: 'adv-disadv',
    typeLabel: 'Advantages & Disadvantages (Outweigh)',
    theme: 'Sports & Economy',
    title: 'Mega Sporting Events: Public Investment vs. Long-Term Value',
    prompt:
      'Hosting major international sporting events, such as the Olympic Games or the World Cup, requires enormous public investment. Do the advantages for a host country outweigh the disadvantages?',
    analysis: {
      broadTopic: 'International sporting tournaments and public spending',
      microTopic: 'Whether the benefits to a host nation outweigh the enormous public investment required',
      instruction: 'Give a clear qualitative judgement on which side carries greater weight',
      trapIfMisread:
        'Listing pros and cons evenly without stating which side outweighs the other, or discussing the health benefits of playing sport rather than hosting costs.',
    },
    plan: {
      position:
        'For most cities, cost overruns and underused stadiums outweigh short-term tourism and national pride, unless existing venues are reused.',
      body1Idea:
        'Hosting generates short-term hospitality revenue, global visibility, national pride, and faster transport upgrades, though the visitor boost fades quickly.',
      body1Example:
        "Barcelona's 1992 Olympics accelerated waterfront and metro upgrades, yet regular tourists often avoid host cities during the games.",
      body2Idea:
        'Budget overruns create lasting public debt that diverts taxes from vital services, while specialised venues become costly idle stadiums unless existing facilities are reused.',
      body2Example:
        'Athens and Rio de Janeiro left behind sprawling athletic complexes that sat largely empty while taxpayers absorbed the debt.',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: "Staging global sporting tournaments like the Olympics or the FIFA World Cup demands vast sums of taxpayers' money. Although hosting brings a welcome wave of tourism and genuine national pride, the budget overruns and underused stadiums that usually follow outweigh those gains for most cities, unless existing venues are reused.",
        annotations: [
          {
            phrase: 'Staging global sporting tournaments',
            tag: 'lr',
            note: 'Paraphrases "Hosting major international sporting events" naturally with a crisp gerund subject and zero clichés.',
          },
          {
            phrase: 'outweigh those gains for most cities',
            tag: 'tr',
            note: 'States a clear qualitative outweighing verdict in the introduction instead of delaying the stance until the conclusion.',
          },
          {
            phrase: 'unless existing venues are reused',
            tag: 'gra',
            note: 'Adds a concise conditional boundary clause that gives the Band 9 position precision and nuance.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: "Admittedly, staging a global tournament delivers visible commercial and civic benefits. International broadcasts showcase a host nation to audiences worldwide, filling hotels, restaurants, and local shops during the competition and occasionally raising the country's long-term profile as a tourist destination. Hosting can also unite citizens behind a shared sense of pride and accelerate overdue transport projects. Barcelona's 1992 Olympics, for example, helped transform its waterfront and metro system. Even so, most visitor spending peaks for only a few weeks, and regular travellers frequently avoid host cities during the games to escape high prices and crowds.",
        annotations: [
          {
            phrase: 'Admittedly,',
            tag: 'cc',
            note: 'Signals a fair concession to the weaker side right away, preparing the reader for the stronger outweighing argument in Body 2.',
          },
          {
            phrase: 'accelerate overdue transport projects',
            tag: 'lr',
            note: 'Natural, high-precision collocation explaining a tangible civic gain beyond temporary ticket sales.',
          },
          {
            phrase: 'Even so, most visitor spending peaks for only a few weeks',
            tag: 'tr',
            note: 'Evaluates the real limit of the advantages immediately, setting up why they do not outweigh long-term public debt.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: 'For most hosts, however, these temporary advantages are far outweighed by long-term financial strain. Bidding committees routinely underestimate construction and security bills, leaving municipal governments with heavy debt that diverts public funds away from schools, hospitals, and everyday transit. Worse still, specialised arenas built for peak tournament crowds rarely attract enough domestic events once the closing ceremony ends, turning costly landmarks into idle stadiums that still require annual upkeep. Both Athens and Rio de Janeiro left behind sprawling athletic complexes that sat largely empty while taxpayers absorbed the debt. Only cities that already possess major stadiums and transport networks, and reuse them instead of building from scratch, can reliably avoid this fiscal trap.',
        annotations: [
          {
            phrase: 'For most hosts, however, these temporary advantages are far outweighed',
            tag: 'cc',
            note: 'Links back to Body 1 while pivoting decisively into the stronger side of the argument.',
          },
          {
            phrase: 'leaving municipal governments with heavy debt that diverts public funds',
            tag: 'gra',
            note: 'Participial phrase plus defining relative clause packs cause, fiscal impact, and opportunity cost into one clear sentence.',
          },
          {
            phrase: 'idle stadiums that still require annual upkeep',
            tag: 'lr',
            note: 'Clear, idiomatic academic phrasing capturing the ongoing maintenance drain without dramatic exaggeration.',
          },
        ],
      },
      {
        role: 'Conclusion',
        text: 'In short, while mega sporting events can generate brief tourism growth and genuine civic pride, lasting debt and underused facilities outweigh those benefits for most host nations. Unless organisers rely primarily on existing venues, public money yields far greater value when invested directly in essential services.',
        annotations: [
          {
            phrase: 'while mega sporting events can generate brief tourism growth',
            tag: 'gra',
            note: 'Balanced concessive clause recaps Body 1 neatly before landing firmly on the final judgement.',
          },
          {
            phrase: 'public money yields far greater value when invested directly in essential services',
            tag: 'tr',
            note: 'Reaffirms the core thesis on public investment in fresh words without introducing any new arguments.',
          },
        ],
      },
    ],
    lexicon: [
      {
        phrase: 'budget overruns',
        note: 'Actual project costs climbing well above the original approved estimate.',
      },
      {
        phrase: 'accelerate overdue transport projects',
        note: 'Speed up metro, rail, or road upgrades that a city had delayed for years.',
      },
      {
        phrase: 'diverts public funds away from',
        note: 'Natural phrase for explaining opportunity cost in government spending.',
      },
      {
        phrase: 'idle stadiums that still require annual upkeep',
        note: 'Clear way to describe "white-elephant" venues without relying on informal slang.',
      },
      {
        phrase: 'absorbed the debt',
        note: 'Precise financial verb collocation meaning taxpayers ended up paying the shortfall.',
      },
      {
        phrase: 'avoid this fiscal trap',
        note: 'Concise closing reference linking back to recurring cost overruns and debt.',
      },
    ],
  },
  {
    id: 't2-problem-minority-languages',
    essayType: 'problem-solution',
    typeLabel: 'Problem & Solution',
    theme: 'Culture & Globalisation',
    title: 'Endangered Minority Languages: Cultural Loss and Practical Preservation',
    prompt:
      'Every year, dozens of minority languages disappear as global languages dominate business, media, and higher education. What problems does this loss cause, and what practical measures can governments and communities take to protect endangered languages?',
    analysis: {
      broadTopic: 'Endangered languages and linguistic globalisation',
      microTopic: 'The concrete harms caused by language loss and practical protection steps for governments and communities',
      instruction: 'Explain the problems clearly and propose realistic, actionable measures',
      trapIfMisread:
        'Debating whether learning English is good or bad, or offering vague wishes such as "people should respect their culture" without naming actors and mechanisms.',
    },
    plan: {
      position:
        'Losing minority tongues destroys irreplaceable oral knowledge and fractures family ties, yet bilingual primary immersion and community digital media can keep them alive.',
      body1Idea:
        'Language loss erases oral ecological and historical knowledge that dominant tongues cannot fully translate, and creates an intergenerational disconnect within families.',
      body1Example:
        'Vocabulary for native medicinal plants and seasonal weather vanishes with elders, while grandparents and grandchildren struggle to share humour or family stories.',
      body2Idea:
        'Education ministries should fund bilingual primary immersion schools, while cultural councils and local speakers finance youth-focused digital media and podcasts.',
      body2Example:
        'Bilingual immersion revived Welsh and Maori speaker numbers, and local podcasts turn heritage languages into everyday teenage entertainment.',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'As international languages take over commerce, entertainment, and universities, smaller regional and indigenous tongues are vanishing at an alarming rate. This erosion destroys irreplaceable local knowledge and widens gaps within families, yet governments and communities can slow it through bilingual primary immersion and well-funded local digital media.',
        annotations: [
          {
            phrase: 'As international languages take over commerce, entertainment, and universities',
            tag: 'gra',
            note: 'Adverbial clause paraphrases the prompt smoothly with parallel nouns and natural phrasing.',
          },
          {
            phrase: 'destroys irreplaceable local knowledge and widens gaps within families',
            tag: 'tr',
            note: 'Previews the exact two problems that will be developed in Body 1.',
          },
          {
            phrase: 'through bilingual primary immersion and well-funded local digital media',
            tag: 'tr',
            note: 'Previews the exact two practical measures developed in Body 2, addressing both prompt questions upfront.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: "The disappearance of a minority language creates two lasting harms for its speakers and wider society. First, many endangered tongues survive mainly in oral form and encode centuries of ecological and historical knowledge that global languages rarely capture in full. When these languages die out, communities lose precise vocabulary describing native medicinal plants, seasonal weather shifts, and local history passed down through elders' stories. Second, language shift opens an intergenerational divide inside households. When children speak only a dominant language at school while grandparents remain fluent mainly in the heritage tongue, everyday humour, affection, and family memory become far harder to share.",
        annotations: [
          {
            phrase: 'encode centuries of ecological and historical knowledge',
            tag: 'lr',
            note: 'Precise verb collocation showing that a language carries practical information, not just abstract sentiment.',
          },
          {
            phrase: 'When these languages die out, communities lose precise vocabulary',
            tag: 'gra',
            note: 'Clear cause-and-effect sentence grounding an abstract harm in concrete examples of plants, weather, and oral history.',
          },
          {
            phrase: 'Second, language shift opens an intergenerational divide inside households.',
            tag: 'cc',
            note: 'Clean internal signposting separates the second distinct problem and keeps paragraph flow effortless.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: 'Protecting vulnerable languages requires practical action from both governments and local speakers. To begin with, education ministries should fund bilingual primary immersion schools in regions where heritage tongues are declining. Teaching core subjects alongside a minority language in early childhood builds effortless fluency without holding pupils back from mastering global languages later, a model that has revived Welsh and Maori speaker numbers. At the same time, cultural councils and community groups should finance youth-focused digital media, including local podcasts and short videos. Bringing an endangered language into everyday entertainment gives teenagers social prestige and regular exposure, turning preservation from a classroom chore into a living habit.',
        annotations: [
          {
            phrase: 'education ministries should fund bilingual primary immersion schools',
            tag: 'tr',
            note: 'Uses Actor + Action clearly instead of vague advice such as "governments should protect languages."',
          },
          {
            phrase: 'a model that has revived Welsh and Maori speaker numbers',
            tag: 'gra',
            note: 'Appositive noun phrase weaves a real-world example seamlessly into the explanation.',
          },
          {
            phrase: 'turning preservation from a classroom chore into a living habit',
            tag: 'lr',
            note: 'Sharp, natural phrasing capturing the exact behavioural mechanism behind community-led digital media.',
          },
        ],
      },
      {
        role: 'Conclusion',
        text: 'In summary, losing minority languages strips humanity of unique oral knowledge and weakens bonds between older and younger relatives. By combining state-supported bilingual primary schooling with community-led digital media, societies can preserve linguistic diversity alongside global economic opportunity.',
        annotations: [
          {
            phrase: 'In summary, losing minority languages strips humanity of unique oral knowledge',
            tag: 'cc',
            note: 'Concise closing transition brings Body 1 back into view using fresh wording.',
          },
          {
            phrase: 'preserve linguistic diversity alongside global economic opportunity',
            tag: 'tr',
            note: 'Ends with a realistic synthesis showing that heritage languages and global careers need not conflict.',
          },
        ],
      },
    ],
    lexicon: [
      {
        phrase: 'encode centuries of ecological and historical knowledge',
        note: 'High-precision collocation for how oral languages store environmental and cultural memory.',
      },
      {
        phrase: 'intergenerational divide',
        note: 'Compact academic term for a communication or cultural gap between grandparents, parents, and children.',
      },
      {
        phrase: 'bilingual primary immersion schools',
        note: 'Specific education policy where young pupils learn regular subjects in two languages.',
      },
      {
        phrase: 'without holding pupils back from',
        note: 'Natural phrase for addressing the fear that heritage schooling might hurt career prospects.',
      },
      {
        phrase: 'social prestige and regular exposure',
        note: 'Two key ingredients needed for teenagers to adopt an endangered language willingly.',
      },
      {
        phrase: 'linguistic diversity',
        note: 'Accurate umbrella phrase for the range of languages spoken across a country or the world.',
      },
    ],
  },
  {
    id: 't2-problem-urban-loneliness',
    essayType: 'problem-solution',
    typeLabel: 'Problem & Solution',
    theme: 'Society & Cities',
    title: 'Urban Loneliness Among Young Adults: Root Causes and Civic Remedies',
    prompt:
      'Despite living in crowded cities and staying connected online, many young adults report feeling increasingly lonely. What are the main causes of this trend, and how can it be addressed?',
    analysis: {
      broadTopic: 'Urban living, digital communication, and social isolation',
      microTopic: 'Why young adults in dense, online-connected cities still feel lonely, and practical ways to reduce that isolation',
      instruction: 'Identify the main causes and propose workable solutions',
      trapIfMisread:
        'Blaming smartphones alone while ignoring housing and work pressures, or suggesting unrealistic fixes like banning social media.',
    },
    plan: {
      position:
        'Urban loneliness among young adults stems from long commutes, transient rental housing, and passive scrolling, and can be tackled through municipal third places and predictable working hours.',
      body1Idea:
        'Long commutes drain evening energy, short-term leases prevent neighbourhood roots, and tired workers default to passive scrolling that replaces face-to-face routines.',
      body1Example:
        'Moving flats every year or two keeps neighbours as strangers, while watching curated clips mimics social contact without real conversation.',
      body2Idea:
        'City councils should fund low-cost neighbourhood third places, while employers guarantee predictable working hours and curb after-hours messages.',
      body2Example:
        'Extended-hours libraries, public sports courts, and community kitchens host free weekly classes, while reliable evenings let staff join choirs or sports leagues.',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'Although young adults in dense cities are surrounded by people and constant messaging apps, chronic loneliness has become remarkably common among them. This isolation stems largely from exhausting commutes, transient rental housing, and passive screen habits, yet city councils and employers can counter it by funding affordable neighbourhood spaces and protecting predictable off-work hours.',
        annotations: [
          {
            phrase: 'Although young adults in dense cities are surrounded by people',
            tag: 'gra',
            note: 'Concessive clause frames the prompt paradox cleanly without copying "crowded cities."',
          },
          {
            phrase: 'exhausting commutes, transient rental housing, and passive screen habits',
            tag: 'tr',
            note: 'Summarises all three concrete causes from Body 1 in a crisp parallel list.',
          },
          {
            phrase: 'funding affordable neighbourhood spaces and protecting predictable off-work hours',
            tag: 'tr',
            note: 'Previews both practical solutions upfront so the essay structure is transparent from paragraph one.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: "Three everyday pressures of city life erode young adults' social ties. Steep city rents push many early-career workers into distant suburbs and short-term leases. Spending hours commuting leaves little energy for evening plans, while moving flats every year or two prevents casual neighbours from becoming dependable friends. Exhausted after long shifts, many young residents default to passively scrolling through social feeds instead of joining local clubs or meeting peers in person. Because curated clips offer a brief illusion of company without genuine conversation, passive online habits quietly displace the repeated face-to-face routines on which lasting friendships depend.",
        annotations: [
          {
            phrase: "Three everyday pressures of city life erode young adults' social ties.",
            tag: 'cc',
            note: 'Overarching topic sentence unifies all three causes inside one focused paragraph frame.',
          },
          {
            phrase: 'prevents casual neighbours from becoming dependable friends',
            tag: 'lr',
            note: 'Clear, natural phrasing showing exactly why transient rental housing blocks deep relationships.',
          },
          {
            phrase: 'quietly displace the repeated face-to-face routines on which lasting friendships depend',
            tag: 'gra',
            note: 'Formal preposition + relative pronoun ("on which") handled effortlessly to close the causal chain.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: 'Reversing this trend requires targeted action from both municipal governments and employers. First, city councils should fund low-cost neighbourhood third places, such as extended-hours libraries, public sports courts, and community kitchens, where young adults can gather without paying steep café prices. Running free weekly classes or drop-in leagues in these venues lowers the barrier to meeting strangers and turns brief encounters into familiar circles. Second, employers can support social health by guaranteeing predictable working hours and curbing late-night work messages. When young staff know their evenings are reliably free, they can commit to sports teams, choirs, or regular dinners rather than cancelling plans.',
        annotations: [
          {
            phrase: 'low-cost neighbourhood third places',
            tag: 'lr',
            note: 'Exact urban-sociology term made immediately clear through everyday examples like libraries and sports courts.',
          },
          {
            phrase: 'lowers the barrier to meeting strangers and turns brief encounters into familiar circles',
            tag: 'tr',
            note: 'Explains the mechanism clearly: repeated, low-cost contact is what actually builds friendships.',
          },
          {
            phrase: 'When young staff know their evenings are reliably free',
            tag: 'gra',
            note: 'Conditional time clause connects employer scheduling rules directly to consistent social commitment.',
          },
        ],
      },
      {
        role: 'Conclusion',
        text: 'Overall, urban loneliness among young adults arises less from a shortage of people than from long commutes, short-term housing, and passive digital routines. Investing in welcoming neighbourhood spaces and enforcing predictable working schedules offer practical ways to rebuild everyday human connection.',
        annotations: [
          {
            phrase: 'arises less from a shortage of people than from long commutes',
            tag: 'gra',
            note: 'Comparative "less from X than from Y" structure synthesises the causes without repeating the introduction verbatim.',
          },
          {
            phrase: 'Investing in welcoming neighbourhood spaces and enforcing predictable working schedules',
            tag: 'cc',
            note: 'Parallel gerund phrases pull both Body 2 actors and solutions cleanly into the final sentence.',
          },
        ],
      },
    ],
    lexicon: [
      {
        phrase: 'transient rental housing',
        note: 'Short-term leases that force tenants to relocate frequently and disrupt local ties.',
      },
      {
        phrase: 'erode social ties',
        note: 'Natural verb collocation for gradually weakening friendships and community links.',
      },
      {
        phrase: 'illusion of company',
        note: 'Concise phrase capturing why passive social-media viewing fails to satisfy real human need.',
      },
      {
        phrase: 'neighbourhood third places',
        note: 'Shared social spaces beyond home and work where residents meet casually at low or no cost.',
      },
      {
        phrase: 'curbing late-night work messages',
        note: 'Specific, realistic workplace action rather than vague talk of "work-life balance."',
      },
      {
        phrase: 'reliably free',
        note: 'Simple, exact adverb-adjective pair showing why predictability matters for regular social commitments.',
      },
    ],
  },
  {
    id: 't2-twopart-retirement-age',
    essayType: 'two-part',
    typeLabel: 'Two-Part Direct Question',
    theme: 'Demographics & Work',
    title: 'Raising the Official Retirement Age: Fiscal Drivers and Mixed Impact',
    prompt:
      'In many countries, governments are gradually raising the official retirement age. Why is this happening, and do you think it is a positive or negative development?',
    analysis: {
      broadTopic: 'Ageing populations and national pension reform',
      microTopic: 'Why governments delay pension eligibility and whether that shift is positive or negative overall',
      instruction: 'Answer BOTH direct questions fully with an explicit evaluation on question two',
      trapIfMisread:
        'Spending almost the whole essay explaining ageing populations and adding only a single vague sentence on whether the trend is positive or negative.',
    },
    plan: {
      position:
        'Governments raise retirement ages to offset longer lifespans and shrinking workforces; this is positive for healthy desk professionals seeking purpose, yet negative for manual workers unless paired with flexible phased retirement.',
      body1Idea:
        'Q1 (Why): Rising life expectancy stretches pension payouts over decades, while falling birth rates shrink the ratio of working-age taxpayers to pensioners.',
      body1Example:
        'Payroll-funded national pension schemes in Europe and East Asia face deficits unless citizens contribute longer and draw benefits later.',
      body2Idea:
        'Q2 (Evaluation): Healthy office professionals often gain purpose and extra savings from later retirement, whereas manual workers face physical strain unless governments allow phased retirement or earlier access.',
      body2Example:
        'Teachers and consultants can often work comfortably into their late sixties, unlike builders, nurses, and warehouse staff doing heavy physical shifts.',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'Across many countries, governments are steadily pushing back the age at which citizens qualify for a state pension. This shift is driven by rising life expectancy and shrinking workforces, and while it benefits healthy desk professionals who value continued purpose, it harms manual workers unless paired with flexible phased retirement.',
        annotations: [
          {
            phrase: 'pushing back the age at which citizens qualify for a state pension',
            tag: 'lr',
            note: 'Natural phrasal verb plus precise policy vocabulary paraphrases "raising the official retirement age."',
          },
          {
            phrase: 'driven by rising life expectancy and shrinking workforces',
            tag: 'tr',
            note: 'Directly answers Question 1 ("Why is this happening?") in the thesis sentence.',
          },
          {
            phrase: 'unless paired with flexible phased retirement',
            tag: 'tr',
            note: 'Directly answers Question 2 with a clear, conditional judgement rather than vague fence-sitting.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: 'The primary reason behind this policy is mounting demographic pressure on public pension budgets. Advances in healthcare, nutrition, and living standards mean citizens now live far longer after retiring than when state pension schemes were originally designed, obliging governments to fund payouts for decades rather than a few years. At the same time, falling birth rates have steadily narrowed the ratio of working-age taxpayers to pensioners. Because most national systems rely on current payroll taxes to support existing retirees, treasuries face severe shortfalls unless citizens contribute for more years and draw benefits later, as seen in recent reforms across Europe and East Asia.',
        annotations: [
          {
            phrase: 'The primary reason behind this policy is mounting demographic pressure',
            tag: 'cc',
            note: 'Marks clearly that Body 1 is dedicated to answering Question 1 (fiscal and demographic causes).',
          },
          {
            phrase: 'obliging governments to fund payouts for decades rather than a few years',
            tag: 'gra',
            note: 'Participial result clause explains the budgetary effect concisely within the same sentence.',
          },
          {
            phrase: 'narrowed the ratio of working-age taxpayers to pensioners',
            tag: 'lr',
            note: 'Exact demographic and economic phrasing that explains pension strain without needing invented numbers.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: "Whether this trend is positive or negative depends largely on the physical demands of a person's occupation. For teachers, consultants, and other desk-based professionals who remain in good health, working into their late sixties can be genuinely positive, preserving daily structure, mental engagement, and extra savings. For builders, nurses, and warehouse staff whose jobs strain joints and backs over decades, however, a blanket delay is deeply negative and risks ill health or involuntary unemployment. Raising the standard threshold is therefore justifiable only when governments combine it with flexible phased retirement, offering lighter part-time schedules or earlier access for strenuous manual roles.",
        annotations: [
          {
            phrase: 'Whether this trend is positive or negative depends largely on',
            tag: 'tr',
            note: 'Opens Body 2 by confronting Question 2 head-on with a clear principle for evaluating the policy.',
          },
          {
            phrase: 'a blanket delay is deeply negative and risks ill health',
            tag: 'lr',
            note: 'Sharp collocation ("blanket delay") contrasts uniform rules with unequal physical realities.',
          },
          {
            phrase: 'only when governments combine it with flexible phased retirement',
            tag: 'gra',
            note: 'Restrictive conditional clause specifies the exact safeguard required to make later retirement fair.',
          },
        ],
      },
      {
        role: 'Conclusion',
        text: 'In short, longer lifespans and a smaller taxpayer base explain why governments are lifting retirement ages. While extended careers can benefit healthy desk professionals, the shift remains harmful for manual workers unless supported by flexible, phased pathways out of full-time labour.',
        annotations: [
          {
            phrase: 'longer lifespans and a smaller taxpayer base explain why',
            tag: 'cc',
            note: 'Recaps Question 1 smoothly in fresh words without copying Body 1 phrases.',
          },
          {
            phrase: 'the shift remains harmful for manual workers unless supported by flexible, phased pathways',
            tag: 'tr',
            note: 'Maintains complete consistency with the conditional judgement announced in the introduction.',
          },
        ],
      },
    ],
    lexicon: [
      {
        phrase: 'mounting demographic pressure',
        note: 'Natural collocation for growing strain caused by population ageing and low birth rates.',
      },
      {
        phrase: 'ratio of working-age taxpayers to pensioners',
        note: 'Exact economic expression for the dependency balance behind state pensions.',
      },
      {
        phrase: 'severe shortfalls',
        note: 'Clear financial term for gaps between tax revenue collected and pension payouts owed.',
      },
      {
        phrase: 'a blanket delay',
        note: 'Single rule applied uniformly to every worker regardless of health or physical job demands.',
      },
      {
        phrase: 'flexible phased retirement',
        note: 'Gradual reduction in working hours or physical duties before full retirement begins.',
      },
      {
        phrase: 'strenuous manual roles',
        note: 'Precise, formal description of physically demanding jobs such as construction or nursing.',
      },
    ],
  },
  {
    id: 't2-twopart-celebrity-youth',
    essayType: 'two-part',
    typeLabel: 'Two-Part Direct Question',
    theme: 'Media & Influence',
    title: 'Celebrities, Online Creators, and Teenagers: Sources of Sway and Impact',
    prompt:
      'Young people today are strongly influenced by celebrities and online creators when choosing what to buy and how to live. Why do public figures hold such sway over teenagers, and what impact does this have on them?',
    analysis: {
      broadTopic: 'Celebrity culture, digital creators, and adolescent behaviour',
      microTopic: 'Why celebrities and online creators shape teenagers so strongly, and what real-world impact that influence produces',
      instruction: 'Explain the causes of their influence (Q1) and evaluate the impact on teenagers (Q2)',
      trapIfMisread:
        'Writing only about whether social media is bad for teenagers, or describing negative impacts without first explaining why public figures hold such sway.',
    },
    plan: {
      position:
        "Public figures hold sway through algorithmic daily parasocial familiarity and teenagers' desire for peer belonging, producing a largely negative impact of impulsive spending and distorted expectations despite occasional positive examples.",
      body1Idea:
        'Q1 (Why): Daily algorithm-fed personal clips build one-sided intimacy that disguises paid promotion, while copying popular creators helps teenagers signal taste and fit in.',
      body1Example:
        "Casual bedroom vlogs make sponsored endorsements feel like advice from an older friend, and wearing a streamer's trainers earns fast peer approval.",
      body2Idea:
        'Q2 (Impact): Commercial links fuel impulsive spending and filtered lifestyles distort body and career expectations, though a minority of creators encourage healthy habits.',
      body2Example:
        'Limited-edition drops strain family budgets and edited luxury trips erode self-esteem, whereas some athletes and book creators inspire running or reading.',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: "Celebrities and digital creators exert strong influence over teenagers' purchasing choices and lifestyle habits. Public figures hold such sway because social algorithms build daily one-sided familiarity while adolescents seek peer acceptance, and the overall impact leans negative by encouraging impulsive spending and unrealistic standards, despite occasional constructive exceptions.",
        annotations: [
          {
            phrase: 'purchasing choices and lifestyle habits',
            tag: 'lr',
            note: 'Concise academic paraphrase of "choosing what to buy and how to live."',
          },
          {
            phrase: 'social algorithms build daily one-sided familiarity while adolescents seek peer acceptance',
            tag: 'tr',
            note: 'Answers Question 1 directly by previewing both psychological and technological causes.',
          },
          {
            phrase: 'the overall impact leans negative by encouraging impulsive spending and unrealistic standards',
            tag: 'tr',
            note: 'Answers Question 2 directly with an explicit evaluation instead of leaving the verdict vague.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: "Two reinforcing forces explain why public figures carry such weight with teenagers. First, recommendation algorithms serve creators' vlogs and livestreams onto adolescents' screens every day. Because influencers film casual updates from their bedrooms and kitchens, viewers develop a parasocial familiarity that makes sponsored endorsements feel like trusted advice from an older friend rather than paid advertising. Second, adolescence is a period when fitting into a peer group matters deeply. Buying the trainers, skincare, or hoodies popularised by a widely followed streamer gives teenagers a fast way to signal shared taste and gain approval among classmates.",
        annotations: [
          {
            phrase: 'Two reinforcing forces explain why public figures carry such weight',
            tag: 'cc',
            note: 'Clear topic sentence focuses Body 1 strictly on Question 1 and previews two linked causes.',
          },
          {
            phrase: 'develop a parasocial familiarity that makes sponsored endorsements feel like trusted advice',
            tag: 'lr',
            note: 'Accurate media-psychology concept explained naturally through concrete everyday detail.',
          },
          {
            phrase: 'signal shared taste and gain approval among classmates',
            tag: 'tr',
            note: 'Connects product imitation directly to adolescent peer belonging, fully explaining the second driver.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: "In practice, this influence often places unhealthy financial and psychological pressure on young audiences. Limited-edition launches and one-click shopping links encourage impulsive consumption that strains family budgets and ties self-worth to owning the latest trend. Equally troubling is the constant stream of filtered photos and curated luxury trips, which can distort teenagers' body image and make steady, ordinary effort seem inadequate. Admittedly, public figures can occasionally have a constructive effect, as when popular athletes inspire teenagers to join running clubs or book creators renew enthusiasm for reading. Even so, commercial sponsorships ensure that consumer pressure dominates most youth feeds.",
        annotations: [
          {
            phrase: 'encourage impulsive consumption that strains family budgets',
            tag: 'lr',
            note: 'Specific consumer-behaviour phrasing showing real household consequences rather than abstract complaints.',
          },
          {
            phrase: 'Equally troubling is the constant stream of filtered photos',
            tag: 'gra',
            note: 'Adjective-fronted inversion adds natural emphasis and sentence variety without sounding artificial.',
          },
          {
            phrase: 'Admittedly, public figures can occasionally have a constructive effect',
            tag: 'cc',
            note: 'Balanced concession acknowledges genuine exceptions before re-establishing the dominant negative impact.',
          },
        ],
      },
      {
        role: 'Conclusion',
        text: 'To sum up, celebrities and online creators hold sway over teenagers because algorithmic familiarity merges with the adolescent desire to belong. Although a minority of role models promote healthy pastimes, their net impact remains largely negative, normalising impulsive spending and unattainable ideals of appearance and wealth.',
        annotations: [
          {
            phrase: 'because algorithmic familiarity merges with the adolescent desire to belong',
            tag: 'tr',
            note: 'Synthesises both Question 1 causes concisely in fresh wording.',
          },
          {
            phrase: 'their net impact remains largely negative, normalising impulsive spending',
            tag: 'gra',
            note: 'Participial closing clause delivers the final Question 2 evaluation smoothly and memorably.',
          },
        ],
      },
    ],
    lexicon: [
      {
        phrase: 'parasocial familiarity',
        note: 'One-sided sense of personal closeness that audiences feel toward public figures they watch daily.',
      },
      {
        phrase: 'sponsored endorsements',
        note: "Paid product promotions woven into a creator's regular posts or videos.",
      },
      {
        phrase: 'signal shared taste',
        note: 'Natural phrase for using brands or trends to show belonging inside a peer group.',
      },
      {
        phrase: 'impulsive consumption',
        note: 'Buying items on the spur of the moment rather than out of genuine need.',
      },
      {
        phrase: 'curated luxury trips',
        note: 'Carefully staged travel content designed to look effortless and aspirational online.',
      },
      {
        phrase: 'unattainable ideals of appearance and wealth',
        note: 'Exact phrase summarising unrealistic body and lifestyle benchmarks promoted on social feeds.',
      },
    ],
  },
]
