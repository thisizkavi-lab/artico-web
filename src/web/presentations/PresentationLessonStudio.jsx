import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import { PRESENTATION_LESSONS, PRESENTATION_MODULES, getPresentationModule } from './curriculum/index.js'
import YouTubeSegmentPlayer from './YouTubeSegmentPlayer.jsx'
import {
  EquationAndTableStudio,
  ProgressiveBuildCanvas,
  SlideComparisonDeck,
} from './VisualSlideStudio.jsx'

const ROOT = '#/application/presentations'
const pathFor = (id, mode = 'study') => `${ROOT}/${id}/${mode}`
const noteKey = (id) => `application-presentations-note-${id}`
const doneKey = (id) => `application-presentations-done-${id}`

function sanitizeForSpeech(text = '') {
  return String(text)
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/\*\*/g, '')
    .replace(/[↘↗→←]/g, ' ')
    .replace(/\s*\/\/?\s*/g, ', ')
    .replace(/\b[a-zA-Z]+(?:-[A-Z]{2,}(?:-[a-zA-Z]+)*)+\b/g, (token) => token.replace(/-/g, '').toLowerCase())
    .replace(/,\s*,+/g, ',')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

function speakText(text, onEnd) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false
  const cleaned = sanitizeForSpeech(text)
  if (!cleaned) return false
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(cleaned)
  u.lang = 'en-US'
  u.rate = 0.93
  const voices = window.speechSynthesis.getVoices?.() || []
  const usVoice = voices.find((v) => /en[-_]US/i.test(v.lang))
  if (usVoice) u.voice = usVoice
  if (onEnd) {
    u.onend = onEnd
    u.onerror = onEnd
  }
  window.speechSynthesis.speak(u)
  return true
}

function stopSpeak() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}

function AudioBtn({ text, isJa, label, primary = false }) {
  const [playing, setPlaying] = useState(false)
  const mountedRef = useRef(true)
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window
  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      stopSpeak()
    }
  }, [])
  const onClick = () => {
    if (!canSpeak) return
    if (playing) {
      stopSpeak()
      setPlaying(false)
      return
    }
    const ok = speakText(text, () => {
      if (mountedRef.current) setPlaying(false)
    })
    if (ok) setPlaying(true)
  }
  return (
    <button
      type="button"
      className={`pr2-btn pr2-btn-sm ${primary || playing ? 'pr2-btn-primary' : 'pr2-btn-soft'}`}
      onClick={onClick}
      disabled={!canSpeak}
      aria-pressed={playing}
    >
      {playing ? (isJa ? '■ 停止' : '■ Stop') : label || (isJa ? '▶ 英語音声' : '▶ Listen')}
    </button>
  )
}

function renderMarkedProsody(markedText = '') {
  const tokens = String(markedText).split(/(\*\*[^*]+\*\*|\[[^\]]+\]|\/\/?)/g)
  return tokens.map((tok, i) => {
    if (!tok) return null
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return (
        <strong
          key={i}
          style={{
            color: 'var(--p-brand-deep)',
            background: 'var(--p-brand-soft)',
            padding: '0.05rem 0.32rem',
            borderRadius: '5px',
          }}
        >
          {tok.slice(2, -2)}
        </strong>
      )
    }
    if (tok.startsWith('[') && tok.endsWith(']')) {
      return (
        <span key={i} className="pr2-pause-chip">
          {tok.slice(1, -1)}
        </span>
      )
    }
    if (tok === '/' || tok === '//') {
      return (
        <span key={i} className="pr2-slash" aria-hidden="true">
          {tok}
        </span>
      )
    }
    return <span key={i}>{tok}</span>
  })
}

function SavedNoteField({ learning, update, responseKey, label, placeholder, rows = 5 }) {
  const value = learning?.responses?.[responseKey] || ''
  return (
    <div className="pr2-field">
      <label htmlFor={`pr2-field-${responseKey}`}>{label}</label>
      <textarea
        id={`pr2-field-${responseKey}`}
        className="pr2-textarea"
        rows={rows}
        maxLength={4900}
        value={value}
        placeholder={placeholder}
        onChange={(e) => {
          const nextVal = e.target.value.slice(0, 4900)
          update((prev) => ({
            ...prev,
            responses: { ...(prev.responses || {}), [responseKey]: nextVal },
          }))
        }}
      />
    </div>
  )
}

function HalfLifeStudio({ learning, update, isJa }) {
  const durations = [60, 30, 15, 8]
  const [roundIdx, setRoundIdx] = useState(0)
  const [seconds, setSeconds] = useState(60)
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!running) return undefined
    const timer = window.setInterval(() => {
      setSeconds((prev) => Math.max(0, prev - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running])

  useEffect(() => {
    if (!running || seconds !== 0) return
    if (roundIdx < durations.length - 1) {
      const nextRound = roundIdx + 1
      setRoundIdx(nextRound)
      setSeconds(durations[nextRound])
    } else {
      setRunning(false)
      setDone(true)
    }
  }, [running, seconds, roundIdx])

  const reset = () => {
    setRunning(false)
    setRoundIdx(0)
    setSeconds(60)
    setDone(false)
  }

  return (
    <section className="pr2-panel">
      <p className="pr2-kicker">{isJa ? '実践演習 · Half-Life Your Message' : 'Message Discovery Studio · Half-Life Your Message'}</p>
      <h3 className="pr2-panel-title" style={{ marginBottom: '0.35rem' }}>
        {isJa ? '60秒 → 30秒 → 15秒 → 8秒 連続圧縮トレーニング' : 'Speak the Same Idea in 60, 30, 15, and 8 Seconds'}
      </h3>
      <p className="pr2-panel-sub" style={{ marginBottom: '1rem' }}>
        {isJa
          ? '早口にするのではなく、削れない核だけを残します。終了後に必ず「科学的な限定条件・前提」を復元し、単なるスローガン化を防ぎます。'
          : 'Do not talk faster; cut secondary details so the real core emerges. Afterward, restore any essential scientific or operational qualifications so brevity never becomes distortion.'}
      </p>

      <SavedNoteField
        learning={learning}
        update={update}
        responseKey="application-presentations-half-life-brainstorm"
        label={isJa ? '事前の自由連想メモ (任意)' : 'Quick unfiltered brainstorm (optional)'}
        placeholder="Jot down rough ideas before starting the timer..."
        rows={2}
      />

      <div className="pr2-timer-box" style={{ marginBottom: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.75rem', letterSpacing: '0.07em', textTransform: 'uppercase', opacity: 0.85 }}>
            {isJa ? `ラウンド ${roundIdx + 1} / 4 · ${durations[roundIdx]}秒` : `Round ${roundIdx + 1} of 4 · ${durations[roundIdx]}s`}
          </div>
          <div className="pr2-clock" style={{ marginTop: '0.3rem' }}>
            00:{String(seconds).padStart(2, '0')}
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
          {!running && !done && (
            <button type="button" className="pr2-btn pr2-btn-primary" onClick={() => setRunning(true)}>
              {roundIdx === 0 && seconds === 60
                ? isJa ? '60秒ラウンド開始' : 'Start 60-Second Round'
                : isJa ? '再開' : `Resume ${durations[roundIdx]}s Round`}
            </button>
          )}
          {running && (
            <button type="button" className="pr2-btn" onClick={() => setRunning(false)}>
              {isJa ? '一時停止' : 'Pause'}
            </button>
          )}
          {done && (
            <span className="pr2-tag">{isJa ? '全4ラウンド完了' : 'All 4 Rounds Complete'}</span>
          )}
          <button type="button" className="pr2-btn" onClick={reset}>
            {isJa ? 'リセット' : 'Reset'}
          </button>
        </div>
      </div>

      <div className="pr2-grid-2">
        {durations.map((dur) => (
          <SavedNoteField
            key={dur}
            learning={learning}
            update={update}
            responseKey={`application-presentations-half-life-${dur}`}
            label={isJa ? `${dur}秒バージョンで残った要素` : `${dur}-second version`}
            placeholder={`Note what survived the ${dur}-second pass...`}
            rows={3}
          />
        ))}
      </div>
    </section>
  )
}

function InteractiveSurface({ lesson, learning, update, isJa }) {
  const data = lesson.study?.interactiveData || {}
  const [idx, setIdx] = useState(0)
  const [subIdx, setSubIdx] = useState(0)
  const [revealed, setRevealed] = useState({})

  switch (lesson.kind) {
    case 'cognition-lab': {
      const myths = data.myths || []
      if (!myths.length) return null
      return (
        <section className="pr2-panel">
          <p className="pr2-kicker">{isJa ? '科学的根拠チェック' : 'Evidence Check · Myth vs. Cognitive Science'}</p>
          <h3 className="pr2-panel-title">
            {isJa ? '広く流布している発表の俗説を検証する' : 'Inspect Popular Presentation Myths Before Accepting Them'}
          </h3>
          <div className="pr2-hairline-grid">
            {myths.map((m, i) => {
              const open = Boolean(revealed[i])
              return (
                <div key={i} className="pr2-hairline-cell">
                  <p style={{ margin: '0 0 0.55rem', fontWeight: 680, color: 'var(--p-heading)', fontSize: '0.95rem' }}>
                    "{m.myth}"
                  </p>
                  <button
                    type="button"
                    className={`pr2-btn pr2-btn-sm ${open ? 'pr2-btn-soft' : ''}`}
                    onClick={() => setRevealed((prev) => ({ ...prev, [i]: !prev[i] }))}
                    aria-expanded={open}
                  >
                    {open ? (isJa ? '解説を閉じる' : 'Hide Evidence') : isJa ? '実証研究を確認' : 'Check Empirical Evidence'}
                  </button>
                  {open && (
                    <div className="pr2-note" style={{ marginTop: '0.65rem' }}>
                      <strong className="pr2-note-title">{m.verdict}</strong>
                      <p style={{ margin: '0 0 0.4rem', fontSize: '0.87rem', lineHeight: 1.56, color: 'var(--p-body)' }}>
                        {isJa && m.jaEvidence ? m.jaEvidence : m.evidence}
                      </p>
                      <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 620, color: 'var(--p-brand-deep)' }}>
                        {m.talkImplication}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      )
    }

    case 'audience-lab': {
      const auds = data.fiveAudiences || []
      const item = auds[idx] || auds[0]
      if (!item) return null
      return (
        <section className="pr2-panel">
          <p className="pr2-kicker">{isJa ? '聴衆適応スタジオ' : 'Audience Adaptation · One Idea, Five Rooms'}</p>
          <h3 className="pr2-panel-title" style={{ marginBottom: '0.75rem' }}>
            {isJa ? '同じ科学的知見が聴衆によってどう変わるかを見る' : 'Watch How Evidence Framing Shifts Across Five Rooms'}
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
            {auds.map((a, i) => (
              <button
                key={a.audience}
                type="button"
                className={`pr2-pill ${i === idx ? 'is-active' : ''}`}
                onClick={() => setIdx(i)}
              >
                {isJa && a.jaAudience ? a.jaAudience : a.audience}
              </button>
            ))}
          </div>
          <div className="pr2-compare-box is-strong">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span className="pr2-compare-label" style={{ margin: 0 }}>{isJa ? '自然な口頭説明' : 'Natural Spoken Framing'}</span>
              <AudioBtn text={item.spoken} isJa={isJa} primary />
            </div>
            <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.65 }}>"{item.spoken}"</p>
          </div>
          <div className="pr2-hairline-grid">
            <div className="pr2-hairline-cell">
              <strong style={{ display: 'block', fontSize: '0.81rem', color: 'var(--p-heading)', marginBottom: '0.22rem' }}>
                {isJa ? '変えたポイント' : 'What Changed'}
              </strong>
              <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--p-body)' }}>
                {isJa && item.jaWhatChanged ? item.jaWhatChanged : item.whatChanged}
              </p>
            </div>
            <div className="pr2-hairline-cell">
              <strong style={{ display: 'block', fontSize: '0.81rem', color: 'var(--p-brand-deep)', marginBottom: '0.22rem' }}>
                {isJa ? '信頼を築く動き' : 'Epistemic Trust Move'}
              </strong>
              <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--p-body)' }}>{item.trustMove}</p>
            </div>
          </div>
        </section>
      )
    }

    case 'halflife-lab': {
      const exs = data.distillationExamples || []
      const ex = exs[idx] || exs[0]
      return (
        <div className="pr2-stack">
          {ex && (
            <section className="pr2-panel">
              <p className="pr2-kicker">{isJa ? '二段階メッセージ精製' : 'Two-Step Message Distillation & Qualification'}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.95rem' }}>
                {exs.map((e, i) => (
                  <button key={e.field} type="button" className={`pr2-pill ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
                    {e.field}
                  </button>
                ))}
              </div>
              <div className="pr2-grid-2" style={{ marginBottom: '0.8rem' }}>
                <div className="pr2-compare-box is-mid">
                  <span className="pr2-compare-label">Topic vs. Goal</span>
                  <p style={{ margin: '0 0 0.25rem', fontSize: '0.89rem' }}><strong>Topic:</strong> {ex.topic}</p>
                  <p style={{ margin: 0, fontSize: '0.89rem' }}><strong>Goal:</strong> {ex.goal}</p>
                </div>
                <div className="pr2-compare-box is-weak">
                  <span className="pr2-compare-label">
                    {isJa ? '8秒圧縮直後 (粗い核)' : 'Raw 8-Second Core (Needs Qualification)'}
                  </span>
                  <p style={{ margin: 0, fontSize: '0.89rem' }}>"{ex.rough8s}"</p>
                </div>
              </div>
              <div className="pr2-compare-box is-strong">
                <span className="pr2-compare-label">
                  {isJa ? '限定条件を復元した最終メッセージ + So What' : 'Qualified Final Core Message + So What'}
                </span>
                <p style={{ margin: '0 0 0.35rem', fontSize: '0.93rem', fontWeight: 620 }}>"{ex.qualifiedFinal}"</p>
                <p style={{ margin: 0, fontSize: '0.87rem', color: 'var(--p-ink-soft)' }}><strong>So what:</strong> {ex.soWhat}</p>
              </div>
            </section>
          )}
          <HalfLifeStudio learning={learning} update={update} isJa={isJa} />
        </div>
      )
    }

    case 'structure-lab': {
      const structs = data.structures || []
      const st = structs[idx] || structs[0]
      const abt = data.abtTransform
      return (
        <section className="pr2-panel">
          {st && (
            <>
              <p className="pr2-kicker">{isJa ? '構造アーキテクチャ選択' : 'Choose the Architecture for the Job'}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.95rem' }}>
                {structs.map((s, i) => (
                  <button key={s.id || s.name} type="button" className={`pr2-pill ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
                    {s.name}
                  </button>
                ))}
              </div>
              <div className="pr2-hairline-grid" style={{ marginTop: 0, borderTop: 0 }}>
                <div className="pr2-hairline-cell" style={{ paddingTop: 0 }}>
                  <strong style={{ display: 'block', fontSize: '0.81rem', color: 'var(--p-brand-deep)', marginBottom: '0.2rem' }}>
                    {isJa ? '最適な場面' : 'Best For'}
                  </strong>
                  <p style={{ margin: '0 0 0.6rem', fontSize: '0.89rem' }}>{st.bestFor}</p>
                  <strong style={{ display: 'block', fontSize: '0.81rem', color: 'var(--p-neg)', marginBottom: '0.2rem' }}>
                    {isJa ? '避けるべき場面' : 'Avoid When'}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.89rem' }}>{st.avoidWhen}</p>
                </div>
                <div className="pr2-hairline-cell" style={{ paddingTop: 0 }}>
                  <strong style={{ display: 'block', fontSize: '0.81rem', color: 'var(--p-heading)', marginBottom: '0.35rem' }}>
                    {isJa ? '論理の骨格' : 'Structural Skeleton'}
                  </strong>
                  <ol style={{ margin: 0, paddingLeft: '1.15rem', display: 'grid', gap: '0.24rem', fontSize: '0.88rem' }}>
                    {(st.skeleton || []).map((step, i) => <li key={i}>{step}</li>)}
                  </ol>
                </div>
              </div>
              {st.exampleOpening && (
                <div className="pr2-compare-box is-strong" style={{ marginTop: '0.95rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                    <span className="pr2-compare-label" style={{ margin: 0 }}>{isJa ? '実演フレーズ例' : 'Spoken Model'}</span>
                    <AudioBtn text={st.exampleOpening} isJa={isJa} primary />
                  </div>
                  <p style={{ margin: 0, fontSize: '0.91rem' }}>"{st.exampleOpening}"</p>
                </div>
              )}
            </>
          )}
          {abt && (
            <>
              <hr className="pr2-divider" />
              <strong style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.94rem', color: 'var(--p-heading)' }}>
                {isJa ? 'AAA (事実羅列) から ABT (因果の緊張) への変換' : 'AAA Exposition vs. ABT Causal Narrative Makeover'}
              </strong>
              <div className="pr2-grid-2">
                <div className="pr2-compare-box is-weak">
                  <span className="pr2-compare-label">AAA (And, And, And)</span>
                  <p style={{ margin: 0, fontSize: '0.89rem' }}>"{abt.aaa}"</p>
                </div>
                <div className="pr2-compare-box is-strong">
                  <span className="pr2-compare-label">ABT (And, But, Therefore)</span>
                  <p style={{ margin: 0, fontSize: '0.89rem' }}>"{abt.abt}"</p>
                </div>
              </div>
            </>
          )}
        </section>
      )
    }

    case 'opening-lab': {
      const items = data.openingContrasts || []
      const cur = items[idx] || items[0]
      if (!cur) return null
      return (
        <section className="pr2-panel">
          <p className="pr2-kicker">{isJa ? '冒頭60秒ビフォー・アフター' : 'First 60 Seconds Makeover Studio'}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.95rem' }}>
            {items.map((o, i) => (
              <button key={o.field} type="button" className={`pr2-pill ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
                {o.field}
              </button>
            ))}
          </div>
          <div className="pr2-grid-2" style={{ marginBottom: '0.7rem' }}>
            <div className="pr2-compare-box is-weak">
              <span className="pr2-compare-label">
                {isJa ? '弱い冒頭 (背景の羅列 / 唐突な雑談)' : 'Weak Opening (Textbook Dump / Cold Filler)'}
              </span>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>"{cur.weakJokeOrDump}"</p>
            </div>
            <div className="pr2-compare-box is-strong">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                <span className="pr2-compare-label" style={{ margin: 0 }}>
                  {isJa ? 'Empowerment Promise + 全体地図' : 'Empowerment Promise + Roadmap'}
                </span>
                <AudioBtn text={`${cur.strongEmpowerment} ${cur.roadmapSentence}`} isJa={isJa} primary />
              </div>
              <p style={{ margin: '0 0 0.4rem', fontSize: '0.91rem' }}>"{cur.strongEmpowerment}"</p>
              <p style={{ margin: 0, fontSize: '0.87rem', color: 'var(--p-heading)' }}><strong>Roadmap:</strong> "{cur.roadmapSentence}"</p>
            </div>
          </div>
          <p style={{ margin: 0, fontSize: '0.87rem', color: 'var(--p-ink-soft)' }}>{cur.why}</p>
        </section>
      )
    }

    case 'transition-lab': {
      const landmarks = data.landmarks || []
      const lm = landmarks[idx] || landmarks[0]
      if (!lm) return null
      return (
        <section className="pr2-panel">
          <p className="pr2-kicker">{isJa ? 'トランジション・結びスタジオ' : 'Verbal Punctuation, Fences & Closing Studio'}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.95rem' }}>
            {landmarks.map((l, i) => (
              <button key={l.name} type="button" className={`pr2-pill ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
                {isJa && l.jaName ? l.jaName : l.name}
              </button>
            ))}
          </div>
          <div className="pr2-grid-2">
            <div className="pr2-compare-box is-weak">
              <span className="pr2-compare-label">{isJa ? 'よくある弱い習慣' : 'Common Weak Habit'}</span>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>"{lm.weakHabit}"</p>
            </div>
            <div className="pr2-compare-box is-strong">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                <span className="pr2-compare-label" style={{ margin: 0 }}>{isJa ? '明確な口頭シグナル' : 'Deliberate Spoken Move'}</span>
                <AudioBtn text={lm.strongSpoken} isJa={isJa} primary />
              </div>
              <p style={{ margin: 0, fontSize: '0.91rem' }}>"{lm.strongSpoken}"</p>
            </div>
          </div>
          <p style={{ margin: '0.65rem 0 0', fontSize: '0.87rem', color: 'var(--p-ink-soft)' }}>{lm.why}</p>
        </section>
      )
    }

    case 'slide-studio': {
      return (
        <div className="pr2-stack">
          {lesson.slideIds?.length > 0 && <SlideComparisonDeck slideIds={lesson.slideIds} />}
          {data.headlineConversions?.length > 0 && (
            <section className="pr2-panel">
              <h3 className="pr2-panel-title" style={{ marginBottom: '0.7rem' }}>
                {isJa ? '項目見出し → 主張文ヘッドライン変換事例 (5分野)' : 'Topic Label to Assertion Headline Conversions (5 Technical Fields)'}
              </h3>
              <div className="pr2-table-wrap">
                <table className="pr2-table">
                  <thead>
                    <tr>
                      <th>{isJa ? '分野' : 'Field'}</th>
                      <th>{isJa ? '項目ラベル (弱)' : 'Topic Phrase (Weak)'}</th>
                      <th>{isJa ? '主張ヘッドライン (強)' : 'Assertion Headline (Strong)'}</th>
                      <th>{isJa ? '必要な視覚証拠' : 'Visual Evidence Paired'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.headlineConversions.map((row) => (
                      <tr key={row.field}>
                        <td><strong>{row.field}</strong></td>
                        <td style={{ color: 'var(--p-neg)' }}>{row.topicTitle}</td>
                        <td style={{ color: 'var(--p-brand-deep)', fontWeight: 600 }}>{row.assertionHeadline}</td>
                        <td>{row.visualEvidenceNeeded}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          {data.paletteGuide?.length > 0 && (
            <section className="pr2-panel">
              <h3 className="pr2-panel-title">
                {isJa ? 'Okabe-Ito 色覚多様性対応パレット & WCAG コントラスト基準' : 'Okabe-Ito Colorblind-Safe Palette & WCAG 2.2 Contrast Guide'}
              </h3>
              <div className="pr2-hairline-grid">
                {data.paletteGuide.map((sw) => (
                  <div key={sw.hex} className="pr2-hairline-cell">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.3rem' }}>
                      <span style={{ width: 20, height: 20, borderRadius: 5, background: sw.hex, border: '1px solid rgba(15, 31, 56, 0.16)', flexShrink: 0 }} />
                      <strong style={{ fontSize: '0.9rem', color: 'var(--p-heading)' }}>{sw.name}</strong>
                      <code style={{ fontSize: '0.76rem', color: 'var(--p-muted)', fontFamily: 'var(--p-mono)' }}>{sw.hex}</code>
                    </div>
                    <p style={{ margin: '0 0 0.2rem', fontSize: '0.83rem' }}><strong>Contrast on white:</strong> {sw.contrastOnWhite}</p>
                    <p style={{ margin: '0 0 0.2rem', fontSize: '0.84rem', color: 'var(--p-brand-deep)' }}>{sw.bestRole}</p>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--p-muted)' }}>{sw.avoid}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          {data.typographySpecs?.length > 0 && (
            <section className="pr2-panel">
              <h3 className="pr2-panel-title" style={{ marginBottom: '0.7rem' }}>
                {isJa ? '投影距離に基づくタイポグラフィ & 余白基準' : 'Projection-Distance Typography & Clearance Reference'}
              </h3>
              <div className="pr2-table-wrap">
                <table className="pr2-table">
                  <thead>
                    <tr>
                      <th>{isJa ? 'スライド要素' : 'Slide Element'}</th>
                      <th>{isJa ? '推奨サイズ / 余白' : 'Target Size / Zone'}</th>
                      <th>{isJa ? '書体・配置' : 'Weight & Styling'}</th>
                      <th>{isJa ? '視覚科学的根拠' : 'Vision-Science Rationale'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.typographySpecs.map((row) => (
                      <tr key={row.element}>
                        <td><strong>{row.element}</strong></td>
                        <td style={{ fontWeight: 650, color: 'var(--p-brand-deep)', whiteSpace: 'nowrap' }}>{row.sizeRange}</td>
                        <td>{row.weightAndCase}</td>
                        <td>{row.rationale}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>
      )
    }

    case 'progressive-studio': {
      return (
        <div className="pr2-stack">
          <ProgressiveBuildCanvas scenarioId={lesson.progressiveScenarioIds?.[0] || 'battery-progressive'} />
          {data.animationAudit?.length > 0 && (
            <section className="pr2-panel">
              <h3 className="pr2-panel-title">
                {isJa ? '無意味な演出アニメーション vs 認知を助ける段階表示' : 'Gratuitous Motion vs. Purposeful Progressive Disclosure'}
              </h3>
              <div className="pr2-hairline-grid">
                {data.animationAudit.map((row, i) => (
                  <div key={i} className="pr2-hairline-cell">
                    <strong style={{ display: 'block', marginBottom: '0.35rem', color: 'var(--p-heading)' }}>{row.scenario}</strong>
                    <p style={{ margin: '0 0 0.28rem', fontSize: '0.86rem', color: 'var(--p-neg)' }}><strong>Avoid:</strong> {row.gratuitousMotion}</p>
                    <p style={{ margin: '0 0 0.28rem', fontSize: '0.86rem', color: 'var(--p-brand-deep)' }}><strong>Use:</strong> {row.purposefulReveal}</p>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--p-ink-soft)' }}>{row.why}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )
    }

    case 'dataviz-studio': {
      return (
        <div className="pr2-stack">
          {lesson.slideIds?.length > 0 && <SlideComparisonDeck slideIds={lesson.slideIds} />}
          {data.encodingRank?.length > 0 && (
            <section className="pr2-panel">
              <h3 className="pr2-panel-title" style={{ marginBottom: '0.7rem' }}>
                {isJa ? 'Cleveland & McGill 視覚知覚の正確性ランキング' : 'Cleveland & McGill Perceptual Encoding Accuracy Hierarchy'}
              </h3>
              <div className="pr2-table-wrap">
                <table className="pr2-table">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Visual Channel</th>
                      <th>Example Chart</th>
                      <th>Best Use</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.encodingRank.map((r) => (
                      <tr key={r.rank}>
                        <td style={{ fontWeight: 700, color: 'var(--p-brand)' }}>#{r.rank}</td>
                        <td><strong>{r.encoding}</strong></td>
                        <td>{r.example}</td>
                        <td>{r.whenToUse}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          {data.narrationBeats?.length > 0 && (
            <section className="pr2-panel">
              <p className="pr2-kicker">{isJa ? 'グラフ口頭案内 4ステップ' : '4-Step Spoken Graph Narration Walkthrough'}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.9rem' }}>
                {data.narrationBeats.map((b, i) => (
                  <button key={b.step} type="button" className={`pr2-pill ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
                    {b.step}. {isJa && b.jaName ? b.jaName : b.name} ({b.timing})
                  </button>
                ))}
              </div>
              {(() => {
                const beat = data.narrationBeats[idx] || data.narrationBeats[0]
                return (
                  <div className="pr2-compare-box is-strong">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                      <span className="pr2-compare-label" style={{ margin: 0 }}>{beat.name} · {beat.timing}</span>
                      <AudioBtn text={beat.spokenModel} isJa={isJa} primary />
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.94rem', fontWeight: 600 }}>"{beat.spokenModel}"</p>
                    <p style={{ margin: '0 0 0.25rem', fontSize: '0.86rem', color: 'var(--p-neg)' }}><strong>Avoid:</strong> {beat.avoid}</p>
                    <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--p-ink-soft)' }}>{beat.why}</p>
                  </div>
                )
              })()}
            </section>
          )}
        </div>
      )
    }

    case 'equation-studio': {
      return (
        <div className="pr2-stack">
          <EquationAndTableStudio defaultTab="fourier" />
          {data.equationProtocol?.length > 0 && (
            <section className="pr2-panel">
              <h3 className="pr2-panel-title">
                {isJa ? '聴衆を置いていかない数式提示の5段階プロトコル (5-Step Visual-First Equation)' : 'The 5-Step Visual-First Equation Protocol'}
              </h3>
              <div className="pr2-hairline-grid">
                {data.equationProtocol.map((st) => (
                  <div key={st.step} className="pr2-hairline-cell">
                    <span className="pr2-kicker" style={{ display: 'block', marginBottom: '0.2rem' }}>Step {st.step}</span>
                    <strong style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--p-heading)' }}>
                      {isJa && st.jaTitle ? st.jaTitle : st.title}
                    </strong>
                    <p style={{ margin: '0 0 0.3rem', fontSize: '0.87rem' }}>{st.action}</p>
                    <p style={{ margin: 0, fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--p-brand-deep)' }}>"{st.spokenCue}"</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )
    }

    case 'explanation-lab': {
      const analogies = data.analogyMatrix || []
      const jargon = data.jargonTraps || []
      const an = analogies[idx] || analogies[0]
      return (
        <div className="pr2-stack">
          {an && (
            <section className="pr2-panel">
              <p className="pr2-kicker">{isJa ? 'アナロジーと破綻境界スタジオ' : 'Scientific Analogies & Mandatory Breakdown Boundaries'}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.9rem' }}>
                {analogies.map((a, i) => (
                  <button key={a.concept} type="button" className={`pr2-pill ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
                    {a.field}: {a.concept}
                  </button>
                ))}
              </div>
              <div className="pr2-grid-2">
                <div className="pr2-compare-box is-strong">
                  <span className="pr2-compare-label">
                    {isJa ? `日常の比喩 (${an.analog}): 似ている点` : `Everyday Analog (${an.analog}): What Maps Cleanly`}
                  </span>
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>{an.likeMapping}</p>
                </div>
                <div className="pr2-compare-box is-mid">
                  <span className="pr2-compare-label">
                    {isJa ? '必ず明言する破綻点 (Where It Breaks Down)' : 'Mandatory Breakdown Boundary'}
                  </span>
                  <p style={{ margin: '0 0 0.35rem', fontSize: '0.9rem' }}>{an.breakdownBoundary}</p>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--p-ink-soft)' }}><strong>Prevents misconception:</strong> {an.misconceptionPrevented}</p>
                </div>
              </div>
            </section>
          )}
          {jargon.length > 0 && (
            <section className="pr2-panel">
              <h3 className="pr2-panel-title" style={{ marginBottom: '0.7rem' }}>
                {isJa ? '一般語と専門語で意味が食い違う10大トラップ語 (AGU Jargon Audit)' : '10 Double-Meaning Jargon Traps (Everyday vs. Scientific Meaning)'}
              </h3>
              <div className="pr2-table-wrap">
                <table className="pr2-table">
                  <thead>
                    <tr>
                      <th>Term</th>
                      <th>Audience Hears</th>
                      <th>Scientist Means</th>
                      <th>Plain-English Bridge</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jargon.map((j) => (
                      <tr key={j.term}>
                        <td><strong>{j.term}</strong></td>
                        <td>{j.everydayMeaning}</td>
                        <td>{j.scientificMeaning}</td>
                        <td style={{ color: 'var(--p-brand-deep)', fontWeight: 600 }}>{j.plainAlternative}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>
      )
    }

    case 'english-lab': {
      const flips = data.registerFlips || []
      const hedges = data.hedgingSpectrum || []
      const flip = flips[idx] || flips[0]
      const hedge = hedges[subIdx] || hedges[0]
      return (
        <div className="pr2-stack">
          {flip && (
            <section className="pr2-panel">
              <p className="pr2-kicker">{isJa ? '3レジスター比較ラボ' : '3-Register Spoken Technical English Lab'}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.9rem' }}>
                {flips.map((f, i) => (
                  <button key={f.move} type="button" className={`pr2-pill ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
                    {f.move}
                  </button>
                ))}
              </div>
              <div className="pr2-grid-3">
                <div className="pr2-compare-box is-mid">
                  <span className="pr2-compare-label">Written-Paper Prose</span>
                  <p style={{ margin: 0, fontSize: '0.88rem' }}>"{flip.writtenPaper}"</p>
                </div>
                <div className="pr2-compare-box is-weak">
                  <span className="pr2-compare-label">Awkward Textbook EFL</span>
                  <p style={{ margin: 0, fontSize: '0.88rem' }}>"{flip.awkwardEfl}"</p>
                </div>
                <div className="pr2-compare-box is-strong">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                    <span className="pr2-compare-label" style={{ margin: 0 }}>Natural Spoken English</span>
                    <AudioBtn text={flip.naturalAmerican} isJa={isJa} primary />
                  </div>
                  <p style={{ margin: 0, fontSize: '0.89rem' }}>"{flip.naturalAmerican}"</p>
                </div>
              </div>
              <p style={{ margin: '0.65rem 0 0', fontSize: '0.87rem', color: 'var(--p-ink-soft)' }}>{flip.why}</p>
            </section>
          )}
          {hedge && (
            <section className="pr2-panel">
              <p className="pr2-kicker">{isJa ? '確信度・ヘッジング調整' : 'Epistemic Hedging Calibration (3 Zones)'}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.9rem' }}>
                {hedges.map((h, i) => (
                  <button key={h.scenario} type="button" className={`pr2-pill ${i === subIdx ? 'is-active' : ''}`} onClick={() => setSubIdx(i)}>
                    {h.scenario}
                  </button>
                ))}
              </div>
              <div className="pr2-grid-3">
                <div className="pr2-compare-box is-weak">
                  <span className="pr2-compare-label">Overclaiming (Unsupported)</span>
                  <p style={{ margin: 0, fontSize: '0.88rem' }}>"{hedge.overclaim}"</p>
                </div>
                <div className="pr2-compare-box is-strong">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                    <span className="pr2-compare-label" style={{ margin: 0 }}>Calibrated Scientific Claim</span>
                    <AudioBtn text={hedge.calibrated} isJa={isJa} primary />
                  </div>
                  <p style={{ margin: 0, fontSize: '0.89rem' }}>"{hedge.calibrated}"</p>
                </div>
                <div className="pr2-compare-box is-mid">
                  <span className="pr2-compare-label">Over-Hedged / Self-Undermining</span>
                  <p style={{ margin: 0, fontSize: '0.88rem' }}>"{hedge.overhedged}"</p>
                </div>
              </div>
              <p style={{ margin: '0.65rem 0 0', fontSize: '0.87rem', color: 'var(--p-ink-soft)' }}>{hedge.why}</p>
            </section>
          )}
        </div>
      )
    }

    case 'prosody-studio': {
      const cs = data.contrastiveSentence
      const scripts = data.prosodyScripts || []
      const activeShift = cs?.shifts?.[idx] || cs?.shifts?.[0]
      return (
        <div className="pr2-stack">
          {cs && (
            <section className="pr2-panel">
              <p className="pr2-kicker">{isJa ? '対照アクセント実験室 · Interactive Contrastive Nuclear Stress' : 'Interactive Contrastive Nuclear Stress Lab'}</p>
              <p style={{ margin: '0 0 0.7rem', fontSize: '0.9rem', color: 'var(--p-ink-soft)' }}>
                {isJa
                  ? '文中の単語をクリックして主強勢 (核ストレス) を動かすと、英語では主張の焦点がどう切り替わるか体験できます。'
                  : 'Click different highlighted words below to shift primary nuclear stress and see how the implied scientific claim changes completely.'}
              </p>
              <div className="pr2-prosody-line" style={{ marginBottom: '0.8rem' }}>
                {(cs.words || []).map((word, wIdx) => {
                  const shiftPos = (cs.shifts || []).findIndex((s) => s.wordIndex === wIdx)
                  const isClickable = shiftPos >= 0
                  const isActive = activeShift && activeShift.wordIndex === wIdx
                  return isClickable ? (
                    <button
                      key={wIdx}
                      type="button"
                      className={`pr2-stress-word ${isActive ? 'is-stressed' : ''}`}
                      onClick={() => setIdx(shiftPos)}
                    >
                      {isActive ? word.toUpperCase() : word}
                    </button>
                  ) : (
                    <span key={wIdx} style={{ margin: '0 0.22rem' }}>{word}</span>
                  )
                })}
              </div>
              {activeShift && (
                <div className="pr2-note pr2-note-blue">
                  <strong className="pr2-note-title">
                    {isJa ? `強調語: "${activeShift.stressedWord}"` : `Nuclear Stress on "${activeShift.stressedWord}"`}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>
                    {isJa && activeShift.jaImpliedContrast ? activeShift.jaImpliedContrast : activeShift.impliedContrast}
                  </p>
                </div>
              )}
            </section>
          )}
          {scripts.length > 0 && (
            <section className="pr2-panel">
              <h3 className="pr2-panel-title" style={{ marginBottom: '0.85rem' }}>
                {isJa ? '意味の区切り (/)・戦略的沈黙・下降イントネーション (↘) 練習' : 'Thought Groups (/), Strategic Pauses & Falling Conclusions (↘)'}
              </h3>
              <div className="pr2-hairline-list">
                {scripts.map((sc, i) => (
                  <div key={i} className="pr2-hairline-row">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
                      <strong style={{ color: 'var(--p-heading)' }}>{sc.context}</strong>
                      <AudioBtn text={sc.plainText} isJa={isJa} primary />
                    </div>
                    <div className="pr2-prosody-line" style={{ marginBottom: '0.4rem', padding: '0.72rem 0.95rem', fontSize: '0.94rem' }}>
                      {renderMarkedProsody(sc.markedText)}
                    </div>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--p-ink-soft)' }}>{sc.coachingNote}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )
    }

    case 'presence-lab': {
      return (
        <div className="pr2-stack">
          {data.gestureTypes?.length > 0 && (
            <section className="pr2-panel">
              <p className="pr2-kicker">{isJa ? '認知負荷を減らす4種のジェスチャー' : 'Goldin-Meadow Empirical Gesture Taxonomy'}</p>
              <div className="pr2-hairline-grid" style={{ marginTop: '0.35rem', borderTop: 0 }}>
                {data.gestureTypes.map((g, i) => (
                  <div key={g.type} className="pr2-hairline-cell" style={i < 2 ? { paddingTop: 0 } : undefined}>
                    <strong style={{ display: 'block', color: 'var(--p-heading)', marginBottom: '0.22rem' }}>
                      {isJa && g.jaType ? g.jaType : g.type}
                    </strong>
                    <p style={{ margin: '0 0 0.3rem', fontSize: '0.88rem' }}>{g.purpose}</p>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--p-brand-deep)' }}><strong>Example:</strong> {g.example}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          {data.reappraisalPairs?.length > 0 && (
            <section className="pr2-panel">
              <h3 className="pr2-panel-title" style={{ marginBottom: '0.7rem' }}>
                {isJa ? '緊張の再評価 (Brooks 2014): 脅威から機会へ' : 'Anxious Reappraisal (Brooks, 2014): Threat Mindset to Opportunity Mindset'}
              </h3>
              <div className="pr2-table-wrap">
                <table className="pr2-table">
                  <thead>
                    <tr>
                      <th>Threat Thought</th>
                      <th>"Calm Down" Trap</th>
                      <th>Opportunity Reappraisal Cue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.reappraisalPairs.map((r, i) => (
                      <tr key={i}>
                        <td style={{ color: 'var(--p-neg)' }}>"{r.threatThought}"</td>
                        <td style={{ color: 'var(--p-ink-soft)' }}>"{r.calmDownTrap}"</td>
                        <td style={{ color: 'var(--p-brand-deep)', fontWeight: 600 }}>"{r.reappraisalCue}"</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          {data.hybridChecks?.length > 0 && (
            <section className="pr2-panel">
              <h3 className="pr2-panel-title">
                {isJa ? '会場・ハイブリッド・オンライン登壇の物理チェック' : 'In-Room & Hybrid Camera Craft Checklist'}
              </h3>
              <div className="pr2-hairline-grid">
                {data.hybridChecks.map((hc) => (
                  <div key={hc.area} className="pr2-hairline-cell">
                    <strong style={{ display: 'block', fontSize: '0.88rem', color: 'var(--p-heading)', marginBottom: '0.2rem' }}>{hc.area}</strong>
                    <p style={{ margin: '0 0 0.25rem', fontSize: '0.87rem' }}>{hc.habit}</p>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--p-muted)' }}>{hc.why}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )
    }

    case 'live-lab': {
      const crises = data.crisisPlaybooks || []
      const cur = crises[idx] || crises[0]
      if (!cur) return null
      return (
        <section className="pr2-panel">
          <p className="pr2-kicker">{isJa ? 'ライブ想定外リカバリー訓練' : 'Live Disruption & Improvisation Recovery Playbook'}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.9rem' }}>
            {crises.map((c, i) => (
              <button key={c.id || c.situation} type="button" className={`pr2-pill ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
                {isJa && c.jaSituation ? c.jaSituation : c.situation}
              </button>
            ))}
          </div>
          <div className="pr2-grid-2" style={{ marginBottom: '0.65rem' }}>
            <div className="pr2-compare-box is-weak">
              <span className="pr2-compare-label">{isJa ? '焦ったときの悪手' : 'Panic Mistake'}</span>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>{cur.panicMistake}</p>
            </div>
            <div className="pr2-compare-box is-strong">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                <span className="pr2-compare-label" style={{ margin: 0 }}>{isJa ? '冷静な立て直し英語' : 'Calm Spoken Recovery'}</span>
                <AudioBtn text={cur.calmRecoverySpoken} isJa={isJa} primary />
              </div>
              <p style={{ margin: 0, fontSize: '0.91rem' }}>"{cur.calmRecoverySpoken}"</p>
            </div>
          </div>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--p-heading)' }}>
            <strong>{isJa ? '構造的な一手:' : 'Structural move:'}</strong> {cur.structuralMove}
          </p>
        </section>
      )
    }

    case 'qa-simulator': {
      const scenarios = data.qaScenarios || []
      const sc = scenarios[idx] || scenarios[0]
      if (!sc) return null
      const pick = revealed[sc.id]
      return (
        <section className="pr2-panel">
          <p className="pr2-kicker">{isJa ? '6類型プレッシャーQ&A · 6-Scenario Pressure' : '6-Scenario Pressure Q&A Simulator'}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.9rem' }}>
            {scenarios.map((s, i) => (
              <button key={s.id} type="button" className={`pr2-pill ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
                {isJa && s.jaCategory ? s.jaCategory : s.category}
              </button>
            ))}
          </div>
          <div className="pr2-note" style={{ marginBottom: '0.8rem' }}>
            <span className="pr2-note-title">{isJa ? '会場からの質問' : 'Audience Question'}</span>
            <p style={{ margin: 0, fontSize: '0.98rem', fontWeight: 620, color: 'var(--p-heading)' }}>"{sc.questionerPrompt}"</p>
          </div>
          <div className="pr2-option-list">
            {(sc.options || []).map((opt, oIdx) => (
              <button
                key={oIdx}
                type="button"
                className={`pr2-option-btn ${pick === oIdx ? 'is-selected' : ''}`}
                onClick={() => setRevealed((prev) => ({ ...prev, [sc.id]: oIdx }))}
              >
                <strong>{String.fromCharCode(65 + oIdx)}.</strong>
                <span>{opt}</span>
              </button>
            ))}
          </div>
          {pick !== undefined && (
            <div className={`pr2-note ${pick === sc.bestIndex ? 'pr2-note-blue' : ''}`} style={{ marginTop: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                <strong className="pr2-note-title" style={{ margin: 0 }}>
                  {pick === sc.bestIndex
                    ? isJa ? '証拠と落ち着きを守る応答です' : 'Evidence-Respecting, Composed Response'
                    : isJa ? '証拠の境界と対話の姿勢を見直しましょう' : 'Revisit the Evidence Boundary & Composure'}
                </strong>
                <AudioBtn text={sc.modelReply} isJa={isJa} primary />
              </div>
              <p style={{ margin: '0 0 0.45rem', fontSize: '0.89rem' }}>{isJa && sc.jaWhy ? sc.jaWhy : sc.why}</p>
              <p style={{ margin: 0, fontSize: '0.88rem', fontStyle: 'italic' }}>
                <strong>Model reply:</strong> "{sc.modelReply}"
              </p>
            </div>
          )}
        </section>
      )
    }

    case 'genre-matrix': {
      const genres = data.genres || []
      const g = genres[idx] || genres[0]
      if (!g) return null
      return (
        <section className="pr2-panel">
          <p className="pr2-kicker">{isJa ? '8ジャンル実践プレイブック' : '8 Real Presentation Genres Playbook'}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.95rem' }}>
            {genres.map((item, i) => (
              <button key={item.id} type="button" className={`pr2-pill ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
                {isJa && item.jaName ? item.jaName : item.name}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
            <h4 style={{ margin: 0, fontSize: '1.08rem', color: 'var(--p-heading)' }}>
              {isJa && g.jaName ? g.jaName : g.name}
            </h4>
            <span className="pr2-tag">{g.duration}</span>
          </div>
          <div className="pr2-hairline-grid">
            <div className="pr2-hairline-cell"><p style={{ margin: 0, fontSize: '0.89rem' }}><strong>Primary Goal:</strong> {g.primaryGoal}</p></div>
            <div className="pr2-hairline-cell"><p style={{ margin: 0, fontSize: '0.89rem' }}><strong>Ideal Structure:</strong> {g.idealStructure}</p></div>
            <div className="pr2-hairline-cell"><p style={{ margin: 0, fontSize: '0.89rem' }}><strong>Slide Density:</strong> {g.slideDensity}</p></div>
            <div className="pr2-hairline-cell"><p style={{ margin: 0, fontSize: '0.89rem' }}><strong>Spoken Register:</strong> {g.registerNote}</p></div>
            <div className="pr2-hairline-cell"><p style={{ margin: 0, fontSize: '0.89rem' }}><strong>Q&amp;A Pattern:</strong> {g.qaPattern}</p></div>
            <div className="pr2-hairline-cell"><p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--p-neg)' }}><strong>Common Pitfall:</strong> {g.watchOut}</p></div>
          </div>
        </section>
      )
    }

    case 'rehearsal-lab': {
      const stages = data.rehearsalStages || []
      const rub = data.rubricSummary || []
      return (
        <div className="pr2-stack">
          {stages.length > 0 && (
            <section className="pr2-panel">
              <p className="pr2-kicker">{isJa ? '意図的リハーサル4段階' : '4-Stage Deliberate Rehearsal Protocol'}</p>
              <div className="pr2-hairline-grid" style={{ marginTop: '0.35rem', borderTop: 0 }}>
                {stages.map((st, i) => (
                  <div key={st.stage} className="pr2-hairline-cell" style={i < 2 ? { paddingTop: 0 } : undefined}>
                    <span className="pr2-kicker" style={{ display: 'block', marginBottom: '0.2rem' }}>Stage {st.stage}</span>
                    <strong style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--p-heading)' }}>
                      {isJa && st.jaTitle ? st.jaTitle : st.title}
                    </strong>
                    <p style={{ margin: '0 0 0.25rem', fontSize: '0.87rem' }}>{st.method}</p>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--p-brand-deep)' }}><strong>Catches:</strong> {st.whatItCatches}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          {rub.length > 0 && (
            <section className="pr2-panel">
              <h3 className="pr2-panel-title" style={{ marginBottom: '0.7rem' }}>
                {isJa ? '8次元 プレゼンテーション評価ルーブリック (8-Dimension Presentation Evaluation Rubric)' : '8-Dimension Presentation Evaluation Rubric (PSCR / CSSEF Adapted)'}
              </h3>
              <div className="pr2-table-wrap">
                <table className="pr2-table">
                  <thead>
                    <tr>
                      <th>Dimension</th>
                      <th>1 - Developing</th>
                      <th>4 - Exemplary</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rub.map((r) => (
                      <tr key={r.number}>
                        <td><strong>{r.number}. {isJa && r.jaName ? r.jaName : r.name}</strong></td>
                        <td style={{ color: 'var(--p-ink-soft)' }}>{r.developing}</td>
                        <td style={{ color: 'var(--p-brand-deep)' }}>{r.exemplary}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ marginTop: '0.9rem' }}>
                <a href={`${ROOT}/blueprint`} className="pr2-btn pr2-btn-primary">
                  {isJa ? '発表設計・ルーブリックを開く →' : 'Open Interactive Rubric in Blueprint →'}
                </a>
              </div>
            </section>
          )}
        </div>
      )
    }

    default:
      return null
  }
}

export default function PresentationLessonStudio({ lesson, mode = 'study', learning, update }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'
  const jumperRef = useRef(null)

  const [decisionPick, setDecisionPick] = useState(null)
  const [showSample, setShowSample] = useState(false)

  const mod = getPresentationModule(lesson.moduleId)
  const currentIndex = PRESENTATION_LESSONS.findIndex((l) => l.id === lesson.id)
  const prevLesson = currentIndex > 0 ? PRESENTATION_LESSONS[currentIndex - 1] : null
  const nextLesson = currentIndex >= 0 && currentIndex < PRESENTATION_LESSONS.length - 1 ? PRESENTATION_LESSONS[currentIndex + 1] : null
  const isDone = learning?.responses?.[doneKey(lesson.id)] === 'yes'

  const toggleDone = () => {
    update((prev) => ({
      ...prev,
      responses: { ...(prev.responses || {}), [doneKey(lesson.id)]: isDone ? '' : 'yes' },
    }))
  }

  const closeJumper = () => {
    if (jumperRef.current) jumperRef.current.open = false
  }

  return (
    <div className="pr2-stack">
      {/* Compact Top Bar: Lesson Jumper (Left) + Study | Practice Switch (Right) */}
      <div className="pr2-lesson-bar">
        <details className="pr2-lesson-jumper" ref={jumperRef}>
          <summary>
            <span style={{ color: 'var(--p-brand)', fontVariantNumeric: 'tabular-nums' }}>
              {lesson.id} / 20
            </span>
            <span>{isJa ? lesson.jaTitle : lesson.title}</span>
            <span className="pr2-jumper-chevron" aria-hidden="true" />
          </summary>
          <nav className="pr2-jumper-popover" aria-label={isJa ? '全20レッスン目次' : 'Jump to lesson'}>
            {PRESENTATION_MODULES.map((m) => (
              <div key={m.id} className="pr2-jumper-group">
                <span className="pr2-jumper-group-title">
                  M{m.number} · {isJa ? m.jaTitle : m.title}
                </span>
                {PRESENTATION_LESSONS.filter((l) => l.moduleId === m.id).map((l) => {
                  const lDone = learning?.responses?.[doneKey(l.id)] === 'yes'
                  return (
                    <a
                      key={l.id}
                      href={pathFor(l.id, mode)}
                      onClick={closeJumper}
                      className={`pr2-jumper-link ${l.id === lesson.id ? 'is-active' : ''}`}
                      aria-current={l.id === lesson.id ? 'page' : undefined}
                    >
                      <span>{l.id} · {isJa ? l.jaTitle : l.title}</span>
                      {lDone && <span aria-label="Completed" style={{ color: 'var(--p-brand)', fontWeight: 700 }}>✓</span>}
                    </a>
                  )
                })}
              </div>
            ))}
          </nav>
        </details>

        <nav className="pr2-segmented" aria-label={isJa ? '学習・実践モード' : 'Study or Practice mode'}>
          <a
            href={pathFor(lesson.id, 'study')}
            className={mode === 'study' ? 'is-active' : ''}
            aria-current={mode === 'study' ? 'page' : undefined}
          >
            {isJa ? 'Study (学習)' : 'Study'}
          </a>
          <a
            href={pathFor(lesson.id, 'practice')}
            className={mode === 'practice' ? 'is-active' : ''}
            aria-current={mode === 'practice' ? 'page' : undefined}
          >
            {isJa ? 'Practice (実践)' : 'Practice'}
          </a>
        </nav>
      </div>

      {/* Above-the-Fold Lesson Header */}
      <header className="pr2-lesson-head">
        <p className="pr2-kicker">
          {isJa
            ? `モジュール ${mod?.number || 1} · レッスン ${lesson.id} · 約${lesson.estimatedMinutes}分${isDone ? ' · 完了' : ''}`
            : `Module ${mod?.number || 1} · Lesson ${lesson.id} · ${lesson.estimatedMinutes} min${isDone ? ' · Completed' : ''}`}
        </p>
        <h1>{isJa ? lesson.jaTitle : lesson.title}</h1>
        <p>{isJa ? lesson.jaSubtitle : lesson.subtitle}</p>
      </header>

      {mode === 'study' ? (
        <>
          {/* First Principles + Conceptual Pillars on One Clean Surface */}
          <section className="pr2-panel">
            <p className="pr2-kicker">{isJa ? '第一原理' : 'First Principles'}</p>
            <h2 className="pr2-panel-title" style={{ fontSize: '1.22rem', marginBottom: '0.5rem' }}>
              {isJa && lesson.study.corePrinciple.jaHeadline
                ? lesson.study.corePrinciple.jaHeadline
                : lesson.study.corePrinciple.headline}
            </h2>
            <p style={{ margin: 0, lineHeight: 1.7, fontSize: '0.96rem', color: 'var(--p-body)' }}>
              {isJa && lesson.study.corePrinciple.jaBody
                ? lesson.study.corePrinciple.jaBody
                : lesson.study.corePrinciple.body}
            </p>

            {lesson.study.conceptualPillars?.length > 0 && (
              <div className="pr2-hairline-grid">
                {lesson.study.conceptualPillars.map((pt, i) => (
                  <div key={i} className="pr2-hairline-cell">
                    <strong style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--p-heading)', fontSize: '0.92rem' }}>
                      {isJa && pt.jaLabel ? pt.jaLabel : pt.label}
                    </strong>
                    <p style={{ margin: '0 0 0.3rem', fontSize: '0.88rem', lineHeight: 1.58, color: 'var(--p-body)' }}>
                      {isJa && pt.jaDetail ? pt.jaDetail : pt.detail}
                    </p>
                    {pt.citation && (
                      <small style={{ fontSize: '0.77rem', color: 'var(--p-muted)' }}>{pt.citation}</small>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Domain Interactive Studio */}
          <InteractiveSurface lesson={lesson} learning={learning} update={update} isJa={isJa} />

          {/* Verified Timestamped YouTube Video Demonstrations */}
          {lesson.videoSegmentIds?.length > 0 && (
            <section className="pr2-stack" aria-label={isJa ? '動画デモンストレーション' : 'Video demonstrations'}>
              <div>
                <p className="pr2-kicker">{isJa ? '実演クリップ (指定区間)' : 'Curated Video Demonstrations'}</p>
                <h2 className="pr2-panel-title">
                  {isJa ? '実際の登壇・講義で技術が機能する瞬間を観察する' : 'Observe the Principle in Live Delivery'}
                </h2>
              </div>
              {lesson.videoSegmentIds.map((vidId) => (
                <YouTubeSegmentPlayer key={vidId} segmentId={vidId} />
              ))}
            </section>
          )}

          {/* Integrated Presentation English Spotlight */}
          {lesson.study.englishIntegration && (
            <section className="pr2-panel">
              <p className="pr2-kicker">{isJa ? 'プレゼン英語 (Spoken Craft)' : 'Spoken Presentation English'}</p>
              <h2 className="pr2-panel-title" style={{ marginBottom: '0.85rem' }}>
                {isJa && lesson.study.englishIntegration.jaFocus
                  ? lesson.study.englishIntegration.jaFocus
                  : lesson.study.englishIntegration.focus}
              </h2>
              <div className="pr2-hairline-list">
                {(lesson.study.englishIntegration.contrasts || []).map((c, i) => (
                  <div key={i} className="pr2-hairline-row">
                    <strong style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--p-heading)' }}>
                      {c.context}
                    </strong>
                    <div className={c.writtenProse ? 'pr2-grid-3' : 'pr2-grid-2'}>
                      {c.writtenProse && (
                        <div className="pr2-compare-box is-mid">
                          <span className="pr2-compare-label">Written-Paper Style</span>
                          <p style={{ margin: 0, fontSize: '0.87rem' }}>"{c.writtenProse}"</p>
                        </div>
                      )}
                      <div className="pr2-compare-box is-weak">
                        <span className="pr2-compare-label">
                          {isJa ? '伝わりにくい口頭表現' : 'Unclear Spoken'}
                        </span>
                        <p style={{ margin: 0, fontSize: '0.88rem' }}>"{c.awkward}"</p>
                      </div>
                      <div className="pr2-compare-box is-strong">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                          <span className="pr2-compare-label" style={{ margin: 0 }}>
                            {isJa ? '自然な口頭英語' : 'Natural Spoken English'}
                          </span>
                          <AudioBtn text={c.naturalSpoken} isJa={isJa} primary />
                        </div>
                        <p style={{ margin: 0, fontSize: '0.89rem' }}>"{c.naturalSpoken}"</p>
                      </div>
                    </div>
                    <p style={{ margin: '0.55rem 0 0', fontSize: '0.86rem', color: 'var(--p-ink-soft)' }}>
                      {isJa && c.jaWhy ? c.jaWhy : c.why}
                    </p>
                  </div>
                ))}
              </div>

              {lesson.study.englishIntegration.reusableFrames?.length > 0 && (
                <div className="pr2-hairline-grid">
                  {lesson.study.englishIntegration.reusableFrames.map((rf, i) => (
                    <div key={i} className="pr2-hairline-cell">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.45rem', marginBottom: '0.3rem' }}>
                        <span style={{ fontSize: '0.78rem', fontWeight: 680, color: 'var(--p-brand-deep)' }}>
                          {isJa && rf.jaPurpose ? rf.jaPurpose : rf.purpose}
                        </span>
                        <AudioBtn text={rf.frame} isJa={isJa} label={isJa ? '▶ 聴く' : '▶ Listen'} />
                      </div>
                      <p style={{ margin: 0, fontWeight: 600, fontSize: '0.9rem', color: 'var(--p-heading)' }}>"{rf.frame}"</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Rule + Rationale + Documented Exceptions */}
          {lesson.study.ruleAndExceptions && (
            <section className="pr2-panel" style={{ background: 'var(--p-canvas)' }}>
              <p className="pr2-kicker">{isJa ? '原則と例外の境界' : 'Rule of Thumb & When to Break It'}</p>
              <p style={{ margin: '0 0 0.4rem', fontWeight: 700, fontSize: '0.96rem', color: 'var(--p-heading)' }}>
                {isJa && lesson.study.ruleAndExceptions.jaRule ? lesson.study.ruleAndExceptions.jaRule : lesson.study.ruleAndExceptions.rule}
              </p>
              <p style={{ margin: '0 0 0.6rem', fontSize: '0.89rem', lineHeight: 1.58, color: 'var(--p-body)' }}>
                {isJa && lesson.study.ruleAndExceptions.jaRationale ? lesson.study.ruleAndExceptions.jaRationale : lesson.study.ruleAndExceptions.rationale}
              </p>
              {lesson.study.ruleAndExceptions.exceptions?.length > 0 && (
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.87rem', display: 'grid', gap: '0.26rem', color: 'var(--p-ink-soft)' }}>
                  {lesson.study.ruleAndExceptions.exceptions.map((ex, i) => (
                    <li key={i}><strong style={{ color: 'var(--p-heading)' }}>{isJa ? '例外:' : 'Exception:'}</strong> {ex}</li>
                  ))}
                </ul>
              )}
            </section>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.7rem', alignItems: 'center' }}>
            <a href={pathFor(lesson.id, 'practice')} className="pr2-btn pr2-btn-primary">
              {isJa ? 'Practice で自分の発表案を作る →' : 'Continue to Practice →'}
            </a>
            <a href={`${ROOT}/guide`} className="pr2-btn pr2-btn-sm">
              {isJa ? '動画・研究ライブラリを見る' : 'Browse Video & Source Library'}
            </a>
          </div>
        </>
      ) : (
        <>
          {/* Practice Mode: Judgment Decision */}
          {lesson.practice?.decision && (
            <section className="pr2-panel">
              <p className="pr2-kicker">{isJa ? '判断チェック' : 'Scenario Check'}</p>
              <h2 className="pr2-panel-title" style={{ marginBottom: '0.75rem' }}>
                {isJa && lesson.practice.decision.jaQuestion
                  ? lesson.practice.decision.jaQuestion
                  : lesson.practice.decision.question}
              </h2>
              <div className="pr2-option-list">
                {lesson.practice.decision.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`pr2-option-btn ${decisionPick === idx ? 'is-selected' : ''}`}
                    onClick={() => setDecisionPick(idx)}
                  >
                    <strong>{String.fromCharCode(65 + idx)}.</strong>
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
              {decisionPick !== null && (
                <div
                  className={`pr2-note ${decisionPick === lesson.practice.decision.answerIndex ? 'pr2-note-blue' : ''}`}
                  style={{ marginTop: '0.8rem' }}
                >
                  <strong className="pr2-note-title">
                    {decisionPick === lesson.practice.decision.answerIndex
                      ? isJa ? '原則と目的に合致しています' : 'Aligns with audience working memory and evidence'
                      : isJa ? '聴衆の処理負荷・根拠境界を再確認しましょう' : 'Reconsider the cognitive or evidence trade-off'}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--p-body)' }}>
                    {isJa && lesson.practice.decision.jaExplanation
                      ? lesson.practice.decision.jaExplanation
                      : lesson.practice.decision.explanation}
                  </p>
                </div>
              )}
            </section>
          )}

          {/* Embedded Half-Life Studio on Lesson 03 Practice */}
          {lesson.id === '03' && <HalfLifeStudio learning={learning} update={update} isJa={isJa} />}

          {/* Constructive Workshop Task */}
          <section className="pr2-panel">
            <p className="pr2-kicker">{isJa ? '実践ドラフト' : 'Rehearsal Draft'}</p>
            <h2 className="pr2-panel-title" style={{ marginBottom: '0.45rem' }}>
              {isJa && lesson.practice?.jaWorkshopTitle ? lesson.practice.jaWorkshopTitle : lesson.practice?.workshopTitle}
            </h2>
            <p style={{ margin: '0 0 0.85rem', lineHeight: 1.65, color: 'var(--p-body)', fontSize: '0.94rem' }}>
              {isJa && lesson.practice?.jaWorkshopPrompt ? lesson.practice.jaWorkshopPrompt : lesson.practice?.workshopPrompt}
            </p>

            {lesson.practice?.sampleDraft && (
              <div style={{ marginBottom: '0.9rem' }}>
                <button type="button" className="pr2-btn pr2-btn-sm" onClick={() => setShowSample((v) => !v)} aria-expanded={showSample}>
                  {showSample
                    ? isJa ? '構成モデルを隠す' : 'Hide Structural Model'
                    : isJa ? '構成モデルを見る' : 'View Structural Model'}
                </button>
                {showSample && (
                  <div className="pr2-note" style={{ marginTop: '0.55rem' }}>
                    <p style={{ margin: 0, fontSize: '0.88rem', whiteSpace: 'pre-wrap', color: 'var(--p-body)' }}>
                      {lesson.practice.sampleDraft}
                    </p>
                  </div>
                )}
              </div>
            )}

            <SavedNoteField
              learning={learning}
              update={update}
              responseKey={noteKey(lesson.id)}
              label={isJa ? '設計メモ・口頭アウトライン' : 'Your Working Draft or Spoken Outline'}
              placeholder="Draft in your own words based on your research, project, or upcoming talk..."
              rows={6}
            />

            {lesson.practice?.spokenPrompt && (
              <div className="pr2-compare-box is-strong" style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                  <span className="pr2-compare-label" style={{ margin: 0 }}>
                    {isJa ? '声に出してリハーサルする' : 'Speak It Aloud'}
                  </span>
                  <AudioBtn text={lesson.practice.spokenPrompt} isJa={isJa} label={isJa ? '▶ モデル発話' : '▶ Listen to Model'} primary />
                </div>
                <p style={{ margin: '0 0 0.3rem', fontSize: '0.91rem', fontWeight: 600 }}>"{lesson.practice.spokenPrompt}"</p>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--p-ink-soft)' }}>
                  {isJa
                    ? '自然な会話速度で1度声に出し、聞き手が詰まりそうな箇所を1つ削ってからもう一度話してみましょう。'
                    : 'Deliver one pass aloud at conversational speed, tighten one dense phrase, and speak it once more.'}
                </p>
              </div>
            )}

            {lesson.practice?.criteria?.length > 0 && (
              <div style={{ paddingTop: '0.85rem', marginBottom: '1rem', borderTop: '1px solid var(--p-hairline)' }}>
                <strong style={{ display: 'block', fontSize: '0.84rem', color: 'var(--p-heading)', marginBottom: '0.4rem' }}>
                  {isJa ? 'セルフチェック項目' : 'Self-Check'}
                </strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'grid', gap: '0.26rem', fontSize: '0.88rem', color: 'var(--p-body)' }}>
                  {lesson.practice.criteria.map((c, i) => <li key={i}>{c}</li>)}
                </ul>
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center' }}>
              <button
                type="button"
                className={`pr2-btn ${isDone ? 'pr2-btn-soft' : 'pr2-btn-primary'}`}
                onClick={toggleDone}
              >
                {isDone
                  ? isJa ? '✓ 実践完了済み (クリックで解除)' : '✓ Practice Complete (Undo)'
                  : isJa ? '実践完了にする' : 'Mark Practice Complete'}
              </button>
              <a href={`${ROOT}/blueprint`} className="pr2-btn">
                {isJa ? '発表設計ワークショップを開く →' : 'Open Presentation Blueprint →'}
              </a>
            </div>
          </section>
        </>
      )}

      <footer style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.7rem', paddingTop: '0.65rem', borderTop: '1px solid var(--p-border)' }}>
        {prevLesson ? (
          <a href={pathFor(prevLesson.id, mode)} className="pr2-btn">
            ← {prevLesson.id} · {isJa ? prevLesson.jaTitle : prevLesson.title}
          </a>
        ) : (
          <a href={ROOT} className="pr2-btn">← {isJa ? 'コース概要' : 'Course Overview'}</a>
        )}
        {nextLesson ? (
          <a href={pathFor(nextLesson.id, mode)} className="pr2-btn pr2-btn-primary">
            {nextLesson.id} · {isJa ? nextLesson.jaTitle : nextLesson.title} →
          </a>
        ) : (
          <a href={`${ROOT}/cases`} className="pr2-btn pr2-btn-primary">
            {isJa ? 'ケーススタディへ →' : 'Explore Case Studies →'}
          </a>
        )}
      </footer>
    </div>
  )
}
