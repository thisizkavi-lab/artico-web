import { ApplicationCourseHeader, CourseLinks, CourseOutline, CoursePlan } from './ApplicationCourseHeader'
import { useEffect, useMemo, useState } from 'react'
import { useLanguage } from './Language'
import {
  JOBS_INDUSTRIES,
  JOBS_PROFILES,
  JOBS_REGIONS,
  JOBS_WORKSPACES,
  jobsHash,
} from './jobs/jobsNavigation.js'
import {
  clearJobsState,
  createStarterResume,
  extractLegacyJobsNotes,
  loadJobsState,
  saveJobsState,
} from './jobs/jobsState.js'
import {
  JOBS_LESSONS,
  JOBS_STAGES,
  getJobsLesson,
  getStageLessons,
} from './jobs/curriculum/index.js'
import JobsLessonWorkspace from './jobs/JobsLessonWorkspace.jsx'
import ResumeCvStudio from './jobs/ResumeCvStudio.jsx'
import CoverLetterStudio from './jobs/CoverLetterStudio.jsx'
import StoryBankWorkspace from './jobs/StoryBankWorkspace.jsx'
import MockInterviewSimulator from './jobs/MockInterviewSimulator.jsx'
import './jobs/jobs.css'

const OPTIONAL_RESOURCES = [
  {
    name: 'Employer Official Career Pages',
    jaName: '企業の公式採用ページ (直接応募)',
    url: null,
    note: 'Apply directly on hospital, restaurant group, university, or company career sites to avoid expired reposts.',
    jaNote: '病院・飲食グループ・大学・企業の公式サイトから直接応募すると、古い転載求人を避けられます。',
  },
  {
    name: 'U.S. Bureau of Labor Statistics (Occupational Outlook)',
    jaName: '米国労働統計局 (職種別給与・見通し)',
    url: 'https://www.bls.gov/ooh/',
    note: 'Public baseline pay percentiles, licensing requirements, and typical duties across trades and professions.',
    jaNote: '公的統計で幅広い職種の給与中央値・必要資格・標準的な業務内容を確認できます。',
  },
  {
    name: 'O*NET OnLine (Standardized Job Duties & Skills)',
    jaName: 'O*NET OnLine (職種別タスク・英語表現辞典)',
    url: 'https://www.onetonline.org/',
    note: 'Reference standard American English phrasing for duties in retail, healthcare, manufacturing, admin, and tech.',
    jaNote: '接客・医療・製造・事務・ITなどの業務を自然なアメリカ英語でどう表現するか確認できます。',
  },
  {
    name: 'University Career Centers & Alumni Boards',
    jaName: '大学キャリアセンター・卒業生ネットワーク',
    url: null,
    note: 'Often open to students and alumni for resume reviews, academic CV samples, and regional job boards.',
    jaNote: '在校生や卒業生向けに、レジュメ添削・学術CV見本・地域求人が公開されています。',
  },
  {
    name: 'Levels.fyi & Glassdoor (Compensation Research)',
    jaName: 'Levels.fyi / Glassdoor (給与水準リサーチ)',
    url: 'https://www.levels.fyi/',
    note: 'Check market pay bands before a recruiter screen or offer conversation.',
    jaNote: '条件交渉や一次面談の前に市場レンジを調べる際の参考データとして活用できます。',
  },
  {
    name: 'LinkedIn Jobs & Indeed (General Directories)',
    jaName: 'LinkedIn Jobs / Indeed (総合求人検索)',
    url: 'https://www.linkedin.com/jobs/',
    note: 'Broad role discovery; verify employers on their official site and never pay an application fee.',
    jaNote: '求人発見に便利ですが、応募先の実在を公式サイトで確認し、応募料を求める募集には応じないでください。',
  },
]

export default function JobsCourse({ learning, route }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const section = route?.section || 'home'
  const activeLesson = section === 'curriculum' && route?.lesson ? getJobsLesson(route.lesson) : null
  const lessonMode = route?.mode === 'practice' ? 'practice' : 'study'

  const [state, setState] = useState(() => loadJobsState())
  const [stageFilter, setStageFilter] = useState('all')
  const [confirmClear, setConfirmClear] = useState(false)
  const [confirmProfileSync, setConfirmProfileSync] = useState(false)
  const [profileNotice, setProfileNotice] = useState('')

  const legacyNotes = useMemo(() => extractLegacyJobsNotes(learning?.responses), [learning?.responses])

  useEffect(() => {
    saveJobsState(state)
  }, [state])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [section, route?.lesson, lessonMode])

  const updateState = (updater) => {
    setState((prev) => (typeof updater === 'function' ? updater(prev) : updater))
  }

  const updateProfile = (field, value) => {
    updateState((prev) => ({
      ...prev,
      profile: { ...prev.profile, [field]: value },
    }))
  }

  const applyProfileToResumeStarter = () => {
    updateState((prev) => {
      const starter = createStarterResume(prev.profile.profileType)
      return {
        ...prev,
        resume: {
          ...starter,
          region: prev.profile.region || starter.region,
          paperSize: prev.profile.region === 'us-canada' ? 'letter' : 'a4',
          header: {
            ...starter.header,
            headline: prev.profile.targetRole?.trim() || starter.header.headline,
          },
        },
      }
    })
    setConfirmProfileSync(false)
    setProfileNotice(
      isJa
        ? '選択したプロフィールに合わせてレジュメスタジオの初期テンプレートを更新しました。'
        : 'Updated Resume & CV Studio starter template to match your profile.',
    )
    window.setTimeout(() => setProfileNotice(''), 3200)
  }

  const handleSaveLessonNote = (lessonId, text) => {
    updateState((prev) => ({
      ...prev,
      lessonNotes: { ...(prev.lessonNotes || {}), [lessonId]: text },
    }))
  }

  const handleToggleLessonComplete = (lessonId) => {
    updateState((prev) => {
      const current = new Set(prev.completedLessons || [])
      if (current.has(lessonId)) current.delete(lessonId)
      else current.add(lessonId)
      return { ...prev, completedLessons: Array.from(current) }
    })
  }

  const handleSaveToCareerKit = (saveTarget, text, lesson) => {
    updateState((prev) => {
      if (saveTarget === 'introDraft' || saveTarget === 'motivationDraft' || saveTarget === 'weaknessDraft') {
        return {
          ...prev,
          kit: { ...(prev.kit || {}), [saveTarget]: text },
        }
      }
      if (saveTarget === 'question') {
        const existing = prev.kit?.questionsToAsk || []
        const rawLines = text
          .split('\n')
          .map((l) => l.replace(/^[-*•\d.)\s]+/, '').trim())
          .filter(Boolean)
        const questionLines = rawLines.filter((l) => l.endsWith('?') || l.endsWith('？'))
        const lines = questionLines.length > 0 ? questionLines : rawLines
        const nextList = Array.from(new Set([...existing, ...lines])).slice(0, 15)
        return {
          ...prev,
          kit: { ...(prev.kit || {}), questionsToAsk: nextList },
        }
      }
      if (saveTarget === 'story') {
        const newStory = {
          id: `story-${Date.now()}`,
          title: lesson ? `Draft from Lesson ${lesson.number}` : 'New Experience Story',
          families: ['C'],
          situation: '',
          task: '',
          action: text,
          result: '',
          reflection: '',
          isSample: false,
        }
        return {
          ...prev,
          stories: [newStory, ...(prev.stories || [])].slice(0, 30),
        }
      }
      return prev
    })
  }

  const handleSaveMockSession = (sessionRecord) => {
    updateState((prev) => ({
      ...prev,
      mockSessions: [sessionRecord, ...(prev.mockSessions || []).filter((s) => s.id !== sessionRecord.id)].slice(0, 20),
    }))
  }

  const handleClearLocalData = () => {
    const fresh = clearJobsState()
    setState(fresh)
    setConfirmClear(false)
  }

  const completedCount = (state.completedLessons || []).length
  const nextCurriculumLesson =
    JOBS_LESSONS.find((l) => !(state.completedLessons || []).includes(l.id)) || JOBS_LESSONS[0]
  const isWideWorkspace = section === 'resume' || section === 'cover-letter'

  const startLabel = completedCount >= JOBS_LESSONS.length
    ? (isJa ? 'レッスンを復習する' : 'Review lessons')
    : completedCount
      ? (isJa ? `レッスン${nextCurriculumLesson.number}に進む` : `Continue to lesson ${nextCurriculumLesson.number}`)
      : (isJa ? 'レッスン1を始める' : 'Start lesson 1')

  return (
    <div className={`jc2-page ${section === 'home' ? 'ac-home' : isWideWorkspace ? 'jc2-wide' : ''}`}>
      {section === 'home' && (
        <>
          <ApplicationCourseHeader
            trackId="interviews"
            primary={{ href: jobsHash('curriculum', { lesson: nextCurriculumLesson.id, mode: 'study' }), label: startLabel }}
            detail={[isJa ? nextCurriculumLesson.jaTitle : nextCurriculumLesson.title,
              completedCount > 0 && (isJa
                ? `${JOBS_LESSONS.length}レッスン中${completedCount}件完了`
                : `${completedCount} of ${JOBS_LESSONS.length} lessons complete`),
            ].filter(Boolean).join(' · ')}
          />

          <CoursePlan>
            <CourseOutline
              title={isJa ? 'カリキュラム' : 'Course outline'}
              detail={isJa
                ? `全${JOBS_STAGES.length}ステージ・${JOBS_LESSONS.length}レッスン`
                : `${JOBS_STAGES.length} stages · ${JOBS_LESSONS.length} lessons`}
              groups={JOBS_STAGES.map(stage => {
                const lessons = getStageLessons(stage.id)
                const complete = lessons.filter(lesson => state.completedLessons?.includes(lesson.id)).length
                return {
                  id: stage.id,
                  title: isJa ? stage.jaTitle : stage.title,
                  description: isJa ? stage.jaSummary : stage.summary,
                  open: stage.id === nextCurriculumLesson.stageId,
                  detail: complete
                    ? (isJa ? `${complete}/${lessons.length}件完了` : `${complete}/${lessons.length} complete`)
                    : (isJa ? `${lessons.length}課` : `${lessons.length} lessons`),
                  items: lessons.map(lesson => ({
                    number: String(lesson.number).padStart(2, '0'),
                    title: isJa ? lesson.jaTitle : lesson.title,
                    description: isJa ? lesson.jaSubtitle : lesson.subtitle,
                    detail: [
                      isJa ? `${lesson.estimatedMinutes}分` : `${lesson.estimatedMinutes} min`,
                      state.completedLessons?.includes(lesson.id) && (isJa ? '完了' : 'Complete'),
                    ].filter(Boolean).join(' · '),
                    href: jobsHash('curriculum', { lesson: lesson.id, mode: 'study' }),
                    secondary: {
                      href: jobsHash('curriculum', { lesson: lesson.id, mode: 'practice' }),
                      label: isJa ? '実践' : 'Practice',
                    },
                  })),
                }
              })}
            />
            <CourseLinks
              title={isJa ? '仕事探しの準備' : 'Career workspaces'}
              items={JOBS_WORKSPACES.filter(workspace => workspace.id !== 'curriculum').map(workspace => ({
                href: jobsHash(workspace.id),
                title: isJa ? workspace.jaTitle : workspace.title,
                description: isJa ? workspace.jaSummary : workspace.summary,
              }))}
            />
          </CoursePlan>

          <details className="ac-options">
            <summary>{isJa ? 'キャリアプロフィール設定 (任意)' : 'Career profile & role preferences'}</summary>
            <div className="jc2-stack-md">
              <div className="jc2-row-between">
                <p className="jc2-copy">
                  {isJa
                    ? '希望職種や業界を設定すると、模擬面接の質問やレジュメの初期構成が連動します。'
                    : 'Optional. Adapts mock interview prompts, regional document defaults, and starter examples.'}
                </p>
                {!confirmProfileSync ? (
                  <button type="button" className="jc2-btn jc2-btn-sm" onClick={() => setConfirmProfileSync(true)}>
                    {isJa ? 'この設定でレジュメ見本を合わせる' : 'Match Resume Starter'}
                  </button>
                ) : (
                  <div className="jc2-cluster-sm">
                    <span className="jc2-meta">
                      {isJa ? '現在のレジュメ内容を初期見本で置き換えますか?' : 'Replace current resume draft with starter?'}
                    </span>
                    <button
                      type="button"
                      className="jc2-btn jc2-btn-sm jc2-btn-primary"
                      onClick={applyProfileToResumeStarter}
                    >
                      {isJa ? '置き換える' : 'Confirm'}
                    </button>
                    <button type="button" className="jc2-btn jc2-btn-sm" onClick={() => setConfirmProfileSync(false)}>
                      {isJa ? 'キャンセル' : 'Cancel'}
                    </button>
                  </div>
                )}
              </div>

              <div className="jc2-grid-2">
                <div className="jc2-field">
                  <label htmlFor="jc-target-role">{isJa ? '目指す職種 (任意)' : 'Target Role Title (Optional)'}</label>
                  <input
                    id="jc-target-role"
                    type="text"
                    className="jc2-input"
                    value={state.profile.targetRole}
                    onChange={(e) => updateProfile('targetRole', e.target.value)}
                    placeholder={isJa ? '例: Shift Lead, Registered Nurse, Operations Coordinator, Software Engineer' : 'e.g., Shift Lead, Registered Nurse, Operations Coordinator, Software Engineer'}
                  />
                </div>
                <div className="jc2-field">
                  <label htmlFor="jc-target-employer">{isJa ? '希望企業・組織タイプ (任意)' : 'Target Employer or Setting (Optional)'}</label>
                  <input
                    id="jc-target-employer"
                    type="text"
                    className="jc2-input"
                    value={state.profile.targetEmployer}
                    onChange={(e) => updateProfile('targetEmployer', e.target.value)}
                    placeholder={isJa ? '例: Local hotel, regional hospital, SaaS team, university lab' : 'e.g., Community clinic, regional logistics hub, tech team, research lab'}
                  />
                </div>
                <div className="jc2-field">
                  <label htmlFor="jc-industry">{isJa ? '業界・分野' : 'Industry Sector'}</label>
                  <select
                    id="jc-industry"
                    className="jc2-select"
                    value={state.profile.industry}
                    onChange={(e) => updateProfile('industry', e.target.value)}
                  >
                    {JOBS_INDUSTRIES.map((ind) => (
                      <option key={ind.id} value={ind.id}>
                        {isJa ? ind.jaLabel : ind.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="jc2-field">
                  <label htmlFor="jc-profile-type">{isJa ? 'キャリア段階' : 'Experience Profile'}</label>
                  <select
                    id="jc-profile-type"
                    className="jc2-select"
                    value={state.profile.profileType}
                    onChange={(e) => updateProfile('profileType', e.target.value)}
                  >
                    {JOBS_PROFILES.map((pr) => (
                      <option key={pr.id} value={pr.id}>
                        {isJa ? pr.jaLabel : pr.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="jc2-field jc2-field-tight">
                <label htmlFor="jc-region">{isJa ? '対象地域・書類ルール' : 'Target Job Market / Document Convention'}</label>
                <select
                  id="jc-region"
                  className="jc2-select"
                  value={state.profile.region}
                  onChange={(e) => updateProfile('region', e.target.value)}
                >
                  {JOBS_REGIONS.map((reg) => (
                    <option key={reg.id} value={reg.id}>
                      {isJa ? reg.jaLabel : reg.label}
                    </option>
                  ))}
                </select>
              </div>

              {profileNotice && (
                <p className="jc2-note-bar jc2-note-bar-brand" role="status">
                  {profileNotice}
                </p>
              )}
            </div>
          </details>

          <details className="ac-options">
            <summary>{isJa ? '求人検索・給与リサーチの公開ディレクトリ' : 'Public job search & salary directories'}</summary>
            <div className="jc2-hairline-list">
              {OPTIONAL_RESOURCES.map((res) => (
                <div key={res.name} className="jc2-hairline-row">
                  <div className="jc2-stack-xs">
                    <strong className="jc2-sub-h">{isJa ? res.jaName : res.name}</strong>
                    <p className="jc2-copy">{isJa ? res.jaNote : res.note}</p>
                  </div>
                  {res.url && (
                    <a href={res.url} target="_blank" rel="noreferrer" className="jc2-btn jc2-btn-sm">
                      {isJa ? '開く ↗' : 'Visit ↗'}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </details>

          <footer className="jc2-fineprint">
            <div className="jc2-row-between">
              <p className="jc2-muted-note">
                {isJa
                  ? '下書き・ストーリー・模擬面接の記録はこのブラウザ内にのみ保存されます。共有端末では終了時に消去できます。'
                  : 'All resumes, cover letters, stories, and mock notes stay in local browser storage on this device.'}
              </p>
              {!confirmClear ? (
                <button type="button" className="jc2-btn jc2-btn-sm" onClick={() => setConfirmClear(true)}>
                  {isJa ? 'ローカルデータを消去' : 'Clear local data'}
                </button>
              ) : (
                <div className="jc2-cluster-sm">
                  <button
                    type="button"
                    className="jc2-btn jc2-btn-sm jc2-btn-danger"
                    onClick={handleClearLocalData}
                  >
                    {isJa ? '消去を確定' : 'Confirm clear'}
                  </button>
                  <button type="button" className="jc2-btn jc2-btn-sm" onClick={() => setConfirmClear(false)}>
                    {isJa ? 'キャンセル' : 'Cancel'}
                  </button>
                </div>
              )}
            </div>
          </footer>
        </>
      )}

      {section === 'curriculum' && !activeLesson && (
        <div className="jc2-stack">
          <header className="jc2-view-head">
            <p className="jc2-eyebrow">
              {isJa ? '6ステージ · 全18レッスン' : '6 Stages · 18 Lessons'}
            </p>
            <h1>{isJa ? 'キャリア英語カリキュラム' : 'Career English Curriculum'}</h1>
            <p>
              {isJa
                ? '各レッスンは仕組みを理解する Study と自分の経験で書く Practice に分かれています。必要なステージから選べます。'
                : 'Every lesson pairs a concept-first Study view with a hands-on Practice draft. Start at Stage 1 or jump to the hiring step in front of you.'}
            </p>
          </header>

          <div className="jc2-tab-bar" role="group" aria-label={isJa ? 'ステージ絞り込み' : 'Filter by stage'}>
            <button
              type="button"
              className={`jc2-tab ${stageFilter === 'all' ? 'is-active' : ''}`}
              aria-pressed={stageFilter === 'all'}
              onClick={() => setStageFilter('all')}
            >
              {isJa ? '全6ステージ (18)' : 'All 6 Stages (18)'}
            </button>
            {JOBS_STAGES.map((st) => (
              <button
                key={st.id}
                type="button"
                className={`jc2-tab ${stageFilter === st.id ? 'is-active' : ''}`}
                aria-pressed={stageFilter === st.id}
                title={isJa ? st.jaTitle : st.title}
                onClick={() => setStageFilter(st.id)}
              >
                {isJa ? `ステージ ${st.number}` : `Stage ${st.number}`}
              </button>
            ))}
          </div>

          {JOBS_STAGES.filter((st) => stageFilter === 'all' || st.id === stageFilter).map((stage) => {
            const lessons = getStageLessons(stage.id)
            const doneInStage = lessons.filter((l) => (state.completedLessons || []).includes(l.id)).length
            return (
              <section key={stage.id} className="jc2-stage-block">
                <div className="jc2-stage-head">
                  <div className="jc2-row-between-baseline">
                    <div>
                      <span className="jc2-eyebrow">
                        {isJa ? `ステージ ${stage.number}` : `Stage ${stage.number}`}
                      </span>
                      <h2>{isJa ? stage.jaTitle : stage.title}</h2>
                    </div>
                    <span className="jc2-meta">
                      {doneInStage} / {lessons.length} {isJa ? '完了' : 'completed'}
                    </span>
                  </div>
                  <p className="jc2-copy">
                    {isJa ? stage.jaSummary : stage.summary}
                  </p>
                </div>

                <ul className="jc2-lesson-list">
                  {lessons.map((lesson) => {
                    const isDone = (state.completedLessons || []).includes(lesson.id)
                    return (
                      <li key={lesson.id} className="jc2-lesson-item">
                        <div className="jc2-lesson-main">
                          <span className="jc2-lesson-num">
                            {String(lesson.number).padStart(2, '0')}
                          </span>
                          <div className="jc2-lesson-copy">
                            <div className="jc2-cluster-sm">
                              <strong>{isJa ? lesson.jaTitle : lesson.title}</strong>
                              <span className="jc2-meta">~{lesson.estimatedMinutes}m</span>
                              {isDone && (
                                <span className="jc2-tag jc2-tag-brand">{isJa ? '完了' : 'Done'}</span>
                              )}
                            </div>
                            <p>{isJa ? lesson.jaSubtitle : lesson.subtitle}</p>
                          </div>
                        </div>

                        <div className="jc2-cluster-sm">
                          <a
                            href={jobsHash('curriculum', { lesson: lesson.id, mode: 'study' })}
                            className="jc2-btn jc2-btn-sm jc2-btn-primary"
                          >
                            {isJa ? '学ぶ' : 'Study'}
                          </a>
                          <a
                            href={jobsHash('curriculum', { lesson: lesson.id, mode: 'practice' })}
                            className="jc2-btn jc2-btn-sm"
                          >
                            {isJa ? '実践' : 'Practice'}
                          </a>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </section>
            )
          })}
        </div>
      )}

      {section === 'curriculum' && activeLesson && (
        <JobsLessonWorkspace
          key={`${activeLesson.id}-${lessonMode}`}
          lesson={activeLesson}
          mode={lessonMode}
          state={state}
          onSaveNote={handleSaveLessonNote}
          onToggleComplete={handleToggleLessonComplete}
          onSaveToCareerKit={handleSaveToCareerKit}
        />
      )}

      {section === 'resume' && (
        <ResumeCvStudio
          resume={state.resume}
          stories={state.stories}
          profile={state.profile}
          onChangeResume={(nextResume) =>
            updateState((prev) => ({
              ...prev,
              resume: typeof nextResume === 'function' ? nextResume(prev.resume) : nextResume,
            }))
          }
        />
      )}

      {section === 'cover-letter' && (
        <CoverLetterStudio
          coverLetters={state.coverLetters}
          activeCoverLetterId={state.activeCoverLetterId}
          stories={state.stories}
          resume={state.resume}
          profile={state.profile}
          onChangeLetters={(nextLetters) =>
            updateState((prev) => ({
              ...prev,
              coverLetters: typeof nextLetters === 'function' ? nextLetters(prev.coverLetters) : nextLetters,
            }))
          }
          onSelectLetter={(id) =>
            updateState((prev) => ({
              ...prev,
              activeCoverLetterId: id,
            }))
          }
        />
      )}

      {section === 'stories' && (
        <StoryBankWorkspace
          state={state}
          legacyNotes={legacyNotes}
          onUpdateState={updateState}
        />
      )}

      {section === 'mock' && (
        <MockInterviewSimulator
          state={state}
          onSaveSession={handleSaveMockSession}
        />
      )}
    </div>
  )
}
