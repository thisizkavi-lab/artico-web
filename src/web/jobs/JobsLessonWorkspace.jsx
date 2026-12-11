import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import { jobsHash } from './jobsNavigation.js'
import { JOBS_LESSONS, getJobsStage } from './curriculum/index.js'

function speakEnglish(text, onEnd) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false
  window.speechSynthesis.cancel()
  const utter = new SpeechSynthesisUtterance(String(text || ''))
  utter.lang = 'en-US'
  utter.rate = 0.94
  if (onEnd) {
    utter.onend = onEnd
    utter.onerror = onEnd
  }
  window.speechSynthesis.speak(utter)
  return true
}

function stopSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}

function SpeakBtn({ text, isJa, compact = false }) {
  const [speaking, setSpeaking] = useState(false)
  useEffect(() => () => stopSpeech(), [])
  const toggle = () => {
    if (speaking) {
      stopSpeech()
      setSpeaking(false)
      return
    }
    const ok = speakEnglish(text, () => setSpeaking(false))
    if (ok) setSpeaking(true)
  }
  return (
    <button
      type="button"
      className={`jc2-btn ${compact ? 'jc2-btn-sm' : ''}`}
      onClick={toggle}
      aria-label={isJa ? '英語音声を再生' : 'Listen to English example'}
    >
      {speaking ? (isJa ? '停止' : 'Stop audio') : isJa ? '音声で聞く' : 'Hear English'}
    </button>
  )
}

function FunnelDecoderInteractive({ data, isJa }) {
  const stages = data?.stages || []
  const [activeIdx, setActiveIdx] = useState(0)
  const current = stages[activeIdx] || stages[0]
  if (!current) return null

  return (
    <section className="jc2-panel jc2-stack-md">
      <div className="jc2-row-between">
        <strong className="jc2-section-h">
          {isJa ? '採用プロセス解剖' : 'Hiring Funnel Decoder'}
        </strong>
        <span className="jc2-meta">
          {isJa ? `ステップ ${activeIdx + 1} / ${stages.length}` : `Step ${activeIdx + 1} of ${stages.length}`}
        </span>
      </div>

      <div className="jc2-filter-bar">
        {stages.map((st, idx) => (
          <button
            key={st.step || idx}
            type="button"
            className={`jc2-nav-pill ${idx === activeIdx ? 'is-active' : ''}`}
            onClick={() => setActiveIdx(idx)}
          >
            {idx + 1}. {isJa && st.jaTitle ? st.jaTitle : st.title}
          </button>
        ))}
      </div>

      <div className="jc2-cell-grid-2">
        <div className="jc2-cell-item">
          <span className="jc2-kicker">{isJa ? 'リクルーターの視点' : 'Recruiter Lens'}</span>
          <p className="jc2-copy-ink">{current.recruiterFocus}</p>
        </div>
        <div className="jc2-cell-item">
          <span className="jc2-kicker">{isJa ? '現場マネージャーの視点' : 'Hiring Manager Lens'}</span>
          <p className="jc2-copy-ink">{current.hiringManagerFocus}</p>
        </div>
      </div>

      <div className="jc2-grid-2">
        <div className="jc2-compare-card is-weak">
          <strong className="jc2-compare-label">
            {isJa ? 'よくある誤解' : 'Common Applicant Myth'}
          </strong>
          <p className="jc2-compare-text">{current.commonMyth}</p>
        </div>
        <div className="jc2-compare-card is-strong">
          <strong className="jc2-compare-label">
            {isJa ? '実際の現場判断' : 'What Actually Happens'}
          </strong>
          <p className="jc2-compare-text">{current.reality}</p>
        </div>
      </div>
    </section>
  )
}

function JdAnnotatorInteractive({ data, isJa }) {
  const samples = data?.samples || []
  const [sampleIdx, setSampleIdx] = useState(0)
  const [picks, setPicks] = useState({})
  const sample = samples[sampleIdx] || samples[0]
  if (!sample) return null

  const tierLabels = {
    'hard-gate': isJa ? '必須ゲート (法的・資格)' : 'Hard Gate (Legal / License)',
    'core-baseline': isJa ? '中核業務 (初日から必要)' : 'Core Baseline (Day-1 Duty)',
    'flexible-pref': isJa ? '歓迎・希望枠 (交渉余地あり)' : 'Flexible Preference (Wish List)',
  }

  return (
    <section className="jc2-panel jc2-stack-md">
      <div className="jc2-stack-xs">
        <strong className="jc2-section-h">
          {isJa ? '求人票3層分類ワーク' : '3-Tier Job Description Classifier'}
        </strong>
        <div className="jc2-filter-bar">
          {samples.map((s, idx) => (
            <button
              key={s.roleTitle || idx}
              type="button"
              className={`jc2-nav-pill ${idx === sampleIdx ? 'is-active' : ''}`}
              onClick={() => setSampleIdx(idx)}
            >
              {s.industry}: {isJa && s.jaRole ? s.jaRole : s.roleTitle}
            </button>
          ))}
        </div>
      </div>

      <div className="jc2-entry-list">
        {(sample.lines || []).map((line) => {
          const key = `${sampleIdx}-${line.id}`
          const chosen = picks[key]
          const isCorrect = chosen === line.tier
          return (
            <div key={key} className="jc2-entry-item jc2-stack-sm">
              <p className="jc2-sub-h">{line.text}</p>
              <div className="jc2-cluster-sm">
                {['hard-gate', 'core-baseline', 'flexible-pref'].map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    className={`jc2-btn jc2-btn-sm ${chosen === tier ? 'jc2-btn-primary' : ''}`}
                    onClick={() => setPicks((prev) => ({ ...prev, [key]: tier }))}
                  >
                    {tierLabels[tier]}
                  </button>
                ))}
              </div>
              {chosen && (
                <div className="jc2-inline-drawer">
                  <strong className="jc2-sub-h">
                    {isCorrect
                      ? isJa ? '的確な分類: ' : 'Accurate fit: '
                      : isJa ? `推奨分類 (${tierLabels[line.tier]}): ` : `Best fit (${tierLabels[line.tier]}): `}
                  </strong>
                  <span className="jc2-copy">{isJa && line.jaWhy ? line.jaWhy : line.why}</span>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

function MotivationInteractive({ data, isJa }) {
  const angles = data?.honestAngles || []
  const [idx, setIdx] = useState(0)
  const item = angles[idx] || angles[0]
  if (!item) return null

  return (
    <section className="jc2-panel jc2-stack-md">
      <strong className="jc2-section-h">
        {isJa ? '現実的な動機をプロの英語へ変換' : 'Practical Motivation to Spoken English'}
      </strong>

      <div className="jc2-filter-bar">
        {angles.map((a, i) => (
          <button
            key={a.id || i}
            type="button"
            className={`jc2-nav-pill ${i === idx ? 'is-active' : ''}`}
            onClick={() => setIdx(i)}
          >
            {isJa && a.jaLabel ? a.jaLabel : a.label}
          </button>
        ))}
      </div>

      <div className="jc2-note-bar">
        <span className="jc2-kicker">{isJa ? '現実的な理由' : 'Your Practical Reason'}</span>
        <p className="jc2-copy-ink">{item.privateTruth}</p>
      </div>

      <div className="jc2-grid-2">
        <div className="jc2-compare-card is-weak">
          <strong className="jc2-compare-label">
            {isJa ? '避けたい作り物の情熱' : 'Fabricated Enthusiasm'}
          </strong>
          <p className="jc2-compare-text">"{item.avoidScript}"</p>
        </div>
        <div className="jc2-compare-card is-strong">
          <div className="jc2-row-between">
            <strong className="jc2-compare-label">
              {isJa ? '自然で信頼される英語表現' : 'Credible Spoken English'}
            </strong>
            <SpeakBtn text={item.authenticSpoken} isJa={isJa} compact />
          </div>
          <p className="jc2-compare-text">"{item.authenticSpoken}"</p>
        </div>
      </div>
    </section>
  )
}

function DocumentXrayInteractive({ data, isJa }) {
  const zones = data?.zones || []
  const matrix = data?.regionMatrix || []
  const [zoneIdx, setZoneIdx] = useState(0)
  const zone = zones[zoneIdx] || zones[0]

  return (
    <div className="jc2-stack">
      {zone && (
        <section className="jc2-panel jc2-stack-md">
          <strong className="jc2-section-h">
            {isJa ? '最初の6〜7秒で採用担当が見るゾーン' : 'First-Pass Visual Scan (6-7 Second Triage)'}
          </strong>
          <div className="jc2-filter-bar">
            {zones.map((z, i) => (
              <button
                key={z.id || i}
                type="button"
                className={`jc2-nav-pill ${i === zoneIdx ? 'is-active' : ''}`}
                onClick={() => setZoneIdx(i)}
              >
                {isJa && z.jaTitle ? z.jaTitle : z.title} ({z.seconds})
              </button>
            ))}
          </div>
          <div className="jc2-grid-2">
            <div className="jc2-compare-card is-weak">
              <strong className="jc2-compare-label">
                {isJa ? '読み手が確認していること' : 'What the Reviewer Scans For'}
              </strong>
              <p className="jc2-compare-text">{zone.readerLooksFor}</p>
            </div>
            <div className="jc2-compare-card is-strong">
              <strong className="jc2-compare-label">
                {isJa ? '読みやすく整えるポイント' : 'How to Make It Immediately Clear'}
              </strong>
              <p className="jc2-compare-text">{zone.fix}</p>
            </div>
          </div>
        </section>
      )}

      {matrix.length > 0 && (
        <section className="jc2-panel jc2-stack-md">
          <strong className="jc2-section-h">
            {isJa ? '地域別の書類ルール比較' : 'International Resume & CV Conventions'}
          </strong>
          <div className="jc2-cell-grid-2">
            {matrix.map((row) => (
              <div key={row.region} className="jc2-cell-item jc2-stack-xs">
                <div className="jc2-row-between">
                  <strong className="jc2-sub-h">{row.region}</strong>
                  <span className="jc2-tag jc2-tag-brand">{row.docName}</span>
                </div>
                <p className="jc2-copy">
                  <strong>{isJa ? '長さ:' : 'Length:'}</strong> {row.length}
                  {' · '}
                  <strong>{isJa ? '写真・生年月日:' : 'Photo / DOB:'}</strong> {row.photoDob}
                </p>
                <p className="jc2-copy">{row.styleNote}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function BulletClinicInteractive({ data, isJa }) {
  const anchors = data?.anchors || []
  const makeovers = data?.makeovers || []
  const [sectorIdx, setSectorIdx] = useState(0)
  const item = makeovers[sectorIdx] || makeovers[0]

  return (
    <div className="jc2-stack">
      {anchors.length > 0 && (
        <section className="jc2-panel jc2-stack-md">
          <strong className="jc2-section-h">
            {isJa
              ? '作り物の%を使わずに成果を示す6つの事実アンカー'
              : '6 Verifiable Impact Anchors (No Fake Percentages Needed)'}
          </strong>
          <div className="jc2-cell-grid-3">
            {anchors.map((a) => (
              <div key={a.id || a.name} className="jc2-cell-item jc2-stack-xs">
                <strong className="jc2-sub-h">
                  {isJa && a.jaName ? a.jaName : a.name}
                </strong>
                <p className="jc2-copy">{a.whenToUse}</p>
                <p className="jc2-muted-note">"{a.example}"</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {item && (
        <section className="jc2-panel jc2-stack-md">
          <strong className="jc2-section-h">
            {isJa ? '業界別バレット改善比較' : 'Cross-Industry Bullet Makeover Clinic'}
          </strong>
          <div className="jc2-filter-bar">
            {makeovers.map((m, i) => (
              <button
                key={m.sector || i}
                type="button"
                className={`jc2-nav-pill ${i === sectorIdx ? 'is-active' : ''}`}
                onClick={() => setSectorIdx(i)}
              >
                {m.sector}
              </button>
            ))}
          </div>
          <div className="jc2-grid-3">
            <div className="jc2-compare-card is-weak">
              <strong className="jc2-compare-label">
                {isJa ? '曖昧な業務リスト' : 'Vague Duty List'}
              </strong>
              <p className="jc2-compare-text">{item.weak}</p>
            </div>
            <div className="jc2-compare-card is-ai">
              <strong className="jc2-compare-label">
                {isJa ? '疑われる誇張数字' : 'Inflated Metric Trap'}
              </strong>
              <p className="jc2-compare-text">{item.fakeMetric}</p>
            </div>
            <div className="jc2-compare-card is-strong">
              <strong className="jc2-compare-label">
                {isJa ? '検証可能な実績表現' : 'Verifiable Impact'}
              </strong>
              <p className="jc2-compare-text">{item.honestStrong}</p>
            </div>
          </div>
          <p className="jc2-copy">
            <strong>{isJa ? '理由:' : 'Why this works:'}</strong> {item.why}
          </p>
        </section>
      )}
    </div>
  )
}

function LetterClinicInteractive({ data, isJa }) {
  const when = data?.whenToWrite || []
  const pairs = data?.pairs || []
  const [idx, setIdx] = useState(0)
  const pair = pairs[idx] || pairs[0]

  return (
    <div className="jc2-stack">
      {when.length > 0 && (
        <section className="jc2-panel jc2-stack-md">
          <strong className="jc2-section-h">
            {isJa ? 'カバーレターが効く場面・短く済ませる場面' : 'When a Cover Letter Helps vs. When to Keep It Brief'}
          </strong>
          <div className="jc2-cell-grid-2">
            {when.map((w, i) => (
              <div key={i} className="jc2-cell-item jc2-stack-xs">
                <div className="jc2-row-between">
                  <strong className="jc2-sub-h">{w.scenario}</strong>
                  <span className="jc2-tag jc2-tag-brand">{w.recommendation}</span>
                </div>
                <p className="jc2-copy">{w.why}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {pair && (
        <section className="jc2-panel jc2-stack-md">
          <strong className="jc2-section-h">
            {isJa ? '定型お世辞 vs 具体的な根拠レター' : 'Generic Flattery vs. Specific Proof'}
          </strong>
          <div className="jc2-filter-bar">
            {pairs.map((p, i) => (
              <button
                key={p.sector || i}
                type="button"
                className={`jc2-nav-pill ${i === idx ? 'is-active' : ''}`}
                onClick={() => setIdx(i)}
              >
                {p.sector}
              </button>
            ))}
          </div>
          <div className="jc2-grid-2">
            <div className="jc2-compare-card is-ai">
              <strong className="jc2-compare-label">
                {isJa ? '定型お世辞テンプレート' : 'Generic Boilerplate'}
              </strong>
              <p className="jc2-compare-text">{pair.genericFlattery}</p>
            </div>
            <div className="jc2-compare-card is-strong">
              <strong className="jc2-compare-label">
                {isJa ? '課題に答える自然な文章' : 'Grounded Need-to-Proof Writing'}
              </strong>
              <p className="jc2-compare-text">{pair.credibleSpecific}</p>
            </div>
          </div>
          <p className="jc2-copy">{pair.why}</p>
        </section>
      )}
    </div>
  )
}

function OutreachInteractive({ data, isJa }) {
  const ties = data?.tieTypes || []
  const templates = data?.templates || []
  const [idx, setIdx] = useState(0)
  const [copied, setCopied] = useState(false)
  const tpl = templates[idx] || templates[0]

  const copyBody = () => {
    if (!tpl) return
    const text = `Subject: ${tpl.subject}\n\n${tpl.body}`
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          setCopied(true)
          window.setTimeout(() => setCopied(false), 1800)
        })
        .catch(() => {
          setCopied(false)
        })
    }
  }

  return (
    <section className="jc2-panel jc2-stack-md">
      {ties.length > 0 && (
        <div className="jc2-cell-grid-3">
          {ties.map((t, i) => (
            <div key={i} className="jc2-cell-item jc2-stack-xs">
              <strong className="jc2-sub-h">{t.type}</strong>
              <span className="jc2-meta">{t.bestFor}</span>
              <p className="jc2-copy">{t.why}</p>
            </div>
          ))}
        </div>
      )}

      {tpl && (
        <div className="jc2-panel-section jc2-stack-md">
          <div className="jc2-filter-bar">
            {templates.map((t, i) => (
              <button
                key={t.id || i}
                type="button"
                className={`jc2-nav-pill ${i === idx ? 'is-active' : ''}`}
                onClick={() => {
                  setIdx(i)
                  setCopied(false)
                }}
              >
                {t.scenario}
              </button>
            ))}
          </div>

          <div className="jc2-email-box">
            <div className="jc2-email-head jc2-row-between">
              <div>
                <strong>{isJa ? '件名:' : 'Subject:'}</strong> {tpl.subject}
              </div>
              <button type="button" className="jc2-btn jc2-btn-sm" onClick={copyBody}>
                {copied ? (isJa ? 'コピー済' : 'Copied') : isJa ? 'コピー' : 'Copy Template'}
              </button>
            </div>
            <div className="jc2-email-body">
              <pre className="jc2-email-pre">{tpl.body}</pre>
            </div>
          </div>

          <div className="jc2-inline-drawer">
            <strong>{isJa ? '配慮のポイント: ' : 'Low-pressure etiquette: '}</strong>
            <span className="jc2-copy">{tpl.etiquetteNote}</span>
          </div>
        </div>
      )}
    </section>
  )
}

function InboxSimulatorInteractive({ data, isJa }) {
  const threads = data?.threads || []
  const [idx, setIdx] = useState(0)
  const [view, setView] = useState('strong')
  const thread = threads[idx] || threads[0]
  if (!thread) return null

  return (
    <section className="jc2-panel jc2-stack-md">
      <strong className="jc2-section-h">
        {isJa ? '採用メール受信トレイ比較' : 'Recruiting & Offer Inbox Simulator'}
      </strong>

      <div className="jc2-filter-bar">
        {threads.map((th, i) => (
          <button
            key={th.id || i}
            type="button"
            className={`jc2-nav-pill ${i === idx ? 'is-active' : ''}`}
            onClick={() => setIdx(i)}
          >
            {th.scenario}
          </button>
        ))}
      </div>

      <div className="jc2-email-box">
        <div className="jc2-email-head jc2-row-between">
          <div className="jc2-stack-xs">
            <span className="jc2-meta">{thread.from}</span>
            <strong className="jc2-sub-h">{thread.subject}</strong>
          </div>
          {thread.timingRule && <span className="jc2-tag jc2-tag-brand">{thread.timingRule}</span>}
        </div>
        <div className="jc2-email-body">
          <p className="jc2-copy-ink">{thread.incoming}</p>
        </div>
      </div>

      <div className="jc2-row-between">
        <div className="jc2-segmented">
          <button type="button" className={view === 'strong' ? 'is-active' : ''} onClick={() => setView('strong')}>
            {isJa ? '明確な返信例' : 'Clear Professional Reply'}
          </button>
          <button type="button" className={view === 'bad' ? 'is-active' : ''} onClick={() => setView('bad')}>
            {isJa ? '避けたい返信例' : 'Common Pitfall'}
          </button>
        </div>
      </div>

      <div className={`jc2-compare-card ${view === 'strong' ? 'is-strong' : 'is-weak'}`}>
        <pre className="jc2-email-pre">
          {view === 'strong' ? thread.strongReply : thread.badReply}
        </pre>
      </div>

      <p className="jc2-copy">
        <strong>{isJa ? '解説:' : 'Why it works:'}</strong> {isJa && thread.jaWhy ? thread.jaWhy : thread.why}
      </p>
    </section>
  )
}

function FamilyLabInteractive({ data, isJa }) {
  const families = data?.families || []
  const quiz = data?.humblebragQuiz || []
  const [famIdx, setFamIdx] = useState(0)
  const [sampleIdx, setSampleIdx] = useState(0)
  const [quizPicks, setQuizPicks] = useState({})
  const fam = families[famIdx] || families[0]
  const samples = fam?.samples || []
  const sample = samples[sampleIdx] || samples[0]

  return (
    <div className="jc2-stack">
      {fam && (
        <section className="jc2-panel jc2-stack-md">
          <div className="jc2-filter-bar">
            {families.map((f, i) => (
              <button
                key={f.code || i}
                type="button"
                className={`jc2-nav-pill ${i === famIdx ? 'is-active' : ''}`}
                onClick={() => {
                  setFamIdx(i)
                  setSampleIdx(0)
                }}
              >
                Family {f.code}: {isJa && f.jaName ? f.jaName : f.name}
              </button>
            ))}
          </div>

          <div className="jc2-cell-grid-3">
            <div className="jc2-cell-item jc2-stack-xs">
              <span className="jc2-kicker">{isJa ? '面接官が見ている点' : 'What Interviewers Evaluate'}</span>
              <p className="jc2-copy-ink">{fam.interviewerTests}</p>
            </div>
            <div className="jc2-cell-item jc2-stack-xs">
              <span className="jc2-kicker">{isJa ? '自然な組み立て方' : 'Transferable Structure'}</span>
              <p className="jc2-copy-ink">{fam.structure}</p>
            </div>
            <div className="jc2-cell-item jc2-stack-xs">
              <span className="jc2-kicker">{isJa ? '当てはめない場面' : 'When Not to Force'}</span>
              <p className="jc2-copy-ink">{fam.whenNotToUse}</p>
            </div>
          </div>

          {sample && (
            <div className="jc2-panel-section jc2-stack-sm">
              <div className="jc2-cluster-sm">
                {samples.map((s, i) => (
                  <button
                    key={s.sector || i}
                    type="button"
                    className={`jc2-btn jc2-btn-sm ${i === sampleIdx ? 'jc2-btn-primary' : ''}`}
                    onClick={() => setSampleIdx(i)}
                  >
                    {s.sector}
                  </button>
                ))}
              </div>
              <p className="jc2-sub-h">Q: "{sample.question}"</p>
              <div className="jc2-compare-card is-strong">
                <div className="jc2-row-between">
                  <strong className="jc2-compare-label">{isJa ? '自然な口頭回答例' : 'Natural Spoken Answer'}</strong>
                  <SpeakBtn text={sample.answer} isJa={isJa} compact />
                </div>
                <p className="jc2-compare-text">"{sample.answer}"</p>
              </div>
              {sample.followUpProbe && (
                <div className="jc2-inline-drawer">
                  <strong>{isJa ? '想定される追質問: ' : 'Likely follow-up probe: '}</strong>
                  <span>"{sample.followUpProbe}"</span>
                </div>
              )}
              <p className="jc2-copy">{sample.why}</p>
            </div>
          )}
        </section>
      )}

      {quiz.length > 0 && (
        <section className="jc2-panel jc2-stack-md">
          <strong className="jc2-section-h">
            {isJa ? '見せかけの弱み (Humblebrag) 判定チェック' : 'Humblebrag vs. Candid Answer Check'}
          </strong>
          <div className="jc2-entry-list">
            {quiz.map((q, i) => {
              const pick = quizPicks[i]
              const correct = pick !== undefined && pick === q.isHumblebrag
              return (
                <div key={i} className="jc2-entry-item jc2-stack-xs">
                  <p className="jc2-sub-h">"{q.statement}"</p>
                  <div className="jc2-cluster-sm">
                    <button
                      type="button"
                      className={`jc2-btn jc2-btn-sm ${pick === true ? 'jc2-btn-primary' : ''}`}
                      onClick={() => setQuizPicks((prev) => ({ ...prev, [i]: true }))}
                    >
                      {isJa ? '不自然な自慢風弱み' : 'Disguised Praise (Backfires)'}
                    </button>
                    <button
                      type="button"
                      className={`jc2-btn jc2-btn-sm ${pick === false ? 'jc2-btn-primary' : ''}`}
                      onClick={() => setQuizPicks((prev) => ({ ...prev, [i]: false }))}
                    >
                      {isJa ? '誠実で建設的な回答' : 'Candid & Credible'}
                    </button>
                  </div>
                  {pick !== undefined && (
                    <p className="jc2-copy">
                      <strong>{correct ? (isJa ? '正解: ' : 'Correct: ') : isJa ? '注目点: ' : 'Look closer: '}</strong>
                      {isJa && q.jaWhy ? q.jaWhy : q.why}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}

function StoryLabInteractive({ data, isJa }) {
  const frameworks = data?.frameworks || []
  const pairs = data?.ownershipPairs || []
  const [pairIdx, setPairIdx] = useState(0)
  const pair = pairs[pairIdx] || pairs[0]

  return (
    <section className="jc2-panel jc2-stack-md">
      {frameworks.length > 0 && (
        <div className="jc2-cell-grid-3">
          {frameworks.map((fw) => (
            <div key={fw.name} className="jc2-cell-item jc2-stack-xs">
              <strong className="jc2-sub-h">{fw.name}</strong>
              <p className="jc2-copy-ink">{fw.steps}</p>
              <p className="jc2-copy">
                <strong>{isJa ? '向いている場面:' : 'Best for:'}</strong> {fw.bestFor}
              </p>
              <p className="jc2-muted-note">
                <strong>{isJa ? '使わない場面:' : 'Skip when:'}</strong> {fw.avoidWhen}
              </p>
            </div>
          ))}
        </div>
      )}

      {pair && (
        <div className="jc2-panel-section jc2-stack-md">
          <strong className="jc2-section-h">
            {isJa ? '「I」と「We」のバランス調整' : '"Credit the Team, Specify Your Piece" (I vs. We)'}
          </strong>
          <div className="jc2-filter-bar">
            {pairs.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`jc2-nav-pill ${i === pairIdx ? 'is-active' : ''}`}
                onClick={() => setPairIdx(i)}
              >
                {isJa ? `事例 ${i + 1}` : `Scenario ${i + 1}`}
              </button>
            ))}
          </div>
          <div className="jc2-grid-3">
            <div className="jc2-compare-card is-weak">
              <strong className="jc2-compare-label">
                {isJa ? 'Weのみで役割が不明' : 'Only "We" (Unclear Role)'}
              </strong>
              <p className="jc2-compare-text">"{pair.teamCreditOnly}"</p>
            </div>
            <div className="jc2-compare-card is-ai">
              <strong className="jc2-compare-label">
                {isJa ? '独り占めに聞こえる表現' : 'Overly Boastful'}
              </strong>
              <p className="jc2-compare-text">"{pair.boastful}"</p>
            </div>
            <div className="jc2-compare-card is-strong">
              <div className="jc2-row-between">
                <strong className="jc2-compare-label">{isJa ? '信頼されるバランス' : 'Balanced Credit + "I"'}</strong>
                <SpeakBtn text={pair.balancedIvsWe} isJa={isJa} compact />
              </div>
              <p className="jc2-compare-text">"{pair.balancedIvsWe}"</p>
            </div>
          </div>
          <p className="jc2-copy">{pair.why}</p>
        </div>
      )}
    </section>
  )
}

function SpokenClinicInteractive({ data, isJa }) {
  const trios = data?.registerTrios || []
  const drills = data?.drillPrompts || []
  const clarifying = data?.clarifyingPhrases || []
  const [trioIdx, setTrioIdx] = useState(0)
  const [drillIdx, setDrillIdx] = useState(0)
  const [roundSecs, setRoundSecs] = useState(120)
  const [remaining, setRemaining] = useState(120)
  const [running, setRunning] = useState(false)
  const [showFollowUp, setShowFollowUp] = useState(false)

  useEffect(() => {
    if (!running) return undefined
    const timer = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running])

  const trio = trios[trioIdx] || trios[0]
  const drill = drills[drillIdx] || drills[0]

  const startRound = (secs) => {
    setRoundSecs(secs)
    setRemaining(secs)
    setRunning(true)
  }

  return (
    <div className="jc2-stack">
      {trio && (
        <section className="jc2-panel jc2-stack-md">
          <strong className="jc2-section-h">
            {isJa
              ? '3つのレジスター比較: 教科書英語 vs バズワード vs 自然なアメリカ英語'
              : '3-Way Spoken Register Lab: Stiff Textbook vs. Jargon vs. Natural American'}
          </strong>
          <div className="jc2-filter-bar">
            {trios.map((t, i) => (
              <button
                key={t.context || i}
                type="button"
                className={`jc2-nav-pill ${i === trioIdx ? 'is-active' : ''}`}
                onClick={() => setTrioIdx(i)}
              >
                {t.context}
              </button>
            ))}
          </div>
          <div className="jc2-grid-3">
            <div className="jc2-compare-card is-weak">
              <strong className="jc2-compare-label">
                {isJa ? '硬すぎる教科書英語' : 'Stiff Textbook'}
              </strong>
              <p className="jc2-compare-text">"{trio.stiffEfl}"</p>
            </div>
            <div className="jc2-compare-card is-ai">
              <strong className="jc2-compare-label">
                {isJa ? '不自然なバズワード' : 'Inflated Jargon'}
              </strong>
              <p className="jc2-compare-text">"{trio.aiJargon}"</p>
            </div>
            <div className="jc2-compare-card is-strong">
              <div className="jc2-row-between">
                <strong className="jc2-compare-label">{isJa ? '自然な話し英語' : 'Natural American Spoken'}</strong>
                <SpeakBtn text={trio.naturalAmerican} isJa={isJa} compact />
              </div>
              <p className="jc2-compare-text">"{trio.naturalAmerican}"</p>
            </div>
          </div>
          <p className="jc2-copy">{trio.why}</p>
        </section>
      )}

      {drill && (
        <section className="jc2-panel jc2-stack-md">
          <div className="jc2-row-between">
            <strong className="jc2-section-h">
              {isJa
                ? '4/3/2 圧縮スピーキング練習 (120秒 → 90秒 → 60秒)'
                : '4/3/2 Spoken Compression Timer (120s → 90s → 60s)'}
            </strong>
            <span className="jc2-tag jc2-tag-brand">
              {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')} / {roundSecs}s
            </span>
          </div>

          <div className="jc2-cluster-sm">
            {drills.map((d, i) => (
              <button
                key={d.id || i}
                type="button"
                className={`jc2-btn jc2-btn-sm ${i === drillIdx ? 'jc2-btn-primary' : ''}`}
                onClick={() => {
                  setDrillIdx(i)
                  setRunning(false)
                  setRemaining(120)
                  setRoundSecs(120)
                  setShowFollowUp(false)
                }}
              >
                {d.sector}
              </button>
            ))}
          </div>

          <p className="jc2-sub-h">"{drill.prompt}"</p>

          <div className="jc2-cluster-sm">
            <button type="button" className="jc2-btn jc2-btn-sm jc2-btn-primary" onClick={() => startRound(120)}>
              {isJa ? '1回目: 120秒' : 'Round 1: 120s'}
            </button>
            <button type="button" className="jc2-btn jc2-btn-sm" onClick={() => startRound(90)}>
              {isJa ? '2回目: 90秒' : 'Round 2: 90s'}
            </button>
            <button type="button" className="jc2-btn jc2-btn-sm" onClick={() => startRound(60)}>
              {isJa ? '3回目: 60秒' : 'Round 3: 60s'}
            </button>
            {running && (
              <button type="button" className="jc2-btn jc2-btn-sm" onClick={() => setRunning(false)}>
                {isJa ? '一時停止' : 'Pause'}
              </button>
            )}
            <button type="button" className="jc2-btn jc2-btn-sm" onClick={() => setShowFollowUp((v) => !v)}>
              {showFollowUp ? (isJa ? '追質問を隠す' : 'Hide Follow-Up') : isJa ? '追質問を見る' : 'Show Follow-Up'}
            </button>
          </div>

          {showFollowUp && (
            <div className="jc2-inline-drawer">
              <strong>{isJa ? '面接官からの追質問: ' : 'Interviewer follow-up: '}</strong>
              <span>"{drill.followUp}"</span>
            </div>
          )}
        </section>
      )}

      {clarifying.length > 0 && (
        <section className="jc2-panel jc2-stack-md">
          <strong className="jc2-section-h">
            {isJa ? '聞き返し・考える時間を自然にとる英語フレーズ' : 'Natural Clarifying & Thinking-Time Phrases'}
          </strong>
          <div className="jc2-cell-grid-2">
            {clarifying.map((c, i) => (
              <div key={i} className="jc2-cell-item jc2-stack-xs">
                <div className="jc2-row-between">
                  <span className="jc2-tag jc2-tag-brand">{c.situation}</span>
                  <SpeakBtn text={c.phrase} isJa={isJa} compact />
                </div>
                <p className="jc2-sub-h">"{c.phrase}"</p>
                {isJa && c.jaNote && <p className="jc2-copy">{c.jaNote}</p>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function IndustryMatrixInteractive({ data, profileIndustry, isJa }) {
  const sectors = data?.sectors || []
  const defaultIdx = Math.max(0, sectors.findIndex((s) => s.id === profileIndustry))
  const [idx, setIdx] = useState(defaultIdx)
  const sector = sectors[idx] || sectors[0]
  if (!sector) return null

  return (
    <section className="jc2-panel jc2-stack-md">
      <strong className="jc2-section-h">
        {isJa ? '8業界別: 共通コミュニケーション原則 vs 業界固有の選考形式' : '8-Industry Explorer: Universal Principles vs. Sector Formats'}
      </strong>

      <div className="jc2-filter-bar">
        {sectors.map((s, i) => (
          <button
            key={s.id || i}
            type="button"
            className={`jc2-nav-pill ${i === idx ? 'is-active' : ''}`}
            onClick={() => setIdx(i)}
          >
            {isJa && s.jaName ? s.jaName : s.name}
          </button>
        ))}
      </div>

      <div className="jc2-cell-grid-2">
        <div className="jc2-cell-item jc2-stack-xs">
          <span className="jc2-kicker">{isJa ? '全業界で共通する力' : 'Universal Communication Principles'}</span>
          <p className="jc2-copy-ink">{sector.universalPrinciples}</p>
        </div>
        <div className="jc2-cell-item jc2-stack-xs">
          <span className="jc2-kicker">{isJa ? 'この業界特有の選考・実技' : 'Sector-Specific Hiring Formats'}</span>
          <p className="jc2-copy-ink">{sector.sectorSpecifics}</p>
        </div>
      </div>

      <div className="jc2-inline-drawer jc2-stack-xs">
        <p className="jc2-copy-ink">
          <strong>{isJa ? '主な評価形式:' : 'Evaluation:'}</strong> {sector.commonEvaluation}
        </p>
        <p className="jc2-copy-ink">
          <strong>{isJa ? '英語での伝え方:' : 'Communication tip:'}</strong> {sector.communicationTip}
        </p>
      </div>
    </section>
  )
}

function MockBridgeInteractive({ data, isJa }) {
  const fade = data?.fadeStages || []
  const rubric = data?.rubric || []
  return (
    <div className="jc2-stack">
      {fade.length > 0 && (
        <section className="jc2-panel jc2-stack-md">
          <div className="jc2-cell-grid-3">
            {fade.map((st, i) => (
              <div key={i} className="jc2-cell-item jc2-stack-xs">
                <span className="jc2-tag jc2-tag-brand">{st.level}</span>
                <strong className="jc2-sub-h">{isJa && st.jaTitle ? st.jaTitle : st.title}</strong>
                <p className="jc2-copy">{st.scaffolding}</p>
                <p className="jc2-copy-ink">{isJa && st.jaGoal ? st.jaGoal : st.goal}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {rubric.length > 0 && (
        <section className="jc2-panel jc2-stack-md">
          <strong className="jc2-section-h">
            {isJa ? '模擬面接後の7つの振り返り基準' : '7 Observable Post-Interview Review Criteria'}
          </strong>
          <div className="jc2-cell-grid-2">
            {rubric.map((r) => (
              <div key={r.id} className="jc2-cell-item jc2-stack-xs">
                <strong className="jc2-sub-h">{isJa && r.jaName ? r.jaName : r.name}</strong>
                <p className="jc2-copy-ink">{r.questionToAskYourself}</p>
                <p className="jc2-muted-note">
                  <strong>{isJa ? '注意点:' : 'Watch for:'}</strong> {r.redFlag}
                </p>
              </div>
            ))}
          </div>
          {data?.disclaimer && (
            <p className="jc2-muted-note">
              {isJa ? data.disclaimer.ja : data.disclaimer.en}
            </p>
          )}
        </section>
      )}
    </div>
  )
}

function NegotiationLabInteractive({ data, isJa }) {
  const table = data?.compTable || []
  const scenarios = data?.scenarios || []
  const [idx, setIdx] = useState(0)
  const sc = scenarios[idx] || scenarios[0]

  return (
    <div className="jc2-stack">
      {table.length > 0 && (
        <section className="jc2-panel jc2-stack-md">
          <strong className="jc2-section-h">
            {isJa ? '業界別の交渉可能な条件と法的背景' : 'Cross-Sector Compensation & Negotiable Levers'}
          </strong>
          <div className="jc2-cell-grid-2">
            {table.map((row) => (
              <div key={row.sector} className="jc2-cell-item jc2-stack-xs">
                <strong className="jc2-sub-h">{row.sector}</strong>
                <p className="jc2-copy-ink">
                  <strong>{isJa ? '主な項目:' : 'Primary levers:'}</strong> {row.primaryLevers}
                </p>
                <p className="jc2-copy">
                  <strong>{isJa ? '柔軟性:' : 'Flexibility:'}</strong> {row.typicalFlexibility}
                </p>
                <p className="jc2-muted-note">{row.legalContext}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {sc && (
        <section className="jc2-panel jc2-stack-md">
          <strong className="jc2-section-h">
            {isJa ? '条件交渉フレーズ比較 (防御的 vs 協働的)' : 'Negotiation Dialogue Lab (Defensive vs. Collaborative)'}
          </strong>
          <div className="jc2-filter-bar">
            {scenarios.map((s, i) => (
              <button
                key={s.id || i}
                type="button"
                className={`jc2-nav-pill ${i === idx ? 'is-active' : ''}`}
                onClick={() => setIdx(i)}
              >
                {isJa ? `場面 ${i + 1}` : `Scenario ${i + 1}`}
              </button>
            ))}
          </div>
          <p className="jc2-sub-h">{sc.prompt}</p>
          <div className="jc2-grid-2">
            <div className="jc2-compare-card is-weak">
              <strong className="jc2-compare-label">
                {isJa ? '角が立つ / 準備不足の返答' : 'Defensive or Under-Prepared'}
              </strong>
              <p className="jc2-compare-text">"{sc.defensiveReply}"</p>
            </div>
            <div className="jc2-compare-card is-strong">
              <div className="jc2-row-between">
                <strong className="jc2-compare-label">{isJa ? '協働的でプロらしい交渉表現' : 'Collaborative, Evidence-Backed'}</strong>
                <SpeakBtn text={sc.relationalReply} isJa={isJa} compact />
              </div>
              <p className="jc2-compare-text">"{sc.relationalReply}"</p>
            </div>
          </div>
          <p className="jc2-copy">{sc.why}</p>
        </section>
      )}
    </div>
  )
}

export default function JobsLessonWorkspace({
  lesson,
  mode = 'study',
  state,
  onSaveNote,
  onToggleComplete,
  onSaveToCareerKit,
}) {
  const { language } = useLanguage()
  const isJa = language === 'ja'
  const stage = getJobsStage(lesson.stageId)
  const lessonIndex = JOBS_LESSONS.findIndex((l) => l.id === lesson.id)
  const prevLesson = lessonIndex > 0 ? JOBS_LESSONS[lessonIndex - 1] : null
  const nextLesson = lessonIndex >= 0 && lessonIndex < JOBS_LESSONS.length - 1 ? JOBS_LESSONS[lessonIndex + 1] : null

  const isCompleted = (state.completedLessons || []).includes(lesson.id)
  const savedDraft = (state.lessonNotes && state.lessonNotes[lesson.id]) || ''

  const [draft, setDraft] = useState(savedDraft)
  const [checkPick, setCheckPick] = useState(null)
  const [showStarter, setShowStarter] = useState(false)
  const [savedNotice, setSavedNotice] = useState('')
  const [listening, setListening] = useState(false)
  const recRef = useRef(null)

  useEffect(() => {
    setDraft(savedDraft)
  }, [lesson.id, savedDraft])

  useEffect(() => {
    return () => {
      stopSpeech()
      if (recRef.current) {
        try {
          recRef.current.stop()
        } catch {
          // ignore
        }
      }
    }
  }, [])

  const handleDraftChange = (val) => {
    setDraft(val)
    onSaveNote(lesson.id, val)
  }

  const toggleDictation = () => {
    if (listening && recRef.current) {
      recRef.current.stop()
      setListening(false)
      return
    }
    const SpeechRec = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)
    if (!SpeechRec) return
    const rec = new SpeechRec()
    rec.lang = 'en-US'
    rec.continuous = false
    rec.interimResults = false
    rec.onresult = (evt) => {
      const transcript = evt.results?.[0]?.[0]?.transcript || ''
      if (transcript) {
        const nextVal = draft ? `${draft.trim()} ${transcript}` : transcript
        handleDraftChange(nextVal)
      }
    }
    rec.onend = () => setListening(false)
    rec.onerror = () => setListening(false)
    recRef.current = rec
    setListening(true)
    rec.start()
  }

  const handleWorkspaceAction = () => {
    const action = lesson.practice?.workspaceAction
    if (!action) return
    if (action.saveTarget && draft.trim()) {
      onSaveToCareerKit(action.saveTarget, draft.trim(), lesson)
      setSavedNotice(isJa ? 'キャリアキットへ保存しました。' : 'Saved to your Career Kit & Story Bank.')
      window.setTimeout(() => setSavedNotice(''), 3000)
    } else if (action.targetSection) {
      window.location.hash = jobsHash(action.targetSection)
    }
  }

  const hasSpeechRec =
    typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)

  const renderInteractive = () => {
    const data = lesson.study?.interactive
    if (!data) return null
    switch (lesson.kind) {
      case 'funnel-decoder':
        return <FunnelDecoderInteractive data={data} isJa={isJa} />
      case 'jd-annotator':
        return <JdAnnotatorInteractive data={data} isJa={isJa} />
      case 'motivation-builder':
        return <MotivationInteractive data={data} isJa={isJa} />
      case 'document-xray':
        return <DocumentXrayInteractive data={data} isJa={isJa} />
      case 'bullet-clinic':
        return <BulletClinicInteractive data={data} isJa={isJa} />
      case 'letter-clinic':
        return <LetterClinicInteractive data={data} isJa={isJa} />
      case 'outreach-workshop':
        return <OutreachInteractive data={data} isJa={isJa} />
      case 'inbox-simulator':
        return <InboxSimulatorInteractive data={data} isJa={isJa} />
      case 'family-lab':
        return <FamilyLabInteractive data={data} isJa={isJa} />
      case 'story-lab':
        return <StoryLabInteractive data={data} isJa={isJa} />
      case 'spoken-clinic':
        return <SpokenClinicInteractive data={data} isJa={isJa} />
      case 'industry-matrix':
        return <IndustryMatrixInteractive data={data} profileIndustry={state.profile?.industry} isJa={isJa} />
      case 'mock-bridge':
        return <MockBridgeInteractive data={data} isJa={isJa} />
      case 'negotiation-lab':
        return <NegotiationLabInteractive data={data} isJa={isJa} />
      default:
        return null
    }
  }

  return (
    <div className="jc2-stack">
      <div className="jc2-row-between">
        <a href={jobsHash('curriculum')} className="jc2-btn jc2-btn-sm">
          {isJa ? '← 全6ステージ一覧' : '← All 6 Stages'}
        </a>
        <nav className="jc2-segmented" aria-label={isJa ? '学習モード切替' : 'Lesson mode'}>
          <a
            href={jobsHash('curriculum', { lesson: lesson.id, mode: 'study' })}
            className={mode === 'study' ? 'is-active' : ''}
            aria-current={mode === 'study' ? 'page' : undefined}
          >
            {isJa ? '学ぶ (Study)' : 'Study'}
          </a>
          <a
            href={jobsHash('curriculum', { lesson: lesson.id, mode: 'practice' })}
            className={mode === 'practice' ? 'is-active' : ''}
            aria-current={mode === 'practice' ? 'page' : undefined}
          >
            {isJa ? '実践 (Practice)' : 'Practice'}
          </a>
        </nav>
      </div>

      <header className="jc2-view-head">
        <div className="jc2-cluster-sm">
          <span className="jc2-eyebrow">
            {isJa
              ? `ステージ ${stage?.number || 1} · レッスン ${lesson.number} · 約${lesson.estimatedMinutes}分`
              : `Stage ${stage?.number || 1} · Lesson ${lesson.number} · ~${lesson.estimatedMinutes} min`}
          </span>
          {isCompleted && (
            <span className="jc2-tag jc2-tag-brand">{isJa ? '完了' : 'Completed'}</span>
          )}
        </div>
        <h1>{isJa ? lesson.jaTitle : lesson.title}</h1>
        <p>{isJa ? lesson.jaSubtitle : lesson.subtitle}</p>
      </header>

      {mode === 'study' ? (
        <div className="jc2-stack">
          <section className="jc2-panel jc2-stack-sm">
            <h2 className="jc2-section-h">
              {isJa ? '本質と採用側の前提' : 'Core Principle'}
            </h2>
            <p className="jc2-copy-ink">{lesson.study.coreInsight.en}</p>
            {isJa && lesson.study.coreInsight.ja && (
              <div className="jc2-panel-section">
                <p className="jc2-copy">{lesson.study.coreInsight.ja}</p>
              </div>
            )}
          </section>

          {lesson.study.employerLens?.points?.length > 0 && (
            <section className="jc2-panel jc2-stack-md">
              <h2 className="jc2-section-h">
                {isJa && lesson.study.employerLens.jaTitle
                  ? lesson.study.employerLens.jaTitle
                  : lesson.study.employerLens.title}
              </h2>
              <div className="jc2-cell-grid-2">
                {lesson.study.employerLens.points.map((pt, i) => (
                  <div key={i} className="jc2-cell-item jc2-stack-xs">
                    <strong className="jc2-sub-h">
                      {isJa && pt.jaLabel ? pt.jaLabel : pt.label}
                    </strong>
                    <p className="jc2-copy">
                      {isJa && pt.jaDetail ? pt.jaDetail : pt.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {renderInteractive()}

          {lesson.study.contrasts?.length > 0 && (
            <section className="jc2-panel jc2-stack-md">
              <h2 className="jc2-section-h">
                {isJa ? '言い換え比較 (弱い表現 vs 信頼される表現)' : 'Real-World Communication Contrasts'}
              </h2>
              <div className="jc2-entry-list">
                {lesson.study.contrasts.map((c, i) => (
                  <div key={i} className="jc2-entry-item jc2-stack-sm">
                    <strong className="jc2-sub-h">{c.context}</strong>
                    <div className={c.aiTrap ? 'jc2-grid-3' : 'jc2-grid-2'}>
                      <div className="jc2-compare-card is-weak">
                        <strong className="jc2-compare-label">
                          {isJa ? '伝わりにくい例' : 'Weak / Unclear'}
                        </strong>
                        <p className="jc2-compare-text">"{c.weak}"</p>
                      </div>
                      {c.aiTrap && (
                        <div className="jc2-compare-card is-ai">
                          <strong className="jc2-compare-label">
                            {isJa ? '誇張・定型バズワード' : 'Inflated Boilerplate'}
                          </strong>
                          <p className="jc2-compare-text">"{c.aiTrap}"</p>
                        </div>
                      )}
                      <div className="jc2-compare-card is-strong">
                        <div className="jc2-row-between">
                          <strong className="jc2-compare-label">
                            {isJa ? '自然で信頼される例' : 'Clear & Credible'}
                          </strong>
                          {c.speakable && <SpeakBtn text={c.strong} isJa={isJa} compact />}
                        </div>
                        <p className="jc2-compare-text">"{c.strong}"</p>
                      </div>
                    </div>
                    <p className="jc2-copy">{isJa && c.jaWhy ? c.jaWhy : c.why}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {lesson.study.phrases?.length > 0 && (
            <section className="jc2-panel jc2-stack-md">
              <h2 className="jc2-section-h">
                {isJa ? '応用できる自然なアメリカ英語フレーズ' : 'Natural American English Phrases'}
              </h2>
              <div className="jc2-cell-grid-2">
                {lesson.study.phrases.map((ph, i) => (
                  <div key={i} className="jc2-cell-item jc2-stack-xs">
                    <div className="jc2-row-between">
                      <span className="jc2-tag jc2-tag-brand">{ph.register}</span>
                      <SpeakBtn text={ph.phrase} isJa={isJa} compact />
                    </div>
                    <p className="jc2-sub-h">"{ph.phrase}"</p>
                    <p className="jc2-copy">{isJa && ph.jaNote ? ph.jaNote : ph.note}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {lesson.study.regionalWatch && (
            <div className="jc2-note-bar">
              <strong>{isJa ? '地域・文化ごとの違い: ' : 'Regional convention note: '}</strong>
              {isJa && lesson.study.regionalWatch.ja
                ? lesson.study.regionalWatch.ja
                : lesson.study.regionalWatch.en}
            </div>
          )}

          <div className="jc2-row-between">
            <a href={jobsHash('curriculum', { lesson: lesson.id, mode: 'practice' })} className="jc2-btn jc2-btn-primary">
              {isJa ? 'Practiceで自分の言葉を作る →' : 'Continue to Practice →'}
            </a>
            {nextLesson && (
              <a href={jobsHash('curriculum', { lesson: nextLesson.id, mode: 'study' })} className="jc2-btn">
                {isJa ? `次のレッスン: ${nextLesson.jaTitle} →` : `Next: ${nextLesson.title} →`}
              </a>
            )}
          </div>
        </div>
      ) : (
        <div className="jc2-stack">
          {lesson.practice?.quickCheck && (
            <section className="jc2-panel jc2-stack-md">
              <div className="jc2-stack-xs">
                <span className="jc2-eyebrow">{isJa ? '判断チェック' : 'Judgment Check'}</span>
                <h2 className="jc2-section-h">
                  {isJa && lesson.practice.quickCheck.jaQuestion
                    ? lesson.practice.quickCheck.jaQuestion
                    : lesson.practice.quickCheck.question}
                </h2>
              </div>

              <div className="jc2-stack-sm">
                {lesson.practice.quickCheck.options.map((opt, idx) => {
                  const isPicked = checkPick === idx
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`jc2-btn jc2-btn-wrap ${isPicked ? 'jc2-btn-primary' : ''}`}
                      onClick={() => setCheckPick(idx)}
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </button>
                  )
                })}
              </div>

              {checkPick !== null && (
                <div className="jc2-inline-drawer jc2-stack-xs">
                  <strong className="jc2-sub-h">
                    {checkPick === lesson.practice.quickCheck.correctIndex
                      ? isJa ? '的確な判断です' : 'Sound judgment'
                      : isJa ? '原則を確認しましょう' : 'Revisit the core principle'}
                  </strong>
                  <p className="jc2-copy-ink">
                    {isJa && lesson.practice.quickCheck.jaExplanation
                      ? lesson.practice.quickCheck.jaExplanation
                      : lesson.practice.quickCheck.explanation}
                  </p>
                </div>
              )}
            </section>
          )}

          <section className="jc2-panel jc2-stack-md">
            <div className="jc2-row-between">
              <h2 className="jc2-section-h">
                {isJa && lesson.practice?.jaTitle ? lesson.practice.jaTitle : lesson.practice?.title}
              </h2>
              {state.profile?.targetRole && (
                <span className="jc2-tag jc2-tag-brand">
                  {isJa ? `対象職種: ${state.profile.targetRole}` : `Target Role: ${state.profile.targetRole}`}
                </span>
              )}
            </div>

            <p className="jc2-copy-ink">
              {isJa && lesson.practice?.jaPrompt ? lesson.practice.jaPrompt : lesson.practice?.prompt}
            </p>

            {lesson.practice?.sampleStarter && (
              <div className="jc2-stack-xs">
                <div>
                  <button
                    type="button"
                    className="jc2-btn jc2-btn-sm"
                    onClick={() => setShowStarter((v) => !v)}
                  >
                    {showStarter
                      ? isJa ? '書き出しの構成例を隠す' : 'Hide Structural Starter'
                      : isJa ? '書き出しの構成例を見る' : 'Show Structural Starter'}
                  </button>
                </div>
                {showStarter && (
                  <div className="jc2-inline-drawer">
                    <p className="jc2-copy-ink jc2-prewrap">{lesson.practice.sampleStarter}</p>
                  </div>
                )}
              </div>
            )}

            <div className="jc2-field jc2-field-tight">
              <label htmlFor={`draft-${lesson.id}`}>
                {isJa ? '自分の経験・言葉で書く (自動保存)' : 'Draft in Your Own Words (Auto-Saved)'}
              </label>
              <textarea
                id={`draft-${lesson.id}`}
                className="jc2-textarea"
                rows={7}
                value={draft}
                onChange={(e) => handleDraftChange(e.target.value)}
                placeholder={
                  isJa
                    ? '暗記スクリプトではなく、ご自身の実際の経験や考えを率直な英語で書いてみましょう...'
                    : 'Write naturally from your own real experience...'
                }
              />
            </div>

            <div className="jc2-cluster">
              {hasSpeechRec && (
                <button type="button" className="jc2-btn jc2-btn-sm" onClick={toggleDictation}>
                  {listening ? (isJa ? '音声入力を停止' : 'Stop Dictation') : isJa ? '英語で音声入力' : 'Dictate (en-US)'}
                </button>
              )}
              <button
                type="button"
                className={`jc2-btn jc2-btn-sm ${isCompleted ? 'is-selected' : 'jc2-btn-primary'}`}
                onClick={() => onToggleComplete(lesson.id)}
              >
                {isCompleted
                  ? isJa ? '✓ 実践完了済み' : '✓ Marked Complete'
                  : isJa ? '実践を完了にする' : 'Mark Practice Complete'}
              </button>
              {lesson.practice?.workspaceAction && (
                <button
                  type="button"
                  className="jc2-btn jc2-btn-sm"
                  onClick={handleWorkspaceAction}
                  disabled={Boolean(lesson.practice.workspaceAction.saveTarget) && !draft.trim()}
                >
                  {isJa && lesson.practice.workspaceAction.jaLabel
                    ? lesson.practice.workspaceAction.jaLabel
                    : lesson.practice.workspaceAction.label}
                </button>
              )}
              {lesson.practice?.workspaceAction?.targetSection && lesson.practice.workspaceAction.saveTarget && (
                <a href={jobsHash(lesson.practice.workspaceAction.targetSection)} className="jc2-btn jc2-btn-sm">
                  {isJa ? '保存先を開く →' : 'Open Workspace →'}
                </a>
              )}
            </div>

            {savedNotice && (
              <p role="status" className="jc2-note-bar jc2-note-bar-brand">
                {savedNotice}
              </p>
            )}

            {lesson.practice?.checklist?.length > 0 && (
              <div className="jc2-panel-section jc2-stack-xs">
                <strong className="jc2-sub-h">
                  {isJa ? 'セルフレビュー確認リスト' : 'Self-Review Checklist'}
                </strong>
                <ul className="jc2-checklist">
                  {lesson.practice.checklist.map((item, idx) => (
                    <li key={idx}>{isJa && item.ja ? item.ja : item.en}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <div className="jc2-row-between">
            {prevLesson ? (
              <a href={jobsHash('curriculum', { lesson: prevLesson.id, mode: 'study' })} className="jc2-btn">
                {isJa ? `← 前: ${prevLesson.jaTitle}` : `← Prev: ${prevLesson.title}`}
              </a>
            ) : (
              <span />
            )}
            {nextLesson ? (
              <a href={jobsHash('curriculum', { lesson: nextLesson.id, mode: 'study' })} className="jc2-btn jc2-btn-primary">
                {isJa ? `次へ: ${nextLesson.jaTitle} →` : `Next: ${nextLesson.title} →`}
              </a>
            ) : (
              <a href={jobsHash('mock')} className="jc2-btn jc2-btn-primary">
                {isJa ? '模擬面接シミュレーターへ →' : 'Proceed to Mock Interview →'}
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
