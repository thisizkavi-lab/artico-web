import { useEffect, useRef, useState } from 'react'
import { foundationCopy, useFoundationLanguage } from './useFoundationLanguage'
import { useLetterAudio } from './useLetterAudio'
import Glyph from './Glyph'
import { makeAlphabetRecognitionCards, makeLetterReview } from './alphabetRecognition'
import { getLetterStrokes, GUIDES } from './handwritingStrokes'
import './alphabet-recognition.css'

const copy = {
  en: {
    eyebrow: 'ALPHABET · RECOGNITION',
    lower: 'Find the matching lowercase letter.',
    upper: 'Find the matching capital letter.',
    audio: 'Which letter do you hear?',
    listen: 'Listen',
    replay: 'Listen again',
    unavailable: 'Audio could not play. Please try again.',
    right: 'That’s right.',
    wrong: 'The matching letter is',
    previous: 'Previous',
    next: 'Next letter',
    finish: 'Finish',
    done: 'That’s it.',
    clear: 'You recognized all the letters in this short check.',
    revisit: 'Letters worth another look',
    retry: 'Try again',
    another: 'Try another 10',
  },
  ja: {
    eyebrow: 'アルファベット · 文字の確認',
    lower: '同じ文字の小文字を選んでください。',
    upper: '同じ文字の大文字を選んでください。',
    audio: '聞こえた文字はどれ？',
    listen: '音を聞く',
    replay: 'もう一度聞く',
    unavailable: '音声を再生できませんでした。もう一度お試しください。',
    right: '正解です。',
    wrong: '正解は',
    previous: '戻る',
    next: '次の文字',
    finish: '終わる',
    done: '練習が終わりました。',
    clear: 'すべての文字を見分けられました。',
    revisit: 'もう一度確認したい文字',
    retry: 'この文字をもう一度',
    another: '別の10文字を試す',
  },
}

// After choosing, link the two forms with a detail the learner can see in the model.
const letterClues = {
  A: ['In handwriting, a can be a circle with a short line.', '手書きの a は、丸の右に短い縦線を添えます。'],
  B: ['The tall line in b is on the left.', 'b の長い縦線は左側にあります。'],
  C: ['C and c both open to the right.', 'C も c も右側が開いています。'],
  D: ['The tall line in d is on the right.', 'd の長い縦線は右側にあります。'],
  E: ['Look for the line across the middle of e.', 'e の真ん中を横切る線に注目しましょう。'],
  F: ['The top of f curves to the right.', 'f は上の端が右に曲がっています。'],
  G: ['The tail of this g curls under the circle.', '手書きの g は丸の下でしっぽが左に曲がります。'],
  H: ['A little arch joins the tall line in h.', 'h は長い縦線の右に小さな山がつきます。'],
  I: ['The lowercase i has a dot above it.', '小文字の i には上に点があります。'],
  J: ['The hook of j dips below the line.', 'j の下の部分は基準線より下に伸びて曲がります。'],
  K: ['The two short lines in k meet the tall line.', 'k は短い斜線が長い縦線につながります。'],
  L: ['A lowercase l is one tall line with no dot.', '小文字の l は点のない長い縦線です。'],
  M: ['The lowercase m has two arches.', '小文字の m には山が2つあります。'],
  N: ['The lowercase n has one arch.', '小文字の n には山が1つあります。'],
  O: ['O and o are both closed loops.', 'O も o も閉じた輪の形です。'],
  P: ['The left side of p goes below the line.', 'p は左の縦線が基準線より下に伸びます。'],
  Q: ['The right side of q goes below the line.', 'q は右の縦線が基準線より下に伸びます。'],
  R: ['The short stroke in r curves to the right.', 'r の短い線は右に曲がっています。'],
  S: ['S and s curve one way, then the other.', 'S も s も上下で逆向きに曲がります。'],
  T: ['The crossbar on t sits just below the top.', 't には上から少し下がったところに横線があります。'],
  U: ['U and u both have a rounded bottom.', 'U も u も下が丸くなっています。'],
  V: ['V and v both come to a point at the bottom.', 'V も v も下がとがっています。'],
  W: ['Look for two small v shapes in w.', 'w は下にとがった部分が2つあります。'],
  X: ['X and x both cross in the middle.', 'X も x も真ん中で2本の線が交わります。'],
  Y: ['The tail of y goes below the line.', 'y のしっぽは基準線より下に伸びます。'],
  Z: ['Z and z have a diagonal between two flat lines.', 'Z も z も2本の横線を斜めの線でつなぎます。'],
}

// The same pen paths and guides appear in the handwriting lesson. Keep the
// printed answer options so learners can recognize the two styles together.
function LetterModel({ card, answered }) {
  const letters = answered
    ? [card.letter, card.letter.toLowerCase()]
    : [card.shown ?? card.letter.toLowerCase()]
  return (
    <svg className="rf-letter-check-letter" viewBox="0 0 340 164" aria-hidden="true">
      {GUIDES.map((y, i) => (
        <line key={y} x1="0" x2="340" y1={y} y2={y} strokeDasharray={i === 1 || i === 3 ? '4 5' : undefined} />
      ))}
      {letters.map((letter, index) => (
        <g key={letter} transform={`translate(${answered ? 30 + index * 120 : 90} 0)`}>
          {getLetterStrokes(letter, letter === card.letter ? 'capital' : 'small').map((d, i) =>
            <path key={i} d={d} />)}
        </g>
      ))}
    </svg>
  )
}

function SoundModel() {
  return (
    <div className="rf-letter-wave" aria-hidden="true">
      {[6, 10, 18, 30, 21, 41, 67, 48, 32, 52, 83, 64, 36, 28, 49, 37, 20, 26, 15, 8, 6].map((height, i) =>
        <i key={i} style={{ height, animationDelay: `${-i * 63}ms` }} />)}
    </div>
  )
}

export default function AlphabetRecognition() {
  const { language, t } = useFoundationLanguage()
  const l = foundationCopy(copy, language, key => t({
    'Find the matching lowercase letter.': 'Which lowercase letter matches this capital letter?',
    'Find the matching capital letter.': 'Which capital letter matches this lowercase letter?',
    'Letters worth another look': 'Letters worth another look:',
  }[key] ?? key))
  const [round, setRound] = useState(0)
  const [index, setIndex] = useState(0)
  const [review, setReview] = useState(null)
  const [responses, setResponses] = useState({})
  const [heard, setHeard] = useState(false)
  const { play, playing, prepare, stop, error } = useLetterAudio()
  const promptRef = useRef(null)
  const cards = review ?? makeAlphabetRecognitionCards(round)
  const current = cards[index]
  const nextPrompt = cards[index + 1]?.media === 'audio' ? cards[index + 1].letter : null
  const selected = responses[index]
  const answered = selected != null
  const missed = makeLetterReview(cards, responses)
  const audioOnly = current?.media === 'audio' && !error && !answered
  const question = audioOnly ? l.audio : current?.direction === 'lower' ? l.lower : l.upper
  const clue = answered && letterClues[current.letter][{ en: 0, ja: 1 }[language]]
  const model = current && (answered ? current.pair : current.shown ?? current.letter.toLowerCase())

  useEffect(() => {
    if (current) prepare(current.letter)
    // Listening cards speak on Next, so buffer that one letter beforehand.
    if (nextPrompt) prepare(nextPrompt)
    if (round || review || index) promptRef.current?.focus({ preventScroll: true })
  }, [index, round, review, current?.letter, nextPrompt, prepare])

  function moveTo(nextIndex, deck = cards) {
    stop()
    const item = deck[nextIndex]
    // Play within the Next gesture so mobile browsers allow the audio prompt.
    const listening = item?.media === 'audio'
    setHeard(listening)
    if (listening) play(item.letter)
    setIndex(nextIndex)
  }

  function restart(retry) {
    const nextDeck = retry ? missed : makeAlphabetRecognitionCards(round + 1)
    if (!retry) setRound(round + 1)
    setReview(retry ? nextDeck : null)
    setResponses({})
    moveTo(0, nextDeck)
  }

  function listen() {
    setHeard(true)
    play(current.letter)
  }

  function choose(value) {
    if (answered) {
      play(value.toUpperCase())
      return
    }
    setResponses(previous => ({ ...previous, [index]: value }))
    listen()
  }

  return (
    <section className="rf-practice rf-letter-check" aria-label={l.eyebrow}>
      <div className="rf-letter-check-topline">
        <p className="ip-kicker">{review ? l.retry : l.eyebrow}</p>
        <span>{Math.min(index + 1, cards.length)} / {cards.length}</span>
      </div>
      <div className="rf-letter-check-progress" aria-hidden="true">
        {cards.map((card, i) =>
          <span key={card.id} className={responses[i] ? 'is-done' : i === index ? 'is-current' : ''} />)}
      </div>
      {current ? (
        <div className="rf-letter-check-body">
          <div className="rf-letter-check-card" key={current.id}>
            <button type="button" className="rf-letter-check-listen" onClick={listen}
              data-playing={playing === current.letter}
              aria-label={audioOnly ? l.listen : `${l.listen} · ${model}`}>
              {audioOnly ? (
                <SoundModel />
              ) : (
                <LetterModel card={current} answered={answered} />
              )}
              <span><Glyph name="speaker" size={19} />{heard ? l.replay : l.listen}</span>
            </button>
            <h2 className="rf-letter-check-question" ref={promptRef} tabIndex={-1} aria-live="polite">
              {answered ? (
                <span>
                  <span className={clue ? 'rf-letter-result' : undefined}>
                    {selected === current.answer ? l.right : `${l.wrong} ${current.answer}${language === 'ja' ? ' です。' : '.'}`}
                  </span>
                  {clue}
                </span>
              ) : question}
            </h2>
            <div className="rf-letter-check-choices" role="group" aria-label={answered ? l.listen : question}>
              {current.choices.map(option => {
                const match = answered && option === current.answer
                const miss = answered && option === selected && !match
                return (
                  <button type="button" key={option} onClick={() => choose(option)}
                    className={'rf-letter-check-choice' + (match ? ' is-match' : miss ? ' is-missed' : '')}
                    data-playing={answered && option.toUpperCase() === playing}
                    aria-label={answered ? `${l.listen} · ${option}` : option}>
                    <span lang="en">{option}</span>
                    {answered && <Glyph name="speaker" size={16} />}
                    {match && <span className="rf-answer-mark"><Glyph name="check" size={18} /></span>}
                    {miss && <span className="rf-answer-mark" aria-hidden="true">×</span>}
                  </button>
                )
              })}
            </div>
          </div>
          <nav className="rf-letter-check-nav" aria-label={l.eyebrow}>
            <button type="button" className="ip-secondary" disabled={index === 0} onClick={() => moveTo(index - 1)}>
              <Glyph name="back" size={18} /> {l.previous}
            </button>
            <button type="button" className="ip-primary" disabled={!answered} onClick={() => moveTo(index + 1)}>
              {index === cards.length - 1 ? l.finish : l.next} <Glyph name="arrow" size={18} />
            </button>
          </nav>
        </div>
      ) : (
        <div className="rf-letter-check-end">
          <h2 ref={promptRef} tabIndex={-1}>{missed.length ? l.revisit : l.done}</h2>
          {!missed.length && <p>{l.clear}</p>}
          <div className="rf-letter-replay">
            {(missed.length ? missed : cards).map(card => (
              <button type="button" key={card.id} onClick={() => play(card.letter)}
                data-playing={playing === card.letter} aria-label={`${l.listen} · ${card.pair}`}>
                <Glyph name="speaker" size={16} />
                <span lang="en">{card.letter} {card.letter.toLowerCase()}</span>
              </button>
            ))}
          </div>
          <div className="rf-letter-check-nav">
            {missed.length > 0 && <button type="button" className="ip-primary" onClick={() => restart(true)}>
              <Glyph name="repeat" size={18} /> {l.retry}
            </button>}
            <button type="button" className="ip-secondary" onClick={() => restart(false)}>
              {l.another} <Glyph name="arrow" size={18} />
            </button>
          </div>
        </div>
      )}
      {error && <p className="rf-letter-check-error" role="status">{l.unavailable}</p>}
    </section>
  )
}
