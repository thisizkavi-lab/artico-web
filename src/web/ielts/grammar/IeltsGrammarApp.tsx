import React, { useEffect, useState } from 'react'
import { useLanguage } from '../../Language'
import { IELTS_GRAMMAR_CHAPTERS, type IeltsGrammarChapter } from './ieltsGrammarData'
import './ielts-grammar.css'

const STORAGE_KEY = 'artico.ielts.grammar.done.v1'

const UI_COPY: Record<string, {
  backToGrammar: string
  backToChapters: string
  eyebrow: string
  title: string
  subtitle: string
  chaptersDone: (n: number, total: number) => string
  notesTab: string
  drillTab: string
  band6Label: string
  band8Label: string
  ruleLabel: string
  noteLabel: string
  examplesLabel: string
  drillIntro: string
  checkAnswer: string
  nextChapter: string
  completedBadge: string
  markComplete: string
  openEssential: string
}> = {
  en: {
    backToGrammar: 'Grammar',
    backToChapters: 'IELTS Grammar',
    eyebrow: 'Band 7.0 - 8.5 Grammar',
    title: 'IELTS Grammar',
    subtitle: 'Eight high-leverage grammatical structures mapped directly to official IELTS Writing and Speaking criteria.',
    chaptersDone: (n, total) => `${n} of ${total} chapters completed`,
    notesTab: 'Notes',
    drillTab: 'Practice drills',
    band6Label: 'Band 6 tendency',
    band8Label: 'Band 8 upgrade',
    ruleLabel: 'How it works',
    noteLabel: 'Note',
    examplesLabel: 'In exam context',
    drillIntro: 'Test your control on four exam-style items. Pick the cleanest Band 8 structure.',
    checkAnswer: 'Check',
    nextChapter: 'Next chapter',
    completedBadge: 'Completed',
    markComplete: 'Mark chapter complete',
    openEssential: 'Review Essential Grammar (175 chapters)',
  },
  ja: {
    backToGrammar: '文法',
    backToChapters: 'IELTS 文法',
    eyebrow: 'Band 7.0 - 8.5 文法',
    title: 'IELTS 文法',
    subtitle: 'IELTS Writing・Speaking の公式評価基準に直結する8つの重要文法構造を実践的に習得します。',
    chaptersDone: (n, total) => `${total}章中 ${n}章 完了`,
    notesTab: '解説ノート',
    drillTab: '実践ドリル',
    band6Label: 'Band 6 に多い表現',
    band8Label: 'Band 8 アップグレード',
    ruleLabel: 'ポイント',
    noteLabel: '注意',
    examplesLabel: '試験での実例',
    drillIntro: '4問の試験形式ドリルで定着を確認します。最も自然な Band 8 構造を選んでください。',
    checkAnswer: '確認',
    nextChapter: '次の章へ',
    completedBadge: '完了',
    markComplete: 'この章を完了にする',
    openEssential: '基礎文法 (175章) を見る',
  },
  ne: {
    backToGrammar: 'व्याकरण',
    backToChapters: 'IELTS व्याकरण',
    eyebrow: 'Band 7.0 - 8.5 व्याकरण',
    title: 'IELTS व्याकरण',
    subtitle: 'आधिकारिक IELTS Writing र Speaking मूल्याङ्कनसँग प्रत्यक्ष जोडिएका ८ प्रमुख व्याकरण संरचना।',
    chaptersDone: (n, total) => `${total} मध्ये ${n} अध्याय पूरा`,
    notesTab: 'नोटहरू',
    drillTab: 'अभ्यास प्रश्न',
    band6Label: 'Band 6 प्रवृत्ति',
    band8Label: 'Band 8 सुधार',
    ruleLabel: 'नियम कसरी काम गर्छ',
    noteLabel: 'नोट',
    examplesLabel: 'परीक्षा सन्दर्भमा',
    drillIntro: '४ परीक्षा-शैली प्रश्नहरूमा आफ्नो पकड जाँच्नुहोस् र सबैभन्दा सटीक Band 8 संरचना छान्नुहोस्।',
    checkAnswer: 'जाँच्नुहोस्',
    nextChapter: 'अर्को अध्याय',
    completedBadge: 'पूरा भयो',
    markComplete: 'अध्याय पूरा भएको चिन्ह लगाउनुहोस्',
    openEssential: 'आधारभूत व्याकरण (१७५ अध्याय) खोल्नुहोस्',
  },
  zh: {
    backToGrammar: '语法',
    backToChapters: 'IELTS 语法',
    eyebrow: 'Band 7.0 - 8.5 语法',
    title: 'IELTS 语法',
    subtitle: '紧扣官方 IELTS 写作与口语评分标准的 8 个高分核心语法结构。',
    chaptersDone: (n, total) => `已完成 ${n} / ${total} 章`,
    notesTab: '讲解笔记',
    drillTab: '实战练习',
    band6Label: 'Band 6 常见写法',
    band8Label: 'Band 8 升级表达',
    ruleLabel: '核心规则',
    noteLabel: '注意',
    examplesLabel: '考试真题语境',
    drillIntro: '通过 4 道仿真题检验掌握情况，选出最准确自然的 Band 8 结构。',
    checkAnswer: '检查',
    nextChapter: '下一章',
    completedBadge: '已完成',
    markComplete: '标记本章完成',
    openEssential: '查看核心基础语法 (175章)',
  },
  ko: {
    backToGrammar: '문법',
    backToChapters: 'IELTS 문법',
    eyebrow: 'Band 7.0 - 8.5 문법',
    title: 'IELTS 문법',
    subtitle: '공식 IELTS Writing·Speaking 채점 기준에 직결되는 8가지 고득점 핵심 문법 구조입니다.',
    chaptersDone: (n, total) => `${total}개 챕터 중 ${n}개 완료`,
    notesTab: '핵심 노트',
    drillTab: '실전 드릴',
    band6Label: 'Band 6 흔한 표현',
    band8Label: 'Band 8 업그레이드',
    ruleLabel: '핵심 원리',
    noteLabel: '노트',
    examplesLabel: '시험 실전 예문',
    drillIntro: '4개의 시험 유형 문제로 문법 정확도를 점검하세요. 가장 자연스러운 Band 8 구조를 고르세요.',
    checkAnswer: '확인',
    nextChapter: '다음 챕터',
    completedBadge: '완료됨',
    markComplete: '챕터 완료 표시',
    openEssential: '핵심 기초 문법 (175챕터) 보기',
  },
}

function loadDoneIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const arr = raw ? JSON.parse(raw) : []
    return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

function saveDoneIds(ids: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch {
    /* ignore blocked storage */
  }
}

function renderHighlighted(sentence: string, highlight: string) {
  if (!highlight) return sentence
  const idx = sentence.indexOf(highlight)
  if (idx < 0) return sentence
  return (
    <>
      {sentence.slice(0, idx)}
      <span className="ig-focus-mark">{highlight}</span>
      {sentence.slice(idx + highlight.length)}
    </>
  )
}

function parseActiveChapterFromHash(): string | null {
  if (typeof window === 'undefined') return null
  const hash = window.location.hash || ''
  const qIdx = hash.indexOf('?')
  if (qIdx < 0) return null
  const params = new URLSearchParams(hash.slice(qIdx + 1))
  const ch = params.get('ch')
  return ch && IELTS_GRAMMAR_CHAPTERS.some((c) => c.id === ch) ? ch : null
}

export default function IeltsGrammarApp({
  backHref,
  essentialHref,
}: {
  backHref: string
  essentialHref: string
}) {
  const { activeLanguage } = useLanguage()
  const ui = UI_COPY[activeLanguage] || UI_COPY.en
  const [doneIds, setDoneIds] = useState<string[]>(loadDoneIds)
  const [activeId, setActiveId] = useState<string | null>(parseActiveChapterFromHash)
  const [mode, setMode] = useState<'notes' | 'drill'>('notes')
  const [picks, setPicks] = useState<Record<string, number>>({})

  useEffect(() => {
    const onHash = () => setActiveId(parseActiveChapterFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const openChapter = (id: string | null) => {
    setActiveId(id)
    setMode('notes')
    setPicks({})
    if (typeof window !== 'undefined') {
      const base = '#/grammar?from=ielts&tab=exam'
      window.location.hash = id ? `${base}&ch=${id}` : base
      const vp = document.getElementById('aw-content')
      if (vp) vp.scrollTop = 0
      else window.scrollTo(0, 0)
    }
  }

  const toggleDone = (id: string) => {
    setDoneIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      saveDoneIds(next)
      return next
    })
  }

  const activeChapter: IeltsGrammarChapter | null = activeId
    ? IELTS_GRAMMAR_CHAPTERS.find((c) => c.id === activeId) || null
    : null

  if (!activeChapter) {
    return (
      <div className="ig-page">
        <a className="gm-origin-back" href={backHref}>
          <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12.5 5 7.5 10l5 5" />
          </svg>
          <span>{ui.backToGrammar}</span>
        </a>

        <header className="ig-head">
          <h1>{ui.title}</h1>
          <p>{ui.subtitle}</p>
          <span className="ig-progress-pill">{ui.chaptersDone(doneIds.length, IELTS_GRAMMAR_CHAPTERS.length)}</span>
        </header>

        <div className="ig-chapter-grid" role="list">
          {IELTS_GRAMMAR_CHAPTERS.map((ch) => {
            const done = doneIds.includes(ch.id)
            return (
              <button
                key={ch.id}
                type="button"
                role="listitem"
                className={`ig-chapter-card${done ? ' is-done' : ''}`}
                onClick={() => openChapter(ch.id)}
              >
                <div className="ig-card-top">
                  <span className="ig-code">{ch.code}</span>
                  <span className="ig-skill-tag">{ch.targetSkill}</span>
                </div>
                <h2>{ch.title}</h2>
                <p>{ch.summary}</p>
                <div className="ig-card-foot">
                  <span>{ch.drills.length} drills</span>
                  {done && <span className="ig-done-dot">{ui.completedBadge}</span>}
                </div>
              </button>
            )
          })}
        </div>

        <div className="ig-foot-link">
          <a href={essentialHref}>{ui.openEssential}</a>
        </div>
      </div>
    )
  }

  const chIdx = IELTS_GRAMMAR_CHAPTERS.findIndex((c) => c.id === activeChapter.id)
  const nextChapter = IELTS_GRAMMAR_CHAPTERS[chIdx + 1] || null
  const isDone = doneIds.includes(activeChapter.id)
  const drillScore = activeChapter.drills.filter((d) => picks[d.id] === d.answer).length
  const drillAnswered = activeChapter.drills.filter((d) => picks[d.id] !== undefined).length

  return (
    <div className="ig-page is-detail">
      <div className="ig-sticky-bar">
        <button type="button" className="ig-back-btn" onClick={() => openChapter(null)}>
          <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12.5 5 7.5 10l5 5" />
          </svg>
          <span>{ui.backToChapters}</span>
        </button>

        <div className="ig-mode-tabs" role="tablist" aria-label="Chapter view">
          <button type="button" role="tab" aria-selected={mode === 'notes'} onClick={() => setMode('notes')}>
            {ui.notesTab}
          </button>
          <button type="button" role="tab" aria-selected={mode === 'drill'} onClick={() => setMode('drill')}>
            {ui.drillTab} ({activeChapter.drills.length})
          </button>
        </div>
      </div>

      <header className="ig-detail-head">
        <span className="ig-code">{activeChapter.code} · {activeChapter.targetSkill}</span>
        <h1>{activeChapter.title}</h1>
        <p>{activeChapter.summary}</p>
      </header>

      {mode === 'notes' ? (
        <div className="ig-notes-stack">
          <section className="ig-card">
            <h2>{ui.ruleLabel}</h2>
            <p className="ig-rule-body">{activeChapter.rule}</p>

            <div className="ig-contrast-grid">
              <div className="ig-contrast-box is-b6">
                <span className="ig-contrast-label">{ui.band6Label}</span>
                <p>{activeChapter.band6}</p>
              </div>
              <div className="ig-contrast-box is-b8">
                <span className="ig-contrast-label">{ui.band8Label}</span>
                <p>{renderHighlighted(activeChapter.band8, activeChapter.band8Focus)}</p>
              </div>
            </div>

            <aside className="ig-note-box">
              <strong>{ui.noteLabel}:</strong> {activeChapter.note}
            </aside>
          </section>

          <section className="ig-card">
            <h2>{ui.examplesLabel}</h2>
            <div className="ig-example-list">
              {activeChapter.examples.map((ex, idx) => (
                <div key={idx} className="ig-example-item">
                  <span className="ig-ex-context">{ex.context}</span>
                  <p className="ig-ex-sentence">{renderHighlighted(ex.sentence, ex.highlight)}</p>
                  <p className="ig-ex-why">{ex.why}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="ig-actions-row">
            <button type="button" className="ig-btn-secondary" onClick={() => toggleDone(activeChapter.id)}>
              {isDone ? ui.completedBadge : ui.markComplete}
            </button>
            <button type="button" className="ig-btn-primary" onClick={() => setMode('drill')}>
              {ui.drillTab} ({activeChapter.drills.length})
            </button>
          </div>
        </div>
      ) : (
        <div className="ig-drill-stack">
          <p className="ig-drill-intro">
            {ui.drillIntro}
            {drillAnswered > 0 ? ` (${drillScore}/${activeChapter.drills.length} correct)` : ''}
          </p>

          {activeChapter.drills.map((d, dIdx) => {
            const chosen = picks[d.id]
            const answered = chosen !== undefined
            return (
              <section key={d.id} className="ig-card ig-drill-card">
                <p className="ig-drill-prompt">
                  <span className="ig-drill-num">{dIdx + 1}</span>
                  {d.prompt}
                </p>
                <div className="ig-drill-opts">
                  {d.options.map((opt, oIdx) => {
                    const isPicked = chosen === oIdx
                    const isRight = answered && oIdx === d.answer
                    const isWrong = answered && isPicked && oIdx !== d.answer
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        className={`ig-drill-opt${isRight ? ' is-right' : ''}${isWrong ? ' is-wrong' : ''}`}
                        disabled={answered}
                        onClick={() => {
                          setPicks((prev) => ({ ...prev, [d.id]: oIdx }))
                          if (drillAnswered + 1 >= activeChapter.drills.length && !isDone) {
                            toggleDone(activeChapter.id)
                          }
                        }}
                      >
                        <span className="ig-opt-letter">{'ABC'[oIdx]}</span>
                        <span>{opt}</span>
                      </button>
                    )
                  })}
                </div>
                {answered && (
                  <p className={`ig-drill-fb ${chosen === d.answer ? 'is-right' : 'is-wrong'}`}>
                    {d.explanation}
                  </p>
                )}
              </section>
            )
          })}

          <div className="ig-actions-row">
            <button type="button" className="ig-btn-secondary" onClick={() => setMode('notes')}>
              {ui.notesTab}
            </button>
            {nextChapter ? (
              <button type="button" className="ig-btn-primary" onClick={() => openChapter(nextChapter.id)}>
                {ui.nextChapter}: {nextChapter.code} {nextChapter.title}
              </button>
            ) : (
              <button type="button" className="ig-btn-primary" onClick={() => openChapter(null)}>
                {ui.backToChapters}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
