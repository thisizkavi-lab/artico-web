import { useMemo, useState } from 'react'
import { useLanguage } from '../Language'
import { JOBS_INDUSTRIES } from './jobsNavigation.js'

const STORY_FAMILIES = [
  {
    code: 'C',
    label: 'C · Past Performance',
    jaLabel: 'C · 過去の実績・課題解決',
    hint: 'Delivering under real constraints',
    jaHint: '現実の制約の中で成果を出した経験',
  },
  {
    code: 'E',
    label: 'E · Conflict & Teamwork',
    jaLabel: 'E · 協働・対立調整',
    hint: 'Resolving friction or tense handoffs',
    jaHint: '意見の相違や現場の行き違いを調整した経験',
  },
  {
    code: 'F',
    label: 'F · Mistakes & Growth',
    jaLabel: 'F · 失敗・改善',
    hint: 'Owning an error and changing a habit',
    jaHint: 'ミスを誠実に認め、再発防止の習慣に変えた経験',
  },
  {
    code: 'H',
    label: 'H · Ownership & Priorities',
    jaLabel: 'H · 主体性・優先順位',
    hint: 'Stepping up without formal authority',
    jaHint: '指示待ちせず優先順位を整えたり改善した経験',
  },
  {
    code: 'I',
    label: 'I · Adaptability',
    jaLabel: 'I · 変化・想定外対応',
    hint: 'Pivoting calmly when plans break',
    jaHint: '急な欠員や予定外トラブルに対応した経験',
  },
]

const CURATED_INTERVIEWER_QUESTIONS = [
  {
    text: 'What separates solid from strong performance during the first 90 days in this role?',
    tag: 'First 90 Days',
    jaTag: '入社90日の期待値',
  },
  {
    text: 'What is the main workflow bottleneck this team is focused on improving right now?',
    tag: 'Priorities',
    jaTag: '現在の業務課題',
  },
  {
    text: 'How are schedules, shift handoffs, or urgent changes typically communicated on this team?',
    tag: 'Daily Ops',
    jaTag: '日常運用・連携',
  },
  {
    text: 'How does training or onboarding usually work during the first few weeks here?',
    tag: 'Onboarding',
    jaTag: '研修・立ち上がり',
  },
  {
    text: 'Who will this role collaborate with most closely day to day, and what makes that handoff go smoothly?',
    tag: 'Collaboration',
    jaTag: '周囲との協働',
  },
  {
    text: 'What are the next steps and realistic timeline for your hiring process from here?',
    tag: 'Timeline',
    jaTag: '選考スケジュール',
  },
]

function makeStoryId(prefix = 'story') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
}

function countWords(text) {
  const cleaned = String(text ?? '').trim()
  if (!cleaned) return 0
  return cleaned.split(/\s+/).filter(Boolean).length
}

function condenseCue(primary, secondary, fallback) {
  const source = [primary, secondary]
    .map((item) => String(item ?? '').replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .join(' / ')
  if (!source) return fallback
  const firstSentence = source.split(/(?<=[.!?])\s+/)[0] || source
  const words = firstSentence.split(/\s+/)
  if (words.length <= 16) return firstSentence
  return `${words.slice(0, 16).join(' ')}...`
}

export default function StoryBankWorkspace({ state, legacyNotes = [], onUpdateState }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const stories = Array.isArray(state?.stories) ? state.stories : []
  const kit = state?.kit || {
    introDraft: '',
    motivationDraft: '',
    weaknessDraft: '',
    questionsToAsk: [],
  }
  const questionsToAsk = Array.isArray(kit.questionsToAsk) ? kit.questionsToAsk : []
  const currentIndustry = JOBS_INDUSTRIES.find((item) => item.id === state?.profile?.industry)

  const [familyFilter, setFamilyFilter] = useState('ALL')
  const [editingId, setEditingId] = useState(null)
  const [keywordCardIds, setKeywordCardIds] = useState(() => ({}))
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [customQuestion, setCustomQuestion] = useState('')
  const [questionNotice, setQuestionNotice] = useState('')
  const [importedLegacyMap, setImportedLegacyMap] = useState(() => ({}))

  const applyUpdate = (updater) => {
    if (typeof onUpdateState !== 'function') return
    onUpdateState((prev) => updater(prev || state))
  }

  const personalStoryCount = useMemo(
    () => stories.filter((story) => !story.isSample).length,
    [stories],
  )

  const familyCounts = useMemo(() => {
    const counts = { ALL: stories.length, C: 0, E: 0, F: 0, H: 0, I: 0 }
    for (const story of stories) {
      const fams = Array.isArray(story.families) ? story.families : []
      for (const code of fams) {
        if (code in counts) counts[code] += 1
      }
    }
    return counts
  }, [stories])

  const filteredStories = useMemo(() => {
    if (familyFilter === 'ALL') return stories
    return stories.filter(
      (story) => Array.isArray(story.families) && story.families.includes(familyFilter),
    )
  }, [stories, familyFilter])

  const handleAddStory = () => {
    const newId = makeStoryId('story')
    const defaultFamily = familyFilter !== 'ALL' ? [familyFilter] : ['C']
    const blankStory = {
      id: newId,
      title: '',
      families: defaultFamily,
      situation: '',
      task: '',
      action: '',
      result: '',
      reflection: '',
      isSample: false,
    }
    applyUpdate((prev) => ({
      ...prev,
      stories: [blankStory, ...(Array.isArray(prev.stories) ? prev.stories : [])].slice(0, 30),
    }))
    setFamilyFilter('ALL')
    setEditingId(newId)
    setConfirmDeleteId(null)
  }

  const handleUpdateStoryField = (storyId, field, value) => {
    applyUpdate((prev) => ({
      ...prev,
      stories: (Array.isArray(prev.stories) ? prev.stories : []).map((story) =>
        story.id === storyId ? { ...story, [field]: value } : story,
      ),
    }))
  }

  const handleToggleStoryFamily = (storyId, code) => {
    applyUpdate((prev) => ({
      ...prev,
      stories: (Array.isArray(prev.stories) ? prev.stories : []).map((story) => {
        if (story.id !== storyId) return story
        const existing = Array.isArray(story.families) ? story.families : []
        const nextFamilies = existing.includes(code)
          ? existing.filter((item) => item !== code)
          : [...existing, code]
        return { ...story, families: nextFamilies }
      }),
    }))
  }

  const handleToggleOwnStory = (story) => {
    const markingAsOwn = Boolean(story.isSample)
    const cleanedTitle =
      markingAsOwn && typeof story.title === 'string'
        ? story.title.replace(/^Example:\s*/i, '')
        : story.title
    applyUpdate((prev) => ({
      ...prev,
      stories: (Array.isArray(prev.stories) ? prev.stories : []).map((item) =>
        item.id === story.id
          ? { ...item, isSample: !markingAsOwn, title: cleanedTitle }
          : item,
      ),
    }))
  }

  const handleDeleteStory = (storyId) => {
    applyUpdate((prev) => ({
      ...prev,
      stories: (Array.isArray(prev.stories) ? prev.stories : []).filter(
        (story) => story.id !== storyId,
      ),
    }))
    if (editingId === storyId) setEditingId(null)
    setConfirmDeleteId(null)
  }

  const toggleKeywordCard = (storyId) => {
    setKeywordCardIds((prev) => ({ ...prev, [storyId]: !prev[storyId] }))
  }

  const handleUpdateKitField = (field, value) => {
    applyUpdate((prev) => ({
      ...prev,
      kit: {
        ...(prev.kit || {}),
        [field]: String(value).slice(0, 2500),
      },
    }))
  }

  const handleAddQuestion = (rawQuestion) => {
    const cleaned = String(rawQuestion ?? '').replace(/\s+/g, ' ').trim()
    if (!cleaned) {
      setQuestionNotice(
        isJa
          ? '追加する質問を入力してください。'
          : 'Type a question before adding it.',
      )
      return
    }
    if (questionsToAsk.length >= 15) {
      setQuestionNotice(
        isJa
          ? '保存できる質問は最大15件です。'
          : 'Up to 15 questions can be stored. Remove one first.',
      )
      return
    }
    const alreadyExists = questionsToAsk.some(
      (q) => q.trim().toLowerCase() === cleaned.toLowerCase(),
    )
    if (alreadyExists) {
      setQuestionNotice(
        isJa
          ? '同じ質問がすでにリストにあります。'
          : 'That question is already in your list.',
      )
      return
    }
    applyUpdate((prev) => {
      const currentList = Array.isArray(prev.kit?.questionsToAsk) ? prev.kit.questionsToAsk : []
      return {
        ...prev,
        kit: {
          ...(prev.kit || {}),
          questionsToAsk: [...currentList, cleaned].slice(0, 15),
        },
      }
    })
    setCustomQuestion('')
    setQuestionNotice('')
  }

  const handleRemoveQuestion = (indexToRemove) => {
    applyUpdate((prev) => {
      const currentList = Array.isArray(prev.kit?.questionsToAsk) ? prev.kit.questionsToAsk : []
      return {
        ...prev,
        kit: {
          ...(prev.kit || {}),
          questionsToAsk: currentList.filter((_, idx) => idx !== indexToRemove),
        },
      }
    })
    setQuestionNotice('')
  }

  const handleImportLegacyNote = (note) => {
    const newId = makeStoryId('story-legacy')
    const draftStory = {
      id: newId,
      title: isJa
        ? `旧コースのメモ (Lesson ${note.legacyId})`
        : `Draft from Previous Note (Lesson ${note.legacyId})`,
      families: ['C'],
      situation: String(note.text ?? '').trim().slice(0, 1600),
      task: '',
      action: '',
      result: '',
      reflection: '',
      isSample: false,
    }
    applyUpdate((prev) => ({
      ...prev,
      stories: [draftStory, ...(Array.isArray(prev.stories) ? prev.stories : [])].slice(0, 30),
    }))
    setFamilyFilter('ALL')
    setEditingId(newId)
    setImportedLegacyMap((prev) => ({ ...prev, [note.legacyId]: true }))
  }

  const introWords = countWords(kit.introDraft)
  const introSeconds = introWords > 0 ? Math.max(5, Math.round((introWords / 135) * 60)) : 0

  return (
    <div className="jc2-stack">
      {/* Section A: Story Bank */}
      <section className="jc2-panel" aria-labelledby="jc2-storybank-heading">
        <div className="jc2-panel-head jc2-stack-sm">
          <div className="jc2-row-between-start">
            <div className="jc2-stack-xs">
              <h2 id="jc2-storybank-heading" className="jc2-section-h">
                {isJa ? '経験ストーリーバンク (Story Bank)' : 'Story Bank'}
              </h2>
              <p className="jc2-copy">
                {isJa
                  ? '実務・シフト・学業から4〜6本の具体的な経験を整理し、実績(C)・協働(E)・改善(F)・主体性(H)・変化対応(I)へ自在に応用します。'
                  : 'Keep 4-6 real experiences ready so you can adapt naturally across Past Performance (C), Teamwork (E), Growth (F), Ownership (H), and Adaptability (I).'}
              </p>
            </div>

            <div className="jc2-cluster">
              <span className="jc2-meta">
                {isJa
                  ? `自分のストーリー: ${personalStoryCount}件 (目安 4〜6)`
                  : `${personalStoryCount} personal (target 4-6)`}
              </span>
              {currentIndustry && (
                <span className="jc2-tag">
                  {isJa ? currentIndustry.jaLabel : currentIndustry.label}
                </span>
              )}
              <button type="button" className="jc2-btn jc2-btn-primary jc2-btn-sm" onClick={handleAddStory}>
                {isJa ? '+ ストーリーを追加' : '+ Add Story'}
              </button>
            </div>
          </div>

          <div
            className="jc2-filter-bar"
            role="group"
            aria-label={isJa ? '質問ファミリーの絞り込み' : 'Filter stories by question family'}
          >
            <button
              type="button"
              className={`jc2-nav-pill${familyFilter === 'ALL' ? ' is-active' : ''}`}
              aria-pressed={familyFilter === 'ALL'}
              onClick={() => setFamilyFilter('ALL')}
            >
              {isJa ? `すべて (${familyCounts.ALL})` : `All (${familyCounts.ALL})`}
            </button>
            {STORY_FAMILIES.map((fam) => (
              <button
                key={fam.code}
                type="button"
                className={`jc2-nav-pill${familyFilter === fam.code ? ' is-active' : ''}`}
                aria-pressed={familyFilter === fam.code}
                title={isJa ? fam.jaHint : fam.hint}
                onClick={() => setFamilyFilter(fam.code)}
              >
                {isJa ? fam.jaLabel : fam.label} ({familyCounts[fam.code]})
              </button>
            ))}
          </div>
        </div>

        {filteredStories.length === 0 ? (
          <div className="jc2-stack-sm">
            <p className="jc2-copy">
              {stories.length === 0
                ? isJa
                  ? 'まだストーリーが登録されていません。最近の仕事・シフト・授業・活動から1件追加してみましょう。'
                  : 'No stories saved yet. Add your first concrete experience from a job, shift, class, or project.'
                : isJa
                  ? `ファミリー ${familyFilter} にタグ付けされたストーリーはまだありません。`
                  : `No stories are tagged with Family ${familyFilter} yet.`}
            </p>
            <div className="jc2-cluster-sm">
              {familyFilter !== 'ALL' && (
                <button type="button" className="jc2-btn jc2-btn-sm" onClick={() => setFamilyFilter('ALL')}>
                  {isJa ? 'すべて表示' : 'Show All'}
                </button>
              )}
              <button type="button" className="jc2-btn jc2-btn-primary jc2-btn-sm" onClick={handleAddStory}>
                {isJa ? '+ ストーリーを追加' : '+ Add Story'}
              </button>
            </div>
          </div>
        ) : (
          <div className="jc2-entry-list">
            {filteredStories.map((story) => {
              const isEditing = editingId === story.id
              const isKeywordMode = Boolean(keywordCardIds[story.id]) && !isEditing
              const storyFamilies = Array.isArray(story.families) ? story.families : []
              const displayTitle = story.title?.trim()
                ? story.title
                : isJa
                  ? '(無題のストーリー)'
                  : '(Untitled Story)'

              return (
                <article key={story.id} className="jc2-entry-item jc2-stack-sm">
                  <div className="jc2-row-between-start">
                    <div className="jc2-stack-xs">
                      <div className="jc2-cluster-sm">
                        {story.isSample && (
                          <span className="jc2-tag">
                            {isJa ? 'サンプル例' : 'Sample'}
                          </span>
                        )}
                        {storyFamilies.map((code) => {
                          const meta = STORY_FAMILIES.find((item) => item.code === code)
                          return (
                            <span key={code} className="jc2-tag jc2-tag-brand">
                              {meta ? (isJa ? meta.jaLabel : meta.label) : code}
                            </span>
                          )
                        })}
                        {storyFamilies.length === 0 && (
                          <span className="jc2-tag jc2-tag-subtle">
                            {isJa ? '未分類' : 'Untagged'}
                          </span>
                        )}
                      </div>
                      {!isEditing && <h3 className="jc2-sub-h">{displayTitle}</h3>}
                    </div>

                    <div className="jc2-cluster-sm">
                      {!isEditing && (
                        <button
                          type="button"
                          className={`jc2-btn jc2-btn-sm${isKeywordMode ? ' is-selected' : ''}`}
                          aria-pressed={isKeywordMode}
                          onClick={() => toggleKeywordCard(story.id)}
                        >
                          {isKeywordMode
                            ? isJa ? '全文ノート' : 'Show Full Notes'
                            : isJa ? '声出しキーワードカード' : 'Speak-Out-Loud Keyword Card'}
                        </button>
                      )}
                      <button
                        type="button"
                        className={`jc2-btn jc2-btn-sm${isEditing ? ' jc2-btn-primary' : ''}`}
                        onClick={() => {
                          setEditingId(isEditing ? null : story.id)
                          setConfirmDeleteId(null)
                        }}
                      >
                        {isEditing
                          ? isJa ? '完了' : 'Done'
                          : isJa ? '編集' : 'Edit'}
                      </button>
                      {confirmDeleteId === story.id ? (
                        <>
                          <button
                            type="button"
                            className="jc2-btn jc2-btn-sm jc2-btn-danger"
                            onClick={() => handleDeleteStory(story.id)}
                          >
                            {isJa ? '削除を確定' : 'Confirm'}
                          </button>
                          <button
                            type="button"
                            className="jc2-btn jc2-btn-sm"
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            {isJa ? 'キャンセル' : 'Cancel'}
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="jc2-btn jc2-btn-sm"
                          onClick={() => setConfirmDeleteId(story.id)}
                        >
                          {isJa ? '削除' : 'Delete'}
                        </button>
                      )}
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="jc2-stack-xs">
                      {story.isSample && (
                        <div className="jc2-note-bar jc2-row-between">
                          <span>
                            {isJa
                              ? '自分の経験に書き換えたら「自分のストーリーにする」を押してください。'
                              : 'Once you replace these details with your own experience, mark it as yours.'}
                          </span>
                          <button
                            type="button"
                            className="jc2-btn jc2-btn-sm jc2-btn-primary"
                            onClick={() => handleToggleOwnStory(story)}
                          >
                            {isJa ? '自分のストーリーにする' : 'Mark as My Story'}
                          </button>
                        </div>
                      )}

                      <div className="jc2-field">
                        <label htmlFor={`story-title-${story.id}`}>
                          {isJa ? 'ストーリーの見出し' : 'Story Title'}
                        </label>
                        <input
                          id={`story-title-${story.id}`}
                          type="text"
                          className="jc2-input"
                          maxLength={140}
                          value={story.title || ''}
                          placeholder={
                            isJa
                              ? '例: 週末の混雑時にレジ担当と注文整理を立て直した経験'
                              : 'e.g., Reorganizing a messy handoff log during Q4 peak volume'
                          }
                          onChange={(e) => handleUpdateStoryField(story.id, 'title', e.target.value)}
                        />
                      </div>

                      <fieldset className="jc2-fieldset-reset">
                        <legend className="jc2-fieldset-legend">
                          {isJa ? '対応する質問ファミリー (複数可)' : 'Applicable Question Families'}
                        </legend>
                        <div className="jc2-filter-bar">
                          {STORY_FAMILIES.map((fam) => {
                            const checked = storyFamilies.includes(fam.code)
                            return (
                              <label
                                key={fam.code}
                                className={`jc2-nav-pill${checked ? ' is-active' : ''}`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => handleToggleStoryFamily(story.id, fam.code)}
                                />
                                {isJa ? fam.jaLabel : fam.label}
                              </label>
                            )
                          })}
                        </div>
                      </fieldset>

                      <div className="jc2-grid-2">
                        <div className="jc2-field">
                          <label htmlFor={`story-sit-${story.id}`}>
                            {isJa ? 'Situation (状況・背景)' : 'Situation (setting & constraint)'}
                          </label>
                          <textarea
                            id={`story-sit-${story.id}`}
                            className="jc2-textarea"
                            rows={3}
                            maxLength={1600}
                            value={story.situation || ''}
                            placeholder="Where were you working or studying, and what problem came up?"
                            onChange={(e) => handleUpdateStoryField(story.id, 'situation', e.target.value)}
                          />
                        </div>
                        <div className="jc2-field">
                          <label htmlFor={`story-task-${story.id}`}>
                            {isJa ? 'Task (自分の役割・責任)' : 'Task (your responsibility)'}
                          </label>
                          <textarea
                            id={`story-task-${story.id}`}
                            className="jc2-textarea"
                            rows={3}
                            maxLength={1600}
                            value={story.task || ''}
                            placeholder="What needed to happen on your watch?"
                            onChange={(e) => handleUpdateStoryField(story.id, 'task', e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="jc2-field">
                        <label htmlFor={`story-act-${story.id}`}>
                          {isJa
                            ? 'Action (自分が取った行動: "I" で明確に)'
                            : 'Action (credit teammates, specify your "I" steps)'}
                        </label>
                        <textarea
                          id={`story-act-${story.id}`}
                          className="jc2-textarea"
                          rows={3}
                          maxLength={1800}
                          value={story.action || ''}
                          placeholder="List the 2-3 concrete steps you took, decisions you made, or conversations you initiated."
                          onChange={(e) => handleUpdateStoryField(story.id, 'action', e.target.value)}
                        />
                      </div>

                      <div className="jc2-grid-2">
                        <div className="jc2-field jc2-field-tight">
                          <label htmlFor={`story-res-${story.id}`}>
                            {isJa ? 'Result (確認できる結果)' : 'Result (verifiable outcome)'}
                          </label>
                          <textarea
                            id={`story-res-${story.id}`}
                            className="jc2-textarea"
                            rows={3}
                            maxLength={1600}
                            value={story.result || ''}
                            placeholder="What visibly improved afterward? Concrete operational facts beat guessed percentages."
                            onChange={(e) => handleUpdateStoryField(story.id, 'result', e.target.value)}
                          />
                        </div>
                        <div className="jc2-field jc2-field-tight">
                          <label htmlFor={`story-ref-${story.id}`}>
                            {isJa ? 'Reflection (学び・習慣)' : 'Reflection (habit you still use)'}
                          </label>
                          <textarea
                            id={`story-ref-${story.id}`}
                            className="jc2-textarea"
                            rows={3}
                            maxLength={1000}
                            value={story.reflection || ''}
                            placeholder="What changed in how you work because of this experience?"
                            onChange={(e) => handleUpdateStoryField(story.id, 'reflection', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ) : isKeywordMode ? (
                    <div className="jc2-keyword-card">
                      <strong className="jc2-sub-h">
                        {isJa
                          ? '声出しキーワードカード (3つの手がかりのみで60〜90秒話す)'
                          : 'Speak-Out-Loud Keyword Card (3 Cues · 60-90s Unscripted)'}
                      </strong>
                      <ul className="jc2-keyword-list">
                        <li>
                          <strong>{isJa ? '1. 状況と役割:' : '1. Context & Role:'}</strong>{' '}
                          {story.situation || story.task ? (
                            <span lang="en">{condenseCue(story.situation, story.task, '')}</span>
                          ) : (
                            <span className="jc2-meta">
                              {isJa ? '(状況・役割を入力すると表示されます)' : '(Add Situation or Task notes)'}
                            </span>
                          )}
                        </li>
                        <li>
                          <strong>{isJa ? '2. 自分の行動 ("I"):' : '2. My Specific Action:'}</strong>{' '}
                          {story.action ? (
                            <span lang="en">{condenseCue(story.action, '', '')}</span>
                          ) : (
                            <span className="jc2-meta">
                              {isJa ? '(行動を入力すると表示されます)' : '(Add Action notes)'}
                            </span>
                          )}
                        </li>
                        <li>
                          <strong>{isJa ? '3. 結果と学び:' : '3. Outcome & Takeaway:'}</strong>{' '}
                          {story.result || story.reflection ? (
                            <span lang="en">{condenseCue(story.result, story.reflection, '')}</span>
                          ) : (
                            <span className="jc2-meta">
                              {isJa ? '(結果・学びを入力すると表示されます)' : '(Add Result or Reflection notes)'}
                            </span>
                          )}
                        </li>
                      </ul>
                    </div>
                  ) : (
                    <div className="jc2-story-cols">
                      <div>
                        <span className="jc2-kicker">
                          {isJa ? 'Situation & Task' : 'Situation & Task'}
                        </span>
                        <p className="jc2-copy-ink jc2-prewrap">
                          {[story.situation, story.task].filter(Boolean).join(' ') || (
                            <span className="jc2-meta">
                              {isJa ? '未入力 (「編集」から追加)' : 'Empty (click Edit)'}
                            </span>
                          )}
                        </p>
                      </div>
                      <div>
                        <span className="jc2-kicker">
                          {isJa ? 'My Action' : 'My Action'}
                        </span>
                        <p className="jc2-copy-ink jc2-prewrap">
                          {story.action || (
                            <span className="jc2-meta">{isJa ? '未入力' : 'Empty'}</span>
                          )}
                        </p>
                      </div>
                      <div>
                        <span className="jc2-kicker">
                          {isJa ? 'Result & Reflection' : 'Result & Reflection'}
                        </span>
                        <p className="jc2-copy-ink jc2-prewrap">
                          {[story.result, story.reflection].filter(Boolean).join(' ') || (
                            <span className="jc2-meta">{isJa ? '未入力' : 'Empty'}</span>
                          )}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        )}
      </section>

      {/* Section B: Career Kit */}
      <section className="jc2-panel" aria-labelledby="jc2-careerkit-heading">
        <div className="jc2-panel-head">
          <h2 id="jc2-careerkit-heading" className="jc2-section-h">
            {isJa ? 'パーソナル・キャリアキット (Career Kit)' : 'Personal Career Kit'}
          </h2>
          <p className="jc2-copy">
            {isJa
              ? '自己紹介・現実的な志望理由・課題と対処習慣・逆質問を自分の言葉で整えておきます。'
              : 'Draft anchor notes in your own voice for recurring opening, motivation, growth, and closing questions.'}
          </p>
        </div>

        <div className="jc2-kit-grid">
          {/* 1. 60-Second Self-Introduction */}
          <div className="jc2-kit-cell">
            <div className="jc2-row-between-baseline">
              <h3 className="jc2-sub-h">
                {isJa ? '1. 60秒の自己紹介' : '1. 60-Second Self-Introduction'}
              </h3>
              <span className="jc2-meta">
                {introWords > 0
                  ? isJa
                    ? `${introWords}語 (~${introSeconds}秒)`
                    : `${introWords} words (~${introSeconds}s)`
                  : isJa
                    ? '目安 110〜160語'
                    : '110-160 words'}
              </span>
            </div>
            <p className="jc2-copy">
              {isJa
                ? '「現在 (今の仕事・専攻) → 過去 (実績1〜2点) → 今後 (応募職種との接点)」の順で簡潔にまとめます。'
                : 'Present (current role & strength) → Past (1-2 concrete proofs) → Future (why this role fits next).'}
            </p>
            <div className="jc2-field jc2-field-tight">
              <label htmlFor="jc2-kit-intro" className="jc2-sr-only">
                {isJa ? '自己紹介ドラフト' : 'Self-Introduction Draft'}
              </label>
              <textarea
                id="jc2-kit-intro"
                className="jc2-textarea"
                rows={5}
                maxLength={2500}
                value={kit.introDraft || ''}
                placeholder="Right now I work as... Over the past two years I have focused on... I am looking at this role because..."
                onChange={(e) => handleUpdateKitField('introDraft', e.target.value)}
              />
            </div>
          </div>

          {/* 2. Practical Motivation */}
          <div className="jc2-kit-cell">
            <h3 className="jc2-sub-h">
              {isJa ? '2. 現実的な志望動機' : '2. Practical Motivation'}
            </h3>
            <p className="jc2-copy">
              {isJa
                ? '安定した勤務体制、スキル習得、丁寧な業務運用など、誇張のない実務的な動機を言葉にします。'
                : 'State grounded adult reasons: steady operations, skill growth, schedule fit, and the day-to-day work you do well.'}
            </p>
            <div className="jc2-field jc2-field-tight">
              <label htmlFor="jc2-kit-motivation" className="jc2-sr-only">
                {isJa ? '志望動機ドラフト' : 'Practical Motivation Draft'}
              </label>
              <textarea
                id="jc2-kit-motivation"
                className="jc2-textarea"
                rows={5}
                maxLength={2500}
                value={kit.motivationDraft || ''}
                placeholder="I am looking for a steady team where clear routines matter, where I can apply my experience in..., and build deeper skill in..."
                onChange={(e) => handleUpdateKitField('motivationDraft', e.target.value)}
              />
            </div>
          </div>

          {/* 3. Candid Weakness & Habit */}
          <div className="jc2-kit-cell">
            <h3 className="jc2-sub-h">
              {isJa ? '3. 実際の課題と対処習慣' : '3. Candid Growth Area & Habit'}
            </h3>
            <p className="jc2-copy">
              {isJa
                ? '「完璧主義」などの言い換えは避け、致命的でない実際の課題1つと、今続けている対策習慣を書きます。'
                : 'Skip disguised praise ("perfectionist"). Name one real, manageable growth edge and the concrete habit you use to handle it.'}
            </p>
            <div className="jc2-field jc2-field-tight">
              <label htmlFor="jc2-kit-weakness" className="jc2-sr-only">
                {isJa ? '弱みと対処習慣ドラフト' : 'Growth Area & Habit Draft'}
              </label>
              <textarea
                id="jc2-kit-weakness"
                className="jc2-textarea"
                rows={5}
                maxLength={2500}
                value={kit.weaknessDraft || ''}
                placeholder="One habit I actively watch for is... To keep it in check day to day, I now..."
                onChange={(e) => handleUpdateKitField('weaknessDraft', e.target.value)}
              />
            </div>
          </div>

          {/* 4. Questions to Ask Interviewers */}
          <div className="jc2-kit-cell">
            <h3 className="jc2-sub-h">
              {isJa ? '4. 面接官への逆質問リスト' : '4. Questions to Ask Interviewers'}
            </h3>
            <p className="jc2-copy">
              {isJa
                ? '期待値・業務課題・研修・選考日程について、本当に確認したい質問を2〜5個用意します。'
                : 'Keep 2-5 direct questions ready about 90-day expectations, daily workflows, onboarding, and timeline.'}
            </p>

            {questionsToAsk.length > 0 && (
              <ul className="jc2-question-list">
                {questionsToAsk.map((question, index) => (
                  <li key={`${question}-${index}`} className="jc2-question-row">
                    <span lang="en">{question}</span>
                    <button
                      type="button"
                      className="jc2-btn jc2-btn-sm"
                      aria-label={isJa ? `質問を削除: ${question}` : `Remove question: ${question}`}
                      onClick={() => handleRemoveQuestion(index)}
                    >
                      {isJa ? '削除' : 'Remove'}
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="jc2-inline-input-row">
              <input
                type="text"
                className="jc2-input"
                aria-label={isJa ? '独自の逆質問を入力' : 'Add a custom question for interviewers'}
                maxLength={220}
                value={customQuestion}
                placeholder={isJa ? '独自の質問を追加 (英語)...' : 'Add your own question...'}
                onChange={(e) => {
                  setCustomQuestion(e.target.value)
                  if (questionNotice) setQuestionNotice('')
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    handleAddQuestion(customQuestion)
                  }
                }}
              />
              <button
                type="button"
                className="jc2-btn jc2-btn-primary jc2-btn-sm"
                onClick={() => handleAddQuestion(customQuestion)}
              >
                {isJa ? '+ 追加' : '+ Add'}
              </button>
            </div>

            {questionNotice && (
              <p role="status" className="jc2-muted-note">
                {questionNotice}
              </p>
            )}

            <div className="jc2-stack-xs">
              <span className="jc2-kicker">
                {isJa ? '定番の実用的な逆質問' : 'Suggested Questions'}
              </span>
              <div className="jc2-question-list">
                {CURATED_INTERVIEWER_QUESTIONS.map((item) => {
                  const isAdded = questionsToAsk.some(
                    (q) => q.trim().toLowerCase() === item.text.toLowerCase(),
                  )
                  return (
                    <div key={item.text} className="jc2-question-row">
                      <div className="jc2-stack-xs">
                        <span className="jc2-meta">{isJa ? item.jaTag : item.tag}</span>
                        <span lang="en">{item.text}</span>
                      </div>
                      <button
                        type="button"
                        className="jc2-chip-btn"
                        disabled={isAdded}
                        onClick={() => handleAddQuestion(item.text)}
                      >
                        {isAdded ? (isJa ? '追加済' : 'Added') : '+ Add'}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section C: Legacy Saved Notes */}
      {Array.isArray(legacyNotes) && legacyNotes.length > 0 && (
        <section className="jc2-panel" aria-labelledby="jc2-legacy-notes-heading">
          <div className="jc2-panel-head">
            <h2 id="jc2-legacy-notes-heading" className="jc2-section-h">
              {isJa ? '以前のコースの保存メモ' : 'Saved Notes From Previous Workbook'}
            </h2>
            <p className="jc2-copy">
              {isJa
                ? '以前のコースで記入した内容は読み取り専用で保持されています。ストーリーバンクへ変換できます。'
                : 'Earlier workbook notes are preserved here read-only and can be converted into Story Bank drafts.'}
            </p>
          </div>
          <div className="jc2-entry-list">
            {legacyNotes.map((note) => {
              const wasImported = Boolean(importedLegacyMap[note.legacyId])
              return (
                <div key={note.legacyId} className="jc2-entry-item jc2-stack-xs">
                  <div className="jc2-row-between">
                    <span className="jc2-tag">
                      {isJa ? `旧レッスン ${note.legacyId}` : `Lesson ${note.legacyId}`}
                    </span>
                    <div className="jc2-cluster-sm">
                      {wasImported && (
                        <span className="jc2-meta">
                          {isJa ? '追加済み' : 'Added above'}
                        </span>
                      )}
                      <button
                        type="button"
                        className="jc2-btn jc2-btn-sm"
                        onClick={() => handleImportLegacyNote(note)}
                      >
                        {isJa ? 'ストーリー下書きへ変換 →' : 'Convert to Story Draft →'}
                      </button>
                    </div>
                  </div>
                  <p className="jc2-copy-ink jc2-prewrap">{note.text}</p>
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
