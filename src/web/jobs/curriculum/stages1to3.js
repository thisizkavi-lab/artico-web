export const STAGES_PART_A = [
  {
    id: 'stage-1',
    number: 1,
    title: 'Hiring Realities, Job Decoding & Honest Positioning',
    jaTitle: '採用の現実・求人解読・本音の自己位置づけ',
    summary:
      'Understand how employers actually screen and score candidates, separate mandatory requirements from wish lists, and articulate your real motivation without fake enthusiasm.',
    jaSummary:
      '採用側が実際にどのように候補者を選考・評価するかを理解し、必須条件と歓迎条件を見分け、作られた熱意に頼らず本音の志望理由を言葉にします。',
    goal:
      'Approach applications strategically by reading employer incentives clearly and grounding your pitch in honest, verifiable work evidence.',
    jaGoal:
      '採用側の視点を正確に読み取り、誠実で検証可能な実績を軸に応募戦略を立てられるようになること。',
  },
  {
    id: 'stage-2',
    number: 2,
    title: 'Resumes, Academic CVs & Credible Written Applications',
    jaTitle: 'レジュメ・学術CV・信頼される応募書類',
    summary:
      'Design clean single-column documents built for 6-second human scanning and reliable text parsing, write honest non-inflated bullets, and draft short human cover letters.',
    jaSummary:
      '6秒間の目視スキャンと正確なテキスト抽出に耐えるシンプルな書類を設計し、根拠のない誇張に頼らない実績文と自然なカバーレターを書けるようにします。',
    goal:
      'Produce clear, region-appropriate resumes, CVs, and tailored notes backed by verifiable day-to-day evidence rather than generic AI boilerplate.',
    jaGoal:
      '地域ごとの慣習に沿い、AI定型文ではなく具体的な仕事の裏付けが伝わるレジュメ・CV・応募文を作成できること。',
  },
  {
    id: 'stage-3',
    number: 3,
    title: 'Ethical Networking & Professional Recruiting Correspondence',
    jaTitle: '実践的ネットワーキング・採用メール運用',
    summary:
      'Build real professional connections across strong, dormant, and weak ties, ask for referrals without awkwardness, and handle every recruiting email smoothly across time zones.',
    jaSummary:
      '強い繋がり・休眠人脈・緩やかな繋がりを使い分け、相手に負担をかけないリファラル相談や、時差を含む採用メールのやり取りを的確にこなします。',
    goal:
      'Communicate reliably before and between interviews so recruiters and hiring managers experience you as organized, respectful, and easy to work with.',
    jaGoal:
      '面接前後の連絡を通じて、段取りが良く誠実で一緒に働きやすい候補者だという実感を相手に届けられること。',
  },
]

export const LESSONS_PART_A = [
  // =========================================================================
  // LESSON 01
  // =========================================================================
  {
    id: '01-how-hiring-works',
    number: 1,
    stageId: 'stage-1',
    kind: 'funnel-decoder',
    title: 'How Hiring Decisions Actually Happen',
    jaTitle: '採用の意思決定は実際にどう進むか',
    subtitle: 'Structured scoring, recruiter vs. hiring manager incentives, and why radio silence is usually logistics rather than rejection.',
    jaSubtitle: '構造化評価の仕組み、採用担当と現場責任者の視点の違い、そして連絡が来ない本当の理由。',
    estimatedMinutes: 12,
    study: {
      coreInsight: {
        en: 'Hiring is not a personality contest or a test of who sounds most enthusiastic. Large-scale hiring research (including Sackett et al., 2022) shows that structured interviews scored against concrete job behaviors predict actual work performance more than twice as well as unstructured chats, and far better than raw years of experience. Once you see the internal steps, waiting times and follow-up questions stop feeling personal and start making practical sense.',
        ja: '採用は「誰が一番熱意がありそうか」を競う性格テストではありません。大規模な採用研究 (Sackett et al., 2022 など) では、職務に直結する行動基準で評価する構造化面接の方が、雑談中心の面接より2倍以上高い精度で入社後の業務遂行力を予測し、単なる経験年数よりもはるかに有効であることが示されています。社内の選考プロセスを知ると、返信の遅れや深掘り質問を個人的な否定と受け取らず、実務的に対応できるようになります。',
      },
      employerLens: {
        title: 'Two Different Jobs Inside One Hiring Process',
        jaTitle: '同じ選考の中に存在する2つの異なる役割',
        points: [
          {
            label: 'Recruiters optimize for accuracy and capacity',
            jaLabel: '採用担当は「要件適合」と「進行管理」を担う',
            detail:
              'A recruiter or HR coordinator often manages 15 to 30 open roles at once. They are checking core qualifications, work authorization, shift or location fit, and pay alignment so they do not waste the hiring team\'s calendar.',
            jaDetail:
              '採用担当や人事コーディネーターは、1人で15〜30件の求人を同時並行で抱えることも珍しくありません。必須条件、就労資格、勤務形態、希望報酬の整合を確認し、現場責任者の時間を守る役割を担っています。',
          },
          {
            label: 'Hiring managers ask about Tuesday morning',
            jaLabel: '現場責任者は「火曜日の朝に任せられるか」を見る',
            detail:
              'Whether it is a cafe general manager, a charge nurse, or an engineering lead, the manager is picturing real shift pressure and asking: "Will this person handle the core work steadily and communicate clearly when something goes sideways?"',
            jaDetail:
              'カフェの店長、病棟の主任看護師、開発チームのリーダーのいずれも、忙しい現場の日常を思い浮かべながら「基本業務を安定して回し、問題が起きたときに的確に報連相できるか」を見ています。',
          },
          {
            label: 'Structured rubrics reward observable evidence',
            jaLabel: '構造化ルーブリックは「観察可能な事実」を評価する',
            detail:
              'Many employers score interviews on behavior-anchored scales (for example, 1 to 4 on problem-solving or patient communication). Smooth generalities score low because interviewers have nothing concrete to write in their scorecard.',
            jaDetail:
              '多くの企業では、問題解決力や顧客対応などを具体的な行動基準 (BARS) で採点します。滑らかでも抽象的な発言は評価シートに書ける根拠が残らないため、点数が伸びません。',
          },
          {
            label: 'Silence is usually operational friction',
            jaLabel: '連絡の途絶えは大半が社内事情による停滞',
            detail:
              'Budget reviews, a sick panelist, 240 applications on one posting, or an internal transfer pause hiring loops every week. Radio silence is frustrating, but it rarely signals that you made an embarrassing mistake.',
            jaDetail:
              '予算の再確認、面接官の急病、1件の求人への240件の応募、社内異動の調整など、選考が止まる原因は日常茶飯事です。音沙汰がないことはストレスですが、あなたが失態を犯した証拠であることは稀です。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Responding when a recruiter asks why you are open to a new role (Operations / Logistics)',
          weak: 'I just want to see what is out there and hopefully find a good opportunity where I can grow.',
          aiTrap: 'I am deeply passionate about operational excellence and eager to leverage my dynamic skill set within a visionary industry leader.',
          strong: 'I have spent three years coordinating warehouse dispatch and vendor schedules, and I am looking for a steady full-time role with a larger regional fleet where I can handle multi-site logistics.',
          why: 'Recruiters need clear matching facts (role scope, schedule, readiness) to pitch you to the hiring manager in 30 seconds. Both vague drift and inflated AI buzzwords give them nothing usable.',
          jaWhy: '採用担当は30秒で現場責任者に推薦できる具体的な材料を必要としています。曖昧すぎる返答も、大げさなAI風の美辞麗句も、判断材料になりません。',
          speakable: true,
        },
        {
          context: 'Answering a structured follow-up probe during a clinic coordinator interview',
          weak: 'I always communicate very well with patients and make sure everyone feels cared for.',
          aiTrap: 'I utilize empathetic, patient-centric communication paradigms to consistently drive exceptional care experiences.',
          strong: 'Last month, a clinic software delay backed up check-in by twenty minutes. I walked the waiting area every ten minutes with updated wait estimates and flagged two patients who had tight transit connections so our nurse could triage them first.',
          why: 'Structured interviewers are required to log concrete past behavior, not self-labels. One verifiable 20-second example immediately gives them scorable evidence.',
          jaWhy: '構造化面接では自己評価の形容詞ではなく、具体的な過去行動を記録する必要があります。20秒ほどの事実ベースの例が1つあるだけで、評価シートに明確な根拠を残せます。',
          speakable: true,
        },
        {
          context: 'Following up after a 9-day wait following a panel interview (Software Engineering / Finance)',
          weak: 'Hi, I am checking in for the third time this week. Did I do something wrong in the panel interview, or did you already reject me?',
          strong: 'Hi Sam, I hope your week is going well. I wanted to check in briefly on the Senior Analyst timeline following last week\'s panel and confirm I remain interested. Please let me know if any additional details would be helpful.',
          why: 'Internal debriefs and compensation approvals routinely slip by a week. A calm, concise follow-up after a full week signals professional composure rather than insecurity.',
          jaWhy: '評価会議や条件稟議が1週間ずれるのは一般的です。焦って連続送信するより、予定日から1週間待って簡潔に確認する方が、落ち着いた実務家としての信頼につながります。',
          speakable: false,
        },
      ],
      phrases: [
        {
          phrase: 'Just to make sure I answer what is most useful for your team...',
          register: 'Natural American Professional',
          note: 'A calm way to confirm the scope of a question before launching into details.',
          jaNote: '質問の焦点を外さないよう、答える前に確認を入れる自然な一言です。',
        },
        {
          phrase: 'To give you a concrete example from my last shift...',
          register: 'Conversational Workplace',
          note: 'Signals immediately that you are moving from a general point to verifiable evidence.',
          jaNote: '一般論から具体的な実例へ移る合図になり、構造化面接のメモが取りやすくなります。',
        },
        {
          phrase: 'Could you share what the next steps and rough timeline look like from here?',
          register: 'Natural American Professional',
          note: 'Sets realistic expectations at the end of a screen so waiting feels less ambiguous.',
          jaNote: '面談の終わりに次の工程とおおよその目安を確認しておくことで、不要な不安を減らせます。',
        },
        {
          phrase: 'I know schedules get busy on your side, so I just wanted to check in briefly.',
          register: 'Polite Recruiter Email',
          note: 'Acknowledges recruiter workload realistically without sounding apologetic or pushy.',
          jaNote: '相手の多忙さを踏まえつつ、卑屈にも強引にもならずに進捗を尋ねる定番表現です。',
        },
        {
          phrase: 'That lines up well with the day-to-day work I have been doing.',
          register: 'Conversational Workplace',
          note: 'Confirms practical fit without forced excitement or exaggerated praise.',
          jaNote: '大げさな称賛を避けつつ、日々の実務との相性の良さを率直に伝えられます。',
        },
      ],
      regionalWatch: {
        en: 'In the US and Canada, recruiters often run an informal-sounding 20-minute phone screen before formal structured rounds. In the UK, civil service and large corporate employers explicitly publish their competency or strengths frameworks ahead of time. In Japan, mid-career (chuto-saiyo) roles increasingly follow structured hiring-manager screens similar to North America, whereas new-graduate (shinsotsu) tracks rely more heavily on cohort timelines and multi-stage HR screening.',
        ja: '米国・カナダでは、形式ばらない雰囲気の20分間の電話面談から始まり、その後に構造化面接へ進む流れが一般的です。英国では公務員や大企業が事前に評価項目 (コンピテンシー基準) を公開することも多くあります。日本の中途採用では北米型の現場主導・構造化評価が増えている一方、新卒一括採用では人事主導の一斉スケジュールが中心です。',
      },
      interactive: {
        stages: [
          {
            step: 1,
            title: 'Headcount & Role Approval',
            jaTitle: '人員枠と募集要項の承認',
            recruiterFocus: 'Confirming budget band, target start date, job level, and which requirements are true deal-breakers vs. preferences.',
            hiringManagerFocus: 'Defining the core workload gap on the team and negotiating headcount approval with finance or senior leadership.',
            commonMyth: 'Every posted job is an immediate, fully aligned hiring sprint with an exact mental picture of one dream candidate.',
            reality: 'Teams sometimes rewrite role priorities mid-search or experience temporary budget freezes before interviews even finish.',
          },
          {
            step: 2,
            title: 'Application Intake & Initial Triage',
            jaTitle: '応募受付と一次トリアージ',
            recruiterFocus: 'Scanning incoming resumes in seconds for baseline match: work authorization, required licenses, relevant recent work, and clear location or shift availability.',
            hiringManagerFocus: 'Occasionally reviewing a small batch of shortlisted profiles or referrals once the recruiter filters out clearly mismatched submissions.',
            commonMyth: 'An autonomous AI bot quietly deletes 75% of qualified resumes for missing one exact buzzword.',
            reality: 'Human recruiters and coordinators do the vast majority of triage, often reviewing applicants in chronological arrival order until they have enough strong candidates for screens.',
          },
          {
            step: 3,
            title: 'Recruiter or Hiring-Lead Screen',
            jaTitle: '採用担当・一次スクリーニング',
            recruiterFocus: 'Verifying core experience, communication clarity, logistics (start date, shift or hybrid expectations, work authorization), and compensation range alignment.',
            hiringManagerFocus: 'Relying on the recruiter\'s brief written summary to decide which 4 to 8 people merit a full calendar slot.',
            commonMyth: 'The first phone call is just a casual warmup where details do not matter.',
            reality: 'This 15-to-30-minute call determines whether your evidence reaches the hiring manager accurately. Clear, concise answers make you easy to advocate for.',
          },
          {
            step: 4,
            title: 'Hiring Manager Deep-Dive',
            jaTitle: '現場責任者との実務面接',
            recruiterFocus: 'Coordinating calendars and collecting written hiring-manager feedback within 24 to 48 hours.',
            hiringManagerFocus: 'Testing whether you have actually done comparable work, how you handle real friction, and whether your judgment fits the team\'s daily realities.',
            commonMyth: 'If the manager smiles and chats warmly for 45 minutes, the job is practically yours.',
            reality: 'Friendly managers stay polite to every candidate. What counts is whether you gave specific, verifiable work examples that answer their unspoken risk questions.',
          },
          {
            step: 5,
            title: 'Structured Panel or Practical Assessment',
            jaTitle: '構造化パネル面接・実技課題',
            recruiterFocus: 'Assigning each interviewer separate evaluation areas (execution, collaboration, technical or role skill) to prevent repetitive questions.',
            hiringManagerFocus: 'Gathering independent scorecards from peers or cross-functional partners before group discussion biases anyone\'s rating.',
            commonMyth: 'Interviewers compare notes immediately after each session and look for identical rehearsed answers.',
            reality: 'Well-run structured panels submit independent written ratings first, looking for consistent judgment and concrete proof across different angles.',
          },
          {
            step: 6,
            title: 'Debrief Calibration & Reference Checks',
            jaTitle: '評価すり合わせとリファレンス確認',
            recruiterFocus: 'Facilitating the debrief meeting, reconciling mixed feedback, checking references, and confirming internal pay equity with compensation teams.',
            hiringManagerFocus: 'Weighing remaining risks across the top 2 or 3 finalists and deciding who can ramp reliably with available onboarding support.',
            commonMyth: 'No news for a week after final interviews means you failed.',
            reality: 'Debriefs frequently wait on a second finalist\'s interview, a traveling director, or formal reference verification.',
          },
          {
            step: 7,
            title: 'Compensation Approval & Final Offer',
            jaTitle: '条件稟議と正式オファー',
            recruiterFocus: 'Obtaining final written sign-off from HR/finance, extending the verbal and written offer, and handling any reasonable questions or adjustments.',
            hiringManagerFocus: 'Answering role-scope and onboarding questions and helping the candidate feel clear about first-90-day expectations.',
            commonMyth: 'Asking a single clarifying question about pay, schedule, or start date will automatically cause the offer to be pulled.',
            reality: 'Employers expect reasonable, professional questions once they have invested weeks selecting you, as long as your tone stays collaborative and grounded.',
          },
        ],
      },
    },
    practice: {
      title: 'Map Your Target Role\'s Hiring Reality',
      jaTitle: '志望職種の採用プロセスと評価軸を整理する',
      prompt:
        'Pick one real role you plan to apply for (in hospitality, healthcare, operations, admin, finance, tech, or research). Write 3 short bullets: (1) what a busy recruiter needs to confirm in 20 seconds, (2) the biggest Tuesday-morning worry the hiring manager has, and (3) one concrete past work example that answers that worry.',
      jaPrompt:
        '応募予定の職種を1つ選び、次の3点を簡潔に書き出してください。(1) 忙しい採用担当が20秒で確認したい基本条件、(2) 現場責任者が日々の業務で最も気にかけている課題、(3) その懸念に応える自分の具体的な過去実績1つ。',
      quickCheck: {
        question:
          'Why do structured interviews outperform casual unstructured interviews at predicting real job performance?',
        jaQuestion:
          '構造化面接が、雑談中心の非構造化面接より入社後の業務遂行力を高く予測できる主な理由はどれですか？',
        options: [
          'They reward candidates who memorize polished scripts and project high enthusiasm.',
          'They evaluate every candidate on job-relevant questions using consistent behavioral scoring criteria.',
          'They rely primarily on total years of experience and prestigious school names.',
        ],
        correctIndex: 1,
        explanation:
          'Structured interviews reduce gut-feel bias by asking job-related questions and scoring real behavioral evidence against shared criteria (such as BARS rubrics), which strongly improves prediction of on-the-job performance.',
        jaExplanation:
          '構造化面接は、職務に直結する質問と共通の行動評価基準 (BARS など) を使って具体的な行動事実を評価するため、印象バイアスが減り、入社後の実務予測精度が大きく高まります。',
      },
      checklist: [
        {
          en: 'I separated recruiter screening priorities (baseline fit, logistics) from hiring manager priorities (daily execution).',
          ja: '採用担当の確認事項 (基本要件・条件面) と現場責任者の関心事 (日々の実務遂行) を分けて整理できた。',
        },
        {
          en: 'I named one specific operational problem or workload pressure the hiring manager faces.',
          ja: '現場責任者が直面している具体的な業務負担や課題を1つ言語化できた。',
        },
        {
          en: 'My supporting example uses observable facts rather than vague self-descriptions like "hardworking" or "passionate."',
          ja: '「真面目」「情熱的」といった自己評価ではなく、第三者が確認できる具体的な事実で裏付けられた。',
        },
        {
          en: 'I set a calm expectation for response timelines instead of treating normal delays as personal rejection.',
          ja: '選考中の連絡待ちを個人的な否定と捉えず、現実的なスケジュール感を持てた。',
        },
      ],
      sampleStarter:
        'Target role: [e.g., Front-Desk Clinic Coordinator]\n1. What the recruiter checks first: [e.g., Full-time weekday availability, EHR scheduling familiarity, bilingual patient support]\n2. What the hiring manager worries about on a busy day: [e.g., Keeping check-in accurate during morning rushes without frustrating patients]\n3. One verifiable example I can share: [e.g., At my previous office, I checked in 55+ visitors daily and built a simple intake checklist that cut missing-form callbacks.]',
    },
  },

  // =========================================================================
  // LESSON 02
  // =========================================================================
  {
    id: '02-reading-job-descriptions',
    number: 2,
    stageId: 'stage-1',
    kind: 'jd-annotator',
    title: 'Decoding Job Descriptions: Hard Gates vs. Wish Lists',
    jaTitle: '求人票の解読: 絶対条件と歓迎条件を見分ける',
    subtitle: 'Stop disqualifying yourself over wish-list padding. Learn the 3-tier filter for deciding when to apply and what to highlight.',
    jaSubtitle: '理想を並べた歓迎条件で自己辞退しないために。応募可否と強調ポイントを見極める3段階分類法。',
    estimatedMinutes: 13,
    study: {
      coreInsight: {
        en: 'Most job descriptions are written by pasting together an old template, a manager\'s wish list, and HR\'s legal compliance language. Treating every bullet as equally mandatory causes capable applicants to walk away from jobs they could do well. Research on hiring behavior (including LinkedIn\'s 2019 application study) indicates that interview callbacks climb steadily up to roughly 50-60% match on listed qualifications and largely plateau after that, as long as you meet the true non-negotiable gates.',
        ja: '多くの求人票は、過去のテンプレート、現場責任者の理想リスト、人事の法務文言を継ぎ接ぎして作られています。すべての箇条書きを同等に「必須」と受け止めると、十分に務まる仕事から自ら退いてしまいます。応募行動に関する調査 (LinkedIn 2019 など) でも、本当の必須条件を満たしていれば、記載要件の約50〜60%に合致するあたりまで面接率が伸び、それ以上は大きな差がつきにくい傾向が示されています。',
      },
      employerLens: {
        title: 'The 3-Tier Job Description Filter',
        jaTitle: '求人票を読み解く3段階フィルター',
        points: [
          {
            label: 'Tier 1: Non-Negotiable Hard Gates',
            jaLabel: '第1層: 譲れない絶対条件 (ハードゲート)',
            detail:
              'Legal work authorization, active state/national licensure (RN, CPA, CDL), mandatory food-safety or OSHA certifications, or immovable shift/physical duties tied directly to the job. Without these, an employer legally or operationally cannot hire you.',
            jaDetail:
              '就労資格、法定免許・資格 (看護師免許、CPA、大型免許など)、食品衛生や安全資格、業務上動かせないシフト・身体条件など。これらを欠くと法的・運営上採用できません。',
          },
          {
            label: 'Tier 2: Core Day-1 Baselines',
            jaLabel: '第2層: 入社初日から必要な中核業務',
            detail:
              'Look for tasks mentioned in the opening paragraph AND repeated in the top 3 to 5 responsibilities. This is the real job. Your resume bullets and interview stories should prove these first.',
            jaDetail:
              '冒頭の概要文と上位3〜5項目の業務内容に繰り返し登場する仕事です。ここが実務の本丸であり、レジュメや面接で最優先に証明すべき領域です。',
          },
          {
            label: 'Tier 3: Flexible Wish-List Preferences',
            jaLabel: '第3層: 柔軟な歓迎条件・理想リスト',
            detail:
              'Specific brand-name software you can learn in a week, exact years-of-experience numbers ("3-5 years" when you have 2 strong years), or "nice-to-have" secondary tools. If you show adjacent skill and fast ramp-up, managers routinely flex here.',
            jaDetail:
              '1週間で習得できる特定ツールの経験、厳密すぎる経験年数 (「3〜5年」に対して濃い実務2年)、あると嬉しい副次スキルなど。類似経験と習得スピードを示せれば柔軟に判断されます。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Listing transferable WMS experience when a Warehouse Coordinator JD mentions SAP and you used NetSuite',
          weak: 'Computer Skills: General warehouse software (no SAP experience yet).',
          strong: 'Inventory & WMS Tools: NetSuite WMS (daily cycle counts, ASN receiving, dock scheduling; transferable to SAP inventory workflows), Excel (PivotTables, XLOOKUP).',
          why: 'Inventory workflows share the same underlying logic across ERP systems. Naming the exact operational tasks you performed reassures the hiring manager far better than spotlighting what you lack.',
          jaWhy: '在庫管理や出荷調整の基本構造はERP間で共通しています。未経験を強調するより、担当してきた具体的な入出庫・棚卸実務を示す方が現場の安心感につながります。',
          speakable: false,
        },
        {
          context: 'Addressing a missing Tier 3 preference during a phone screen (Backend Engineer / Admin)',
          weak: 'Yeah, I know I do not really meet your requirements because I have not used Terraform yet, so sorry about that.',
          aiTrap: 'While I have not directly leveraged Terraform, I am an ultra-fast learner passionately committed to mastering cutting-edge cloud ecosystems.',
          strong: 'I have managed Docker deployments and GitHub Actions pipelines in production, though I have not written Terraform configs yet. From what I saw in the role description, the core daily work is Python API reliability and PostgreSQL performance, which matches my last two years closely.',
          why: 'Naming the boundary plainly, linking to adjacent evidence, and anchoring back to Core Baselines shows sound engineering judgment without apologizing or bluffing.',
          jaWhy: '未経験の範囲を率直に認めつつ、類似実務と中核業務との一致に話を戻すことで、誤魔化しも過度の卑下もない冷静な判断力が伝わります。',
          speakable: true,
        },
      ],
      phrases: [
        {
          phrase: 'I have not used [Tool B] directly, though I used [Tool A] daily for the same workflow.',
          register: 'Natural American Professional',
          note: 'Bridges a Tier 3 software gap honestly without sounding defensive.',
          jaNote: '歓迎ツールの未経験を正直に伝えつつ、同じ業務フローでの代替経験を自然につなぐ表現です。',
        },
        {
          phrase: 'Which two or three responsibilities matter most in the first 60 days?',
          register: 'Natural American Professional',
          note: 'Helps you uncover the true Core Baselines behind a bloated 18-bullet job ad.',
          jaNote: '箇条書きが多すぎる求人票の裏にある「最初の60日で本当に大事な仕事」を聞き出す質問です。',
        },
        {
          phrase: 'I currently hold an active [License/Certification] valid in [State/Region].',
          register: 'Direct Written English',
          note: 'Clears a Hard Gate immediately at the top of a resume or email.',
          jaNote: '絶対条件である免許や資格の有効性を、書類やメールの冒頭で明確に確認させる表現です。',
        },
        {
          phrase: 'My background covers the core day-to-day duties, and I am happy to walk through how I pick up new internal tools.',
          register: 'Conversational Workplace',
          note: 'Calm, confident positioning when applying with a 60-70% match.',
          jaNote: '6〜7割の適合度で応募・面談する際、中核業務の強みとツール習得力を落ち着いて伝える表現です。',
        },
      ],
      regionalWatch: {
        en: 'US job postings often include broad wish lists plus legal EEO statements and, in states like California, New York, Colorado, and Washington, mandatory salary ranges. Under the EU Pay Transparency Directive (taking effect across member states by June 2026), European job postings are increasingly adding salary bands and gender-neutral requirements. Japanese job postings (kyujin-hyo) explicitly separate hissu (required) and kangei (preferred), though hissu itself can sometimes still be flexible for strong adjacent experience in mid-career hiring.',
        ja: '米国の求人票は広めの理想リストと機会均等 (EEO) 文言を含むことが多く、カリフォルニア・ニューヨーク・コロラド・ワシントンなどの州では給与レンジの記載が義務付けられています。欧州でもEU給与透明性指令 (2026年6月までに各国施行) により給与帯の明示が広がっています。日本の求人票は「必須」と「歓迎」が分かれていますが、中途採用では「必須」の一部も関連実績が強ければ相談余地がある場合があります。',
      },
      interactive: {
        samples: [
          {
            id: 'jd-cafe-lead',
            industry: 'Hospitality',
            roleTitle: 'Cafe Shift Lead',
            role: 'Hospitality / Cafe Shift Lead',
            jaRole: 'カフェ・ホスピタリティ シフトリーダー',
            org: 'Harbor Street Bakery & Cafe (Portland, OR)',
            lines: [
              {
                id: 'cafe-1',
                text: 'Valid Oregon Food Handler Card (or ability to obtain within 30 days of hire) and legal authorization to work in the United States.',
                tier: 'hard-gate',
                why: 'State food-safety certification and legal work authorization are statutory requirements; the shop cannot legally schedule you without them.',
                jaWhy: '食品衛生資格と就労資格は法令上の必須条件であり、満たさなければ店側が法的にシフトへ組み込めません。',
              },
              {
                id: 'cafe-2',
                text: 'Must be available for 5:30 AM opening shifts on Saturdays and Sundays.',
                tier: 'hard-gate',
                why: 'The opening weekend shift is the exact coverage hole the bakery is hiring to fill; mismatched availability ends the process immediately.',
                jaWhy: '土日の早朝5:30オープン勤務こそが募集の直接的な理由であり、シフトが合わなければ採用が成立しません。',
              },
              {
                id: 'cafe-3',
                text: 'Lead a 4-person front-of-house team during morning rushes, reconcile two cash drawers, and handle guest order issues calmly.',
                tier: 'core-baseline',
                why: 'These are the core daily duties of a shift lead. Even if you have not held the exact title, proving rush pacing, cash accuracy, and calm service is essential.',
                jaWhy: 'シフトリーダーの日々の本丸業務です。同じ肩書がなくても、繁忙時の捌き方・レジ精算・落ち着いた接客の根拠が鍵になります。',
              },
              {
                id: 'cafe-4',
                text: 'Maintain espresso bar cleanliness, restock pastry cases, and train newly hired baristas on opening checklists.',
                tier: 'core-baseline',
                why: 'Routine floor operations and peer onboarding are repeated throughout shift-lead roles and show reliability.',
                jaWhy: '衛生維持・補充・新人トレーニングは現場リーダーの定番業務であり、安定した信頼性を測る基準になります。',
              },
              {
                id: 'cafe-5',
                text: 'Prior experience with Toast POS and specialty latte-art competitions is a plus.',
                tier: 'flexible-pref',
                why: 'Any modern POS system transfers to Toast in a day, and latte-art competitions are pure wish-list extras.',
                jaWhy: '他のPOSレジ経験があればToastは1日で習得でき、ラテアート大会経験も完全に「あれば嬉しい」枠です。',
              },
            ],
          },
          {
            id: 'jd-rn-coord',
            industry: 'Healthcare',
            roleTitle: 'RN Clinical Coordinator',
            role: 'Registered Nurse / Clinical Coordinator',
            jaRole: '正看護師・外来クリニカルコーディネーター',
            org: 'Mercy Outpatient Cardiology Clinic (Chicago, IL)',
            lines: [
              {
                id: 'rn-1',
                text: 'Current, unencumbered Illinois Registered Nurse (RN) license and active BLS certification.',
                tier: 'hard-gate',
                why: 'Active state RN licensure and BLS are non-negotiable legal and patient-safety gates.',
                jaWhy: '有効な州の看護師免許とBLS資格は、法規制および患者安全上、例外のない必須条件です。',
              },
              {
                id: 'rn-2',
                text: 'Triage patient symptom calls, coordinate diagnostic follow-ups, and document accurately in the electronic health record.',
                tier: 'core-baseline',
                why: 'Phone triage, follow-up coordination, and clean clinical charting are the primary work of an outpatient coordinator.',
                jaWhy: '電話トリアージ、検査フォロー調整、電子カルテへの正確な記録は外来コーディネーターの中核業務です。',
              },
              {
                id: 'rn-3',
                text: 'Educate patients and family members on post-procedure medications and warning signs in plain language.',
                tier: 'core-baseline',
                why: 'Clear patient teaching reduces preventable readmissions and is evaluated directly in clinical interviews.',
                jaWhy: 'わかりやすい服薬・退院後指導は再入院防止に直結するため、面接でも重視される基本職務です。',
              },
              {
                id: 'rn-4',
                text: '3+ years in outpatient cardiology specifically, using Epic Willow Ambulatory.',
                tier: 'flexible-pref',
                why: 'Clinics often hire strong med-surg or internal-medicine RNs with 1-2 years of experience and Cerner/Meditech backgrounds when staffing is tight.',
                jaWhy: '循環器外来3年や特定EHRモジュールは理想条件であることが多く、内科・病棟経験や別EHR経験のある看護師も広く採用対象になります。',
              },
              {
                id: 'rn-5',
                text: 'BSN degree preferred; bilingual Spanish or Polish considered an advantage.',
                tier: 'flexible-pref',
                why: 'Explicitly framed as preferences; ADN nurses with strong triage skills and monolingual clinicians are still routinely interviewed.',
                jaWhy: '明示的な歓迎条件であり、ADN資格や単一言語話者であっても、トリアージ実務が確かであれば十分に選考へ進めます。',
              },
            ],
          },
          {
            id: 'jd-warehouse-coord',
            industry: 'Logistics',
            roleTitle: 'Warehouse Coordinator',
            role: 'Warehouse & Logistics Coordinator',
            jaRole: '倉庫・物流コーディネーター',
            org: 'Summit Freight & Cold Storage (Columbus, OH)',
            lines: [
              {
                id: 'wh-1',
                text: 'Ability to work safely in 36-degree cold-storage zones and lift up to 40 lbs periodically during inventory audits.',
                tier: 'hard-gate',
                why: 'Working in a refrigerated facility with physical audit checks is an inherent condition of the job environment.',
                jaWhy: '低温倉庫での作業や検品時の荷扱いは、この現場環境そのものに紐づく必須条件です。',
              },
              {
                id: 'wh-2',
                text: 'Schedule inbound and outbound freight docks, verify bills of lading, and resolve carrier detention issues before cutoff times.',
                tier: 'core-baseline',
                why: 'Dock scheduling, paperwork accuracy, and timely exception handling are the heartbeat of the role.',
                jaWhy: 'バース予約、送り状照合、締切前の遅延対応は物流コーディネーターの日々の核心業務です。',
              },
              {
                id: 'wh-3',
                text: 'Run daily cycle counts and reconcile inventory discrepancies across spreadsheets and warehouse management software.',
                tier: 'core-baseline',
                why: 'Consistent inventory accuracy prevents missed orders and costly shrinkage.',
                jaWhy: '日々の循環棚卸と在庫差異の照合は、欠品やロスを防ぐために欠かせない実務基盤です。',
              },
              {
                id: 'wh-4',
                text: 'Experience with Manhattan WMS and ColdChain Pro dispatch tools.',
                tier: 'flexible-pref',
                why: 'Any WMS, ERP, or structured Excel tracking background shows you understand lot numbers, bin locations, and order statuses.',
                jaWhy: '別のWMSやExcel在庫管理の経験があれば、ロット番号やロケーション管理の概念はそのまま応用できます。',
              },
              {
                id: 'wh-5',
                text: 'APICS CPIM certification or bachelor\'s degree in supply chain management.',
                tier: 'flexible-pref',
                why: 'Strong hands-on dispatch and warehouse floor reliability routinely outweighs formal supply-chain credentials for coordinator roles.',
                jaWhy: 'コーディネーター職では、専門資格や学位よりも現場での正確な配車・在庫調整の実績が優先されるのが一般的です。',
              },
            ],
          },
          {
            id: 'jd-backend-eng',
            industry: 'Software Engineering',
            roleTitle: 'Backend Software Engineer',
            role: 'Backend Software Engineer',
            jaRole: 'バックエンド ソフトウェアエンジニア',
            org: 'Linden Financial Tools (Austin, TX / Hybrid)',
            lines: [
              {
                id: 'eng-1',
                text: 'Must be authorized to work in the US without employer visa sponsorship for this role and able to work on-site in Austin two days per week.',
                tier: 'hard-gate',
                why: 'Explicit sponsorship restrictions and fixed hybrid attendance policies are firm administrative boundaries.',
                jaWhy: 'ビザサポート不可の明記と週2回出社規定は、会社側が固定している応募可否の境界線です。',
              },
              {
                id: 'eng-2',
                text: 'Design, test, and maintain REST APIs and relational database schemas for high-reliability ledger and billing services.',
                tier: 'core-baseline',
                why: 'Building clean APIs, writing tests, and reasoning about relational data integrity are the actual weekly engineering work.',
                jaWhy: 'API設計、テスト実装、RDBの整合性管理がこのポジションの毎週の実務そのものです。',
              },
              {
                id: 'eng-3',
                text: 'Debug production incidents, review teammates\' pull requests thoughtfully, and write clear technical documentation.',
                tier: 'core-baseline',
                why: 'Engineering teams screen heavily for debugging discipline and collaborative code review, not just solo coding speed.',
                jaWhy: '障害調査の進め方、丁寧なコードレビュー、設計メモの明確さは現場で強く評価される基本能力です。',
              },
              {
                id: 'eng-4',
                text: '4+ years of production Python (FastAPI) and PostgreSQL experience.',
                tier: 'flexible-pref',
                why: 'Year counts are rough proxies. An engineer with 2-3 solid years in Django/Go/Java plus strong SQL fundamentals is frequently considered.',
                jaWhy: '年数表記は目安にすぎません。他言語や別フレームワークでも、Web APIとSQLの実務基盤が強ければ十分に選考対象になります。',
              },
              {
                id: 'eng-5',
                text: 'Familiarity with Kafka, Kubernetes operators, and prior fintech compliance audits.',
                tier: 'flexible-pref',
                why: 'Secondary infrastructure tools and domain exposure are classic wish-list items that teams expect to ramp new hires into.',
                jaWhy: '周辺インフラ技術や特定業界の監査経験は典型的な理想リストであり、入社後のキャッチアップが前提のことが多い項目です。',
              },
            ],
          },
        ],
      },
    },
    practice: {
      title: 'Audit a Real Job Posting With the 3-Tier Filter',
      jaTitle: '実際の求人票を3段階フィルターで仕分ける',
      prompt:
        'Open a real job posting you are considering and paste or summarize 6 lines from it. Label each line [Hard Gate], [Core Baseline], or [Flexible Preference], then write a two-sentence verdict on whether to apply and which 2 core duties your application will highlight first.',
      jaPrompt:
        '気になっている実際の求人票から6項目を抜き出し、[必須ゲート] [中核業務] [歓迎・理想] のいずれかに分類してください。最後に「応募するかどうかの判断」と「最初に証明すべき中核業務2つ」を2文でまとめましょう。',
      quickCheck: {
        question:
          'You meet every legal/schedule requirement and 4 of the 5 core daily duties on a job posting, but you lack 2 of the specific software tools listed near the bottom. What is the most practical move?',
        jaQuestion:
          '法的・勤務条件と中核業務5つのうち4つを満たしていますが、下部に書かれた特定ツール2つだけ未経験です。最も現実的な判断はどれですか？',
        options: [
          'Do not apply until you complete paid certificates for both software tools.',
          'List both software tools on your resume anyway and try to learn them before the interview.',
          'Apply directly, highlight proof of the 4 core duties, and note your closest transferable tool honestly.',
        ],
        correctIndex: 2,
        explanation:
          'Never fabricate tool experience, and never disqualify yourself over flexible tool preferences. When you satisfy Hard Gates and Core Baselines, showing adjacent transferable tools is standard and respected.',
        jaExplanation:
          '未経験ツールを経歴に偽装するのは厳禁ですが、歓迎レベルのツール不足で応募を諦める必要もありません。必須条件と中核業務を満たしているなら、類似ツールの実務経験を誠実に示して応募するのが合理的です。',
      },
      checklist: [
        {
          en: 'I verified every legal, license, and schedule Hard Gate before investing time in tailoring.',
          ja: '書類を作り込む前に、就労資格・免許・シフトなどの絶対条件を確認した。',
        },
        {
          en: 'I identified the 3 to 5 repeated Core Baselines that represent the real weekly workload.',
          ja: '毎週の実務の中心となる3〜5個の中核業務を特定できた。',
        },
        {
          en: 'I did not talk myself out of applying over Tier 3 tool wish lists or inflated year counts.',
          ja: '第3層の特定ツールや理想的な年数表記だけで自己辞退していない。',
        },
        {
          en: 'For any missing preference, I prepared an honest adjacent-skill bridge without bluffing.',
          ja: '不足している歓迎条件について、誇張せず類似経験へつなぐ説明を用意できた。',
        },
      ],
      sampleStarter:
        'Posting analyzed: [Role Title at Employer]\n- [Hard Gate]: ...\n- [Core Baseline]: ...\n- [Core Baseline]: ...\n- [Flexible Preference]: ...\nDecision: I meet all hard gates and ~70% of core duties, so I will apply and lead my resume with [Core Duty 1] and [Core Duty 2].',
    },
  },

  // =========================================================================
  // LESSON 03
  // =========================================================================
  {
    id: '03-your-value-and-motivation',
    number: 3,
    stageId: 'stage-1',
    kind: 'motivation-builder',
    title: 'Honest Motivation & Your Transferable Evidence',
    jaTitle: '本音の志望動機と転用可能な実績の言語化',
    subtitle: 'Drop fake passion scripts. Turn practical human reasons for wanting a job into grounded, believable English employers trust.',
    jaSubtitle: '作られた「熱い情熱」は不要。安定したシフトや実務成長といった現実的な動機を、採用側が信頼できる英語に変えます。',
    estimatedMinutes: 14,
    study: {
      coreInsight: {
        en: 'Most people want a job for normal, dignified human reasons: predictable hours, fair pay, a steady team, a reasonable commute, or a chance to build practical skills. You never need to pretend a retail chain, hospital billing desk, or SaaS company has been your lifelong dream. Employers actually distrust exaggerated flattery because it sounds rehearsed; what reassures them is a clear, grounded reason this specific work fits how you work and why you plan to stay reliable.',
        ja: '多くの人が仕事を探す理由は、安定した勤務時間、適正な報酬、落ち着いた職場、無理のない通勤、実務スキルの習得といった当たり前で誠実なものです。小売店や病院の事務、IT企業を「昔からの夢」と偽る必要は一切ありません。採用側は過剰なお世辞ほど台本っぽく感じて警戒します。相手を安心させるのは、「この仕事が自分の働き方や強みと現実的に合っていて、腰を据えて貢献できる」という地に足のついた説明です。',
      },
      employerLens: {
        title: 'Why Grounded Honesty Beats Performed Enthusiasm',
        jaTitle: '作られた熱意より「地に足のついた誠実さ」が信頼される理由',
        points: [
          {
            label: 'Managers want retention, not fan mail',
            jaLabel: '現場が欲しいのは「ファンレター」ではなく「定着と安定」',
            detail:
              'Training a new hire is expensive in every industry. Hearing "Your weekday schedule and neighborhood location let me commit long-term" is far more reassuring than "I am obsessed with your brand."',
            jaDetail:
              'どの業界でも新人教育には大きなコストがかかります。「ブランドに心酔しています」より、「平日の定時勤務と通いやすい立地なので長期的に安定して働けます」の方が現場にははるかに安心感があります。',
          },
          {
            label: 'Translate private need into mutual fit',
            jaLabel: '個人の希望を「双方のメリット」に翻訳する',
            detail:
              'Your private truth ("I am burned out on chaotic last-minute schedules") translates cleanly into mutual fit ("I do my strongest work in structured environments with clear handoffs").',
            jaDetail:
              '本音 (「直前のシフト変更だらけで疲弊した」) は、そのまま「引き継ぎや段取りが明確な環境で最も力を発揮できます」という双方にメリットのある表現へ自然に翻訳できます。',
          },
          {
            label: 'Transferable skills count across industries',
            jaLabel: '異業種でも「共通の実務構造」はそのまま活きる',
            detail:
              'Busy restaurant pacing translates to hospital front-desk triage. Academic lab documentation translates to QA testing and regulatory compliance. Name the shared mechanism plainly.',
            jaDetail:
              '飲食のピーク対応は医療受付の優先順位付けに、研究室の実験記録は品質保証や規定順守に通じます。業種名ではなく「共通する仕事の構造」を言葉にするのがコツです。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Explaining why you applied to a neighborhood grocery or retail team',
          weak: 'I just need a paycheck right now and saw you were hiring.',
          aiTrap: 'I have always admired your brand\'s transformative mission to revolutionize community nourishment and create unforgettable customer journeys.',
          strong: 'I live ten minutes away and am looking for steady morning shifts where I can stay long-term. I enjoy active floor work where things stay organized, and I have two years of stocking and register experience.',
          why: 'Honest, normal, and directly answers the store manager\'s two biggest concerns: reliable attendance and low turnover.',
          jaWhy: '大げさな美辞麗句を使わず、店長が最も気にする「遅刻・欠勤のなさ」と「すぐ辞めない見込み」を率直に伝えています。',
          speakable: true,
        },
        {
          context: 'Explaining a career pivot from hotel front desk to corporate administrative support',
          weak: 'I am tired of hospitality and just want a normal desk job with weekends off.',
          aiTrap: 'I am thrilled to pivot my boundless passion for hospitality synergy into an elite corporate administrative powerhouse.',
          strong: 'Over four years at a busy hotel front desk, the parts I enjoyed most were scheduling rooms, reconciling billing discrepancies, and keeping vendor contacts organized. I am moving into an office coordinator role so I can focus on those operational workflows on a consistent weekday schedule.',
          why: 'It respects your real desire for a weekday schedule while proving that the daily mechanics of the new job are already familiar to you.',
          jaWhy: '平日勤務への希望を隠さず伝えつつ、新しい職種の日々の業務がすでに自分の得意領域と重なっていることを具体的に示しています。',
          speakable: true,
        },
        {
          context: 'Explaining why you want a mid-size engineering or finance role',
          weak: 'Your company looks really cool and I think I would learn a lot here.',
          aiTrap: 'Your disruptive platform is changing the world, and I would be honored to pour my passion into your visionary mission.',
          strong: 'I like working on teams where I can see the whole system rather than one tiny slice. Your job description mentioned stabilizing invoice pipelines and partnering closely with accounting, which is the exact kind of practical problem I have enjoyed owning in my current role.',
          why: 'Anchoring motivation to the specific work described in the posting sounds adult, peer-level, and credible.',
          jaWhy: '企業の宣伝文句ではなく、求人票にある具体的な実務課題に動機を結びつけることで、対等な実務家としての説得力が生まれます。',
          speakable: true,
        },
      ],
      phrases: [
        {
          phrase: 'What stood out to me in the posting was the focus on...',
          register: 'Natural American Professional',
          note: 'Grounds your interest in real job tasks instead of generic praise.',
          jaNote: '抽象的な褒め言葉ではなく、求人票の具体的な業務内容に関心の根拠を置けます。',
        },
        {
          phrase: 'I do my best work in a steady environment where expectations are clear.',
          register: 'Conversational Workplace',
          note: 'Translates a desire for stability and healthy management into professional terms.',
          jaNote: '安定した環境や無理のない働き方を望む本音を、前向きな仕事観として伝える表現です。',
        },
        {
          phrase: 'I am looking for a role I can stay in and grow steady skills over the next few years.',
          register: 'Conversational Workplace',
          note: 'Directly reassures employers worried about quick turnover.',
          jaNote: '短期離職を懸念する採用側に対し、腰を据えて働く意思を自然に伝えられます。',
        },
        {
          phrase: 'Even though my last title was in [Field A], the daily work overlapped closely with [Skill B].',
          register: 'Natural American Professional',
          note: 'Clean bridge for career changers, students, and international applicants.',
          jaNote: '異業種転職・学生・海外経歴の橋渡しで、実務の共通点を端的に示す表現です。',
        },
        {
          phrase: 'Honestly, the practical side fits too: the location and shift hours line up well with my schedule.',
          register: 'Conversational Workplace',
          note: 'Refreshing, believable candor that builds trust in hourly, clinical, and on-site roles.',
          jaNote: '通勤やシフトの実用的な合致を率直に添えることで、かえって言葉全体の信憑性が増します。',
        },
      ],
      regionalWatch: {
        en: 'In North America, stating practical fit (schedule reliability, hands-on craft, clear team scope) alongside one specific tie to the role sounds refreshingly direct. In Japan\'s traditional shukatsu culture, applicants are often coached to write lofty corporate-philosophy essays (shibo-doki); when applying to English-speaking or global teams, strip out grand corporate flattery and keep the focus concrete and work-centered.',
        ja: '北米では、シフトの合致や現場の具体業務への関心といった実用的な理由を率直に語ることが、誠実で現実的だと受け止められます。日本の伝統的な就活では企業理念への強い共感を長文で書く傾向がありますが、英語圏や外資系の選考では理念への過剰な賛美を削り、具体的な仕事内容と自分の実務経験の接点に絞る方が効果的です。',
      },
      interactive: {
        honestAngles: [
          {
            id: 'reliable-schedule',
            label: 'Predictable Hours & Life Stability',
            jaLabel: '予測可能な勤務時間と生活の安定',
            privateTruth: 'I am exhausted by erratic last-minute schedules and want steady hours so I can sleep well and take care of my life outside work.',
            authenticSpoken: 'I do my most reliable work on a consistent schedule. Knowing my shifts ahead of time means I show up rested, on time, and ready to cover the whole day without burning out.',
            avoidScript: 'I live to work and have zero boundaries because this company is my entire life.',
          },
          {
            id: 'fair-pay-stability',
            label: 'Fair Pay & Long-Term Stability',
            jaLabel: '適正な報酬と長期的な安定',
            privateTruth: 'I need a solid full-time income and benefits so I am not constantly worrying about rent or hunting for a second job.',
            authenticSpoken: 'I am looking for a stable full-time role where strong, consistent work is valued over the long run. When the basics are steady, I can focus fully on learning your systems and staying with the team.',
            avoidScript: 'Money does not matter to me at all; I am only here for the inspiring mission.',
          },
          {
            id: 'practical-craft',
            label: 'Learning a Concrete Skill or Trade',
            jaLabel: '手に職・確かな実務スキルの習得',
            privateTruth: 'I want to get genuinely good at a useful skill that pays better over time, whether that is CNC machining, clinical charting, bookkeeping, or backend systems.',
            authenticSpoken: 'I like jobs where you can see yourself getting sharper at a real craft. This role gives me hands-on repetition in [core skill], which is exactly the area I want to build depth in over the next few years.',
            avoidScript: 'I am passionate about endless synergistic self-actualization in a fast-paced disruption hub.',
          },
          {
            id: 'solving-real-problems',
            label: 'Fixing Everyday Operational Friction',
            jaLabel: '現場の身近な非効率や課題の解消',
            privateTruth: 'I do not care about grand slogans, but I actually get real satisfaction out of cleaning up messy spreadsheets, fixing broken handoffs, or helping a stressed customer get an answer.',
            authenticSpoken: 'What drew me to this role is the practical side of the work: cleaning up order handoffs and keeping schedules accurate. I enjoy bringing calm structure to busy day-to-day operations.',
            avoidScript: 'My lifelong dream has been to disrupt global supply chains with revolutionary passion.',
          },
          {
            id: 'healthy-team',
            label: 'Clear Standards & Dependable Coworkers',
            jaLabel: '明確な基準と信頼できるチーム',
            privateTruth: 'I left a disorganized workplace and want a team where people communicate clearly, share the workload fairly, and respect procedures.',
            authenticSpoken: 'In my previous jobs, I worked best on teams with clear standards and direct communication. From the way this role is structured, it looks like a group that takes reliability seriously.',
            avoidScript: 'I heard you have the greatest family culture on earth and I cannot wait to hug everyone.',
          },
          {
            id: 'local-commute-fit',
            label: 'Local Commute & Staying Put',
            jaLabel: '無理のない通勤と地域での定着',
            privateTruth: 'This workplace is close to where I live, which saves me two hours of commuting every day and makes it easy to stay for years.',
            authenticSpoken: 'Beyond the role itself, being right here in [Neighborhood/City] matters to me. A realistic commute makes it much easier to be consistently punctual and stay committed to a workplace long-term.',
            avoidScript: 'I never even checked the location because I would fly across the country just to interview here.',
          },
        ],
      },
    },
    practice: {
      title: 'Draft Your Honest 3-Sentence Motivation Statement',
      jaTitle: '本音の志望動機を3文で下書きする',
      prompt:
        'Using 1 or 2 real motivation angles from above, write a calm, 3-sentence answer to "Why are you interested in this role?" Sentence 1: the practical fit or work style you want. Sentence 2: one concrete detail from the job that matches work you have already done. Sentence 3: your transferable evidence.',
      jaPrompt:
        '上記の「本音の軸」から1〜2つを選び、「なぜこの仕事に関心がありますか？」への落ち着いた3文の回答を書いてみましょう。1文目: 求める働き方や実用面の合致、2文目: 求人内容と自分の経験の接点、3文目: それを裏付ける具体的な実績。',
      quickCheck: {
        question:
          'Which answer to "Why do you want to work here?" sounds most credible to an experienced hiring manager?',
        jaQuestion:
          '経験豊富な現場責任者にとって、最も信頼感が高い「なぜここで働きたいのですか？」の回答はどれですか？',
        options: [
          'I am looking for steady daytime shift work close to home, and your posting focuses on inventory accuracy and vendor check-in, which I handled daily for two years at my last warehouse.',
          'I have followed your brand for years and it has always been my ultimate dream to join your amazing family.',
          'I just applied to about fifty openings this week and yours called me back first.',
        ],
        correctIndex: 0,
        explanation:
          'Option A combines honest practical retention signals (steady shift, local commute) with direct alignment to the job\'s real tasks and verifiable past experience, avoiding both fake flattery and apathy.',
        jaExplanation:
          '1つ目の回答は、定着につながる現実的な理由 (安定したシフト・通勤圏) と、実際の業務内容・過去実績との一致を無理なく結びつけており、お世辞にも投げやりにも陥りません。',
      },
      workspaceAction: {
        label: 'Save Honest Motivation to Career Kit',
        jaLabel: '本音の志望動機をキャリアキットに保存',
        targetSection: 'stories',
        saveTarget: 'motivationDraft',
      },
      checklist: [
        {
          en: 'I removed all fake-enthusiasm words ("dream job", "deeply passionate", "world-changing") unless truly factual.',
          ja: '事実に基づかない過剰な熱意表現 (「夢の職場」「深い情熱」など) をすべて削った。',
        },
        {
          en: 'I connected at least one practical human motivation cleanly to reliability or long-term fit.',
          ja: '生活面や働き方などの現実的な動機を、安定稼働や長期定着の価値につなげて表現できた。',
        },
        {
          en: 'I named one specific task from the target role rather than praising the company in generalities.',
          ja: '企業への一般的な称賛ではなく、志望職種の具体的な業務内容を1つ挙げた。',
        },
        {
          en: 'Reading my 3 sentences aloud sounds like a real adult speaking calmly, not a memorized essay.',
          ja: '3文を声に出して読んだとき、暗記した作文ではなく落ち着いた大人の自然な話し言葉に聞こえる。',
        },
      ],
      sampleStarter:
        'I am looking for a steady [full-time / daytime / hybrid] role where I can apply practical skills and stay long-term. What stood out in your posting is the focus on [specific day-to-day duty], which is the part of my work I handle best. In my last position as [past role/activity], I [brief verifiable proof], so this feels like a solid match on both sides.',
    },
  },

  // =========================================================================
  // LESSON 04
  // =========================================================================
  {
    id: '04-resume-cv-architecture',
    number: 4,
    stageId: 'stage-2',
    kind: 'document-xray',
    title: 'Resume & Academic CV Structure, Scanning & Regional Norms',
    jaTitle: 'レジュメと学術CVの構造・6秒スキャン・地域別の慣習',
    subtitle: 'Design for the 6-7 second human scan, understand honest ATS text parsing without myths, and adapt cleanly across US, UK, EU, and Japan.',
    jaSubtitle: '6〜7秒の目視スキャンに耐える単一カラム設計、ATSテキスト抽出の正しい理解、そして米国・英国・欧州・日本の書類ルール。',
    estimatedMinutes: 14,
    study: {
      coreInsight: {
        en: 'Eye-tracking studies of recruiters (such as TheLadders and Nielsen Norman Group scanning research) show that first-pass readers do not read top-to-bottom prose. They sweep down the left margin in 6 to 7 seconds looking for your name, recent titles, employers, dates, and key credentials. Clean single-column structure serves two goals at once: humans find evidence effortlessly, and recruiting databases (Workday, Greenhouse, Lever, iCIMS) extract your text accurately without garbling dates or contact info.',
        ja: '採用担当の視線計測研究 (TheLadders や NN/g のスキャン研究など) によると、一次選考の読み手は文章を最初から最後まで精読しません。最初の6〜7秒で左端を縦に追い、氏名、直近の職種・勤務先、在籍期間、主要資格を確認します。シンプルな1カラム構成は「人間が一目で根拠を見つけやすい」だけでなく、採用管理システム (Workday、Greenhouse、Lever など) が連絡先や日付を文字化けなく読み取る上でも合理的です。',
      },
      employerLens: {
        title: 'Debunking ATS Myths & Choosing Resume vs. Academic CV',
        jaTitle: 'ATSの誤解を解き、レジュメと学術CVを使い分ける',
        points: [
          {
            label: 'ATS platforms are databases, not hidden "75% rejection bots"',
            jaLabel: 'ATSはデータベースであり「75%自動不採用ボット」ではない',
            detail:
              'The viral claim that "bots reject 75% of resumes" came from a misquoted 2012 marketing pitch. Real ATS tools store applications and parse text into searchable fields. Using a clean single-column PDF with standard headings prevents text scrambling, though no layout can guarantee an interview.',
            jaDetail:
              '「75%のレジュメがAIに自動却下される」という説は2012年の販促記事が誤って広まった神話です。実際のATSは応募情報を検索用フィールドへ整理するデータベースです。標準見出しの1カラムPDFにすることで文字崩れを防げますが、どの書式も面接通過を保証するものではありません。',
          },
          {
            label: 'Precision and consistency protect credibility',
            jaLabel: '表記の統一と誤字ゼロが信頼を守る',
            detail:
              'Field experiments (including Sterkens et al., 2023) confirm that spelling slips and sloppy date inconsistencies measurably reduce callback rates. Consistent date alignment, clean margins, and plain fonts signal careful work habits.',
            jaDetail:
              '実証研究 (Sterkens et al., 2023 など) でも、誤字脱字や日付表記の不統一は面接連絡率を明確に下げることが示されています。日付の揃え、余白、簡潔なフォントはそのまま仕事の丁寧さの証明になります。',
          },
          {
            label: 'Resume (targeted 1-2 pages) vs. Academic CV (complete scholarly record)',
            jaLabel: 'レジュメ (1〜2頁の厳選実績) と学術CV (全業績一覧) の違い',
            detail:
              'Use a targeted 1-to-2-page Resume for industry, healthcare, service, admin, finance, and engineering roles. Use a multi-page Academic CV for faculty jobs, postdocs, fellowships, and grant committees where full publication lists, funding, and teaching history are expected.',
            jaDetail:
              '一般企業・医療・接客・事務・金融・エンジニア職には1〜2頁に絞ったレジュメを使います。大学教員・ポスドク・研究フェローシップなどでは、論文一覧・獲得研究費・教育歴を網羅する複数頁の学術CVを用います。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Top-of-page header and summary for a US/Canada Operations Coordinator resume',
          weak: 'Objective: Hardworking team player seeking a challenging position in a growth company. DOB: 04/12/1996, Single, Headshot attached, Excel: 4/5 stars.',
          aiTrap: 'Executive Profile: Visionary catalyst passionately synergizing cross-functional operational paradigms to drive transformative enterprise excellence.',
          strong: 'Jordan Tanaka - Seattle, WA - jordan.tanaka@example.com - (206) 555-0148. Summary: Operations Coordinator with 3 years of multi-warehouse scheduling, vendor invoice reconciliation, and new-hire onboarding experience.',
          why: 'Omits personal data restricted by US/UK/Canada anti-bias norms, removes meaningless skill stars and AI buzzwords, and lets a 6-second scanner confirm role scope immediately.',
          jaWhy: '欧米の公平採用慣行に反する個人情報や主観的な星評価・AI美辞麗句を省き、6秒スキャンで即座に実務領域を確認できる構造にしています。',
          speakable: false,
        },
        {
          context: 'Top third of page one for a Recent Graduate / Student with no full-time industry job yet',
          weak: 'Summary: Motivated college graduate looking for any entry-level opportunity to learn new skills and start my professional journey.',
          strong: 'B.S. in Mechanical Engineering, Oregon State University (Expected June 2027). Relevant Project: Designed and tolerance-tested a 3D-printed fluid valve bracket in SolidWorks across 40 thermal cycles.',
          why: 'Replaces a generic filler objective with concrete degree timing, named software, and verifiable technical output right where the reader looks first.',
          jaWhy: '誰でも書ける志望文の代わりに、卒業予定・使用ツール・検証済みの具体的な制作実績を1ページ目上部に置くことで説得力が跳ね上がります。',
          speakable: false,
        },
      ],
      phrases: [
        {
          phrase: 'B.S. in Nursing, University of Washington, Expected June 2027.',
          register: 'Direct Written English',
          note: 'Clear, verifiable education line for students and upcoming graduates.',
          jaNote: '学生・卒業見込み者が学歴と卒業時期を一目で示す標準表記です。',
        },
        {
          phrase: 'Operations Coordinator with three years of multi-site scheduling and vendor invoicing experience.',
          register: 'Direct Written English',
          note: 'Fact-first optional positioning summary with zero empty adjectives.',
          jaNote: '空虚な形容詞を使わず、職種・年数・主要実務を事実だけで伝える冒頭要約です。',
        },
        {
          phrase: 'Active Illinois Registered Nurse License and current BLS certification.',
          register: 'Direct Written English',
          note: 'Places statutory credentials directly in the top scan zone for clinical roles.',
          jaNote: '医療・専門資格職で必須免許を冒頭スキャン領域に明示する表記です。',
        },
        {
          phrase: 'Authorized to work in the United States without employer sponsorship.',
          register: 'Direct Written English',
          note: 'Helpful optional line in your header or note if your prior jobs or degree were abroad.',
          jaNote: '海外職歴や海外大学出身の場合、就労資格の懸念を先回りして解消できる一文です。',
        },
        {
          phrase: 'Selected Publications and Peer-Reviewed Conference Presentations',
          register: 'Academic / Committee Written',
          note: 'Clean Academic CV heading used when applying for research, postdoc, or faculty roles.',
          jaNote: '研究職・ポスドク・大学教員向けの学術CVで使う標準的な業績見出しです。',
        },
      ],
      regionalWatch: {
        en: 'Never reuse one identical personal-data header across borders without checking local norms. US, Canada, and UK applications strictly omit headshots, date of birth, marital status, and nationality due to employment equality laws (EEOC, CHRA, UK Equality Act). In Japan, domestic rirekisho forms still commonly ask for a photo and birth date paired with a separate shokumu-keirekisho work history, while international or gaishikei English resumes follow US/UK no-photo norms. In Continental Europe, photos are increasingly optional and many employers encourage photo-free GDPR-compliant CVs.',
        ja: '国をまたいで同じヘッダーを使い回してはいけません。米国・カナダ・英国では雇用機会均等法 (EEOC、英国平等法など) の観点から、顔写真・生年月日・婚姻状況・国籍を必ず省きます。日本の国内向け履歴書では写真や生年月日と職務経歴書のセットが今も一般的ですが、外資系や英語応募のレジュメは欧米式の写真なし形式に従います。欧州大陸でもGDPR意識の高まりから写真は任意または不要とする企業が増えています。',
      },
      interactive: {
        zones: [
          {
            id: 'zone-header',
            title: 'Zone 1: Header & Instant Identity',
            jaTitle: 'ゾーン1: ヘッダーと基本識別情報',
            seconds: '0.0 - 1.5s',
            readerLooksFor: 'Full name, city/state (no street address needed), clickable email, phone, and relevant link (LinkedIn, GitHub, ORCID, or portfolio) in regular body text.',
            fix: 'Remove photos, street numbers, DOB, and decorative header text boxes so contact details stay visible and parse cleanly.',
          },
          {
            id: 'zone-anchor',
            title: 'Zone 2: Top Anchor (Current Role, Credentials, or Education)',
            jaTitle: 'ゾーン2: 最上部の根拠 (現職・資格・学歴)',
            seconds: '1.5 - 3.5s',
            readerLooksFor: 'Immediate proof you fit the role tier: active license (RN, CPA), latest title/employer, or degree/graduation date for students.',
            fix: 'Cut generic objective paragraphs ("seeking a challenging role") and move your strongest role-matching section directly under the header.',
          },
          {
            id: 'zone-spine',
            title: 'Zone 3: Left-Margin Career Spine & Dates',
            jaTitle: 'ゾーン3: 左端の経歴軸と在籍期間',
            seconds: '3.5 - 5.5s',
            readerLooksFor: 'Reverse-chronological progression: bold Role Title, Organization, and clean right-aligned Month/Year dates with no unexplained formatting jumps.',
            fix: 'Use one consistent single-column hierarchy so every job title, employer, and date aligns identically down the page.',
          },
          {
            id: 'zone-proof',
            title: 'Zone 4: First 2 Bullets & Grouped Skills',
            jaTitle: 'ゾーン4: 各職歴の上位2項目とスキル群',
            seconds: '5.5 - 7.0s',
            readerLooksFor: 'Whether your top two bullets under your recent role show real scope, tools, and concrete outcomes rather than copied job-description duties.',
            fix: 'Lead each role with your two highest-signal verifiable bullets, keep each bullet to 1-2 crisp lines, and verify the plain-text export has zero broken glyphs.',
          },
        ],
        regionMatrix: [
          {
            region: 'US / Canada',
            docName: 'Resume (Industry) / Academic CV (Research & Faculty)',
            length: '1 page (early career / service / most roles) or 2 pages (5-10+ years relevant scope); Academic CV unlimited',
            photoDob: 'Never include photo, DOB, marital status, or nationality (EEOC / CHRA norms)',
            styleNote: 'Action-verb bullets without first-person "I"; crisp results, Letter paper (8.5 x 11 in).',
          },
          {
            region: 'UK / Ireland',
            docName: 'CV (Curriculum Vitae) for both industry and academia',
            length: '2 pages standard for most careers (1 page acceptable for students/grads)',
            photoDob: 'No photo, no DOB, no marital status (UK Equality Act 2010)',
            styleNote: 'A4 paper; brief 2-3 line Personal Profile optional; British spelling expected if applying locally.',
          },
          {
            region: 'Continental EU',
            docName: 'CV (Lebenslauf / Curriculum Vitae)',
            length: '1-2 pages for industry; longer for academic or EU institutional roles',
            photoDob: 'Photo increasingly optional (traditional in DACH, omitted at multinational/tech firms); DOB often omitted under modern GDPR/anti-discrimination norms',
            styleNote: 'A4 paper; explicitly list language proficiency using CEFR levels (e.g., English C1, German B2).',
          },
          {
            region: 'Japan (Domestic vs. Global)',
            docName: 'Rirekisho + Shokumu-Keirekisho (domestic) / English Resume (gaishikei & global teams)',
            length: '1-2 pages for English resumes; 2-3 pages common for Japanese shokumu-keirekisho',
            photoDob: 'Domestic rirekisho still commonly expects photo & DOB; omit both on English global/gaishikei resumes',
            styleNote: 'When applying in English in Japan, clearly state Japanese/English proficiency (e.g., Native Japanese, Business English) and current visa/work authorization status if relevant.',
          },
        ],
      },
    },
    practice: {
      title: 'Run a 7-Second X-Ray on Your Own Document',
      jaTitle: '自分のレジュメを7秒スキャンで点検する',
      prompt:
        'Look at your current resume or CV (or plan one if starting fresh). Note which region you are targeting, whether you need a Resume or an Academic CV, your exact section order from top to bottom, and 2 layout or formatting fixes you will apply inside the Resume & CV Studio.',
      jaPrompt:
        '現在お持ちのレジュメ・CV (またはこれから作る構成) を見直し、応募先地域、レジュメと学術CVのどちらを使うか、上から順のセクション並び、そしてスタジオで直すレイアウト改善点2つをメモしてください。',
      quickCheck: {
        question:
          'What is the most accurate way to think about ATS software (Workday, Greenhouse, Lever) when formatting your resume?',
        jaQuestion:
          'レジュメの書式を整える際、ATS (Workday、Greenhouse、Lever など) の仕組みとして最も正確な理解はどれですか？',
        options: [
          'ATS bots automatically reject 75% of resumes unless you buy an ATS-score optimizer.',
          'ATS platforms parse your file into searchable database fields, so clean single-column selectable text and standard headings help both parsing accuracy and human scanning.',
          'You should hide white-colored keywords in the footer so the ATS ranks you first.',
        ],
        correctIndex: 1,
        explanation:
          'ATS software is a database and text parser, not a mystical auto-reject robot, and hidden white text looks unprofessional when rendered in plain text. Clean single-column structure and selectable Unicode text prevent broken extraction and help human reviewers scan quickly.',
        jaExplanation:
          'ATSは応募データを整理する検索・抽出システムであり、自動却下ロボットではありません。白文字キーワード埋め込みはプレーンテキスト表示で丸見えになり逆効果です。標準見出しと単一カラムの選択可能テキストが、システムにも人間にも最も確実です。',
      },
      workspaceAction: {
        label: 'Open Resume & CV Studio',
        jaLabel: 'レジュメ・CVスタジオを開く',
        targetSection: 'resume',
      },
      checklist: [
        {
          en: 'Single-column layout with selectable text (no scanned image PDFs, no text boxes, no skill-bar graphics).',
          ja: 'テキスト選択可能な1カラム構成にした (画像化PDF、テキストボックス、星/ゲージ表示を排除)。',
        },
        {
          en: 'Contact info follows the target region\'s norm (no photo or DOB for US/Canada/UK/global English roles).',
          ja: '連絡先ヘッダーが応募地域のルールに合致している (米国・カナダ・英国・英語グローバル応募は写真・生年月日なし)。',
        },
        {
          en: 'My strongest role-relevant section sits in the top third of page one.',
          ja: '最も強い根拠となるセクションを1ページ目の上部3分の1に配置した。',
        },
        {
          en: 'Date format, punctuation, and tense (past tense for prior roles, present for current duties) are 100% consistent.',
          ja: '日付表記、句読点、時制 (過去の職歴は過去形、現職の継続業務は現在形) が全ページで統一されている。',
        },
      ],
      sampleStarter:
        'Target region: [US / UK / EU / Japan Global]\nDocument type: [1-page Resume / 2-page Resume / Academic CV]\nSection order: [e.g., Header → Summary → Experience → Skills → Education]\nTwo fixes to make in Resume Studio:\n1. [e.g., Convert two-column sidebar into a single-column layout and inspect plain-text parsing preview]\n2. [e.g., Standardize all dates to "Mon YYYY - Mon YYYY" and remove generic objective paragraph]',
    },
  },

  // =========================================================================
  // LESSON 05
  // =========================================================================
  {
    id: '05-writing-honest-bullets',
    number: 5,
    stageId: 'stage-2',
    kind: 'bullet-clinic',
    title: 'Writing Verifiable Experience Bullets (Without Fake Percentages)',
    jaTitle: '誇張ゼロで伝わる実績箇条書きの書き方',
    subtitle: 'Replace duty lists and invented "increased efficiency by 42%" claims with Action + Context + Honest Impact using 6 real-world anchors.',
    jaSubtitle: '単なる業務一覧や「効率42%向上」といった根拠なき数字を卒業し、6つの検証可能な軸で実務の価値を伝えます。',
    estimatedMinutes: 15,
    study: {
      coreInsight: {
        en: 'Bad career advice tells every worker to slap a percentage onto every bullet ("boosted coffee sales by 35%"). Experienced managers spot invented metrics in two seconds and will ask "How did you measure that?" in the interview. Great resume bullets do not need fake percentages; they pair what you did (Action + Context) with one honest, verifiable anchor you can explain calmly out loud: volume, speed, accuracy, a workflow fix, manager trust, or a clear customer/team outcome.',
        ja: '「すべての実績にパーセントを入れろ (コーヒー売上35%増など)」という画一的な助言は逆効果です。経験ある採用担当は根拠のない数字をすぐに見抜き、面接で「どうやって算出したのですか？」と尋ねます。優れた箇条書きに作った割合は不要です。「行動＋文脈」に、面接で落ち着いて説明できる6つの誠実な根拠 (規模・スピード・正確性・改善の前後・信頼と指導・相手への成果) のいずれかを添えるだけで十分強力になります。',
      },
      employerLens: {
        title: 'Why Verifiable Scope Beats Inflated Numbers',
        jaTitle: '盛ったパーセントより「検証可能な実務規模」が評価される理由',
        points: [
          {
            label: 'Managers mentally test every number you write',
            jaLabel: '書いた数字はすべて面接で裏取りされる前提で読まれる',
            detail:
              'If you write "Managed 3 cash drawers totaling ~$4,000 per weekend shift with zero shortages for 10 months," you can explain how the POS closing report tracked it. If you invent "improved customer satisfaction by 28%," you get caught.',
            jaDetail:
              '「週末シフトで合計約4,000ドルのレジ3台を10か月間過不足ゼロで締めた」ならPOS日報で説明できます。「顧客満足度28%向上」と根拠なく書くと、質問された瞬間に信頼が崩れます。',
          },
          {
            label: 'Action + Context + Honest Impact works in every job',
            jaLabel: '「行動＋文脈＋誠実な結果」は全職種で使える',
            detail:
              'Whether you washed lab glassware, stocked night-shift pallets, processed insurance claims, or shipped database migrations, showing the scale and what stayed reliable proves real value.',
            jaDetail:
              '実験器具の滅菌、夜間倉庫の仕分け、保険請求処理、データベース移行など、どんな職種でも「どの規模で何を守り、何を良くしたか」を示せば確かな実績になります。',
          },
          {
            label: 'Plain verbs beat pompous corporate jargon',
            jaLabel: '気取ったカタカナ英語より「動作が見える動詞」が強い',
            detail:
              'Use direct verbs that show real work: Built, Reconciled, Coordinated, Trained, Audited, Repaired, Triaged, Reduced, Documented, Resolved. Skip empty filler like "Spearheaded synergistic excellence."',
            jaDetail:
              'Built、Reconciled、Coordinated、Trained、Audited、Triaged、Documented など、具体的な作業風景が浮かぶ動詞を選びましょう。意味の薄い美辞麗句は読み飛ばされます。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Hospitality / Cafe Shift Lead bullet',
          weak: 'Responsible for making drinks, operating cash register, and helping customers.',
          aiTrap: 'Spearheaded world-class beverage artistry and elevated guest delight metrics by 45% through dynamic hospitality synergy.',
          strong: 'Balanced 3 POS cash drawers totaling $4,200 per weekend shift with zero end-of-day shortages across 11 consecutive months.',
          why: 'Replaces generic duties and absurd fake percentages with exact operational scale and reliability a store manager immediately understands.',
          jaWhy: 'ありきたりな職務羅列や不自然な割合を避け、店長が一目で価値を理解できる金額規模と正確性を示しています。',
          speakable: false,
        },
        {
          context: 'Healthcare / Nursing or Clinic Support bullet',
          weak: 'Helped nurses with patient intake and updated computer charts.',
          aiTrap: 'Revolutionized outpatient clinical throughput by 38% via empathetic cross-functional healthcare optimization.',
          strong: 'Completed intake vitals, medication reconciliation, and Epic charting for 28 to 35 outpatient cardiology visits per shift while keeping pre-visit rooms ready on schedule.',
          why: 'Volume (28-35 visits), exact tasks (vitals, medication reconciliation, Epic), and operational cadence show clinical readiness without inventing survey numbers.',
          jaWhy: '1シフトの担当件数、具体的な処置・EHR記録内容、定時進行への貢献が明確で、架空の満足度スコアなしに即戦力性が伝わります。',
          speakable: false,
        },
        {
          context: 'Office Admin / Finance Coordinator bullet',
          weak: 'Organized vendor invoices and answered billing emails.',
          aiTrap: 'Engineered transformative accounts-payable synergy, accelerating enterprise revenue velocity by 52%.',
          strong: 'Standardized 400+ monthly vendor invoices into a single shared naming and tracking sheet, cutting accounting lookup time from several minutes to under 30 seconds during month-end close.',
          why: 'Shows volume plus a concrete before-to-after workflow improvement that anyone on a finance team can picture immediately.',
          jaWhy: '月間処理件数に加え、「数分かかっていた検索を30秒未満にした」という誰でも納得できる改善の前後比較が効いています。',
          speakable: false,
        },
      ],
      phrases: [
        {
          phrase: 'Reconciled / Audited / Verified [volume] with zero [error type] across [time period]',
          register: 'Direct Written English',
          note: 'Ideal for retail cash handling, finance, logistics, lab prep, and healthcare charting.',
          jaNote: 'レジ締め、経理、在庫、検査、カルテ管理など「ミスのなさ」が価値になる職種に最適です。',
        },
        {
          phrase: 'Replaced [messy before-state] with [simple tool/checklist], reducing [concrete friction]',
          register: 'Direct Written English',
          note: 'Captures workflow improvements cleanly without needing executive revenue metrics.',
          jaNote: '売上数字を持たない事務・現場・学生でも、業務改善の価値を明確に示せる型です。',
        },
        {
          phrase: 'Selected by [manager/supervisor] to train [number] new hires on [specific tasks]',
          register: 'Direct Written English',
          note: 'Turns informal leadership and manager trust into verifiable resume proof.',
          jaNote: '管理職の肩書がなくても、上司からの信頼と新人指導の実績を客観的に証明できます。',
        },
        {
          phrase: 'Maintained [standard/turnaround] during [high-volume condition]',
          register: 'Direct Written English',
          note: 'Shows composure and execution under real peak pressure.',
          jaNote: '繁忙期やピーク時でも品質や納期を崩さなかった安定感を伝える表現です。',
        },
      ],
      regionalWatch: {
        en: 'US and Canadian resumes strongly favor crisp verb-first bullets with implied first person (no "I" or "my"). UK CVs increasingly use the same verb-first format, though brief contextual opening lines under a role ("Reported to Operations Director across 3 regional depots") are also common. In Japan\'s shokumu-keirekisho, candidates often write short narrative duty summaries followed by specific achievements (jisseki); when converting to an English resume, compress long duty paragraphs into 3 to 5 tight Action + Context + Honest Impact bullets per role.',
        ja: '米国・カナダのレジュメでは主語「I」を省き、動詞から始める簡潔な箇条書きが基本です。英国CVでも同じ形式が主流ですが、役職直下に1行の背景説明を添えることもあります。日本の職務経歴書は業務概要の文章と「実績」を分けて長く書く傾向があるため、英語レジュメに変換する際は1社あたり3〜5本の「行動＋文脈＋誠実な結果」箇条書きへ圧縮すると読みやすくなります。',
      },
      interactive: {
        anchors: [
          {
            id: 'volume-scale',
            name: 'Volume & Scale',
            jaName: '処理件数・規模',
            whenToUse: 'When your role handles steady daily transactions, orders, guests, patients, tickets, or assets.',
            example: 'Processed 90+ inbound freight shipments per week across 12 regional carriers, verifying pallet counts and bills of lading.',
          },
          {
            id: 'cadence-turnaround',
            name: 'Cadence & Turnaround',
            jaName: '頻度・処理スピード',
            whenToUse: 'When meeting deadlines, shift cutoffs, SLA windows, or steady weekly schedules defines good work.',
            example: 'Closed monthly bank reconciliations by business day 3 every quarter across 6 operating accounts.',
          },
          {
            id: 'reliability-accuracy',
            name: 'Reliability, Accuracy & Safety',
            jaName: '正確性・無事故・規定順守',
            whenToUse: 'When avoiding errors, injuries, cash shortages, compliance flags, or production bugs is the core mission.',
            example: 'Maintained 100% labeling and cold-chain temperature log compliance across 14 consecutive quarterly FDA inspections.',
          },
          {
            id: 'workflow-fix',
            name: 'Before-to-After Workflow Fix',
            jaName: '業務手順の改善 (ビフォー・アフター)',
            whenToUse: 'When you created a checklist, organized a stockroom, simplified a spreadsheet, or fixed a recurring bottleneck.',
            example: 'Reorganized backroom footwear shelves by size and SKU prefix, cutting peak-hour stock lookup time from several minutes to under 30 seconds.',
          },
          {
            id: 'trust-training',
            name: 'Manager Trust & Peer Training',
            jaName: '上司からの信頼・新人指導',
            whenToUse: 'When you were trusted with keys, closing duties, shift coverage, or training new staff even without a formal manager title.',
            example: 'Trusted by branch manager to hold closing keys and onboard 5 newly hired associates on opening/closing register procedures.',
          },
          {
            id: 'stakeholder-outcome',
            name: 'Customer, Patient or Team Outcome',
            jaName: '顧客・患者・チームへの具体的成果',
            whenToUse: 'When your work directly unblocked teammates, calmed frustrated clients, or prevented repeat escalations.',
            example: 'Created a plain-language discharge instruction sheet with nursing leads, reducing repeat post-visit phone questions about follow-up scheduling.',
          },
        ],
        makeovers: [
          {
            sector: 'Restaurant / Cafe',
            weak: 'Worked as a barista and helped open the shop on weekends.',
            fakeMetric: 'Boosted espresso department revenue by 43% through world-class customer delight.',
            honestStrong: 'Opened a 4-station espresso bar at 5:30 AM on weekends, preparing 180+ morning orders per shift while keeping drink wait times under 6 minutes.',
            why: 'Replaces vague attendance and invented sales claims with verifiable shift responsibility, real volume, and clear rush pacing.',
          },
          {
            sector: 'Retail',
            weak: 'Assisted customers on the sales floor and restocked items.',
            fakeMetric: 'Increased store conversion rate by 31% through hyper-personalized merchandising synergy.',
            honestStrong: 'Assisted 60+ daily shoppers with sizing, exchanges, and warranty returns, and reorganized backroom footwear stock by SKU so floor staff could locate sizes quickly during weekend rushes.',
            why: 'Pairs real customer volume with a concrete before-to-after stockroom improvement any retail manager respects.',
          },
          {
            sector: 'Healthcare',
            weak: 'Scheduled patient appointments and answered clinic phones.',
            fakeMetric: 'Elevated patient satisfaction scores by 48% across the healthcare ecosystem.',
            honestStrong: 'Managed multi-provider clinic schedules for 4 cardiologists in Epic, coordinating urgent diagnostic follow-ups and verifying insurance authorizations prior to visit day to prevent same-day cancellations.',
            why: 'Specifies provider count, software tool, and the real clinical pain point prevented (same-day cancellations).',
          },
          {
            sector: 'Logistics / Manufacturing',
            weak: 'Operated forklift and packed boxes for outgoing trucks.',
            fakeMetric: 'Optimized global supply-chain velocity by 39% via lean operational excellence.',
            honestStrong: 'Operated stand-up reach forklift across a 120-pallet cold-storage bay with zero safety incidents over 2 years, staging 35+ outbound LTL loads daily ahead of 4:00 PM carrier cutoffs.',
            why: 'Uses exact equipment, safety record, daily load volume, and hard carrier deadlines instead of buzzwords.',
          },
          {
            sector: 'Admin / Finance',
            weak: 'Responsible for accounts payable and filing invoices.',
            fakeMetric: 'Slashed enterprise financial overhead by 34% through visionary accounting workflows.',
            honestStrong: 'Processed 320+ monthly vendor invoices in QuickBooks and Excel, catching duplicate billings before payment runs and keeping vendor payment inquiries current within 1 business day.',
            why: 'Shows volume, tools, risk prevention (duplicate billings), and response reliability without fabricated cost-cut percentages.',
          },
          {
            sector: 'Software Engineering',
            weak: 'Worked on backend APIs and fixed bugs in Python.',
            fakeMetric: 'Accelerated cloud platform synergy by 65% and eliminated 100% of technical debt.',
            honestStrong: 'Refactored payment webhook ingestion in Python and PostgreSQL with idempotency keys, eliminating duplicate-charge incidents across 140k monthly transactions and cutting recurring billing-support escalations.',
            why: 'Names the exact technical mechanism, real transaction volume, and observable team outcome without exaggerated claims.',
          },
        ],
      },
    },
    practice: {
      title: 'Rewrite 3 Duty Bullets Using Honest Impact Anchors',
      jaTitle: '業務羅列の3項目を誠実な実績文へ書き換える',
      prompt:
        'Take 3 plain duty statements from your past jobs, part-time work, internships, or lab/class projects. Rewrite each one using Action + Context + one of the 6 verifiable anchors (no invented percentages). Then double-check that you could explain every detail calmly in an interview.',
      jaPrompt:
        'これまでの仕事・アルバイト・インターン・研究プロジェクトから「単なる担当業務」の文を3つ選び、「行動＋文脈＋6つの検証可能な根拠のいずれか」に書き換えてください (根拠のないパーセントは禁止)。面接で質問されても落ち着いて説明できる内容か確認しましょう。',
      quickCheck: {
        question:
          'You worked as a cafe shift lead and do not have access to store revenue reports. Which resume bullet is strongest and most defensible?',
        jaQuestion:
          'カフェのシフトリーダー経験があり、店舗の売上データにはアクセスできませんでした。最も説得力があり面接でも堂々と説明できる記載はどれですか？',
        options: [
          'Increased store coffee revenue by 27% through passionate customer engagement.',
          'Responsible for opening the shop, making espresso drinks, and closing the register.',
          'Led a 4-person weekend shift serving 200+ morning guests, balanced two cash drawers with zero shortages over 9 months, and trained 4 new baristas.',
        ],
        correctIndex: 2,
        explanation:
          'Option C uses verifiable facts you directly observed and controlled (team size, guest volume, cash accuracy, peer training) without inventing store revenue percentages you could never prove.',
        jaExplanation:
          '3つ目は、自分が直接担い検証できる事実 (人数、来店規模、レジ過不足ゼロ、新人指導数) だけで構成されており、証明できない売上比率を捏造するリスクがありません。',
      },
      workspaceAction: {
        label: 'Apply in Resume & CV Studio',
        jaLabel: 'レジュメスタジオで反映する',
        targetSection: 'resume',
      },
      checklist: [
        {
          en: 'Every bullet begins with a plain, concrete action verb (no "Responsible for" or "Duties included").',
          ja: 'すべての箇条書きを具体的な動作動詞で始めた (Responsible for 等を削除)。',
        },
        {
          en: 'Zero invented percentages or unverified survey claims appear anywhere in my bullets.',
          ja: '裏付けのないパーセントや推測の満足度数値が一切含まれていない。',
        },
        {
          en: 'Each bullet uses at least one honest anchor (volume, cadence, accuracy, workflow fix, trust/training, or stakeholder outcome).',
          ja: '各項目に6つの誠実な根拠 (規模・速度・正確性・改善・信頼・相手への成果) のうち最低1つを組み込んだ。',
        },
        {
          en: 'Each bullet stays concise (1 to 2 lines) and uses terms I can explain effortlessly out loud.',
          ja: '各項目が1〜2行に収まり、面接でそのまま自分の言葉で説明できる内容になっている。',
        },
      ],
      sampleStarter:
        'Bullet 1 (Before): Responsible for answering customer emails and tracking orders.\nBullet 1 (Honest Rewrite): Resolved 45+ daily order and shipping inquiries in Zendesk within 4 business hours, flagging carrier delays proactively before customers called in.\n\nBullet 2 (Before): [Paste a weak duty bullet]\nBullet 2 (Honest Rewrite): [Action verb] + [real context/tools] + [verifiable anchor]',
    },
  },

  // =========================================================================
  // LESSON 06
  // =========================================================================
  {
    id: '06-cover-letters-that-work',
    number: 6,
    stageId: 'stage-2',
    kind: 'letter-clinic',
    title: 'Cover Letters & Short Application Notes That Sound Human',
    jaTitle: '人間味と説得力のあるカバーレターと短い応募メモ',
    subtitle: 'Know when a letter actually helps, skip generic AI flattery, and bridge 2 employer needs to 2 real pieces of evidence in under 250 words.',
    jaSubtitle: '本当に効く場面を見極め、AI定型のお世辞を捨て、250語以内で「企業の課題2つ」と「自分の実績2つ」を的確に結びます。',
    estimatedMinutes: 13,
    study: {
      coreInsight: {
        en: 'Hiring managers do not hate cover letters; they hate three-paragraph AI-generated flattery that repeats the resume line by line. Field research (such as the ResumeGo callback study) found that genuinely tailored cover letters can lift interview callbacks meaningfully, especially for small-to-mid-size teams, career pivots, referrals, and academic search committees, whereas generic letters add zero lift. Keep yours short (180-260 words), plainspoken, and structured as a direct Need-to-Proof bridge.',
        ja: '採用担当が嫌うのはカバーレターそのものではなく、レジュメの言い換えとAI風のお世辞を並べた3段落の定型文です。実証調査 (ResumeGo のフィールド実験など) でも、汎用テンプレートには効果がない一方、応募先の課題に合わせて丁寧に書かれたレターは特に中堅・中小企業、異業種転職、リファラル、学術選考で面接率を高めることが示されています。180〜260語に絞り、「相手が必要としていること」と「自分の具体的実績」を率直につなぐのが最も効果的です。',
      },
      employerLens: {
        title: 'The 3-Part Need-to-Proof Cover Letter',
        jaTitle: '読まれるカバーレターの3パート構成 (課題と実績の橋渡し)',
        points: [
          {
            label: 'Paragraph 1 (2-3 sentences): Role + Why your background makes sense',
            jaLabel: '第1段落 (2〜3文): 応募職種と自分の立ち位置の明確化',
            detail:
              'State the exact role, name a referral if you have one, and give a one-sentence plain connection between your background and their core need. Skip "I was thrilled to discover your prestigious opening."',
            jaDetail:
              '応募職種 (紹介者がいれば氏名も) を明記し、自分の経歴が相手の中核課題にどう重なるかを1文で端的に伝えます。「貴社の素晴らしい求人を発見し胸が高鳴りました」のような定型導入は不要です。',
          },
          {
            label: 'Paragraph 2 (1-2 tight paragraphs): Two employer needs → Two real proofs',
            jaLabel: '第2段落 (短い1〜2段落): 求人の課題2つに自分の証拠2つを対応させる',
            detail:
              'Pick two concrete priorities from the job description and share one specific example for each that adds context your bullet points could not fit (especially helpful for career pivots or relocation).',
            jaDetail:
              '求人票から具体的な優先課題を2つ選び、箇条書きだけでは書ききれない文脈 (異業種からの応用や転居予定など) を補う実例を1つずつ添えます。',
          },
          {
            label: 'Paragraph 3 (2 sentences): Calm, direct close',
            jaLabel: '第3段落 (2文): 押し付けがましくない簡潔な結び',
            detail:
              'Thank them for reviewing your materials and invite a practical conversation about the role. No begging, no fake certainty ("I know I am the perfect fit").',
            jaDetail:
              '書類確認への感謝と、実務の貢献について話せる機会への前向きな一言だけで締めます。過度に下手に出たり「私が完璧な人材です」と断言したりする必要はありません。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Opening paragraph for an Operations Coordinator application',
          weak: 'Dear Sir/Madam, I am writing to apply for the open position at your company. Attached please find my resume for your kind consideration.',
          aiTrap: 'I am thrilled to express my boundless enthusiasm for the Operations Coordinator opportunity at your trailblazing, industry-redefining organization.',
          strong: 'I am applying for the Operations Coordinator position on your Seattle distribution team. Over the past three years at Cedarbrook Health Supply, I have coordinated multi-warehouse delivery schedules and vendor invoicing, and your focus on tightening carrier tracking matches the work I do best.',
          why: 'Immediate clarity: who you are, what role you want, and why your work history fits their exact team.',
          jaWhy: '冒頭3秒で「誰が・どのポジションに・どんな実務経験を持って応募しているか」が一瞬で伝わり、定型文の不自然さもありません。',
          speakable: true,
        },
        {
          context: 'Addressing a career change or relocation inside a cover letter',
          weak: 'Although I currently live out of state and only have hotel experience, I really want a regular office job and hope you will give me a chance to figure it out.',
          strong: 'While my recent title was Hotel Front Desk Supervisor, the work centered on daily billing reconciliation, vendor scheduling, and training eight new staff. I am relocating to Denver in June and am looking to bring those steady coordination habits to a full-time weekday office role.',
          why: 'This is where a cover letter earns its keep: removing recruiter confusion about both relocation timing and transferable office skills in two calm sentences.',
          jaWhy: '異業種の肩書や転居時期の疑問を2文で先回りして解消することこそ、レジュメだけでは果たせないカバーレター本来の価値です。',
          speakable: true,
        },
      ],
      phrases: [
        {
          phrase: 'I am applying for the [Role Title] position on your [Team/Location] team.',
          register: 'Direct Written English',
          note: 'Clean, modern opening that skips archaic "I am writing to express my interest" padding.',
          jaNote: '古風な前置きを省き、応募先と職種を簡潔に明示する現代的な書き出しです。',
        },
        {
          phrase: 'Your posting noted two priorities that overlap directly with my recent work: [Need 1] and [Need 2].',
          register: 'Natural American Professional',
          note: 'Signals immediately that you read the posting carefully rather than mass-blasting a template.',
          jaNote: 'テンプレ一斉送信ではなく、求人票の具体課題を読み込んだ上で書いていることが一目で伝わります。',
        },
        {
          phrase: 'To share one concrete example, when our clinic switched scheduling systems last fall...',
          register: 'Natural American Professional',
          note: 'Transitions smoothly from claim to real story without bragging.',
          jaNote: '自己主張から具体的な裏付けエピソードへ自然につなぐ表現です。',
        },
        {
          phrase: 'Thank you for your time reviewing my background. I would welcome a conversation about how I could support your team.',
          register: 'Natural American Professional',
          note: 'Respectful, peer-level closing that fits virtually every industry.',
          jaNote: '業種を問わず使える、丁寧かつ対等な結びの定番表現です。',
        },
      ],
      regionalWatch: {
        en: 'In the US and UK, skip "Dear Sir or Madam" (dated and overly rigid); use "Dear [Hiring Manager Name]," or "Dear [Team Name] Hiring Team," instead. For high-volume hourly or tech-portal applications with only a short "Additional Note" text box, write a crisp 3-to-4-sentence note rather than uploading a full-page formal letter. For academic faculty or fellowship roles, a 1-to-2-page formal academic cover letter summarizing research agenda, teaching record, and institutional fit remains standard.',
        ja: '米国・英国では「Dear Sir or Madam」は古く堅すぎる印象になるため、「Dear [担当者名],」または「Dear [チーム名] Hiring Team,」を使います。シフト職やテック企業の応募フォームに短い自由記述欄しかない場合は、1頁の正式レターより3〜4文の簡潔な応募メモが効果的です。一方、大学教員や研究職では研究計画・教育歴・所属先との適合をまとめた1〜2頁の学術カバーレターが今も標準です。',
      },
      interactive: {
        whenToWrite: [
          {
            scenario: 'Career pivot, relocation, employment gap, or referral',
            recommendation: 'Strongly recommended (180-250 words)',
            why: 'A resume shows a timeline, not context. Two concise paragraphs explain how your skills transfer or when you arrive locally so reviewers do not guess.',
          },
          {
            scenario: 'Small-to-mid-size company, nonprofit, clinic, or direct hiring-manager email',
            recommendation: 'Strongly recommended (short letter or clean email body)',
            why: 'The actual manager or director often reads applications directly and looks for clear writing and specific comprehension of the team\'s daily workload.',
          },
          {
            scenario: 'Academic faculty, postdoc, or grant-funded research search',
            recommendation: 'Mandatory (1-2 page scholarly cover letter)',
            why: 'Search committees expect a clear synthesis of research program, methods, publications, teaching fit, and why your work connects to their department.',
          },
          {
            scenario: 'High-volume shift portal or large tech form where cover letter is optional',
            recommendation: 'Optional - use a 3-sentence note if a text box is offered; skip generic boilerplate',
            why: 'Uploading generic flattery hurts rather than helps. Either write 3 genuinely tailored sentences or invest that time in sharper resume bullets.',
          },
        ],
        pairs: [
          {
            sector: 'Healthcare / Clinical Coordinator',
            genericFlattery: 'I am passionately inspired by Mercy Clinic\'s revolutionary commitment to patient-centric excellence and would be honored to bring my dynamic energy to your esteemed healthcare family.',
            credibleSpecific: 'Your posting emphasized reducing same-day cardiology cancellations through proactive insurance verification and clear patient instructions. Over the past two years at Oakridge Internal Medicine, I verified prior authorizations for 30+ weekly referrals and walked older patients through pre-visit prep checklists by phone.',
            why: 'Replaces hollow praise with two exact clinic bottlenecks solved in comparable volume.',
          },
          {
            sector: 'Manufacturing / Quality Technician',
            genericFlattery: 'As a dedicated, detail-oriented perfectionist with a lifelong passion for manufacturing excellence, I am excited to hit the ground running and exceed all expectations.',
            credibleSpecific: 'I am applying for the second-shift Quality Technician opening in your precision-machining plant. In my current role inspecting aluminum housing runs, I perform micrometer and CMM checks every two hours, log non-conformances in ISO 9001 binders, and flag tool wear early before scrap piles up.',
            why: 'Names shift alignment, exact inspection tools, ISO documentation, and practical cost-prevention habits.',
          },
          {
            sector: 'Admin / Operations (Career Pivot from Retail)',
            genericFlattery: 'Although I come from retail, I am a fast-learning team player eager to leverage my synergy and passion in a professional office setting.',
            credibleSpecific: 'While my last three years were in retail store leadership, roughly half of my weekly hours were spent building shift schedules for 14 employees, reconciling vendor deliveries against purchase orders, and documenting onboarding steps. I am moving into a weekday Operations Assistant role to focus full-time on that scheduling and invoice coordination work.',
            why: 'Reframes retail experience into verifiable office mechanics without apologizing for the prior industry.',
          },
          {
            sector: 'Research Assistant / Academic Lab',
            genericFlattery: 'Dr. Patel\'s groundbreaking, world-changing research deeply inspires me, and I am thrilled at the prospect of contributing my passion to your legendary laboratory.',
            credibleSpecific: 'I am applying for the Research Assistant position supporting your single-cell RNA-seq project on airway inflammation. During my undergraduate thesis in Dr. Lin\'s lab, I maintained primary mouse tissue protocols, ran QC checks on 24 sequencing libraries in R, and documented reproducible bench steps for incoming lab members.',
            why: 'Demonstrates actual familiarity with the PI\'s topic and proves concrete wet-lab plus analytical readiness.',
          },
        ],
      },
    },
    practice: {
      title: 'Build a Need-to-Proof Mini Cover Note',
      jaTitle: '課題と実績をつなぐ短いカバーノートを書く',
      prompt:
        'Pick one real target posting. Write down 2 specific employer needs from the ad, then draft a plainspoken 150-to-200-word cover note (3 short paragraphs) connecting each need to one verifiable example from your background. Zero buzzwords or flattery.',
      jaPrompt:
        '志望する求人を1つ選び、求人票にある具体的な課題を2つ書き出した上で、それぞれに自分の実例を対応させた150〜200語の短いカバーノート (3段落) を書いてみましょう。美辞麗句やお世辞はゼロにします。',
      quickCheck: {
        question:
          'When is a short tailored cover letter most likely to give your application a real edge?',
        jaQuestion:
          '簡潔にカスタマイズしたカバーレターが、選考で実際に大きな強みになりやすいのはどの場面ですか？',
        options: [
          'When you paste the exact same generic paragraph praising the company\'s "world-class culture" into 40 portals.',
          'When you are pivoting industries, relocating, applying to a small-to-mid-size team, or explaining context your resume timeline alone cannot show.',
          'When you rewrite every single bullet from your resume into full paragraphs so the reader reads everything twice.',
        ],
        correctIndex: 1,
        explanation:
          'Tailored cover letters work best when they supply missing context (pivots, moves, referrals) or connect two specific team needs directly to concrete proof without repeating the resume verbatim.',
        jaExplanation:
          'カバーレターは、異業種転職・転居・紹介などの背景補完や、求人の中核課題2点と自分の実績を直接結びつける場面で最も価値を発揮します。レジュメの単なる言い換えや汎用のお世辞は逆効果です。',
      },
      workspaceAction: {
        label: 'Open Cover Letter Studio',
        jaLabel: 'カバーレタースタジオを開く',
        targetSection: 'cover-letter',
      },
      checklist: [
        {
          en: 'Total length stays crisp (roughly 150-260 words for industry roles, or 3-4 sentences for a portal note).',
          ja: '長さが簡潔に収まっている (一般職は150〜260語前後、応募欄メモなら3〜4文)。',
        },
        {
          en: 'My opening names the exact role and avoids stiff or fake phrases ("Dear Sir/Madam", "thrilled to express my passion").',
          ja: '冒頭で応募職種を明記し、古い定型表現や大げさな熱意表現を使っていない。',
        },
        {
          en: 'I matched 2 real needs from the job description to 2 concrete examples instead of repeating my whole resume.',
          ja: 'レジュメの焼き直しではなく、求人の課題2点に具体例2点を直接対応させた。',
        },
        {
          en: 'My closing is calm, courteous, and free of pushy or apologetic language.',
          ja: '結びが落ち着いて丁寧であり、押し付けがましさも過度な卑下もない。',
        },
      ],
      sampleStarter:
        'Dear [Team Name] Hiring Team,\n\nI am applying for the [Role Title] position in [City / Team]. Over the past [X years/months] in [current/recent setting], I have handled [core overlap], and your focus on [Need 1] and [Need 2] aligns closely with the day-to-day work I do well.\n\n[3-4 sentences connecting Need 1 and Need 2 to concrete verifiable examples.]\n\nThank you for your time reviewing my background. I would welcome a conversation about how I can support your team.\n\nSincerely,\n[Your Name]',
    },
  },

  // =========================================================================
  // LESSON 07
  // =========================================================================
  {
    id: '07-networking-and-referrals',
    number: 7,
    stageId: 'stage-3',
    kind: 'outreach-workshop',
    title: 'Practical Networking, Informational Chats & Ethical Referrals',
    jaTitle: '実践的ネットワーキング・情報収集面談・誠実なリファラル相談',
    subtitle: 'Use strong, dormant, and weak ties appropriately across industries, write low-pressure messages, and ask for referrals without putting anyone on the spot.',
    jaSubtitle: '業界ごとに強い繋がり・休眠人脈・緩やかな繋がりを使い分け、相手に負担をかけない連絡とリファラル相談を実践します。',
    estimatedMinutes: 14,
    study: {
      coreInsight: {
        en: 'Networking does not mean collecting business cards at awkward mixers or sliding into strangers\' inboxes asking "Can you get me a job?" Empirical labor-market research shows different ties help in different sectors: moderately weak ties often surface new leads in corporate and tech fields (Rajkumar et al., 2022), while strong ties and direct local introductions dominate hospitality, trades, manufacturing, and healthcare. Meanwhile, dormant ties (former coworkers, managers, or classmates you have not messaged in 1 to 4 years) combine existing trust with fresh information (Levin et al., 2011).',
        ja: 'ネットワーキングとは、気まずい交流会で名刺を配り歩いたり、見知らぬ人に「仕事を紹介してください」と送ったりすることではありません。労働市場の実証研究では、ITやオフィス職では「緩やかな繋がり (弱い紐帯)」が新しい情報をもたらしやすい一方 (Rajkumar et al., 2022)、接客・現場技術・製造・医療では「強い繋がり」や地域の直接紹介が大きな力を持つことがわかっています。さらに1〜4年連絡していない元同僚や同級生といった「休眠人脈」は、既存の信頼と新しい情報網の両方を持つ高い価値があります (Levin et al., 2011)。',
      },
      employerLens: {
        title: 'Why Ethical Referrals Work (and What Ruins Them)',
        jaTitle: 'リファラルが機能する理由と、信頼を損ねるNG行動',
        points: [
          {
            label: 'A referral is an information signal, not a hidden backdoor',
            jaLabel: 'リファラルは「裏口」ではなく「信頼の情報シグナル」',
            detail:
              'Research on hiring referrals (Brown et al., 2016) shows employers value referrals because employees stake their own reputation on whether a candidate is dependable and easy to work with. A referral gets your resume read carefully; your own evidence still has to earn the offer.',
            jaDetail:
              '採用研究 (Brown et al., 2016) でも、紹介者が自身の社内評価を懸けて推薦するからこそリファラルは信頼されると示されています。紹介は書類をしっかり読んでもらう入り口であり、最終判断は本人の実力次第です。',
          },
          {
            label: 'Always give the other person a comfortable exit',
            jaLabel: '相手が気まずくならずに断れる余地を必ず残す',
            detail:
              'Saying "Totally fine if you do not feel comfortable referring or do not know the team well" protects the relationship. People are far more willing to help when they never feel cornered.',
            jaDetail:
              '「部署が違ったり気兼ねがあれば全く気にしないでください」と一言添えることで関係を守れます。追い詰められない相手ほど、結果的に親身に助けてくれるものです。',
          },
          {
            label: 'Do the preparation work so helping you takes 60 seconds',
            jaLabel: '相手の作業負担が60秒で済むよう材料を揃える',
            detail:
              'If someone agrees to refer or introduce you, send one short email with the exact job link, your PDF resume, and 2 sentences explaining why your background fits so they can forward it without rewriting anything.',
            jaDetail:
              '紹介や取り次ぎを承諾してもらえたら、求人URL、PDFレジュメ、そして適合理由をまとめた2文の転送用メモを添え、相手が書き直す手間を省きましょう。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Reaching out to a second-degree contact or alum working at a target hospital or company',
          weak: 'Hi, I am looking for a job. Can you refer me to any open positions at your company? Attached is my resume.',
          aiTrap: 'I hope this message finds you thriving! I am profoundly inspired by your extraordinary career journey and would be deeply humbled to pick your brilliant brain over virtual coffee.',
          strong: 'Hi Marcus, we both studied under Dr. Sato at UW. I am exploring clinical data coordinator roles in Seattle and saw you moved from hospital intake into data ops at Northwest Health. Would you have 15 minutes next week for two quick questions about how your team is structured? No pressure at all if your schedule is packed.',
          why: 'Clear shared context, concrete 15-minute scope, genuine curiosity about real work, and an easy out. Zero flattery and zero premature referral ask.',
          jaWhy: '共通点、15分という明確な枠、具体的な業務への関心、そして断りやすさが揃っています。過剰なお世辞も唐突な紹介依頼もありません。',
          speakable: false,
        },
        {
          context: 'Asking a trusted former coworker about an open role at their new workplace',
          weak: 'Hey! Long time no talk. Can you get me an interview at your place? I really need to leave my current job.',
          strong: 'Hey Priya, hope things have been going well at Cascade Logistics. I noticed your team posted an Operations Coordinator opening (Req #4182) that overlaps closely with the vendor scheduling we used to handle together. If you feel comfortable sharing what the team is like, or putting my name in if it seems like a real fit, I would appreciate it - and totally understand if you prefer not to.',
          why: 'Warm, specific to one exact posting, reminds them of shared work proof, and explicitly respects their judgment.',
          jaWhy: '具体的な求人番号を挙げ、一緒に働いた実務の接点を思い出しやすくした上で、紹介可否の判断を相手に委ねています。',
          speakable: false,
        },
      ],
      phrases: [
        {
          phrase: 'No pressure at all if your week is full.',
          register: 'Conversational Workplace',
          note: 'Standard American way to make declining or ignoring an outreach message feel completely comfortable.',
          jaNote: '相手が多忙な場合に無理なく断れる空気を作る、米国ビジネスでの自然な気遣い表現です。',
        },
        {
          phrase: 'Would you have 15 minutes sometime next week for two quick questions about [specific topic]?',
          register: 'Natural American Professional',
          note: 'Bounded time plus specific topic dramatically increases reply rates compared to vague "pick your brain" requests.',
          jaNote: '「お話を伺いたい」と漠然と頼むより、15分・質問2つと枠を絞る方が返信率が大きく上がります。',
        },
        {
          phrase: 'Totally fine if you do not know that team or prefer not to refer.',
          register: 'Conversational Workplace',
          note: 'Protects a contact\'s professional boundaries when asking about an internal referral.',
          jaNote: 'リファラル相談の際、相手の立場や社内評価への配慮を示す大切な一言です。',
        },
        {
          phrase: 'To save you time, here is the job link plus two lines you can copy directly if you decide to submit it.',
          register: 'Natural American Professional',
          note: 'Removes friction after someone agrees to help.',
          jaNote: '相手が紹介を快諾してくれた後、入力作業の手間を最小限にする実務的な配慮です。',
        },
        {
          phrase: 'Hi, is the shift manager available for two minutes? I applied online for the morning baker role and wanted to introduce myself briefly.',
          register: 'Conversational Workplace',
          note: 'Calm, respectful in-person introduction for local hospitality, retail, and trades roles (timed outside rush hours).',
          jaNote: '飲食・小売・地域現場職で、ピーク時間帯を避けて店長へ簡潔に挨拶する際の自然な英語です。',
        },
      ],
      regionalWatch: {
        en: 'Direct LinkedIn informational outreach to alumni or peer practitioners is completely normal in the US, Canada, and the UK, provided messages stay short (under 100 words) and respectful. In Japan, cold outreach to strangers is less common outside international tech or startup circles, so warm introductions through former colleagues, university seminar alumni (zemi), or trusted recruiting partners generally work better. In local service, healthcare clinics, and skilled trades worldwide, in-person reliability and direct former-supervisor recommendations often beat online networking.',
        ja: '米国・カナダ・英国では、同窓生や同業の先輩へLinkedIn等で100語以内の短い情報収集メッセージを送ることはごく一般的です。日本では外資系ITやスタートアップを除き見知らぬ相手への直接連絡はまだ少なめなため、元同僚・ゼミOB/OG・信頼できる紹介者経由の温かい繋ぎが機能しやすい傾向があります。また地域の飲食・医療・現場技術職では、オンラインよりも直接の挨拶や元上司からの口添えが最も強い力を持つことが世界共通で多くあります。',
      },
      interactive: {
        tieTypes: [
          {
            type: 'Strong Ties (Former Supervisors, Close Coworkers, Instructors, Local Contacts)',
            bestFor: 'Hospitality, retail, healthcare, manufacturing, trades, and high-trust referrals anywhere',
            why: 'They have directly watched you show up on time, stay calm under pressure, and deliver clean work, so their endorsement carries real credibility.',
          },
          {
            type: 'Dormant Ties (Past Colleagues, Alumni, Vendors from 1-4 Years Ago)',
            bestFor: 'Career pivots, mid-career moves, and discovering unposted team needs across sectors',
            why: 'You already share goodwill and history, yet because they moved to new workplaces, they now sit inside networks you do not yet see.',
          },
          {
            type: 'Moderately Weak Ties (Second-Degree Peers, Industry Groups, Past Event Contacts)',
            bestFor: 'Tech, finance, corporate operations, and research roles where information spans wide networks',
            why: 'Casual acquaintances often circulate in different companies and hiring circles, exposing you to openings outside your immediate bubble.',
          },
        ],
        templates: [
          {
            id: 'dormant-reconnect',
            scenario: 'Dormant Colleague Reconnect',
            subject: 'Quick hello from [Previous Workplace]',
            body: 'Hi Elena,\n\nHope you have been doing well since our days at Harbor Clinic. I saw you moved into operations leadership at Evergreen Health - glad to see things going well there.\n\nI am starting to look for my next full-time coordinator role in the Seattle area this spring, so I wanted to say hello and hear how you have liked Evergreen if you have 10 minutes to catch up sometime. No rush at all.\n\nBest,\nJordan',
            etiquetteNote: 'Keep reconnect notes warm and low-stakes; do not attach a resume on the first message unless they ask.',
          },
          {
            id: 'info-chat-15min',
            scenario: '15-Minute Informational Question',
            subject: 'Quick question from a fellow [School/Field] grad',
            body: 'Hi Devon,\n\nI came across your profile through the Portland State alumni group. I have worked in retail inventory for three years and am preparing to move into warehouse logistics coordination.\n\nWould you have 15 minutes next week for two brief questions about what skills actually mattered most in your first six months at Summit Freight? Totally understand if your schedule is packed.\n\nThanks either way,\nJordan',
            etiquetteNote: 'Never turn an informational chat into a surprise pitch. Prepare 3 thoughtful questions, watch the clock, and end at minute 15 unless they invite you to stay.',
          },
          {
            id: 'referral-checkin',
            scenario: 'Low-Pressure Referral Check-In',
            subject: 'Quick question on your Backend Engineer posting (Req #2841)',
            body: 'Hi Sam,\n\nHope your quarter is going smoothly. I noticed your billing engineering team posted a Backend Engineer role (Req #2841) focused on Python APIs and PostgreSQL reliability, which lines up closely with what I have been building at Northwind.\n\nBefore I apply online, I wanted to ask if you know how that team is structured - and if you feel comfortable submitting a referral, I would be glad to send my resume and a short two-line blurb. Completely fine if you do not know that group or prefer not to.\n\nBest,\nJordan',
            etiquetteNote: 'Ask before applying online, because many company referral portals cannot credit an employee referral after a candidate self-applies.',
          },
          {
            id: 'local-manager-intro',
            scenario: 'Local / In-Person Manager Introduction',
            subject: '(In-person brief visit during slow mid-afternoon hours, 2:00-3:30 PM)',
            body: '"Hi, my name is Jordan. I applied online yesterday for the weekend Shift Lead opening and just wanted to introduce myself briefly in case the manager has two free minutes. If you are in the middle of a rush, no problem at all - I brought a clean copy of my resume with my availability noted at the top."',
            etiquetteNote: 'Never walk in during lunch/dinner rushes or shift handoffs. Keep it under 90 seconds, smile calmly, and leave your availability clearly written.',
          },
        ],
      },
    },
    practice: {
      title: 'Draft Two Real Outreach Messages (One Warm, One Informational)',
      jaTitle: '実践メッセージを2通書く (休眠人脈1通・情報収集1通)',
      prompt:
        'Write two short messages (under 90 words each) you could genuinely send this week: (1) a warm check-in to a dormant colleague, supervisor, or classmate, and (2) a low-pressure 15-minute informational message or local manager intro relevant to your sector.',
      jaPrompt:
        '今週実際に送れる90語以内の短いメッセージを2通作成しましょう。(1) しばらく連絡していない元同僚・上司・同級生への近況連絡、(2) 自分の志望業界に合った15分情報収集メッセージまたは現場責任者への簡潔な挨拶。',
      quickCheck: {
        question:
          'You see an open role at a former colleague\'s company. What is the most respectful and effective way to ask about a referral?',
        jaQuestion:
          '元同僚の勤務先に志望求人を見つけました。リファラルについて尋ねる最も誠実で効果的な進め方はどれですか？',
        options: [
          'Message them before applying, name the exact role, briefly note how your work fits, give them a comfortable way to decline, and offer a short forwardable summary if they say yes.',
          'Apply online first, then message them immediately asking them to tell HR to move your name to the top.',
          'Send a 500-word life story and ask them to forward your resume to every manager in the building.',
        ],
        correctIndex: 0,
        explanation:
          'Many referral systems require the employee link before you self-apply, and keeping the ask specific, bounded, and easy to decline protects both your colleague\'s reputation and your relationship.',
        jaExplanation:
          '多くの企業の紹介システムでは自己応募前に社員経由の登録が必要です。また求人番号を特定し、断りやすさと転送用メモを添えることで、相手の負担と信頼の両方を守れます。',
      },
      checklist: [
        {
          en: 'Each written outreach message stays under ~100 words and gets to the point politely.',
          ja: '各メッセージがおよそ100語以内に収まり、礼儀正しく要点に入っている。',
        },
        {
          en: 'I included a concrete shared connection or specific work reason rather than generic flattery.',
          ja: '一般論のお世辞ではなく、具体的な共通点や仕事上の接点を明記した。',
        },
        {
          en: 'I gave the recipient an explicit, comfortable out ("No pressure if your week is full").',
          ja: '相手が負担なく断れる逃げ道の一言を自然に添えた。',
        },
        {
          en: 'I did not attach an unsolicited resume on a cold informational request.',
          ja: '初回の情報収集メッセージに断りなくレジュメを添付していない。',
        },
      ],
      sampleStarter:
        'Message 1 (Dormant Contact):\nSubject: Quick hello from [Former Workplace/School]\nHi [Name], hope things have been going well at [Their Org]. I am starting to explore [Target Role] roles in [City] this [month/season] and would love to hear how you have liked your team if you have 10 minutes to catch up. No rush at all.\nBest, [Your Name]\n\nMessage 2 (Informational / Referral Check-In):\n...',
    },
  },

  // =========================================================================
  // LESSON 08
  // =========================================================================
  {
    id: '08-recruiter-email-lifecycle',
    number: 8,
    stageId: 'stage-3',
    kind: 'inbox-simulator',
    title: 'Professional Recruiting Emails: Scheduling, Follow-Ups & Thank-Yous',
    jaTitle: '採用メール実践: 日程調整・フォローアップ・お礼・辞退',
    subtitle: 'Write BLUF emails recruiters love reading: searchable subjects, 3 timezone-clear windows, spaced follow-ups, substance thank-yous, and clean exits.',
    jaSubtitle: '忙しい採用担当が即処理できる結論先行メール、時差明記の3候補日、適切な間隔の進捗確認、中身のあるお礼、角を立てない辞退。',
    estimatedMinutes: 14,
    study: {
      coreInsight: {
        en: 'Recruiters read dozens of candidate emails on a phone screen between meetings. Every clean email you send is a live work sample showing how organized you will be on the job. Follow BLUF (Bottom Line Up Front), include exact days, dates, and time zones when scheduling, space follow-ups calmly, keep thank-you notes brief and grounded in something real you discussed, and close loops gracefully even after rejection or withdrawal.',
        ja: '採用担当は会議の合間にスマートフォンで何十通もの応募者メールを処理しています。あなたの返信1通1通が、「入社後にどれだけ段取り良く連絡できるか」を示す実物サンプルになります。結論先行 (BLUF)、曜日・日付・タイムゾーン明記の日程提示、落ち着いた間隔での進捗確認、面接内容に触れた短いお礼、そして不採用後や辞退時の丁寧な締めくくりを押さえれば、メール対応だけで確かな信頼を積めます。',
      },
      employerLens: {
        title: 'Five Micro-Habits That Make You Effortless to Coordinate With',
        jaTitle: '「やり取りが楽で信頼できる候補者」になる5つの習慣',
        points: [
          {
            label: 'Keep subject lines searchable',
            jaLabel: '検索しやすい件名を保つ',
            detail:
              'Reply inside the existing thread when scheduling, or start new emails with Role + Your Name + Topic (for example: "Thank You - Dana Sato - Clinical Coordinator Interview"). Never use vague subjects like "Hi" or "Question."',
            jaDetail:
              '日程調整は既存スレッドに返信し、新規メールでは「要件 - 氏名 - 職種」を件名に入れます。「Hi」「Question」だけの件名は検索で埋もれます。',
          },
          {
            label: 'Offer 3 concrete windows with explicit time zones',
            jaLabel: 'タイムゾーン明記で3つの具体枠を出す',
            detail:
              'Write "Tue, May 12: 10:00 AM - 12:30 PM PT (1:00 PM - 3:30 PM ET)" instead of "Anytime Tuesday works." Always state the time zone (PT, ET, GMT, JST) to prevent missed calls.',
            jaDetail:
              '「火曜いつでも可」ではなく、「Tue, May 12: 10:00 AM - 12:30 PM PT」のように曜日・日付・時間帯・タイムゾーンを明記し、時差ミスを防ぎます。',
          },
          {
            label: 'Space follow-ups politely, then move on',
            jaLabel: '進捗確認は1週間空けて最大2回まで',
            detail:
              'Wait 1 full business week after a stated deadline (or after an interview with no stated timeline) before checking in. Send at most one second check-in a week later, then redirect your energy to other applications.',
            jaDetail:
              '約束された期限から1週間 (期限未提示なら面接から1週間) 待って1回目の確認を送り、必要ならさらに1週間後にもう1回だけ送ります。それ以上追いかけず次の応募へ進みます。',
          },
          {
            label: 'Substance beats flattery in thank-you notes',
            jaLabel: 'お礼メールは美辞麗句より「話した具体内容1点」',
            detail:
              'Within 24 hours, write 3 to 5 sentences naming one specific topic from the conversation (such as a workflow bottleneck or onboarding priority) and briefly reinforcing how your experience relates.',
            jaDetail:
              '24時間以内に3〜5文で、面接中に出た具体的な話題 (現場の課題や最初の90日の目標など) を1点だけ挙げて感謝を伝えます。長文や定型のお世辞は逆効果です。',
          },
          {
            label: 'Leave every door clean on rejection or withdrawal',
            jaLabel: '不採用や辞退のときこそ、短く誠実に締める',
            detail:
              'Industries are smaller than they look. A calm two-sentence reply to a rejection or a prompt withdrawal when you accept another offer protects your reputation for future openings.',
            jaDetail:
              '業界のネットワークは想像以上に狭いものです。不採用通知への落ち着いた2文の返信や、他社決定時の速やかな辞退連絡が、将来の再応募や別案件での評価を守ります。',
          },
        ],
      },
      contrasts: [
        {
          context: 'Replying to a recruiter who asks for your interview availability across time zones',
          weak: 'Sure, I am pretty free next week except Wednesday morning. Just let me know whatever time works for you!',
          strong: 'Hi Carla,\n\nThanks for reaching out - I would be glad to speak about the Logistics Coordinator role. Here are three windows that work on my side (all listed in Eastern Time to match your office):\n- Tue, May 12: 10:00 AM - 12:30 PM ET\n- Wed, May 13: 2:00 PM - 4:30 PM ET\n- Thu, May 14: 9:30 AM - 11:30 AM ET\n\nPlease let me know which slot works best, or share another option if needed.\n\nBest,\nJordan',
          why: 'Converts to the recruiter\'s time zone, lists day + date + exact ranges, and lets them book the calendar invite in one click.',
          jaWhy: '相手側のタイムゾーンに揃え、曜日・日付・明確な時間帯を3枠示すことで、採用担当が1回の操作でカレンダー登録できます。',
          speakable: false,
        },
        {
          context: 'Sending a post-interview thank-you email to a clinic or engineering hiring manager',
          weak: 'Thank you so much for the amazing opportunity to interview today! I am so passionate about your wonderful company and really hope to hear good news soon!',
          aiTrap: 'I wanted to extend my profound gratitude for our truly inspiring dialogue today. Learning about your visionary roadmap reaffirmed my unwavering dedication to driving excellence at your organization.',
          strong: 'Hi Dr. Alvarez,\n\nThank you for taking time today to walk through the Outpatient Coordinator workflow. I appreciated hearing how your team is streamlining pre-visit insurance checks for cardiology referrals - that lines up closely with the authorization tracking I managed at Oakridge.\n\nPlease let me know if any additional references or details would be helpful as your team wraps up interviews.\n\nBest regards,\nJordan Tanaka',
          why: 'Concise, grounded in one real detail from the conversation, and sounds like a calm professional peer.',
          jaWhy: '面接で実際に話した具体的テーマを1つ拾っており、押し付けがましさのない対等なビジネスメールに仕上がっています。',
          speakable: false,
        },
      ],
      phrases: [
        {
          phrase: 'Here are three windows that work well on my side (all times in [ET/PT/JST]):',
          register: 'Polite Recruiter Email',
          note: 'Eliminates back-and-forth scheduling friction immediately.',
          jaNote: '往復メールを減らし、タイムゾーン誤認も防ぐ日程提示の定番表現です。',
        },
        {
          phrase: 'I wanted to check in briefly on the [Role Title] timeline and confirm I remain very interested.',
          register: 'Polite Recruiter Email',
          note: 'Calm, confident follow-up phrasing with zero guilt-tripping.',
          jaNote: '催促感を抑えつつ、継続的な応募意思を丁寧に伝えるフォローアップ表現です。',
        },
        {
          phrase: 'I appreciated hearing more about [specific topic discussed] during our conversation.',
          register: 'Polite Recruiter Email',
          note: 'Anchors a thank-you note in real substance instead of empty compliments.',
          jaNote: 'お礼メールに中身を持たせ、定型文ではないことを自然に示す表現です。',
        },
        {
          phrase: 'Thank you for letting me know and for the team\'s time during the process. I hope our paths cross on a future role.',
          register: 'Polite Recruiter Email',
          note: 'Graceful two-sentence reply to a personalized rejection email.',
          jaNote: '担当者個人からの不採用連絡に対し、好印象のまま締めくくる2文の返信です。',
        },
        {
          phrase: 'I wanted to let you know promptly that I have accepted another offer and need to withdraw my application for [Role Title].',
          register: 'Polite Recruiter Email',
          note: 'Clean, respectful withdrawal that saves the hiring team wasted prep time.',
          jaNote: '他社承諾後に速やかに辞退を伝え、相手の面接準備時間を無駄にしない誠実な表現です。',
        },
      ],
      regionalWatch: {
        en: 'Brief 24-hour thank-you emails are widely expected in US corporate, healthcare, and nonprofit interviews (and fine to send via the recruiter if you do not have interviewers\' emails). In the UK and Continental Europe, thank-you emails are optional and should stay extra brief so they never feel pushy. In Japan, formal email openings and closings (Osewa ni natte orimasu / Yoroshiku onegaishimasu) are essential in Japanese-language recruiting, whereas English threads with global recruiters should stay crisp, warm, and direct without literal translations of Japanese keigo.',
        ja: '米国では面接後24時間以内の短いお礼メールが広く好まれます (面接官のアドレスが不明なら採用担当経由で転送依頼できます)。英国や欧州大陸では必須ではなく、送る場合もごく簡潔にするのがスマートです。日本の日本語メールでは定型の挨拶や敬語が不可欠ですが、英語採用のスレッドでは日本の敬語を直訳せず、簡潔で温かみのある直接的な英文に整える方が好印象です。',
      },
      interactive: {
        threads: [
          {
            id: 'thread-scheduling',
            scenario: 'Scheduling Across Time Zones (Recruiter in ET, Candidate in PT)',
            from: 'Hannah Morales, Senior Recruiter (Boston, MA - ET)',
            subject: 'Phone Screen Invitation - Operations Coordinator at Harbor Freight Tech',
            incoming: 'Hi Jordan, thanks for applying to our Operations Coordinator role. Our hiring lead would like to schedule a 30-minute video screen early next week. Could you share a few times that work for you? Best, Hannah',
            timingRule: 'Reply within 4 to 24 business hours so you keep strong calendar momentum.',
            badReply: 'Hi Hannah, sounds great! Anytime Tuesday or Thursday afternoon works for me. Looking forward to it!',
            strongReply: 'Hi Hannah,\n\nThanks for reaching out - I would be glad to connect with the hiring lead. Here are three windows that work on my side (listed in Eastern Time to match Boston):\n- Mon, May 11: 1:00 PM - 3:30 PM ET (10:00 AM - 12:30 PM PT)\n- Tue, May 12: 11:00 AM - 2:00 PM ET (8:00 AM - 11:00 AM PT)\n- Wed, May 13: 3:00 PM - 5:00 PM ET (12:00 PM - 2:00 PM PT)\n\nPlease let me know which slot works best.\n\nBest,\nJordan',
            why: 'Gives 3 clear date-and-day blocks with both time zones spelled out, eliminating any confusion between Boston and Seattle.',
            jaWhy: '曜日・日付・両地域のタイムゾーンを明記した3枠を提示することで、時差の勘違いと不要な往復連絡を防げます。',
          },
          {
            id: 'thread-followup',
            scenario: 'Spaced Follow-Up After a Silent Week Post-Interview',
            from: 'Greg Kowalski, Plant Operations Manager (Manufacturing)',
            subject: 'Re: Panel Interview - Logistics Coordinator (Jordan Tanaka)',
            incoming: '(Last message was 8 days ago confirming your final interview; they mentioned hoping to decide "by the end of next week," which passed two days ago.)',
            timingRule: 'Wait 1-2 business days past their stated target date (or 7 days if no timeline was given).',
            badReply: 'Hi Greg, I have not heard anything yet and you said you would let me know by Friday. Did I get the job or are you going with someone else?',
            strongReply: 'Hi Greg,\n\nI hope your week is going smoothly. I wanted to check in briefly on the Logistics Coordinator search following our conversation last Tuesday.\n\nI remain very interested in the role and would be happy to share references or any additional details if helpful while your team finalizes next steps.\n\nBest regards,\nJordan',
            why: 'Zero blame over the missed Friday estimate, concise reminder of interest, and offers practical help.',
            jaWhy: '金曜の予定超過を責めず、落ち着いたトーンで継続意思とリファレンス提供の用意を伝えています。',
          },
          {
            id: 'thread-thankyou',
            scenario: '24-Hour Substance-Based Thank-You Note (Healthcare)',
            from: 'Maya Lin, RN - Outpatient Clinic Supervisor',
            subject: 'Thank you - Clinic Coordinator interview (Jordan Tanaka)',
            incoming: '(You just finished a 40-minute interview where Maya mentioned the clinic is migrating patient pre-visit reminders to a new EHR workflow next quarter.)',
            timingRule: 'Send within 24 hours of the interview (same afternoon or next morning).',
            badReply: 'Dear Maya, Thank you so much for the amazing interview! I loved meeting you and am so excited and passionate about joining your incredible team. I know I would be the perfect fit!',
            strongReply: 'Hi Maya,\n\nThank you for taking time today to walk through the Outpatient Coordinator role and introduce me to the check-in desk workflow. I especially appreciated hearing about your upcoming transition to automated pre-visit EHR reminders - helping standardize intake checklists during our last system switch was work I genuinely enjoyed.\n\nThanks again for the thoughtful conversation, and please let me know if any additional information would be useful.\n\nBest,\nJordan',
            why: 'Specific, calm, and ties one real discussion point back to verifiable experience in under 90 words.',
            jaWhy: '90語以内で面接中の具体的な話題 (EHR事前リマインド移行) に触れ、自分の実務経験と自然に結びつけています。',
          },
          {
            id: 'thread-rejection',
            scenario: 'Graceful Reply to a Personalized Rejection (Finance)',
            from: 'Devon Brooks, Recruiting Partner (Regional Accounting Firm)',
            subject: 'Update on your Staff Accountant application',
            incoming: 'Hi Jordan, thank you for interviewing with our audit team last week. After careful review, we have decided to move forward with another candidate whose municipal-audit background aligns slightly closer to our current caseload. We genuinely enjoyed speaking with you and hope to stay in touch.',
            timingRule: 'Optional for automated no-reply notices; worthwhile within 24-48 hours for a human recruiter or manager who interviewed you.',
            badReply: 'That is really disappointing because I thought the interview went great and I can easily learn municipal audits. Could you reconsider?',
            strongReply: 'Hi Devon,\n\nThank you for letting me know and for the team\'s time throughout the interview process. I enjoyed learning more about your audit group, and I would be glad to stay in touch if another Staff Accountant opening comes up in the future.\n\nBest wishes with the new hire,\nJordan',
            why: 'Shows emotional maturity and leaves a strong memory if the first-choice candidate declines or another seat opens in six months.',
            jaWhy: '潔く丁寧に応じることで、第一候補者の辞退や半年後の増員枠で再び声がかかる可能性を自然に残せます。',
          },
          {
            id: 'thread-withdrawal',
            scenario: 'Clean Withdrawal After Accepting Another Offer (Tech)',
            from: 'Priya Nair, Technical Recruiter (Linden Financial Tools)',
            subject: 'Re: Final Panel Scheduling - Backend Software Engineer',
            incoming: 'Hi Jordan, the engineering team loved your first technical round and would like to schedule your 3-hour final panel next Thursday. Let me know if 1:00 PM works!',
            timingRule: 'Notify promptly (same day or next morning) once you have a signed offer elsewhere so engineers do not block 3 hours needlessly.',
            badReply: '(Ghosting the recruiter completely or waiting until Wednesday night to cancel.)',
            strongReply: 'Hi Priya,\n\nThank you and the engineering team for your time and for moving so quickly after the technical round. I wanted to let you know promptly that I have just accepted another Backend Engineer offer and need to withdraw my application so I do not tie up the panel\'s calendar next week.\n\nI really appreciated how clear and well-run your process was, and I hope we can stay connected down the road.\n\nBest,\nJordan',
            why: 'Prompt, direct, considerate of the panel\'s calendar, and leaves your reputation spotless.',
            jaWhy: '面接官3時間の予定を無駄にしないよう即座に連絡し、選考への感謝を添えて円満に辞退できています。',
          },
        ],
      },
    },
    practice: {
      title: 'Write Two Real-World Recruiting Emails',
      jaTitle: '実践的な採用メールを2通作成する',
      prompt:
        'Draft two clean, mobile-friendly emails you can save as personal templates: (1) a scheduling reply offering 3 concrete windows with explicit time zones, and (2) either a 1-week follow-up check-in or a 24-hour substance-based thank-you note.',
      jaPrompt:
        '今後の実戦でそのまま使える簡潔なメールを2通作成してください。(1) タイムゾーン明記で3つの候補枠を出す日程調整返信、(2) 面接1週間後の進捗確認メール、または面接後24時間以内の中身のあるお礼メールのいずれか。',
      quickCheck: {
        question:
          'You live in Tokyo (JST) or Seattle (PT) and a recruiter in New York (ET) asks for your interview availability next week. Which reply is best?',
        jaQuestion:
          'あなたが東京 (JST) またはシアトル (PT) に住んでおり、ニューヨーク (ET) の採用担当から来週の面接候補日を尋ねられました。最も適切な返信はどれですか？',
        options: [
          'I am open most mornings next week - feel free to send an invite whenever is convenient.',
          'Asking the recruiter to call you spontaneously whenever they have a free 20 minutes.',
          'Listing 3 specific day-and-date windows converted explicitly into the recruiter\'s time zone (ET) alongside your local time zone.',
        ],
        correctIndex: 2,
        explanation:
          'Giving 3 specific date-and-day ranges converted into the recruiter\'s time zone (with your local time shown clearly beside it) eliminates misbooked calls and shows strong operational reliability.',
        jaExplanation:
          '曜日・日付付きの3枠を先方のタイムゾーン (ET) に換算し、自分の現地時間も併記することで、時差トラブルを防ぎながら段取りの良さを示せます。',
      },
      checklist: [
        {
          en: 'Subject line is clear and searchable (includes role title and my name when starting a new thread).',
          ja: '件名が検索しやすい形式になっている (新規メールでは職種名と氏名を含む)。',
        },
        {
          en: 'Bottom line appears in the first two sentences with zero bloated filler.',
          ja: '冒頭2文以内に結論が入り、冗長な前置きがない。',
        },
        {
          en: 'Scheduling windows include day of week, exact date, time range, and explicit time zone.',
          ja: '日程候補に「曜日・日付・時間帯・タイムゾーン」の4点がすべて揃っている。',
        },
        {
          en: 'Thank-you or follow-up tone stays calm, specific, and free of pushiness or fake flattery.',
          ja: 'お礼・確認メールのトーンが落ち着いて具体的であり、催促感もお世辞もない。',
        },
      ],
      sampleStarter:
        'Email 1 (Scheduling Reply):\nSubject: Re: Interview Availability - [Role Title] ([Your Name])\n\nHi [Recruiter Name],\n\nThanks for reaching out - I would be glad to speak about the [Role Title] opening. Here are three windows that work on my side (listed in [Recruiter TZ]):\n- [Day, Date]: [Start - End TZ]\n- [Day, Date]: [Start - End TZ]\n- [Day, Date]: [Start - End TZ]\n\nPlease let me know which slot works best.\n\nBest,\n[Your Name]',
    },
  },
]
