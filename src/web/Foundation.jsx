import japaneseFoundation from '../course/locales/ja/foundations.json'
import { RichText, SourceContent } from './ContentBlocks'
import { useLanguage } from './Language'
import { useFoundationLanguage } from './useFoundationLanguage'
import studyMessages from '../course/locales/foundationStudy'
import { Fragment, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { foundationReading, twisterGuidance } from '../course/foundations-en'
import { alphabet, tongueGroups, allTwisters } from '../data'
import { getFoundationNavigation } from './pathway'
import { markTongueTwistersDone, TONGUE_TWISTERS_DONE_KEY } from './learning'
import { isArticoIOS } from './iosCourseHost'
import { LEVEL_ZERO_COMPLETED_ROUTE, readSocialStoreSnapshot, tongueCompletionCopy } from './levelZeroCompletion'
import {
  buildFoundationMilestonePayload,
  markFoundationLessonDone,
  readFoundationDoneIds,
} from './milestoneCatalog'
import { playCompletionChime } from './completionFeedback'
import { Glyph } from './LessonExperience'
import LessonFooter from './LessonFooter'
import CurriculumIcon, { foundationIcon } from './CurriculumIcon'
import OrientationFigure, { orientationFigures } from './OrientationFigures'
import { useLetterAudio } from './useLetterAudio'
import { pronunciationIntent } from './pronunciationAudio'
import OrientationGuide from './OrientationGuide'
import './foundation-readable.css'
import './tongue-twisters.css'

const ChapterCompleteModal = lazy(() =>
  import('./social-fluency/components/ChapterCompleteModal').then((m) => ({ default: m.ChapterCompleteModal }))
)
const TheoryAudioSample = lazy(() =>
  import('./FoundationContent').then((m) => ({ default: m.TheoryAudioSample }))
)
const YouTubeLessonPlayer = lazy(() =>
  import('./FoundationContent').then((m) => ({ default: m.YouTubeLessonPlayer }))
)
const AlphabetSongPlayer = lazy(() =>
  import('./AlphabetSongPlayer').then((m) => ({ default: m.AlphabetSongPlayer }))
)
const OrientationPractice = lazy(() => import('./OrientationPractice'))
const StudyPlan = lazy(() => import('./StudyPlan.jsx'))
const AlphabetRecognition = lazy(() => import('./AlphabetRecognition.jsx'))
const HandwritingWorksheets = lazy(() => import('./HandwritingWorksheets.jsx'))
const IpaReference = lazy(() => import('./IpaReference.jsx'))
const HandwritingAnimator = lazy(() => import('./HandwritingAnimator.jsx'))
const TongueTwisterStudy = lazy(() =>
  import('./TongueTwisters').then((m) => ({ default: m.TongueTwisterStudy }))
)
const TongueTwisterPractice = lazy(() =>
  import('./TongueTwisters').then((m) => ({ default: m.TongueTwisterPractice }))
)

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({
    block: 'start',
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
export function FoundationShell({ route, title, subtitle, sections = [], children, practicePath, completion }) {
  const { t, language } = useFoundationLanguage()
  const navigation = getFoundationNavigation(route.id)
  const isOrientationGuide = ['orientation', 'how-it-works'].includes(route.id)
  const practice = !isOrientationGuide && route.view !== 'study'
  const contents = useRef(null)
  return (
    <div className={`ip-page rf-page${isOrientationGuide ? ' rf-orientation-lesson' : route.id === 'letters' ? ' rf-alphabet-lesson' : route.id === 'tongue-intro' ? ' rf-tongue-lesson' : ''}`} lang={language}>
      <header className="ip-lesson-heading">
        <p className="ip-kicker">
          {isOrientationGuide ? (
            t(navigation.stage.title)
          ) : (
            <>
              {t(navigation.stage.title)} <span>/</span>{' '}
              {t('LESSON {id}', { id: String(navigation.index + 1).padStart(2, '0') })}
            </>
          )}
        </p>
        <div className="ip-heading-title"><CurriculumIcon name={foundationIcon(route.id)} size={30} /><h1>{title}</h1></div>
        <p>{subtitle}</p>
      </header>
      {(!isOrientationGuide || sections.length > 0) && (
        <div className={`ip-mode-bar${isOrientationGuide ? ' is-guide-only' : ''}`}>
          {!isOrientationGuide && (
            <nav className="ip-mode-switch" aria-label={t("Lesson mode")}>
              <a href={`#/foundation/${route.id}/study`} aria-current={!practice ? 'page' : undefined}>
                <Glyph name="book" size={18} /> {t("Study")} </a>
              <a
                href={`#${practicePath ?? `/foundation/${route.id}/practice`}`}
                aria-current={practice ? 'page' : undefined}
              >
                <Glyph name="headphones" size={18} /> {t("Practice")} </a>
            </nav>
          )}
          {!practice && sections.length > 0 ? (
            <details className="ip-contents" ref={contents}>
              <summary> {t("In this lesson")} <Glyph name="chevron" size={16} />
              </summary>
              <nav aria-label={t("Lesson contents")}>
                {sections.map((section, i) => (
                  <button
                    type="button"
                    key={section.id}
                    onClick={() => {
                      contents.current.open = false
                      scrollTo(section.id)
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                    <span>{section.title}</span>
                  </button>
                ))}
              </nav>
            </details>
          ) : route.id === 'tongue-intro' && practice ? null : !isOrientationGuide ? (
            <span className="ip-mode-detail">{t(navigation.stage.title)}</span>
          ) : null}
        </div>
      )}
      {children}
      <LessonFooter
        route={route}
        practice={practice}
        practicePath={practicePath}
        completion={completion}
        hidePracticeCta={isOrientationGuide}
      />
    </div>
  )
}

const letterNames = [
  'eɪ', 'bi', 'si', 'di', 'i', 'ɛf', 'dʒi', 'eɪtʃ', 'aɪ', 'dʒeɪ', 'keɪ', 'ɛl', 'ɛm',
  'ɛn', 'oʊ', 'pi', 'kju', 'ɑɹ', 'ɛs', 'ti', 'ju', 'vi', 'ˈdʌbəlju', 'ɛks', 'waɪ', 'zi',
]

function AlphabetBoard({ showcase = false }) {
  const { t, language } = useFoundationLanguage()
  const [selected, setSelected] = useState('')
  const { play, prepare, playing, error } = useLetterAudio()
  const capital = selected.toUpperCase()
  return (
    <div className={`rf-alphabet${showcase ? " rf-alphabet--showcase" : ""}`}>
      {['Uppercase', 'Lowercase'].map((form, i) => (
        <section key={form}>
          <h3>
            {showcase ? (language === "ja" ? (i ? "小文字（small letters）" : "大文字（capital letters）") : t(i ? "lowercase (small) letters" : "uppercase (capital) letters")) : <>{t(form)} <span>{i ? t("small letters") : t("capital letters")}</span></>}
          </h3>
          <div>
            {alphabet.map((letter) => {
              const value = i ? letter.toLowerCase() : letter
              return (
                <button
                  type="button"
                  key={value}
                  aria-label={language === 'ja' ? `${t(form)} ${value} を聞く` : t('Hear {form} {letter}', { form: t(form).toLowerCase(), letter: value })}
                  aria-pressed={selected === value}
                  data-playing={playing === letter || undefined}
                  data-paired={capital === letter || undefined}
                  {...pronunciationIntent(() => prepare(letter))}
                  onClick={() => {
                    setSelected(value)
                    play(letter)
                  }}
                >
                  {value}
                </button>
              )
            })}
          </div>
        </section>
      ))}
      <p className="ip-context" role="status">
        {error
          ? t('Letter playback is unavailable on this device. You can use the alphabet video instead.')
          : selected
            ? <span className="rf-letter-name" lang="en">
                <Glyph name="speaker" size={16} />
                <strong>{capital} {capital.toLowerCase()}</strong>
                <span>/{letterNames[alphabet.indexOf(capital)]}/</span>
              </span>
            : language === 'ja' ? '文字を押して名前を聞いてみよう。' : t('Choose a letter to hear its name.')}
      </p>
    </div>
  )
}

function TwisterCollection() {
  const { t, language } = useLanguage()
  return (
    <div className="rf-twister-groups">
      {tongueGroups.map((group, index) => (
        <section key={group.id}>
          <h3>
            {
              [
                t("Sound contrasts"),
                t("Clear consonants"),
                t("Clusters without extra vowels"),
                t("Rhythm & vowel movement"),
              ][index]
            }
          </h3>
          {group.items.map((item) => (
            <TwisterDetails key={item.id} item={item}>
              <span className="ip-register">{item.target}</span>
              <p className="rf-spoken" lang="en">{item.phrase}</p>
              <p className="ip-context">{twisterGuidance[item.id][0]}</p>
              <TheoryAudioSample
                phrase={item.phrase}
                target={item.target}
                src={`${import.meta.env.BASE_URL}audio/${item.id}.wav`}
              />
            </TwisterDetails>
          ))}
        </section>
      ))}
    </div>
  )
}

function TwisterDetails({ item, children }) {
  const [open, setOpen] = useState(item.id === allTwisters[0].id)
  return <details className="rf-twister-example rf-twister-choice" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
    <summary><span><small>{item.target}</small><span lang="en">{item.phrase}</span></span><Glyph name="chevron" size={18} /></summary>
    {open && <div className="rf-twister-body">{children}</div>}
  </details>
}

function LocalizedTwister({ block }) {
  const item = allTwisters.find((item) => item.id === block.id)
  return <TwisterDetails item={item}>
    {block.blocks.map((part) => <SourceContent key={part.id} block={part} examples={false} />)}
    <TheoryAudioSample phrase={item.phrase} target={item.target} src={`${import.meta.env.BASE_URL}audio/${item.id}.wav`} />
  </TwisterDetails>
}

// Editorial emphasis is explicit: **key idea**. No Markdown HTML is injected.
const highlightReadingKeywords = (value) =>
  value.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={index}>{part.slice(2, -2)}</strong>
      : part,
  )

export function Reading({ model }) {
  const { language } = useFoundationLanguage()
  const orientationFigure = (section, index) => {
    const config = orientationFigures[section.id]
    if (!config || index !== (language === 'ja' ? config.afterJa : config.afterEn)) return null
    return <OrientationFigure config={config} />
  }
  return (
    <div className="ip-reading">
      {model.sections.map((section, index) => (
        <section className={`ip-section${orientationFigures[section.id] ? " rf-illustrated-section" : ""}`} key={section.id} id={section.id}>
          <div className="ip-section-heading">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h2>{section.title}</h2>
          </div>
          {section.blocks?.map((block, i) => (
            <Fragment key={block.id}>
              {block.type === 'twister' ? <LocalizedTwister block={block} /> : <SourceContent block={block} examples={false} />}
              {orientationFigure(section, i)}
            </Fragment>
          ))}
          {section.paragraphs?.map((text, i) => (
            <Fragment key={i}>
              <p className="ip-prose">{highlightReadingKeywords(text)}</p>
              {orientationFigure(section, i)}
            </Fragment>
          ))}
          {section.items && (
            <ol className="rf-steps">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          )}
          {section.note && (
            <aside className="ip-note">
              <strong>{section.note[0]}</strong>
              <p>{section.note[1]}</p>
            </aside>
          )}
          {section.examples && (
            <div className="ip-phrase-grid">
              {section.examples.map(([en, context]) => (
                <article className="ip-phrase" key={en}>
                  <div className="ip-phrase-copy">
                    <p className="ip-phrase-text" lang="en">{en}</p>
                    <p className="ip-context">{context}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
          {section.id === 'write-model' && <HandwritingAnimator />}
          {section.id === 'sounds-listen' && <IpaReference mode="study" />}
          {section.video && (
            <YouTubeLessonPlayer
              videoId={section.video[0]}
              title={section.video[1]}
              credit={section.video[2]}
              startAt={section.video[3]}
              autoplay={false}
            />
          )}
          {section.link && (
            <a className="rf-resource" href={section.link[0]} target="_blank" rel="noreferrer">
              {section.link[1]} ↗
            </a>
          )}
          {section.widget === 'alphabet' && <AlphabetBoard />}
          {section.widget === 'twisters' && <TwisterCollection />}
        </section>
      ))}
    </div>
  )
}

function AlphabetLessonStudy({ model }) {
  const { language, t } = useFoundationLanguage()
  const [welcome, , tryIt] = model.sections
  const japaneseSteps = tryIt.blocks?.find((block) => block.type === 'list')?.items
  const intro = tryIt.blocks?.find((block) => block.type !== 'list')
  const note = tryIt.blocks?.filter((block) => block.type !== 'list').slice(1) ?? []
  const video = tryIt.video ?? ['MgmIHtp-ZQM', 'The Alphabet Song | Super Simple ABCs', 'Super Simple ABCs / Super Simple Songs', 20]

  return (
    <div className="rf-alphabet-journey">
      <div className="rf-alphabet-hero">
        <section className="rf-alphabet-copy" id="letters-start">
          <h2>{welcome.title}</h2>
          {welcome.paragraphs?.map((paragraph, index) => (
            <p className="ip-prose" key={index}>{highlightReadingKeywords(paragraph)}</p>
          ))}
          {welcome.blocks?.map((block) => <SourceContent key={block.id} block={block} examples={false} />)}
        </section>
        <section className="rf-alphabet-panel" id="letters-board" aria-label={language === 'ja' ? 'アルファベット26文字' : t('All 26 letters')}>
          <AlphabetBoard showcase />
        </section>
      </div>
      <section className="rf-alphabet-watch" id="letters-try">
        <p className="ip-kicker">{language === 'ja' ? '見る・言う・書く' : t('WATCH · SAY · WRITE')}</p>
        <h2>{tryIt.title}</h2>
        {tryIt.paragraphs?.slice(0, 1).map((paragraph, index) => <p className="ip-prose" key={index}>{highlightReadingKeywords(paragraph)}</p>)}
        {intro && <SourceContent block={intro} examples={false} />}
        <AlphabetSongPlayer
          fallback={
            <YouTubeLessonPlayer
              videoId={video[0]}
              title={video[1]}
              credit={video[2]}
              startAt={video[3]}
              autoplay={false}
            />
          }
        />
        <ol className="rf-alphabet-three-steps">
          {japaneseSteps
            ? japaneseSteps.map((item, index) => <li key={index}><span className="rf-alphabet-step-number">0{index + 1}</span><span><RichText runs={item.runs} /></span></li>)
            : tryIt.items?.map((item, index) => {
              const [verb, rest] = item.split(' — ')
              return <li key={index}><span className="rf-alphabet-step-number">0{index + 1}</span><span><strong>{verb}{language === 'en' ? '.' : ''}</strong> {rest}</span></li>
            })}
        </ol>
        {tryIt.paragraphs?.slice(1).map((paragraph, index) => <p className="ip-context rf-alphabet-note" key={index}>{highlightReadingKeywords(paragraph)}</p>)}
        {note.map((block) => <SourceContent key={block.id} block={block} examples={false} />)}
      </section>
    </div>
  )
}

function Reflection({ id, learning, update, label }) {
  const { t, language } = useLanguage()
  return (
    <label className="rf-reflection">
      {label}
      <span className="ip-context">{t("Optional · saved on this device")}</span>
      <textarea
        rows={4}
        maxLength={2000}
        placeholder={t("A short note is enough.")}
        value={learning.responses[`foundation-${id}`] ?? ''}
        onChange={(event) =>
          update((previous) => ({
            ...previous,
            responses: { ...previous.responses, [`foundation-${id}`]: event.target.value },
          }))
        }
      />
    </label>
  )
}
function FoundationPractice({ id, learning, update, initialTwister }) {
  const { t, language } = useLanguage()
  if (id === 'tongue-intro') return <TongueTwisterPractice initialId={initialTwister} />
  if (id === 'orientation') return <OrientationPractice learning={learning} update={update} />
  if (id === 'how-it-works') return <StudyPlan learning={learning} update={update} />
  if (id === 'letters') return <AlphabetRecognition />
  if (id === 'write') return <HandwritingWorksheets />
  if (id === 'sounds') return <IpaReference mode="practice" />
  const titles = {
    orientation: t("Find your reason."),
    'how-it-works': t("Choose a useful starting point."),
    write: t("Use a page of your own."),
    sounds: t("Notice one sound at a time."),
  }
  return (
    <section className="rf-practice">
      <p className="ip-kicker">{t("TRY IT YOURSELF")}</p>
      <h2>{titles[id]}</h2>

    </section>
  )
}

function foundationModel(id, language, t) {
  if (id === 'tongue-intro') return {
    title: language === 'ja' ? 'Tongue Twisters' : t('Tongue Twisters'),
    subtitle: language === 'ja' ? 'ちょっと言いにくい言葉で、英語の音に慣れよう。' : t('A playful way to practice speaking clearly.'),
    sections: [
      { id: 'tt-intro', title: language === 'ja' ? '早口言葉って何？' : t('Why tongue twisters?') },
      { id: 'tt-collection', title: language === 'ja' ? '24の早口言葉' : t('24 classics') },
    ],
  }
  if (language === 'ja') return japaneseFoundation[id]
  const source = foundationReading[id]
  const messages = studyMessages[language]
  if (!messages) return source
  const text = (key) => messages[key] ?? t(key)
  return {
    ...source,
    title: text(source.title),
    subtitle: text(source.subtitle),
    sections: source.sections.map(section => ({
      ...section,
      title: text(section.title),
      paragraphs: section.paragraphs.map(text),
      items: section.items?.map(text),
      examples: section.examples?.map(([phrase, explanation]) => [phrase, text(explanation)]),
    })),
  }
}

export default function Foundation({ route, learning, update }) {
  const { t, language } = useFoundationLanguage()
  const model = foundationModel(route.id, language, t)
  const copy = tongueCompletionCopy(language)
  const isOrientationGuide = ['orientation', 'how-it-works'].includes(route.id)
  const isUnifiedOrientationStudy = isOrientationGuide && route.view === 'study'
  const [doneIds, setDoneIds] = useState(readFoundationDoneIds)
  const [milestoneOpen, setMilestoneOpen] = useState(false)

  useEffect(() => {
    setMilestoneOpen(false)
  }, [route.id])

  const isDone =
    route.id === 'tongue-intro'
      ? learning.responses[TONGUE_TWISTERS_DONE_KEY] === '1'
      : isUnifiedOrientationStudy
        ? doneIds.includes('how-it-works') || doneIds.includes('orientation')
        : doneIds.includes(route.id)

  const milestoneId = isUnifiedOrientationStudy ? 'how-it-works' : route.id

  const milestonePayload = buildFoundationMilestonePayload({
    id: milestoneId,
    learning,
    socialStore: readSocialStoreSnapshot(),
    lang: language,
  })

  const completion = milestonePayload
    ? {
        ...copy,
        done: isDone,
        tier: milestonePayload.tier,
        replaceNext: true,
        isBoundary: isUnifiedOrientationStudy || route.id === 'how-it-works' || route.id === 'tongue-intro',
        onComplete: () => {
          playCompletionChime(milestonePayload.tier)
          if (route.id === 'tongue-intro') {
            update(markTongueTwistersDone)
          } else if (isUnifiedOrientationStudy) {
            markFoundationLessonDone('orientation')
            setDoneIds(markFoundationLessonDone('how-it-works'))
          } else {
            setDoneIds(markFoundationLessonDone(route.id))
          }
          setMilestoneOpen(true)
        },
      }
    : null

  if (isUnifiedOrientationStudy) {
    return (
      <>
        <div className="ip-page rf-page rf-orientation-lesson" lang={language}>
          <OrientationGuide completion={completion} />
        </div>
        {milestoneOpen && milestonePayload && (
          <Suspense fallback={null}>
            <ChapterCompleteModal
              payload={milestonePayload}
              lang={language}
              onClose={() => setMilestoneOpen(false)}
            />
          </Suspense>
        )}
      </>
    )
  }

  return (
    <>
      <FoundationShell
        route={route}
        title={model.title}
        subtitle={model.subtitle}
        sections={model.sections}
        completion={completion}
      >
        <Suspense fallback={null}>
          {isOrientationGuide || route.view === 'study' ? (
            route.id === 'tongue-intro' ? <TongueTwisterStudy /> :
              route.id === 'letters' ? <AlphabetLessonStudy model={model} /> : <Reading model={model} />
          ) : (
            <FoundationPractice id={route.id} learning={learning} update={update} initialTwister={route.legacyTwister} />
          )}
        </Suspense>
      </FoundationShell>
      {milestoneOpen && milestonePayload && (
        <Suspense fallback={null}>
          <ChapterCompleteModal
            payload={milestonePayload}
            lang={language}
            onClose={() => setMilestoneOpen(false)}
          />
        </Suspense>
      )}
    </>
  )
}
