// Shared course outline view (Job Interviews & Admissions & Scholarships).
// Ten expandable headings, no counts or subtitles on collapsed rows.

import Glyph from '../Glyph'
import { InterviewCardArt } from './interviewsArtwork'
import { interviewsHref } from './interviewsNavigation'
import { articoUnifiedModules } from './unifiedCurriculum'
import { articoQuestionLenses } from './interviewQuestionLensData'
import {
  InterviewContributionLab,
  InterviewFormatGuide,
  InterviewFundingCase,
  InterviewQuestionLens,
} from './InterviewQuestionLens'

const REHEARSAL_SEQUENCES = {
  job: [
    { family: '0', question: 'Tell me about yourself.' },
    { family: '1', question: 'What made you apply for this role?' },
    { family: '2', question: 'Walk me through something you helped improve.' },
    { family: '4', question: 'What would you do if two people asked you for urgent help at once?' },
    { family: '7', question: 'What would you do if a customer was about to see a mistake in a report?' },
    { family: '8', question: 'What would you like to take on in the next year?' },
  ],
  phd: [
    { family: '0', question: 'What brought you to this research area?' },
    { family: '1', question: 'Why this group rather than a different lab?' },
    { family: '2', question: 'Tell me about a project in which you made a research decision.' },
    { family: '5', question: 'Two explanations fit the same observation. How would you choose between them?' },
    { family: '6', question: 'Where do you still need supervision?' },
    { family: '8', question: 'What question would you like to work on over the next few years?' },
  ],
  award: [
    { family: '0', question: 'Tell us about yourself.' },
    { family: '1', question: 'Why did you apply for this award?' },
    { family: '2', question: 'Tell us about something you have done for your community.' },
    { family: '4', question: 'An exam and a required scholarship event overlap. What do you do?' },
    { family: '8', question: 'What would you like to do after your studies?' },
    { family: '9', question: 'What are your funding needs and other commitments?' },
  ],
  taught: [
    { family: '0', question: 'Tell us about yourself.' },
    { family: '6', question: 'What has been difficult for you as a student?' },
    { family: '5', question: 'Explain a difficult idea from your field to someone new to it.' },
    { family: '8', question: 'What would you like to do after your studies?' },
  ],
}

export default function UnifiedCourseView({ group, ja, title, focusRef, back }) {
  const t = (en, jp) => (ja ? jp : en)
  const loc = (v) => (ja ? v.ja : v.en)
  const mods = articoUnifiedModules
    .filter((x) => x.course === group)
    .sort((a, b) => a.number - b.number)

  const progressKey = `artico.interviews.last-open-module.v1.${group}`
  let last = 0
  if (typeof window !== 'undefined') {
    try {
      const n = Number(window.localStorage.getItem(progressKey))
      if (mods.some((m) => m.number === n)) last = n
    } catch {
      // Ignore blocked storage.
    }
  }

  const caption = (n) => {
    const targetMod = mods.find((m) => m.number === n) ?? mods[0]
    return n
      ? t(`Continue: ${loc(targetMod.title)}`, `続き：${loc(targetMod.title)}`)
      : t(`Start: ${loc(mods[0].title)}`, `始める：${loc(mods[0].title)}`)
  }

  const moduleId = (n) => `uc-${group}-module-${n}`

  const resume = (ev) => {
    const target = Number(ev.currentTarget.dataset.ucLast) || mods[0]?.number
    const detail = target ? document.getElementById(moduleId(target)) : null
    if (!detail) return
    detail.open = true
    const summary = detail.querySelector('summary')
    summary?.focus({ preventScroll: true })
    detail.scrollIntoView({ block: 'start', behavior: 'instant' })
  }

  const remember = (ev, n) => {
    const d = ev.currentTarget
    if (!d.open) return
    const c = d.closest('.uc-course')
    if (!c) return
    c.querySelectorAll('details.uc-module[open]').forEach((other) => {
      if (other !== d) other.open = false
    })
    const btn = c.querySelector('[data-uc-last]')
    const label = btn?.querySelector('.uc-start-label')
    if (btn) btn.dataset.ucLast = String(n)
    if (label) label.textContent = caption(n)
    try {
      window.localStorage.setItem(progressKey, String(n))
    } catch {
      // Ignore blocked storage.
    }
  }

  const intro =
    group === 'jobs'
      ? t(
          'Introduce yourself, explain a decision, and handle the next question. Bring an example from your own work, studies, or everyday life.',
          '自己紹介から、判断の理由、その先の質問まで。仕事や学業、日常の経験を使って練習します。',
        )
      : t(
          'Explain what you want to learn, show how you think, and make a case for support. Use the interview you’re actually preparing for.',
          '学びたいこと、考え方、支援で実現したいことを伝えましょう。自分が受ける面接に合わせて練習します。',
        )
  const subhead = group === 'jobs' ? t('For any role', '職種を問わず') : t('Study, research & funding', '進学・研究・奨学金')
  const defaultTrack = group === 'jobs' ? 'job' : 'phd'
  const picker = interviewsHref('questions', defaultTrack)
  const returnKey = `artico.interviews.sequence-return.${group}`

  const sequenceList = (track) => (
    <ol className="uc-rounds">
      {REHEARSAL_SEQUENCES[track].map((item, i) => {
        const rid = `${track}-${item.family}`
        return (
          <li key={rid}>
            <a
              href={interviewsHref('studio', track === 'taught' ? 'award' : track, item.family)}
              data-uc-round={rid}
              onClick={() => {
                try {
                  window.sessionStorage.setItem(returnKey, JSON.stringify({ rid, time: Date.now() }))
                } catch {
                  // Ignore blocked storage.
                }
              }}
            >
              <span className="uc-round-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span lang="en">{item.question}</span>
              <Glyph name="arrow" size={16} />
            </a>
          </li>
        )
      })}
    </ol>
  )

  const rehearsalSequence = () => (
    <section className="uc-sequence" aria-label={t('Rehearsal sequence', '通し練習の順番')}>
      <h3>{t('Rehearsal sequence', '通し練習の順番')}</h3>
      <p>
        {t(
          'Open each question in the Studio, then come back here for the next one.',
          '各質問をスタジオで練習したら、ここに戻って次の質問に進みましょう。',
        )}
      </p>
      {group === 'academia' && <h4>{t('Research admission', '研究課程の入試')}</h4>}
      {sequenceList(group === 'jobs' ? 'job' : 'phd')}
      {group === 'academia' && (
        <details className="uc-extras uc-sequence-extra" data-uc-situation="taught">
          <summary>{t('Taught programme admission', '授業を中心とした課程の入試')}</summary>
          {sequenceList('taught')}
        </details>
      )}
      {group === 'academia' && (
        <details className="uc-extras uc-sequence-extra" data-uc-situation="funding">
          <summary>{t('Practising for a scholarship?', '奨学金の面接を練習する')}</summary>
          {sequenceList('award')}
        </details>
      )}
      <p className="uc-round-close">
        {t(
          'To finish, ask one question whose answer would help you decide.',
          '最後は、自分が判断するために知りたいことを一つ質問してみましょう。',
        )}
      </p>
    </section>
  )

  const restoreRound = (node) => {
    if (!node || typeof window === 'undefined') return
    let target = ''
    try {
      const value = window.sessionStorage.getItem(returnKey)
      if (!value) return
      window.sessionStorage.removeItem(returnKey)
      const saved = JSON.parse(value)
      if (typeof saved.rid !== 'string' || typeof saved.time !== 'number' || Date.now() - saved.time > 4 * 60 * 60 * 1000) {
        return
      }
      target = saved.rid
    } catch {
      return
    }
    const anchor = Array.from(node.querySelectorAll('[data-uc-round]')).find((v) => v.dataset.ucRound === target)
    if (!anchor) return
    for (let parent = anchor.parentElement; parent && parent !== node; parent = parent.parentElement) {
      if (parent instanceof HTMLDetailsElement) parent.open = true
    }
    window.requestAnimationFrame(() => {
      if (!anchor.isConnected) return
      anchor.focus({ preventScroll: true })
      anchor.scrollIntoView({ block: 'center', behavior: 'instant' })
    })
  }

  const situationLabel = (kind) =>
    kind === 'admission'
      ? t('Programme admission', '進学')
      : kind === 'research'
        ? t('Research admission', '研究課程')
        : t('Scholarship or fellowship', '奨学金・フェローシップ')

  return (
    <section
      key={group}
      className="uc-course"
      data-course={group}
      aria-labelledby="iar-group-title"
      ref={restoreRound}
    >
      {back}
      <div className="uc-head">
        <div className="uc-intro">
          <p className="uc-kicker">{subhead}</p>
          <h1 id="iar-group-title" tabIndex={-1} ref={focusRef}>
            {title}
          </h1>
          <p className="uc-lede">{intro}</p>
          <div className="uc-actions">
            <button type="button" className="uc-start" data-uc-last={String(last)} onClick={resume}>
              <span className="uc-start-label">{caption(last)}</span>
              <Glyph name="arrow" size={17} />
            </button>
            <a className="uc-find" href={picker}>
              <Glyph name="search" size={16} />
              {t('Find a question', '質問を探す')}
            </a>
          </div>
        </div>
        <div className="uc-art" aria-hidden="true">
          <InterviewCardArt artKey={group} />
        </div>
      </div>
      <div className="uc-outline-head">
        <h2>{t('Course outline', 'コースの内容')}</h2>
      </div>
      <ol className="uc-list">
        {mods.map((m) => {
          const p = m.practice
          const guidedHref = interviewsHref('practice', p.pathway, p.family)
          const buildHref = interviewsHref('practice', p.pathway, p.family, 'builder')
          const alternate = (m.situations ?? []).filter(
            (v) => v.pathway !== p.pathway || v.family !== p.family || v.question !== p.question,
          )
          const lens = articoQuestionLenses.find((x) => x.course === m.course && x.module === m.number)

          return (
            <li key={`${group}-${m.number}`}>
              <details
                id={moduleId(m.number)}
                className="uc-module"
                name={`uc-accordion-${group}`}
                onToggle={(e) => remember(e, m.number)}
              >
                <summary className="uc-summary">
                  <span className="uc-num" aria-hidden="true">
                    {String(m.number).padStart(2, '0')}
                  </span>
                  <span className="uc-summary-main">
                    <span className="uc-summary-title">{loc(m.title)}</span>
                  </span>
                  <span className="uc-plus" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </summary>
                <div className="uc-module-body">
                  <ul className="uc-points">
                    {m.points.map((v, i) => (
                      <li key={i}>{loc(v)}</li>
                    ))}
                  </ul>
                  {m.number === 1 && <InterviewFormatGuide group={group} ja={ja} />}
                  {lens && <InterviewQuestionLens lens={lens} ja={ja} />}
                  {m.number === 4 ? (
                    <InterviewContributionLab group={group} ja={ja} />
                  ) : (
                    <section className="uc-example" aria-label={t('Worked example', '回答例')}>
                      <p className="uc-example-overline">{t('Worked example', '回答例')}</p>
                      <p className="uc-example-scene">{loc(m.example.scenario)}</p>
                      <div className="uc-pair">
                        <div className="uc-pass">
                          <small>{t('First attempt', '最初の回答')}</small>
                          <p lang="en">{m.example.weak.en}</p>
                        </div>
                        <div className="uc-pass uc-pass-better">
                          <small>{t('One way to improve it', '一つの工夫')}</small>
                          <p lang="en">{m.example.strong.en}</p>
                        </div>
                      </div>
                      {ja && (
                        <details className="uc-translation">
                          <summary>日本語の意味</summary>
                          <p>
                            <b>最初：</b>
                            {m.example.weak.ja}
                          </p>
                          <p>
                            <b>工夫した例：</b>
                            {m.example.strong.ja}
                          </p>
                        </details>
                      )}
                      <p className="uc-notice">
                        <b>{t('Notice this: ', 'ここに注目：')}</b>
                        {loc(m.example.notice)}
                      </p>
                    </section>
                  )}
                  {m.course === 'academia' && m.number === 3 && <InterviewFundingCase ja={ja} />}
                  <section className="uc-practice" aria-label={t('Practise the question', '質問を練習する')}>
                    <p className="uc-practice-label">
                      {t('Try it with your own experience', '自分の経験で試す')}
                    </p>
                    <p className="uc-question" lang="en">{p.question}</p>
                    <div className="uc-practice-links">
                      <a href={buildHref} className="uc-build">
                        {t('Build my answer', '回答を作る')}
                        <Glyph name="arrow" size={16} />
                      </a>
                      <a href={guidedHref} className="uc-guided">
                        {t('Guided practice', 'ガイド付き練習')}
                      </a>
                    </div>
                  </section>
                  {m.number === 10 && rehearsalSequence()}
                  {alternate.length > 0 && (
                    <details className="uc-extras">
                      <summary>{t('Other situations', 'ほかの場面')}</summary>
                      <ul>
                        {alternate.map((v) => (
                          <li key={v.kind + v.pathway + v.family}>
                            <a href={interviewsHref('practice', v.pathway, v.family, 'builder')}>
                              <small>{situationLabel(v.kind)}</small>
                              <span lang="en">{v.question}</span>
                              <Glyph name="arrow" size={15} />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              </details>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
