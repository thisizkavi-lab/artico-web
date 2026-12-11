import CurriculumIcon from '../../CurriculumIcon'
import { GlyphSvg } from '../../social-fluency/components/Icons'
import {
  BilingualProse,
  EnglishLine,
  OTHER_HALF_ROOT,
  Section,
  chapterHref,
  useOhLang,
} from '../components'
import { otherHalfChapters } from '../data/chaptersMeta'

export default function GuideIntro() {
  const { ja, supportLang } = useOhLang()

  return (
    <div className="ip-page sfv5-page oh-unified-page" lang={supportLang}>
      <header className="ip-lesson-heading oh-chapter-heading">
        <p className="ip-kicker">
          {ja ? 'はじめに · ガイドの考え方' : 'Field Guide Orientation'}
        </p>
        <div className="ip-heading-title">
          <CurriculumIcon name="compass" size={28} />
          <div className="ip-heading-title-stack">
            <h1>About this guide</h1>
            {ja && (
              <p className="ip-lesson-localized-title" lang="ja">
                このガイドについて
              </p>
            )}
          </div>
        </div>
        <p className="ip-lesson-goal">
          {ja
            ? '単語と文法は英語の半分にすぎません。もう半分は「状況・ニュアンス・文化・声」の中にあります。'
            : 'Grammar and vocabulary are only one half of English. The other half lives in timing, tone, subtext, culture, and real-world speech.'}
        </p>
      </header>

      <div className="oh-study-stack">
        <div className="oh-two-halves">
          <div className="oh-half-panel">
            <span className="oh-half-label">
              {ja ? '教科書の文 · Textbook sentence' : 'The textbook sentence'}
            </span>
            <EnglishLine text="Could you please close the window?" />
            <p>
              {ja
                ? '文法も単語も明確で標準的。英語の土台として欠かせない半分です。'
                : 'Clear, standard, and grammatically complete. Essential for building a reliable foundation.'}
            </p>
          </div>

          <div className="oh-half-panel is-living">
            <span className="oh-half-label">
              {ja ? '実際の会話 · The other half' : 'The living conversation'}
            </span>
            <EnglishLine text="Is it just me, or is it kind of freezing in here?" />
            <p>
              {ja
                ? '同じ依頼でも、実社会では遠回しに言ったり、ユーモアや距離感で包んだりします。ここを読み解くのがこのコースです。'
                : 'The exact same request in real life, wrapped in indirectness, warmth, and tone. That is what you will explore here.'}
            </p>
          </div>
        </div>

        <div className="oh-body">
          <Section
            id="purpose"
            kicker={ja ? '基本姿勢' : 'Core approach'}
            title="Recognition, not imitation."
            jaTitle="真似するためではなく、見抜くために"
          >
            <BilingualProse
              en="This guide explores General American English as people actually speak it, combining interactive audio contrasts with realistic scenario checks. Its goal is recognition and confidence, never forcing you to copy slang, profanity, or regional quirks that do not fit your own voice."
              ja="このガイドは、実際のアメリカ英語で何が起きているかを音声と場面で読み解くリファレンスです。登場する強い表現や流行語を無理に真似する必要はありません。"
            />
            <BilingualProse
              en="When you understand every word in a movie, meeting, or group chat and still feel slightly outside the moment, the missing piece is rarely grammar. It is usually register, an unspoken implication, a cultural reference, or a vocal cue."
              ja="映画や会議、雑談で「単語は全部わかるのに、なぜか話の核心から少し外れている気がする」と感じるとき、足りないのは文法ではなく、距離感・言外の意味・文化的背景・声のサインです。"
            />
          </Section>

          <Section
            id="how-to-read"
            kicker={ja ? '4つの視点' : 'How to listen'}
            title="Four habits for reading real conversations"
            jaTitle="日常の英語が見えてくる4つのステップ"
          >
            <div className="oh-lens-row">
              <div className="oh-lens-item">
                <span>01</span>
                <strong>{ja ? '形に気づく' : 'Notice the cue'}</strong>
                <p>{ja ? 'どんな言葉・言い回し・声の調子が使われたか。' : 'Spot the word, phrase, or vocal shift that caught your ear.'}</p>
              </div>
              <div className="oh-lens-item">
                <span>02</span>
                <strong>{ja ? '場面を読む' : 'Read the room'}</strong>
                <p>{ja ? '誰が、誰に、どんな関係と場所で話しているか。' : 'Check who is speaking, to whom, and how close they are.'}</p>
              </div>
              <div className="oh-lens-item">
                <span>03</span>
                <strong>{ja ? '働きをつかむ' : 'Decode the intent'}</strong>
                <p>{ja ? '文字通りの意味以外に、どんな配慮や感情を運んでいるか。' : 'See what the expression is doing beyond its dictionary words.'}</p>
              </div>
              <div className="oh-lens-item">
                <span>04</span>
                <strong>{ja ? '自分で選ぶ' : 'Choose your voice'}</strong>
                <p>{ja ? '理解できることと、自分で使うことは別。自分の声で選ぶ。' : 'Adopt warm everyday phrases you like and leave high-risk slang for recognition only.'}</p>
              </div>
            </div>
          </Section>

          <Section
            id="map"
            kicker={ja ? 'トピック一覧' : 'Field notes & deep dives'}
            title="Explore any topic in depth"
            jaTitle="気になるトピックから自由に読めます"
          >
            <div className="oh-intro-chapter-grid">
              {otherHalfChapters.map((c) => (
                <a className="oh-intro-chapter-chip" key={c.number} href={chapterHref(c.number)}>
                  <span className="oh-chapter-num">{String(c.number).padStart(2, '0')}</span>
                  <div>
                    <strong lang={ja ? 'ja' : 'en'}>{ja ? c.jaTitle : c.title}</strong>
                    <small>{ja ? c.jaSubtitle : c.subtitle}</small>
                  </div>
                </a>
              ))}
            </div>
          </Section>
        </div>
      </div>

      <footer className="ln-footer">
        <div className="ip-study-end">
          <div>
            <h2>{ja ? 'インタラクティブ体験に戻る' : 'Explore the interactive guide'}</h2>
            <p>
              {ja
                ? '5つのレンズでアメリカ英語の本音・距離感・声・スラング・地域差をすぐ試せます。'
                : 'Try the interactive subtext switcher, register dial, stress shifter, and US dialect map on one page.'}
            </p>
          </div>
          <a className="ip-primary" href={OTHER_HALF_ROOT}>
            {ja ? '英語のもう半分を開く' : 'Open interactive guide'} →
          </a>
        </div>

        <nav className="ln-navigation" aria-label="Guide navigation">
          <a href={OTHER_HALF_ROOT} rel="prev">
            <GlyphSvg name="chevron-left" size={18} />
            <span>
              <span>{ja ? 'インタラクティブ体験' : 'Interactive guide'}</span>
              <strong>{ja ? '英語のもう半分' : 'The Other Half of English'}</strong>
            </span>
          </a>
          <a href={chapterHref(1)} rel="next">
            <span>
              <span>{ja ? 'フィールドノート 01' : 'Field Note 01'}</span>
              <strong lang="en">01 · The map of slang</strong>
            </span>
            <GlyphSvg name="chevron-right" size={18} />
          </a>
        </nav>
      </footer>
    </div>
  )
}
