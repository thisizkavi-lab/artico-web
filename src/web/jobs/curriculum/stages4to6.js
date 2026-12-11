export const STAGES_PART_B = [
  {
    id: 'stage-4',
    number: 4,
    title: 'Interview Question Families (Core Mastery)',
    jaTitle: '面接質問ファミリーの習得 (コアスキル)',
    summary:
      'Master the 10 transferable question families behind almost every structured interview so you never have to memorize 100 brittle scripts.',
    jaSummary:
      '構造化面接で問われる10の質問ファミリーを体系的に理解し、丸暗記ではなく状況に応じて自分の経験で答えられる力を養います。',
    goal:
      'Answer introductions, honest motivation, behavioral evidence, conflict, mistakes, gaps, boundaries, and interviewer questions with clarity and calm specifics.',
    jaGoal:
      '自己紹介、誠実な志望動機、行動実績、対立対応、失敗と弱み、ブランク説明、未知の質問への誠実な境界線、逆質問まで具体的に話せるようになる。',
  },
  {
    id: 'stage-5',
    number: 5,
    title: 'Spoken Delivery, Industry Contexts & Mock Transfer',
    jaTitle: '話し言葉の明瞭さ・業界別形式・模擬面接への橋渡し',
    summary:
      'Shift from written study to natural spoken General American English, separate universal skills from industry formats, and drop scaffolding before independent mock interviews.',
    jaSummary:
      '自然な現代アメリカ英語の話し言葉、業界ごとの採用形式の違い、そしてヒントを外して本番形式の模擬面接へ移行する手順を学びます。',
    goal:
      'Speak clearly under realistic follow-up probes, adapt to your target sector format, and self-evaluate honestly without relying on rigid templates or fake scores.',
    jaGoal:
      '追質問にも落ち着いて答え、志望業界の評価形式に合わせ、テンプレートや根拠のないスコアに頼らず自分の回答を客観的に振り返れるようになる。',
  },
  {
    id: 'stage-6',
    number: 6,
    title: 'Offers, Compensation & Decisions',
    jaTitle: 'オファー精査・条件交渉・承諾と辞退',
    summary:
      'Evaluate total compensation across hourly, corporate, clinical, technical, and academic roles, negotiate calmly without burning goodwill, and close offers professionally.',
    jaSummary:
      '時給・シフト職から企業・医療・技術・アカデミアまで総報酬を正しく見極め、関係を保ちながら条件交渉し、承諾・辞退を丁寧に完結させます。',
    goal:
      'Review written offer terms carefully, discuss pay and schedule with grounded data, request reasonable decision windows, and accept or decline with lasting professionalism.',
    jaGoal:
      '書面オファーの条件を漏れなく確認し、根拠ある対話で給与や勤務条件を相談でき、検討期間の依頼から承諾・辞退メールまで誠実に対応できる。',
  },
]

export const LESSONS_PART_B = [
  {
    id: '09-introductions-and-motivation',
    number: 9,
    stageId: 'stage-4',
    kind: 'family-lab',
    title: 'Question Families A & B: Clear 60-Second Introductions & Honest Motivation',
    jaTitle: '質問ファミリーA・B: 60秒の明快な自己紹介と誠実な志望動機',
    subtitle: 'Open interviews with Present-Past-Future positioning and grounded, non-fabricated reasons for wanting the job.',
    jaSubtitle: '「現在・過去・これから」の60〜90秒構成と、誇張や作り物の熱意に頼らない納得感ある志望動機の伝え方を学びます。',
    estimatedMinutes: 15,
    study: {
      coreInsight: {
        en: 'Interviewers open with "Tell me about yourself" and "Why this role?" to orient the conversation and verify practical alignment, not to hear a chronological life story or rehearsed worship of the employer brand. A tight 60-to-90-second Present-Past-Future summary paired with honest operational motivation (schedule stability, team environment, specific craft, or clear service impact) immediately signals reliability and adult judgment.',
        ja: '面接冒頭の「自己紹介」や「志望動機」は、生い立ちの暗唱や企業への過剰な賛辞を聞く時間ではありません。現在地・関連する実績・この仕事につながる理由を60〜90秒で簡潔に示し、勤務条件や業務内容、チームの安定性といった現実的で誠実な動機を伝えることで、落ち着いた信頼感が生まれます。',
      },
      employerLens: {
        title: 'What interviewers actually check in the first three minutes',
        jaTitle: '面接官が最初の3分間で確認していること',
        points: [
          {
            label: 'Role relevance over full chronology',
            jaLabel: '時系列の網羅より「今回の仕事との接点」',
            detail: 'Starting with what you do right now and selecting only two or three relevant threads helps the interviewer map your background to the job immediately.',
            jaDetail: '学歴から順番に長く語るより、今の役割から始めて今回のポジションに直結する経験だけを2〜3点選ぶほうが相手は整理しやすくなります。',
          },
          {
            label: 'Sustainable, honest motivation',
            jaLabel: '続けられる理由としての誠実な動機',
            detail: 'Hiring managers know people work for pay, predictable hours, skill growth, and decent teammates. Grounded reasons beat inflated flattery because they predict retention.',
            jaDetail: '採用側は、生活・勤務時間の安定・スキルの実践・働きやすい職場といった現実的な理由こそ定着につながることを知っています。',
          },
          {
            label: 'Clear spoken pacing and landing',
            jaLabel: '話の着地と間合い',
            detail: 'Ending cleanly ("So that is what drew me to this opening") hands the floor back without awkward trailing off or apologizing.',
            jaDetail: '「だからこそ今回応募しました」と明快に締めくくることで、語尾が曖昧にならず自然な会話のキャッチボールに移れます。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Cafe / Fast-Casual Shift Supervisor Opening',
          weak: 'Um, well I graduated high school in 2021, then I worked at a clothing store, then I moved here and I really need a job right now and I love coffee so much.',
          aiTrap: 'I am a passionate hospitality visionary dedicated to elevating every guest touchpoint through synergistic beverage excellence at your iconic brand.',
          strong: 'Right now I am a morning barista and keyholder at a busy neighborhood bakery, where I open the register, prep espresso stations, and run the floor for a four-person rush. Before that, I spent a year in retail customer service handling returns and cash counts. I am looking for a steady full-time supervisor schedule where I can train newer staff and keep morning rushes running smoothly, which is why your opening caught my eye.',
          why: 'Starts in the present, anchors two concrete skills (opening/cash handling and rush coordination), and states an honest, practical reason (steady full-time schedule + training focus).',
          jaWhy: '現在の役割から入り、レジ締めやピーク時の運営という具体的強みと、安定したフルタイム勤務・新人指導への関心を無理なく結んでいます。',
          speakable: true,
        },
        {
          context: 'Backend Software Engineer Role at a Healthcare SaaS Company',
          weak: 'I have been dreaming about joining your company since college because your mission inspires me every single day.',
          aiTrap: 'I am deeply thrilled to leverage my full-stack passion to revolutionize patient-centric digital transformation within your world-class ecosystem.',
          strong: 'I have spent the last three years building Python and PostgreSQL billing pipelines at a mid-size logistics company, mostly keeping payment webhooks reliable and debugging slow queries. Earlier I worked on internal dispatch tools with operations teams. What stands out about this role is working on scheduling and claims reliability where clean data actually reduces delays for clinics, and joining a smaller engineering team where engineers talk directly to support.',
          why: 'Replaces generic mission flattery with two verifiable motivations: meaningful reliability work and direct collaboration with support.',
          jaWhy: '抽象的な「理念への感動」を避け、データの正確性が現場の遅延解消に直結する点と、サポート部門と近い少人数開発環境という具体的な魅力を語っています。',
          speakable: true,
        },
        {
          context: 'Outpatient Clinic Medical Assistant Interview',
          weak: 'I just want to help people and I am willing to do literally anything you need.',
          strong: 'For the past two years I have worked at a high-volume urgent care desk doing intake, vitals, and Epic charting for around 35 patients a shift. I actually enjoy steady outpatient follow-up care more than unpredictable walk-in triage, and I am looking for a Monday-to-Friday clinic schedule where I can build real rapport with returning patients and providers.',
          why: 'Explains the shift from urgent care to outpatient honestly without badmouthing the old job, and names realistic schedule and workflow preferences.',
          jaWhy: '前職を悪く言わずに、緊急外来から継続的な外来診療へ移りたい現実的な理由と、平日日勤で患者と長く関わりたい希望を率直に伝えています。',
          speakable: true,
        },
      ],
      phrases: [
        {
          phrase: 'Right now I am focused on [current role/scope], and before that I spent [time] doing [prior thread].',
          register: 'Natural American Spoken',
          note: 'Clean Present-Past pivot that keeps your intro under 90 seconds.',
          jaNote: '現在から過去へ自然につなぎ、90秒以内に収めるための定番の運び方です。',
        },
        {
          phrase: 'What stood out to me in the posting was [specific daily work or team structure].',
          register: 'Natural American Spoken',
          note: 'Grounds your motivation in the actual job description rather than PR slogans.',
          jaNote: '企業の宣伝文句ではなく、求人票の具体的な業務や体制に言及できます。',
        },
        {
          phrase: 'Practically speaking, I am looking for [schedule/scope/environment] where I can do [concrete contribution].',
          register: 'Candid Professional',
          note: 'Honest framing for schedule stability, shift fit, or team size without sounding transactional.',
          jaNote: '勤務体制や職場規模など実用面の希望を、貢献できる仕事とセットで誠実に伝える表現です。',
        },
        {
          phrase: 'That is the quick overview, and I am happy to go deeper on whichever part is most relevant to this role.',
          register: 'Natural American Spoken',
          note: 'Confident landing line that invites the interviewer to steer the next question.',
          jaNote: '話をきれいに着地させ、面接官が関心のある話題を選べるようにする締め方です。',
        },
      ],
      regionalWatch: {
        en: 'In US and Canadian interviews, jumping straight into work scope and measurable responsibilities feels normal and respectful of time. In Japan or parts of Europe, interviewers may expect a brief mention of your department or graduation context first, and personal details like marital status or age should never be volunteered in US, UK, or Canadian introductions.',
        ja: '北米の面接では年齢・家族構成などの個人情報を省き、すぐ実務と強みに入るのが自然です。日本の面接に慣れている方は、学歴や所属の細かい説明を短く圧縮し、現在の業務範囲を先頭に置くと伝わりやすくなります。',
      },
      interactive: {
        families: [
          {
            code: 'A',
            name: 'Self-Introduction & Positioning ("Tell me about yourself")',
            jaName: '自己紹介と現在地の提示 (Tell me about yourself)',
            interviewerTests:
              'Can you summarize relevant experience concisely in 60 to 90 seconds without rambling, reading your resume line by line, or freezing up?',
            structure:
              'Present (current role or study + core focus, 25s) → Past (1-2 relevant prior highlights, 25s) → Future (why this opening makes logical sense next, 20s).',
            whenNotToUse:
              'Do not repeat a full 90-second bio if you are in round 3 with a panelist who already read your notes and asks a narrow question like "Can you walk me through your lab rotation only?"',
            samples: [
              {
                sector: 'Hospitality & Retail',
                question: 'Tell me a little about yourself and what brings you in today.',
                answer:
                  'Sure. For the past year and a half I have been a line cook and prep lead at a busy neighborhood bistro, mostly handling lunch prep, station setup, and keeping tickets steady on weekend brunch shifts. Before that I worked dish and garde-manger at a hotel kitchen, which taught me strict food-safety habits. I live ten minutes from here, I know your kitchen runs a tight seasonal menu from scratch, and I am looking for a steady daytime line spot where I can keep building speed and consistency.',
                followUpProbe: 'How many covers were you usually pushing on a Saturday brunch?',
                why: 'Grounded, realistic, mentions commute reliability and scratch-cooking craft without fake corporate jargon.',
              },
              {
                sector: 'Healthcare & Clinical',
                question: 'Walk me through your background as a nurse so far.',
                answer:
                  'Right now I am an RN on a 32-bed med-surg unit where I manage five to six patients a shift, handle complex discharges, and precept newer grads during their first month. Prior to passing my NCLEX, I worked two years as a patient care tech on the same floor, so I am comfortable coordinating closely with CNAs and families. I am ready to move into step-down telemetry because I want sharper monitoring skills and a tighter nurse-to-patient ratio where I can catch status changes early.',
                followUpProbe: 'Tell me about a time you noticed a subtle change in a patient before vitals alarmed.',
                why: 'Quantifies patient load honestly, honors prior tech experience, and frames the clinical step-up clearly.',
              },
              {
                sector: 'Operations & Logistics',
                question: 'Give me a quick overview of your work experience.',
                answer:
                  'Currently I coordinate inbound receiving and shift scheduling at a regional medical-supply warehouse, overseeing daily dock appointments and reconciling inventory counts for about 120 pallets a day. Before moving into coordination, I spent two years picking and driving a reach forklift, which helps me write schedules that actually work on the floor. I am applying for your Operations Supervisor role because I want to stay hands-on with floor flow while taking more ownership of carrier accuracy.',
                followUpProbe: 'What WMS tools have you used for dock scheduling and cycle counts?',
                why: 'Connects floor credibility directly to supervisory readiness in three crisp beats.',
              },
              {
                sector: 'Technology & Engineering',
                question: 'Could you start by telling me a bit about your engineering background?',
                answer:
                  'I am a backend engineer with three years of experience working primarily in Go and PostgreSQL on payment settlement services. Most recently I led the cleanup of our retry queue so failed bank transfers stopped triggering duplicate support tickets. Earlier I interned on an internal analytics team building TypeScript dashboards. I am looking at this role because your team owns core order-fulfillment reliability rather than short-lived marketing pages, and that is the kind of backend problem I enjoy.',
                followUpProbe: 'How did you test idempotency in that retry queue before shipping?',
                why: 'Specific technical scope, concrete recent problem, and calm, non-hyped interest in reliability work.',
              },
              {
                sector: 'Scientific Research & Academia',
                question: 'Tell us about your research trajectory and how it connects to this postdoc.',
                answer:
                  "I am wrapping up my PhD in environmental microbiology, where my dissertation focuses on nitrogen-cycling bacteria in coastal sediments using amplicon sequencing and field microcosms. Alongside my own assays, I built the lab's reproducible R pipeline that our four junior grad students now use for QA. Your group combines field sampling with metagenomic modeling at watershed scale, which directly extends the gap my thesis left open.",
                followUpProbe: 'Which parts of the watershed modeling stack have you already worked with vs. what would be new?',
                why: 'Connects technical toolkit, collaborative lab habits, and genuine scientific fit without pompous language.',
              },
            ],
          },
          {
            code: 'B',
            name: 'Genuine & Practical Motivation ("Why this role / why here?")',
            jaName: '誠実で現実的な志望動機 (Why this role / why here?)',
            interviewerTests:
              'Do you actually understand what the day-to-day job entails, and do you have grounded reasons to stay and perform well here?',
            structure:
              'Specific aspect of the daily work or environment + How it matches what you do reliably well + Honest practical fit (growth, craft, stability, or impact).',
            whenNotToUse:
              'Never invent a childhood story about loving insurance billing, fast food, or enterprise software. Interviewers recognize fabricated reverence instantly.',
            samples: [
              {
                sector: 'Hospitality & Retail',
                question: 'Why do you want to work at this store specifically?',
                answer:
                  'Two practical reasons. First, I shop here regularly and noticed the floor stays organized even on Sunday afternoons, which usually means management schedules enough coverage and trains people well. Second, I actually enjoy helping customers pick out the right gear rather than rushing through a checkout line, and your hardware aisles give staff room to answer real questions. The weekday-plus-Saturday shift pattern also fits my class schedule cleanly so I can be reliable.',
                followUpProbe: 'What happens if a shift runs 20 minutes late during inventory week?',
                why: 'Observant, honest about schedule fit, and highlights real enjoyment of consultative retail work.',
              },
              {
                sector: 'Healthcare & Clinical',
                question: 'Why are you interested in our community dental clinic?',
                answer:
                  'I have spent three years at a private cosmetic practice, and while I learned fast chairside pacing there, a lot of the role turned into upselling whitening packages. I prefer straightforward preventive and restorative care with families and older adults. I also read that your clinic runs bilingual intake in Spanish and English, and being able to put nervous patients at ease in clear plain language is the part of assisting I value most.',
                followUpProbe: 'How do you handle a busy afternoon when two emergency walk-ins get added?',
                why: 'Explains the contrast with prior work calmly without bashing the former employer.',
              },
              {
                sector: 'Administration & Finance',
                question: 'What caught your eye about this Accounts Payable Specialist position?',
                answer:
                  'Honestly, I like work where accuracy is visible at the end of the week. At my last company I split my time between reception and vendor invoices, and whenever I got to clean up aging reports or resolve duplicate POs, time flew by. This role focuses full-time on AP across multiple vendor lines rather than constantly switching phones, and I want to deepen my NetSuite and month-end close skills.',
                followUpProbe: 'How many invoices were you processing per week in your hybrid role?',
                why: 'Refreshes the room with plainspoken honesty about liking clean, focused financial detail work.',
              },
              {
                sector: 'Technology & Engineering',
                question: 'Why leave a larger tech company for a 40-person team?',
                answer:
                  'At my current company I learned strong code-review and on-call discipline, which I am glad to have. The trade-off is that a small schema change takes three weeks of committee sign-offs across four teams. I want a closer feedback loop where I can ship a fix, see how real customers use it the same week, and take clearer end-to-end ownership of a service.',
                followUpProbe: 'What trade-offs do you expect on a smaller team with less formal tooling?',
                why: 'Balanced appreciation of the current employer paired with a sensible preference for tighter feedback loops.',
              },
              {
                sector: 'Scientific Research & Academia',
                question: 'Why are you pivoting from an academic lab to an industry R&D role?',
                answer:
                  'I genuinely enjoy designing clean experiments and troubleshooting assays, which I have done for five years in academia. What I realized over the last year is that I get more energy from seeing a method move toward a validated diagnostic kit on a real timeline than from writing standalone grants for five years. Your assay development group lets me keep my hands on bench validation while working with regulatory and manufacturing teammates.',
                followUpProbe: 'How comfortable are you working under tighter SOP change control than an academic lab?',
                why: 'Addresses the classic academia-to-industry question with mature clarity instead of pretending to hate academia.',
              },
            ],
          },
        ],
      },
    },
    practice: {
      title: 'Draft Your 60-Second Present-Past-Future Intro & Grounded Motivation',
      jaTitle: '60秒の「現在・過去・これから」自己紹介と本音の志望動機を作る',
      prompt:
        'Write a spoken 60-to-90-second introduction for your target role using Present → Past → Future, followed by two honest, practical reasons this kind of work fits you right now. Read it aloud and cut any phrase you would never say to a colleague over coffee.',
      jaPrompt:
        '志望職種に向けて「現在 → 過去 → これから」の順で60〜90秒の話し言葉の自己紹介と、誇張のない2つの志望理由を下書きしましょう。声に出して読み、普段の自分なら絶対に使わない大げさな表現は削ってください。',
      quickCheck: {
        question: 'An applicant is interviewing for a warehouse coordinator job after 3 years in retail. Which opening answer is strongest?',
        jaQuestion: '小売店3年の経験から倉庫コーディネーター職に応募した場合、最も説得力のある冒頭回答はどれですか？',
        options: [
          'I have always been deeply passionate about the transformative world of supply chain logistics since childhood.',
          'Right now I manage backroom receiving and weekly stock counts for a high-volume retail store. Before that I ran floor shifts, so I know how delivery errors affect daily sales. I am applying here because I enjoy the inventory and scheduling side most and want a steady daytime operations role.',
          'Let me start from 2018 when I entered college, then I had three part-time jobs, and I am honestly fine doing whatever you assign me.',
        ],
        correctIndex: 1,
        explanation:
          'Option B opens in the present with directly transferable skills (receiving, stock counts, scheduling) and states an honest, sustainable preference for daytime operations work.',
        jaExplanation:
          '選択肢Bは現在の業務から入り、荷受けや在庫管理という直結スキルを示したうえで、日勤オペレーション業務への現実的で誠実な希望を伝えています。',
      },
      workspaceAction: {
        label: 'Save 60-Second Intro to Career Kit',
        jaLabel: '60秒自己紹介をキャリアキットに保存',
        targetSection: 'stories',
        saveTarget: 'introDraft',
      },
      checklist: [
        {
          en: 'Starts with your present role, study focus, or main work thread (not high school or childhood).',
          ja: '現在の役割や主な経験から話し始めている (学歴の最初から長く遡らない)。',
        },
        {
          en: 'Takes 60 to 90 seconds spoken aloud at a calm conversational pace (roughly 130 to 190 words).',
          ja: '落ち着いた会話ペースで声に出して60〜90秒 (約130〜190語) に収まっている。',
        },
        {
          en: 'Includes at least one concrete detail about what you actually handled or built.',
          ja: '実際に担当した業務・人数・処理量・成果などの具体的要素が1つ以上入っている。',
        },
        {
          en: 'States honest, practical motivation without fake flattery or buzzwords like "passionate visionary."',
          ja: '過剰なお世辞や空虚な美辞麗句を避け、現実的で納得感ある志望理由になっている。',
        },
      ],
      sampleStarter:
        'Right now I work as a [current role / student focusing on X], where my main focus is [1-2 concrete daily responsibilities]. Before this, I spent [duration] doing [relevant prior experience], which taught me how to [transferable strength]. I am applying for this [target role] because [honest practical reason 1] and [specific part of the work you enjoy or want to build].',
    },
  },
  {
    id: '10-behavioral-stories-star',
    number: 10,
    stageId: 'stage-4',
    kind: 'story-lab',
    title: 'Question Family C: Behavioral Stories, STAR/CAR & "I vs. We" Calibration',
    jaTitle: '質問ファミリーC: 行動面接ストーリー・STAR/CARの柔軟活用と「I と We」の調整',
    subtitle: 'Use STAR, CAR, and SOAR as flexible thinking tools, know when NOT to force them, and credit teammates while keeping your own contribution visible.',
    jaSubtitle: 'STAR/CAR/SOARを丸暗記の型ではなく思考の補助線として使い、不要な場面を見極め、チームへの敬意と自分の貢献を両立させる英語表現を学びます。',
    estimatedMinutes: 16,
    study: {
      coreInsight: {
        en: 'Structured behavioral interviews ("Tell me about a time when...") are among the highest-validity hiring predictors (Sackett et al., 2022) because raters score concrete past actions against behaviorally anchored criteria. STAR, CAR, and SOAR help you organize an answer so 60% focuses on what you actually did, not bloated backstory. Equally important: never announce the acronym aloud, never force STAR onto simple factual questions, and calibrate "I" vs. "we" using the rule "Credit the Team, Specify Your Piece."',
        ja: '「〜した経験を教えてください」という構造化行動面接は、実際の過去行動を評価基準に照らすため職務適性の予測力が最も高い手法の一つです。STARやCARは背景を短く抑えて自分の具体的行動を全体の約6割にするための補助線であり、単純な事実確認に無理やり当てはめるべきではありません。また「チームを立てつつ、自分が担った箇所を I で明確にする」調整が不可欠です。',
      },
      employerLens: {
        title: 'Why interviewers interrupt or probe during behavioral answers',
        jaTitle: '行動面接で面接官が途中で深掘り質問をする理由',
        points: [
          {
            label: 'Backstory inflation hides the action',
            jaLabel: '状況説明が長すぎると肝心の行動が見えない',
            detail: 'Candidates often spend 90 seconds explaining company context and 10 seconds on what they personally did. Interviewers score your decisions and execution, not your org chart.',
            jaDetail: '前提説明に90秒かけて肝心の行動が10秒では評価できません。採点対象は会社の説明ではなく、あなた自身の判断と手順です。',
          },
          {
            label: 'Invisible contribution behind humble "we"',
            jaLabel: '謙虚な「We」の多用で本人の貢献が消える',
            detail: 'Many Japanese and collaborative-culture speakers default to "we fixed it" out of politeness. In North American and UK structured rubrics, if the interviewer cannot tell what you owned, they cannot award credit for it.',
            jaDetail: '謙遜から「私たちが解決しました」と話し続けると、欧米の構造化評価では本人の担当範囲が特定できず加点できません。',
          },
          {
            label: 'Unverified claims vs. observable outcomes',
            jaLabel: '抽象的感想より観察可能な結果',
            detail: 'You do not need invented percentages. Concrete operational results ("zero missed cutoffs for six weeks", "my manager started using the checklist for every new hire") carry far more weight.',
            jaDetail: '作り物のパーセンテージは不要です。「6週間納期遅延ゼロ」「新人全員のチェックリストに採用」など確認可能な変化が最も信頼されます。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Hospital Pharmacy Technician: Catching an Intake Bottleneck',
          weak: 'In my last job the morning queue was always super stressful and chaotic. We worked really hard as a team and everyone pitched in, so we got through it and the pharmacist was happy.',
          aiTrap: 'Situation: As a high-performing pharmacy professional, I faced peak operational friction. Task: To optimize throughput. Action: I leveraged cross-functional synergy. Result: A 200% elevation in patient satisfaction.',
          strong: 'Our morning discharge prescriptions used to bottleneck around 10 a.m. because nursing sent urgent orders into the same tray as routine refills. Our three-person tech team reviewed the backlog together, and my piece was setting up a color-coded priority bin and checking discharge times at 9:15 so we staged labels early. Within two weeks, nurses stopped calling down to chase discharge meds, and our supervising pharmacist made that 9:15 check part of the opening routine.',
          why: 'Two sentences of context, natural transition (no robotic "Situation: ..."), credits the three-person team, clearly isolates "my piece," and gives an honest, observable outcome.',
          jaWhy: 'STARの見出しを読み上げず自然な語りで、3人チームの協働に触れつつ自分の担当行動と現場の具体的変化をはっきり示しています。',
          speakable: true,
        },
        {
          context: 'Knowing When NOT to Force STAR (Simple Factual Check)',
          weak: 'Question: "Have you used Salesforce for logging support cases before?" Weak answer: "Let me give you a STAR story. The Situation was in 2023 when our company adopted CRM software..." (rambles for 2 minutes).',
          strong: 'Question: "Have you used Salesforce for logging support cases before?" Strong answer: "Yes, I used Salesforce Service Cloud daily for two years to log escalations, tag billing codes, and run weekly open-ticket reports. If helpful, I can share a quick example of how I cleaned up our tagging categories."',
          why: 'Matches the question type: answers a factual check in two crisp sentences, then offers a deeper story only if the interviewer wants it.',
          jaWhy: '単純なツール経験の確認に長いSTARを押し込まず、2文で即答したうえで必要なら具体例を話す余地を残しています。',
          speakable: true,
        },
      ],
      phrases: [
        {
          phrase: 'There were [number] of us on that shift/project, and my specific piece was [your ownership].',
          register: 'Natural American Spoken',
          note: 'The cleanest "Credit the Team, Specify Your Piece" bridge.',
          jaNote: 'チーム全体を立てながら自分の担当範囲を自然に切り出す最も使いやすい表現です。',
        },
        {
          phrase: 'To give quick context, [1-2 sentences]. So my goal was to [task].',
          register: 'Natural American Spoken',
          note: 'Signals brevity and moves smoothly into Action without saying "The Situation was..."',
          jaNote: '「Situationは〜」と機械的に言わず、短い前提から行動へ滑らかに入れます。',
        },
        {
          phrase: 'I broke it into two steps: first I [step 1], and then I [step 2].',
          register: 'Clear Deductive Signposting',
          note: 'Makes your Action section easy to follow in spoken English.',
          jaNote: '話し言葉の聞き取りやすさを劇的に上げる明確な構造予告 (サインポスティング) です。',
        },
        {
          phrase: 'The practical result was [concrete change], and looking back, it taught me [brief takeaway].',
          register: 'Natural American Spoken',
          note: 'Lands on real observable impact without forced fake numbers.',
          jaNote: '無理に数値を盛らず、現場の実際の変化と学びで誠実に締めくくれます。',
        },
      ],
      regionalWatch: {
        en: 'In US, Canadian, and UK behavioral interviews, stating "I drafted the schedule" or "I spotted the discrepancy" is read as factual accountability, not arrogance, as long as you acknowledge teammates where they contributed. In Japan, "we" framing is prized for harmony; when switching into English interviews, explicitly translate your personal scope into "I" verbs.',
        ja: '英語圏の行動面接では、自分が担当した範囲を「I drafted / I noticed」と述べることは自慢ではなく事実の説明と受け止められます。日本語の謙虚な感覚のまま「we」だけに留めない意識的な切り替えが有効です。',
      },
      interactive: {
        frameworks: [
          {
            name: 'STAR',
            steps:
              'Situation (1-2 sentences of context) → Task (your exact role) → Action (50-65% of your speaking time on your steps) → Result (observable outcome & takeaway)',
            bestFor:
              'Classic behavioral prompts ("Tell me about a time you handled a tight deadline, solved a recurring error, or stepped up under pressure").',
            avoidWhen:
              'Do NOT force STAR on yes/no tool checks, salary/schedule logistics, motivation questions ("Why this team?"), or rapid technical troubleshooting drills.',
          },
          {
            name: 'CAR',
            steps:
              'Context (combine setting & problem into 2 crisp sentences) → Action (what you checked, decided, and executed) → Result (what changed and how you knew it worked)',
            bestFor:
              'Fast-paced recruiter screens, panel interviews with tight clocks, or when Situation and Task overlap heavily.',
            avoidWhen:
              'Avoid if the interviewer asks specifically about competing constraints where separating your assigned Task from the wider Situation clarifies why the trade-off was hard.',
          },
          {
            name: 'SOAR',
            steps:
              'Situation (brief operational baseline) → Obstacle (the specific blocker or shortage) → Action (how you adapted around it) → Result (outcome plus lasting safeguard)',
            bestFor:
              'Troubleshooting, service recovery, process fixes, and overcoming resource limits without a formal budget.',
            avoidWhen:
              'Avoid when the story is routine competence rather than navigating an actual obstacle; forcing fake drama weakens credibility.',
          },
        ],
        ownershipPairs: [
          {
            teamCreditOnly:
              'Our cafe team got slammed when the espresso grinder broke during a Saturday rush, and we managed to keep customers happy and finish the shift fine.',
            boastful:
              "Everyone panicked when the grinder broke, so I single-handedly saved the entire store and did everyone else's job until closing.",
            balancedIvsWe:
              'Four of us were on the floor when our main grinder jammed mid-rush. Two teammates shifted immediately to batch-brew and cold drinks while my piece was managing the front line: I updated wait estimates at the register, offered quick drip alternatives, and cleared the burr jam between order waves so we kept tickets moving without walkouts.',
            why: 'Gives teammates real credit for keeping drinks flowing while making your front-line communication and repair work unmistakably visible.',
          },
          {
            teamCreditOnly:
              'We reduced invoice errors during month-end close by updating our shared tracking spreadsheet.',
            boastful:
              'Nobody in accounting could keep track of vendor bills until I came in and completely fixed their broken department.',
            balancedIvsWe:
              'Our three-person AP group kept hitting duplicate-invoice flags at month-end because warehouse receipts arrived in three different formats. After getting input from our controller and receiving lead, I designed a single intake sheet with PO validation rules and ran a 15-minute walkthrough. Duplicate exceptions dropped from roughly ten a month to one or two.',
            why: 'Acknowledges stakeholder input without diminishing your design and rollout ownership.',
          },
          {
            teamCreditOnly:
              'Our lab successfully submitted the clinical dataset ahead of the sponsor audit.',
            boastful:
              'I basically carried the whole clinical research team and caught all their mistakes before the audit.',
            balancedIvsWe:
              'Five coordinators managed patient charts across two clinic sites ahead of our sponsor audit. My responsibility was auditing consent forms and lab timestamps for Site B; I noticed three missing follow-up dates early, coordinated with the study nurse to document addenda properly, and our site cleared the audit with zero major findings.',
            why: 'Precisely scopes your Site B ownership and respectful handoff with the study nurse.',
          },
          {
            teamCreditOnly:
              'We migrated the checkout webhook service and latency improved a lot.',
            boastful:
              'I rewrote the entire legacy system nobody else understood and single-handedly made production stable.',
            balancedIvsWe:
              'Two backend engineers and an SRE paired on stabilizing our checkout webhooks. While my teammate handled the queue infrastructure, I owned the PostgreSQL idempotency table, wrote the integration tests for duplicate retries, and monitored the staged rollout across the first 48 hours.',
            why: 'Shows healthy engineering collaboration while giving technical interviewers exact hooks for follow-up questions.',
          },
        ],
      },
    },
    practice: {
      title: 'Build One Reusable Behavioral Story With Balanced "I vs. We" Ownership',
      jaTitle: '「I と We」のバランスが整った行動ストーリーを1本作る',
      prompt:
        'Pick one real moment from work, school, volunteering, or a part-time shift where something went sideways or needed organizing. Draft it in natural spoken English (no "Situation:" labels!) keeping context to 2 sentences, crediting any teammates briefly, and detailing 2 to 3 concrete steps YOU personally took.',
      jaPrompt:
        '仕事・アルバイト・研究・課外活動などから、問題を整理したり改善したりした実体験を1つ選び、自然な話し言葉で下書きしましょう。状況説明は2文以内、チームの協力に触れつつ「自分が取った具体行動」を2〜3ステップ明示してください。',
      quickCheck: {
        question: 'Which approach best handles the "I vs. We" balance in a structured behavioral interview?',
        jaQuestion: '構造化行動面接において「I (私)」と「We (私たち)」のバランスを最も適切に取る方法はどれですか？',
        options: [
          'Briefly name the team context, then switch clearly to "I" for the exact decisions, checks, and actions you personally owned.',
          'Use "we" throughout the entire answer so you sound humble and team-oriented.',
          'Avoid mentioning teammates completely so the interviewer assumes you led the whole project alone.',
        ],
        correctIndex: 0,
        explanation:
          'Structured interviewers need to verify your personal judgment and execution. Naming the team briefly shows maturity; using "I" for your piece gives the evaluator concrete evidence to score.',
        jaExplanation:
          '構造化面接では本人の判断と行動を評価します。チームの文脈を簡潔に示しつつ自分の担当箇所を「I」で語ることで、誠実さと実績の両方が伝わります。',
      },
      workspaceAction: {
        label: 'Save Draft Story to Story Bank',
        jaLabel: 'ストーリーバンクに保存',
        targetSection: 'stories',
        saveTarget: 'story',
      },
      checklist: [
        {
          en: 'Context is tight (1 to 2 sentences) so most of the speaking time goes to Action and Result.',
          ja: '背景説明を1〜2文に抑え、話す時間の過半数が具体的な行動と結果に充てられている。',
        },
        {
          en: 'No robotic spoken labels like "My Situation was..." or "My Action was..."',
          ja: '「Situationは〜」のような不自然な見出しの読み上げをしていない。',
        },
        {
          en: 'Credits teammates fairly while clearly isolating what YOU personally decided and executed.',
          ja: 'チームの役割を尊重しつつ、自分が担当した判断と手順が「I」で明確になっている。',
        },
        {
          en: 'Result relies on real, observable facts rather than fabricated percentages.',
          ja: '根拠のない誇張数値ではなく、実際に起きた確認可能な結果で締めくくっている。',
        },
      ],
      sampleStarter:
        'A few months ago, [1-2 sentences of context and what was going wrong]. There were [X people] involved, and my specific piece was [your responsibility]. I broke it into two steps: first I [concrete action 1], and then I [concrete action 2]. As a result, [verifiable operational outcome], and since then I have kept [short habit/takeaway].',
    },
  },
  {
    id: '11-situational-and-conflict',
    number: 11,
    stageId: 'stage-4',
    kind: 'family-lab',
    title: 'Question Families D & E: Situational Trade-Offs, Teamwork & De-Escalation',
    jaTitle: '質問ファミリーD・E: 状況判断のトレードオフ・協働と対立の鎮静化',
    subtitle: 'Think clearly out loud through hypothetical work dilemmas and handle customer, patient, or colleague friction without defensiveness or blame.',
    jaSubtitle: '「もし〜ならどうするか」という仮定質問で判断軸を言語化し、顧客・患者・同僚との摩擦を攻撃や言い訳なく収める話し方を習得します。',
    estimatedMinutes: 16,
    study: {
      coreInsight: {
        en: 'Situational questions ("What would you do if...?") test how you reason through constraints before you act, while conflict questions test whether you can stay calm, separate people from workflow problems, and protect trust when stakes are high. Interviewers are not looking for a heroic fairy tale where everyone hugs at the end; they want to hear clear triage, early communication, respectful listening, and zero trash-talking of former coworkers or customers.',
        ja: '仮定質問 (What would you do if...?) は行動前の優先順位付けと思考の透明性を、対立・クレーム質問は感情的にならず人と問題を切り分けて信頼を守る力を見ています。美談や過去の同僚への悪口ではなく、事実確認・早めの共有・傾聴・具体的な解決手順を淡々と語ることが高評価につながります。',
      },
      employerLens: {
        title: 'What evaluators listen for in dilemma and conflict answers',
        jaTitle: '判断質問・対立対応で面接官が見ているポイント',
        points: [
          {
            label: 'Explicit triage criteria',
            jaLabel: '優先順位の根拠が言語化されているか',
            detail: 'Saying "I would just work harder to do both" ignores real limits. Naming your rule (safety first, hard external deadline first, early heads-up on what slips) shows operational maturity.',
            jaDetail: '「気合で両方こなします」は現実的ではありません。安全・外部締切・影響範囲など判断軸を示し、遅れる案件は早めに連絡する姿勢が評価されます。',
          },
          {
            label: 'De-escalation before defense',
            jaLabel: '反論より先に相手の状況を受け止める姿勢',
            detail: 'Whether with an angry diner, an anxious patient, or a frustrated engineer, acknowledging the impact calmly before explaining policy cools tension fast.',
            jaDetail: '飲食の顧客でも医療現場の患者でも社内の他部署でも、ルール説明や言い訳の前に相手の困りごとを事実として受け止める姿勢が鍵になります。',
          },
          {
            label: 'Fairness toward the other person',
            jaLabel: '対立相手を悪者にしない公平さ',
            detail: 'Calling a former manager "toxic" or a coworker "lazy" raises an immediate red flag about how you will talk about this team later. Describe differing priorities neutrally.',
            jaDetail: '前の同僚や上司を「無能」「最悪」と評すると、入社後の協調性に強い懸念を持たれます。立場の違いや優先順位のズレとして中立的に描写します。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Situational Trade-Off: Two Urgent Deadlines Collide (Admin / Finance)',
          weak: 'I would never let anything slip. I would stay until midnight and make sure both managers got everything immediately.',
          strong: 'First I would check whether either request has a hard external cutoff, like payroll or a client wire deadline. If both genuinely collide, I would tell both managers right away instead of going quiet: "I can finish the vendor wire by 2 p.m. and have the draft budget summary to you by 4:30, or flip the order if you align on the higher priority." That way nobody is surprised and the most time-sensitive work moves first.',
          why: 'Replaces unrealistic martyrdom with clear triage criteria and transparent expectation setting.',
          jaWhy: '無理な残業宣言ではなく、外部締切の確認と両者への早めの選択肢提示という実務的な調整力を示しています。',
          speakable: true,
        },
        {
          context: 'Conflict / Disagreement With a Senior Colleague (Engineering / Operations)',
          weak: 'A senior teammate refused to listen to my idea because he was stubborn and stuck in old habits, so I went over his head to our director to prove I was right.',
          strong: 'A senior teammate wanted to ship a quick hotfix directly to production, while I worried it could break our nightly billing export. Rather than arguing in the group channel, I messaged him for five minutes to understand his rollout deadline, then walked through the two edge cases I had spotted in staging. Once he saw the export risk, we agreed to add one targeted check that took twenty minutes and still hit his afternoon release window.',
          why: 'Assumes reasonable intent on both sides, takes the disagreement out of public view, uses concrete evidence, and protects both quality and schedule.',
          jaWhy: '相手の人格を否定せず、公開の場での口論を避けて締切事情を聞いたうえで、ステージングの具体リスクを共有し妥協点を見つけています。',
          speakable: true,
        },
      ],
      phrases: [
        {
          phrase: 'My first move would be to check [safety / hard cutoff / exact impact] before jumping in.',
          register: 'Natural American Spoken',
          note: 'Opens situational answers with calm diagnosis instead of impulsive action.',
          jaNote: '仮定質問で焦って飛びつかず、まず確認すべき基準を示す自然な入り方です。',
        },
        {
          phrase: 'Instead of letting a deadline slip quietly, I would flag the trade-off early and propose a clear order.',
          register: 'Workplace Professional',
          note: 'Signals reliability and proactive communication across any sector.',
          jaNote: '抱え込まず早めにトレードオフを共有して順序を提案する、全業界共通の信頼表現です。',
        },
        {
          phrase: 'I wanted to make sure I understood their constraint first, so I asked [clarifying question].',
          register: 'Natural American Spoken',
          note: 'Shows genuine listening in conflict stories without sounding submissive.',
          jaNote: '対立エピソードで相手の事情や制約を先に確認した姿勢を自然に伝えられます。',
        },
        {
          phrase: 'We kept the focus on the workflow rather than who was right, and agreed on [practical compromise].',
          register: 'Natural American Spoken',
          note: 'Frames resolution around shared operational goals.',
          jaNote: '勝ち負けではなく業務改善に焦点を当てた建設的な着地を示せます。',
        },
      ],
      regionalWatch: {
        en: 'In US and UK workplaces, polite directness when flagging conflicting priorities ("I can deliver A at 2 and B at 4:30, which do you prefer?") is viewed as responsible ownership. Avoiding the word "no" completely until a deadline is already missed is far more damaging than negotiating timing upfront.',
        ja: '欧米の職場では、締切が重なった際に「Aを14時、Bを16時半にできますがどちらを優先しますか」と率直に相談することがプロ意識と見なされます。断りにくさから黙って遅延させるほうが大きく信頼を損ねます。',
      },
      interactive: {
        families: [
          {
            code: 'D',
            name: 'Situational Trade-Offs & Judgment ("What would you do if...?")',
            jaName: '状況判断と優先順位のトレードオフ (What would you do if...?)',
            interviewerTests:
              'How do you think when policies, time, staffing, or competing requests collide in real life?',
            structure:
              '1. Assess / Triage rule → 2. Communicate early to affected people → 3. Practical action step → 4. Follow-up check or prevention.',
            whenNotToUse:
              'Do not answer a purely hypothetical prompt by pretending it never happens ("I would simply make sure we never run short"). Acknowledge the friction and walk through your real decision order.',
            samples: [
              {
                sector: 'Hospitality & Retail',
                question: 'What would you do if two delivery orders are missing items right as a line of six walk-in guests forms at the counter?',
                answer:
                  'First I would make eye contact with the walk-in line and let them know I will be right with them in a minute so nobody feels ignored. Then I would quickly confirm the two missing items with the kitchen expo so they start remaking them immediately, rather than making the drivers wait while I ring up six new orders. While the kitchen drops those items, I would check out the first couple of walk-ins, hand off the corrected bags with a brief sincere apology, and flag to the shift lead if we need a second pair of hands on bagging.',
                followUpProbe: 'What if one of the drivers gets impatient and raises their voice in front of guests?',
                why: 'Interleaves communication, kitchen lead-time, and line flow like someone who has actually worked a real counter.',
              },
              {
                sector: 'Healthcare & Clinical',
                question: 'What would you do if a clinic schedule falls 35 minutes behind and a patient at the desk is getting visibly upset about missing work?',
                answer:
                  'I would step slightly aside with them if possible for privacy, acknowledge the delay plainly without making excuses, and give them an honest wait estimate after checking with the nurse or provider. Then I would offer concrete options: staying in the current slot, switching to an open provider if clinically appropriate, or rebooking the first slot tomorrow morning with a work note if they need one. Keeping them informed every 15 minutes usually matters just as much as the wait itself.',
                followUpProbe: 'What if the provider tells you they still need 20 more minutes with a complex patient?',
                why: 'Respects privacy, avoids blaming the doctor, and gives the patient agency with real clinic options.',
              },
              {
                sector: 'Manufacturing & Logistics',
                question: 'What would you do if a pallet arrives with a cracked safety seal right before the afternoon carrier cutoff?',
                answer:
                  'Safety and inventory accuracy come before hitting a shipping clock. I would pull the pallet into the quarantine lane immediately, photograph the seal and lot number, and check whether we have verified intact stock to fulfill the order before cutoff. At the same time I would notify the shift lead and customer-service desk so if we have to split-ship or delay, the buyer hears from us before the truck leaves.',
                followUpProbe: 'What if a sales rep pressures you to ship it anyway because it looks fine from the outside?',
                why: 'Holds compliance boundaries calmly while still actively protecting the customer relationship.',
              },
              {
                sector: 'Finance & Accounting',
                question: 'What would you do if you spotted a $14,000 duplicate vendor accrual two hours before monthly books lock?',
                answer:
                  'First I would verify the underlying invoice, PO, and payment log so I am certain it is a true duplicate and not a legitimate split shipment. Once confirmed, I would message the accounting manager immediately with the exact document numbers, the proposed reversing journal entry, and the impact on the department total so they can approve the adjustment cleanly before close rather than discovering it after reporting goes out.',
                followUpProbe: 'What if you were not 100% sure whether the warehouse had received a second partial delivery?',
                why: 'Combines evidence verification first with crisp, decision-ready escalation.',
              },
              {
                sector: 'Technology & Engineering',
                question: 'What would you do if an automated alert fires for rising checkout errors 30 minutes before a planned feature demo?',
                answer:
                  'Live customer impact takes priority over an internal demo. I would immediately check the error rate and recent deploys to see if a rollback stops the bleeding, post a quick status note in the incident channel, and alert the demo host early so they know whether we should switch to a staging demo or pause. Once production is stabilized, I would capture logs before restarting anything so we can do a clean root-cause review afterward.',
                followUpProbe: 'How do you decide between rolling back vs. shipping a quick forward fix?',
                why: 'Clear incident triage: protect live users, communicate early, preserve diagnostic evidence.',
              },
            ],
          },
          {
            code: 'E',
            name: 'Collaboration, Disagreement & De-Escalation',
            jaName: '協働・意見対立・クレームや摩擦の鎮静化',
            interviewerTests:
              'When tempers rise or two reasonable people disagree on priorities, do you inflame friction, shut down, or steer toward a workable solution?',
            structure:
              '1. Neutral description of the friction → 2. Listen and de-escalate → 3. Grounded joint fix → 4. Relationship preserved afterward.',
            whenNotToUse:
              'Avoid stories where the conflict was trivial ("we disagreed on where to order lunch") or where you still sound visibly angry at the other person.',
            samples: [
              {
                sector: 'Hospitality & Retail',
                question: 'Tell me about a time you de-escalated an upset customer.',
                answer:
                  'A guest came back to our restaurant counter upset because her takeout order was missing a gluten-free side and she had already driven home ten minutes away. Instead of questioning her receipt, I apologized directly for the miss, checked the ticket so the kitchen could fire the replacement right away, and offered either a quick refund on the side plus a fresh remake or delivery via our courier if she did not want to wait. Keeping my voice steady and giving her the choice took the heat out in under a minute, and we added a highlighter check for allergen mods on our expo tickets.',
                followUpProbe: 'What do you do when a customer asks for something outside store policy?',
                why: 'Stays calm, owns the mistake cleanly, offers practical options, and turns the incident into a small process safeguard.',
              },
              {
                sector: 'Healthcare & Clinical',
                question: 'Describe a disagreement you had with another staff member during a busy shift.',
                answer:
                  'On a heavy clinic afternoon, a colleague at checkout felt our intake team was taking too long per patient, which backed up her scheduling desk. I stepped aside with her during a five-minute lull to compare notes rather than trading sharp messages in the EHR chat. It turned out insurance-card mismatches were causing the extra three minutes, and she did not realize we were verifying them manually. We agreed to flag incomplete insurance updates at check-in with a quick sticky tag so checkout could batch-verify while patients waited, and the tension disappeared the same week.',
                followUpProbe: 'How did you keep that five-minute talk from sounding defensive?',
                why: 'Moves friction off tense chat threads into a brief factual exchange that solves the root bottleneck.',
              },
              {
                sector: 'Manufacturing & Logistics',
                question: 'Tell me about a time two shifts or departments were blaming each other.',
                answer:
                  'Day shift and night shift at our warehouse kept clashing because pallets left in the staging lane were missing wrap labels, forcing the incoming shift to recount them. Both sides felt rushed at handoff. I walked the handoff with the night lead for two evenings so we could see where the bottleneck actually hit: our label printer jammed whenever we swapped rolls near shift change. We moved roll replacement up by 30 minutes and added a five-line whiteboard handoff log. Complaints dropped almost immediately because neither shift felt set up to fail.',
                followUpProbe: 'How did you get the night lead on board if they thought day shift was complaining?',
                why: 'Finds the physical workflow bottleneck underneath interpersonal blame.',
              },
              {
                sector: 'Finance & Corporate Ops',
                question: 'Tell me about a time a stakeholder pushed back on your numbers or process.',
                answer:
                  "A regional sales manager pushed back on my quarterly expense variance sheet because he felt travel overages were distorted by a one-time trade show. Rather than defending my spreadsheet line by line, I walked through the raw receipts with him for fifteen minutes and saw he had a fair point about how conference booth shipping had been coded. We separated recurring travel from one-time event freight into two clean rows. Finance kept full accuracy, and he felt his team's performance was represented fairly in the review.",
                followUpProbe: 'What would you have done if the receipts had actually shown unapproved spend instead?',
                why: 'Demonstrates intellectual honesty and separates accounting accuracy from ego.',
              },
              {
                sector: 'Technology & Engineering',
                question: 'Tell me about a technical disagreement you had with a teammate.',
                answer:
                  'During a search-service refactor, a teammate preferred introducing a new caching layer immediately while I thought fixing two missing database indexes would solve 90% of the latency with far less maintenance. We were going in circles in PR comments, so I proposed a two-hour timebox to benchmark the index change on realistic production-sized data. The benchmark brought p95 latency from 1.8 seconds down to 210 milliseconds, so we shipped the simpler fix first and documented the caching thresholds for if traffic triples later.',
                followUpProbe: 'Tell me about a time when the data showed your teammate was right instead.',
                why: 'Uses timeboxed empirical testing rather than opinionated debate, and keeps future scaling respected.',
              },
            ],
          },
        ],
      },
    },
    practice: {
      title: 'Map a Calm Trade-Off or De-Escalation Response',
      jaTitle: '冷静な優先順位判断・対立解消の回答を組み立てる',
      prompt:
        'Choose either (A) a realistic dilemma from your target field ("What would you do if two urgent tasks collide or a mistake happens mid-shift?") OR (B) a real disagreement/frustrated person you handled calmly. Draft a spoken response that names your triage rule or listening step and avoids blaming anyone.',
      jaPrompt:
        '(A) 志望職種で起こりうる緊急のトレードオフへの対処、または (B) 実際に摩擦やクレームを落ち着いて収めた経験のどちらかを選び、判断基準や傾聴ステップが伝わる話し言葉で下書きしてください。相手を悪者にしない中立表現を意識しましょう。',
      quickCheck: {
        question: 'When describing a workplace conflict in an interview, which framing builds the most trust?',
        jaQuestion: '面接で職場での意見対立を語る際、最も信頼を高める伝え方はどれですか？',
        options: [
          'Explain why your coworker was unreasonable so the interviewer sees it was not your fault.',
          'Claim you have never had a single disagreement with anyone at work because you always agree.',
          'Describe the competing operational priorities neutrally, show how you listened first, and explain the practical compromise you reached.',
        ],
        correctIndex: 2,
        explanation:
          'Denying all workplace friction sounds unrealistic, while blaming teammates signals poor judgment. Neutral framing of competing constraints plus active listening shows real maturity.',
        jaExplanation:
          '対立が一度もないという回答は不自然であり、同僚への責任転嫁は協調性への懸念を生みます。優先順位の違いを中立的に述べ、傾聴と合意形成の過程を語るのが最も信頼されます。',
      },
      checklist: [
        {
          en: 'States a clear priority or triage criterion (safety, hard external deadline, customer/patient impact) rather than vague effort.',
          ja: '曖昧な努力論ではなく、安全・外部締切・顧客影響などの明確な優先基準を示している。',
        },
        {
          en: 'Includes an early communication or active-listening step before defending your own view.',
          ja: '自己弁護より先に、早めの共有や相手の事情を聞くステップが入っている。',
        },
        {
          en: 'Avoids insulting or stereotyping former coworkers, bosses, or customers.',
          ja: '過去の同僚・上司・顧客を悪く言わず中立的に描写している。',
        },
        {
          en: 'Ends with a workable outcome or concrete prevention habit.',
          ja: '現実的な解決策または再発防止の工夫で締めくくっている。',
        },
      ],
      sampleStarter:
        'When [brief friction or competing deadline], my first step was to [verify constraint / listen to the other perspective]. Once I understood [key fact or priority], I proposed [practical adjustment or sequence]. That kept [key deliverable or relationship] on track, and afterward we [small safeguard].',
    },
  },
  {
    id: '12-mistakes-weaknesses-gaps',
    number: 12,
    stageId: 'stage-4',
    kind: 'family-lab',
    title: 'Question Families F & G: Mistakes, Real Weaknesses, Gaps & Career Pivots',
    jaTitle: '質問ファミリーF・G: ミスの説明責任・誠実な弱み・ブランクとキャリア転換',
    subtitle: 'Own a real mistake cleanly, reject backfiring humblebrags, and explain layoffs, gaps, or career changes calmly without apologizing for your life.',
    jaSubtitle: '過去のミスを隠さず学びにつなげ、逆効果になる「謙遜を装った自慢 (humblebrag)」を避け、離職期間や異業種転換を落ち着いて説明する技術を学びます。',
    estimatedMinutes: 16,
    study: {
      coreInsight: {
        en: 'Interviewers ask about mistakes, weaknesses, and resume gaps to measure self-awareness, honesty, and whether you actually learn from feedback. Research by Sezer, Gino, and Norton (2018) found that over three-quarters of job candidates use "humblebrags" (such as "I am too much of a perfectionist" or "I work too hard"), yet evaluators consistently rate straightforward, candid weaknesses higher in both likability and perceived competence. A real, non-disqualifying weakness paired with a concrete working habit beats fake perfection every time.',
        ja: '失敗・弱み・ブランクに関する質問は、自己認識力とフィードバックからの学習力を見るためのものです。Sezerらの研究 (2018) でも、面接で多用される「完璧主義すぎる」「働きすぎる」といった謙遜を装った自慢 (humblebrag) は、率直に実際の課題を語る場合より好感度も有能さの評価も下げることが示されています。致命的でない実際の弱みと、今実践している具体対策を淡々と示すのが最も誠実で有効です。',
      },
      employerLens: {
        title: 'How candid answers build credibility faster than polished facades',
        jaTitle: '取り繕わない誠実さが信頼につながる理由',
        points: [
          {
            label: 'Fast accountability without self-destruction',
            jaLabel: '言い訳せず、卑下しすぎない説明責任',
            detail: 'Owning a mistake in one clear sentence ("I misread the cutoff date and delayed the shipment") shows emotional stability. Endless apologizing or blaming tools makes interviewers uneasy.',
            jaDetail: '「締切日を見落とし出荷が遅れました」と一文で認め、修正と仕組み化を語る姿勢は安定感を示します。過度な自己否定や責任転嫁は不安を与えます。',
          },
          {
            label: 'Real, trainable, non-core weakness',
            jaLabel: '中核業務を致命的に損なわない、改善中の本当の弱み',
            detail: 'Pick an authentic stretch area (e.g., speaking up concisely in senior rooms, delegating routine prep instead of doing it yourself, ramping on a secondary tool) that does not disqualify you from day-one basics.',
            jaDetail: '「会計職なのに計算が苦手」のような致命的欠点は避けつつ、「役員会議での簡潔な発言」「抱え込みがちな作業の委譲」など実際に改善中の課題を選びます。',
          },
          {
            label: 'Matter-of-fact gap and layoff explanations',
            jaLabel: 'ブランクやレイオフは簡潔かつ淡々と',
            detail: 'Layoffs, caregiving, health recovery, relocation, or study breaks are normal adult realities. Give one calm factual sentence, mention how you stayed sharp or ready, and pivot back to today.',
            jaDetail: '会社都合の人員削減・介護・療養・移住・学習期間は珍しいことではありません。事実を一文で述べ、現在の就業準備が整っていることを伝えて前向きに現在へ戻します。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Question: "What is a real area you are still working to improve?"',
          weak: 'Honestly, my biggest weakness is that I am a perfectionist and I care way too much about doing an amazing job for my employer.',
          aiTrap: 'Sometimes I get overly absorbed in exceeding KPIs because I am deeply passionate about driving continuous excellence.',
          strong: 'In my first year coordinating vendor deliveries, I tended to keep minor delays to myself while trying to fix them solo, which meant my manager got surprised when a carrier missed a window. Over the past year I built a simple rule: if a shipment is still unresolved two hours before cutoff, I send a three-line status note with our backup option. I still have to catch that instinct to fix everything quietly first, but my team has had zero last-minute surprises since.',
          why: 'Honest, recognizable workplace habit (holding problems too long), concrete behavioral guardrail, and verifiable improvement.',
          jaWhy: '「一人で抱え込みがち」というリアルな課題を認め、締切2時間前に3行で報告する具体ルールと改善結果を示しています。',
          speakable: true,
        },
        {
          context: 'Question: "I see an eight-month gap on your resume last year. Can you share what you were doing?"',
          weak: 'Yeah, sorry about that, I know it looks really bad. My mom got sick and then I got really discouraged sending out applications and nobody called back.',
          strong: 'I stepped back for seven months to handle full-time caregiving for a family member after surgery. That situation is fully settled now with long-term support in place. During the last couple of months I refreshed my Excel reporting skills and renewed my food-safety certification, and I am ready for a steady full-time schedule again.',
          why: 'Dignified, concise, answers the unspoken reliability question ("Are you fully available now?"), and avoids oversharing private medical details.',
          jaWhy: '謝罪や過度な個人情報に踏み込まず、介護が落ち着きフルタイム勤務の準備が整っていることを落ち着いて明確に伝えています。',
          speakable: true,
        },
      ],
      phrases: [
        {
          phrase: 'That mistake was on me: I [exact factual miss] instead of [what you should have checked].',
          register: 'Candid Professional',
          note: 'Clean ownership with zero blame-shifting and zero dramatic self-punishment.',
          jaNote: '責任転嫁も過剰な卑下もせず、事実として潔く認める一言です。',
        },
        {
          phrase: 'One habit I genuinely have to watch is [real weakness]. What has helped in practice is [concrete guardrail].',
          register: 'Natural American Spoken',
          note: 'Replaces humblebrags with mature self-awareness and an active system.',
          jaNote: '謙遜自慢を避け、実際の癖と具体的な対策ルールをセットで伝える自然な表現です。',
        },
        {
          phrase: 'My role was impacted during a company-wide restructuring in [month], along with [team context]. Since then I have [productive focus].',
          register: 'Calm Neutral',
          note: 'Plainspoken, stigma-free way to address a layoff without sounding defensive.',
          jaNote: 'レイオフや人員整理を卑屈にならず事実ベースで端的に説明できます。',
        },
        {
          phrase: 'I took [timeframe] off for a family caregiving commitment, which is now completely resolved, and I am excited to be back on a consistent schedule.',
          register: 'Calm Neutral',
          note: 'Respects your privacy while reassuring the employer about current availability.',
          jaNote: 'プライバシーを守りつつ、現在の勤務可能性を安心させる伝え方です。',
        },
      ],
      regionalWatch: {
        en: 'In the US, Canada, UK, and EU, employers are legally restricted from asking invasive questions about medical conditions, pregnancy, or family plans, so you never owe detailed personal disclosures when explaining a gap. In Japan, job gaps and short tenures are scrutinized more closely, making a calm, chronological, forward-focused summary plus proof of ongoing skill readiness especially valuable.',
        ja: '北米・英国・欧州では健康状態や家族計画に踏み込む質問は法的に制限されており、ブランク説明でも詳細な私的事情を話す義務はありません。一方、日本採用では離職期間への関心が高いため、事実の簡潔な整理と直近のスキル準備・就業意欲の安定性を添えると安心感が高まります。',
      },
      interactive: {
        families: [
          {
            code: 'F',
            name: 'Mistakes, Accountability & Receiving Feedback',
            jaName: 'ミスの振り返り・説明責任・フィードバックの受容',
            interviewerTests:
              'When you make an honest error or receive blunt critique, do you hide it, blame others, collapse emotionally, or fix it and update your habits?',
            structure:
              '1. Real mistake stated plainly → 2. Immediate containment/fix → 3. Systemic habit changed so it did not repeat.',
            whenNotToUse:
              'Do not pick a "fake mistake" where you were actually a hero, and do not pick an unresolved integrity violation (like falsifying safety or clinical logs).',
            samples: [
              {
                sector: 'Hospitality & Retail',
                question: 'Tell me about a mistake you made on a busy shift and how you handled it.',
                answer:
                  'Early in my shift-lead role, I forgot to update our weekend schedule board after approving a server swap, so we opened Saturday brunch one person short. That was completely my miss. I told the manager right away, took two sections myself while the host paced seating by five minutes, and called our on-call backup who came in two hours later. Afterward I stopped approving swaps verbally and moved every change into one shared calendar checked every Thursday afternoon.',
                followUpProbe: 'How did the server whose swap you missed react?',
                why: 'Real operational consequence, immediate transparency, hands-on recovery, and a lasting workflow habit.',
              },
              {
                sector: 'Healthcare & Clinical',
                question: 'Tell me about a piece of constructive feedback you received and acted on.',
                answer:
                  'During my first clinical rotation, my preceptor pointed out that my shift handoffs were accurate but too long because I read every normal lab value instead of leading with exceptions and pending orders. At first I felt a little flustered because I was trying to be thorough, but she was right: busy oncoming nurses need red flags first. I started organizing my sheet with SBAR priorities at the top, and within two weeks my handoffs dropped from six minutes per patient to two while staying clearer.',
                followUpProbe: 'How do you make sure speeding up handoffs does not skip subtle baseline context?',
                why: 'Shows genuine openness to critique and measurable improvement in clinical communication.',
              },
              {
                sector: 'Finance & Accounting',
                question: 'Describe a time you caught or made an error in a report or reconciliation.',
                answer:
                  'In my second year as a junior analyst, I copied a quarterly budget tab forward and missed updating one cell range on a freight subtotal, which understated regional logistics costs by $6,500 in a draft deck. I spotted it myself an hour after emailing the draft to our director. Rather than hoping nobody noticed, I sent a brief correction email right away flagging the exact slide, the corrected number, and the clean file, and I added a check-sum reconciliation row to my template before anything leaves my desk.',
                followUpProbe: 'How do you balance speed and error checks during tight close weeks?',
                why: 'Highlights integrity under time pressure and concrete spreadsheet controls.',
              },
              {
                sector: 'Technology & Engineering',
                question: 'Tell me about a bug or outage you caused and what changed afterward.',
                answer:
                  'I once pushed a database migration that locked a heavily written orders table for about four minutes during midday traffic, causing checkout timeouts. I rolled back the migration immediately with our on-call lead, posted a factual summary in the support channel, and wrote the postmortem without minimizing my part. Since then, I always check lock behavior on staging with production-like volume and added a migration linting step to our CI pipeline so unsafe locks get caught before merge.',
                followUpProbe: 'What did your team change in code review after that postmortem?',
                why: 'Mature engineering accountability: fast mitigation, blameless postmortem, automated guardrail.',
              },
            ],
          },
          {
            code: 'G',
            name: 'Real Weaknesses, Employment Gaps, Layoffs & Career Pivots',
            jaName: '誠実な弱み・ブランク・レイオフ・異業種キャリア転換',
            interviewerTests:
              'Are you candid and self-aware about real limitations, and does your path into this role make grounded practical sense?',
            structure:
              'Weakness: Real non-disqualifying stretch area + Concrete habit you use now. Gap/Pivot: One calm factual line + Relevant preparation/transfer + Present readiness.',
            whenNotToUse:
              'Never invent medical excuses, never lie about employment dates, and never frame a career pivot as running away from a "horrible" industry.',
            samples: [
              {
                sector: 'Retail to Operations Pivot',
                question: 'You are coming from retail store management into an office operations coordinator role. Why make that switch?',
                answer:
                  'Over four years managing a retail store, I realized the parts of the week I looked forward to most were vendor purchase orders, weekly labor scheduling, and reconciling inventory variances rather than evening floor sales. I already handle daily spreadsheet tracking and supplier follow-ups, and I recently completed an intermediate Excel course covering XLOOKUP and PivotTables. Moving into dedicated operations lets me focus full-time on the scheduling and logistics work I am strongest at.',
                followUpProbe: 'What part of shifting from an active store floor to a desk role do you think will take the most adjustment?',
                why: 'Bridges transferable daily work directly instead of sounding like an uncertain escape.',
              },
              {
                sector: 'Post-Layoff Tech Engineer',
                question: 'Can you walk me through why you left your last company in March?',
                answer:
                  'Sure. The company closed its Seattle mobile office in March as part of a 25% workforce reduction, so my whole six-person squad was let go. My manager actually offered to serve as a reference. Over the last two months I have been selective about finding a stable product team, and I kept my skills fresh by contributing bug fixes to an open-source PostgreSQL tooling library.',
                followUpProbe: 'What are you prioritizing differently in your search this time around?',
                why: 'Matter-of-fact, zero bitterness, signals strong standing with former leadership.',
              },
              {
                sector: 'Healthcare / Returning After Gap',
                question: 'What is a genuine weakness you have worked on in your career?',
                answer:
                  'Earlier in my clinic career I tended to say yes to covering extra shifts or side tasks even when my plate was already full, which made my charting run past closing. I had to learn that saying yes automatically is not actually helpful if accuracy slips. Now I check my remaining patient load before committing and give a clear alternative, like "I can cover intake after 3 p.m. once these charts are closed."',
                followUpProbe: 'How do you handle it when a supervisor still urgently needs coverage?',
                why: 'Honest, common, relatable weakness paired with realistic boundary communication.',
              },
              {
                sector: 'Research to Applied Data / Industry Pivot',
                question: 'Where do you see the biggest learning curve moving from a university lab into a commercial analytics team?',
                answer:
                  'Honestly, pacing for business decisions rather than journal-level perfection. In graduate research, spending two extra weeks tuning a statistical model for a 1% edge is normal. In commercial operations, a clean, transparent 80% answer delivered on Tuesday often beats a perfect model delivered next month. I practiced scoping tighter milestones during my summer consulting project, and I plan to check decision deadlines early with stakeholders here.',
                followUpProbe: 'Tell me about a time you shipped a "good enough" analysis on a short timeline.',
                why: 'Preempts the exact concern hiring managers have about academic candidates with refreshing clarity.',
              },
            ],
          },
        ],
        humblebragQuiz: [
          {
            statement: 'My biggest weakness is honestly that I am too much of a perfectionist and I just care too deeply about every detail.',
            isHumblebrag: true,
            why: 'Classic disguised brag ("perfectionist / care too much"). Research shows interviewers read this as insincere and evasive.',
            jaWhy: '「完璧主義・思い入れが強すぎる」は典型的な謙遜自慢であり、誠実さや自己認識の低さと受け取られがちです。',
          },
          {
            statement: 'I tend to draft longer emails than needed when explaining technical trade-offs, so I now write a two-line summary at the top and trim before hitting send.',
            isHumblebrag: false,
            why: 'Candid, relatable communication habit that does not disqualify you, paired with a specific, verifiable habit you actually practice.',
            jaWhy: '致命的ではない実務上の癖を素直に認め、冒頭2行の要約と推敲という具体策を添えた誠実な回答です。',
          },
          {
            statement: 'Sometimes I just work too hard and forget to take breaks because I am so committed to hitting every single goal.',
            isHumblebrag: true,
            why: 'Disguised self-praise ("work too hard / too committed") that avoids naming an actual trainable skill gap and can even signal burnout risk.',
            jaWhy: '「働きすぎる」は自慢を装った回避回答と見なされるうえ、タイムマネジメントや燃え尽きリスクの懸念も招きます。',
          },
          {
            statement: 'Presenting off-the-cuff to senior leadership still makes me speak faster than I should, so I bring three bullet prompts on an index card and intentionally pause after each point.',
            isHumblebrag: false,
            why: 'Honest, grounded, human, and demonstrates active self-coaching without undermining core job readiness.',
            jaWhy: '経営層への即興説明で早口になるという現実的な課題と、メモと意識的な間合いという具体的な対処法が納得感を生みます。',
          },
          {
            statement: 'I guess my weakness is that I expect everyone around me to match my extremely high standards of excellence.',
            isHumblebrag: true,
            why: 'Combines self-flattery with a red flag for poor teamwork and rigidity toward colleagues.',
            jaWhy: '自分の基準の高さを誇示しつつ、同僚への不寛容さや協調性不足の懸念まで招く典型的なNGパターンです。',
          },
        ],
      },
    },
    practice: {
      title: 'Draft a Candid Weakness Statement (Zero Humblebrags)',
      jaTitle: '謙遜自慢ゼロの誠実な弱み回答を作成する',
      prompt:
        'Name one real, non-disqualifying work habit or secondary skill you are actively improving. Follow the 3-part pattern: (1) plain statement of the real habit, (2) brief concrete impact it used to cause, (3) the specific system or guardrail you use today.',
      jaPrompt:
        '職務遂行に致命的ではない実際の課題や改善中の業務習慣を1つ選び、(1) 課題の率直な言語化、(2) かつて起きていた小さな支障、(3) 現在実践している具体的な工夫・仕組み、の3段階で下書きしましょう。',
      quickCheck: {
        question: 'Why did Sezer, Gino, and Norton (2018) find that interview humblebrags ("I am too much of a perfectionist") backfire?',
        jaQuestion: 'Sezerらの研究 (2018) で、面接における「完璧主義すぎる」などの謙遜自慢 (humblebrag) が逆効果になると示された理由は何ですか？',
        options: [
          'Because interviewers only hire candidates who admit to severe, job-disqualifying flaws.',
          'Because evaluators detect the insincerity, lowering ratings of both likability and perceived competence compared to straightforward candor.',
          'Because perfectionism is illegal to discuss in structured hiring panels.',
        ],
        correctIndex: 1,
        explanation:
          'Humblebrags fail on both fronts: they sound calculated (hurting likability) and dodge genuine reflection (hurting perceived competence). Plain candor with a real habit wins.',
        jaExplanation:
          '謙遜を装った自慢は計算高さが見透かされて好感度を下げ、同時に自己客観視ができていない印象を与えて有能さの評価も落とします。',
      },
      workspaceAction: {
        label: 'Save Candid Weakness Note to Career Kit',
        jaLabel: '弱みの誠実な伝え方を保存',
        targetSection: 'stories',
        saveTarget: 'weaknessDraft',
      },
      checklist: [
        {
          en: 'Avoids all disguised brags ("perfectionist", "work too hard", "care too much").',
          ja: '「完璧主義」「働きすぎ」「気配りしすぎ」などの謙遜自慢を避けている。',
        },
        {
          en: 'Does not disqualify you from the core daily requirement of the job.',
          ja: '志望職種の中核業務に致命的な支障をきたす欠点を選んでいない。',
        },
        {
          en: 'Includes a concrete, repeatable habit or tool you actually use to manage it.',
          ja: '精神論ではなく、実際に実践している具体的な仕組みやルールを述べている。',
        },
        {
          en: 'Tone is calm and matter-of-fact rather than apologetic or anxious.',
          ja: '卑屈に謝りすぎず、落ち着いた客観的なトーンで書かれている。',
        },
      ],
      sampleStarter:
        'One real habit I have had to work on is [specific non-core work habit]. Earlier in my role, that meant [small concrete friction]. Over the past [timeframe], I started [practical system or check], which has helped me [observable improvement] even though I still stay mindful of it during busy weeks.',
    },
  },
  {
    id: '13-ownership-unexpected-questions',
    number: 13,
    stageId: 'stage-4',
    kind: 'family-lab',
    title: 'Question Families H, I & J: Prioritization, "I Don\'t Know" & Asking Strong Questions',
    jaTitle: '質問ファミリーH・I・J: 主体性と優先順位・「知らない」への誠実対応・鋭い逆質問',
    subtitle: 'Show leadership without a manager title, answer unfamiliar questions honestly without bluffing, and use your final questions to inspect real working conditions.',
    jaSubtitle: '役職がなくても発揮できる主体性、知らない質問で知ったかぶりをせず信頼を得る3段階対応、そして職場の実態を見抜く逆質問を学びます。',
    estimatedMinutes: 16,
    study: {
      coreInsight: {
        en: 'Strong candidates stand out in three overlooked places: showing quiet ownership without needing a supervisor title (Family H), handling unfamiliar or curveball questions without bluffing via "Honest Boundary + Adjacent Transfer + Verification Path" (Family I), and treating the closing "What questions do you have for us?" as genuine two-way due diligence rather than a formality (Family J).',
        ja: '面接で確かな差がつく3つの領域があります。管理職でなくても現場を良くする主体性 (ファミリーH)、未知の質問で知ったかぶりをせず「誠実な境界線＋近い経験＋確認手順」で応じる力 (ファミリーI)、そして最後の逆質問を形式的なお世辞ではなく職場の実態確認として活かす力 (ファミリーJ) です。',
      },
      employerLens: {
        title: 'Why honesty under uncertainty and sharp closing questions carry outsized weight',
        jaTitle: '不確実な場面での誠実さと逆質問が強く評価される理由',
        points: [
          {
            label: 'Bluffing is far riskier than saying "I have not used that yet"',
            jaLabel: '知ったかぶりは「未経験」よりはるかに危険',
            detail: 'In clinical, safety, finance, and technical roles, someone who fakes an answer during an interview looks dangerous on the job. Clear boundaries plus how you verify facts earn deep trust.',
            jaDetail: '医療・安全管理・経理・技術職において、不確かなことを推測で言い切る姿勢は現場での重大事故リスクと見なされます。境界線を明示し確認手順を示すほうが信頼されます。',
          },
          {
            label: 'Informal leadership happens at every pay grade',
            jaLabel: '主体性は役職を問わず現場で発揮される',
            detail: 'Orienting a new cashier, noticing a broken storage label, or drafting a shift handoff checklist are concrete examples of leadership even if you have never managed direct reports.',
            jaDetail: '新人レジ担当のフォロー、破損ラベルの発見、引き継ぎメモの整備など、部下がいなくても主体性とリーダーシップは十分に示せます。',
          },
          {
            label: 'Your closing questions reveal how you think about the job',
            jaLabel: '逆質問の質は「入社後の働き方」の鏡',
            detail: 'Asking about 90-day expectations, team bottlenecks, or onboarding shows you are picturing real daily work rather than just hoping to pass a test.',
            jaDetail: '入社90日の期待水準や現場の現在の課題、オンボーディング体制を尋ねることで、実務を具体的に見据える候補者だと伝わります。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Family I: Unfamiliar Tool or Regulation Question ("Have you worked with SAP warehouse modules?")',
          weak: 'Oh yes, totally, I am a fast learner and pretty much know all ERP systems so SAP is super easy for me.',
          strong: 'I have not worked directly in SAP yet. My day-to-day experience has been in NetSuite and Manhattan WMS for purchase-order receiving and cycle counts, so I understand the underlying inventory logic. Before running live transactions in SAP, I would review your team SOPs and shadow a couple of receiving entries in a test environment to make sure I match your exact posting codes.',
          why: 'Uses the exact 3-step formula: Honest Boundary ("have not worked in SAP yet") + Adjacent Transfer (NetSuite/Manhattan receiving logic) + Verification Path (SOPs + shadow in test environment).',
          jaWhy: '「未経験の明示」「類似システムでの実務理解」「SOP確認とテスト環境での確認手順」の3段階で、知ったかぶりゼロの安心感を出しています。',
          speakable: true,
        },
        {
          context: 'Family J: Closing Questions ("What questions do you have for us?")',
          weak: 'No, I think you covered everything! Oh wait, what does your company do again? Actually, how many vacation days do I get right away?',
          aiTrap: 'What makes someone a truly inspirational culture champion who embodies your visionary core values here?',
          strong: 'Two quick questions. First, if someone steps into this role and does a solid job over the first 90 days, what specific problem gets easier for the team? Second, how is training structured during the first two weeks when shifts get busy?',
          why: "Grounded, respects the interviewer's time, reveals real expectations and whether onboarding is actually supported.",
          jaWhy: '入社90日後にチームがどう楽になるか、繁忙期の新人研修がどう回るかという、実務の本質と職場の健全性を両方見抜ける質問です。',
          speakable: true,
        },
      ],
      phrases: [
        {
          phrase: 'I have not handled [X] directly yet. The closest work I have done is [Y], so my first step would be to check [verification source].',
          register: 'Honest Boundary Formula',
          note: 'Reliable three-part response whenever a question hits a genuine gap in your experience.',
          jaNote: '未経験のツールや領域を聞かれたときに信頼を守り抜く3段階フレーズです。',
        },
        {
          phrase: 'I did not have a formal lead title, so I focused on keeping [process/onboarding] clear for everyone on shift.',
          register: 'Natural American Spoken',
          note: 'Frames informal leadership without inflating your job title.',
          jaNote: '役職を盛らずに現場の主体的な貢献を自然に表現できます。',
        },
        {
          phrase: 'Looking ahead to the first 90 days, what separates solid performance from really helpful performance in this seat?',
          register: 'Natural American Spoken',
          note: 'High-signal closing question that works across service, office, clinical, and technical roles.',
          jaNote: '接客・事務・医療・技術どの職種でも具体的な期待値を引き出せる強力な逆質問です。',
        },
        {
          phrase: 'What is one recurring bottleneck the team is hoping this hire will help smooth out?',
          register: 'Natural American Spoken',
          note: 'Uncovers the real pain point behind the job posting.',
          jaNote: '求人票の行間にある「現場が本当に困っている課題」を率直に聞けます。',
        },
      ],
      regionalWatch: {
        en: 'Saying "I have no questions" at the end of a US, Canadian, or UK interview is commonly misread as low interest or weak preparation. Prepare 4 to 5 grounded questions beforehand so that even if three get answered during the conversation, you still have two fresh ones left.',
        ja: '英語圏の面接で「特に質問はありません」と終えると、関心の薄さや準備不足と受け取られがちです。会話中にいくつか解消されても困らないよう、事前に4〜5個用意しておくと安心です。',
      },
      interactive: {
        families: [
          {
            code: 'H',
            name: 'Ownership, Prioritization & Informal Leadership',
            jaName: '主体性・優先順位付け・役職にとらわれないリーダーシップ',
            interviewerTests:
              'Do you notice problems and support teammates without waiting to be micromanaged or handed a formal supervisor title?',
            structure:
              '1. Unowned gap or recurring drag noticed → 2. Practical initiative taken without stepping on toes → 3. Lasting benefit to teammates or customers.',
            whenNotToUse:
              'Do not invent a story where you bypassed your manager recklessly. Good informal leadership checks alignment before changing shared rules.',
            samples: [
              {
                sector: 'Hospitality & Retail',
                question: 'Tell me about a time you stepped up without being asked.',
                answer:
                  'We had three new evening cashiers start during holiday week, and everyone kept pausing lines to ask how to look up loyalty discounts and tax-exempt receipts. I was an associate, not a manager, so I asked our store lead if I could type up a half-page laminated cheat sheet for each register. She reviewed it in five minutes, we taped it under the counter edge, and new hires stopped needing backup calls every ten minutes during evening rushes.',
                followUpProbe: 'How did you make sure the cheat sheet stayed accurate when holiday promos ended?',
                why: 'Checked with the lead first, solved a visible floor drag, and helped new colleagues cleanly.',
              },
              {
                sector: 'Healthcare & Clinical',
                question: 'How do you prioritize when multiple requests land at the same time on a busy unit?',
                answer:
                  "I triage in three tiers: immediate clinical safety first, time-sensitive medications or provider orders second, and routine documentation or supply restocking third. On a shift where two discharges and an incoming admission overlapped, I checked the incoming patient's vitals first, asked our unit clerk to print the discharge packets while I walked through medication instructions, and documented cleanly right afterward so nothing carried over to night shift.",
                followUpProbe: 'How do you communicate when you need to delegate a task to a busy tech or clerk?',
                why: 'Concrete clinical triage hierarchy plus respectful coordination across roles.',
              },
              {
                sector: 'Management & Operations',
                question: 'Tell me about a time you improved a workflow across multiple people.',
                answer:
                  'Our customer-onboarding specialists were spending Monday mornings digging through scattered Slack threads to see which new accounts were missing paperwork. I pulled two reps together for twenty minutes to list the five recurring blockers, set up a simple shared status board sorted by launch date, and moved our Monday check-in to a 10-minute standup focused only on blocked accounts. Launch delays dropped noticeably over the next month without adding any extra meetings.',
                followUpProbe: 'What did you do if one rep forgot to update the status board?',
                why: "Collaborative diagnosis, lightweight fix, respects everyone's time.",
              },
            ],
          },
          {
            code: 'I',
            name: 'Unexpected, Curveball & Boundary Questions ("I Don\'t Know")',
            jaName: '想定外の質問・未経験領域への誠実な境界線対応',
            interviewerTests:
              'When pushed past the edge of your knowledge, do you panic, fabricate an answer, or show calm intellectual honesty and solid troubleshooting instincts?',
            structure:
              '1. Honest Boundary ("I have not done X directly yet") → 2. Adjacent Transfer (closest related concept or tool) → 3. Verification Path (how you would check docs, data, or a senior teammate before acting).',
            whenNotToUse:
              'Do not use "I do not know" as a conversation stopper ("Nope, never done that. Next?"). Always pair honesty with how you reason and verify.',
            samples: [
              {
                sector: 'Manufacturing & Trades',
                question: 'Have you calibrated our exact model of automated torque wrench before?',
                answer:
                  'Not that exact digital model yet. I have run daily calibration checks on pneumatic torque tools and logged tolerances for ISO audits, so I am familiar with torque-curve verification and lock-out steps when a tool drifts out of spec. On day one I would pull the manufacturer calibration sheet and walk through the first cycle with the QA tech before signing off any line tools.',
                followUpProbe: 'What would you do if a tool failed mid-shift and production was waiting?',
                why: 'Zero bluffing on safety-critical equipment, strong transferable QA discipline.',
              },
              {
                sector: 'Technology & Engineering',
                question: 'How would you tune Kafka partition rebalancing if consumer lag spikes during a deploy?',
                answer:
                  'I want to be straightforward: I have used RabbitMQ and SQS in production rather than Kafka directly, so I would not guess at Kafka-specific config flags off the top of my head. From working with distributed queues, I know rebalancing spikes usually come from slow message processing exceeding heartbeat timeouts or rolling restarts happening too fast. My first step would be checking consumer processing duration and broker logs, reviewing the cooperative sticky assignor settings in our runbook, and testing changes in staging before touching prod.',
                followUpProbe: 'In RabbitMQ or SQS, how did you diagnose a sudden consumer backlog?',
                why: 'Textbooks could not teach better technical integrity: clear boundary, strong systems intuition, safe verification path.',
              },
              {
                sector: 'Scientific Research & Academia',
                question: 'Have you ever run a Bayesian hierarchical survival model on censored clinical follow-up data?',
                answer:
                  'I have not built a Bayesian survival model from scratch yet. Most of my modeling has been Cox proportional hazards and mixed-effects regression in R, so I am comfortable with censoring assumptions and checking proportionality diagnostics. If this project uses Stan or brms for hierarchical priors, I would start by checking prior predictive distributions against our baseline cohort and reviewing convergence diagnostics with the biostatistician before interpreting posteriors.',
                followUpProbe: 'How did you handle informative censoring in your Cox models?',
                why: 'Shows genuine statistical rigor without pretending to hold expertise you do not have yet.',
              },
            ],
          },
          {
            code: 'J',
            name: 'High-Signal Questions to Ask Interviewers',
            jaName: '職場の実態と期待を見抜く逆質問',
            interviewerTests:
              'Are you evaluating whether this role genuinely fits you, and do you understand the real operational challenges of the work?',
            structure:
              'Brief context anchor (optional 1 clause) + Direct, open-ended question about expectations, workflow, team habits, or training.',
            whenNotToUse:
              'Do not ask basic facts visible on the homepage ("What products do you sell?"), do not interrogate interviewers aggressively, and save granular benefits negotiation until an offer is on the table (though asking about shift pattern or posted pay range early is completely fair).',
            samples: [
              {
                sector: 'Hospitality & Retail',
                question: 'Candidate question for a Store or Kitchen Manager',
                answer:
                  'How far in advance are weekly schedules usually posted, and what does the first week of training look like for someone learning your POS and closing checklist?',
                followUpProbe: 'Listen for whether training is structured or "sink or swim."',
                why: 'Tests two realities that make or break hourly jobs: schedule predictability and real onboarding.',
              },
              {
                sector: 'Healthcare & Clinical',
                question: 'Candidate question for a Nurse Manager or Clinic Director',
                answer:
                  'What does a typical patient-to-staff ratio look like on busy days, and how long is the preceptorship or orientation period before taking a full assignment?',
                followUpProbe: 'Listen for honest staffing numbers vs. vague evasions.',
                why: 'Protects patient safety and your own sustainability while sounding deeply professional.',
              },
              {
                sector: 'Administration, Finance & Operations',
                question: 'Candidate question for a Hiring Manager',
                answer:
                  'What is one recurring workflow bottleneck or messy handoff this team is hoping to clean up over the next six months?',
                followUpProbe: 'Follow up gently with how the role connects to that bottleneck.',
                why: 'Surfaces real priorities and often tells you what will matter most in later rounds.',
              },
              {
                sector: 'Technology & Engineering',
                question: 'Candidate question for a Staff Engineer or Engineering Manager',
                answer:
                  'How does the team currently balance planned roadmap work against on-call maintenance and support escalations?',
                followUpProbe: 'Listen for concrete rotation structure and sustainable engineering culture.',
                why: 'Reveals technical debt and work-life reality without sounding cynical.',
              },
              {
                sector: 'Scientific Research & Academia',
                question: 'Candidate question for a Principal Investigator (PI) or Lab Head',
                answer:
                  'How do you prefer to mentor postdocs or staff scientists day to day, and what funding horizon is currently supporting this project line?',
                followUpProbe: 'Also speak with current lab members privately if invited.',
                why: 'Directly checks mentorship style and grant runway, the two biggest factors in research success.',
              },
            ],
          },
        ],
      },
    },
    practice: {
      title: 'Practice an Honest Boundary Answer & Save 2 High-Signal Questions',
      jaTitle: '誠実な境界線フレーズと自分の逆質問を作成する',
      prompt:
        'Draft both on separate lines: (1) One realistic "I have not used [Tool/Process X] yet" response using Honest Boundary + Adjacent Transfer + Verification Path, and (2) One or two grounded questions (ending with "?") that you genuinely want to ask your next interviewer about 90-day expectations, training, schedule, or team workflow. Clicking Save will add only your question lines ending in "?" to your Career Kit.',
      jaPrompt:
        '行を分けて書いてみましょう: (1) 未経験ツール・領域への「境界線＋近い経験＋確認手順」回答と、(2) 次の面接で本当に聞きたい90日目標・研修体制・シフト・業務課題に関する逆質問（末尾に ? を付ける）。保存ボタンを押すと「?」で終わる質問行だけがキャリアキットの逆質問リストに追加されます。',
      quickCheck: {
        question: 'An interviewer asks if you have used a specialized clinic or accounting software that you have never touched. What is the best move?',
        jaQuestion: '使ったことのない専門ソフトの経験があるか面接官に聞かれた場合、最も信頼を損なわない対応はどれですか？',
        options: [
          'Say "Yes, I know it pretty well" and plan to watch tutorial videos the night before starting.',
          'Simply say "No" and wait silently for the next question.',
          'State clearly that you have not used that specific platform yet, connect the closest workflow you do know, and explain how you would verify steps in their SOPs or test sandbox.',
        ],
        correctIndex: 2,
        explanation:
          'Bluffing breaks trust immediately when follow-up probes arrive, while a flat "No" leaves value on the table. Honest Boundary + Adjacent Transfer + Verification Path demonstrates both integrity and ramp-up judgment.',
        jaExplanation:
          '知ったかぶりは追質問ですぐ見抜かれて信頼を失い、「いいえ」だけでは応用力が伝わりません。未経験の明示・類似業務の理解・確認手順の3点が最も誠実で説得力があります。',
      },
      workspaceAction: {
        label: 'Add Question to My Career Kit',
        jaLabel: '逆質問リストに追加',
        targetSection: 'stories',
        saveTarget: 'question',
      },
      checklist: [
        {
          en: 'States what you have not done plainly without guessing or hiding the gap.',
          ja: '未経験の範囲をごまかさず率直に述べている。',
        },
        {
          en: 'Connects one genuinely related tool, principle, or workflow you already know.',
          ja: '関連する既存ツールや業務ロジックへの橋渡しがある。',
        },
        {
          en: 'Your closing question reveals real working conditions (expectations, onboarding, schedule, or workflow) rather than public PR facts.',
          ja: '逆質問が調べれば分かる情報ではなく、実際の働き方や期待水準を知る内容になっている。',
        },
        {
          en: 'Keeps the closing question concise (one clear sentence, not a three-part speech).',
          ja: '逆質問が1文で簡潔に尋ねられる長さになっている。',
        },
      ],
      sampleStarter:
        'What separates solid day-to-day performance from genuinely strong performance during the first 90 days in this role?',
    },
  },
  {
    id: '14-spoken-clarity-and-probes',
    number: 14,
    stageId: 'stage-5',
    kind: 'spoken-clinic',
    title: 'Natural Spoken English, Intelligibility & Follow-Up Probes',
    jaTitle: '自然な話し言葉の英語・伝わりやすさ・追質問への対応',
    subtitle: 'Prioritize clear word stress, bottom-line signposting, and spontaneous spoken pacing over chasing native-like accent perfection or memorizing robotic scripts.',
    jaSubtitle: '完璧なネイティブ発音や丸暗記スクリプトではなく、伝わりやすさ (intelligibility)・結論先出しの構成・自然な話し言葉と切り返しを鍛えます。',
    estimatedMinutes: 15,
    study: {
      coreInsight: {
        en: "Applied linguistics research (Derwing & Munro) consistently shows that an audible non-native accent does NOT prevent strong communication; what actually drives listener comprehension is clear word stress, chunked phrasing, and explicit signposting. Equally, Roberts and Campbell (2006) documented how interviewers often misread indirect or circular answers as weak logic. Putting your bottom line first, swapping stiff textbook or AI-inflated vocabulary for plain contemporary General American English, and drilling with Nation's 4/3/2 tightening timers breaks memorized-script stiffness fast.",
        ja: '応用言語学 (Derwing & Munro) の研究が示す通り、非ネイティブのアクセント自体は理解の妨げにはなりません。聞きやすさを左右するのは語のアクセント位置、意味のまとまり (チャンク) ごとの間、そして「結論→具体例」の明示的な構造予告です。硬い教科書英語やAI特有の誇張語彙を自然な現代アメリカ英語に置き換え、制限時間を縮めながら同じ内容を3回話す「4/3/2流暢性ドリル」で丸暗記調から抜け出しましょう。',
      },
      employerLens: {
        title: 'Why natural spoken phrasing beats memorized essays in live interviews',
        jaTitle: '暗記した作文より自然な話し言葉が評価される理由',
        points: [
          {
            label: 'Intelligibility over accent elimination',
            jaLabel: 'アクセント消去より「意味の取りやすさ」',
            detail: 'Slowing down slightly on key nouns, numbers, and verbs ("two-step check", "Friday cutoff", "billing queue") helps listeners immediately, regardless of your first language.',
            jaDetail: 'ネイティブそっくりに話す必要はありません。重要な名詞・動詞・数字で少し間を取り明瞭に発音するだけで理解度は大きく上がります。',
          },
          {
            label: 'Deductive signposting lowers listener effort',
            jaLabel: '結論先出しと構造予告が聞き手の負担を減らす',
            detail: 'Starting with "The main issue was X, so I did two things" gives the interviewer a mental coat hanger before details arrive.',
            jaDetail: '最初に「主な課題はXで、2つの手を打ちました」と地図を示すことで、面接官は細部を迷わずメモできます。',
          },
          {
            label: 'Follow-up probes are a healthy sign, not an attack',
            jaLabel: '深掘り追質問は「関心がある証拠」',
            detail: 'Structured interviewers are often required to ask follow-ups ("What did you check first?", "How did you know it worked?"). Staying calm and giving a short 20-second add-on beats repeating your whole story.',
            jaDetail: '構造化面接では評価基準を満たすため追質問が必須になっています。詰問ではなく「確認」と捉え、話全体をやり直さず聞かれた一点に20秒で答えます。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Responding to a Follow-Up Probe ("Wait, what was your exact part in that?")',
          weak: 'Oh, sorry! Let me start over from the beginning. So in 2024 our company had a really big reorganization and our department...',
          aiTrap: 'To clarify my strategic value-add, I spearheaded holistic end-to-end alignment across cross-functional paradigms.',
          strong: 'Good question. My exact part was auditing the 80 open vendor invoices every Thursday, flagging price mismatches directly to purchasing, and updating our shared close tracker before Friday noon.',
          why: 'Answers the probe directly in 25 words without panicking, apologizing, or replaying the whole backstory.',
          jaWhy: '焦って最初から話し直したり謝ったりせず、聞かれた「自分の具体担当」だけを短く的確に返しています。',
          speakable: true,
        },
        {
          context: 'Taking Two Seconds to Think Instead of Freezing or Rambling',
          weak: 'Um... uh... wait... oh gosh, I am blanking, I am so sorry, my English is really bad today...',
          strong: 'Give me just two seconds to pick the clearest example for that... Okay, a good one was last winter during our clinic software switch.',
          why: 'Calmly buys thinking time with zero self-deprecation, then lands cleanly into the story.',
          jaWhy: '英語力を卑下して謝るのではなく、自然な一言で2秒の思考時間を確保し落ち着いて話し始めています。',
          speakable: true,
        },
      ],
      phrases: [
        {
          phrase: 'The short version is [bottom line], and here is how it played out.',
          register: 'Deductive Signpost',
          note: 'Gives the listener the headline first so they never lose the thread.',
          jaNote: '結論を最初に置いてから展開に入れる、聞き手に優しい導入フレーズです。',
        },
        {
          phrase: 'There were two main pieces to that: first [point 1], and second [point 2].',
          register: 'Deductive Signpost',
          note: 'Breaks spoken answers into clean, scannable chunks.',
          jaNote: '口頭回答を整理された2ブロックに分けて伝えられます。',
        },
        {
          phrase: 'Just to make sure I focus on what is most useful, are you asking more about [A] or [B]?',
          register: 'Polite Clarifier',
          note: 'Clarifies vague multi-part questions like a calm peer.',
          jaNote: '曖昧な質問や2つ混ざった質問の焦点を丁寧に確認できます。',
        },
        {
          phrase: 'Let me take a second to think of the clearest example.',
          register: 'Thinking-Time Buffer',
          note: 'Replaces panicked filler words with composed silence.',
          jaNote: '焦って「えーと」を連発する代わりに落ち着いて数秒もらえる表現です。',
        },
      ],
      regionalWatch: {
        en: 'In General American workplace English, contractions ("I\'ve", "didn\'t", "that\'s", "we\'d") are standard and sound far more trustworthy in spoken interviews than stiff uncontracted textbook sentences ("I have not utilized that methodology"). Keep contractions natural in speech while avoiding slang that would obscure meaning across international panels.',
        ja: '現代アメリカ英語の面接では「I\'ve / didn\'t / that\'s」といった短縮形が標準であり、すべて省略なしで硬く読むより自然で信頼感が出ます。一方で特定の地域スラングは避け、国際チームでも通じる平易な語彙を選ぶのが安全です。',
      },
      interactive: {
        registerTrios: [
          {
            context: 'Hospitality / Retail: Explaining Rush-Hour Teamwork',
            stiffEfl: 'When many customers arrived simultaneously, I cooperated diligently with my colleagues in order to provide high-quality service.',
            aiJargon: 'During peak foot-traffic surges, I orchestrated seamless cross-functional guest experiences that elevated brand loyalty.',
            naturalAmerican: 'When the Saturday lunch rush hit, I called out wait times to the line, jumped on bagging when tickets stacked up, and checked in with the kitchen so orders stayed accurate.',
            why: 'Concrete everyday verbs ("called out", "jumped on", "checked in") let the interviewer actually picture you on shift.',
          },
          {
            context: 'Healthcare: Explaining Patient Communication',
            stiffEfl: 'I always endeavor to communicate politely and sincerely with patients so that they do not feel anxious.',
            aiJargon: 'I leverage empathetic patient-centric communication frameworks to optimize clinical trust and holistic outcomes.',
            naturalAmerican: 'When a patient looks overwhelmed after getting discharge instructions, I slow down, walk through the medication schedule in plain language, and ask them to repeat the first day back so we catch any confusion before they leave.',
            why: 'Describes actual observable behavior instead of textbook intentions or inflated clinical buzzwords.',
          },
          {
            context: 'Operations / Logistics: Explaining a Scheduling Fix',
            stiffEfl: 'Because there were several problems in our delivery schedule, I made a new document and it became very convenient for everyone.',
            aiJargon: 'I spearheaded a transformative end-to-end logistics optimization initiative that drove operational excellence.',
            naturalAmerican: 'Carrier delays kept catching the afternoon crew off guard, so I put open shipments into one shared board sorted by cutoff time. Once everyone could see late trucks by 11 a.m., we stopped scrambling at the dock.',
            why: 'Plain cause-and-effect language sounds credible and grounded.',
          },
          {
            context: 'Finance / Admin: Explaining Accuracy Under Pressure',
            stiffEfl: 'I am a very meticulous person who checks numerical figures carefully so as not to cause trouble for my boss.',
            aiJargon: 'I bring unwavering fiscal precision and best-in-class governance to mission-critical financial ecosystems.',
            naturalAmerican: 'Before I send out a month-end variance sheet, I run a quick tie-out check against the general ledger and flag any line item that moved more than 10% so my manager sees the explanation right away.',
            why: 'Shows your real verification habit instead of claiming vague traits.',
          },
          {
            context: 'Tech / Research: Explaining a Debugging or Analysis Win',
            stiffEfl: 'I investigated the error thoroughly for a long time and finally succeeded in repairing the program properly.',
            aiJargon: 'I architected a high-impact remediation strategy that catalyzed scalable system resilience across core pipelines.',
            naturalAmerican: 'Our nightly export kept timing out on larger accounts, so I profiled the slowest query, added a composite index on account and timestamp, and brought runtime down from twelve minutes to under forty seconds.',
            why: 'Crisp, verifiable technical plainspokenness is the exact register senior engineers and PIs trust.',
          },
        ],
        drillPrompts: [
          {
            id: 'drill-busy-fix',
            prompt: 'Tell me about a time a normal workday or shift suddenly got chaotic and you had to restore order.',
            sector: 'Any Sector (Service, Clinic, Office, Floor)',
            followUp: 'What was the very first thing you decided NOT to do while things were backed up?',
          },
          {
            id: 'drill-hard-feedback',
            prompt: 'Describe a time someone gave you feedback that was uncomfortable at first, and what you changed afterward.',
            sector: 'Cross-Industry Behavioral',
            followUp: 'How did you verify that the change actually stuck a month later?',
          },
          {
            id: 'drill-teach-peer',
            prompt: 'Walk me through a time you had to explain a tricky procedure, tool, or policy to a new coworker or non-specialist.',
            sector: 'Healthcare, Admin, Tech, Research, Retail',
            followUp: 'How could you tell they actually understood it rather than just nodding politely?',
          },
          {
            id: 'drill-tradeoff',
            prompt: 'Tell me about a time you had to choose between getting something done fast and making it thorough.',
            sector: 'Operations, Finance, Engineering, Management',
            followUp: 'If you faced the exact same trade-off next week, would you draw the line in the same spot?',
          },
        ],
        clarifyingPhrases: [
          {
            situation: 'Need 2 to 3 seconds to choose the right story',
            phrase: 'Give me just a second to pick the clearest example for that.',
            jaNote: '焦らず数秒間を確保する自然で落ち着いた表現。',
          },
          {
            situation: 'Two-part question where you want to confirm priority',
            phrase: 'Just to make sure I answer what is most helpful, should I focus more on the technical fix or how I coordinated with the team?',
            jaNote: '2つの論点が混ざった質問で、相手が知りたい側を確認できる。',
          },
          {
            situation: 'Did not catch a word due to audio glitch or fast speech',
            phrase: 'Sorry, the audio clipped for a second right after "quarterly". Could you repeat that last part?',
            jaNote: 'オンライン面接の音声途切れや聞き逃しを率直かつ丁寧に聞き返す。',
          },
          {
            situation: 'Noticing you went slightly off track mid-answer',
            phrase: 'Let me bring that back to the main point: the key thing I changed was...',
            jaNote: '途中で話が逸れたと感じたとき、パニックにならず本題へ戻せる。',
          },
          {
            situation: 'Checking whether your level of detail fits the interviewer',
            phrase: 'That is the high-level picture; happy to go deeper on the day-to-day steps if helpful.',
            jaNote: '専門的な説明の粒度が合っているか相手に委ねられる。',
          },
          {
            situation: 'Clarifying an unfamiliar internal acronym used by the interviewer',
            phrase: 'Quick check: when you say "QBR handoff" here, does that include ops onboarding or mainly account managers?',
            jaNote: '社内略語や固有表現を知ったかぶりせず確認できる。',
          },
        ],
      },
    },
    practice: {
      title: 'Run a 4/3/2 Spoken Tightening Drill (120s → 90s → 60s)',
      jaTitle: '120秒 → 90秒 → 60秒の「4/3/2 話し言葉ブラッシュアップ訓練」',
      prompt:
        'Pick one drill prompt above (or a story from your Story Bank). Write down ONLY 4 short keywords (not full sentences!). Speak your answer aloud once in 120 seconds, again in 90 seconds, and a third time in 60 seconds. Notice how your pacing gets crisper and less memorized on round three. Below, jot down your 4 keywords and your cleanest 1-sentence bottom-line opener.',
      jaPrompt:
        '上の練習テーマ (または自分のストーリーバンク) から1つ選び、全文ではなく「キーワード4語だけ」をメモして、同じ話を120秒 → 90秒 → 60秒と時間を縮めて3回声に出して話しましょう。下の欄には使った4つのキーワードと、最も聞きやすかった結論先出しの1文を記録してください。',
      quickCheck: {
        question: 'Why does the tightening 120s → 90s → 60s spoken fluency drill work better than memorizing a written script word for word?',
        jaQuestion: '文章を丸暗記するよりも、同じ内容を120秒→90秒→60秒と縮めて3回話す訓練が面接で有効な理由は何ですか？',
        options: [
          'Because repeating the same real ideas from keywords under tighter time strips out filler, builds natural spoken phrasing, and prevents freezing when a follow-up probe interrupts you.',
          'Because interviewers disqualify candidates who speak for more than 60 seconds.',
          'Because speaking as fast as physically possible makes your accent disappear.',
        ],
        correctIndex: 0,
        explanation:
          "Word-for-word scripts sound flat and collapse the moment an interviewer asks a follow-up question. Tightening keyword retellings (Nation's 4/3/2 principle) build genuine spontaneous chunking and clarity.",
        jaExplanation:
          '全文暗記は単調になりやすく追質問で頭が真っ白になります。キーワードから制限時間を縮めて言い直すことで、無駄が削ぎ落とされ柔軟な話し言葉の流暢さが育ちます。',
      },
      checklist: [
        {
          en: 'Rehearsed from 3 to 5 keywords rather than reading full sentences off the screen.',
          ja: '全文を読み上げず、3〜5個のキーワードだけを見て話した。',
        },
        {
          en: 'Opened with a clear bottom-line signpost before giving details.',
          ja: '細部に入る前に、結論や全体像を最初の一文で示した。',
        },
        {
          en: 'Swapped at least one stiff textbook or inflated buzzword phrase for plain spoken American English.',
          ja: '硬すぎる書き言葉や誇張語彙を1つ以上、自然な話し言葉に言い換えた。',
        },
        {
          en: 'Practiced one calm clarifying or thinking-time phrase aloud so it feels automatic.',
          ja: '聞き返しや2秒の間を取るフレーズを1つ声に出して口に馴染ませた。',
        },
      ],
      sampleStarter:
        'Keywords: [keyword 1] / [keyword 2] / [keyword 3] / [keyword 4]\nBottom-line opener: "The main issue was [core problem], so I focused on two steps: [step 1] and [step 2]."',
    },
  },
  {
    id: '15-industry-hiring-environments',
    number: 15,
    stageId: 'stage-5',
    kind: 'industry-matrix',
    title: 'Universal Communication vs. Industry-Specific Hiring Formats',
    jaTitle: '全業界共通のコミュニケーション力 vs. 業界別の採用評価形式',
    subtitle: 'Know which interview skills transfer everywhere and which assessment rituals belong specifically to hospitality, healthcare, trades, corporate, finance, tech, research, or management.',
    jaSubtitle: 'どの職種でも通用する普遍的スキルと、接客・医療・製造物流・事務・金融・IT・研究・管理職それぞれ固有の評価形式を明確に切り分けます。',
    estimatedMinutes: 14,
    study: {
      coreInsight: {
        en: 'Job seekers get tripped up in two opposite ways: either treating every interview as identical ("I only need generic behavioral stories for a hospital RN or software role") or assuming every sector requires a totally different personality. In reality, core communication habits transfer everywhere: clear answers, honesty under uncertainty, concrete past evidence, and calm responses to probes. What changes by industry is the evaluation format (working shifts, clinical scenarios, safety walk-throughs, Excel tests, live coding, chalk talks, or people-management cases).',
        ja: '就職・転職で陥りがちな誤解は2つあります。全業界を同じ雑談面接だと思い込むこと、逆に業界ごとに別人格を演じなければならないと思い込むことです。実際は「明快さ・誠実さ・具体的裏付け・落ち着いた追質問対応」という基盤は全業界共通であり、異なるのはトライアル勤務・臨床シナリオ・安全確認・Excel実技・ライブコーディング・研究発表といった評価フォーマットだけです。',
      },
      employerLens: {
        title: 'How to read what your target industry actually tests',
        jaTitle: '志望業界が本当に評価している軸の見極め方',
        points: [
          {
            label: 'Universal baseline stays constant',
            jaLabel: '普遍的な基盤はどの業界でも変わらない',
            detail: 'Whether you are interviewed by a restaurant GM, a nurse manager, a plant supervisor, or a university search committee, rambling, bluffing, and fake flattery hurt you everywhere.',
            jaDetail: '飲食店長でも看護部長でも工場責任者でも大学の採用委員会でも、冗長な話・知ったかぶり・見え透いたお世辞は共通して減点対象です。',
          },
          {
            label: 'Work-sample formats mirror real risk',
            jaLabel: '実技試験はその業界の「現場リスク」を映す',
            detail: 'Clinics test triage safety, warehouses test compliance and reliability, finance tests numerical accuracy, tech tests debugging clarity, and academia tests independent research judgment.',
            jaDetail: '医療は安全トリアージ、物流は規律と安全、金融は数値精度、ITは設計とデバッグ思考、アカデミアは独立研究力という具合に、各現場の最大リスクを測る形式が組まれています。',
          },
          {
            label: 'Ask the recruiter about round format upfront',
            jaLabel: '面接形式は事前にリクルーターへ確認してよい',
            detail: 'Asking "Could you share what format the next 45-minute conversation will take and who I will be meeting?" is completely normal and prevents unnecessary surprises.',
            jaDetail: '「次の45分間はどのような形式で、どなたとお話しする予定でしょうか」と事前確認することは極めて自然で、的確な準備につながります。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Preparing for a Paid Trial Shift vs. a Technical Live-Coding Round',
          weak: 'Memorizing corporate leadership essays for a busy bakery counter interview, or treating a live coding screen like a silent solo exam without explaining your thinking.',
          strong: 'For the bakery trial shift: arrive early in non-slip shoes, ask concise clarifying questions ("Where do clean trays go?"), stay calm during a line surge, and show reliable pacing. For the live-coding screen: restate constraints first, talk through a simple working brute force before optimizing, and verify edge cases out loud.',
          why: 'Both rounds reward calm, honest, observable communication, adapted to the physical or technical format in front of you.',
          jaWhy: '現場トライアルでも技術面接でも、落ち着き・率直な確認・思考の可視化という共通基盤を、それぞれの評価形式に合わせて発揮しています。',
          speakable: false,
        },
        {
          context: 'Academic Job Talk vs. Industry Operations Panel',
          weak: 'Giving a 15-minute theoretical literature review when an operations director asks how you reduced clinic scheduling delays.',
          strong: 'In an academic seminar: clearly separate the open scientific question, your methodological rigor, limitations, and future grantable directions. In an industry operations panel: lead with the operational problem, the practical workflow fix you shipped, and the measurable time or error reduction.',
          why: 'Tailors altitude and evidence density to what each decision-making room actually uses to judge readiness.',
          jaWhy: 'アカデミアでは方法論の厳密さと研究の発展性を、企業の現場パネルでは課題解決の実装と改善結果を中心に置くことで的確に響きます。',
          speakable: false,
        },
      ],
      phrases: [
        {
          phrase: 'Could you share the format for the next round and whether there will be a practical exercise or case?',
          register: 'Professional Email / Screen',
          note: 'Standard, well-received question to ask any recruiter or coordinator before interviewing.',
          jaNote: '実技やケース面接の有無を事前に尋ねる、どの業界でも好意的に受け止められる確認文です。',
        },
        {
          phrase: 'I will talk through my assumptions briefly before jumping into the solution so you can steer me if needed.',
          register: 'Work-Sample & Case Standard',
          note: 'Works cleanly in clinical scenarios, Excel cases, system design, and operations walkthroughs.',
          jaNote: 'ケース・実技・設計面接で前提を共有し、方向性のズレを防ぐ万能フレーズです。',
        },
        {
          phrase: 'Before I commit to an estimate, let me double-check the exact constraint on [safety / budget / timeline].',
          register: 'Cross-Industry Judgment',
          note: 'Shows disciplined real-world reasoning across trades, finance, healthcare, and tech.',
          jaNote: '安全・予算・納期といった制約を先に確認する実務的な判断力を示します。',
        },
        {
          phrase: 'In my previous setting we handled this through [X]; how does your team structure it here?',
          register: 'Peer-Level Exchange',
          note: 'Bridges prior-sector experience cleanly when switching industries.',
          jaNote: '異業種転職でも過去の経験を押し付けず、新しい現場のやり方を尊重しながら繋げます。',
        },
      ],
      regionalWatch: {
        en: 'Watch paid vs. unpaid work samples carefully: in US states like California and New York, and across the UK and EU, working live customer shifts or producing deployable commercial deliverables generally must be paid. Short hypothetical exercises (under 1 to 2 hours) or paid trial shifts are standard; open-ended unpaid multi-day assignments deserve a polite boundary question.',
        ja: 'トライアル勤務や事前課題では「有給か無給か」の確認も大切です。欧米の多くの地域では、実際の接客・調理・実務納品を行う試用勤務は有給が原則です。1〜2時間程度の模擬課題は一般的ですが、数日かかる無償の実務課題には丁寧に範囲を確認して問題ありません。',
      },
      interactive: {
        sectors: [
          {
            id: 'hospitality-retail',
            name: 'Hospitality, Retail & Service',
            jaName: '接客・飲食・小売・サービス',
            universalPrinciples:
              'Punctuality, honest schedule availability, calm tone under pressure, and clear customer de-escalation.',
            sectorSpecifics:
              'Fast 15-to-30-minute manager chats, weekend/holiday availability checks, cash/POS accuracy, allergen or food-safety habits, and occasional paid staging or trial shifts.',
            commonEvaluation:
              'Brief on-site or phone screen with GM/shift lead + situational rush questions + paid working interview (in kitchens/cafes).',
            communicationTip:
              'Be upfront about exact hours you can reliably work, give concrete volume context ("200 brunch covers", "balancing 3 drawers"), and keep answers warm and concise.',
          },
          {
            id: 'corporate-admin',
            name: 'Administration & Business Ops',
            jaName: '事務・運営・ビジネスサポート',
            universalPrinciples:
              'Structured prioritization, proactive flagging of delays, clean written follow-ups, and calm stakeholder coordination.',
            sectorSpecifics:
              'Calendar/inbox triage exercises, spreadsheet accuracy checks (Excel/Google Sheets), confidentiality discretion, and vendor or onboarding workflow examples.',
            commonEvaluation:
              'Recruiter screen + hiring manager behavioral round + short practical task (drafting a client email, sorting priorities, or cleaning a spreadsheet).',
            communicationTip:
              'Demonstrate how you prevent small slips from snowballing through checklists, clean naming conventions, and crisp two-line status updates.',
          },
          {
            id: 'healthcare',
            name: 'Healthcare & Clinical',
            jaName: '医療・看護・ヘルスケア',
            universalPrinciples:
              'Patient-first calm clarity, exact honesty about scope boundaries, zero defensiveness on feedback, and steady team handoffs.',
            sectorSpecifics:
              'Active licensure/certification verification, clinical triage scenarios, HIPAA/privacy habits, EHR charting accuracy (Epic/Cerner), SBAR communication, and peer/unit shadowing.',
            commonEvaluation:
              'HR credential check + nurse manager or clinic director panel + clinical judgment scenarios + unit tour with staff.',
            communicationTip:
              'Use plain SBAR-like logic (what changed, baseline context, action taken, escalation) and always highlight patient safety and interprofessional teamwork.',
          },
          {
            id: 'manufacturing-ops',
            name: 'Manufacturing, Logistics & Trades',
            jaName: '製造・物流・現場技術',
            universalPrinciples:
              'Reliability, honest safety compliance, root-cause troubleshooting, and clear shift-to-shift handoffs.',
            sectorSpecifics:
              'OSHA/lockout-tagout safety norms, equipment certifications (forklift, CNC, PLC, electrical/HVAC), preventive maintenance logs, quality tolerances, and floor walk-throughs.',
            commonEvaluation:
              'Supervisor phone screen + on-site facility tour + hands-on troubleshooting or safety scenario + shift-fit check.',
            communicationTip:
              'Never cut corners on safety in hypothetical questions; walk systematically through how you isolate a mechanical, quality, or scheduling fault.',
          },
          {
            id: 'finance',
            name: 'Finance & Accounting',
            jaName: '金融・会計・財務',
            universalPrinciples:
              'Precision under deadline pressure, transparent error ownership, neutral presentation of trade-offs, and concise executive summaries.',
            sectorSpecifics:
              'Accounting standards (GAAP/IFRS), month-end close rigor, reconciliation controls, Excel modeling or variance tests, regulatory compliance, and ethical boundaries.',
            commonEvaluation:
              'Recruiter screen + technical accounting/finance Q&A + timed Excel/case test + director/controller panel.',
            communicationTip:
              'Lead with the financial headline first, keep numbers verifiable, and explain your audit trail or tie-out check clearly.',
          },
          {
            id: 'tech-engineering',
            name: 'Technology & Engineering',
            jaName: 'IT・ソフトウェア・エンジニアリング',
            universalPrinciples:
              'Clear problem framing, honest boundaries on unfamiliar tools, collaborative debugging, and crisp trade-off reasoning.',
            sectorSpecifics:
              'Live coding/debugging or practical take-home exercises, architecture/system design trade-offs, code review hygiene, incident postmortems, and cross-functional product scoping.',
            commonEvaluation:
              'Recruiter screen + technical screen (coding/SQL/debugging) + loop (coding, system design, behavioral/ownership with EM).',
            communicationTip:
              'Narrate assumptions and edge cases calmly while solving; interviewers evaluate how it feels to debug alongside you, not just whether you memorized a trick.',
          },
          {
            id: 'research-academia',
            name: 'Scientific Research & Academia',
            jaName: '科学研究・アカデミア',
            universalPrinciples:
              'Intellectual honesty about limitations, structured storytelling for mixed audiences, collaborative lab citizenship, and calm Q&A defense.',
            sectorSpecifics:
              'Full academic CV, research/teaching/diversity statements, 30-to-45-minute job talk or chalk talk, grant feasibility, publication record, and 1-on-1 faculty/lab-member meetings.',
            commonEvaluation:
              'Initial search-committee video screen + full-day or multi-day campus/lab visit (seminar, chalk talk, individual meetings).',
            communicationTip:
              'Frame your work around the open question and methodological trade-offs rather than drowning non-specialists in jargon; answer tough Q&A without getting defensive.',
          },
          {
            id: 'management',
            name: 'Management & Team Leadership',
            jaName: 'マネジメント・管理職',
            universalPrinciples:
              'Fairness, accountability without blame, clear prioritization under resource limits, and direct, respectful tough conversations.',
            sectorSpecifics:
              'Hiring/coaching/underperformance examples, headcount and budget trade-offs, cross-department conflict navigation, delegation balance, and 30-60-90-day listening plans.',
            commonEvaluation:
              'Executive/VP interviews + peer-manager cross-functional rounds + people-scenario or strategic operating case.',
            communicationTip:
              'Balance empathy with clear standards: show how you give candid feedback early, protect team focus, and let reports own credit for wins.',
          },
        ],
      },
    },
    practice: {
      title: 'Separate Your Universal Habits From Your Sector-Specific Prep Plan',
      jaTitle: '普遍スキルと志望業界固有の準備を整理する',
      prompt:
        'Select your target industry from the matrix above. Write a short 3-line prep note listing: (1) the exact evaluation format you should expect, (2) one sector-specific verification or work sample to prepare for, and (3) one universal communication habit you want to hold steady throughout.',
      jaPrompt:
        '上の8業界マトリクスから自分の志望分野を選び、(1) 想定される面接・評価形式、(2) 業界固有の実技や専門確認への準備1点、(3) どのラウンドでも崩さない普遍的な話し方の軸1点、を3行で整理しましょう。',
      quickCheck: {
        question: 'Which statement best captures how hiring communication works across different industries?',
        jaQuestion: '異なる業界における採用コミュニケーションの特徴を最も正確に表しているのはどれですか？',
        options: [
          'Every industry evaluates candidates using identical behavioral questions, so work-sample preparation is unnecessary.',
          "Core communication habits (clarity, honesty, concrete evidence, calm probes) transfer everywhere, while evaluation formats vary to test each sector's real operational risks.",
          'You should adopt a completely formal, jargon-heavy corporate persona regardless of whether you are interviewing at a bakery, clinic, or tech team.',
        ],
        correctIndex: 1,
        explanation:
          'Clarity, honesty, and concrete past evidence work in every sector; adapting to the industry evaluation format (shift trial, clinical scenario, coding, Excel test, seminar) lets those universal strengths shine.',
        jaExplanation:
          '明快さ・誠実さ・具体的裏付けは全業界で共通の武器であり、各業界の現場リスクに応じた評価形式に合わせて発揮することで力を最大限に活かせます。',
      },
      checklist: [
        {
          en: 'Identified the realistic interview rounds for your target sector rather than guessing.',
          ja: '志望業界で実際に行われる選考ラウンド形式を把握している。',
        },
        {
          en: 'Named one sector-specific practical exercise, safety check, or work sample to rehearse.',
          ja: '業界固有の実技・ケース・安全確認などの準備項目を1つ具体化している。',
        },
        {
          en: 'Matched your language register to how real practitioners in that field actually talk.',
          ja: 'その現場の実務家が実際に使う自然な語彙・トーンに合わせている。',
        },
        {
          en: 'Prepared a polite question to confirm round format with the recruiter ahead of time.',
          ja: '面接形式を事前に担当者へ確認する丁寧な質問を用意している。',
        },
      ],
      sampleStarter:
        'Target sector: [sector]\nExpected format: [e.g., manager screen + practical shift/case/panel]\nSector-specific prep: [exact tool, scenario, or safety/work sample]\nUniversal habit I will protect: [e.g., answer follow-up probes in 25 seconds without restarting backstory]',
    },
  },
  {
    id: '16-independent-mock-prep',
    number: 16,
    stageId: 'stage-5',
    kind: 'mock-bridge',
    title: 'Moving From Guided Practice to Unassisted Interviews',
    jaTitle: 'ガイド付き学習から「ヒントなし本番模擬面接」への移行',
    subtitle: 'Understand why answer frameworks must disappear during realistic mocks, and use an honest 7-criterion reflection rubric instead of fake automated personality scores.',
    jaSubtitle: '模擬面接であえて型やヒントを非表示にする学習科学的理由と、根拠のないAI人格スコアではなく7つの観察基準で誠実に振り返る方法を学びます。',
    estimatedMinutes: 12,
    study: {
      coreInsight: {
        en: 'Cognitive science on Retrieval Practice and Transfer-Appropriate Processing shows a hard truth: if you only practice while staring at STAR prompts, phrase banks, and color-coded hints, your brain encodes those visual crutches as part of the task. When you walk into a real interview room and the crutches vanish, performance drops sharply. That is why Artico separates Guided Study from the Independent Mock Interview Simulator, where all frameworks stay hidden during your response and open afterward through a 7-criterion review rubric.',
        ja: '学習科学における検索練習 (Retrieval Practice) と転移適切処理の知見が示す通り、画面にSTARの枠や模範フレーズを出したまま練習を続けると、本番でそれらが消えた瞬間に頭が真っ白になります。そのためArticoでは、ガイド学習と独立した模擬面接シミュレーターを明確に分離し、回答中は一切のヒントを隠したうえで、終了後に7つの観察基準で誠実に振り返る設計を採用しています。',
      },
      employerLens: {
        title: 'Why honest self-review beats fake automated "employability scores"',
        jaTitle: '偽りの「AI採用スコア」より7基準の誠実な振り返りが効く理由',
        points: [
          {
            label: 'No software can measure sincerity or personality',
            jaLabel: 'ソフトウェアは誠実さも人格も客観採点できない',
            detail: 'Automated tools that claim to score "confidence: 87%", "sincerity", or "cultural fit" from facial expressions or word counts lack scientific validity and frequently penalize non-native prosody and neurodivergent styles.',
            jaDetail: '表情や語数から「誠実さ87%」「採用可能性A」などと採点する仕組みには科学的妥当性がなく、非ネイティブ英語のイントネーションや多様な話し方を不当に低く評価するバイアスが指摘されています。',
          },
          {
            label: 'Observable communication habits ARE reviewable',
            jaLabel: '観察可能なコミュニケーション習慣は的確に振り返れる',
            detail: 'You CAN honestly check seven concrete things after any mock: Did I answer the question asked? Was the structure clear? Did I include verifiable specifics? Did I sound like a real human rather than a memorized brochure?',
            jaDetail: '一方で「質問に答えていたか」「構成が明快か」「具体例があったか」「自然な話し言葉だったか」といった観察可能な7項目は、模擬面接後に自分の回答を見直して確実に改善できます。',
          },
          {
            label: 'One targeted fix per round beats perfectionism',
            jaLabel: '1回の模擬面接で直すのは「1点だけ」',
            detail: 'After an unassisted mock, pick only one adjustment for the next run (for example, cutting context from 60 seconds to 20 seconds, or pausing calmly on follow-ups).',
            jaDetail: '模擬面接のあとにすべてを完璧に直そうとせず、「次は背景説明を20秒に縮める」「追質問で結論から入る」のように1点だけ改善目標を絞ると着実に定着します。',
          },
        ],
      },
      contrasts: [
        {
          context: 'How Learners Rehearse Before a Real Interview',
          weak: 'Keeping a full Google Doc script open next to the webcam and reading sentences verbatim while glancing back and forth during a practice session.',
          strong: 'Running a three-stage fade: (1) Guided Study to understand the question family, (2) Keyword-Only Rehearsal using 3 to 4 brief anchors on a sticky note, and (3) Unassisted Mock Simulation with a blank screen, audio prompt, timer, and unexpected follow-up probes.',
          why: 'Fading scaffolding deliberately builds real retrieval memory so your voice stays steady when the room goes unscripted.',
          jaWhy: '足場 (スキャフォールディング) を段階的に外すことで、原稿がなくても本番の追質問に自然に応じられる実戦記憶が作られます。',
          speakable: false,
        },
        {
          context: 'Post-Mock Review Mindset',
          weak: 'Chasing an imaginary 95/100 AI charisma score or getting discouraged because one sentence had a minor grammar slip.',
          strong: 'Reviewing your transcript or notes calmly against the 7 observable criteria: "Relevance was strong, Evidence was solid, Clarity slipped in the middle because I took 45 seconds on backstory. Next round I will open with the main problem in two sentences."',
          why: 'Turns vague self-criticism into one concrete, repeatable improvement you can test on your next run.',
          jaWhy: '漠然とした落ち込みや文法ミスへの固執ではなく、「背景説明を2文にする」という次回すぐ試せる具体行動に変換できます。',
          speakable: false,
        },
      ],
      phrases: [
        {
          phrase: 'Did I actually answer the question asked, or did I recite the story I wished they had asked?',
          register: 'Self-Debrief Check',
          note: 'The single highest-leverage Relevance check after any mock question.',
          jaNote: '練習済みの話を無理やり当てはめていないかを確認する最重要の振り返り問いです。',
        },
        {
          phrase: 'If I cut the first three sentences of my answer, does the core point get clearer?',
          register: 'Self-Debrief Check',
          note: 'Spots throat-clearing and bloated context immediately.',
          jaNote: '冒頭の回りくどい前置きを削れるかを見抜く実用チェックです。',
        },
        {
          phrase: 'Could a skeptical interviewer tell what I personally owned vs. what the team did?',
          register: 'Self-Debrief Check',
          note: 'Checks Concrete Evidence and "I vs. We" balance.',
          jaNote: '自分の担当箇所が聞き手に明確に見えているかを確認します。',
        },
        {
          phrase: 'Would I actually say that sentence out loud to a respected coworker?',
          register: 'Self-Debrief Check',
          note: 'Instant filter for Natural Spoken Language and Authenticity.',
          jaNote: '自然な話し言葉と等身大の誠実さを一発で見極める問いです。',
        },
      ],
      regionalWatch: {
        en: 'For video interviews across US, UK, EU, and global remote hiring, keep a blank or minimalist screen in front of you during the real call (at most a tiny 4-word index card taped near the camera lens). Interviewers immediately notice rapid left-to-right eye scanning when a candidate reads an open script or live AI teleprompter.',
        ja: 'オンライン面接では、画面上で原稿やAIプロンプターを読み上げる視線の左右移動は面接官にすぐ気づかれます。カメラ付近にキーワードを数語だけ貼る程度にとどめ、自分の言葉で話す訓練をしておくと画面越しでも圧倒的に信頼感が高まります。',
      },
      interactive: {
        fadeStages: [
          {
            level: 'Stage 1 of 3 · Full Support',
            title: 'Guided Study',
            jaTitle: 'ステップ1: ガイド付き学習',
            scaffolding:
              'Visible support: question-family logic, weak-vs-strong contrasts, register trios, and Story Bank prompts. Nothing is hidden yet while you learn why communication works.',
            goal: 'Goal: Understand interviewer intent and collect 4 to 6 real, verifiable stories from your own experience.',
            jaGoal: '質問の意図を理解し、自分の実体験ストーリー4〜6本を言語化する。',
          },
          {
            level: 'Stage 2 of 3 · Reduced Cues',
            title: 'Keyword-Only Rehearsal',
            jaTitle: 'ステップ2: キーワードのみのリハーサル',
            scaffolding:
              'Hidden: all full-sentence drafts, phrase banks, and STAR labels. Visible: only 3 to 5 short cue words plus a tightening 120s → 90s → 60s timer.',
            goal: 'Goal: Break wooden memorized-script prosody so you can express the same truth naturally in fresh spoken words.',
            jaGoal: '丸暗記調を抜け出し、キーワードだけから自然な話し言葉で組み立てられるようにする。',
          },
          {
            level: 'Stage 3 of 3 · Zero Scaffolding',
            title: 'Unassisted Mock Simulation',
            jaTitle: 'ステップ3: ヒント非表示の本番模擬面接',
            scaffolding:
              'Hidden during answering: every framework, checklist, sample answer, and Story Bank note. Present: audio/text question, realistic pace clock, and live follow-up probes.',
            goal: 'Goal: Practice genuine unscripted retrieval under realistic conditions, then debrief honestly with the 7-criterion rubric.',
            jaGoal: '一切のヒントなしで本番同様に答え切り、終了後に7基準で冷静に改善点1つを特定する。',
          },
        ],
        rubric: [
          {
            id: 'relevance',
            name: 'Relevance',
            jaName: '質問への的確さ',
            questionToAskYourself: 'Did I directly answer what was actually asked (including the follow-up probe), rather than pivoting into an unrelated memorized story?',
            redFlag: 'Dodging a narrow follow-up by restarting a general overview from scratch.',
          },
          {
            id: 'clarity',
            name: 'Clarity',
            jaName: '構成と伝わりやすさ',
            questionToAskYourself: 'Could a busy listener follow my opening headline, key steps, and ending without having to piece together the timeline themselves?',
            redFlag: 'Meandering through 60 seconds of org chart or side details before getting to the point.',
          },
          {
            id: 'specificity',
            name: 'Specificity',
            jaName: '具体性',
            questionToAskYourself: 'Did I name concrete tasks, constraints, tools, people, or timeframes instead of relying on vague generalizations like "I always work hard"?',
            redFlag: 'Speaking only in hypotheticals ("I usually try to communicate well") when asked for a specific past example.',
          },
          {
            id: 'coherence',
            name: 'Coherence',
            jaName: '一貫性と流れ',
            questionToAskYourself: 'Did the problem, my actions, and the outcome connect logically from beginning to end without contradicting earlier answers?',
            redFlag: 'Ending with a result that has no clear link to the actions you described.',
          },
          {
            id: 'concrete-evidence',
            name: 'Concrete Evidence',
            jaName: '裏付けとなる実績・行動',
            questionToAskYourself: 'Did I make my personal contribution ("my piece") visible and anchor the outcome in real, verifiable facts rather than invented percentages?',
            redFlag: 'Hiding entirely behind "we" or dropping implausible rounded stats you could not back up.',
          },
          {
            id: 'natural-spoken',
            name: 'Natural Spoken Language',
            jaName: '自然な話し言葉',
            questionToAskYourself: 'Did my phrasing sound like calm, intelligible everyday workplace English rather than a stiff essay or buzzword-heavy AI script?',
            redFlag: 'Announcing "My Situation was..." or leaning on hollow corporate clichés like "synergistic visionary."',
          },
          {
            id: 'authenticity',
            name: 'Authenticity',
            jaName: '誠実さと等身大の納得感',
            questionToAskYourself: 'Was I honest about boundaries, motivations, and trade-offs without fabricating brand worship, humblebrags, or fake perfection?',
            redFlag: 'Bluffing on an unfamiliar tool or recycling "my weakness is being a perfectionist."',
          },
        ],
        disclaimer: {
          en: 'Epistemic Integrity Note: Neither Artico nor any automated hiring software can objectively score your personality, sincerity, cultural fit, or likelihood of being hired. Use this 7-criterion rubric strictly as a transparent self-reflection tool for observable communication habits, paired with real human feedback whenever possible.',
          ja: '評価の透明性に関する注記: Articoを含め、いかなるソフトウェアやAIもあなたの人格・誠実さ・カルチャー適合・採用可能性を客観的に数値化することはできません。この7基準は、話し方の観察可能な習慣をご自身で振り返るための補助ツールとしてご活用ください。',
        },
      },
    },
    practice: {
      title: 'Set One Focused Goal & Enter the Independent Mock Simulator',
      jaTitle: '振り返りの焦点を1つ決めて本番模擬面接へ進む',
      prompt:
        'Before launching the unassisted Mock Interview Simulator, pick ONE criterion from the 7-criterion rubric above that you want to pay special attention to after your run (for example: Clarity on openings, Concrete Evidence on "I vs. We", or Authenticity on probes). Write your one-sentence focus commitment below, then launch a mock session with no notes open.',
      jaPrompt:
        'ヒント非表示の模擬面接シミュレーターに進む前に、上の7基準から今回とくに意識して振り返りたい項目を「1つだけ」選び、下の欄に短い目標を1文で書いてから模擬面接を開始しましょう。',
      quickCheck: {
        question: 'Why does Artico hide all STAR frameworks, sample phrasing, and tips while you are inside the Mock Interview Simulator?',
        jaQuestion: '模擬面接シミュレーターの回答中にSTARの型や模範フレーズをすべて非表示にしている理由は何ですか？',
        options: [
          'To make the simulation feel stressful and punitive.',
          'Because retrieval practice without visual crutches mirrors real interview conditions and builds genuine transferable recall.',
          'Because STAR frameworks are never useful during study.',
        ],
        correctIndex: 1,
        explanation:
          'Studying with frameworks builds mental structure; practicing without them forces real retrieval so your skills actually transfer into a live interview room.',
        jaExplanation:
          '学習段階で枠組みを理解し、模擬面接では視覚的な補助を外して思い出す訓練を行うことで、本番の面接室へ確実に力を転移できます。',
      },
      workspaceAction: {
        label: 'Launch Independent Mock Interview',
        jaLabel: '本番形式の模擬面接を始める',
        targetSection: 'mock',
      },
      checklist: [
        {
          en: 'Closed or hid full written scripts before starting the mock session.',
          ja: '模擬面接を始める前に、文章原稿を閉じて見えない状態にした。',
        },
        {
          en: 'Picked ONE focus criterion from the 7-criterion rubric rather than trying to fix everything at once.',
          ja: '7基準の中から今回重点的に確認する項目を1つだけ絞った。',
        },
        {
          en: 'Ready to respond calmly to at least one unexpected follow-up probe in 20 to 30 seconds.',
          ja: '想定外の追質問にも20〜30秒で落ち着いて返す心構えができている。',
        },
        {
          en: 'Understands that real improvement comes from observable habits, not chasing a fake automated score.',
          ja: '偽りの自動採点スコアではなく観察可能な話し方の改善に焦点を当てている。',
        },
      ],
      sampleStarter:
        'My single focus for this mock run is [chosen rubric criterion]: specifically, I want to [one concrete observable habit, e.g., keep context under two sentences before stating my personal action].',
    },
  },
  {
    id: '17-salary-negotiation',
    number: 17,
    stageId: 'stage-6',
    kind: 'negotiation-lab',
    title: 'Compensation, Benefits & Calm Professional Negotiation',
    jaTitle: '報酬・勤務条件の全体像と、関係を壊さない落ち着いた条件交渉',
    subtitle: 'Understand sector-specific compensation levers, deflect premature pay-history questions gracefully, package asks collaboratively, and handle a firm "no" with poise.',
    jaSubtitle: '業界ごとに異なる総報酬の交渉軸、選考初期の給与質問への丁寧な対応、関係性を保ちながら複数条件をまとめて相談する対話、断られた際の落ち着いた着地を学びます。',
    estimatedMinutes: 17,
    study: {
      coreInsight: {
        en: "Effective negotiation is not aggressive haggling; it is calm, data-backed problem solving with people you may soon work alongside. Research by Malhotra, Fisher and Ury (BATNA), Ames and Mason (bolstering ranges), and Bowles and Babcock (Relational Accounts) points to four reliable habits: know your sector's real levers (not just base pay), never volunteer past salary prematurely, frame requests around shared excitement for the team backed by market data, and bundle your asks into one clean package rather than nibbling item by item.",
        ja: '質の高い条件交渉は強気な値切り合戦ではなく、これから一緒に働くかもしれない相手とのデータに基づいた冷静なすり合わせです。交渉研究 (Malhotra, Fisher & Ury, Bowles & Babcock) が示す要点は4つです。(1) 業界ごとの総報酬の交渉軸を知る、(2) 選考初期に過去給与を安易に出さない、(3) チームへの前向きな意欲と客観データで根拠を示す、(4) 要求を小出しにせず1回のパッケージで丁寧に相談する、ことです。',
      },
      employerLens: {
        title: 'Why collaborative, packaged requests get taken seriously',
        jaTitle: '協調的で整理された条件相談が真摯に検討される理由',
        points: [
          {
            label: 'Recruiters usually negotiate inside real pay bands',
            jaLabel: '採用担当者には現実の給与レンジと制約がある',
            detail: 'Most employers operate within structured bands, hospital union steps, or grant budgets. Giving them concrete evidence (relevant scope, market range, licensure, competing offer) gives them ammunition to advocate for you internally.',
            jaDetail: '多くの企業・病院・大学には明確な給与バンドや予算枠があります。市場相場や資格・実務経験という客観根拠を渡すことで、担当者が社内承認を取りやすくなります。',
          },
          {
            label: 'Relational Accounts protect goodwill',
            jaLabel: '関係性を示す一言 (Relational Account) が摩擦を防ぐ',
            detail: 'Pairing your request with genuine commitment ("I really enjoyed meeting the nursing team and would love to make this work") signals collaboration rather than ultimatum.',
            jaDetail: '「現場チームの皆さんとぜひ一緒に働きたいと考えています」と前向きな合意意思を添えることで、最後通牒ではなく共同調整として受け止められます。',
          },
          {
            label: 'One packaged counter beats piecemeal back-and-forth',
            jaLabel: '小出しの要求より「1回にまとめた相談」',
            detail: 'Raising base pay on Tuesday, then asking for a sign-on bonus on Thursday, then PTO on Friday exhausts goodwill. Review the whole offer first and raise your 2 to 3 priorities together once.',
            jaDetail: '火曜に基本給、木曜にサインオン、金曜に休暇と小出しにすると信頼を損ねます。書面全体を精査し、優先事項2〜3点を一度に整理して相談するのが鉄則です。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Early Recruiter Screen: "What are you currently making?"',
          weak: 'Uh, right now I make $21 an hour, I know that is kind of low so maybe $22 would be okay if that is not too much?',
          strong: 'I prefer to focus on the scope and market value of this role rather than past compensation. Could you share the budgeted range for this position so we can make sure we are aligned early?',
          why: 'Politely redirects away from salary history (which is banned in over 20 US states/jurisdictions and restricted under the EU Pay Transparency Directive) without sounding evasive or combative.',
          jaWhy: '米国20州以上やEU賃金透明性指令で制限される過去給与の開示を角を立てずに避け、ポジションの予算レンジを確認して早期に目線合わせができます。',
          speakable: true,
        },
        {
          context: 'Responding After Reviewing a Written Offer (Corporate / Operations)',
          weak: 'This salary is honestly insulting compared to what my friend makes. You need to raise it by $15,000 or I am walking away.',
          strong: 'Thank you again for sending over the written offer. I am genuinely excited about supporting the regional dispatch transition with your team, and I want to find a package we both feel great about. Looking at the full scope of the role and local market ranges for coordinators with five years of multi-warehouse experience, I was hoping to get closer to $68,000 in base, or if base is tight at $64,000, explore a $3,000 sign-on bonus and a documented six-month scope review. Is there flexibility on either piece?',
          why: 'Combines Relational Account + objective market/scope anchor + packaged flexibility so HR has room to say yes.',
          jaWhy: '前向きな入社意欲・市場と経験に基づく根拠・基本給が難しい場合の代替案を1パッケージで示しており、相手が前向きに検討しやすい構成です。',
          speakable: true,
        },
      ],
      phrases: [
        {
          phrase: 'I would rather focus on the scope of this role than past pay. What is the budgeted range you have set for this position?',
          register: 'Early Screen Deflection',
          note: 'Calm, professional way to ask for the role range first.',
          jaNote: '選考初期に過去年収ではなくポジションの予算帯を確認する標準表現です。',
        },
        {
          phrase: 'Based on my [specific experience/licensure] and the local range for this scope, I am targeting [bolstering range, e.g., $74,000 to $78,000], depending on total benefits and schedule.',
          register: 'Market-Anchored Range',
          note: 'Sets a grounded range whose bottom reflects a number you can genuinely accept.',
          jaNote: '福利厚生や勤務形態を含めた現実的な希望レンジ (下限は納得できる額) を提示できます。',
        },
        {
          phrase: 'I really enjoyed meeting the team and would love to make this work. Looking at the full package together, there are two areas I wanted to ask about...',
          register: 'Relational Account + Package',
          note: 'Frames negotiation collaboratively before presenting your grouped asks.',
          jaNote: '協調的な姿勢を示したうえで、複数条件をまとめて切り出す導入表現です。',
        },
        {
          phrase: 'I appreciate you checking internally and being straightforward about the base cap. Could we look at [start date / shift schedule / review timing / sign-on] instead?',
          register: 'Calm Response to a Firm No',
          note: 'Preserves rapport cleanly when base pay is genuinely locked.',
          jaNote: '基本給の上限が動かないと言われた際も、関係を損なわず別の調整軸へ移れます。',
        },
      ],
      regionalWatch: {
        en: "Legal protections vary sharply by region: over 20 US states (including CA, NY, WA, MA, IL, CO) ban salary-history inquiries and many require pay ranges in job postings; the EU Pay Transparency Directive (transposition deadline June 2026) bans salary-history questions and mandates pre-interview pay transparency across member states. In Japan, sharing current annual income (genshu) is still frequently requested by recruiters, so verify local norms while anchoring discussions in the target role's market band.",
        ja: '法規制は地域で大きく異なります。米国20州以上 (CA/NY/WA等) では過去給与の質問が禁止され求人への給与レンジ記載義務も広がっています。EU賃金透明性指令 (2026年6月施行期限) でも過去給与質問の禁止と事前開示が義務化されます。一方、日本では現年収の確認が依然多いため、事実を伝えつつも今回の職務範囲と市場レンジを基準に話す姿勢が有効です。',
      },
      interactive: {
        compTable: [
          {
            sector: 'Hospitality, Retail & Hourly Frontline',
            primaryLevers: 'Hourly base rate, guaranteed minimum weekly hours, predictable shift schedules, tip-pool transparency, overtime eligibility, meal/transit stipends.',
            typicalFlexibility: 'Hourly start rate often moves $0.50 to $2.00 for direct experience or certifications (ServSafe, keyholder); predictable shift blocks are often the highest-value lever.',
            legalContext: 'Fair Workweek predictive-scheduling laws apply in cities/states such as Seattle, NYC, Chicago, San Francisco, Philadelphia, and Oregon (advance notice & predictability pay).',
          },
          {
            sector: 'Corporate, Admin & Finance',
            primaryLevers: 'Base salary, target annual bonus (and first-year proration), PTO accrual tier, hybrid/remote weekday cadence, commuter or home-office stipend, CPA/certification fees.',
            typicalFlexibility: 'Moderate room within posted pay band; if base is capped by internal equity, sign-on bonus, start date, or extra PTO days are often more flexible.',
            legalContext: 'US state pay-transparency laws and EU Pay Transparency Directive mandate band disclosure; verify exempt vs. non-exempt overtime status accurately.',
          },
          {
            sector: 'Technology & Engineering',
            primaryLevers: 'Level/band placement, base salary, equity (RSUs or stock options + vesting cliff + post-termination exercise window), sign-on bonus, relocation, annual refresher target.',
            typicalFlexibility: 'High total-comp variance by level; sign-on bonus and equity grants often flex more smoothly than base salary once level is fixed.',
            legalContext: 'For private startups, always inspect total share count/valuation context, vesting schedule, and Post-Termination Exercise Window (90 days vs. multi-year PTEW).',
          },
          {
            sector: 'Healthcare & Clinical',
            primaryLevers: 'Step placement on hospital/union pay scale for prior clinical years, night/weekend/charge differentials, CEU & licensure reimbursement, sign-on bonus terms, malpractice tail coverage (NP/PA/MD).',
            typicalFlexibility: 'Union scales have fixed steps, making accurate prior-experience credit verification critical; differentials, shift patterns, and CEU budgets frequently flex.',
            legalContext: 'Inspect sign-on bonus clawback/repayment windows (often 12 to 24 months) and confirm occurrence vs. claims-made malpractice tail coverage in writing.',
          },
          {
            sector: 'Scientific Research & Academia',
            primaryLevers: '9-month vs. 12-month salary base, lab startup & equipment budget, teaching/course releases, summer salary months, graduate student/postdoc lines, conference travel support.',
            typicalFlexibility: 'Academic base salaries may be constrained by institutional scales, while startup equipment funds, course releases, and moving/housing allowances often hold real flexibility.',
            legalContext: 'NIH/NSF postdoc stipends follow published minimums (supplementation rules vary by university); ensure startup spending timelines and space allocations are documented in the offer letter.',
          },
        ],
        scenarios: [
          {
            id: 'neg-early-screen',
            prompt: 'Recruiter in a 15-minute phone screen: "Before we move forward, what are you making right now and what salary are you looking for?"',
            defensiveReply: 'I am not legally required to tell you my salary and I do not want to get lowballed before I even meet the manager.',
            relationalReply: 'I prefer to base compensation on the scope of this role rather than past pay. From what I have seen so far, this looks like a strong match for my background. Could you share the budgeted range for the position so we can confirm we are in the same ballpark?',
            why: 'Keeps warmth intact, avoids revealing past pay, and invites the recruiter to anchor first.',
          },
          {
            id: 'neg-packaged-counter',
            prompt: 'Written offer arrives at $62,000 base (your research and experience point to $66,000 to $68,000) with a 2-week start date while you need 3 weeks.',
            defensiveReply: 'I need $68,000. Also I will let you know later about my start date and maybe remote days after you fix the salary.',
            relationalReply: 'Thank you again for the offer; I really enjoyed meeting the ops leads and would love to join the team. Looking at the scope of managing both regional accounts and vendor onboarding, I was hoping we could get closer to $67,000 on base, and set my start date three weeks out so I can wrap up a clean handoff with my current team. How does that look from your side?',
            why: 'Packages both priorities (pay + start date) in one polite, grounded turn and shows conscientiousness about leaving the current employer responsibly.',
          },
          {
            id: 'neg-hourly-shift',
            prompt: 'Store manager offers $18.50/hour for an experienced shift lead role with "rotating open and close shifts depending on weekly needs."',
            defensiveReply: 'No way, $18.50 is way too low and I refuse to do closing shifts.',
            relationalReply: 'Thanks for walking me through the offer; I really liked the crew I met today. Because I already hold my ServSafe certification and have two years reconciling cash drawers and training new hires, would you be able to start at $20.00 an hour? Also, to make sure I stay reliable long-term, could we confirm a consistent opening-plus-mid shift pattern rather than back-to-back close-to-open turnarounds?',
            why: 'Ties the hourly ask to verifiable certifications and experience, and addresses shift predictability directly before signing.',
          },
          {
            id: 'neg-firm-no',
            prompt: 'HR replies politely: "I checked with our director, and because of our union/internal pay band, $78,000 base is truly our ceiling for this level."',
            defensiveReply: 'Wow, okay, so you are not even willing to budge at all? I guess I do not feel very valued here.',
            relationalReply: 'I really appreciate you checking internally and being transparent about the band ceiling. That makes complete sense. Since base is fixed at $78,000, would there be flexibility on either a $2,500 sign-on bonus to bridge the transition or documenting clear milestones for a six-month level review? Either way, knowing the full picture helps me make a confident decision by Thursday.',
            why: 'Respects honest constraints, pivots calmly to alternative levers, and preserves full professionalism whether you ultimately accept or decline.',
          },
        ],
      },
    },
    practice: {
      title: 'Draft a Collaborative, Packaged Compensation Inquiry',
      jaTitle: '関係性を保ちながら条件を相談するメッセージを作る',
      prompt:
        'Imagine receiving a real offer in your target field that is slightly below your researched target (or has a schedule/start-date detail you want adjusted). Draft a concise 4-to-5-sentence spoken or written response using: (1) genuine appreciation + team excitement, (2) 1 concrete market/experience anchor, (3) 1-2 packaged requests with collaborative tone.',
      jaPrompt:
        '志望職種で内定オファーを受け取ったものの、希望水準よりやや低め、または勤務条件・入社日を調整したい場面を想定してください。(1) 感謝とチームへの前向きな意欲、(2) 経験や市場相場の客観根拠、(3) 1〜2点のまとまった相談、の4〜5文を作成しましょう。',
      quickCheck: {
        question: 'When negotiating a written job offer, why is bundling your requests into one clear package stronger than negotiating one item at a time?',
        jaQuestion: '内定オファーの条件交渉において、1項目ずつ小出しにするより優先事項を1回にまとめて相談するほうが有効な理由は何ですか？',
        options: [
          'Because employers legally can only respond to one email per candidate.',
          'Because asking for five unrelated perks guarantees they will raise your base salary.',
          "Because it shows respect for the team's approval process, avoids frustrating back-and-forth, and lets the employer trade flexibly across levers like base, sign-on, schedule, or start date.",
        ],
        correctIndex: 2,
        explanation:
          'Piecemeal demands force HR back through internal approvals repeatedly and erode goodwill. One organized package lets both sides solve trade-offs collaboratively.',
        jaExplanation:
          '小出しの要求は相手の社内稟議を何度もやり直させ信頼を削ります。優先項目を一度に整理して示すことで、基本給以外の調整余地も含めて建設的に合意しやすくなります。',
      },
      checklist: [
        {
          en: 'Opens with authentic appreciation and interest in working with the team (Relational Account).',
          ja: '冒頭で感謝とチームで働きたい前向きな意思を示している。',
        },
        {
          en: 'Grounds the ask in role scope, relevant experience, certifications, or market data rather than personal bills.',
          ja: '個人的な生活費ではなく、職務範囲・経験・資格・市場相場に根拠を置いている。',
        },
        {
          en: 'Presents all key asks (e.g., pay + schedule or start date) together in one clean package.',
          ja: '給与・勤務シフト・入社日などの希望を小出しにせず1回のパッケージにまとめている。',
        },
        {
          en: 'Tone invites joint problem-solving ("Is there flexibility on...") rather than an ultimatum.',
          ja: '最後通牒ではなく「調整の余地はありますか」と共同解決を促す表現になっている。',
        },
      ],
      sampleStarter:
        'Thank you again for sending over the written offer for the [Role] position. I really enjoyed meeting [interviewer/team] and would love to join and help with [concrete priority]. Based on my [X years/certifications/scope] and local market ranges for this work, I was hoping we could explore [target rate/base] or, if base is fixed, [alternative lever such as sign-on, shift pattern, or start date]. Could we discuss what might be flexible?',
    },
  },
  {
    id: '18-accepting-declining-offers',
    number: 18,
    stageId: 'stage-6',
    kind: 'inbox-simulator',
    title: 'Reviewing Offers, Asking for Time, Accepting & Declining Gracefully',
    jaTitle: 'オファー書面の精査・検討期間の依頼・承諾と円満な辞退',
    subtitle: 'Audit written offer details before signing, ask calmly for a reasonable review window, confirm acceptance clearly, and decline roles without burning bridges.',
    jaSubtitle: '署名前に確認すべき書面条件、無理のない検討期間の依頼、条件を明記した承諾メール、そして今後の縁を残す丁寧な辞退メールまで実践的に学びます。',
    estimatedMinutes: 15,
    study: {
      coreInsight: {
        en: 'The final email exchanges around an offer shape your first impression as a future colleague, or preserve professional goodwill in surprisingly small industries when you decline. Never sign a verbal promise alone: review the written offer for exact pay cadence, hours, overtime classification, benefits start date, and restrictive clauses. Ask politely for 2 to 3 business days when you need to think, confirm agreed terms cleanly when accepting, and decline promptly with concise warmth and zero criticism.',
        ja: 'オファー前後のメール対応は、入社後の第一印象を決めると同時に、辞退する場合でも狭い業界内で良好な縁を保つ大切な局面です。口頭約束だけで即決せず、書面で給与支払間隔・勤務時間・残業区分・福利厚生開始日・競業や返還条項を確認しましょう。必要なら2〜3営業日の検討期間を丁寧に依頼し、承諾時は合意条件を明記、辞退時は批判や長文の言い訳を避けて迅速・誠実に伝えます。',
      },
      employerLens: {
        title: 'What hiring teams value during offer closing',
        jaTitle: 'オファー最終局面で採用側が重視する誠実な振る舞い',
        points: [
          {
            label: 'Clear, prompt timelines prevent anxiety on both sides',
            jaLabel: '明確な返答期限の共有が双方の不安を防ぐ',
            detail: 'Going silent for four days after an offer feels stressful to recruiters. Replying the same day to confirm receipt and name a realistic reply date ("by Thursday at 3 p.m.") reads as organized and respectful.',
            jaDetail: 'オファー受領後に数日音沙汰がないと相手は不安になります。当日中に受領連絡をし「木曜15時までにご返答します」と明確な目処を示すだけで高い信頼を得られます。',
          },
          {
            label: 'Written confirmation protects everyone from honest misunderstandings',
            jaLabel: '書面確認は双方の行き違いを防ぐ安全網',
            detail: 'Asking to see benefits summaries, shift expectations, or agreed adjustments in writing is standard professional hygiene, never a sign of distrust.',
            jaDetail: '保険開始日・シフト形態・交渉後の修正条件を書面で確認することは不信感の表れではなく、入社後のトラブルを防ぐ当たり前の実務習慣です。',
          },
          {
            label: 'Graceful declines keep future doors open',
            jaLabel: '丁寧な辞退は数年後の再会につながる',
            detail: 'Hiring managers change companies, teams reopen seats six months later, and industries overlap constantly. A fast, respectful decline without oversharing leaves a remarkably strong impression.',
            jaDetail: '面接官が別企業へ移ったり半年後に別枠が開いたりすることは珍しくありません。過度な理由説明や批判を省き、迅速かつ感謝を込めて辞退する姿勢は強い好印象を残します。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Asking for Time on a Tight 24-Hour Offer Deadline',
          weak: 'I have two other interviews I like better so you need to wait until next Friday while I see if they pay more.',
          strong: 'Thank you so much for sending the offer over; I am genuinely excited about the team and the work. Because I want to review the benefits summary and make a thoughtful long-term commitment, would it be possible to have until Thursday afternoon (three business days) to share my final decision?',
          why: 'Shows genuine respect for the decision without playing manipulative games or putting the other employer down.',
          jaWhy: '他社比較を露骨に突きつけず、長く責任を持って働くために条件を丁寧に確認したいという誠実な理由で3営業日の猶予を依頼しています。',
          speakable: false,
        },
        {
          context: 'Declining an Offer Respectfully',
          weak: 'After thinking about it, your commute is terrible and the benefits waiting period is honestly pretty stingy, so I am going to pass. Good luck filling it.',
          strong: 'Dear Maya, thank you again for the offer for the Operations Coordinator role and for the time you and Luis spent walking me through the warehouse workflow. After careful consideration, I have decided to accept another position that aligns more closely with my schedule and commute needs right now. I genuinely appreciated meeting your team and wish you all a smooth Q3 rollout.',
          why: 'Prompt, warm, clear "no", zero defensiveness or critique, leaves the relationship genuinely intact.',
          jaWhy: '迅速かつ明確に辞退を伝えつつ、相手への批判を避けて感謝と今後の成功を添え、プロとしての関係をきれいに保っています。',
          speakable: false,
        },
      ],
      phrases: [
        {
          phrase: 'Thank you for sending over the written offer. Before I sign, could you clarify two quick details in writing: [detail 1] and [detail 2]?',
          register: 'Professional Email',
          note: 'Standard, polite way to catch missing offer terms before signing.',
          jaNote: '署名前に抜けている条件を書面で確認するための丁寧な定型表現です。',
        },
        {
          phrase: 'I want to review the full package thoughtfully with my family; would it be possible to get back to you by [specific day and time]?',
          register: 'Professional Email',
          note: 'Always name a concrete, reasonable decision deadline (usually 2 to 4 business days).',
          jaNote: '曖昧に引き延ばさず、2〜4営業日後の具体的な回答日時を添えて依頼できます。',
        },
        {
          phrase: 'I am pleased to formally accept the [Role] position at [agreed pay/rate], starting on [start date], as outlined in the attached offer letter.',
          register: 'Formal Written Acceptance',
          note: 'Reconfirms title, agreed compensation, and start date in one crisp sentence.',
          jaNote: '職種名・合意報酬・入社日を1文に明記する確実な承諾表現です。',
        },
        {
          phrase: 'After careful consideration, I have decided to move forward with another opportunity that is a closer fit for my current goals, so I must respectfully decline.',
          register: 'Bridge-Preserving Decline',
          note: 'Kind, decisive, and gives zero unnecessary details that invite awkward pushback.',
          jaNote: '不要な言い訳や引き止め材料を与えず、敬意を持って明確に辞退できます。',
        },
      ],
      regionalWatch: {
        en: 'Before signing anywhere, check local employment norms carefully: most US roles are "at-will" (either party can end employment unless a fixed contract states otherwise), whereas UK, EU, and Japanese contracts specify statutory probation periods, formal notice windows (often 1 to 3 months in Europe), and strict rules on non-compete or IP clauses. Never resign from your current job until the new offer is signed in writing and any background/reference contingency is cleared.',
        ja: '署名前に地域の雇用契約慣行を必ず確認しましょう。米国の大半は随意雇用 (at-will) ですが、英国・欧州・日本では試用期間や1〜3か月の退職予告期間、競業避止や知財条項が契約書に明記されます。また、新職場の書面オファー締結とバックグラウンドチェック完了までは現職に退職届を出さないのが鉄則です。',
      },
      interactive: {
        threads: [
          {
            id: 'offer-missing-details',
            scenario: 'Checking Missing Offer Details Before Signing',
            from: 'Devon Brooks (HR Coordinator, Harbor Health Clinic)',
            subject: 'Offer Letter - Patient Access Coordinator',
            incoming:
              'Hi Jordan, we are excited to offer you the Patient Access Coordinator role at $24.50/hour starting next month! Attached is the one-page offer letter for signature by Wednesday. Please let us know if you have any questions.',
            timingRule: 'Reply within 24 hours with a concise bulleted list of any missing practical terms.',
            badReply:
              'Hi, this letter barely says anything! What about health insurance, overtime, and parking? Send me the real details before I sign anything.',
            strongReply:
              'Hi Devon,\n\nThank you very much for sending over the offer! I really enjoyed meeting the front-desk team and am looking forward to reviewing the paperwork carefully.\n\nBefore I sign, could you share two quick details in writing?\n1. Whether medical and dental benefits begin on day one or after a 30/60-day waiting period (plus a brief benefits summary sheet if available).\n2. Confirmation of the expected weekly shift hours and whether the role is classified as non-exempt for overtime.\n\nThanks so much for your help, and I will follow up cleanly before Wednesday.\n\nBest,\nJordan',
            why: 'Warm, appreciative, and checks concrete terms (benefits waiting period, schedule, overtime status) that prevent painful surprises on week one.',
            jaWhy: '感謝を示したうえで、保険開始時期・勤務シフト・残業区分という実務上不可欠な確認項目を箇条書きで丁寧に尋ねています。',
          },
          {
            id: 'offer-request-time',
            scenario: 'Requesting 3 Business Days to Review an Offer',
            from: 'Priya Nair (Talent Partner, Northwind Systems)',
            subject: 'Your Offer from Northwind Systems',
            incoming:
              'Hi Jordan, great news from the panel! We would love to extend an offer for the Operations Analyst position at $74,000 base. Since we are trying to finalize Q2 onboarding cohorts, could you let us know by tomorrow at noon?',
            timingRule: 'Acknowledge receipt the same day and request a specific, modest extension (2 to 3 business days).',
            badReply:
              'Tomorrow at noon is way too pushy and feels like a red flag. I will take a week and let you know whenever I am done interviewing elsewhere.',
            strongReply:
              "Hi Priya,\n\nThank you so much for the great news and for the team's time throughout the process. I am genuinely excited about the Operations Analyst role and the chance to work with Marco and the fulfillment team.\n\nBecause I want to review the full benefits details carefully and make a well-considered commitment, would it be possible to have until Thursday at 4:00 p.m. PT to share my decision? I appreciate your flexibility and will get back to you promptly by then.\n\nWarm regards,\nJordan",
            why: 'Signals authentic interest while calmly replacing an overnight deadline with a specific, reasonable 3-business-day target.',
            jaWhy: '相手を責めず前向きな意欲を示したうえで、木曜16時という具体的かつ妥当な検討期限を丁寧に相談しています。',
          },
          {
            id: 'offer-accept-written',
            scenario: 'Confirming Written Acceptance Clearly',
            from: 'Hannah Cho (Hiring Manager, Cascade Logistics)',
            subject: 'Updated Offer Letter - Operations Coordinator',
            incoming:
              'Hi Jordan, attached is the updated offer letter reflecting the $66,500 base salary and your requested start date of Monday, June 8. Please reply with your signed copy whenever you are ready, and HR will send onboarding links!',
            timingRule: 'Return the signed offer promptly and restate the agreed core terms cleanly in your email.',
            badReply:
              'Awesome, signed and attached! See you in June!',
            strongReply:
              'Hi Hannah,\n\nThank you again for updating the letter and for working with me on the start date. I am pleased to formally accept the Operations Coordinator position at the agreed base salary of $66,500, starting Monday, June 8.\n\nI have attached my signed offer letter below. Please let me know if HR needs any additional onboarding documents ahead of my first week, and I look forward to joining the team.\n\nBest regards,\nJordan',
            why: 'Creates a crisp written audit trail confirming title, agreed compensation, and start date while setting a polished tone for day one.',
            jaWhy: '職種名・調整後の年俸・入社日をメール本文にも明記して認識のズレを防ぎつつ、入社前の好印象を整えています。',
          },
          {
            id: 'offer-decline-gracefully',
            scenario: 'Declining an Offer Respectfully Without Burning Bridges',
            from: 'Carlos Mendez (Engineering Manager, Cedar Labs)',
            subject: 'Checking in on your Cedar Labs offer',
            incoming:
              "Hi Jordan, just checking in ahead of tomorrow's deadline to see if you had any remaining questions about the backend engineer offer or the team roadmap. Hope your week is going well!",
            timingRule: 'Decline as soon as your decision is final (never ghost or drag it out to the last minute).',
            badReply:
              'Hey Carlos, sorry I meant to reply earlier. I actually accepted another company yesterday because their tech stack is much more modern and the salary was higher. Thanks anyway.',
            strongReply:
              'Hi Carlos,\n\nThank you for following up, and thank you again to you and the whole backend team for the thoughtful conversations over the past few weeks.\n\nAfter careful consideration, I have decided to accept another role that aligns a bit more closely with my current technical focus and location needs, so I must respectfully decline the offer at Cedar Labs.\n\nI truly appreciated how transparent you were about the team roadmap and engineering culture, and I hope our paths cross again in the future. Wishing you and the team a great summer release.\n\nBest regards,\nJordan',
            why: 'Prompt, honest, zero critique of their stack or pay, and leaves Carlos feeling respected rather than strung along.',
            jaWhy: '放置や比較批判をせず、決断後すぐ誠実に辞退を伝え、面接への感謝と将来また交差する可能性を温かく残しています。',
          },
        ],
      },
    },
    practice: {
      title: 'Draft Your Offer Checklist Question or Bridge-Preserving Close',
      jaTitle: 'オファー確認メールまたは円満な承諾・辞退メールを下書きする',
      prompt:
        'Pick one of the four offer-stage emails (1: Checking missing written terms, 2: Asking for 3 business days, 3: Written acceptance, or 4: Graceful decline) and draft a real, send-ready message of 4 to 7 sentences in your own voice.',
      jaPrompt:
        '4つの場面 (1: 書面の不足条件確認、2: 3営業日の検討依頼、3: 承諾メール、4: 丁寧な辞退メール) から1つ選び、そのまま送信できる4〜7文のメールを自分の言葉で作成しましょう。',
      quickCheck: {
        question: 'Before giving notice at your current job after receiving a verbal offer, what is the safest sequence?',
        jaQuestion: '口頭で内定オファーを受けたあと、現職へ退職を伝える前の最も安全な手順はどれですか？',
        options: [
          'Resign immediately after the phone call so you can start as early as possible.',
          'Review the complete written offer, clarify any missing pay/schedule/benefits terms in writing, sign, and confirm any background or reference checks have cleared before giving notice.',
          'Sign the offer immediately without reading the fine print so the employer does not rescind it.',
        ],
        correctIndex: 1,
        explanation:
          'Verbal offers can shift or stall before written approval, and background/credential checks occasionally take extra time. Always secure a clear, signed written offer and cleared contingencies before resigning.',
        jaExplanation:
          '口頭提示は社内承認やバックグラウンドチェックの過程で変動・遅延することがあります。書面精査と署名、必要確認の完了後に現職へ退職を伝えるのが最も安全です。',
      },
      checklist: [
        {
          en: 'Verified key written terms: exact pay rate & cadence, schedule/hours, overtime status, benefits start date, and notice/clawback rules.',
          ja: '支払額と間隔・勤務時間・残業区分・保険開始日・試用/返還条項などの書面条件を確認対象にしている。',
        },
        {
          en: 'Sets a specific, realistic response time if requesting a review window.',
          ja: '検討期間をお願いする場合、具体的で妥当な返答日時を明記している。',
        },
        {
          en: 'Restates agreed role title, compensation, and start date if writing an acceptance.',
          ja: '承諾メールでは職種名・合意報酬・入社日を簡潔に再確認している。',
        },
        {
          en: 'Keeps any decline prompt, courteous, concise, and free of criticism.',
          ja: '辞退メールは迅速・丁寧・簡潔で、相手への批判や不要な言い訳を含んでいない。',
        },
      ],
      sampleStarter:
        'Hi [Name],\n\nThank you again for sending over the written offer for the [Role] position. [Choose your move: clarify 1-2 missing terms / request a specific review deadline / confirm acceptance with agreed rate and start date / decline warmly and concisely].\n\nBest regards,\n[Your Name]',
    },
  },
]
