import { JOBS_INDUSTRIES } from './jobsNavigation.js'

export const MOCK_TRACKS = [
  {
    id: 'recruiter-screen',
    title: 'Recruiter Screening Call',
    jaTitle: 'リクルーター一次面談 (スクリーニング)',
    questionCount: 4,
    durationMinutes: 10,
    durationLabel: '~10 min',
    jaDurationLabel: '約10分',
    summary:
      'Practice concise first-round answers: self-introduction, practical motivation, one concrete work example, and closing questions.',
    jaSummary:
      '一次面談で問われやすい自己紹介、現実的な志望動機、具体的な実績1件、逆質問を簡潔に答える練習です。',
    familiesCovered: ['A', 'B', 'C', 'J'],
  },
  {
    id: 'behavioral-loop',
    title: 'Behavioral & Situational Hiring Manager Round',
    jaTitle: '採用マネージャー行動・状況面接',
    questionCount: 5,
    durationMinutes: 18,
    durationLabel: '~18 min',
    jaDurationLabel: '約18分',
    summary:
      'Work through realistic past-performance evidence, real-time trade-offs, workplace friction, ownership, and unexpected changes.',
    jaSummary:
      '過去の行動実績、判断のトレードオフ、チーム内の調整、主体性、想定外トラブルへの対応を問う実務面接です。',
    familiesCovered: ['C', 'D', 'E', 'H', 'I'],
  },
  {
    id: 'stress-followups',
    title: 'Difficult Questions & Follow-Up Probes',
    jaTitle: '難しい質問・深掘り追質問ラウンド',
    questionCount: 4,
    durationMinutes: 15,
    durationLabel: '~15 min',
    jaDurationLabel: '約15分',
    summary:
      'Stay steady under harder prompts: real weaknesses or transitions, owning a mistake, admitting knowledge boundaries, and tough trade-offs.',
    jaSummary:
      '弱みやキャリアの転機、失敗の振り返り、知らないことへの誠実な境界線、厳しい優先順位判断を落ち着いて話す練習です。',
    familiesCovered: ['G', 'F', 'I', 'D'],
  },
  {
    id: 'full-multi-round',
    title: 'Full Multi-Round Interview Simulation',
    jaTitle: '総合模擬面接 (フルラウンド)',
    questionCount: 7,
    durationMinutes: 25,
    durationLabel: '~25 min',
    jaDurationLabel: '約25分',
    summary:
      'Run a complete end-to-end interview from opening introduction through behavioral probes, conflict, growth, and your questions for the interviewer.',
    jaSummary:
      '自己紹介から志望動機、実績、状況判断、協働、失敗からの学び、最後の逆質問まで本番を通して体験します。',
    familiesCovered: ['A', 'B', 'C', 'D', 'E', 'F', 'J'],
  },
]

export const MOCK_RUBRIC_CRITERIA = [
  {
    id: 'relevance',
    title: 'Relevance to the Question Asked',
    jaTitle: '質問の意図への的確さ',
    prompt: 'Did you directly answer what the interviewer actually asked before adding background context?',
    jaPrompt: '前置きを長くしすぎず、面接官が聞いた質問そのものに真正面から答えられましたか。',
    checkCue: 'First 1-2 sentences address the actual prompt rather than drifting into an unrelated prepared story.',
    jaCheckCue: '最初の1〜2文で質問の核心に触れ、準備した別の話に逸れていない。',
  },
  {
    id: 'clarity',
    title: 'Clear Structure & Directness',
    jaTitle: '構成の明快さと単刀直入さ',
    prompt: 'Could a busy interviewer follow your main point and sequence without getting lost?',
    jaPrompt: '忙しい面接官でも、結論と流れを迷わず追い取れる構成になっていましたか。',
    checkCue: 'Clear beginning, middle, and finish without circling back or trailing off.',
    jaCheckCue: '導入・行動・結末の流れが整理され、同じ説明の繰り返しや尻切れがない。',
  },
  {
    id: 'specificity',
    title: 'Specific Context & Role Clarity ("I" vs "We")',
    jaTitle: '具体性と自分の役割の明確さ ("I" と "We")',
    prompt: 'Did you credit teammates fairly while making your own concrete part unmistakable?',
    jaPrompt: 'チームの協力に触れつつ、自分自身が担当した具体的な行動がはっきり伝わる表現でしたか。',
    checkCue: 'Named the setting, constraints, and what "I" specifically decided, built, fixed, or coordinated.',
    jaCheckCue: '状況や制約を具体的に述べ、「自分が」決めた・整えた・対応した行動が区別できる。',
  },
  {
    id: 'coherence',
    title: 'Logical Flow Under Time',
    jaTitle: '時間内での論理的なまとまり',
    prompt: 'Did you keep pacing realistic (roughly 45-120 seconds) and stay steady during the follow-up probe?',
    jaPrompt: '長すぎず短すぎないペース(目安45〜120秒)を保ち、深掘り追質問でも筋道が崩れませんでしたか。',
    checkCue: 'No long preamble; follow-up response built logically on the initial answer without contradicting it.',
    jaCheckCue: '前置きが長すぎず、追質問への返答も最初の回答と矛盾なく自然につながっている。',
  },
  {
    id: 'evidence',
    title: 'Concrete, Verifiable Evidence',
    jaTitle: '検証可能な具体的根拠',
    prompt: 'Did you back up claims with observable details (volume, reliability, workflow fixes, or real outcomes) instead of vague adjectives?',
    jaPrompt: '「頑張った」「得意」といった抽象語ではなく、件数・正確さ・業務改善・相手の反応など確認可能な事実を示せましたか。',
    checkCue: 'Replaced labels like "hardworking" or "great communicator" with observable actions and honest results.',
    jaCheckCue: '抽象的な自己評価の代わりに、実際の行動と無理のない事実ベースの結果を述べている。',
  },
  {
    id: 'naturalLanguage',
    title: 'Natural, Intelligible Spoken English',
    jaTitle: '自然で聞き取りやすい話し英語',
    prompt: 'Did your phrasing sound like clear, everyday workplace English rather than stiff textbook prose or buzzwords?',
    jaPrompt: '堅苦しい書き言葉や流行語に頼らず、職場で普通に伝わる自然な英語で表現できましたか。',
    checkCue: 'Plain verbs, clear signposting, and intelligible phrasing that you could comfortably say out loud.',
    jaCheckCue: '平易な動詞と分かりやすい接続表現で、声に出しても無理なく聞き取れる英語になっている。',
  },
  {
    id: 'authenticity',
    title: 'Honest, Non-Rehearsed Tone',
    jaTitle: '誠実で暗記臭のないトーン',
    prompt: 'Did you avoid fake flattery, disguised humblebrags, and fabricated certainty when facing limits?',
    jaPrompt: '過剰なお世辞、長所の言い換え(見せかけの弱み)、知らないことの知ったかぶりを避けられましたか。',
    checkCue: 'Practical motivations, honest boundaries when unsure, and grounded self-awareness.',
    jaCheckCue: '現実的な志望理由、分からない点への正直な線引き、等身大の振り返りができている。',
  },
]

export const MOCK_INTEGRITY_DISCLAIMER = {
  en: 'Note: Timings, word counts, and rubric prompts cover observable communication habits only; software cannot measure personality, sincerity, intelligence, or hiring outcomes.',
  ja: '補足: 回答時間・語数・振り返り基準は観察可能な伝達習慣のみを対象としており、ソフトウェアが人柄・誠実さ・知性・採用結果を測定することはできません。',
}

export const QUESTION_FAMILY_LABELS = {
  A: { code: 'A', label: 'Self-Introduction', jaLabel: '自己紹介 (現在・過去・今後)' },
  B: { code: 'B', label: 'Genuine Motivation', jaLabel: '現実的な志望動機' },
  C: { code: 'C', label: 'Past Performance', jaLabel: '過去の実績・行動面接' },
  D: { code: 'D', label: 'Situational Trade-Offs', jaLabel: '状況判断・トレードオフ' },
  E: { code: 'E', label: 'Conflict & Teamwork', jaLabel: '協働・対立調整' },
  F: { code: 'F', label: 'Mistakes & Growth', jaLabel: '失敗・フィードバック・改善' },
  G: { code: 'G', label: 'Weaknesses & Transitions', jaLabel: '弱み・空白期間・転機' },
  H: { code: 'H', label: 'Ownership & Priorities', jaLabel: '主体性・優先順位付け' },
  I: { code: 'I', label: 'Adaptability & Boundaries', jaLabel: '変化対応・知識の境界線' },
  J: { code: 'J', label: 'Questions for Interviewer', jaLabel: '逆質問' },
}

const VALID_INDUSTRY_IDS = new Set(JOBS_INDUSTRIES.map((item) => item.id))

function cleanLabel(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, 90)
}

function formatRoleContext(defaultRolePhrase, targetRole, targetEmployer) {
  const role = cleanLabel(targetRole)
  const employer = cleanLabel(targetEmployer)
  if (role && employer) return `the ${role} position at ${employer}`
  if (role) return `this ${role} position`
  if (employer) return `this opening at ${employer}`
  return defaultRolePhrase
}

const INDUSTRY_SCENARIOS = {
  'hospitality-retail': {
    defaultRole: 'this floor and customer service role',
    introAngle: 'your shift, customer, or store background',
    questions: {
      C: {
        prompt:
          'Tell me about a busy rush shift when something went sideways, such as a teammate calling out or equipment going down, and how you kept service moving.',
        followUps: [
          'In that rush, what was your specific part compared to what your coworkers or manager handled?',
          'How did you tell whether customers felt taken care of once things settled down?',
        ],
        debriefFocus:
          'Interviewers listen for calm sequencing under floor pressure: how you triaged guests, communicated clearly with teammates, and kept accuracy steady without panicking.',
        jaDebriefFocus:
          '繁忙時の落ち着きと手順の明確さが注目されます。顧客への声かけ、同僚との連携、ミスを防ぐ工夫を「自分の行動」として語れたか確認しましょう。',
      },
      D: {
        prompt:
          'Imagine it is Saturday midday. An upset customer at the counter received the wrong order, two pickup drivers are waiting on timed tickets, and your shift lead is tied up with a delivery in the back. Walk me through what you do in the first three minutes.',
        followUps: [
          'Why did you choose to handle those people in that exact order rather than the reverse?',
          'What would you say out loud to the waiting drivers so they do not feel ignored?',
        ],
        debriefFocus:
          'Situational prompts test practical triage and visible courtesy, not a single hidden answer. Clear acknowledgment, fast containment, and knowing when to call backup stand out.',
        jaDebriefFocus:
          '状況質問では唯一の正解より、現実的な優先順位と周囲への短い声かけが評価されます。待っている人への配慮と応援を呼ぶ判断基準が伝わったか振り返りましょう。',
      },
      E: {
        prompt:
          'Tell me about a time a coworker was not keeping up with shared shift duties or closing tasks, and it started creating extra work for the rest of the floor. How did you handle it?',
        followUps: [
          'What did you actually say to them, and how did they react in the moment?',
          'If that same friction came up again on a new team, what would you keep or change?',
        ],
        debriefFocus:
          'Strong answers avoid gossip or passive resentment. Interviewers check whether you addressed the workflow issue respectfully, kept tone steady, and escalated to a manager only when appropriate.',
        jaDebriefFocus:
          '相手を責めるのではなく、業務上の困りごととして冷静に対話できたかがポイントです。感情的にならず合意を作れたか確認しましょう。',
      },
      F: {
        prompt:
          'Walk me through a time you made an honest mistake with a customer order, cash drawer, or store policy. How did you catch it and fix it?',
        followUps: [
          'How did you explain the mistake to the customer or manager without making excuses?',
          'What small habit did you change on later shifts so it would not happen again?',
        ],
        debriefFocus:
          'Managers want reliability after an error: direct ownership, fast correction for the guest, and one concrete habit you now use during busy hours.',
        jaDebriefFocus:
          '失敗そのものより、気づいた直後の誠実な対応と再発防止の具体的な習慣(チェック手順など)が伝わるかが重要です。',
      },
      G: {
        prompt:
          'What is one part of fast-paced service or retail work that does not come naturally to you yet, and what practical habit are you using to stay steady with it?',
        followUps: [
          'Can you give me a recent shift example where that habit helped you catch yourself early?',
          'What kind of feedback or training from a supervisor helps you most when picking up a new routine?',
        ],
        debriefFocus:
          'Skip fake humblebrags like "I care too much about customers." Pick a real, manageable edge (such as memorizing a large menu or juggling register shortcuts) and describe the concrete system you use.',
        jaDebriefFocus:
          '「一生懸命すぎる」などの見せかけの弱みは避け、実務上の現実的な課題と、それを補う具体的な習慣を落ち着いて説明できたか見直しましょう。',
      },
      H: {
        prompt:
          'Tell me about a time you noticed a small recurring bottleneck on the floor, at the register, or in the stockroom and fixed it without waiting to be asked.',
        followUps: [
          'Did you check with a supervisor or coworkers before changing how things were set up?',
          'Did the team keep using your adjustment on shifts when you were not working?',
        ],
        debriefFocus:
          'Informal ownership in service work means spotting friction that slows down everyone, checking alignment so you do not break store rules, and making handoffs easier for the next shift.',
        jaDebriefFocus:
          '役職がなくても現場の詰まりに気づき、ルールや同僚との合意を大切にしながら改善を定着させたかが評価されます。',
      },
      I: {
        prompt:
          'Suppose a customer asks a detailed question about an allergen, warranty rule, or return exception and you honestly do not know the policy off the top of your head while a line is forming. How do you handle that moment?',
        followUps: [
          'What if the customer pushes you to just give your best guess because they are in a hurry?',
          'Where would you double-check the answer and how would you prevent guessing next time?',
        ],
        debriefFocus:
          'Safety, allergy, and policy boundaries matter. Strong candidates never guess to look confident: they state the boundary calmly, give a quick verification path, and follow through.',
        jaDebriefFocus:
          'アレルギーや返品規定など誤案内が危険な場面では、知ったかぶりをせず落ち着いて確認手順を伝えられる誠実さが信頼につながります。',
      },
    },
  },
  'corporate-admin': {
    defaultRole: 'this administration and operations role',
    introAngle: 'your coordination, documentation, or office operations background',
    questions: {
      C: {
        prompt:
          'Tell me about a time you had to organize a messy schedule, vendor tracker, or recurring office workflow where details were slipping through the cracks.',
        followUps: [
          'Which specific pieces of that system did you design or maintain yourself?',
          'How did you verify that the new tracking workflow actually cut down missed handoffs?',
        ],
        debriefFocus:
          'Operations interviewers listen for verifiable order: what was broken, what concrete structure you built using ordinary tools, and how coworkers could rely on it afterward.',
        jaDebriefFocus:
          '散らかった業務をどう整理したか、自分が整えた仕組みと、その後にチームで確認しやすくなった事実を具体的に示せたか見直しましょう。',
      },
      D: {
        prompt:
          'Picture a Tuesday afternoon: you are finishing a client onboarding packet due at 4:00 p.m., a department lead sends an urgent request for travel changes, and an accounting clerk flags three mismatched vendor invoices. How do you triage the next two hours?',
        followUps: [
          'What quick message would you send to the person whose request has to wait until tomorrow morning?',
          'What single piece of information would you verify first before changing your schedule?',
        ],
        debriefFocus:
          'Admin roles live on clean communication around constraints. Checking real deadlines, protecting external commitments, and sending brief proactive updates beat silent multitasking.',
        jaDebriefFocus:
          '全部を黙って抱え込まず、本当の締切を確認し、後回しにする相手へ早めに明確な見通しを共有できるかがポイントです。',
      },
      E: {
        prompt:
          'Describe a time two teams or stakeholders had conflicting expectations about a timeline or handoff, and you sat in the middle trying to keep things moving.',
        followUps: [
          'How did you keep the conversation factual instead of letting people blame each other?',
          'What written confirmation did you send afterward so both sides stayed aligned?',
        ],
        debriefFocus:
          'Coordinators succeed through neutral clarity: summarizing dates and owners in plain English without taking sides or escalating friction unnecessarily.',
        jaDebriefFocus:
          '板挟みの場面で感情論を避け、期限と担当者を事実ベースで整理して書面で合意を残せたかが鍵になります。',
      },
      F: {
        prompt:
          'Tell me about a time you made an accuracy error in an email, calendar invite, invoice, or report that someone else had already seen. How did you handle it?',
        followUps: [
          'How quickly did you notify the affected people, and what did you include in that correction?',
          'What check did you add to your routine afterward to catch similar slips earlier?',
        ],
        debriefFocus:
          'Directness builds trust in administrative work: flag the exact error, send the corrected version immediately, avoid lengthy excuses, and name the checklist step you added.',
        jaDebriefFocus:
          'ミスに気づいたら言い訳を長引かせず、誤りの箇所と修正版を素早く伝え、再発防止の確認手順まで語れたか振り返りましょう。',
      },
      G: {
        prompt:
          'Looking at your career path so far, what is one skill gap or transition you have been working on deliberately, and how do you handle it day to day?',
        followUps: [
          'Can you point to a concrete task from the past few months that shows your progress on it?',
          'How do you ramp up quickly when an office uses a database or tool you have not touched before?',
        ],
        debriefFocus:
          'Grounded self-awareness beats defensive explanations or fake flaws. Name the real learning edge calmly and anchor it to how you learn new systems accurately.',
        jaDebriefFocus:
          '弱みや異業種からの転機を隠さず、新しいツールや業務手順をどう着実に習得しているか具体例で示せたか確認しましょう。',
      },
      H: {
        prompt:
          'Tell me about a time you spotted an undocumented routine or recurring administrative delay and built a checklist or process that helped other people on the team.',
        followUps: [
          'How did you test your checklist with a coworker before rolling it out?',
          'What changed for the team once that documentation existed?',
        ],
        debriefFocus:
          'Strong answers show practical documentation habits: turning tribal knowledge into clear steps others can follow during busy periods or absences.',
        jaDebriefFocus:
          '属人化していた手順を誰でも追える形に整え、周囲の協力や定着につなげた流れが明確に語れたか見直しましょう。',
      },
      I: {
        prompt:
          'Suppose a senior manager asks you during a check-in for an updated quarterly cost figure from a reporting tool you have never run yourself. How do you respond on the spot?',
        followUps: [
          'What if they need an approximate number before a 3:00 p.m. meeting today?',
          'How would you communicate the difference between verified numbers and preliminary estimates?',
        ],
        debriefFocus:
          'In business operations, guessing figures creates expensive rework. Naming what you know, clearly labeling any estimate, and giving a realistic check-back time shows solid judgment.',
        jaDebriefFocus:
          '確認できていない数値を推測で断定せず、確認可能な範囲と回答できる時刻を誠実に伝えられるかが評価されます。',
      },
    },
  },
  healthcare: {
    defaultRole: 'this healthcare and clinical support role',
    introAngle: 'your clinical, patient-facing, or healthcare operations background',
    questions: {
      C: {
        prompt:
          'Tell me about a high-volume clinic day or heavy shift when schedules ran behind, and explain how you kept patient care and documentation accurate.',
        followUps: [
          'What specific safety or charting checks did you refuse to cut corners on during that shift?',
          'How did you coordinate with nurses, providers, or front-desk colleagues to clear the backlog?',
        ],
        debriefFocus:
          'Healthcare interviewers look for steady adherence to safety protocols under pressure, clear team handoffs, and respectful communication with patients who are waiting.',
        jaDebriefFocus:
          '混雑時でも安全確認や記録の正確さを守った点、同僚との連携、待っている患者への丁寧な配慮が伝わるか振り返りましょう。',
      },
      D: {
        prompt:
          'Imagine an urgent intake case puts the afternoon clinic 35 minutes behind. A patient in the waiting area is visibly frustrated about the delay while two incoming phone lines and chart prep also need attention. How do you handle the next ten minutes?',
        followUps: [
          'What would you say to the frustrated patient while protecting the privacy of the urgent case?',
          'How do you decide what to handle yourself versus what to flag immediately to the charge nurse or clinic lead?',
        ],
        debriefFocus:
          "Strong clinical responses balance empathy, confidentiality (never disclosing another patient's situation), realistic wait updates, and timely escalation.",
        jaDebriefFocus:
          'プライバシーを守りながら誠実に待ち状況を伝え、自分の対応範囲と上司・医療職への連携を見極める判断がポイントです。',
      },
      E: {
        prompt:
          'Tell me about a time there was tension or miscommunication during a shift handoff or between two roles on a care team. How did you work through it?',
        followUps: [
          'How did you keep the focus on patient safety rather than personal frustration?',
          'What did you confirm in the chart or handoff log so the next shift had clear information?',
        ],
        debriefFocus:
          'Patient-centered framing defuses friction. Interviewers listen for calm closed-loop communication, factual documentation, and respect across clinical and support roles.',
        jaDebriefFocus:
          '個人の感情ではなく患者の安全と正確な引き継ぎを軸に対話し、記録まで確認できたかが重要です。',
      },
      F: {
        prompt:
          'Walk me through a time you caught a scheduling, charting, supply, or intake mistake you made, or nearly made. What did you do right away?',
        followUps: [
          'Who did you notify first, and how did you follow your facility reporting process?',
          'What concrete double-check habit do you use now because of that experience?',
        ],
        debriefFocus:
          'Healthcare values speak-up culture over perfection claims. Prompt transparency, following reporting protocols, and building a reliable verification habit earn trust.',
        jaDebriefFocus:
          'ミスを隠さず速やかに報告・共有する姿勢と、以後に取り入れた具体的なダブルチェック習慣が誠実に語れたか確認しましょう。',
      },
      G: {
        prompt:
          'What is one demanding part of clinical or patient-facing work that you have had to build deliberate habits around, and how do you manage it during long shifts?',
        followUps: [
          'Can you share an example of a busy shift where that habit kept you grounded?',
          'What onboarding support helps you learn a new EHR workflow or clinic protocol reliably?',
        ],
        debriefFocus:
          'Choose a real operational stretch (such as pacing documentation between visits or staying steady with stressed callers) and show the practical method you already practice.',
        jaDebriefFocus:
          '長時間の現場で意識して工夫している現実的な課題(記録のタイミング管理や緊張する対応など)と具体的な対策が伝わるか確認しましょう。',
      },
      H: {
        prompt:
          'Tell me about a time you stepped in to improve room readiness, intake preparation, or shift handoff notes without being asked.',
        followUps: [
          'How did you make sure your change stayed aligned with clinic protocols?',
          'What difference did teammates notice during busy periods afterward?',
        ],
        debriefFocus:
          'Initiative in healthcare means improving flow inside established compliance rules, not improvising around safety standards.',
        jaDebriefFocus:
          '安全基準や手順を守ったうえで、現場の負担を減らす工夫を周囲と共有できたかが評価されます。',
      },
      I: {
        prompt:
          'Suppose a patient or family member asks you a direct clinical or insurance-coverage question that falls outside your license scope or current knowledge. How do you answer them?',
        followUps: [
          'What if they say, "Just tell me what you think off the record"?',
          'How do you document and route their question so they actually get an accurate follow-up?',
        ],
        debriefFocus:
          'Scope-of-practice discipline is non-negotiable. Polite refusal to speculate, clear explanation of who can answer, and documented follow-through protect both patient and team.',
        jaDebriefFocus:
          '資格・権限の範囲外の質問に推測で答えず、誰に確認していつ返答するか明確に案内し記録する姿勢が大切です。',
      },
    },
  },
  'manufacturing-ops': {
    defaultRole: 'this manufacturing, logistics, or operations role',
    introAngle: 'your floor, warehouse, maintenance, or quality operations background',
    questions: {
      C: {
        prompt:
          'Tell me about a time a line slowdown, missing shipment, or equipment issue threatened shift targets, and walk me through what you did on the floor.',
        followUps: [
          'What troubleshooting steps did you handle personally versus handing off to maintenance or a lead?',
          'How did you confirm quality and safety stayed intact once production or dispatch resumed?',
        ],
        debriefFocus:
          'Operations leads listen for methodical root-cause checks, respect for safety lockouts and QA specs, and clear handoff notes between shifts.',
        jaDebriefFocus:
          '安全や品質を犠牲にせず、原因を順序立てて確認し、自分の担当範囲と連携先を明確にできたか見直しましょう。',
      },
      D: {
        prompt:
          'Imagine an inbound supplier truck arrives 90 minutes late. Outbound carrier cutoff is approaching, and skipping a final pallet or quality check is the only way to hit the original dock time. What do you do?',
        followUps: [
          'How would you explain the delay to the shift supervisor or dispatch coordinator?',
          'What steps could you take to speed up staging safely without bypassing quality verification?',
        ],
        debriefFocus:
          'Good ops candidates never trade away safety or inspection standards quietly. Communicating cutoff risk early while staging parallel steps shows dependable judgment.',
        jaDebriefFocus:
          '納期に間に合わせるために安全・検品を省略せず、遅延リスクを早期に報告しながら並行作業で短縮を図る判断が評価されます。',
      },
      E: {
        prompt:
          'Tell me about a disagreement you had with a coworker or an adjacent shift over staging habits, tool maintenance, or handoff notes. How did you resolve it?',
        followUps: [
          'How did you raise the issue so it felt practical rather than blaming the other shift?',
          'What standard did both shifts agree to follow going forward?',
        ],
        debriefFocus:
          'Shift-to-shift friction is common. Describing observable floor impact (wasted search time, rework risk) instead of blaming personalities leads to durable fixes.',
        jaDebriefFocus:
          '前シフトや同僚を非難するのではなく、現場の作業時間や安全への影響という事実で合意を作れたか確認しましょう。',
      },
      F: {
        prompt:
          'Tell me about a time you caught a count discrepancy, mislabeled pallet, or machine setup error that you caused. How did you contain it?',
        followUps: [
          'Did you stop and flag it immediately even though it slowed your station down?',
          'What verification step did you add to your station routine afterward?',
        ],
        debriefFocus:
          'Early containment saves expensive downstream defects or returns. Stopping early, reporting cleanly, and adding a physical or checklist check show strong ownership.',
        jaDebriefFocus:
          '後工程へ不良を流す前に止めて報告し、自分の作業手順に再発防止の確認を組み込んだ流れが語れたか確認しましょう。',
      },
      G: {
        prompt:
          'What is one technical skill, equipment system, or safety/QA process you are still building confidence with, and how are you closing that gap?',
        followUps: [
          'How do you double-check your work while you are still getting up to speed on a new station?',
          'Can you give an example of a tool or workflow you learned from scratch in a past role?',
        ],
        debriefFocus:
          'Honesty about equipment or certification limits protects floor safety. Pair the real learning gap with proof that you follow SOPs and ask before operating unfamiliar gear.',
        jaDebriefFocus:
          '未経験の設備や手順を正直に伝えつつ、SOPの確認や先輩への質問を通じて確実に習得した経験を結びつけられたか見直しましょう。',
      },
      H: {
        prompt:
          'Describe a time you reorganized a staging lane, parts bin, shift log, or inspection routine without being told, and it saved time or cut errors for your crew.',
        followUps: [
          'How did you make sure the layout worked for teammates on other shifts too?',
          'What measurable or visible difference did you see over the next few weeks?',
        ],
        debriefFocus:
          'Practical continuous improvement does not require a fancy title. Clear labeling, shared buy-in, and observable reduction in search time or mis-picks speak for themselves.',
        jaDebriefFocus:
          '現場の小さな無駄を見つけて他シフトにも使いやすい形に整え、目に見える効果につなげた具体例になったか確認しましょう。',
      },
      I: {
        prompt:
          'Suppose a machine throws an unfamiliar fault code or a shipment arrives with a spec mismatch mid-shift, and your senior technician is out on another line. Walk me through your next steps.',
        followUps: [
          'How do you decide what is safe to inspect yourself versus when to lock out and wait?',
          'What notes would you leave so the technician does not have to start from scratch?',
        ],
        debriefFocus:
          'Boundary awareness prevents injury and equipment damage. Documenting the exact code/symptom, checking approved manuals, and holding unsafe work demonstrate maturity.',
        jaDebriefFocus:
          '無理に自己判断して事故や破損を起こさず、安全確保・手順書確認・状況の正確な記録を優先できるかが重要です。',
      },
    },
  },
  finance: {
    defaultRole: 'this finance and accounting role',
    introAngle: 'your accounting, analysis, reconciliation, or financial operations background',
    questions: {
      C: {
        prompt:
          'Tell me about a time you tracked down a stubborn reconciliation variance, audit question, or reporting error under a tight close deadline.',
        followUps: [
          'What specific data sources or ledger entries did you check yourself to isolate the root cause?',
          'How did you document the adjustment so reviewers or auditors could follow it later?',
        ],
        debriefFocus:
          'Finance interviewers value methodical audit trails: how you narrowed the variance, verified source records, and left clean documentation for review.',
        jaDebriefFocus:
          '勘ではなく元帳や証憑から原因を絞り込み、レビューや監査でも追える記録を残した点が明確に伝わったか確認しましょう。',
      },
      D: {
        prompt:
          'Month-end close is due at 5:00 p.m. One major vendor account still shows an unexplained variance, and a department head asks you at 2:30 p.m. for preliminary numbers for a leadership slide deck. How do you handle both demands?',
        followUps: [
          'If you share preliminary numbers, how do you label the unresolved variance so leadership does not treat it as final?',
          'At what threshold would you escalate the variance to your controller or manager before close?',
        ],
        debriefFocus:
          'Precision and transparent caveats separate dependable finance staff from risky shortcuts. Never hide an open variance or silently plug a number.',
        jaDebriefFocus:
          '未確定の差異を曖昧にしたまま渡さず、暫定値の前提と未解決箇所を明示し、適切なタイミングで上長へ報告する判断がポイントです。',
      },
      E: {
        prompt:
          'Describe a time a non-finance stakeholder pushed back on a budget limit, expense policy, or forecast assumption you flagged. How did you navigate the conversation?',
        followUps: [
          'How did you translate the accounting or policy rule into practical business terms for them?',
          'What outcome did you reach while still keeping compliance intact?',
        ],
        debriefFocus:
          'Strong finance partners explain the "why" behind controls in plain English, look for compliant options, and stay firm on non-negotiable policy lines without sounding adversarial.',
        jaDebriefFocus:
          '専門用語で突き放さず、規定の理由を現場に分かる言葉で説明し、ルールを守りながら建設的な解決を探れたか見直しましょう。',
      },
      F: {
        prompt:
          'Tell me about a time you discovered a formula error, coding slip, or stale assumption in a workbook or report you had already sent out. How did you handle it?',
        followUps: [
          'How did you walk your manager or stakeholder through the size and impact of the correction?',
          'What built-in control check or reconciliation tab do you add to spreadsheets now?',
        ],
        debriefFocus:
          'Credibility in finance depends on fast, transparent correction and repeatable controls (cross-footing, tie-out checks, peer review) rather than pretending spreadsheets never break.',
        jaDebriefFocus:
          '誤りの影響範囲を正確に伝えて速やかに訂正し、チェック関数や突合表など仕組みで再発を防いだ点が語れたか確認しましょう。',
      },
      G: {
        prompt:
          'What area of accounting, financial modeling, or regulatory work are you actively strengthening right now, and how do you make sure your current output stays accurate while building it?',
        followUps: [
          'Can you give a recent example where you asked for a targeted second look before finalizing a file?',
          "How do you learn a company's chart of accounts or ERP setup quickly in a new role?",
        ],
        debriefFocus:
          'Admitting a genuine technical growth edge (such as advanced SQL pulls, revenue recognition edge cases, or ERP reporting) paired with disciplined review habits reads as trustworthy.',
        jaDebriefFocus:
          '伸ばしている実務領域を正直に挙げつつ、レビュー依頼や標準手順の確認によって日々の正確さを担保している姿勢が伝わるか見直しましょう。',
      },
      H: {
        prompt:
          'Tell me about a time you cleaned up a repetitive reconciliation, invoice tracker, or close checklist that used to take far too long each month.',
        followUps: [
          'How did you verify that your new template matched prior historical totals accurately?',
          'How much time or rework did the change save during subsequent closes?',
        ],
        debriefFocus:
          'Good finance improvements emphasize parallel validation (proving the new method ties out to the old numbers) alongside cleaner recurring execution.',
        jaDebriefFocus:
          '時短だけでなく、旧データと数値が一致することを検証したうえで業務を効率化した流れが伝えられたか振り返りましょう。',
      },
      I: {
        prompt:
          'Suppose a business leader asks you in a live meeting about a specific tax treatment, compliance rule, or covenant detail you do not know with certainty. How do you respond?',
        followUps: [
          'What if they ask you to confirm on the call whether a transaction is definitely allowable?',
          'Who or what authoritative source would you consult before sending a written follow-up?',
        ],
        debriefFocus:
          'Guessing on tax, audit, or compliance rules creates real liability. Stating the boundary calmly, noting what documentation you need, and promising a checked written answer is the gold standard.',
        jaDebriefFocus:
          '税務・監査・契約条件についてその場で推測せず、一次資料や専門担当に確認したうえで書面で回答する姿勢が信頼されます。',
      },
    },
  },
  'tech-engineering': {
    defaultRole: 'this engineering and technical role',
    introAngle: 'your engineering, systems, product, or technical project background',
    questions: {
      C: {
        prompt:
          'Tell me about a difficult bug, reliability issue, or performance bottleneck you diagnosed in a system people depended on. Walk me through how you narrowed it down.',
        followUps: [
          'Which part of the investigation and fix did you write or verify yourself versus pairing with teammates?',
          'How did you confirm the fix held up in production and did not introduce a regression?',
        ],
        debriefFocus:
          'Technical interviewers look for hypothesis-driven debugging, crisp ownership of your own implementation/testing steps, and concrete verification (logs, metrics, or automated tests).',
        jaDebriefFocus:
          '仮説と検証に基づく原因特定、自分が実装・検証した範囲の明確さ、本番での確認方法(テスト・ログ・計測)が語れたか確認しましょう。',
      },
      D: {
        prompt:
          'Imagine a stakeholder wants a quick workaround pushed before a client demo tomorrow morning, but your team sees real data-integrity or reliability risk if you skip proper testing. How do you handle the trade-off?',
        followUps: [
          'What safer alternative or scoped demo option would you propose instead of simply saying no?',
          'If leadership still accepts a short-term workaround, what guardrails and cleanup plan would you insist on?',
        ],
        debriefFocus:
          'Strong engineers frame technical risk in concrete user or data impact, propose scoped safe alternatives (feature flags, staging data, rollback plans), and avoid dogmatic lecturing.',
        jaDebriefFocus:
          '単に反対するのではなく、技術リスクを顧客・データ影響に翻訳し、限定公開やステージング活用などの安全な代替案を出せたかが鍵です。',
      },
      E: {
        prompt:
          'Tell me about a time you disagreed with a teammate during a design review, code review, or incident response. How did you work toward a decision?',
        followUps: [
          'What evidence, prototype, or trade-off criteria helped move the discussion past personal preference?',
          'Was there a part of their point that changed your own thinking?',
        ],
        debriefFocus:
          'Healthy engineering collaboration relies on shared constraints (latency, maintainability, delivery timeline), intellectual honesty when the other person raises a valid point, and committing cleanly once decided.',
        jaDebriefFocus:
          '好みの議論を避けて要件や保守性などの基準で比較し、相手の妥当な指摘も取り入れて合意できたか振り返りましょう。',
      },
      F: {
        prompt:
          'Walk me through a time a change you shipped or reviewed caused an unexpected break, rollout issue, or missed edge case. What happened next?',
        followUps: [
          'How did you prioritize restoring service versus investigating the root cause?',
          'What test, alert, or review checklist change came out of that incident?',
        ],
        debriefFocus:
          'Mature engineers own production mistakes without blaming reviewers or legacy code: recover users first, share transparent postmortem facts, and put a structural guardrail in place.',
        jaDebriefFocus:
          '他責にせず影響復旧を最優先し、振り返りからテスト追加や監視改善など仕組みの再発防止につなげたかが評価されます。',
      },
      G: {
        prompt:
          'What is one technical domain or engineering habit you are deliberately improving right now, and how do you work around it on active projects?',
        followUps: [
          'Can you give a concrete example from the last few months where you sought feedback to strengthen that area?',
          'How do you approach a codebase written in a framework or language that is new to you?',
        ],
        debriefFocus:
          'Name a genuine technical edge (such as database query tuning, estimating complex tickets, or writing tighter design docs) and describe the concrete review or study practice you use.',
        jaDebriefFocus:
          '見栄を張らずに強化中の技術領域や習慣を挙げ、設計レビューや検証手順で品質を保っている実例を添えられたか確認しましょう。',
      },
      H: {
        prompt:
          'Tell me about a time you noticed recurring toil, noisy alerts, or missing documentation that no one formally owned, and took steps to improve it.',
        followUps: [
          'How did you fit that cleanup in without letting your committed sprint or project work slip?',
          'How did you measure or observe that it helped the rest of the team?',
        ],
        debriefFocus:
          'Great technical ownership balances cleanup with delivery commitments: scoping pragmatic fixes, getting quick team alignment, and showing reduced escalations or onboarding friction.',
        jaDebriefFocus:
          '本来の担当業務を遅延させずに現実的な範囲で負債や運用負担を減らし、チーム全体の助けになった流れが明確か見直しましょう。',
      },
      I: {
        prompt:
          'Suppose during an incident or design discussion someone asks how a legacy service or tool you have never worked with behaves under load. How do you handle that question?',
        followUps: [
          'What first three places would you check to verify its actual behavior rather than assuming?',
          'How do you share useful adjacent experience without overstating your familiarity?',
        ],
        debriefFocus:
          'Bluffing technical knowledge collapses fast under follow-up probes. State clearly what you have not used directly, connect relevant fundamentals, and describe how you inspect code, docs, and telemetry.',
        jaDebriefFocus:
          '未経験の技術を曖昧にごまかさず、既知の原理との接点と、コード・ログ・ドキュメントで検証する具体的な手順を語れたかが重要です。',
      },
    },
  },
  'research-academia': {
    defaultRole: 'this research or academic position',
    introAngle: 'your research focus, methods, and scholarly or lab background',
    questions: {
      C: {
        prompt:
          'Tell me about a time an experiment, dataset, or analytical method did not behave as expected, and walk me through how you troubleshot it.',
        followUps: [
          'Which controls, diagnostics, or code checks did you design and run yourself?',
          'How did that troubleshooting change the interpretation or scope of your study?',
        ],
        debriefFocus:
          'Search committees look for rigorous scientific reasoning: isolating variables, questioning assumptions honestly, and distinguishing your independent contribution from broader lab work.',
        jaDebriefFocus:
          '仮説と検証の厳密さ、自分の独立した貢献(実験設計・解析・検証)とラボ全体の役割の区別が明快か振り返りましょう。',
      },
      D: {
        prompt:
          'Imagine a manuscript or grant deadline is two weeks away, and a secondary control check produces an unexpected discrepancy that takes several days to investigate properly. How do you decide what to do?',
        followUps: [
          'How would you present the discrepancy and timeline trade-off to your PI or co-authors?',
          'Under what conditions would you delay submission versus adjusting the claim or scope?',
        ],
        debriefFocus:
          'Research integrity always outranks rushing an unsupported claim. Transparent communication with co-authors, clear diagnostic prioritization, and calibrating claims to verified data stand out.',
        jaDebriefFocus:
          '締切のために不確かな結果を押し通さず、検証計画と主張の範囲調整を共同研究者へ透明に提案できる誠実さが評価されます。',
      },
      E: {
        prompt:
          'Tell me about a time you had a substantive disagreement with a collaborator, advisor, or co-author about methodology, data interpretation, or shared lab priorities.',
        followUps: [
          'How did you ground your perspective in data or literature rather than hierarchy or ego?',
          'How did the working relationship look after you settled on a path?',
        ],
        debriefFocus:
          'Collegiality and evidence-based disagreement are critical in research teams. Listening carefully, testing competing hypotheses when possible, and maintaining mutual respect show readiness for independent collaboration.',
        jaDebriefFocus:
          'データや先行研究に基づいて建設的に議論し、相手の視点も検証したうえで良好な協働関係を保てたか確認しましょう。',
      },
      F: {
        prompt:
          'Walk me through a time you caught a bug in an analysis pipeline, an experimental protocol flaw, or an overstated draft claim. How did you address it?',
        followUps: [
          'How did you communicate the correction to collaborators or students affected by it?',
          'What reproducibility habit (version control, lab notebook checks, blinded review) did you tighten afterward?',
        ],
        debriefFocus:
          'Credible researchers treat error detection as normal scientific hygiene: catch it early, correct transparently, and strengthen reproducible workflows.',
        jaDebriefFocus:
          '解析や実験の誤りを速やかに共有し、再現性を高める記録・コード管理の習慣へつなげた点が誠実に語れたか確認しましょう。',
      },
      G: {
        prompt:
          'What is one methodological skill, teaching area, or grant-writing muscle you are actively developing right now, and how are you building real competence in it?',
        followUps: [
          'Who do you turn to for rigorous critique while you are strengthening that area?',
          'How does your current background still let you contribute reliably on day one?',
        ],
        debriefFocus:
          'Academic panels respect realistic scope awareness. Naming a concrete adjacent method you are learning while grounding your core day-one contribution feels authentic and collegial.',
        jaDebriefFocus:
          '未熟な手法や領域を正直に認めつつ、初日から貢献できる自分の強みと学習計画を冷静に接続できたか見直しましょう。',
      },
      H: {
        prompt:
          'Tell me about a time you took initiative on shared research infrastructure, lab documentation, reproducible code, or mentoring junior students outside your narrow project.',
        followUps: [
          'How did you balance that shared lab service with your own manuscript or milestone deadlines?',
          'How did other members of the group benefit after you put it in place?',
        ],
        debriefFocus:
          'Labs rely on generous citizens who keep shared workflows usable without losing focus on core research milestones.',
        jaDebriefFocus:
          '自身の研究進捗と両立させながら、共有コード・手順書・後輩指導などで研究グループ全体を支えた具体例になったか確認しましょう。',
      },
      I: {
        prompt:
          'Suppose during a seminar Q&A or committee interview someone asks a sharp technical question from an adjacent subfield where you do not have direct hands-on experience. How do you respond?',
        followUps: [
          'What if they press further and ask how that adjacent method might alter your main conclusion?',
          'How do you keep your answer concise without rambling to cover uncertainty?',
        ],
        debriefFocus:
          'Never bluff in front of domain specialists. Acknowledge the boundary cleanly, state what your evidence does and does not show, and outline how you would test or consult the literature.',
        jaDebriefFocus:
          '専門家の前で曖昧な推測を重ねず、自分のデータが示せる範囲と検証が必要な境界を簡潔に述べられたかがポイントです。',
      },
    },
  },
  management: {
    defaultRole: 'this management and team leadership role',
    introAngle: 'your team leadership, coaching, and operational planning background',
    questions: {
      C: {
        prompt:
          'Tell me about a time you inherited or stepped into a team workflow with recurring missed deadlines, uneven quality, or low clarity, and explain how you stabilized it.',
        followUps: [
          'What changes did you make yourself versus co-designing with the team?',
          'How did you check whether the improvement held steady without micromanaging every detail?',
        ],
        debriefFocus:
          'Leadership interviewers look for calm diagnosis before sweeping changes: listening to the team, clarifying ownership and standards, and measuring steady execution over time.',
        jaDebriefFocus:
          '現場の声を聞いたうえで責任範囲と基準を明確にし、マイクロマネジメントに陥らず定着させた流れが伝わったか見直しましょう。',
      },
      D: {
        prompt:
          'Imagine two reliable team members are already at capacity before a quarterly deadline, one misses a key handoff, and senior leadership drops an unplanned priority on your desk the same morning. Walk me through your decisions.',
        followUps: [
          'How would you push back or negotiate trade-offs with senior leadership rather than simply absorbing everything?',
          'How would you approach the team member who missed the handoff so the conversation stays constructive?',
        ],
        debriefFocus:
          'Real management is trade-off transparency: protecting team bandwidth, presenting clear scope options upward ("we can do X if we move Y"), and coaching missed handoffs privately and factually.',
        jaDebriefFocus:
          'すべてを現場に押し付けず、上位層へ優先順位の選択肢を提示し、ミスしたメンバーとも事実ベースで冷静に対話できるかが鍵です。',
      },
      E: {
        prompt:
          'Describe a time you had to resolve ongoing friction between two direct reports, or negotiate competing operational priorities with a peer manager.',
        followUps: [
          'How did you make sure you heard both sides clearly before stepping in with expectations?',
          'What concrete working agreements did you set and follow up on later?',
        ],
        debriefFocus:
          'Strong managers separate interpersonal noise from clear behavioral expectations, define shared workflow boundaries, and check back rather than assuming one chat solved everything.',
        jaDebriefFocus:
          '双方の立場を丁寧に聴き、具体的な協働ルールを合意してその後の定着までフォローしたか振り返りましょう。',
      },
      F: {
        prompt:
          'Tell me about a management decision, delegation call, or staffing plan that did not turn out the way you expected. How did you handle the aftermath?',
        followUps: [
          'How candid were you with your team or your own manager when you realized the call needed adjusting?',
          'What did that experience change about how you delegate or check milestones today?',
        ],
        debriefFocus:
          'Accountable leaders own flawed calls directly instead of blaming team execution, adjust early, and point to a specific management habit they improved afterward.',
        jaDebriefFocus:
          '部下のせいにせず自分の判断ミスを認め、早めに軌道修正してマネジメント習慣を改めた点が誠実に語れたか確認しましょう。',
      },
      G: {
        prompt:
          'What is one recurring leadership challenge you actively watch for in yourself, such as delegating too late or giving tough feedback slowly, and what structure keeps you honest?',
        followUps: [
          'Can you share a recent situation where you noticed that habit creeping in and corrected course?',
          'How do you invite honest upward feedback from people who report to you?',
        ],
        debriefFocus:
          'Senior interviewers spot polished clichés immediately. Naming a genuine management tendency and the concrete calendar or coaching habit you use to counter it builds credibility.',
        jaDebriefFocus:
          '権限委譲や厳しいフィードバックなど実務上のリアルな癖を正直に認め、それを防ぐ具体的な運用習慣を示せたか確認しましょう。',
      },
      H: {
        prompt:
          'Tell me about a time your team faced shifting goals or incomplete direction from senior leadership, and you had to keep daily work focused anyway.',
        followUps: [
          'How did you communicate what was decided versus what was still open without causing panic?',
          'What questions did you escalate upward to get clarity for your group?',
        ],
        debriefFocus:
          'Steady managers filter ambiguity rather than amplifying it: anchoring teams on known near-term priorities while pressing leadership for concrete decisions.',
        jaDebriefFocus:
          '不確実な状況でも確定事項と未確定事項を切り分けて現場の不安を抑え、上位層へ必要な判断を仰げたかが評価されます。',
      },
      I: {
        prompt:
          'Suppose during a team meeting a direct report asks a pointed question about compensation bands, restructuring, or policy changes and you genuinely do not have finalized answers from leadership yet. How do you respond?',
        followUps: [
          'What if the team keeps pushing because they have heard rumors from another department?',
          'How do you follow up afterward even if the final answer takes longer than you hoped?',
        ],
        debriefFocus:
          'Trust evaporates when managers invent reassurance they cannot back up. Clear boundaries ("here is what I know, here is what I do not know yet, here is when I will update you") earn durable respect.',
        jaDebriefFocus:
          '根拠のない安心材料を作らず、分かっている事実・未確定の点・次の共有タイミングを誠実に伝える姿勢が信頼を守ります。',
      },
    },
  },
}

function makeCoreQuestions({ industryId, targetRole, targetEmployer }) {
  const safeIndustry = VALID_INDUSTRY_IDS.has(industryId) ? industryId : 'corporate-admin'
  const sector = INDUSTRY_SCENARIOS[safeIndustry]
  const rolePhrase = formatRoleContext(sector.defaultRole, targetRole, targetEmployer)

  const questionA = {
    family: 'A',
    prompt: `Thanks for making time today. To start us off, could you give me a brief overview of ${sector.introAngle} and what brings you to ${rolePhrase}?`,
    followUps: [
      'Out of everything you mentioned, which single day-to-day responsibility feels closest to what you want to spend most of your week doing?',
      'If I asked a recent supervisor or coworker what they relied on you for most, what concrete example would they mention?',
    ],
    debriefFocus:
      'A clear 60-90 second introduction follows Present, Past, Future without reciting your entire resume chronologically. Check that you connected your real background cleanly to this role.',
    jaDebriefFocus:
      '60〜90秒程度で「現在・過去の実績・今回の仕事との接点」を簡潔にまとめられたか確認しましょう。職務経歴の棒読みを避け、相手に関連する要素に絞れているかが鍵です。',
  }

  const questionB = {
    family: 'B',
    prompt: `What stood out to you about ${rolePhrase}, and practically speaking, what are you looking for in your next workplace?`,
    followUps: [
      'Beyond the title itself, what specific parts of the weekly routine actually appeal to you?',
      'What would tell you six months in that taking this role was the right move?',
    ],
    debriefFocus:
      'Honest, practical motivation beats invented enthusiasm. Ground your interest in real daily duties, team environment, stability, or skill growth rather than generic flattery.',
    jaDebriefFocus:
      '作り物の情熱や汎用的なお世辞より、実際の業務内容・働き方の条件・身につけたい力など現実的で納得感のある理由を述べられたか見直しましょう。',
  }

  const questionJ = {
    family: 'J',
    prompt: `We have a few minutes left before we wrap up. What questions do you have for me about ${rolePhrase}, the team, or how the work runs day to day?`,
    followUps: [
      'What made you want to ask about that specifically as you evaluate your next role?',
      'Is there anything about expectations, scheduling, or our hiring timeline that would be helpful to clarify right now?',
    ],
    debriefFocus:
      'Thoughtful candidate questions treat the interview as a two-way fit check. Asking about 90-day expectations, workflow bottlenecks, onboarding, or real next steps shows practical judgment.',
    jaDebriefFocus:
      '逆質問は双方の相性を確認する場です。入社90日の期待値、現場の課題、オンボーディング、選考スケジュールなど実務に即した質問ができたか確認しましょう。',
  }

  return {
    A: questionA,
    B: questionB,
    ...sector.questions,
    J: questionJ,
  }
}

export function buildMockSessionQuestions({
  trackId = 'recruiter-screen',
  industryId = 'corporate-admin',
  targetRole = '',
  targetEmployer = '',
} = {}) {
  const safeIndustry = VALID_INDUSTRY_IDS.has(industryId) ? industryId : 'corporate-admin'
  const track = MOCK_TRACKS.find((item) => item.id === trackId) || MOCK_TRACKS[0]
  const pool = makeCoreQuestions({ industryId: safeIndustry, targetRole, targetEmployer })

  const familyOrder = {
    'recruiter-screen': ['A', 'B', 'C', 'J'],
    'behavioral-loop': ['C', 'D', 'E', 'H', 'I'],
    'stress-followups': ['G', 'F', 'I', 'D'],
    'full-multi-round': ['A', 'B', 'C', 'D', 'E', 'F', 'J'],
  }[track.id] || ['A', 'B', 'C', 'J']

  return familyOrder.map((family, index) => {
    const item = pool[family]
    return {
      id: `${track.id}-${safeIndustry}-${family.toLowerCase()}-${index + 1}`,
      family,
      prompt: item.prompt,
      followUps: [...item.followUps],
      debriefFocus: item.debriefFocus,
      jaDebriefFocus: item.jaDebriefFocus,
    }
  })
}
