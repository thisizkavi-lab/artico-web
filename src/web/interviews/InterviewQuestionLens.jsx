// Formative recognition practice, contribution lab, format guide, funding case,
// and interactive wording/follow-up illustrations for Artico Interviews.

export function InterviewQuestionLens({ lens, ja }) {
  const t = (en, jp) => (ja ? jp : en)
  const loc = (v) => (ja ? v.ja : v.en)
  const options = [
    { question: lens.variants[0], different: false },
    { question: lens.variants[1], different: false },
    { question: lens.contrast, different: true },
  ]
  const shift = (lens.module + (lens.course === 'academia' ? 1 : 0)) % 3
  if (shift) options.push(...options.splice(0, shift))

  const choose = (e, different) => {
    const btn = e.currentTarget
    const root = btn.closest('.iql-root')
    if (!root) return
    root.querySelectorAll('.iql-choice').forEach((v) => {
      v.setAttribute('aria-pressed', String(v === btn))
      v.removeAttribute('data-result')
    })
    btn.dataset.result = different ? 'correct' : 'same'
    const fb = root.querySelector('.iql-feedback')
    if (fb) {
      fb.hidden = false
      fb.dataset.result = different ? 'correct' : 'same'
      const title = fb.querySelector('.iql-feedback-title')
      const body = fb.querySelector('.iql-feedback-copy')
      if (title) {
        title.textContent = different
          ? t("That's the difference.", 'その質問は違う情報を求めています。')
          : t('This asks for the same kind of answer.', 'この質問は同じ種類の答えを求めています。')
      }
      if (body) {
        body.textContent = different
          ? loc(lens.contrastReason)
          : `${loc(lens.intent)} ${t(
              'Look for the question that changes what you need to explain.',
              '説明すべき内容が変わる質問を探しましょう。',
            )}`
      }
    }
  }

  return (
    <section
      className="iql-root"
      aria-label={t('Recognise the question', '質問の意図を見抜く')}
      data-lens={`${lens.course}-${lens.module}`}
    >
      <div className="iql-head">
        <h3>{t('What are they really asking?', '相手は何を知りたいのでしょうか？')}</h3>
        <span className="iql-tag">{t('Recognise the question', '質問を見極める')}</span>
      </div>
      <div className="iql-stem">
        <p className="iql-question" lang="en">{lens.stem}</p>
        <p className="iql-intent">{loc(lens.intent)}</p>
      </div>
      <p className="iql-instruction">
        {t('Which of these asks for different information?', 'どの質問が違う情報を求めているでしょうか？')}
      </p>
      <div
        className="iql-choices"
        role="group"
        aria-label={t('Choose the different question', '異なる質問を選ぶ')}
      >
        {options.map((o, i) => (
          <button
            key={i}
            type="button"
            className="iql-choice"
            aria-pressed={false}
            onClick={(e) => choose(e, o.different)}
          >
            <span className="iql-letter" aria-hidden="true">
              {String.fromCharCode(65 + i)}
            </span>
            <span lang="en">{o.question}</span>
          </button>
        ))}
      </div>
      <div className="iql-feedback" role="status" aria-live="polite" hidden>
        <strong className="iql-feedback-title" />
        <p className="iql-feedback-copy" />
      </div>
      {lens.module === 6 && <InterviewWordingIllustration course={lens.course} ja={ja} />}
      <details className="iql-prepare">
        <summary>{t('What to prepare next', '次に準備すること')}</summary>
        <ul>
          {lens.evidence.map((v, i) => (
            <li key={i}>{loc(v)}</li>
          ))}
        </ul>
        <div className="iql-followup">
          <span>{t('A possible follow-up', '追加質問の例')}</span>
          <p lang="en">{lens.followup}</p>
          <small>{loc(lens.followupReason)}</small>
        </div>
      </details>
      <p className="iql-origin">
        {t(
          'Artico practice questions. Wording varies across real interviews.',
          'Articoによる練習用の質問です。実際の面接では表現が異なります。',
        )}
      </p>
    </section>
  )
}

export function InterviewContributionLab({ group, ja }) {
  const t = (en, jp) => (ja ? jp : en)
  const jobs = group === 'jobs'
  const scene = jobs
    ? t(
        "At a volunteer repair café, two visitors went straight to the repair table without registering. Mina asked what they saw at the door. Both saw ‘Repairs’, not ‘Check-in’. She drew a larger sign and tried it in two positions. Jo, the organiser, chose the final position. Several visitors later found the desk without asking. Nobody measured waiting time.",
        'ボランティアの修理イベントで、来場者二人が受付をせず修理台へ向かった。ミナが入口で何が見えたか尋ねると、二人とも「修理」の表示は見たが「受付」は見ていなかった。ミナは大きな看板を描き、二か所で試した。主催者ジョーが最終的な位置を選んだ。その後、何人かが質問せず受付を見つけた。待ち時間は測っていない。',
      )
    : t(
        "In a rainfall project, Rina's supervisor chose the research question. Rina noticed the spreadsheet treated a dash as zero rainfall. She checked the original records but could not tell if it meant no rain or no reading. She separated those days and made two versions of the graph. The supervisor chose how to report the comparison.",
        '降水量の研究で、研究課題は指導者が選んだ。リナは表計算でダッシュが降水量ゼロとして扱われていると気づいた。原本を確認したが、雨が降らなかったのか観測がなかったのか判断できなかった。その日を分けて二つのグラフを作った。比較をどう報告するかは指導者が決めた。',
      )
  const firstQ = jobs
    ? 'What did you do yourself to change check-in?'
    : 'What did you work out for yourself in that project?'
  const options = jobs
    ? [
        {
          answer: 'It went much more smoothly. Everyone worked hard, and the visitors seemed happy.',
          correct: false,
          why: t(
            "We heard a general impression, but not Mina's personal action.",
            '全体の印象は伝わりましたが、ミナ自身の行動は分かりません。',
          ),
        },
        {
          answer:
            'I asked two visitors what they could see from the door. Then I drew a bigger check-in sign and tried it in two spots. Jo picked the place we kept.',
          correct: true,
          why: t(
            'We can see what Mina did and whose decision it was, without claiming an unmeasured result.',
            'ミナがしたことと判断した人が明確で、測っていない成果を主張していません。',
          ),
        },
        {
          answer: 'I redesigned the visitor system and cut waiting time in half.',
          correct: false,
          why: t(
            'Mina did not redesign the whole system, and nobody measured waiting time. Polish cannot repair the invented claim.',
            'ミナは仕組み全体を一新しておらず、待ち時間も測っていません。流暢さで根拠のない主張は補えません。',
          ),
        },
      ]
    : [
        {
          answer: 'My supervisor guided an important project, and we made meaningful progress.',
          correct: false,
          why: t(
            'This tells us almost nothing about what Rina worked out independently.',
            'リナが自分で考えたことがほとんど伝わりません。',
          ),
        },
        {
          answer: 'I corrected the recording errors and proved which version was right.',
          correct: false,
          why: t(
            "The facts don't establish which meaning of the dash was right. The answer claims certainty the project did not have.",
            'ダッシュの正しい意味は確認できていません。研究で確かめていないことを断定しています。',
          ),
        },
        {
          answer:
            "I noticed that a dash had been treated as zero. I checked the original records but couldn't tell what it meant, so I kept those days separate and showed both graphs.",
          correct: true,
          why: t(
            'We can follow what Rina noticed, investigated, and changed, and what she could not conclude.',
            '気づいたこと、調べたこと、変更したこと、結論にできなかったことが伝わります。',
          ),
        },
      ]
  const followQ = jobs
    ? 'Did people spend less time waiting?'
    : 'Which graph was definitely correct?'
  const follow = jobs
    ? [
        {
          answer:
            "I don’t know about waiting time. I saw several people go straight to check-in afterwards, but we didn’t time the queue.",
          correct: true,
          why: t(
            'Observation is useful. It does not establish a measured reduction.',
            '観察したことは有用ですが、待ち時間が減ったという測定結果ではありません。',
          ),
        },
        {
          answer: 'Yes. The bigger sign cut waiting time significantly.',
          correct: false,
          why: t(
            'We do not have any waiting-time measurements to support that claim.',
            'その主張を裏付ける待ち時間の測定値がありません。',
          ),
        },
      ]
    : [
        {
          answer: 'The version without dashes, because I checked the original records.',
          correct: false,
          why: t(
            'Checking the originals did not determine what a dash meant.',
            '原本を確認しても、ダッシュの意味は判断できませんでした。',
          ),
        },
        {
          answer:
            "I couldn't establish that. The two graphs showed how much the choice mattered, but I would need the recording instructions to decide.",
          correct: true,
          why: t(
            'This answers the new question, marks the limit, and names the evidence that would help.',
            '新しい質問に答え、限界を示し、判断に必要な根拠も伝えています。',
          ),
        },
      ]

  const pick = (ev, item) => {
    const btn = ev.currentTarget
    const block = btn.closest('.icl-check')
    if (!block) return
    block.querySelectorAll('.icl-response').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === btn))
      b.removeAttribute('data-result')
    })
    btn.dataset.result = item.correct ? 'correct' : 'review'
    const note = block.querySelector('.icl-note')
    if (note) {
      note.hidden = false
      note.dataset.result = item.correct ? 'correct' : 'review'
      const lead = note.querySelector('.icl-note-title')
      const copy = note.querySelector('.icl-note-copy')
      if (lead) lead.textContent = item.correct ? t('Good evidence.', '根拠が明確です。') : t('Look again.', 'もう一度考えてみましょう。')
      if (copy) copy.textContent = item.why
    }
  }

  const phrases = [
    'Everyone worked hard',
    'I asked two visitors',
    'cut waiting time in half',
    'we didn’t time the queue',
    'cut waiting time significantly',
    'we made meaningful progress',
    'proved which version was right',
    "couldn't tell what it meant",
    'because I checked the original records',
    "I couldn't establish that",
  ]
  const marked = (answer) => {
    const phrase = phrases.find((x) => answer.includes(x))
    if (!phrase) return answer
    const i = answer.indexOf(phrase)
    return (
      <span>
        {answer.slice(0, i)}
        <mark className="icl-focus-phrase">{phrase}</mark>
        {answer.slice(i + phrase.length)}
      </span>
    )
  }

  const renderCheck = (q, choices, label) => (
    <div className="icl-check">
      <p className="icl-step">{label}</p>
      <p className="icl-ask" lang="en" tabIndex={-1}>{q}</p>
      <p className="icl-instruction">
        {t(
          'Which answer gives the listener the information they asked for?',
          '相手が尋ねた情報を伝えている答えはどれですか？',
        )}
      </p>
      <div className="icl-responses" role="group" aria-label={q}>
        {choices.map((item, i) => (
          <button
            key={i}
            type="button"
            className="icl-response"
            aria-pressed={false}
            onClick={(e) => pick(e, item)}
          >
            <span className="icl-letter" aria-hidden="true">
              {String.fromCharCode(65 + i)}
            </span>
            <span lang="en">{marked(item.answer)}</span>
          </button>
        ))}
      </div>
      <div className="icl-note" role="status" aria-live="polite" hidden>
        <strong className="icl-note-title" />
        <p className="icl-note-copy" />
      </div>
    </div>
  )

  const step = (ev, next) => {
    const root = ev.currentTarget.closest('.icl-root')
    if (!root) return
    const panes = Array.from(root.querySelectorAll('.icl-pane'))
    root.dataset.iclView = next === 2 ? 'all' : 'single'
    panes.forEach((pane, i) => {
      pane.hidden = next !== 2 && i !== next
    })
    root.querySelectorAll('.icl-turn').forEach((b, i) => b.setAttribute('aria-pressed', String(i === next)))
    const heading = panes[next === 2 ? 0 : next]?.querySelector('.icl-ask')
    if (heading) {
      heading.focus({ preventScroll: true })
      const r = heading.getBoundingClientRect()
      if (r.top < 75 || r.bottom > window.innerHeight - 30) {
        heading.scrollIntoView({ block: 'center', behavior: 'instant' })
      }
    }
  }

  const renderTurn = (n, label) => (
    <button type="button" className="icl-turn" aria-pressed={n === 0} onClick={(e) => step(e, n)}>
      {n === 2 ? null : <span className="icl-turn-num">{String(n + 1)}</span>}
      {label}
    </button>
  )

  return (
    <section
      className="icl-root"
      aria-label={t('Worked interview: what was your part?', '実践例：あなた自身は何をしましたか？')}
    >
      <div className="icl-heading">
        <h3>{t('What was your part?', 'あなた自身は何をしましたか？')}</h3>
        <span>{t('A worked interview', '面接例')}</span>
      </div>
      <p className="icl-intro">
        {t(
          'A contribution, an outcome and proof of that outcome are different things. Try the same conversation when the question changes.',
          '貢献、結果、その結果を裏付ける根拠は別のものです。同じ場面で、質問が変わるとどう答えるか考えてみましょう。',
        )}
      </p>
      <div className="icl-scene">
        <small>{t('The facts · Original fictional case', '事実関係・Articoによる架空の事例')}</small>
        <p>{scene}</p>
      </div>
      <div className="icl-turns" role="group" aria-label={t('Interview turns', '面接の順番')}>
        {renderTurn(0, t('First question', '最初の質問'))}
        {renderTurn(1, t('Follow-up', '追加質問'))}
        {renderTurn(2, t('View both', '両方を見る'))}
      </div>
      <div className="icl-pane">
        {renderCheck(firstQ, options, t('First question', '最初の質問'))}
        <div className="icl-turn-actions">
          <button className="icl-next" type="button" onClick={(e) => step(e, 1)}>
            {t('Next question', '次の質問')}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <div className="icl-pane" hidden>
        {renderCheck(followQ, follow, t('Next question', '追加質問'))}
        <div className="icl-turn-actions">
          <button className="icl-next icl-back" type="button" onClick={(e) => step(e, 0)}>
            <span aria-hidden="true">←</span>
            {t('Previous question', '前の質問')}
          </button>
        </div>
      </div>
      <div className="icl-takeaway">
        <strong>{t('Now use your own experience.', '今度は自分の経験で。')}</strong>
        <p>
          {t(
            "Write one fact about what you did, one about someone else's contribution, and one limit on what you can honestly claim. Then build your own answer below. You don't need to use all three facts if the question only calls for one.",
            '自分がしたこと、ほかの人の貢献、確かに言えることの限界を一つずつ書きましょう。下で自分の答えを作ります。質問が一つの情報だけを求めるなら、すべて話す必要はありません。',
          )}
        </p>
      </div>
      <p className="iql-origin">
        {t(
          "Original Artico practice. No question or answer is represented as an actual employer's or university's private interview.",
          'Articoによるオリジナル練習です。実在する企業・大学の非公開面接の質問や回答ではありません。',
        )}
      </p>
    </section>
  )
}

export function InterviewFormatGuide({ group, ja }) {
  const t = (en, jp) => (ja ? jp : en)
  const jobs = group === 'jobs'
  const rows = jobs
    ? [
        [
          t('Live conversation or panel', '対話・複数の面接官'),
          t(
            'Listen to the specific question. You may be asked for an actual experience, a hypothetical response, or a clarification. Some panels ask everyone the same questions.',
            '具体的な質問を聞きます。実際の経験、仮定の状況への対応、説明の補足などを求められることがあります。同じ質問を全員に行う面接もあります。',
          ),
        ],
        [
          t('Recorded answers', '録画での回答'),
          t(
            'You may have to answer without a live listener. Read the constraints carefully, make your answer self-contained, and practise within the actual time.',
            '相手がその場にいない場合があります。条件をよく読み、回答だけで意味が伝わるよう、実際の制限時間で練習しましょう。',
          ),
        ],
        [
          t('Work sample or demonstration', '実技・課題'),
          t(
            'Sometimes you are asked to do the work, receive feedback, or revise it. Explain your reasoning where requested; prepare the actual skill. Check what tools are permitted.',
            '実際に作業し、指摘を受け、修正することもあります。求められれば考え方を説明し、必要な技能そのものを準備しましょう。使用できる道具も確認します。',
          ),
        ],
      ]
    : [
        [
          t('An admissions discussion', '入学面接'),
          t(
            'A tutor or panel may ask about your preparation, what you did, or how you approach unfamiliar material. Programme-specific instructions matter.',
            '教員や面接官が、準備、経験、初めて見る課題への取り組み方を聞くことがあります。各プログラムの指示が重要です。',
          ),
        ],
        [
          t('A funding decision', '奨学金・研究費'),
          t(
            'Find the actual award criteria. Supporting future plans, meeting eligibility, contributing to a community, and demonstrating research independence are different demands.',
            '実際の選考基準を確認します。計画への支援、応募条件、社会への貢献、研究上の自立性は異なる評価対象です。',
          ),
        ],
        [
          t('A task or no interview at all', '実技・面接なし'),
          t(
            'An audition, a submitted application, a recorded response or a meeting after admission may serve a different purpose. Check whether an interview is required before rehearsing for one.',
            '実技審査、書類選考、録画での回答、合格後の面談は目的が異なる場合があります。面接練習を始める前に、面接が必要か確認しましょう。',
          ),
        ],
      ]
  const links = jobs
    ? [
        [
          'https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/structured-interviews/',
          'U.S. Office of Personnel Management: structured interviews',
        ],
        ['https://openai.com/interview-guide/', 'OpenAI: format and tool permissions vary by exercise'],
        [
          'https://www.teachfirst.org.uk/teacher-recruitment/faqs',
          'Teach First: teaching, feedback and another attempt',
        ],
      ]
    : [
        [
          'https://www.ox.ac.uk/admissions/undergraduate/applying/guide-for-applicants/interviews',
          'Oxford: undergraduate tutorial-style discussions',
        ],
        [
          'https://humsci.stanford.edu/prospective-students/guide-getting-grad-school/interviewing-and-talking-prospective-faculty',
          'Stanford: graduate processes vary by programme',
        ],
        [
          'https://www.chevening.org/resource-hub/guidance/interviews/',
          "Chevening: a specific award's criteria and panel",
        ],
      ]

  return (
    <section className="ifg-root" aria-label={t('Check the interview format', '面接の形式を確認する')}>
      <h3>{t('First, check the format.', 'まず、面接の形式を確認する。')}</h3>
      <p className="ifg-intro">
        {t(
          'Before practising answers, read the actual invitation and criteria. The format changes what you need to prepare.',
          '回答を練習する前に、実際の案内と選考基準を読みます。形式によって準備する内容が変わります。',
        )}
      </p>
      <div className="ifg-list">
        {rows.map((row, i) => (
          <div key={i} className="ifg-row">
            <span className="ifg-num" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <strong>{row[0]}</strong>
              <p>{row[1]}</p>
            </div>
          </div>
        ))}
      </div>
      <details className="iql-prepare">
        <summary>{t('Examples from public guidance', '公開されている選考ガイドの例')}</summary>
        <ul>
          {links.map(([url, label]) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noopener noreferrer" lang="en">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  )
}

export function InterviewFundingCase({ ja }) {
  const t = (en, jp) => (ja ? jp : en)
  return (
    <details className="ifg-root ifg-funding-case">
      <summary>{t("If you're preparing for a scholarship", '奨学金の面接を準備している場合')}</summary>
      <div className="icl-scene">
        <small>{t('Original fictional case', 'Articoによる架空の事例')}</small>
        <p>
          {t(
            "A student wants to run an evening study group in a borrowed community room. Funding would cover the caretaker's evening hours. Two people expressed interest; nobody has registered yet.",
            'ある学生は借りた地域施設で夜の勉強会を開きたいと考えています。支援金は管理人の夜間勤務費に使います。二人が興味を示しましたが、登録者はまだいません。',
          )}
        </p>
      </div>
      <div className="icl-check">
        <p className="icl-ask" lang="en">What would the funding make possible?</p>
        <p lang="en">
          The room is available, but I can&apos;t use it after hours without paying for a caretaker. The funding would let us hold the sessions in the evening.
        </p>
        <p className="icl-note-copy">
          {t(
            "This explains what the money would change. It doesn't tell us whether the sessions will be well attended.",
            '支援金によって何が変わるかを説明しています。ただし、多くの人が参加する根拠にはなりません。',
          )}
        </p>
      </div>
      <div className="icl-check">
        <p className="icl-ask" lang="en">How do you know there is demand?</p>
        <p lang="en">
          Two people have expressed interest, but nobody has registered. I&apos;d ask for commitments to a specific date before arranging the first session.
        </p>
        <p className="icl-note-copy">
          {t(
            'This separates early interest from confirmed attendance and identifies a sensible next step.',
            '初期の関心と確実な参加を分け、次に取るべき行動を伝えています。',
          )}
        </p>
      </div>
      <div className="icl-takeaway">
        <strong>{t('Two different claims.', '二つの異なる主張。')}</strong>
        <p>
          {t(
            'What support enables is not proof of demand or impact. Prepare evidence for the questions the award actually asks.',
            '支援によって可能になることは、需要や成果の証明とは違います。実際の選考基準に合わせて根拠を準備しましょう。',
          )}
        </p>
      </div>
    </details>
  )
}

export function InterviewFollowUpIllustration({ ja }) {
  const t = (en, jp) => (ja ? jp : en)
  const entries = [
    {
      label: t('Your action', '自分の行動'),
      question: 'What exactly did you change?',
      why: t(
        'The interviewer wants to understand your own decision or action.',
        '面接官は、あなた自身の判断や行動を知りたいのです。',
      ),
    },
    {
      label: t('The result', '結果'),
      question: 'How do you know that helped?',
      why: t(
        'The interviewer now wants evidence, not another account of what you did.',
        '今度は、行動の説明ではなく、結果を裏付ける根拠を聞いています。',
      ),
    },
  ]
  const select = (ev, i) => {
    const root = ev.currentTarget.closest('.aov-follow-demo')
    if (!root) return
    root.dataset.focus = String(i)
    root.querySelectorAll('.aov-follow-choice').forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)))
    const question = root.querySelector('.aov-follow-question')
    const why = root.querySelector('.aov-follow-why')
    if (question) question.textContent = entries[i].question
    if (why) why.textContent = entries[i].why
  }

  return (
    <details className="aov-follow-demo" data-focus="0">
      <summary>
        <span>{t('See how a follow-up happens', '追加質問が生まれる仕組みを見る')}</span>
        <small>{t('A short example', '短い例')}</small>
      </summary>
      <div className="aov-follow-body">
        <p className="aov-demo-label">
          {t('Candidate · Select an underlined phrase', '応募者・下線のある表現を選ぶ')}
        </p>
        <p className="aov-demo-speech" lang="en">
          I noticed people were skipping registration, so{' '}
          <button
            type="button"
            className="aov-follow-choice aov-follow-mark"
            data-clause="0"
            aria-pressed={true}
            onClick={(e) => select(e, 0)}
          >
            I made the check-in sign bigger
          </button>
          . Afterwards,{' '}
          <button
            type="button"
            className="aov-follow-choice aov-follow-mark"
            data-clause="1"
            aria-pressed={false}
            onClick={(e) => select(e, 1)}
          >
            fewer visitors asked where to go
          </button>
          .
        </p>
        <div className="aov-demo-reply" role="status" aria-live="polite">
          <p className="aov-demo-label">{t('Interviewer', '面接官')}</p>
          <p className="aov-follow-question" lang="en">{entries[0].question}</p>
          <p className="aov-follow-why">{entries[0].why}</p>
        </div>
        <p className="aov-demo-foot">
          {t(
            'The first answer stays the same. What the interviewer asks for changes.',
            '最初の答えは同じでも、面接官が知りたいことは変わります。',
          )}
        </p>
      </div>
    </details>
  )
}

export function InterviewWordingIllustration({ course, ja }) {
  const t = (en, jp) => (ja ? jp : en)
  const prompts = [
    {
      label: t('Original', '元の質問'),
      sentence: 'What did you do next?',
      focus: 'did',
      answer: t(
        'A real action. Tell them what actually happened next.',
        '実際の行動。そのあと現実に何をしたかを話します。',
      ),
    },
    {
      label: t('Reworded', '言い換え'),
      sentence: 'What was your next step?',
      focus: 'was',
      answer: t(
        'Still a real action. Different words, same evidence.',
        'やはり実際の行動です。表現は違いますが、必要な根拠は同じです。',
      ),
    },
    {
      label: t('Hypothetical', '仮定の質問'),
      sentence: 'What would you do next?',
      focus: 'would',
      answer: t(
        'A proposed action. In an imagined situation, explain your decision and reason.',
        'これから取る行動の提案です。仮定の場面で、自分の判断と理由を説明します。',
      ),
    },
  ]
  const select = (ev, i) => {
    const root = ev.currentTarget.closest('.iql-wording')
    if (!root) return
    root.querySelectorAll('.iql-word-choice').forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)))
    root.querySelectorAll('.iql-word-state').forEach((p, j) => {
      p.hidden = j !== i
    })
    const explain = root.querySelector('.iql-word-explain')
    if (explain) explain.textContent = prompts[i].answer
  }

  return (
    <details className="iql-wording">
      <summary>{t('A small change in wording', '質問のわずかな言い換え')}</summary>
      <p className="iql-word-context">
        {course === 'jobs'
          ? t(
              "Two urgent requests arrive at once. In the first two prompts, you've just described a real event; in the third, you're imagining it.",
              '急ぎの依頼が二つ同時に来ます。最初の二つは、すでに話した実際の出来事について。三つ目は仮定の場面についてです。',
            )
          : t(
              'A method fails a week before a research update. The first two questions refer to a real event you described; the third asks you to imagine it.',
              '研究報告の一週間前に手法がうまくいかなくなります。最初の二つは、話した実際の出来事について。三つ目は仮定の場面についてです。',
            )}
      </p>
      <div
        className="iql-word-controls"
        role="group"
        aria-label={t('Change question wording', '質問の表現を切り替える')}
      >
        {prompts.map((p, i) => (
          <button
            key={i}
            type="button"
            className="iql-word-choice"
            aria-pressed={i === 0}
            onClick={(e) => select(e, i)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="iql-word-stage" aria-live="polite">
        {prompts.map((p, i) => {
          const k = p.sentence.indexOf(p.focus)
          return (
            <p key={i} className="iql-word-state" lang="en" hidden={i !== 0}>
              {p.sentence.slice(0, k)}
              <mark>{p.focus}</mark>
              {p.sentence.slice(k + p.focus.length)}
            </p>
          )
        })}
      </div>
      <p className="iql-word-explain" role="status" aria-live="polite">
        {prompts[0].answer}
      </p>
    </details>
  )
}
