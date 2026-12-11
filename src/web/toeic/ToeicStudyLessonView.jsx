import { useState } from 'react'
import Part1PhotoStudio from './components/Part1PhotoStudio'
import Part2ResponseLab from './components/Part2ResponseLab'
import ToeicAudioConsole from './components/ToeicAudioConsole'
import ToeicGraphicCard from './components/ToeicGraphicCard'
import Part5SentenceParser from './components/Part5SentenceParser'
import Part6CohesionDesk from './components/Part6CohesionDesk'
import RealisticDocumentCard from './components/RealisticDocumentCard'
import { toeicHash } from './toeicNavigation'

function formatPartHeader(lesson, ja) {
  if (lesson.part === 0) return ja ? '基礎スキル' : 'Core Skills'
  return ja ? lesson.jaPartLabel || `Part ${lesson.part}` : lesson.partLabel || `Part ${lesson.part}`
}

export default function ToeicStudyLessonView({
  lesson,
  section,
  isCompleted,
  onToggleComplete,
  nextLesson,
  language = 'en',
}) {
  const ja = language === 'ja'
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState(false)
  const [activeDocIdx, setActiveDocIdx] = useState(0)

  const handleSelect = (keyId, choice) => {
    if (checked) return
    setAnswers((prev) => ({ ...prev, [keyId]: choice }))
  }

  const labItems =
    lesson.labType === 'part1' || lesson.labType === 'part2' || lesson.labType === 'part5'
      ? lesson.items || []
      : lesson.labType === 'part6'
        ? lesson.blanks || []
        : lesson.questions || []

  const totalCount = labItems.length
  const answeredCount = labItems.filter((item) => {
    const id = item.id ?? item.number
    return Boolean(answers[id])
  }).length
  const correctCount = checked
    ? labItems.filter((item) => {
        const id = item.id ?? item.number
        return answers[id] === item.correctKey
      }).length
    : 0

  return (
    <div>
      <header className="tc-page-head">
        <div className="tc-page-head-row">
          <div>
            <p className="tc-page-meta">
              {formatPartHeader(lesson, ja)} · ~{lesson.minutes} {ja ? '分' : 'min'}
              {isCompleted ? ` · ${ja ? '完了済み' : 'Completed'}` : ''}
            </p>
            <h1>{ja ? lesson.jaTitle || lesson.title : lesson.title}</h1>
          </div>
          <a className="tc-back-link" href={toeicHash(section, { mode: 'study' })}>
            <span aria-hidden="true">←</span>
            <span>
              {ja
                ? `${section === 'listening' ? 'リスニング' : 'リーディング'}一覧`
                : `All ${section === 'listening' ? 'Listening' : 'Reading'} lessons`}
            </span>
          </a>
        </div>
        <p className="tc-page-lead">{ja ? lesson.jaSummary || lesson.summary : lesson.summary}</p>
      </header>

      {/* Quick Check Interactive Workspace (Above the Fold) */}
      <section className="tc-section-first">
        <div className="tc-section-head">
          <h2 className="tc-section-title">
            {ja ? '実戦チェック' : 'Quick Check'}
          </h2>
          <span className="tc-section-hint">
            {answeredCount} / {totalCount} {ja ? '選択済み' : 'answered'}
          </span>
        </div>

        {lesson.labType === 'part1' && (
          <div className="tc-stack">
            {lesson.items.map((item) => (
              <Part1PhotoStudio
                key={item.id}
                questionNumber={item.questionNumber}
                photo={item.photo}
                audioSrc={item.audioSrc}
                accents={item.accents}
                options={item.options}
                correctKey={item.correctKey}
                mode="study"
                selectedKey={answers[item.id] ?? null}
                onSelect={(choice) => handleSelect(item.id, choice)}
                showFeedback={checked}
                language={language}
              />
            ))}
          </div>
        )}

        {lesson.labType === 'part2' && (
          <div className="tc-stack">
            {lesson.items.map((item) => (
              <Part2ResponseLab
                key={item.id}
                questionNumber={item.questionNumber}
                audioSrc={item.audioSrc}
                accents={item.accents}
                promptText={item.promptText}
                promptCategory={item.promptCategory}
                jaPromptCategory={item.jaPromptCategory}
                indirectPattern={item.indirectPattern}
                jaIndirectPattern={item.jaIndirectPattern}
                options={item.options}
                correctKey={item.correctKey}
                mode="study"
                selectedKey={answers[item.id] ?? null}
                onSelect={(choice) => handleSelect(item.id, choice)}
                showFeedback={checked}
                language={language}
              />
            ))}
          </div>
        )}

        {lesson.labType === 'part34' && (
          <div className="tc-stack">
            <ToeicAudioConsole
              key={lesson.audioSrc}
              src={lesson.audioSrc}
              title={ja ? `Part ${lesson.part} 音声トラック` : `Part ${lesson.part} Audio Track`}
              accents={lesson.accents}
              turns={lesson.turns}
              allowTranscript={true}
              defaultTranscriptOpen={false}
              language={language}
            />

            <div className={lesson.graphic ? 'tc-stimulus-split' : ''}>
              {lesson.graphic && (
                <ToeicGraphicCard graphic={lesson.graphic} showBridge={checked} language={language} />
              )}
              <div className="tc-q-stack">
                {lesson.questions.map((q) => (
                  <div key={q.number} className="tc-q-block">
                    <div className="tc-q-head">
                      <div className="tc-item-meta">
                        <strong>Q{q.number}</strong>
                        {q.isGraphic && <span>· {ja ? '図表参照' : 'Graphic'}</span>}
                        {q.isIntention && <span>· {ja ? '話者の意図' : 'Speaker intent'}</span>}
                      </div>
                    </div>
                    <p className="tc-q-prompt" lang="en">{q.prompt}</p>
                    <div className="tc-options" role="radiogroup" aria-label={`Question ${q.number}`}>
                      {q.options.map((opt) => {
                        const picked = answers[q.number] === opt.key
                        const isCorrect = checked && opt.key === q.correctKey
                        const isWrong = checked && picked && opt.key !== q.correctKey
                        const cls = `tc-option${picked && !checked ? ' is-selected' : ''}${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            role="radio"
                            aria-checked={picked}
                            className={cls}
                            onClick={() => handleSelect(q.number, opt.key)}
                          >
                            <span className="tc-option-key">{opt.key}</span>
                            <span className="tc-option-body">
                              <span lang="en">{opt.text}</span>
                              {checked && (opt.explain || opt.jaExplain) && (
                                <span className="tc-option-explain">
                                  {ja ? opt.jaExplain || opt.explain : opt.explain}
                                </span>
                              )}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {lesson.labType === 'part5' && (
          <div className="tc-stack">
            {lesson.items.map((item) => (
              <Part5SentenceParser
                key={item.id}
                questionNumber={item.questionNumber}
                sentence={item.sentence}
                chunks={item.chunks}
                options={item.options}
                correctKey={item.correctKey}
                skillTag={item.skillTag}
                jaSkillTag={item.jaSkillTag}
                l1Trap={item.l1Trap}
                jaL1Trap={item.jaL1Trap}
                mode="study"
                selectedKey={answers[item.id] ?? null}
                onSelect={(choice) => handleSelect(item.id, choice)}
                showFeedback={checked}
                language={language}
              />
            ))}
          </div>
        )}

        {lesson.labType === 'part6' && (
          <Part6CohesionDesk
            key={lesson.id}
            doc={lesson.doc}
            blanks={lesson.blanks}
            answers={answers}
            onSelect={(blankNum, choice) => handleSelect(blankNum, choice)}
            showFeedback={checked}
            mode="study"
            language={language}
          />
        )}

        {lesson.labType === 'part7' && (
          <div className="tc-stimulus-split">
            <div>
              {lesson.docs.length > 1 && (
                <div className="tc-doc-tabs" role="tablist" aria-label="Workplace documents">
                  {lesson.docs.map((doc, idx) => (
                    <button
                      key={doc.id}
                      type="button"
                      role="tab"
                      aria-selected={activeDocIdx === idx}
                      className={`tc-part-tab${activeDocIdx === idx ? ' is-active' : ''}`}
                      onClick={() => setActiveDocIdx(idx)}
                    >
                      {doc.tabLabel || `Doc ${idx + 1}`}
                    </button>
                  ))}
                </div>
              )}
              <RealisticDocumentCard
                doc={lesson.docs[activeDocIdx] || lesson.docs[0]}
                evidenceHighlights={
                  checked
                    ? lesson.questions.flatMap((q) => q.evidence || [])
                    : []
                }
                allowHighlights={checked}
              />
            </div>

            <div className="tc-q-stack">
              {lesson.questions.map((q) => (
                <div key={q.number} className="tc-q-block">
                  <div className="tc-q-head">
                    <div className="tc-item-meta">
                      <strong>Q{q.number}</strong>
                    </div>
                    {lesson.docs.length > 1 && typeof q.docIndex === 'number' && (
                      <button
                        type="button"
                        className="tc-btn tc-btn-sm"
                        onClick={() => setActiveDocIdx(q.docIndex)}
                      >
                        {ja ? `${lesson.docs[q.docIndex]?.tabLabel} を開く` : `View ${lesson.docs[q.docIndex]?.tabLabel}`}
                      </button>
                    )}
                  </div>
                  <p className="tc-q-prompt" lang="en">{q.prompt}</p>
                  <div className="tc-options" role="radiogroup" aria-label={`Question ${q.number}`}>
                    {q.options.map((opt) => {
                      const picked = answers[q.number] === opt.key
                      const isCorrect = checked && opt.key === q.correctKey
                      const isWrong = checked && picked && opt.key !== q.correctKey
                      const cls = `tc-option${picked && !checked ? ' is-selected' : ''}${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          role="radio"
                          aria-checked={picked}
                          className={cls}
                          onClick={() => handleSelect(q.number, opt.key)}
                        >
                          <span className="tc-option-key">{opt.key}</span>
                          <span className="tc-option-body">
                            <span lang="en">{opt.text}</span>
                            {checked && (opt.explain || opt.jaExplain) && (
                              <span className="tc-option-explain">
                                {ja ? opt.jaExplain || opt.explain : opt.explain}
                              </span>
                            )}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="tc-footer-bar">
          <div className="tc-action-row">
            <button
              type="button"
              className="tc-btn tc-btn-primary"
              onClick={() => setChecked(true)}
            >
              {checked
                ? (ja ? `結果: ${correctCount} / ${totalCount} 正解` : `Checked: ${correctCount} / ${totalCount} correct`)
                : (ja ? '解説を見る' : 'Check Answers')}
            </button>
            {checked && (
              <button
                type="button"
                className="tc-btn"
                onClick={() => {
                  setAnswers({})
                  setChecked(false)
                }}
              >
                {ja ? '解き直す' : 'Try Again'}
              </button>
            )}
          </div>

          <div className="tc-action-row">
            <button
              type="button"
              className="tc-btn"
              onClick={() => onToggleComplete?.(lesson.id)}
            >
              {isCompleted
                ? (ja ? '✓ 完了済み' : '✓ Completed')
                : (ja ? 'レッスン完了にする' : 'Mark Complete')}
            </button>
            {lesson.practiceTaskId && (
              <a
                className="tc-btn"
                href={toeicHash(section, { mode: 'practice', task: lesson.practiceTaskId })}
              >
                {ja ? '演習セットへ →' : 'Practice Set →'}
              </a>
            )}
            {nextLesson && (
              <a
                className="tc-btn"
                href={toeicHash(section, { mode: 'study', lesson: nextLesson.id })}
              >
                {ja ? '次のレッスン →' : 'Next Lesson →'}
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Key Points */}
      {lesson.principles?.length > 0 && (
        <section className="tc-section">
          <div className="tc-section-head">
            <h2 className="tc-section-title">
              {ja ? '実戦のポイント' : 'Key Points'}
            </h2>
          </div>
          <div className="tc-principle-list">
            {lesson.principles.map((p, idx) => (
              <div key={p.title} className="tc-principle-item">
                <span className="tc-principle-num">{String(idx + 1).padStart(2, '0')}</span>
                <h3 className="tc-principle-title">
                  {ja ? p.jaTitle || p.title : p.title}
                </h3>
                <p className="tc-principle-body">
                  {ja ? p.jaBody || p.body : p.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Test Format & Common Trap */}
      <section className="tc-section">
        <div className="tc-hairline-cols-2">
          <div>
            <span className="tc-note-label">
              {ja ? '出題形式のポイント' : 'Test Format'}
            </span>
            <p className="tc-note-copy">
              {ja ? lesson.jaOfficialNote || lesson.officialNote : lesson.officialNote}
            </p>
          </div>
          <div className="tc-col-rule">
            <span className="tc-note-label">
              {ja ? 'つまずきやすい点' : 'Common Trap'}
            </span>
            <p className="tc-note-copy">
              {ja ? lesson.jaL1Trap || lesson.l1Trap : lesson.l1Trap}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
