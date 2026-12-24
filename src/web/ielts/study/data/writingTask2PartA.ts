import type { Task2EssayModel } from '../types'

export const TASK2_ESSAYS_PART_A: Task2EssayModel[] = [
  {
    id: 't2-opinion-ai-schools',
    essayType: 'opinion',
    typeLabel: 'Opinion (Agree / Disagree)',
    theme: 'Technology & Education',
    title: 'Restricting AI Tools in Secondary Schools',
    prompt:
      'Many secondary schools now allow students to use artificial intelligence tools for homework and essay drafting. Some people argue that this prepares young people for modern workplaces, while others believe it stops them from learning how to think independently. To what extent do you agree or disagree that schools should restrict these tools?',
    analysis: {
      broadTopic: 'Artificial intelligence in secondary education',
      microTopic: 'Permitting versus restricting AI tools for teenage homework and essay drafting',
      instruction:
        'State clearly to what extent you agree or disagree that schools should restrict these tools, and defend that stance consistently.',
      trapIfMisread:
        'Writing a generic pros-and-cons overview of artificial intelligence, or advocating a blanket ban on all school technology rather than focusing on homework and essay drafting.',
    },
    plan: {
      position:
        'Largely agree that schools should restrict unsupervised AI drafting on homework while teaching guided verification skills inside the classroom.',
      body1Idea:
        'Unrestricted essay drafting shortcuts the mental struggle through which adolescents build analytical reasoning.',
      body1Example:
        'A sixteen-year-old who uses a chatbot to write a history essay on an economic recession misses the practice of weighing evidence and structuring arguments.',
      body2Idea:
        'Supervised classroom auditing prepares teenagers for future workplaces far better than open-ended homework access.',
      body2Example:
        'Guided lessons where pupils inspect flawed machine-generated summaries, verify references, and repair logical gaps build real digital judgement.',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'Allowing teenagers to rely on generative software for take-home essays has divided educators over whether the practice builds career readiness or erodes independent reasoning. I largely agree that secondary schools should restrict these tools for homework and drafting, while still teaching supervised verification skills inside the classroom.',
        annotations: [
          {
            phrase: 'erodes independent reasoning',
            tag: 'lr',
            note: 'Precise verb-noun collocation paraphrasing "stops them from learning how to think independently" without awkward repetition.',
          },
          {
            phrase:
              'I largely agree that secondary schools should restrict these tools for homework and drafting, while still teaching supervised verification skills inside the classroom.',
            tag: 'tr',
            note: 'Directly answers "to what extent" in the second sentence, establishing a clear, nuanced thesis upfront.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: 'The strongest case for restriction is that writing from scratch is how adolescents learn to think clearly. Weighing evidence, testing whether a claim holds up, and ordering ideas into a coherent sequence all demand sustained mental effort. When a chatbot produces a polished draft in seconds, pupils skip that productive struggle and slip into passive proofreading. For instance, a sixteen-year-old asked to evaluate the causes of an economic recession develops little analytical judgement if software supplies every argument and topic sentence. Over several years, such dependence leaves students fluent at home yet noticeably hesitant whenever they must defend an idea in an unassisted exam or seminar.',
        annotations: [
          {
            phrase:
              'The strongest case for restriction is that writing from scratch is how adolescents learn to think clearly.',
            tag: 'cc',
            note: 'Crisp topic sentence stating the core argument immediately without mechanical textbook linkers.',
          },
          {
            phrase:
              'Weighing evidence, testing whether a claim holds up, and ordering ideas into a coherent sequence all demand sustained mental effort.',
            tag: 'gra',
            note: 'Parallel gerund phrases serving as a compound subject create compact, natural academic complexity.',
          },
          {
            phrase:
              'a sixteen-year-old asked to evaluate the causes of an economic recession',
            tag: 'tr',
            note: 'Concrete, realistic classroom example showing exactly how outsourcing drafts weakens independent thought.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: 'Admittedly, familiarity with automated tools matters across most professions, so a total ban on classroom technology would be shortsighted. Yet real workplace competence rarely comes from outsourcing basic assignments; it depends on knowing enough to spot when automated output is shallow, biased, or factually wrong. Schools therefore serve pupils best by keeping independent homework AI-free while running guided lessons in which teenagers audit flawed machine-generated summaries, verify references, and repair weak reasoning. Mastering core writing first gives young people the discernment needed to direct software responsibly once they enter university or employment.',
        annotations: [
          {
            phrase:
              'Admittedly, familiarity with automated tools matters across most professions, so a total ban on classroom technology would be shortsighted.',
            tag: 'cc',
            note: 'Concise concession-and-pivot move addressing the opposing workplace argument without undermining the main thesis.',
          },
          {
            phrase:
              'running guided lessons in which teenagers audit flawed machine-generated summaries, verify references, and repair weak reasoning',
            tag: 'tr',
            note: 'Translates "supervised verification skills" into specific classroom activities that genuinely prepare students for work.',
          },
          {
            phrase: 'the discernment needed to direct software responsibly',
            tag: 'lr',
            note: 'Natural high-band vocabulary showing precision ("discernment", "direct software") instead of vague technology buzzwords.',
          },
        ],
      },
      {
        role: 'Conclusion',
        text: 'In short, secondary schools should strictly curb unsupervised AI drafting so that adolescents genuinely develop the independent thinking employers value. Paired with structured classroom lessons on verifying automated work, clear boundaries safeguard foundational learning without leaving graduates unprepared for future careers.',
        annotations: [
          {
            phrase: 'In short, secondary schools should strictly curb unsupervised AI drafting',
            tag: 'cc',
            note: 'Clean concluding signal that restates the thesis in fresh wording rather than copying the introduction.',
          },
          {
            phrase:
              'Paired with structured classroom lessons on verifying automated work, clear boundaries safeguard foundational learning',
            tag: 'gra',
            note: 'Past-participle opening phrase neatly synthesises both body arguments with zero new ideas added.',
          },
        ],
      },
    ],
    lexicon: [
      {
        phrase: 'erode independent reasoning',
        note: 'Precise alternative to "harm thinking skills" when writing about overreliance on automation.',
      },
      {
        phrase: 'sustained mental effort',
        note: 'Natural academic collocation describing prolonged cognitive focus on difficult work.',
      },
      {
        phrase: 'productive struggle',
        note: 'Authentic education term for the constructive difficulty that builds genuine mastery.',
      },
      {
        phrase: 'analytical judgement',
        note: 'Exact noun phrase for the ability to weigh evidence and test whether claims hold up.',
      },
      {
        phrase: 'a total ban',
        note: 'Crisp policy collocation meaning an across-the-board prohibition with no exceptions.',
      },
      {
        phrase: 'safeguard foundational learning',
        note: 'Clean verb-noun pairing meaning to protect core literacy and thinking habits.',
      },
    ],
  },
  {
    id: 't2-opinion-sugar-tax',
    essayType: 'opinion',
    typeLabel: 'Opinion (Agree / Disagree)',
    theme: 'Public Health & Policy',
    title: 'Taxing Sugary Drinks and Ultra-Processed Foods to Fund Healthcare',
    prompt:
      'Governments should impose high taxes on sugary drinks and ultra-processed foods and use the revenue to fund public healthcare. To what extent do you agree or disagree?',
    analysis: {
      broadTopic: 'Public health taxation and healthcare financing',
      microTopic:
        'Heavy levies on sugary drinks and ultra-processed foods dedicated to public health services',
      instruction:
        'Take a clear stance on the extent of your agreement or disagreement, addressing both the tax itself and directing the proceeds into public healthcare.',
      trapIfMisread:
        'Discussing only whether sugar taxes lower obesity while overlooking the second requirement about using the revenue to fund public healthcare.',
    },
    plan: {
      position:
        'Strongly agree: well-designed levies nudge both shoppers and manufacturers toward healthier food while generating ring-fenced funds for preventive healthcare.',
      body1Idea:
        'Steep levies alter everyday purchasing choices and, even more importantly, pressure food companies to reformulate recipes.',
      body1Example:
        'After Britain introduced a tiered soft drinks levy, major beverage makers cut sugar levels in flagship products to avoid the highest tax band.',
      body2Idea:
        'Dedicating tax proceeds to public healthcare offsets fairness worries for low-income families and lowers long-term hospital costs.',
      body2Example:
        'Ring-fencing revenue for public clinics, early diabetes screenings, and community nutrition programmes returns direct health value to households most affected by diet-related disease.',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'Rising rates of obesity and diet-related illness have led many policymakers to propose steep taxes on sweetened beverages and heavily processed snacks, with the proceeds directed into public health systems. I strongly agree with this measure because well-designed levies reshape both consumer choices and corporate recipes while financing vital preventive care.',
        annotations: [
          {
            phrase: 'sweetened beverages and heavily processed snacks',
            tag: 'lr',
            note: 'Natural, accurate paraphrase of "sugary drinks and ultra-processed foods" that avoids lifting prompt wording verbatim.',
          },
          {
            phrase:
              'I strongly agree with this measure because well-designed levies reshape both consumer choices and corporate recipes while financing vital preventive care.',
            tag: 'tr',
            note: 'States an unmistakable extent of agreement and previews both parts of the prompt: the tax mechanism and healthcare funding.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: 'First, substantial taxes alter the food environment far more effectively than public awareness campaigns alone. Because sweetened drinks and packaged snacks are often cheaper per calorie than whole foods, price signals heavily influence everyday supermarket habits. A clear levy encourages shoppers to switch to water or less processed options, yet an even larger benefit occurs upstream on the factory floor. When Britain introduced a tiered soft drinks levy, several major beverage makers quickly reduced the sugar content of their flagship products to stay below the highest tax threshold. In this way, taxation improves population nutrition even among consumers who rarely read ingredient labels.',
        annotations: [
          {
            phrase:
              'First, substantial taxes alter the food environment far more effectively than public awareness campaigns alone.',
            tag: 'cc',
            note: 'Direct topic sentence framing the paragraph around structural price incentives rather than personal willpower.',
          },
          {
            phrase: 'an even larger benefit occurs upstream on the factory floor',
            tag: 'lr',
            note: 'Idiomatic policy phrasing ("upstream") explaining manufacturer reformulation concisely and vividly.',
          },
          {
            phrase:
              'When Britain introduced a tiered soft drinks levy, several major beverage makers quickly reduced the sugar content of their flagship products',
            tag: 'tr',
            note: 'Real-world policy precedent illustrating supply-side reformulation cleanly without invented statistics.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: 'Second, earmarking the revenue for public healthcare addresses both fiscal strain and fairness concerns. Critics fairly note that consumption taxes fall disproportionately on lower-income families, who spend a larger share of their budget on groceries. However, ring-fencing those funds for public clinics, early diabetes screenings, and community nutrition programmes directly returns value to the very households most exposed to diet-related disease. Preventing chronic conditions before they require hospital surgery saves health services far more over time than treatment ever can, and visible reinvestment in local clinics also strengthens public trust that the levy serves health rather than general government spending.',
        annotations: [
          {
            phrase:
              'Second, earmarking the revenue for public healthcare addresses both fiscal strain and fairness concerns.',
            tag: 'tr',
            note: 'Directly develops the second clause of the prompt while proactively addressing the regressive-tax counterargument.',
          },
          {
            phrase:
              'ring-fencing those funds for public clinics, early diabetes screenings, and community nutrition programmes',
            tag: 'lr',
            note: 'Exact public-finance collocation ("ring-fencing funds") paired with concrete preventive healthcare services.',
          },
          {
            phrase:
              'Preventing chronic conditions before they require hospital surgery saves health services far more over time than treatment ever can',
            tag: 'gra',
            note: 'Gerund subject combined with a comparative clause cleanly contrasts prevention against expensive late-stage treatment.',
          },
        ],
      },
      {
        role: 'Conclusion',
        text: 'In conclusion, I firmly support taxing sugary drinks and ultra-processed foods to fund public healthcare. By incentivising healthier manufacturing and channelling proceeds into preventive services, governments can curb preventable illness while protecting the long-term sustainability of public medicine.',
        annotations: [
          {
            phrase:
              'I firmly support taxing sugary drinks and ultra-processed foods to fund public healthcare.',
            tag: 'tr',
            note: 'Restates a clear, consistent verdict covering both parts of the original proposal.',
          },
          {
            phrase:
              'By incentivising healthier manufacturing and channelling proceeds into preventive services',
            tag: 'gra',
            note: 'Prepositional gerund phrase cleanly summarises both body paragraphs without introducing any new arguments.',
          },
        ],
      },
    ],
    lexicon: [
      {
        phrase: 'diet-related illness',
        note: 'Accurate public-health collocation covering medical conditions linked to unhealthy eating.',
      },
      {
        phrase: 'price signals',
        note: 'Economics phrase for how retail price changes steer everyday consumer habits.',
      },
      {
        phrase: 'a tiered soft drinks levy',
        note: 'Specific policy term for a tax whose rate climbs with higher sugar content.',
      },
      {
        phrase: 'earmark the revenue for',
        note: 'High-precision fiscal verb meaning to assign tax income to one designated public service.',
      },
      {
        phrase: 'ring-fencing those funds',
        note: 'Natural policy collocation meaning to legally protect money so it cannot be diverted elsewhere.',
      },
      {
        phrase: 'chronic conditions',
        note: 'Exact clinical phrase for long-term diseases such as type 2 diabetes and heart disease.',
      },
    ],
  },
  {
    id: 't2-discuss-space',
    essayType: 'discussion',
    typeLabel: 'Discussion (Both Views + Opinion)',
    theme: 'Science & Public Spending',
    title: 'Public Spending on Space Exploration vs. Urgent Earthly Needs',
    prompt:
      'Some people believe that governments spend too much public money on space exploration and that these funds should instead be used to solve urgent problems on Earth. Discuss both views and give your own opinion.',
    analysis: {
      broadTopic: 'State budget allocation between space programmes and domestic needs',
      microTopic:
        'Whether public money spent on space exploration should be redirected to immediate problems on Earth',
      instruction:
        'Examine both sides fairly in dedicated paragraphs and keep your own opinion clear from the introduction through to the conclusion.',
      trapIfMisread:
        'Hiding your own opinion until the final sentence, or treating space spending and earthly welfare as mutually exclusive when orbital technology directly helps solve earthly problems.',
    },
    plan: {
      position:
        'Urgent domestic welfare must always take priority in state budgets, yet disciplined public investment in space remains justified because orbital technology directly serves practical needs on Earth.',
      body1Idea:
        'Critics understandably question costly space missions while basic public services face shortages.',
      body1Example:
        'When rural clinics lack essential medicines, state schools face overcrowded classrooms, and affordable housing stays scarce, taxpayers naturally push for immediate domestic relief.',
      body2Idea:
        'Supporters rightly point out that space agencies absorb a tiny slice of public spending and deliver vital Earth-facing infrastructure.',
      body2Example:
        'Weather satellites warn coastal towns ahead of severe cyclones, while orbital sensors monitor deforestation and drought so planners can manage scarce water supplies.',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'Publicly funded space missions often draw criticism from citizens who argue that tax revenue should instead address poverty and strained services at home. Although urgent domestic needs must always claim the largest share of national budgets, I believe modest investment in space remains justified because orbital science delivers vital benefits back on Earth.',
        annotations: [
          {
            phrase: 'address poverty and strained services at home',
            tag: 'lr',
            note: 'Clean paraphrase of "solve urgent problems on Earth" grounded in concrete public-service language.',
          },
          {
            phrase:
              'Although urgent domestic needs must always claim the largest share of national budgets, I believe modest investment in space remains justified',
            tag: 'tr',
            note: 'States a clear, balanced opinion right in the introduction rather than postponing it until the conclusion.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: 'Those who oppose generous space budgets raise a compelling concern about public priorities. Every state budget involves trade-offs, and the contrast between expensive rocket launches and everyday hardship can feel stark. Where rural clinics lack basic medicines, public schools struggle with overcrowded classrooms, and affordable housing remains scarce, redirecting money toward immediate relief seems both humane and sensible. From this standpoint, exploring distant planets looks like an indulgence that should wait until clean water and reliable healthcare reach every household. That view rightly reminds lawmakers that prestige missions must never crowd out essential welfare.',
        annotations: [
          {
            phrase:
              'Those who oppose generous space budgets raise a compelling concern about public priorities.',
            tag: 'cc',
            note: 'Neutral attribution opener clearly signalling that this paragraph examines the first viewpoint fairly.',
          },
          {
            phrase:
              'Where rural clinics lack basic medicines, public schools struggle with overcrowded classrooms, and affordable housing remains scarce',
            tag: 'gra',
            note: 'Three parallel clauses introduced by "Where" build crisp, natural rhetorical weight before the main clause.',
          },
          {
            phrase:
              'That view rightly reminds lawmakers that prestige missions must never crowd out essential welfare.',
            tag: 'tr',
            note: 'Evaluative closing sentence keeps the writer\'s own measured judgement visible even while explaining View 1.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: 'Nevertheless, portraying space exploration as money sent away from Earth overlooks how directly these programmes serve daily life. National space agencies actually take up only a tiny fraction of public spending, and virtually all of it pays scientists, technicians, and manufacturers on the ground. More importantly, satellite networks born from space research now anchor disaster response, agriculture, and climate monitoring. Weather satellites give coastal communities crucial advance warning before severe cyclones arrive, while orbital sensors track deforestation and drought so planners can manage scarce water supplies. Cutting such programmes would therefore hinder efforts to solve earthly crises rather than resolve them.',
        annotations: [
          {
            phrase:
              'Nevertheless, portraying space exploration as money sent away from Earth overlooks how directly these programmes serve daily life.',
            tag: 'cc',
            note: 'Sharp contrastive transition pivoting smoothly to View 2 while reinforcing the writer\'s own opinion.',
          },
          {
            phrase: 'a tiny fraction of public spending',
            tag: 'lr',
            note: 'Precise, understated quantifier avoiding exaggerated idioms like "a drop in the ocean".',
          },
          {
            phrase:
              'Weather satellites give coastal communities crucial advance warning before severe cyclones arrive, while orbital sensors track deforestation and drought',
            tag: 'tr',
            note: 'Specific Earth-facing examples prove directly that orbital research tackles urgent terrestrial problems.',
          },
        ],
      },
      {
        role: 'Conclusion',
        text: 'In conclusion, while governments owe their primary duty to schools, hospitals, and poverty relief, abandoning space research would be a false economy. Disciplined public investment in space provides essential tools to protect human livelihoods and the environment on Earth.',
        annotations: [
          {
            phrase: 'abandoning space research would be a false economy',
            tag: 'lr',
            note: 'Concise Band 9 expression for cutting a modest expense in a way that creates heavier costs later.',
          },
          {
            phrase:
              'Disciplined public investment in space provides essential tools to protect human livelihoods and the environment on Earth.',
            tag: 'tr',
            note: 'Concludes cleanly by uniting both perspectives under the writer\'s consistent thesis with zero new ideas.',
          },
        ],
      },
    ],
    lexicon: [
      {
        phrase: 'urgent domestic needs',
        note: 'Clear public-policy phrase for pressing social and infrastructure priorities at home.',
      },
      {
        phrase: 'crowd out essential welfare',
        note: 'Sharp economics phrasal verb ("crowd out") meaning to squeeze out funding for vital social support.',
      },
      {
        phrase: 'a tiny fraction of public spending',
        note: 'Accurate, measured phrasing for a very small share of a government budget.',
      },
      {
        phrase: 'crucial advance warning',
        note: 'Natural collocation describing early weather alerts that save lives before storms strike.',
      },
      {
        phrase: 'manage scarce water supplies',
        note: 'Clean, grounded verb-noun phrase for planning resource allocation during droughts.',
      },
      {
        phrase: 'a false economy',
        note: 'Idiomatic expression for a short-term budget cut that leads to greater losses over time.',
      },
    ],
  },
  {
    id: 't2-discuss-prison',
    essayType: 'discussion',
    typeLabel: 'Discussion (Both Views + Opinion)',
    theme: 'Crime & Justice',
    title: 'Longer Prison Sentences vs. Offender Education and Job Training',
    prompt:
      'Some people think that longer prison sentences are the most effective way to reduce crime, whereas others argue that education and job training for offenders work much better. Discuss both views and give your own opinion.',
    analysis: {
      broadTopic: 'Criminal justice methods for reducing crime',
      microTopic:
        'Evaluating extended prison terms against inmate education and vocational training',
      instruction:
        'Discuss both perspectives thoroughly and make your own judgement clear throughout the essay.',
      trapIfMisread:
        'Listing general causes of crime in society instead of comparing the crime-reduction effectiveness of longer sentences versus offender rehabilitation.',
    },
    plan: {
      position:
        'Lengthy custody remains indispensable for containing dangerous violent offenders, but education and job training cut overall crime far more reliably because nearly all inmates eventually return to society.',
      body1Idea:
        'Supporters of longer sentences emphasise immediate physical incapacitation and deterrence for serious offences.',
      body1Example:
        'Steep mandatory terms for habitual armed robbers protect residents during incarceration and signal serious consequences to potential offenders.',
      body2Idea:
        'Rehabilitation directly addresses the skill and employment deficits that drive repeat offending after release.',
      body2Example:
        'Inmates who qualify in accredited trades such as carpentry, plumbing, or electrical maintenance can earn lawful wages instead of drifting back into theft.',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'Debates over how to lower crime rates often divide between advocates of harsher prison terms and supporters of rehabilitating inmates through schooling and vocational skills. While lengthy custody remains necessary to isolate dangerous offenders, I believe education and job training reduce crime far more effectively because nearly all prisoners eventually re-enter society.',
        annotations: [
          {
            phrase: 'rehabilitating inmates through schooling and vocational skills',
            tag: 'lr',
            note: 'Accurate criminal-justice vocabulary paraphrasing "education and job training for offenders" naturally.',
          },
          {
            phrase:
              'While lengthy custody remains necessary to isolate dangerous offenders, I believe education and job training reduce crime far more effectively',
            tag: 'tr',
            note: 'Acknowledges the valid role of imprisonment while stating an unmistakable personal opinion in the opening paragraph.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: 'Those who favour extended sentences argue that strict punishment protects communities through both incapacitation and deterrence. On a practical level, keeping a habitual violent offender behind bars for a decade physically prevents them from harming residents during those years. Proponents also contend that severe penalties raise the perceived cost of lawbreaking, discouraging potential criminals who weigh the risks before acting. For example, steep mandatory terms for organised armed robbery clearly reflect the gravity of the offence and reassure victims that justice is taken seriously. Yet lengthy confinement alone does little to alter the circumstances an inmate faces once the sentence expires.',
        annotations: [
          {
            phrase:
              'Those who favour extended sentences argue that strict punishment protects communities through both incapacitation and deterrence.',
            tag: 'cc',
            note: 'Clear attribution topic sentence framing View 1 around its two strongest logical mechanisms.',
          },
          {
            phrase: 'steep mandatory terms for organised armed robbery',
            tag: 'lr',
            note: 'Precise legal collocation lending concrete realism to the sentencing argument.',
          },
          {
            phrase:
              'Yet lengthy confinement alone does little to alter the circumstances an inmate faces once the sentence expires.',
            tag: 'tr',
            note: 'Evaluative closing line pinpoints the key limitation of pure incarceration and prepares the transition to View 2.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: 'By contrast, investing in prison education and vocational training tackles the root causes of repeat offending. Many inmates enter custody with interrupted schooling and unstable work histories, and leaving prison with a criminal record makes lawful employment even harder to secure. Without usable skills, released prisoners often return to theft or drug dealing simply to survive. Conversely, programmes that teach accredited trades such as carpentry, plumbing, or electrical maintenance give former offenders a realistic route to steady wages. Justice systems that combine custody with practical training and job placement consistently see fewer inmates return to crime, protecting the public far more reliably than prolonged isolation alone.',
        annotations: [
          {
            phrase:
              'By contrast, investing in prison education and vocational training tackles the root causes of repeat offending.',
            tag: 'cc',
            note: 'Clean contrastive signal launching View 2 and anchoring the argument directly on recidivism.',
          },
          {
            phrase:
              'leaving prison with a criminal record makes lawful employment even harder to secure',
            tag: 'gra',
            note: 'Gerund subject clause feeding into a comparative verb structure explains post-release barriers concisely.',
          },
          {
            phrase:
              'accredited trades such as carpentry, plumbing, or electrical maintenance give former offenders a realistic route to steady wages',
            tag: 'tr',
            note: 'Concrete vocational examples show clearly how training interrupts repeat crime after release.',
          },
        ],
      },
      {
        role: 'Conclusion',
        text: 'In conclusion, although tough sentences remain indispensable for containing serious violent threats, they offer only a temporary pause in crime. Equipping offenders with usable education and trade skills delivers lasting public safety by breaking the cycle of repeat offending.',
        annotations: [
          {
            phrase:
              'although tough sentences remain indispensable for containing serious violent threats, they offer only a temporary pause in crime.',
            tag: 'gra',
            note: 'Concessive complex sentence balances respect for public protection with the final evaluative verdict.',
          },
          {
            phrase: 'breaking the cycle of repeat offending',
            tag: 'lr',
            note: 'Natural, idiomatic justice-policy collocation closing the essay cleanly without introducing new points.',
          },
        ],
      },
    ],
    lexicon: [
      {
        phrase: 'incapacitation and deterrence',
        note: 'Exact criminology terms separating physical removal of offenders from discouraging future crime.',
      },
      {
        phrase: 'steep mandatory terms',
        note: 'Precise legal collocation for long, fixed minimum prison sentences.',
      },
      {
        phrase: 'tackles the root causes',
        note: 'Clean idiomatic verb-noun phrase meaning to solve underlying drivers rather than surface symptoms.',
      },
      {
        phrase: 'a criminal record',
        note: 'Standard everyday and legal phrase for an official history of prior convictions.',
      },
      {
        phrase: 'accredited trades',
        note: 'Practical vocational term for certified skilled occupations recognised by employers.',
      },
      {
        phrase: 'breaking the cycle of repeat offending',
        note: 'Authoritative policy collocation describing how rehabilitation prevents released inmates from reoffending.',
      },
    ],
  },
  {
    id: 't2-adv-social-media-age',
    essayType: 'adv-disadv',
    typeLabel: 'Advantages & Disadvantages (Outweigh)',
    theme: 'Media & Youth',
    title: 'Minimum Age Limits Under Sixteen for Social Media Accounts',
    prompt:
      'Several countries have introduced strict minimum age limits that prevent children under sixteen from holding social media accounts. Do the advantages of this policy outweigh the disadvantages?',
    analysis: {
      broadTopic: 'Government regulation of youth access to social media',
      microTopic:
        'Weighing the benefits and drawbacks of preventing children under sixteen from holding social media accounts',
      instruction:
        'Examine both advantages and disadvantages, then make a clear qualitative judgement on which side carries greater weight.',
      trapIfMisread:
        'Listing advantages and disadvantages mechanically without explicitly weighing them, or concluding that both sides are equal instead of answering whether one outweighs the other.',
    },
    plan: {
      position:
        'The advantages clearly outweigh the disadvantages: protecting adolescent sleep, mental health, and attention spans matters far more than modest social inconvenience or imperfect enforcement.',
      body1Idea:
        'Critics point to real drawbacks, including lost peer networks for isolated youths and age-check loopholes.',
      body1Example:
        'A fourteen-year-old in a remote town may lose hobby groups, while tech-savvy teenagers can borrow a sibling\'s device, yet neither flaw defeats the policy any more than underage evasion defeats alcohol laws.',
      body2Idea:
        'Keeping younger teenagers off algorithmic feeds produces substantial, lasting developmental benefits and eases social pressure on families.',
      body2Example:
        'Without endless short-video loops, late-night alerts, and public popularity scores, under-sixteens sleep better, focus longer at school, and feel less peer pressure when classmates are barred too.',
    },
    paragraphs: [
      {
        role: 'Introduction',
        text: 'Growing alarm over adolescent wellbeing has prompted several governments to bar children under sixteen from creating social media accounts. Although this restriction brings mild social drawbacks and enforcement hurdles, I believe its long-term benefits for young people\'s mental health and development clearly outweigh those disadvantages.',
        annotations: [
          {
            phrase: 'bar children under sixteen from creating social media accounts',
            tag: 'lr',
            note: 'Crisp verb pattern ("bar ... from") cleanly paraphrasing "prevent children under sixteen from holding social media accounts".',
          },
          {
            phrase:
              'I believe its long-term benefits for young people\'s mental health and development clearly outweigh those disadvantages.',
            tag: 'tr',
            note: 'Answers the "outweigh" question decisively upfront rather than sitting on the fence.',
          },
        ],
      },
      {
        role: 'Body 1',
        text: 'Admittedly, a strict age limit creates genuine frustrations for some families and cannot be policed with total precision. Teenagers in remote towns or with niche interests sometimes rely on online groups to connect with like-minded peers, so losing accounts may feel isolating. Determined youths can also sidestep checks by borrowing a sibling\'s device or migrating to less regulated platforms. Yet neither drawback is decisive: schools and clubs can maintain safer moderated spaces, and legal limits need not achieve complete compliance to succeed, just as age restrictions on alcohol curb youth drinking despite occasional evasion.',
        annotations: [
          {
            phrase:
              'Admittedly, a strict age limit creates genuine frustrations for some families and cannot be policed with total precision.',
            tag: 'cc',
            note: 'Balanced topic sentence presenting the disadvantages fairly before testing how heavy they really are.',
          },
          {
            phrase:
              'Teenagers in remote towns or with niche interests sometimes rely on online groups to connect with like-minded peers',
            tag: 'tr',
            note: 'Realistic, specific drawback demonstrating thoughtful analysis of how restrictions affect isolated adolescents.',
          },
          {
            phrase:
              'legal limits need not achieve complete compliance to succeed, just as age restrictions on alcohol curb youth drinking despite occasional evasion.',
            tag: 'gra',
            note: 'Formal modal negation ("need not") paired with a crisp real-world analogy shows why loopholes do not invalidate the law.',
          },
        ],
      },
      {
        role: 'Body 2',
        text: 'By contrast, the gains of keeping younger adolescents off algorithmic feeds are substantial and lasting. Commercial platforms are engineered to capture attention through endless video loops, late-night alerts, and public popularity scores. During early adolescence, when self-esteem and sleep patterns remain fragile, continuous exposure to curated images and cyberbullying fuels anxiety and weakens school concentration. Delaying accounts until sixteen gives children vital breathing room to build sleep discipline, emotional steadiness, and in-person friendships first. Equally important, a national standard spares parents an exhausting solo battle, since teenagers feel far less pressure to join an app when their classmates are barred too.',
        annotations: [
          {
            phrase:
              'By contrast, the gains of keeping younger adolescents off algorithmic feeds are substantial and lasting.',
            tag: 'cc',
            note: 'Strong comparative topic sentence directly signalling why the advantages carry far greater qualitative weight.',
          },
          {
            phrase:
              'continuous exposure to curated images and cyberbullying fuels anxiety and weakens school concentration',
            tag: 'lr',
            note: 'Accurate contemporary vocabulary capturing the exact psychological mechanisms of harmful platform design.',
          },
          {
            phrase:
              'a national standard spares parents an exhausting solo battle, since teenagers feel far less pressure to join an app when their classmates are barred too.',
            tag: 'tr',
            note: 'Sharp collective-action insight elevating Task Response beyond generic "less screen time" points.',
          },
        ],
      },
      {
        role: 'Conclusion',
        text: 'In conclusion, while under-sixteen bans bring modest social inconvenience and imperfect enforcement, those drawbacks pale beside the protection they give developing minds. Postponing social media ownership until mid-adolescence is therefore a proportionate policy whose advantages clearly outweigh its costs.',
        annotations: [
          {
            phrase: 'those drawbacks pale beside the protection they give developing minds.',
            tag: 'lr',
            note: 'Vivid comparative idiom ("pale beside") performing the qualitative outweighing judgement cleanly.',
          },
          {
            phrase:
              'Postponing social media ownership until mid-adolescence is therefore a proportionate policy whose advantages clearly outweigh its costs.',
            tag: 'gra',
            note: 'Relative clause ("whose advantages...") seals the essay with an authoritative verdict and zero new claims.',
          },
        ],
      },
    ],
    lexicon: [
      {
        phrase: 'enforcement hurdles',
        note: 'Concise policy collocation for practical difficulties in making a regulation work smoothly.',
      },
      {
        phrase: 'like-minded peers',
        note: 'Natural phrase for people of the same age who share similar hobbies or perspectives.',
      },
      {
        phrase: 'complete compliance',
        note: 'Exact regulatory term for universal obedience to a rule with zero evasion.',
      },
      {
        phrase: 'algorithmic feeds',
        note: 'Accurate modern media phrase for automated content streams designed to maximise scrolling.',
      },
      {
        phrase: 'vital breathing room',
        note: 'Idiomatic noun phrase for protected time and space to mature without constant pressure.',
      },
      {
        phrase: 'pale beside',
        note: 'Crisp Band 9 comparative verb phrase meaning to seem minor when weighed against something far more important.',
      },
    ],
  },
]
