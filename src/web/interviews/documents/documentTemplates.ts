// Original writing guides, not institution-specific application requirements.
// Plain data; rendering, storage and export live in the workspace module.
export type ArticoDocumentKind = 'cv' | 'letter' | 'sop';

type ArticoDocTemplate = {
  readonly id: string;
  readonly title: string;
  readonly titleJa: string;
  readonly description: string;
  readonly descriptionJa: string;
  readonly fields: readonly {
    readonly id: string;
    readonly label: string;
    readonly labelJa: string;
    readonly hint: string;
    readonly hintJa: string;
    readonly placeholder?: string;
  }[];
};

function articoDocField(
  id: string, label: string, labelJa: string, hint: string, hintJa: string
): ArticoDocTemplate['fields'][number] {
  return { id, label, labelJa, hint, hintJa };
}

export const articoDocumentTemplates: Readonly<Record<ArticoDocumentKind, readonly ArticoDocTemplate[]>> = {
  cv: [
    {
      id: 'professional-resume', title: 'Professional résumé', titleJa: '仕事に応募するための英文レジュメ',
      description: 'Help a hiring team see what you can do. Choose work that matters to this role; a class, volunteer project or part-time job can count.',
      descriptionJa: '採用担当者に、この仕事で何ができるかを伝えます。授業の課題やボランティア、アルバイトにも、役割に合う経験があるかもしれません。',
      fields: [
        articoDocField('contact', 'Name and contact', '氏名と連絡先', 'Give your name, a professional email and, if useful, a portfolio link. Leave out details the employer does not need.', '氏名とメールアドレスを書き、必要なら作品集のリンクを添えましょう。選考に関係のない個人情報は不要です。'),
        articoDocField('experience', 'Relevant experience', '仕事に結びつく経験', 'For each role: title, organisation, dates. Then say what you personally did, and any result you can verify. A clear description of the task is enough when no outcome was measured.', '役職、組織名、期間を書き、自分がしたことと、確認できる結果があれば続けましょう。成果を測っていない場合は、具体的な業務の説明で十分です。'),
        articoDocField('projects', 'Selected projects', '主なプロジェクト', 'Pick a project that shows a skill this job needs. What did you make or improve, and who used it?', '職務に必要な力が伝わる事例を選びます。何を作った、あるいは改善したのか、誰が使ったのかを書きましょう。'),
        articoDocField('education', 'Education', '学歴', 'List your qualification, institution and completion date, or expected date. Include a course only if it helps explain your fit.', '学位や資格、学校名、修了時期または修了予定時期を書きます。授業名は、仕事との接点が伝わる場合に絞りましょう。'),
        articoDocField('skills', 'Skills', 'スキル', 'Name tools, methods or languages you have actually used. Be ready to say where and how you used each one.', '実際に使った道具、手法、言語を挙げます。それぞれ、どこでどう使ったかを説明できるものを選びましょう。')
      ]
    },
    {
      id: 'academic-cv', title: 'Academic CV', titleJa: '研究・進学用の英文CV',
      description: 'Show the work behind your academic interests. Select the sections you have evidence for; an early-career CV does not need publications.',
      descriptionJa: '学問上の関心を、これまでの取り組みで示します。書ける項目だけ使いましょう。研究を始めたばかりなら、論文がなくても構いません。',
      fields: [
        articoDocField('contact', 'Name and contact', '氏名と連絡先', 'Give your name and email. Add an affiliation, researcher profile or personal website only if relevant.', '氏名とメールアドレスを書きます。必要なら所属、研究者プロフィール、個人サイトを添えます。'),
        articoDocField('education', 'Education and thesis', '学歴と学位論文', 'Give each degree, institution and date. Add your thesis title and adviser if they help place your work.', '学位、大学名、取得時期を書きます。研究の背景が伝わるなら、論文題目と指導教員名も添えましょう。'),
        articoDocField('research', 'Research experience', '研究経験', 'For each project, identify the question, your own contribution and the methods you used. Separate your work from the group’s.', '研究ごとに、問い、自分の貢献、使った手法を書きます。チーム全体の成果と自分の役割を分けましょう。'),
        articoDocField('outputs', 'Publications and presentations', '研究成果と発表', 'If applicable, list the authors, title, venue and date. Label posters, preprints and peer-reviewed papers accurately.', '該当するものがあれば、著者、題目、発表先、日付を書きます。ポスター、プレプリント、査読済み論文を区別しましょう。'),
        articoDocField('teaching', 'Teaching, service and awards', '教育・学術活動・受賞歴', 'Add relevant teaching, mentoring, service or awards. Name the role or award, host and date; omit categories that do not apply.', '教育や後輩の指導、学術活動、受賞歴から関係するものを選び、役割や賞の名称、組織名、時期を書きます。該当しない項目は省けます。')
      ]
    }
  ],
  letter: [
    {
      id: 'job-cover-letter', title: 'Job cover letter', titleJa: '仕事に応募するためのカバーレター',
      description: 'Make the connection your résumé leaves implicit: why this work, and what experience makes you a credible candidate?',
      descriptionJa: 'レジュメだけでは見えにくい接点を伝えます。なぜこの仕事なのか、そして自分のどんな経験が役立つのかを結びましょう。',
      fields: [
        articoDocField('opening', 'The role and why it interests you', '応募する仕事とその理由', 'Address the reader if you know who they are. Name the role and one responsibility that genuinely interests you.', '宛先が分かれば相手の名前を書きます。応募する職種と、仕事内容の中で本当に関心を持った点を一つ挙げましょう。'),
        articoDocField('evidence', 'One example from your work', '自分の仕事から一つの実例', 'Choose a need from the job description. Describe one situation, what you did and what you know happened. If no outcome was measured, say what you did. Do not repeat your whole résumé.', '募集要項から必要とされる力を一つ選び、具体的な場面、自分の行動、分かっている結果を示します。結果を測っていなければ行動を説明しましょう。レジュメ全体を繰り返す必要はありません。'),
        articoDocField('fit', 'Why this team', 'なぜこのチームなのか', 'Name a specific part of the team’s work. How would your experience help you contribute to it?', 'チームの具体的な取り組みを挙げます。自分の経験をそこでどう活かせるでしょうか。'),
        articoDocField('close', 'Close and sign off', '結びと署名', 'Thank the reader and name what you would welcome discussing. Keep the ending short; include your name.', '一言お礼を伝え、面接で話し合いたい点を添えます。簡潔に結び、名前を書きましょう。')
      ]
    },
    {
      id: 'research-cover-letter', title: 'Research role cover letter', titleJa: '研究職のカバーレター',
      description: 'Connect your own research contribution to a lab or research team’s work. This is a letter about a role, not a full research proposal.',
      descriptionJa: 'これまでの研究で自分が担ったことを、応募先の研究につなげます。研究計画書ではなく、その職に応募するための手紙です。',
      fields: [
        articoDocField('opening', 'Role and research connection', '応募する役割と研究の接点', 'Name the role and one question or project that connects you to this group. Be specific about the work, not its prestige.', '職名と、その研究グループに関心を持った具体的な問いやプロジェクトを挙げましょう。知名度よりも研究内容に焦点を当てます。'),
        articoDocField('contribution', 'Evidence from one project', '一つの研究での貢献', 'What was the question? What analysis, experiment or piece of software was yours? Say what the evidence did and did not show.', '研究の問いは何でしたか。分析、実験、ソフトウェアのどこを自分が担当し、結果から何が言えて何がまだ言えないかを書きます。'),
        articoDocField('next', 'How you could contribute', '応募先で貢献できること', 'Link a specific requirement in the posting to one capability you have used. If a method would be new to you, distinguish interest from experience.', '募集要項の具体的な条件と、実際に使った能力を結びます。未経験の手法については、関心と経験を区別しましょう。'),
        articoDocField('close', 'Close and sign off', '結びと署名', 'Offer to discuss the relevant work. Mention a paper, code sample or portfolio only if you are including it or can share it.', '関連する研究について話せることを伝え、署名します。論文やコード、作品集は、添付または共有できるものだけに触れましょう。')
      ]
    }
  ],
  sop: [
    {
      id: 'statement-of-purpose', title: 'Statement of purpose', titleJa: '志望理由書（Statement of Purpose）',
      description: 'Explain what you want to study, what prepared you and why this programme fits. Start with the programme’s own prompt and word limit.',
      descriptionJa: '何を学びたいか、その準備として何をしてきたか、なぜこの課程なのかを伝えます。まず出願先の設問と字数制限を確認しましょう。',
      fields: [
        articoDocField('direction', 'The question you want to pursue', '取り組みたい問い', 'What problem keeps you thinking, and which experience made it specific? You do not need to promise a lifelong research topic.', '考え続けている問題は何ですか。どんな経験から、その問いが具体的になりましたか。一生の研究テーマを約束する必要はありません。'),
        articoDocField('preparation', 'Preparation and evidence', 'これまでの準備と実例', 'Choose a project, course or job. What did you do, what did you learn and what question did it leave open?', '研究、授業、仕事から一つを選びます。何をして何を学び、どんな問いが残りましたか。'),
        articoDocField('fit', 'Why this programme', 'なぜこの課程なのか', 'Choose a real feature of the programme: a research group, method, course or training opportunity. Explain what you would do with it.', '研究グループ、手法、授業、研修機会など、実在する特徴を一つ選びます。その環境で何に取り組みたいですか。'),
        articoDocField('aim', 'Your next step', 'その先の一歩', 'What would you like to be able to do after this training that you cannot yet do? Be concrete without pretending the outcome is certain.', 'この課程で学んだ後、今はできない何ができるようになりたいですか。将来を断言せず、目指すことを具体的に書きましょう。')
      ]
    },
    {
      id: 'personal-statement', title: 'Personal statement', titleJa: 'パーソナルステートメント',
      description: 'When the prompt asks about your background or perspective, show how an experience shaped a choice. Some programmes use this title for a statement of purpose; follow the question.',
      descriptionJa: '背景や考え方を問われたら、ある経験が自分の選択にどうつながったかを示します。この名称で志望理由を求める課程もあるので、設問を優先しましょう。',
      fields: [
        articoDocField('moment', 'A moment that matters', '自分にとって意味のある場面', 'Choose one experience you are comfortable sharing. Where were you, what happened, and why did it matter to you?', '話してもよい経験を一つ選びます。どこで何が起こり、自分にとってなぜ大切だったのでしょうか。'),
        articoDocField('choice', 'The choice you made', '自分が選んだ行動', 'What did you do in response? Give the reader enough detail to see your part, without needing private details about others.', 'その経験を受けてどう行動しましたか。ほかの人の私的な事情に踏み込まず、自分の役割が分かる具体例を書きます。'),
        articoDocField('perspective', 'What changed for you', '自分の中で何が変わったか', 'Show how that experience shaped a belief or changed a later decision. Use a later example rather than claiming a trait.', '経験から考え方やその後の判断はどう変わりましたか。性格を言い切るより、後の行動で示しましょう。'),
        articoDocField('future', 'What you will bring', '次の場に持ち込めるもの', 'If the prompt asks, connect that perspective to how you would study, work or participate in the new community.', '設問に合わせて、その視点を新しい環境での学び、仕事、人との関わりにどう活かすかを書きます。')
      ]
    },
    {
      id: 'scholarship-statement', title: 'Scholarship statement', titleJa: '奨学金の応募エッセイ',
      description: 'Work from the award’s actual selection criteria. A service award, a research award and a need-based scholarship are asking different questions.',
      descriptionJa: 'その奨学金の選考基準を起点にします。社会への貢献、研究、経済的な必要性のどれを重んじるかで、問われる内容は異なります。',
      fields: [
        articoDocField('purpose', 'The award and your aim', '奨学金の目的と自分の目標', 'Which part of the award’s stated purpose connects to something you are already doing or plan to do?', '奨学金の趣旨のどの部分が、今すでにしていること、またはこれからの計画に結びつきますか。'),
        articoDocField('evidence', 'Evidence for one criterion', '選考基準に応える実例', 'Choose one stated criterion. Describe a decision or contribution that demonstrates it, including your own role and the outcome.', '選考基準を一つ選び、それに当てはまる判断や貢献を挙げます。自分の役割と結果を具体的に示しましょう。'),
        articoDocField('support', 'What the award would enable', '支援を受けて可能になること', 'Name the activity, time or resource the award would make possible. Discuss finances only if relevant to the prompt.', '支援によって実現できる活動や、確保できる時間・資源を書きます。経済状況は、設問に関係する場合に扱いましょう。'),
        articoDocField('plan', 'A realistic next step', '実現可能な次の一歩', 'What would you do first, and what would count as progress? If people would benefit, name who and how without promising outcomes you cannot control.', 'まず何をしますか。何をもって前進と判断しますか。受益者がいる場合は、誰の何に役立つかを、約束できる範囲で書きましょう。')
      ]
    },
    {
      id: 'research-proposal', title: 'Research proposal', titleJa: '研究計画書',
      description: 'Use this only when an application requests a proposed project. Explain the question, why it is open and how you could study it. This is not a full grant application.',
      descriptionJa: '応募先が研究計画を求める場合に使います。問い、まだ答えがない理由、調べ方を示します。研究費の申請書一式を作るためのものではありません。',
      fields: [
        articoDocField('question', 'Question and scope', '研究の問いと範囲', 'State one answerable question. Define the system, population or material you would study and which comparison would matter.', '答えを探せる問いを一つ立てます。対象となる系、集団、資料を定め、何と何を比べるかを明確にしましょう。'),
        articoDocField('gap', 'What is known and what is missing', '分かっていることと未解決の点', 'Name the closest existing work, cite it and explain what it leaves unresolved. Avoid claiming that nobody has studied the topic.', '最も近い先行研究を引用し、何が分かり、何が未解決かを説明します。「誰も研究していない」と安易に断言しないようにしましょう。'),
        articoDocField('approach', 'Approach and interpretation', '方法と結果の読み方', 'What evidence would you collect? Explain how contrasting results would change your interpretation, not just which tools you would use.', 'どんな証拠を集めますか。道具を列挙するだけでなく、異なる結果が出たらどう解釈するかを示しましょう。'),
        articoDocField('feasibility', 'Feasibility and limitations', '実現可能性と限界', 'Identify the resources, permissions and time you would need. Name one important risk and a feasible alternative. Follow any requested citation format.', '必要な資源、許可、時間を確認します。大きなリスクを一つ挙げ、実行可能な代替案を示しましょう。引用形式に指定があれば従います。')
      ]
    }
  ]
};
