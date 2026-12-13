import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { foundationCopy, useFoundationLanguage } from './useFoundationLanguage'
import { Glyph } from './LessonExperience'
import { ipaGroups, allIpaSounds } from './ipaSounds'
import ipaExamples from './ipaExamples.json'
import { ipaIsolatedAudio } from './ipaIsolatedAudio'
import { createPronunciationCache, pronunciationIntent } from './pronunciationAudio'
import './ipa-reference.css'

// The reference uses two main tables, with the less-common sounds below Vowels.
// American /r/ is displayed as "r"; General American /ɹ/ is its IPA value.
const consonants = ipaGroups[0]
const vowels = {
  id: 'vowels', title: 'Vowels', ja: '母音',
  sounds: [
    'i', 'ɪ', 'eɪ', 'ɛ', 'æ', 'ʌ', 'ə', 'u', 'ʊ', 'oʊ',
    'ɔ', 'ɑ', 'aɪ', 'aʊ', 'ɔɪ',
  ].map(ipa => allIpaSounds.find(item => item.ipa === ipa)),
}
const lessCommon = {
  id: 'less-common', title: 'Less common sounds', ja: 'あまり使われない音',
  sounds: [
    { ipa: 'x', word: 'loch', clue: 'A fricative often heard in loanwords.', ja: '主に借用語で聞く摩擦音。' },
    { ipa: 'ʔ', word: 'uh-oh', clue: 'A brief closure in the throat.', ja: 'のどで息を一瞬止める音。' },
  ],
}
const displayGroups = [consonants, vowels, lessCommon]
const displaySymbol = ipa => ipa === 'ɹ' ? 'r' : ipa === 'eɪ' ? 'e / eɪ' : ipa

const copy = {
  en: {
    symbol: 'IPA', word: 'Examples', listen: 'Hear',
    playingRecording: 'Playing audio',
    unavailable: 'Audio could not play. Please try again.',
    choose: 'Choose a sound', practiceTitle: 'Listen. Say. Compare.',
    practiceIntro: 'Tap a symbol or word to hear it. Green letters show the sound inside each example.',
    practiceStep: 'Listen to the examples, then repeat them aloud.',
    studyNote: 'Blue speakers play the IPA sound. Click an example to hear the complete word.',
    sourceNote: 'The r row represents the American /ɹ/ sound. Actual pronunciation can vary by accent; /ɑ/ and /ɔ/ are merged for many speakers.',
    specialNote: 'IPA audio comes from the supplied sound reference. Word examples use the Artico voice.',
    stress: '(stressed positions)', unstress: '(unstressed positions)',
    soundIn: 'Hear the word',
  },
  ja: {
    symbol: 'IPA', word: '例の単語', listen: '聞く',
    playingRecording: '音声を再生中',
    unavailable: '音声を再生できませんでした。もう一度お試しください。',
    choose: '音を選ぶ', practiceTitle: '聞く・言う・比べる',
    practiceIntro: 'IPA記号や単語を押すと発音を聞けます。緑色の文字が、その音を表すつづりです。',
    practiceStep: '例の単語を聞き、声に出してみましょう。',
    studyNote: '青いスピーカーからIPAの音が流れます。単語を押すと単語全体の発音が聞けます。',
    sourceNote: 'r はアメリカ英語の /ɹ/ を表します。発音は地域や話者によって異なり、/ɑ/ と /ɔ/ を区別しない人も多くいます。',
    specialNote: 'IPA記号の音声と単語の例文音声は異なる録音です。',
    stress: '（強勢のある位置）', unstress: '（強勢のない位置）',
    soundIn: '単語の音声：',
  },
}

function pronunciationUrl(sound, word, backup = false) {
  if (!word) return ipaIsolatedAudio[sound.ipa]
  const key = word.toLowerCase().replace(/[^a-z]/g, '')
  const base = import.meta.env.BASE_URL
  return backup ? `${base}audio/ipa-one-voice/${key}.wav` : `${base}audio/ipa-words-ga/${key}.mp3`
}

function useIpaPlayback() {
  const [clips] = useState(createPronunciationCache)
  const audioRef = useRef(null)
  const [active, setActive] = useState(null)
  useEffect(() => () => {
    audioRef.current = null
    clips.clear()
  }, [clips])

  const prepare = useCallback((sound, word) => {
    clips.prepare(pronunciationUrl(sound, word))
  }, [clips])

  const play = useCallback((sound, word = null) => {
    // A new choice interrupts this clip, including an older pending request.
    audioRef.current?.pause()
    const target = { ipa: sound.ipa, word }
    setActive({ ...target, state: 'loading' })

    function start(url, fallback) {
      const audio = clips.get(url)
      audioRef.current = audio
      if (!audio) return setActive({ ...target, state: 'error' })
      const failed = error => {
        // A rapid replay may reuse the same element before its last play()
        // promise rejects. Only this particular attempt can start a backup.
        if (audioRef.current !== audio || audio.onerror !== failed) return
        audioRef.current = null
        if (fallback && error?.name !== 'NotAllowedError') start(fallback)
        else setActive({ ...target, state: 'error' })
      }
      audio.onplaying = () => {
        if (audioRef.current === audio) setActive({ ...target, state: 'playing' })
      }
      audio.onended = () => {
        if (audioRef.current !== audio) return
        audioRef.current = null
        setActive(null)
      }
      audio.onerror = failed
      try {
        if (audio.currentTime) audio.currentTime = 0
        audio.play().catch(failed)
      } catch (error) { failed(error) }
    }

    // A missing example MP3 may retry the word WAV. An IPA symbol must
    // never play a whole word instead.
    start(pronunciationUrl(sound, word), word && pronunciationUrl(sound, word, true))
  }, [clips])
  return { play, prepare, active }
}

function SoundButton({ sound, l, playback, main = false }) {
  const { active, play } = playback
  const state = active?.ipa === sound.ipa && !active.word ? active.state : undefined
  return <button type="button" className={main ? 'ipa-play ipa-main-play' : 'ipa-play'}
    {...pronunciationIntent(() => playback.prepare(sound))}
    onClick={() => play(sound)} data-audio={state} aria-busy={state === 'loading'}
    title={`${l.listen}: ${displaySymbol(sound.ipa)}`}
    aria-label={`${l.listen} /${displaySymbol(sound.ipa)}/, ${(ipaExamples[sound.ipa] || [sound.word])[0].replace(/[\[\]]/g, '')}`}>
    <Glyph name="speaker" size={18}/>
    <span lang="en">{displaySymbol(sound.ipa)}</span>
  </button>
}

function HighlightedExample({ example, sound, l, playback }) {
  const { active, play } = playback
  const word = example.replace(/[\[\]]/g, '')
  const segments = example.split(/(\[[^\]]+\])/g).filter(Boolean)
  const state = active?.ipa === sound.ipa && active.word === word ? active.state : undefined
  return <button type="button" className="ipa-example" lang="en"
    {...pronunciationIntent(() => playback.prepare(sound, word))}
    onClick={() => play(sound, word)} data-audio={state} aria-busy={state === 'loading'}
    title={`${l.listen}: ${word}`}
    aria-label={`${l.soundIn} ${word} (/${displaySymbol(sound.ipa)}/)`}>
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
      {state === 'playing'
        ? <path d="M2 5v2m4-5v8m4-6v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        : <path d="M3 1.8 10 6 3 10.2Z" fill="currentColor"/>}
    </svg>
    <span>{segments.map((segment, index) => segment.startsWith('[')
      ? <mark key={index}>{segment.slice(1, -1)}</mark>
      : segment)}</span>
  </button>
}

function SoundExamples({ sound, l, playback }) {
  return <>
    <div className="ipa-examples">
      {(ipaExamples[sound.ipa] || []).map(example => (
        <HighlightedExample key={example} example={example} sound={sound} l={l} playback={playback}/>
      ))}
      {sound.ipa === 'ʌ' && <span className="ipa-context-note">{l.stress}</span>}
      {sound.ipa === 'ə' && <span className="ipa-context-note">{l.unstress}</span>}
    </div>
    {playback.active?.ipa === sound.ipa && playback.active.state === 'error' &&
      <span role="alert" className="ipa-error">{l.unavailable}</span>}
  </>
}

// Only the previously active row and the new row change during playback.
const SoundRow = memo(function SoundRow({ sound, l, active, play, prepare }) {
  const playback = { active, play, prepare }
  return (
    <tr className="ipa-sound-row">
      <th scope="row" className="ipa-symbol-cell">
        <SoundButton sound={sound} l={l} playback={playback}/>
      </th>
      <td className="ipa-word"><SoundExamples sound={sound} l={l} playback={playback}/></td>
    </tr>
  )
})

function SoundTable({ group, title, l, playback }) {
  return (
    <section className="ipa-table-section" id={`ipa-${group.id}`}>
      <h3 className="ipa-table-heading">{title}</h3>
      <div className="ipa-table-scroll">
        <table className="ipa-table">
          <thead><tr><th scope="col">{l.symbol}</th><th scope="col">{l.word}</th></tr></thead>
          <tbody>
            {group.sounds.map(item => (
              <SoundRow key={item.ipa} sound={item} l={l} play={playback.play} prepare={playback.prepare}
                active={playback.active?.ipa === item.ipa ? playback.active : null}/>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default function IpaReference({ mode = 'study' }) {
  const { language, t } = useFoundationLanguage()
  const l = foundationCopy(copy, language, t)
  const [selected, setSelected] = useState('i')
  const playback = useIpaPlayback()
  const { active } = playback
  const announcement = active?.state === 'playing' ? `${l.playingRecording} · ${active.word || displaySymbol(active.ipa)}` : ''
  const sound = displayGroups.flatMap(group => group.sounds).find(item => item.ipa === selected) || vowels.sounds[0]
  const groupTitle = (group) => language === 'ja' ? group.ja : t(group.title)

  if (mode === 'practice') return (
    <section className="rf-practice ipa-reference ipa-practice">
      <p className="ip-kicker">{language === 'ja' ? 'レベルゼロ · 発音' : t('LEVEL ZERO · PRONUNCIATION')}</p>
      <h2>{l.practiceTitle}</h2>
      <p className="ip-context">{l.practiceIntro}</p>
      <div className="ipa-focus">
        <div className="ipa-focus-top">
          <SoundButton sound={sound} l={l} playback={playback} main/>
          <div>
            <span className="ip-kicker">{l.word}</span>
            <SoundExamples sound={sound} l={l} playback={playback}/>
          </div>
        </div>
        <p>{language === 'ja' ? sound.ja : t(sound.clue)}</p>
        <p className="ipa-instruction">{l.practiceStep}</p>
      </div>
      <p className="ipa-status" role="status" aria-live="polite">{announcement}</p>
      <div className="ipa-pick">
        <h3>{l.choose}</h3>
        {displayGroups.map(group => (
          <section key={group.id}>
            <h4>{groupTitle(group)}</h4>
            <div className="ipa-symbol-selector">
              {group.sounds.map(item => <button type="button" key={item.ipa}
                aria-pressed={sound.ipa === item.ipa}
                {...pronunciationIntent(() => playback.prepare(item))}
                onClick={() => { setSelected(item.ipa); playback.play(item) }}>
                {displaySymbol(item.ipa)}
              </button>)}
            </div>
          </section>
        ))}
      </div>
    </section>
  )

  return (
    <div className="ipa-reference ipa-study">
      <p className="ipa-study-hint">{l.studyNote}</p>
      <div className="ipa-chart-grid">
        <SoundTable group={consonants} title={groupTitle(consonants)} l={l} playback={playback}/>
        <div className="ipa-chart-right">
          <SoundTable group={vowels} title={groupTitle(vowels)} l={l} playback={playback}/>
          <SoundTable group={lessCommon} title={groupTitle(lessCommon)} l={l} playback={playback}/>
        </div>
      </div>
      <p className="ipa-study-hint">{l.sourceNote}</p>
      <p className="ipa-study-hint ipa-study-caveat">{l.specialNote}</p>
      <p className="ipa-status" role="status" aria-live="polite">{announcement}</p>
    </div>
  )
}
