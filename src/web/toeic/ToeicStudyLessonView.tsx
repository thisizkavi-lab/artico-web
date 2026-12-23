import { useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import ToeicIcon from './components/ToeicIcons'
import ToeicWaveformPlayer, { findAudioTiming, type ToeicWaveformPlayerHandle } from './components/ToeicWaveformPlayer'
import ToeicGraphicCard from './components/ToeicGraphicCard'
import { TOEIC_PARTS, toeicHash, toeicPartByNumber } from './toeicNavigation'
import type {
  AudioTimingSegment,
  ToeicGraphic,
  ToeicLanguage,
  ToeicOption,
  ToeicSectionId,
} from './types/toeic'

const LEADS: Record<number, readonly [string, string]> = {
  0: ['Master core listening sounds and linear reading habits.', '音声変化と直読直解の基礎を押さえましょう。'],
  1: ['Listen to four descriptions. Which one matches the photograph?', '4つの説明を聞いて、写真に合うものを選びましょう。'],
  2: ['Listen to the question and choose the most natural reply.', '質問を聞いて、最も自然な応答を選びましょう。'],
  3: ['Follow the speakers and catch the final decision.', '会話を聞いて、最終的な結論や根拠を確認しましょう。'],
  4: ['Listen for the latest time, place, and listener action.', 'アナウンスを聞いて、変更後の時刻や場所を確認しましょう。'],
  5: ['Choose the form or word that fits the sentence.', '文の構造と意味に合う語を選びましょう。'],
  6: ['Read both sides of the gap before choosing.', '空欄の前後を読んで、つながりの良い語や文を選びましょう。'],
  7: ['Use the documents together to verify the answer.', '文書の手がかりを照らし合わせて答えを見つけましょう。'],
}

function renderMarkText(text: string, highlights: readonly string[] = [], active = false): ReactNode {
  if (!active || !highlights.length || typeof text !== 'string') return text
  const valid = Array.from(
    new Set(highlights.filter((h) => typeof h === 'string' && h.trim().length >= 2).map((h) => h.trim())),
  ).sort((a, b) => b.length - a.length)
  if (!valid.length) return text
  const escaped = valid.map((p) => {
    const safe = p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return p.length <= 3 && /^[a-zA-Z0-9]+$/.test(p) ? `\\b${safe}\\b` : safe
  })
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi')
  return text.split(regex).map((chunk, i) =>
    valid.some((v) => v.toLowerCase() === chunk.toLowerCase()) ? <mark key={i}>{chunk}</mark> : chunk,
  )
}

function rowHasClue(row: readonly (string | number)[], highlights: readonly string[] = [], active = false): boolean {
  if (!active || !highlights.length || !Array.isArray(row)) return false
  const text = row.join(' ').toLowerCase()
  return highlights.some((h) => typeof h === 'string' && h.trim().length >= 2 && text.includes(h.trim().toLowerCase()))
}

function Verdict({ chosen, correctKey, ja }: { readonly chosen?: string; readonly correctKey: string; readonly ja: boolean }) {
  const gotIt = chosen === correctKey
  return (
    <span className="verdict">
      {chosen && !gotIt && (
        <span className="miss">{ja ? `選択 ${chosen}` : `You chose ${chosen}`}</span>
      )}
      <span className="graded">
        {gotIt ? (
          <>
            <ToeicIcon name="check" />
            {ja ? `${correctKey} 正解` : `${correctKey} is correct`}
          </>
        ) : (
          ja ? `正解 ${correctKey}` : `Correct answer ${correctKey}`
        )}
      </span>
    </span>
  )
}

export interface StudyLessonLike {
  readonly id: string
  readonly part: number
  readonly title: string
  readonly jaTitle?: string
  readonly labType: 'part1' | 'part2' | 'part34' | 'part5' | 'part6' | 'part7' | string
  readonly practiceTaskId?: string
  readonly audioSrc?: string
  readonly graphic?: ToeicGraphic
  readonly turns?: readonly { readonly speaker: string; readonly text: string }[]
  readonly doc?: any
  readonly docs?: readonly any[]
  readonly items?: readonly any[]
  readonly blanks?: readonly any[]
  readonly questions?: readonly any[]
  readonly principles?: readonly { readonly title: string; readonly jaTitle?: string; readonly body: string; readonly jaBody?: string }[]
}

export interface ToeicStudyLessonViewProps {
  readonly lesson: StudyLessonLike
  readonly section: ToeicSectionId | string
  readonly partLessons?: readonly StudyLessonLike[]
  readonly isCompleted?: boolean
  readonly isBookmarked?: boolean
  readonly onToggleComplete?: (lessonId: string) => void
  readonly onToggleBookmark?: (lessonId: string) => void
  readonly nextLesson?: StudyLessonLike | null
  readonly language?: ToeicLanguage | string
}

export default function ToeicStudyLessonView({
  lesson,
  section,
  partLessons = [],
  isCompleted,
  isBookmarked = false,
  onToggleComplete,
  onToggleBookmark,
  nextLesson,
  language = 'en',
}: ToeicStudyLessonViewProps) {
  const ja = language === 'ja'
  const playerRef = useRef<ToeicWaveformPlayerHandle | null>(null)
  const pickerRef = useRef<HTMLDetailsElement | null>(null)

  const items = useMemo<readonly any[]>(() => {
    if (lesson.labType === 'part1' || lesson.labType === 'part2' || lesson.labType === 'part5') return lesson.items || []
    if (lesson.labType === 'part6') return lesson.blanks || []
    return lesson.questions || []
  }, [lesson])

  const [itemIdx, setItemIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string | number, string>>({})
  const [activeSeg, setActiveSeg] = useState<string | number | null>(null)

  const safeIdx = Math.min(itemIdx, Math.max(0, items.length - 1))
  const current = items[safeIdx]
  const currentKeyId: string | number = current ? (current.id ?? current.number ?? safeIdx) : 0
  const picked = answers[currentKeyId]
  const did = picked !== undefined
  const ok = did && picked === current?.correctKey
  const chosenOpt: ToeicOption | undefined = current?.options?.find((o: ToeicOption) => o.key === picked)
  const correctOpt: ToeicOption | undefined = current?.options?.find((o: ToeicOption) => o.key === current?.correctKey)

  const audioSrc = current?.audioSrc || lesson.audioSrc || ''
  const timingRec = useMemo(() => findAudioTiming(audioSrc), [audioSrc])
  const segBySpeaker = useMemo(() => {
    const map: Record<string, AudioTimingSegment> = {}
    for (const s of timingRec?.timings || []) {
      if (s.speaker) map[s.speaker] = s
    }
    return map
  }, [timingRec])

  const partMeta = lesson.part >= 1 && lesson.part <= 7 ? toeicPartByNumber(lesson.part) : null
  const leadCopy = LEADS[lesson.part] || LEADS[2]
  const practiceHref = lesson.practiceTaskId
    ? toeicHash(section, { mode: 'practice', task: lesson.practiceTaskId })
    : toeicHash(section, { mode: 'practice', part: lesson.part || (section === 'listening' ? 1 : 5) })

  const handleChoose = (choiceKey: string) => {
    setAnswers((prev) => ({ ...prev, [currentKeyId]: choiceKey }))
    if (safeIdx === items.length - 1 && !isCompleted) {
      onToggleComplete?.(lesson.id)
    }
  }

  const handleResetItem = () => {
    setAnswers((prev) => {
      const next = { ...prev }
      delete next[currentKeyId]
      return next
    })
  }

  const replaySegment = (speakerOrIdx: string | number) => {
    if (typeof speakerOrIdx === 'string') {
      const seg = segBySpeaker[speakerOrIdx]
      if (seg) {
        setActiveSeg(speakerOrIdx)
        playerRef.current?.playSegment(seg.start, seg.end)
      }
    } else if (typeof speakerOrIdx === 'number') {
      const seg = timingRec?.timings?.[speakerOrIdx]
      if (seg) {
        setActiveSeg(speakerOrIdx)
        playerRef.current?.playSegment(seg.start, seg.end)
      }
    }
  }

  const closePicker = () => {
    if (pickerRef.current) pickerRef.current.open = false
  }

  const nextPartNumber = lesson.part >= 1 && lesson.part < 7 ? lesson.part + 1 : null
  const nextPartMeta = nextPartNumber ? toeicPartByNumber(nextPartNumber) : null

  return (
    <div>
      {/* Exact Prototype Part Heading (.lead) */}
      <div className="lead">
        <div>
          <h1>{partMeta ? (ja ? `${partMeta.jaName}` : partMeta.name) : (ja ? lesson.jaTitle : lesson.title)}</h1>
          <p>{ja ? lesson.jaTitle || leadCopy[1] : lesson.title || leadCopy[0]}</p>
        </div>
        {onToggleBookmark && (
          <button
            type="button"
            className={`round${isBookmarked ? ' isSaved' : ''}`}
            aria-pressed={isBookmarked}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Save lesson'}
            title={isBookmarked ? 'Remove bookmark' : 'Save lesson'}
            onClick={() => onToggleBookmark(lesson.id)}
          >
            <ToeicIcon name="bookmark" />
          </button>
        )}
      </div>

      {/* Exact Prototype Mode Bar (.modes) with Study | Practice tabs + In this lesson dropdown */}
      <div className="modes">
        <nav className="tabs" aria-label="Lesson mode" data-mode="study">
          <a href={toeicHash(section, { mode: 'study', lesson: lesson.id })} aria-current="page">
            <ToeicIcon name="book-open" />
            <span>Study</span>
          </a>
          <a href={practiceHref}>
            <ToeicIcon name="headphones" />
            <span>Practice</span>
          </a>
        </nav>

        <details ref={pickerRef} className="pick">
          <summary>
            <span>
              {items.length > 1
                ? `${ja ? 'レッスン内' : 'In this lesson'} (${safeIdx + 1}/${items.length})`
                : (ja ? 'レッスン選択' : 'In this lesson')}
            </span>
            <ToeicIcon name="chevron-down" />
          </summary>
          <div className="popup">
            <button type="button" onClick={() => { handleResetItem(); closePicker() }}>
              <ToeicIcon name="rotate-ccw" />
              <span>{ja ? 'もう一度試す' : 'Try the question'}</span>
            </button>
            <button type="button" onClick={() => { handleChoose(''); closePicker() }}>
              <ToeicIcon name="lamp-desk" />
              <span>{did ? (ja ? '解説を見る' : 'See the explanation') : (ja ? '解答例を見る' : 'Show worked example')}</span>
            </button>
            <a href={practiceHref} onClick={closePicker}>
              <ToeicIcon name="headphones" />
              <span>{ja ? 'Practiceで練習する' : 'Try it in Practice'}</span>
            </a>

            {partLessons.length > 1 && (
              <>
                <div className="rule" />
                <small>{ja ? `Part ${lesson.part} のレッスン` : `Part ${lesson.part} lessons`}</small>
                {partLessons.map((l, idx) => (
                  <a
                    key={l.id}
                    href={toeicHash(section, { mode: 'study', lesson: l.id })}
                    className={l.id === lesson.id ? 'selected' : ''}
                    onClick={closePicker}
                  >
                    <span className="number">{String(idx + 1).padStart(2, '0')}</span>
                    <span>{ja ? l.jaTitle || l.title : l.title}</span>
                  </a>
                ))}
              </>
            )}

            <div className="rule" />
            <a href={toeicHash('home')} onClick={closePicker}>
              <ToeicIcon name="book-open" />
              <span>{ja ? 'コース一覧' : 'Course overview'}</span>
            </a>
            {TOEIC_PARTS.map((p) => (
              <a
                key={p.number}
                href={toeicHash(p.section, { mode: 'study', part: p.number })}
                className={p.number === lesson.part ? 'selected' : ''}
                onClick={closePicker}
              >
                <span className="number">{String(p.number).padStart(2, '0')}</span>
                <span>{ja ? p.jaName : p.name}</span>
              </a>
            ))}
          </div>
        </details>
      </div>

      {/* Exact Prototype Lesson Body (.lessonBody) */}
      {current && (
        <div className="lessonBody">
          {/* PART 1 */}
          {lesson.labType === 'part1' && (
            <>
              <img className="studyPhoto" src={current.photo.src} alt={current.photo.alt} />
              <ToeicWaveformPlayer ref={playerRef} key={audioSrc} src={audioSrc} language={language} />
              {did && correctOpt && (
                <div className="listenExcerpt">
                  <button type="button" className="speaker" aria-label={`Hear statement ${correctOpt.key}`} onClick={() => replaySegment(correctOpt.key)}>
                    <ToeicIcon name="volume-2" />
                  </button>
                  <span lang="en">{correctOpt.text}</span>
                </div>
              )}
              {!did ? (
                <div className="qChoice">
                  <div>
                    <strong>{ja ? 'どの説明が合いますか？' : 'Which statement fits?'}</strong>
                    <br />
                    <button type="button" className="bare" onClick={() => handleChoose('')}>
                      {ja ? '解説を見る' : 'See the explanation'}
                    </button>
                  </div>
                  <div className="opts" style={{ '--n': 4 } as CSSProperties}>
                    {current.options.map((o: ToeicOption) => (
                      <button key={o.key} type="button" onClick={() => handleChoose(o.key)}>
                        {o.key}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <section className="coach" role="status">
                    <ToeicIcon name="lamp-desk" />
                    <div>
                      <div className="hintTitle">
                        <span>{ja ? 'この説明が正しい理由' : 'Why this matches'}</span>
                        <Verdict chosen={picked} correctKey={current.correctKey} ja={ja} />
                      </div>
                      <p>{ja ? correctOpt?.jaExplain || correctOpt?.explain : correctOpt?.explain}</p>
                    </div>
                    <a href={practiceHref} className="action">
                      <span>{ja ? '練習する' : 'Try one yourself'}</span>
                      <ToeicIcon name="arrow-right" />
                    </a>
                  </section>
                  <details className="fold" open={Boolean(picked) && !ok}>
                    <summary>
                      <span>{ja ? '4つの文を比較する' : 'Compare all four statements'}</span>
                      <ToeicIcon name="chevron-down" />
                    </summary>
                    <div>
                      {current.options.map((o: ToeicOption) => (
                        <div key={o.key} className={`choice-line${o.key === current.correctKey ? ' good' : ''}`}>
                          <span className="tag">{o.key}</span>
                          <div>
                            <strong lang="en">{o.text}</strong>
                            <p>{ja ? o.jaExplain || o.explain : o.explain}</p>
                            {picked === o.key && <small className="blue">{ja ? 'あなたの解答' : 'Your answer'}</small>}
                          </div>
                          {segBySpeaker[o.key] && (
                            <button type="button" className="speaker" aria-label={`Hear ${o.key}`} onClick={() => replaySegment(o.key)}>
                              <ToeicIcon name="volume-2" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </details>
                </>
              )}
            </>
          )}

          {/* PART 2 */}
          {lesson.labType === 'part2' && (
            <>
              <section className="story" aria-label="Workplace conversation">
                <div className="bubbles">
                  {did ? (
                    <>
                      <button
                        type="button"
                        className={`bubble${activeSeg === 'Prompt' ? ' on' : ''}`}
                        aria-label="Hear the question"
                        onClick={() => replaySegment('Prompt')}
                      >
                        <span lang="en">{current.promptText}</span>
                        <ToeicIcon name="volume-2" />
                      </button>
                      <button
                        type="button"
                        className={`bubble reply${activeSeg === current.correctKey ? ' on' : ''}`}
                        aria-label="Hear the reply"
                        onClick={() => replaySegment(current.correctKey)}
                      >
                        <span lang="en">{correctOpt?.text}</span>
                        <ToeicIcon name="volume-2" />
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="bubble hiddenWords">
                        <span className="talkmark">
                          {Array.from({ length: 15 }).map((_, i) => <i key={i} />)}
                        </span>
                      </div>
                      <div className="bubble reply hiddenWords">
                        <span className="talkmark">
                          <i /><i /><i />
                        </span>
                      </div>
                    </>
                  )}
                </div>
                <figure className="sceneArt" aria-hidden="true">
                  <img src="assets/toeic/office-conversation.svg" alt="" />
                </figure>
              </section>

              <ToeicWaveformPlayer ref={playerRef} key={audioSrc} src={audioSrc} language={language} />

              {!did ? (
                <div className="qChoice">
                  <div>
                    <strong>{ja ? 'どの応答が自然ですか？' : 'Which reply fits?'}</strong>
                    <br />
                    <button type="button" className="bare" onClick={() => handleChoose('')}>
                      {ja ? '解説を見る' : 'See the explanation'}
                    </button>
                  </div>
                  <div className="opts" style={{ '--n': 3 } as CSSProperties}>
                    {current.options.slice(0, 3).map((o: ToeicOption) => (
                      <button key={o.key} type="button" onClick={() => handleChoose(o.key)}>
                        {o.key}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <section className="coach" role="status">
                    <ToeicIcon name="lamp-desk" />
                    <div>
                      <div className="hintTitle">
                        <span>{ja ? 'この応答が自然な理由' : 'Why this works'}</span>
                        <Verdict chosen={picked} correctKey={current.correctKey} ja={ja} />
                      </div>
                      <p>{ja ? correctOpt?.jaExplain || correctOpt?.explain : correctOpt?.explain}</p>
                    </div>
                    <a href={practiceHref} className="action">
                      <span>{ja ? '練習する' : 'Try one yourself'}</span>
                      <ToeicIcon name="arrow-right" />
                    </a>
                  </section>

                  <details className="fold" open={Boolean(picked) && !ok}>
                    <summary>
                      <span>{ja ? '3つの応答を比較する' : 'Compare all three replies'}</span>
                      <ToeicIcon name="chevron-down" />
                    </summary>
                    <div>
                      {current.options.slice(0, 3).map((o: ToeicOption) => (
                        <div key={o.key} className={`choice-line${o.key === current.correctKey ? ' good' : ''}`}>
                          <span className="tag">{o.key}</span>
                          <div>
                            <strong lang="en">{o.text}</strong>
                            <p>{ja ? o.jaExplain || o.explain : o.explain}</p>
                            {picked === o.key && <small className="blue">{ja ? 'あなたの解答' : 'Your answer'}</small>}
                          </div>
                          {segBySpeaker[o.key] && (
                            <button type="button" className="speaker" aria-label={`Hear ${o.key}`} onClick={() => replaySegment(o.key)}>
                              <ToeicIcon name="volume-2" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </details>
                </>
              )}
            </>
          )}

          {/* PART 3 & PART 4 */}
          {lesson.labType === 'part34' && (
            <>
              <h2 lang="en">{current.prompt}</h2>
              <ToeicWaveformPlayer ref={playerRef} key={lesson.audioSrc} src={lesson.audioSrc} language={language} />
              {lesson.graphic && (
                <div className="alone">
                  <ToeicGraphicCard graphic={lesson.graphic} showBridge={did} language={language} />
                </div>
              )}
              {!did ? (
                <>
                  <div className="stackOpts">
                    {current.options.map((o: ToeicOption) => (
                      <button key={o.key} type="button" onClick={() => handleChoose(o.key)}>
                        <span className="tag">{o.key}</span>
                        <span lang="en">{o.text}</span>
                      </button>
                    ))}
                  </div>
                  <div className="alone">
                    <button type="button" className="bare" onClick={() => handleChoose('')}>
                      {ja ? '解説を見る' : 'See the explanation'}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="panel">
                    <h3>
                      {current.correctKey} &nbsp; <span lang="en">{correctOpt?.text}</span>
                    </h3>
                    {lesson.turns?.[0] && (
                      <div className="listenExcerpt">
                        <button type="button" className="speaker" aria-label="Replay clue" onClick={() => replaySegment(0)}>
                          <ToeicIcon name="volume-2" />
                        </button>
                        <div>
                          <small className="mute">{lesson.turns[0].speaker}</small>
                          <p lang="en">{ja ? correctOpt?.jaExplain || correctOpt?.explain : correctOpt?.explain}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="late">
                    <section className="coach" role="status">
                      <ToeicIcon name="lamp-desk" />
                      <div>
                        <div className="hintTitle">
                          <span>{ja ? '聞き取りのポイント' : 'What to listen for'}</span>
                          <Verdict chosen={picked} correctKey={current.correctKey} ja={ja} />
                        </div>
                        <p>{ja ? (chosenOpt && !ok ? chosenOpt.jaExplain || chosenOpt.explain : correctOpt?.jaExplain || correctOpt?.explain) : (chosenOpt && !ok ? chosenOpt.explain : correctOpt?.explain)}</p>
                      </div>
                      <a href={practiceHref} className="action">
                        <span>{ja ? '練習する' : 'Try one yourself'}</span>
                        <ToeicIcon name="arrow-right" />
                      </a>
                    </section>
                  </div>

                  {lesson.turns && lesson.turns.length > 0 && (
                    <details className="fold">
                      <summary>
                        <span>{ja ? 'スクリプトを見る' : 'Read the transcript'}</span>
                        <ToeicIcon name="chevron-down" />
                      </summary>
                      <div>
                        {lesson.turns.map((turn, tIdx) => (
                          <button
                            key={tIdx}
                            type="button"
                            className={`audioLine${activeSeg === tIdx ? ' on' : ''}`}
                            onClick={() => replaySegment(tIdx)}
                          >
                            <ToeicIcon name="volume-2" />
                            <strong>{turn.speaker}</strong>
                            <span lang="en">{turn.text}</span>
                          </button>
                        ))}
                      </div>
                    </details>
                  )}
                </>
              )}
            </>
          )}

          {/* PART 5 */}
          {lesson.labType === 'part5' && (
            <>
              <div className="sentence">
                <p lang="en">
                  {String(current.sentence || '').split(/_{3,}|-{5,}/).map((chunk, i, arr) => (
                    <span key={i}>
                      {chunk}
                      {i < arr.length - 1 && (
                        did ? <mark>{correctOpt?.text}</mark> : <span className="hole" aria-label="blank" />
                      )}
                    </span>
                  ))}
                </p>
              </div>
              {!did ? (
                <>
                  <div className="opts" style={{ '--n': 4 } as CSSProperties}>
                    {current.options.map((o: ToeicOption) => (
                      <button key={o.key} type="button" className="labeled" onClick={() => handleChoose(o.key)}>
                        <span className="tag">{o.key}</span>
                        <span lang="en">{o.text}</span>
                      </button>
                    ))}
                  </div>
                  <div className="alone">
                    <button type="button" className="bare" onClick={() => handleChoose('')}>
                      {ja ? '解説を見る' : 'See the explanation'}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <section className="coach" role="status">
                    <ToeicIcon name="lamp-desk" />
                    <div>
                      <div className="hintTitle">
                        <span>{ja ? current.jaSkillTag || '語の形・文構造のポイント' : current.skillTag || 'Why this fits'}</span>
                        <Verdict chosen={picked} correctKey={current.correctKey} ja={ja} />
                      </div>
                      <p>{ja ? correctOpt?.jaExplain || correctOpt?.explain : correctOpt?.explain}</p>
                    </div>
                    <a href={practiceHref} className="action">
                      <span>{ja ? '練習する' : 'Try one yourself'}</span>
                      <ToeicIcon name="arrow-right" />
                    </a>
                  </section>
                  <details className="fold" open={Boolean(picked) && !ok}>
                    <summary>
                      <span>{ja ? '4つの選択肢を比較する' : 'Compare all four options'}</span>
                      <ToeicIcon name="chevron-down" />
                    </summary>
                    <div>
                      {current.options.map((o: ToeicOption) => (
                        <div key={o.key} className={`choice-line${o.key === current.correctKey ? ' good' : ''}`}>
                          <span className="tag">{o.key}</span>
                          <div>
                            <strong lang="en">{o.text}</strong>
                            <p>{ja ? o.jaExplain || o.explain : o.explain}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </details>
                </>
              )}
            </>
          )}

          {/* PART 6 */}
          {lesson.labType === 'part6' && lesson.doc && (
            <>
              <div className="listeningBlock">
                <article className="source">
                  <h3>
                    <ToeicIcon name="mail" />
                    <span lang="en">{lesson.doc.title}</span>
                  </h3>
                  {lesson.doc.meta?.length > 0 && (
                    <p className="meta" lang="en">
                      {lesson.doc.meta.map(([k, v]: [string, string]) => `${k}: ${v}`).join(' · ')}
                    </p>
                  )}
                  {(lesson.doc.paragraphs || []).map((para: any[], pIdx: number) => (
                    <p key={pIdx} lang="en">
                      {para.map((seg, sIdx) => {
                        if (typeof seg === 'string') return seg
                        if (seg.blank) {
                          const bMeta = (lesson.blanks || []).find((b) => b.number === seg.blank)
                          const isCurrentBlank = seg.blank === current.number
                          if (isCurrentBlank && did && bMeta) {
                            const ansText = bMeta.options.find((o: ToeicOption) => o.key === bMeta.correctKey)?.text || ''
                            return <mark key={sIdx}>{ansText}</mark>
                          }
                          return <span key={sIdx} className="hole" aria-label={`blank ${seg.blank}`} />
                        }
                        if (did && seg.cohesion) return <mark key={sIdx}>{seg.text}</mark>
                        return seg.text || ''
                      })}
                    </p>
                  ))}
                </article>

                <div className="studyPaper">
                  <h2>
                    {current.isInsertion
                      ? (ja ? `空欄 ${current.number}: どの文が入りますか？` : `Blank ${current.number}: Which sentence belongs in the gap?`)
                      : (ja ? `空欄 ${current.number}: どの語句が入りますか？` : `Blank ${current.number}: Which option completes the gap?`)}
                  </h2>
                  {did ? (
                    <p className="graded">
                      <b>{current.correctKey}</b> &nbsp; <span lang="en">{correctOpt?.text}</span>
                    </p>
                  ) : (
                    <>
                      <div className="stackOpts">
                        {current.options.map((o: ToeicOption) => (
                          <button key={o.key} type="button" onClick={() => handleChoose(o.key)}>
                            <span className="tag">{o.key}</span>
                            <span lang="en">{o.text}</span>
                          </button>
                        ))}
                      </div>
                      <button type="button" className="bare" onClick={() => handleChoose('')}>
                        {ja ? '解説を見る' : 'See the explanation'}
                      </button>
                    </>
                  )}
                </div>
              </div>

              {did && (
                <div className="late">
                  <section className="coach" role="status">
                    <ToeicIcon name="lamp-desk" />
                    <div>
                      <div className="hintTitle">
                        <span>{ja ? '前後の手がかり' : 'Read both sides of the gap'}</span>
                        <Verdict chosen={picked} correctKey={current.correctKey} ja={ja} />
                      </div>
                      <p>{ja ? current.jaCohesionNote || correctOpt?.jaExplain || correctOpt?.explain : current.cohesionNote || correctOpt?.explain}</p>
                    </div>
                    <a href={practiceHref} className="action">
                      <span>{ja ? '練習する' : 'Try one yourself'}</span>
                      <ToeicIcon name="arrow-right" />
                    </a>
                  </section>
                </div>
              )}
            </>
          )}

          {/* PART 7 */}
          {lesson.labType === 'part7' && lesson.docs && (
            <>
              <h2 lang="en">{current.prompt}</h2>
              <div className={`readset${lesson.docs.length === 1 ? ' single' : ''}`}>
                {lesson.docs.map((doc: any, dIdx: number) => (
                  <article key={doc.id || dIdx} className={`source${dIdx % 2 === 1 ? ' tint' : ''}`}>
                    <h3>
                      <ToeicIcon name={dIdx % 2 === 1 ? 'calendar-days' : 'mail'} />
                      <span lang="en">{doc.title}</span>
                    </h3>
                    {doc.meta?.length > 0 && (
                      <div className="meta" lang="en">
                        {doc.meta.map(([k, v]: [string, string]) => `${k}: ${v}`).join(' · ')}
                      </div>
                    )}
                    {doc.genre === 'chat' && Array.isArray(doc.messages) ? (
                      doc.messages.map((m: any, mi: number) => (
                        <p key={mi} lang="en">
                          <strong>{m.sender} ({m.time}):</strong> {renderMarkText(m.text, current.evidence, did)}
                        </p>
                      ))
                    ) : (
                      <>
                        {doc.paragraphs?.map((para: string, pi: number) => (
                          <p key={pi} lang="en">{renderMarkText(para, current.evidence, did)}</p>
                        ))}
                        {doc.table && (
                          <table>
                            <thead>
                              <tr>
                                {doc.table.headers.map((h: string) => <th key={h} lang="en">{h}</th>)}
                              </tr>
                            </thead>
                            <tbody>
                              {doc.table.rows.map((row: any[], ri: number) => (
                                <tr key={ri} className={rowHasClue(row, current.evidence, did) ? 'focus' : undefined}>
                                  {row.map((cell, ci) => (
                                    <td key={ci} lang="en">{renderMarkText(String(cell), current.evidence, did)}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                        {doc.bullets?.map((b: string, bi: number) => (
                          <p key={bi} lang="en">· {renderMarkText(b, current.evidence, did)}</p>
                        ))}
                        {doc.footerNote && <p className="sm mute" lang="en">{renderMarkText(doc.footerNote, current.evidence, did)}</p>}
                      </>
                    )}
                  </article>
                ))}
              </div>

              {!did ? (
                <>
                  <div className="stackOpts">
                    {current.options.map((o: ToeicOption) => (
                      <button key={o.key} type="button" onClick={() => handleChoose(o.key)}>
                        <span className="tag">{o.key}</span>
                        <span lang="en">{o.text}</span>
                      </button>
                    ))}
                  </div>
                  <div className="alone">
                    <button type="button" className="bare" onClick={() => handleChoose('')}>
                      {ja ? '解説を見る' : 'See the explanation'}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <section className="coach" role="status">
                    <ToeicIcon name="lamp-desk" />
                    <div>
                      <div className="hintTitle">
                        <span>{ja ? '根拠をつなぐ' : 'Connect the clues'}</span>
                        <Verdict chosen={picked} correctKey={current.correctKey} ja={ja} />
                      </div>
                      <p>{ja ? correctOpt?.jaExplain || correctOpt?.explain : correctOpt?.explain}</p>
                    </div>
                    <a href={practiceHref} className="action">
                      <span>{ja ? '練習する' : 'Try one yourself'}</span>
                      <ToeicIcon name="arrow-right" />
                    </a>
                  </section>
                  <details className="fold" open={Boolean(picked) && !ok}>
                    <summary>
                      <span>{ja ? '4つの選択肢を比較する' : 'Compare all four choices'}</span>
                      <ToeicIcon name="chevron-down" />
                    </summary>
                    <div>
                      {current.options.map((o: ToeicOption) => (
                        <div key={o.key} className={`choice-line${o.key === current.correctKey ? ' good' : ''}`}>
                          <span className="tag">{o.key}</span>
                          <div>
                            <strong lang="en">{o.text}</strong>
                            <p>{ja ? o.jaExplain || o.explain : o.explain}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </details>
                </>
              )}
            </>
          )}

          {/* Quiet Prototype Footer Navigation (.studyFoot) */}
          <div className="split studyFoot">
            <div className="line">
              {did && (
                <button type="button" className="bare" onClick={handleResetItem}>
                  <ToeicIcon name="rotate-ccw" />
                  <span>{ja ? 'もう一度' : 'Try again'}</span>
                </button>
              )}
              {items.length > 1 && safeIdx > 0 && (
                <button type="button" className="bare" onClick={() => setItemIdx((i) => Math.max(0, i - 1))}>
                  <ToeicIcon name="chevron-left" />
                  <span>{ja ? '前の例題' : 'Previous'}</span>
                </button>
              )}
            </div>

            {items.length > 1 && safeIdx < items.length - 1 ? (
              <button type="button" className="bare" onClick={() => setItemIdx((i) => i + 1)}>
                <span>{ja ? `次の例題 (${safeIdx + 2}/${items.length})` : `Next example (${safeIdx + 2}/${items.length})`}</span>
                <ToeicIcon name="chevron-right" />
              </button>
            ) : nextLesson && nextLesson.part === lesson.part ? (
              <a href={toeicHash(section, { mode: 'study', lesson: nextLesson.id })} className="bare">
                <span>{ja ? nextLesson.jaTitle : nextLesson.title}</span>
                <ToeicIcon name="chevron-right" />
              </a>
            ) : nextPartMeta ? (
              <a href={toeicHash(nextPartMeta.section, { mode: 'study', part: nextPartMeta.number })} className="bare">
                <span>Part {nextPartMeta.number} · {ja ? nextPartMeta.jaName : nextPartMeta.name}</span>
                <ToeicIcon name="chevron-right" />
              </a>
            ) : (
              <a href={toeicHash('home')} className="bare">
                <span>{ja ? 'コース一覧' : 'Course overview'}</span>
                <ToeicIcon name="chevron-right" />
              </a>
            )}
          </div>

          {lesson.principles && lesson.principles.length > 0 && (
            <details className="fold">
              <summary>
                <span>{ja ? 'このレッスンの重要ポイント' : 'Key points for this lesson'}</span>
                <ToeicIcon name="chevron-down" />
              </summary>
              <div>
                {lesson.principles.map((p, idx) => (
                  <div key={p.title} className="choice-line">
                    <span className="tag">{idx + 1}</span>
                    <div>
                      <strong>{ja ? p.jaTitle || p.title : p.title}</strong>
                      <p>{ja ? p.jaBody || p.body : p.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </details>
          )}
        </div>
      )}
    </div>
  )
}
