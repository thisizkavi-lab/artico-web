import { useEffect, useState } from 'react'
import { InteractiveText, WordPopover } from './InteractiveText'
import { narratePassage, stopReadingAudio } from './readingAudio'

const BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/'
const assetUrl = (rel) => `${BASE_URL}${String(rel || '').replace(/^\/+/, '')}`

function buildIntermediateNarration(item, memeFmtIdx = 0, memeVarIdx = 0) {
  const c = item?.content || {}
  switch (item?.format) {
    case 'menu': {
      const secs = (c.sections || []).map((sec) => {
        const dishes = (sec.items || [])
          .map((d) => `${d.name}, ${d.price}. ${d.desc}`)
          .join(' ')
        return `${sec.heading}. ${dishes}`
      })
      return [c.name, c.tagline, ...secs, c.finePrint].filter(Boolean).join('. ')
    }
    case 'signs':
      return (c.signs || [])
        .map((s) => `${s.banner}. ${s.headline}. ${(s.lines || []).join(' ')} ${s.foot || ''}`)
        .join(' ')
    case 'receipt': {
      const rows = (c.items || []).map(([label, price]) => `${label}: ${price}`).join('. ')
      return `${c.store}. ${c.address}. ${rows}. Subtotal ${c.subtotal}. ${c.taxLabel}: ${c.tax}. Total ${c.total}. ${c.policy}`
    }
    case 'label': {
      const nut = c.nutrition || {}
      const nutRows = (nut.rows || [])
        .map(([name, val, dv]) => `${name.trim()} ${val}, ${dv} daily value`)
        .join('. ')
      const drug = c.drug || {}
      return [
        `Nutrition Facts for ${nut.product}.`,
        `${nut.servingsPerContainer}. Serving size: ${nut.servingSize}. Calories per serving: ${nut.calories}.`,
        nutRows,
        `Drug Facts for ${drug.product}. Active ingredients: ${drug.active}.`,
        ...(drug.warnings || []),
        `Directions: ${drug.directions}`,
      ].filter(Boolean).join(' ')
    }
    case 'chat':
      return `${c.threadName}. ${(c.messages || []).map((m) => `${m.sender}: ${m.text}`).join(' ')}`
    case 'email':
      return (c.emails || [])
        .map((em) => {
          const cleanFrom = String(em.from || '').replace(/<[^>]+>/g, '').trim()
          return `Subject: ${em.subject}. From ${cleanFrom}. ${(em.paragraphs || []).join(' ')}`
        })
        .join(' ')
    case 'travel': {
      const spokenRoute = String(c.route || '').replace(/→/g, 'to')
      const legSpeech = (c.legs || [])
        .map((leg) => `${leg.flight}. ${leg.boarding}. ${leg.depart}. ${leg.arrive}. ${leg.fare}.`)
        .join(' ')
      return [c.alertBanner, spokenRoute, legSpeech, c.baggageNote, c.cancelNote].filter(Boolean).join(' ')
    }
    case 'digital':
      return (c.cards || [])
        .map((card) => {
          const flags = card.redFlags?.length ? `Red flags to spot: ${card.redFlags.join('. ')}.` : ''
          return [card.badge, card.title, card.highlight, card.body, flags].filter(Boolean).join('. ')
        })
        .join(' ')
    case 'job':
      return [
        `${c.role} at ${c.company}.`,
        c.location,
        (c.chips || []).join(', '),
        c.summary,
        `Responsibilities: ${(c.responsibilities || []).join(' ')}`,
        `Required qualifications: ${(c.required || []).join(' ')}`,
        `Preferred experience: ${(c.preferred || []).join(' ')}`,
      ].filter(Boolean).join(' ')
    case 'thread': {
      const comments = (c.comments || [])
        .map((cm) => {
          const cleanMain = String(cm.text || '').replace(/\/s\b/g, 'sarcasm')
          const replies = (cm.replies || [])
            .map((r) => `Reply by ${r.user}: ${String(r.text || '').replace(/\/s\b/g, 'sarcasm')}`)
            .join(' ')
          return `Comment by ${cm.user}: ${cleanMain} ${replies}`
        })
        .join(' ')
      return `${c.subreddit}. ${c.title}. ${c.opBody} ${comments}`
    }
    case 'meme': {
      const fmt = c.formats?.[memeFmtIdx] || c.formats?.[0]
      const variation = fmt?.variations?.[memeVarIdx] || fmt?.variations?.[0]
      if (!fmt || !variation) return c.intro || item.title
      return `${c.intro} ${fmt.name}. ${variation.label}. ${variation.caption}. ${variation.subtext}`
    }
    case 'article':
      return [c.headline, c.deck, c.callout, ...(c.paragraphs || [])].filter(Boolean).join(' ')
    case 'chart': {
      const barText = (c.bars || [])
        .map((b) => `${b.label}: ${b.hours.toFixed(1)} hours`)
        .join('. ')
      return [c.chartTitle, c.chartUnit, barText, ...(c.paragraphs || [])].filter(Boolean).join('. ')
    }
    default:
      return `${item.title}. ${item.subtitle}`
  }
}

export default function IntermediateReader({
  item,
  nextItem,
  lang,
  store,
  onSavePosition,
  onMarkComplete,
  onToggleSaveWord,
  onUpdatePrefs,
}) {
  const [selection, setSelection] = useState(null)
  const [answers, setAnswers] = useState({})
  const [memeFmtIdx, setMemeFmtIdx] = useState(0)
  const [memeVarIdx, setMemeVarIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const highlightGlossed = store.prefs?.highlightGlossed ?? true
  const speed = store.prefs?.speed ?? 0.96
  const isSlow = speed < 0.85
  const ja = lang === 'ja'

  useEffect(() => {
    setSelection(null)
    setAnswers({})
    setMemeFmtIdx(0)
    setMemeVarIdx(0)
    stopReadingAudio()
    setIsPlaying(false)
    onSavePosition?.(item, 0, 1)
    return () => stopReadingAudio()
  }, [item.id])

  const renderText = (txt) => (
    <InteractiveText
      text={txt}
      glossary={item.glossary}
      selectedWordKey={selection?.key}
      highlightGlossed={highlightGlossed}
      onSelectWord={setSelection}
    />
  )

  const playDocumentAudio = (rateToUse, fmtIdx = memeFmtIdx, varIdx = memeVarIdx) => {
    const spoken = buildIntermediateNarration(item, fmtIdx, varIdx)
    narratePassage(spoken, {
      rate: rateToUse,
      onStart: () => setIsPlaying(true),
      onEnd: () => setIsPlaying(false),
    })
  }

  const listenSampleText = () => {
    if (isPlaying) {
      stopReadingAudio()
      setIsPlaying(false)
      return
    }
    playDocumentAudio(speed)
  }

  const toggleSpeed = () => {
    const nextSpeed = isSlow ? 0.96 : 0.78
    onUpdatePrefs?.({ speed: nextSpeed })
    if (isPlaying) {
      playDocumentAudio(nextSpeed)
    }
  }

  const handleAnswer = (qi, oi) => {
    const next = { ...answers, [qi]: oi }
    setAnswers(next)
    if (Object.keys(next).length >= (item.questions?.length || 0)) {
      onMarkComplete?.(item.id)
    }
  }

  return (
    <div className="rd2-shell" onClick={() => selection && setSelection(null)}>
      <div className="rd2-reader-bar">
        <a className="rd2-back-link" href="#/application/reading/intermediate">
          ← {ja ? '暮らしの英語' : 'Everyday English'}
        </a>

        <div className="rd2-reader-tools">
          <button
            type="button"
            className={`rd2-quiet-btn ${isPlaying ? 'is-active' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              listenSampleText()
            }}
          >
            {isPlaying ? (ja ? '■ 停止' : '■ Stop') : (ja ? '▶ 朗読' : '▶ Listen')}
          </button>
          <button
            type="button"
            className="rd2-quiet-btn"
            aria-pressed={isSlow}
            onClick={(e) => {
              e.stopPropagation()
              toggleSpeed()
            }}
            title={ja ? '読み上げ速度を切り替え' : 'Toggle narration speed'}
          >
            {isSlow ? '0.8x' : '1.0x'}
          </button>
          <button
            type="button"
            className="rd2-quiet-btn"
            aria-pressed={highlightGlossed}
            onClick={(e) => {
              e.stopPropagation()
              onUpdatePrefs?.({ highlightGlossed: !highlightGlossed })
            }}
          >
            {ja ? '語注ヒント' : 'Word hints'}
          </button>
        </div>
      </div>

      <header className="rd2-doc-header">
        <span className="rd2-doc-meta">
          {ja ? item.jaDomain : item.domain} · {ja ? `読了目安 ${item.readingMinutes}分` : `${item.readingMinutes} min read`}
        </span>
        <h1 lang="en">{item.title}</h1>
        {ja && item.jaTitle && <p className="rd2-doc-ja-title" lang="ja">{item.jaTitle}</p>}
        <p>{ja ? item.jaSubtitle : item.subtitle}</p>
      </header>

      <div className="rd2-artifact-stage">
        {/* 1. AMERICAN DINER MENU */}
        {item.format === 'menu' && (
          <section className="rd2-doc-menu" lang="en">
            <div className="rd2-menu-brand">
              <h2>{item.content.name}</h2>
              <div className="rd2-menu-tagline">{item.content.tagline}</div>
            </div>
            {item.content.sections.map((sec) => (
              <div className="rd2-menu-sec" key={sec.heading}>
                <h3>{sec.heading}</h3>
                {sec.items.map((dish) => (
                  <div className="rd2-menu-item" key={dish.name}>
                    <div>
                      <strong>{renderText(dish.name)}</strong>
                      <p className="rd2-menu-desc">{renderText(dish.desc)}</p>
                    </div>
                    <span className="rd2-menu-price">{dish.price}</span>
                  </div>
                ))}
              </div>
            ))}
            <p className="rd2-menu-fineprint">{renderText(item.content.finePrint)}</p>
          </section>
        )}

        {/* 2. STREET & TRANSIT SIGNS */}
        {item.format === 'signs' && (
          <div className="rd2-signs-grid" lang="en">
            {item.content.signs.map((s) => (
              <article className={`rd2-sign is-${s.tone}`} key={s.headline}>
                <div className="rd2-sign-banner">{s.banner}</div>
                <h3 className="rd2-sign-headline">{renderText(s.headline)}</h3>
                {s.lines.map((line, i) => (
                  <p key={i} className="rd2-sign-line">{renderText(line)}</p>
                ))}
                <p className="rd2-sign-foot">{renderText(s.foot)}</p>
              </article>
            ))}
          </div>
        )}

        {/* 3. THERMAL STORE RECEIPT */}
        {item.format === 'receipt' && (
          <section className="rd2-doc-receipt" lang="en">
            <div className="rd2-receipt-head">
              <strong className="rd2-receipt-store">{item.content.store}</strong>
              <div className="rd2-receipt-sub">{item.content.address}</div>
              <div className="rd2-receipt-sub">{item.content.date}</div>
            </div>
            <hr className="rd2-receipt-divider" />
            {item.content.items.map(([label, price]) => (
              <div className="rd2-receipt-row" key={label}>
                <span>{renderText(label)}</span>
                <span>{price}</span>
              </div>
            ))}
            <hr className="rd2-receipt-divider" />
            <div className="rd2-receipt-row">
              <span>{renderText('Subtotal')}</span>
              <span>{item.content.subtotal}</span>
            </div>
            <div className="rd2-receipt-row">
              <span>{renderText(item.content.taxLabel)}</span>
              <span>{item.content.tax}</span>
            </div>
            <div className="rd2-receipt-row is-total">
              <span>TOTAL</span>
              <span>{item.content.total}</span>
            </div>
            <div className="rd2-receipt-pay">{item.content.payment}</div>
            <hr className="rd2-receipt-divider" />
            <p className="rd2-receipt-policy">{renderText(item.content.policy)}</p>
          </section>
        )}

        {/* 4. FDA NUTRITION & OTC MEDICINE LABEL */}
        {item.format === 'label' && (
          <div className="rd2-doc-stack" lang="en">
            <section className="rd2-doc-label">
              <div className="rd2-label-prod">{item.content.nutrition.product}</div>
              <h2 className="rd2-label-title">Nutrition Facts</h2>
              <div className="rd2-label-servings">
                <div>{renderText(item.content.nutrition.servingsPerContainer)}</div>
                <div className="rd2-label-serving-row">
                  <span>{renderText('Serving size')}</span>
                  <span>{item.content.nutrition.servingSize}</span>
                </div>
              </div>
              <div className="rd2-label-bar" />
              <div className="rd2-label-cal-row">
                <strong>Amount per serving · Calories</strong>
                <strong className="rd2-label-cal-num">{item.content.nutrition.calories}</strong>
              </div>
              <div className="rd2-label-bar-thin" />
              {item.content.nutrition.rows.map(([name, val, dv]) => (
                <div key={name} className="rd2-label-row">
                  <span><strong>{renderText(name)}</strong> {val}</span>
                  <strong>{dv}</strong>
                </div>
              ))}
            </section>

            <section className="rd2-doc-label">
              <div className="rd2-label-prod is-drug">{item.content.drug.product}</div>
              <h2 className="rd2-label-title is-drug">Drug Facts</h2>
              <div className="rd2-drug-body">
                <p className="rd2-drug-line">
                  <strong>Active ingredients (in each capsule):</strong> {renderText(item.content.drug.active)}
                </p>
                {item.content.drug.warnings.map((w, i) => (
                  <p key={i} className="rd2-drug-warn">{renderText(w)}</p>
                ))}
                <p className="rd2-drug-dir">
                  <strong>Directions:</strong> {renderText(item.content.drug.directions)}
                </p>
              </div>
            </section>
          </div>
        )}

        {/* 5. PERSONAL MESSAGES / GROUP CHAT */}
        {item.format === 'chat' && (
          <section className="rd2-doc-chat" lang="en">
            <div className="rd2-chat-head">
              <strong className="rd2-chat-title">{item.content.threadName}</strong>
              <span className="rd2-chat-time">{item.content.timestamp}</span>
            </div>
            <div className="rd2-chat-body">
              {item.content.messages.map((m, i) => (
                <div className={`rd2-bubble-wrap ${m.me ? 'is-me' : ''}`} key={i}>
                  {!m.me && <span className="rd2-bubble-sender">{m.sender}</span>}
                  <div className="rd2-bubble">{renderText(m.text)}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6. EMAILS / MEDICAL EOB */}
        {item.format === 'email' && (
          <div className="rd2-doc-stack" lang="en">
            {item.content.emails.map((em) => (
              <article className="rd2-doc-email" key={em.subject}>
                <div className="rd2-email-meta">
                  <h2>{renderText(em.subject)}</h2>
                  <div><strong>From:</strong> {em.from}</div>
                  <div><strong>To:</strong> {em.to} · <span>{em.date}</span></div>
                </div>
                <div className="rd2-email-body">
                  {em.paragraphs.map((p, i) => (
                    <p key={i} className="rd2-email-p">{renderText(p)}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* 7. FLIGHT BOOKING & GATE CHANGE */}
        {item.format === 'travel' && (
          <section className="rd2-doc-email" lang="en">
            <div className="rd2-travel-banner">
              {renderText(item.content.alertBanner)}
            </div>
            <div className="rd2-email-meta">
              <span className="rd2-travel-locator">{item.content.recordLocator}</span>
              <h2 className="rd2-travel-route">{item.content.route}</h2>
            </div>
            <div className="rd2-email-body">
              <div className="rd2-travel-legs">
                {item.content.legs.map((leg) => (
                  <div key={leg.flight} className="rd2-travel-leg">
                    <strong className="rd2-travel-flight">{leg.flight}</strong>
                    <div className="rd2-travel-boarding">{renderText(leg.boarding)}</div>
                    <div className="rd2-travel-times">{leg.depart} · {leg.arrive}</div>
                    <div className="rd2-travel-fare">{renderText(leg.fare)}</div>
                  </div>
                ))}
              </div>
              <p className="rd2-travel-note">{renderText(item.content.baggageNote)}</p>
              <p className="rd2-travel-note-muted">{renderText(item.content.cancelNote)}</p>
            </div>
          </section>
        )}

        {/* 8. DIGITAL SUBSCRIPTION & PHISHING ALERT */}
        {item.format === 'digital' && (
          <div className="rd2-doc-stack" lang="en">
            {item.content.cards.map((card) => {
              const isSecurity = card.kind === 'security'
              return (
                <article className="rd2-doc-email" key={card.title}>
                  <div className={`rd2-email-meta ${isSecurity ? 'is-security' : ''}`}>
                    <span className={`rd2-email-badge ${isSecurity ? 'is-security' : ''}`}>
                      {card.badge}
                    </span>
                    <h2>{renderText(card.title)}</h2>
                    {card.highlight && <div className="rd2-email-highlight">{renderText(card.highlight)}</div>}
                    {card.from && <div className="rd2-email-sender-warn">From: {card.from}</div>}
                  </div>
                  <div className="rd2-email-body">
                    <p className="rd2-email-p">{renderText(card.body)}</p>
                    {card.redFlags && (
                      <div className="rd2-redflags">
                        <strong className="rd2-redflags-title">Red flags to spot immediately:</strong>
                        <ul className="rd2-redflags-list">
                          {card.redFlags.map((flag) => <li key={flag}>{flag}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {/* 9. ONLINE JOB LISTING */}
        {item.format === 'job' && (
          <article className="rd2-doc-job" lang="en">
            <span className="rd2-job-company">{item.content.company}</span>
            <h2 className="rd2-job-role">{item.content.role}</h2>
            <p className="rd2-job-loc">{renderText(item.content.location)}</p>
            <div className="rd2-job-chips">
              {item.content.chips.map((c) => <span className="rd2-job-chip" key={c}>{renderText(c)}</span>)}
            </div>
            <p className="rd2-job-summary">{renderText(item.content.summary)}</p>
            <div className="rd2-job-sec">
              <h3>What You’ll Do (Responsibilities)</h3>
              <ul>{item.content.responsibilities.map((r, i) => <li key={i}>{renderText(r)}</li>)}</ul>
            </div>
            <div className="rd2-job-sec">
              <h3>Required Qualifications (Must-Have)</h3>
              <ul>{item.content.required.map((r, i) => <li key={i}>{renderText(r)}</li>)}</ul>
            </div>
            <div className="rd2-job-sec">
              <h3>Preferred Experience (Nice-to-Have)</h3>
              <ul>{item.content.preferred.map((r, i) => <li key={i}>{renderText(r)}</li>)}</ul>
            </div>
          </article>
        )}

        {/* 10. REDDIT / COMMUNITY THREAD */}
        {item.format === 'thread' && (
          <section className="rd2-doc-thread" lang="en">
            <div className="rd2-thread-op">
              <span className="rd2-thread-sub">{item.content.subreddit}</span>
              <span className="rd2-thread-author">{item.content.author}</span>
              <h2 className="rd2-thread-title">{renderText(item.content.title)}</h2>
              <p className="rd2-thread-body">{renderText(item.content.opBody)}</p>
            </div>
            {item.content.comments.map((c) => (
              <div key={c.user}>
                <div className="rd2-comment">
                  <div className="rd2-comment-meta"><strong>{c.user}</strong> · {c.votes}</div>
                  <p className="rd2-comment-text">{renderText(c.text)}</p>
                </div>
                {c.replies.map((rep) => (
                  <div className="rd2-comment is-reply" key={rep.user}>
                    <div className="rd2-comment-meta"><strong>{rep.user}</strong> · {rep.votes}</div>
                    <p className="rd2-comment-text">{renderText(rep.text)}</p>
                  </div>
                ))}
              </div>
            ))}
          </section>
        )}

        {/* 11. ILLUSTRATED MEME LITERACY GALLERY */}
        {item.format === 'meme' && (() => {
          const fmt = item.content.formats[memeFmtIdx] || item.content.formats[0]
          const variation = fmt.variations[memeVarIdx] || fmt.variations[0]
          return (
            <section className="rd2-meme-stage">
              <p className="rd2-meme-intro" lang="en">
                {renderText(item.content.intro)}
              </p>

              <div className="rd2-meme-formats" role="group" aria-label={ja ? 'ミームの型' : 'Meme format'}>
                {item.content.formats.map((f, idx) => (
                  <button
                    key={f.id}
                    type="button"
                    className="rd2-pill"
                    aria-pressed={memeFmtIdx === idx}
                    onClick={() => {
                      setMemeFmtIdx(idx)
                      setMemeVarIdx(0)
                      setSelection(null)
                      if (isPlaying) {
                        stopReadingAudio()
                        setIsPlaying(false)
                      }
                    }}
                  >
                    {ja && f.jaName ? f.jaName : f.name}
                  </button>
                ))}
              </div>

              <div className="rd2-meme-var-bar">
                <span className="rd2-meme-var-label">
                  {ja ? 'キャプション例:' : 'Caption example:'}
                </span>
                {fmt.variations.map((v, idx) => (
                  <button
                    key={v.label}
                    type="button"
                    className={`rd2-quiet-btn ${memeVarIdx === idx ? 'is-active' : ''}`}
                    onClick={() => {
                      setMemeVarIdx(idx)
                      setSelection(null)
                      if (isPlaying) {
                        stopReadingAudio()
                        setIsPlaying(false)
                      }
                    }}
                  >
                    {v.label}
                  </button>
                ))}
              </div>

              <div className="rd2-meme-frame">
                <img src={assetUrl(fmt.image)} alt={fmt.alt} />
                <div className="rd2-meme-caption-bar" lang="en">
                  {renderText(variation.caption)}
                </div>
              </div>

              <div className="rd2-meme-breakdown">
                <div>
                  <h3 className="rd2-meme-note-title">{ja ? 'なぜ面白いのか' : 'Why the humor lands'}</h3>
                  <p className="rd2-meme-note-text" lang="en">
                    {renderText(variation.subtext)}
                  </p>
                  {ja && variation.jaSubtext && (
                    <p className="rd2-meme-note-ja" lang="ja">
                      {variation.jaSubtext}
                    </p>
                  )}
                </div>
                <div>
                  <h3 className="rd2-meme-note-title">{ja ? '実際のSNSで見てみよう' : 'Reading memes in the wild'}</h3>
                  <p className="rd2-meme-task-text" lang="en">
                    {item.content.explorationTask}
                  </p>
                </div>
              </div>
            </section>
          )
        })()}

        {/* 12. ONLINE NEWS ARTICLE */}
        {item.format === 'article' && (
          <article className="rd2-doc-article" lang="en">
            <span className="rd2-article-kicker">{item.content.kicker}</span>
            <h2>{renderText(item.content.headline)}</h2>
            <p className="rd2-article-deck">{renderText(item.content.deck)}</p>
            <div className="rd2-article-byline">{item.content.byline}</div>
            <div className="rd2-article-callout">
              {renderText(item.content.callout)}
            </div>
            <div className="rd2-article-body">
              {item.content.paragraphs.map((p, i) => (
                <p key={i}>{renderText(p)}</p>
              ))}
            </div>
          </article>
        )}

        {/* 13. VISUAL DATA CHART + ANALYSIS */}
        {item.format === 'chart' && (
          <article className="rd2-doc-article" lang="en">
            <h2 className="rd2-chart-heading">{item.content.chartTitle}</h2>
            <p className="rd2-chart-unit">{item.content.chartUnit}</p>
            <div className="rd2-bar-list">
              {item.content.bars.map((b) => (
                <div key={b.label}>
                  <div className="rd2-bar-head">
                    <span>{renderText(b.label)}</span>
                    <strong>{b.hours.toFixed(1)} hrs</strong>
                  </div>
                  <div className="rd2-bar-track">
                    <div
                      className="rd2-bar-fill"
                      style={{ width: `${(b.hours / 9.2) * 100}%`, backgroundColor: b.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="rd2-article-body">
              {item.content.paragraphs.map((p, i) => (
                <p key={i}>{renderText(p)}</p>
              ))}
            </div>
          </article>
        )}
      </div>

      {item.questions?.length > 0 && (
        <section className="rd2-post-reading" aria-label={ja ? '理解度チェック' : 'Reading check'}>
          <h2>{ja ? '内容を確認する' : 'Comprehension check'}</h2>
          <div className="rd2-q-list">
            {item.questions.map((q, qi) => {
              const chosen = answers[qi]
              return (
                <div className="rd2-q-item" key={qi}>
                  <p className="rd2-q-prompt">{q.q}</p>
                  <div className="rd2-q-options">
                    {q.options.map((opt, oi) => {
                      let cls = 'rd2-q-opt'
                      let marker = '○'
                      if (chosen !== undefined) {
                        if (oi === q.answer) {
                          cls += ' is-correct'
                          marker = '✓'
                        } else if (oi === chosen) {
                          cls += ' is-wrong'
                          marker = '×'
                        }
                      }
                      return (
                        <button
                          key={oi}
                          type="button"
                          className={cls}
                          onClick={() => handleAnswer(qi, oi)}
                        >
                          <span className="rd2-q-marker" aria-hidden="true">{marker}</span>
                          <span>{opt}</span>
                        </button>
                      )
                    })}
                  </div>
                  {chosen !== undefined && <p className="rd2-q-why">{q.why}</p>}
                </div>
              )
            })}
          </div>

          <div className="rd2-post-nav">
            <a className="rd2-quiet-btn" href="#/application/reading/intermediate">
              ← {ja ? '一覧に戻る' : 'Back to Everyday English'}
            </a>
            {nextItem ? (
              <a className="rd2-turn-btn is-primary" href={`#/application/reading/intermediate/${nextItem.id}`}>
                {ja ? `次を読む: ${nextItem.title}` : `Next: ${nextItem.title}`} →
              </a>
            ) : (
              <a className="rd2-turn-btn is-primary" href="#/application/reading/advanced">
                {ja ? '文学と思想へ進む' : 'Continue to Literature & Ideas'} →
              </a>
            )}
          </div>
        </section>
      )}

      <WordPopover
        selection={selection}
        lang={lang}
        savedMap={store.saved}
        onToggleSave={onToggleSaveWord}
        onClose={() => setSelection(null)}
      />
    </div>
  )
}
