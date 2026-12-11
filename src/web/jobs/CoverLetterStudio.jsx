import { useState, useMemo } from 'react'
import { useLanguage } from '../Language'
import { createStarterCoverLetter } from './jobsState.js'
import { buildCoverLetterPrintHtml, printHtmlAsPdf, downloadTextFile } from './exportDocument.js'

const MAX_DRAFTS = 15

const LETTER_TEMPLATES = [
  {
    id: 'classic-serif',
    label: 'Classic Serif',
    jaLabel: 'クラシック・セリフ',
  },
  {
    id: 'modern-clean',
    label: 'Modern Sans',
    jaLabel: 'モダン・サンセリフ',
  },
  {
    id: 'compact-direct',
    label: 'Direct Sans',
    jaLabel: 'ダイレクト・コンパクト',
  },
]

const PAPER_SIZES = [
  { id: 'letter', label: 'US Letter', jaLabel: 'USレター', detail: '8.5 x 11 in' },
  { id: 'a4', label: 'A4', jaLabel: 'A4', detail: '210 x 297 mm' },
]

const CLICHE_RULES = [
  {
    phrase: 'passionate visionary',
    pattern: /\bpassionate visionary\b/i,
    tip: 'Name one real problem you care about solving and one concrete example of work you have done on it.',
    jaTip: '抽象的な肩書きではなく、取り組みたい具体的な課題と関連する実務例を1つ挙げましょう。',
  },
  {
    phrase: 'synergy',
    pattern: /\bsynerg(?:y|ies)\b/i,
    tip: 'Describe the actual cross-team work instead (for example, "coordinated with dispatch and accounting to resolve billing holds").',
    jaTip: '「シナジー」ではなく、どの部署とどう協力して何を改善したか具体的に書きましょう。',
  },
  {
    phrase: 'hit the ground running',
    pattern: /\bhit the ground running\b/i,
    tip: 'Point to specific tools, workflows, or environments you already know so the reader sees why your ramp-up will be smooth.',
    jaTip: '即戦力と主張する代わりに、既に実務で扱ったツールや手順を挙げて立ち上がりの根拠を示しましょう。',
  },
  {
    phrase: 'lifelong dream',
    pattern: /\blifelong dream\b/i,
    tip: 'State a grounded, verifiable reason this role fits your skills and current direction instead of exaggerated praise.',
    jaTip: '誇張した表現ではなく、自分の経験や強みと募集内容がどう合致するか事実ベースで伝えましょう。',
  },
  {
    phrase: 'esteemed company',
    pattern: /\besteemed (?:company|organization|institution|firm)\b/i,
    tip: 'Mention a concrete detail about the team, service, product, or patient/customer group rather than generic flattery.',
    jaTip: '定型のお世辞ではなく、そのチームや事業・現場の具体的な特徴に触れましょう。',
  },
  {
    phrase: 'results-driven',
    pattern: /\bresults[- ]driven\b/i,
    tip: 'Cut the self-label and show one measurable or observable outcome (time saved, fewer errors, or cleaner handoffs).',
    jaTip: '自己評価のラベルを削り、時間短縮やミス削減などの具体的な成果で示しましょう。',
  },
  {
    phrase: 'dynamic self-starter',
    pattern: /\bdynamic self[- ]starter\b/i,
    tip: 'Give one short example of a gap you spotted and solved without waiting to be asked.',
    jaTip: '「セルフスターター」と書く代わりに、自ら課題に気づいて改善した行動を1文で示しましょう。',
  },
  {
    phrase: 'thrilled to apply',
    pattern: /\bthrilled to apply\b/i,
    tip: 'Use a calm, direct opener instead ("I am applying for the [Role] position on your [Team] team.").',
    jaTip: '過剰な感情表現より、「〇〇チームの〇〇職に応募いたします」と落ち着いた直接的な書き出しの方が自然です。',
  },
  {
    phrase: 'think outside the box',
    pattern: /\bthink(?:ing)? outside the box\b/i,
    tip: 'Briefly explain the practical workaround or process improvement you actually built.',
    jaTip: '使い古された表現の代わりに、実際に工夫した解決策や手順を簡潔に書きましょう。',
  },
  {
    phrase: 'go-getter',
    pattern: /\bgo[- ]getter\b/i,
    tip: 'Replace informal self-praise with one concrete action you initiated in a past role or project.',
    jaTip: '根拠のない自己評価を削り、前職やプロジェクトで自分から進めた具体的な行動を示しましょう。',
  },
  {
    phrase: 'spearheaded a transformative',
    pattern: /\bspearheaded a transformative\b/i,
    tip: 'Plain verbs like "built," "reorganized," "audited," or "standardized" sound much more credible than inflated buzzwords.',
    jaTip: '大げさな定型表現を避け、built / reorganized / standardized など具体的な実務動詞に言い換えましょう。',
  },
  {
    phrase: 'proven track record of excellence',
    pattern: /\bproven track record of excellence\b/i,
    tip: 'Show the track record with scope and time frame (for example, "11 months with zero cash-drawer variances").',
    jaTip: '「優れた実績」と抽象的に書く代わりに、期間・規模・具体的な結果で実績を見せましょう。',
  },
  {
    phrase: 'leverage my passion',
    pattern: /\bleverage my passion\b/i,
    tip: 'State the specific skill or experience you will apply and which team responsibility it supports.',
    jaTip: '「情熱を活かす」ではなく、どの実務スキルをどの業務に適用できるか具体的に述べましょう。',
  },
  {
    phrase: 'world-class leader',
    pattern: /\bworld[- ]class leader\b/i,
    tip: 'Skip broad flattery and point to a real operational focus, clinical standard, or product direction.',
    jaTip: '大げさな賛辞を避け、その組織が実際に行っている取り組みや業務領域に言及しましょう。',
  },
  {
    phrase: 'unwavering commitment',
    pattern: /\bunwavering commitment\b/i,
    tip: 'Show reliability through concrete habits like consistent documentation, accurate handoffs, or on-time delivery.',
    jaTip: '大仰な誓いではなく、正確な記録や納期遵守など信頼性を裏づける実例を書きましょう。',
  },
  {
    phrase: 'testament to my',
    pattern: /\btestament to my\b/i,
    tip: 'State the action and result directly instead of formal boilerplate filler.',
    jaTip: '硬い定型句を避け、自分の行動と結果を率直につなげましょう。',
  },
  {
    phrase: 'keen interest in',
    pattern: /\bkeen interest in\b/i,
    tip: 'Explain why this specific role matches work you already do well instead of generic interest phrasing.',
    jaTip: '「強い関心」と言うだけでなく、なぜその役割が自分の経験や適性と合うのか具体的に示しましょう。',
  },
  {
    phrase: 'unique blend of',
    pattern: /\bunique blend of\b/i,
    tip: 'Name the two specific strengths directly (for example, "inventory scheduling and bilingual customer support").',
    jaTip: '「ユニークな組み合わせ」とぼかさず、2つの具体的なスキルや経験をそのまま明記しましょう。',
  },
  {
    phrase: 'seamless transition',
    pattern: /\bseamless transition\b/i,
    tip: 'Point to overlapping tools, workflows, or duties instead of promising perfection.',
    jaTip: '「シームレスな移行」と断言するより、共通するツールや業務フローを挙げて根拠づけましょう。',
  },
  {
    phrase: 'deeply passionate about',
    pattern: /\bdeeply passionate about\b/i,
    tip: 'Replace vague intensity with what specifically draws you to the day-to-day work.',
    jaTip: '曖昧な強調表現の代わりに、日々の業務のどの部分に実務的な手応えを感じるか落ち着いて述べましょう。',
  },
]

export function detectCoverLetterCliches(letter) {
  if (!letter || typeof letter !== 'object') return []
  const combined = [letter.opening, letter.body1, letter.body2, letter.closing]
    .filter((part) => typeof part === 'string' && part.trim())
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!combined) return []

  const matches = []
  for (const rule of CLICHE_RULES) {
    if (rule.pattern.test(combined)) {
      matches.push({
        phrase: rule.phrase,
        tip: rule.tip,
        jaTip: rule.jaTip,
      })
    }
  }
  return matches
}

function countWords(text) {
  const clean = String(text || '').trim()
  if (!clean) return 0
  return clean.split(/\s+/).filter(Boolean).length
}

function ensureSentence(text) {
  const clean = String(text || '').trim()
  if (!clean) return ''
  return /[.!?]$/.test(clean) ? clean : `${clean}.`
}

function buildStoryProofSentence(story) {
  const action = ensureSentence(story?.action)
  const result = ensureSentence(story?.result)
  if (action && result) return `${action} ${result}`
  return action || result || ensureSentence(story?.situation || story?.title)
}

function buildCoverLetterPlainText(letter) {
  const lines = []
  if (letter?.senderName?.trim()) lines.push(letter.senderName.trim())
  const contact = [letter?.senderLocation, letter?.senderPhone, letter?.senderEmail]
    .map((part) => String(part || '').trim())
    .filter(Boolean)
    .join(' | ')
  if (contact) lines.push(contact)
  if (lines.length) lines.push('')

  const meta = [letter?.date, letter?.recipientName, letter?.companyName, letter?.companyLocation]
    .map((part) => String(part || '').trim())
    .filter(Boolean)
  if (meta.length) {
    lines.push(...meta)
    lines.push('')
  }

  lines.push((letter?.salutation || 'Dear Hiring Team,').trim())
  lines.push('')

  const paragraphs = [letter?.opening, letter?.body1, letter?.body2, letter?.closing]
    .map((part) => String(part || '').trim())
    .filter(Boolean)
  for (const para of paragraphs) {
    lines.push(para)
    lines.push('')
  }

  lines.push((letter?.signoff || 'Sincerely,').trim())
  if (letter?.senderName?.trim()) lines.push(letter.senderName.trim())
  return lines.join('\n').trim()
}

function formatTodayDate() {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date())
  } catch {
    return ''
  }
}

function slugifyFilename(name) {
  const base = String(name || 'cover-letter')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
  return `${base || 'cover-letter'}.txt`
}

function makeDraftId(existingLetters) {
  const existingIds = new Set(existingLetters.map((item) => item.id))
  let candidate = `cl-${Date.now().toString(36)}`
  let counter = 1
  while (existingIds.has(candidate)) {
    candidate = `cl-${Date.now().toString(36)}-${counter}`
    counter += 1
  }
  return candidate
}

export default function CoverLetterStudio({
  coverLetters = [],
  activeCoverLetterId,
  stories = [],
  resume,
  profile,
  onChangeLetters,
  onSelectLetter,
}) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const [storyTarget, setStoryTarget] = useState('body1')
  const [statusNote, setStatusNote] = useState('')
  const [copiedPlainText, setCopiedPlainText] = useState(false)

  const fallbackStarter = useMemo(() => createStarterCoverLetter(), [])
  const letters = coverLetters.length > 0 ? coverLetters : [fallbackStarter]
  const active = letters.find((item) => item.id === activeCoverLetterId) || letters[0]
  const canCreateMore = letters.length < MAX_DRAFTS
  const canDelete = letters.length > 1

  const cliches = useMemo(() => detectCoverLetterCliches(active), [active])

  const wordCounts = useMemo(() => {
    const opening = countWords(active.opening)
    const body1 = countWords(active.body1)
    const body2 = countWords(active.body2)
    const closing = countWords(active.closing)
    return {
      opening,
      body1,
      body2,
      closing,
      total: opening + body1 + body2 + closing,
    }
  }, [active.opening, active.body1, active.body2, active.closing])

  function updateActive(patch) {
    const next = letters.map((item) => (item.id === active.id ? { ...item, ...patch } : item))
    onChangeLetters?.(next)
  }

  function handleCreateDraft() {
    if (!canCreateMore) return
    const starter = createStarterCoverLetter()
    const header = resume?.header || {}
    const targetRole = profile?.targetRole?.trim() || ''
    const targetEmployer = profile?.targetEmployer?.trim() || ''
    const newId = makeDraftId(letters)
    const draftName = targetRole
      ? `${targetRole} Draft`
      : isJa
        ? `カバーレター下書き ${letters.length + 1}`
        : `Cover Letter Draft ${letters.length + 1}`

    const nextDraft = {
      ...starter,
      id: newId,
      name: draftName,
      template: active.template || 'classic-serif',
      paperSize: active.paperSize || 'letter',
      senderName: header.fullName?.trim() || active.senderName || '',
      senderLocation: header.location?.trim() || active.senderLocation || '',
      senderEmail: header.email?.trim() || active.senderEmail || '',
      senderPhone: header.phone?.trim() || active.senderPhone || '',
      date: formatTodayDate() || starter.date,
      recipientName: 'Hiring Team',
      companyName: targetEmployer,
      roleTitle: targetRole,
      companyLocation: '',
      salutation: targetEmployer ? `Dear ${targetEmployer} Hiring Team,` : 'Dear Hiring Team,',
      need1: '',
      need2: '',
      opening: '',
      body1: '',
      body2: '',
      closing: '',
      signoff: 'Sincerely,',
    }

    onChangeLetters?.([...letters, nextDraft])
    onSelectLetter?.(newId)
    setStatusNote(
      isJa
        ? `新しい下書き「${draftName}」を作成しました。`
        : `Created draft "${draftName}".`,
    )
  }

  function handleDuplicateDraft() {
    if (!canCreateMore) return
    const newId = makeDraftId(letters)
    const copyName = `${active.name || 'Draft'} (Copy)`
    const duplicate = {
      ...active,
      id: newId,
      name: copyName,
    }
    const idx = letters.findIndex((item) => item.id === active.id)
    const next = [...letters]
    next.splice(idx >= 0 ? idx + 1 : next.length, 0, duplicate)
    onChangeLetters?.(next)
    onSelectLetter?.(newId)
    setStatusNote(
      isJa
        ? `下書きを複製しました: 「${copyName}」`
        : `Duplicated draft as "${copyName}".`,
    )
  }

  function handleSyncFromResume() {
    const header = resume?.header
    if (!header) {
      setStatusNote(
        isJa
          ? 'レジュメ側の連絡先情報がまだ入力されていません。'
          : 'No contact details found in Resume & CV Studio yet.',
      )
      return
    }
    const patch = {}
    if (header.fullName?.trim()) patch.senderName = header.fullName.trim()
    if (header.location?.trim()) patch.senderLocation = header.location.trim()
    if (header.email?.trim()) patch.senderEmail = header.email.trim()
    if (header.phone?.trim()) patch.senderPhone = header.phone.trim()

    if (Object.keys(patch).length === 0) {
      setStatusNote(
        isJa
          ? 'レジュメの連絡先が空のため同期をスキップしました。'
          : 'Resume contact fields are empty, so nothing changed.',
      )
      return
    }

    updateActive(patch)
    setStatusNote(
      isJa
        ? 'レジュメの氏名・所在地・メール・電話番号を反映しました。'
        : 'Synced sender name, location, email, and phone from your Resume.',
    )
  }

  function handleDeleteDraft() {
    if (!canDelete) return
    const currentIndex = letters.findIndex((item) => item.id === active.id)
    const remaining = letters.filter((item) => item.id !== active.id)
    const nextActive = remaining[Math.max(0, currentIndex - 1)] || remaining[0]
    onChangeLetters?.(remaining)
    onSelectLetter?.(nextActive.id)
    setStatusNote(
      isJa
        ? `下書き「${active.name || '無題'}」を削除しました。`
        : `Deleted draft "${active.name || 'Untitled'}".`,
    )
  }

  function handleInsertStory(story) {
    const snippet = buildStoryProofSentence(story)
    if (!snippet) return
    const currentText = String(active[storyTarget] || '').trim()
    const nextText = currentText ? `${currentText} ${snippet}` : snippet
    updateActive({ [storyTarget]: nextText })
    const targetLabel =
      storyTarget === 'body1'
        ? isJa ? '本文1' : 'Body 1'
        : isJa ? '本文2' : 'Body 2'
    setStatusNote(
      isJa
        ? `「${story.title}」の根拠文を${targetLabel}に追加しました。`
        : `Appended draft sentence from "${story.title}" into ${targetLabel}.`,
    )
  }

  function handleExportPdf() {
    const ok = printHtmlAsPdf(buildCoverLetterPrintHtml(active))
    if (ok) {
      setStatusNote(
        isJa
          ? '印刷ダイアログを開きました。「PDFに保存」を選び、ヘッダーとフッターをオフにしてください。'
          : 'Opened print dialog. Select "Save as PDF" and turn off browser headers/footers.',
      )
    }
  }

  async function handleCopyPlainText() {
    const plain = buildCoverLetterPlainText(active)
    let copied = false
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(plain)
        copied = true
      }
    } catch {
      copied = false
    }

    if (!copied && typeof document !== 'undefined') {
      try {
        const helper = document.createElement('textarea')
        helper.value = plain
        helper.setAttribute('readonly', '')
        helper.className = 'jc2-sr-only'
        document.body.appendChild(helper)
        helper.select()
        copied = document.execCommand('copy')
        helper.remove()
      } catch {
        copied = false
      }
    }

    if (copied) {
      setCopiedPlainText(true)
      setStatusNote(isJa ? 'テキストをコピーしました。' : 'Copied plain text to clipboard.')
      if (typeof window !== 'undefined') {
        window.setTimeout(() => setCopiedPlainText(false), 2200)
      }
    } else {
      setStatusNote(
        isJa
          ? 'コピーできませんでした。.txt保存をご利用ください。'
          : 'Clipboard copy was blocked. Use .txt download instead.',
      )
    }
  }

  function handleDownloadTxt() {
    const plain = buildCoverLetterPlainText(active)
    const filename = slugifyFilename(active.name || active.roleTitle || 'cover-letter')
    downloadTextFile(filename, plain)
    setStatusNote(isJa ? `${filename} をダウンロードしました。` : `Downloaded ${filename}.`)
  }

  const templateId = active.template || 'classic-serif'
  const paperSize = active.paperSize === 'a4' ? 'a4' : 'letter'
  const contactLine = [active.senderLocation, active.senderPhone, active.senderEmail]
    .map((part) => String(part || '').trim())
    .filter(Boolean)
    .join(' · ')
  const previewParagraphs = [active.opening, active.body1, active.body2, active.closing]
    .map((part) => String(part || '').trim())
    .filter(Boolean)

  const wordRangeNote =
    wordCounts.total === 0
      ? isJa
        ? '現在 0語 · 1ページの目安: 220〜380語'
        : '0 words · Target 220-380 words for 1 page'
      : wordCounts.total < 220
        ? isJa
          ? `${wordCounts.total}語 · 短文メモ向き (通常レターは220〜380語が目安)`
          : `${wordCounts.total} words · Concise (aim for 220-380 words for a full 1-page letter)`
        : wordCounts.total <= 380
          ? isJa
            ? `${wordCounts.total}語 · 1ページに収まる適切な分量 (220〜380語)`
            : `${wordCounts.total} words · Fits cleanly on 1 page (220-380 word range)`
          : isJa
            ? `${wordCounts.total}語 · やや長め (220〜380語へ絞ると1ページに収まります)`
            : `${wordCounts.total} words · Running long (trim toward 220-380 words for 1 page)`

  const activeTemplateMeta =
    LETTER_TEMPLATES.find((tpl) => tpl.id === templateId) || LETTER_TEMPLATES[0]
  const activePaperMeta =
    PAPER_SIZES.find((size) => size.id === paperSize) || PAPER_SIZES[0]

  const headerSummaryPreview = [
    active.senderName?.trim() || (isJa ? '差出人未入力' : 'No sender'),
    active.companyName?.trim() || active.recipientName?.trim() || (isJa ? '宛先未入力' : 'No recipient'),
  ].join(' → ')

  return (
    <div className="jc2-stack-md">
      {/* Compact Top Document Studio Toolbar */}
      <section className="jc2-studio-toolbar" aria-label={isJa ? 'カバーレター・ツールバー' : 'Cover Letter Studio Toolbar'}>
        <div className="jc2-toolbar-group">
          <div className="jc2-toolbar-field">
            <label htmlFor="jc2-cl-draft-select" className="jc2-toolbar-label">
              {isJa ? '下書き' : 'Draft'}
            </label>
            <select
              id="jc2-cl-draft-select"
              className="jc2-select jc2-select-compact"
              value={active.id}
              onChange={(e) => {
                onSelectLetter?.(e.target.value)
                setStatusNote('')
              }}
            >
              {letters.map((draft, index) => (
                <option key={draft.id} value={draft.id}>
                  {draft.name?.trim() || (isJa ? `下書き ${index + 1}` : `Draft ${index + 1}`)}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="jc2-btn jc2-btn-sm"
            onClick={handleCreateDraft}
            disabled={!canCreateMore}
          >
            {isJa ? '+ 新規' : '+ New'}
          </button>
          <button
            type="button"
            className="jc2-btn jc2-btn-sm"
            onClick={handleDuplicateDraft}
            disabled={!canCreateMore}
          >
            {isJa ? '複製' : 'Duplicate'}
          </button>
          <button
            type="button"
            className="jc2-btn jc2-btn-sm"
            onClick={handleDeleteDraft}
            disabled={!canDelete}
          >
            {isJa ? '削除' : 'Delete'}
          </button>

          <span className="jc2-toolbar-divider" aria-hidden="true" />

          <div
            className="jc2-segmented"
            role="group"
            aria-label={isJa ? 'カバーレターテンプレート' : 'Cover letter template'}
          >
            {LETTER_TEMPLATES.map((tpl) => {
              const selected = templateId === tpl.id
              return (
                <button
                  key={tpl.id}
                  type="button"
                  className={selected ? 'is-active' : ''}
                  aria-pressed={selected}
                  onClick={() => updateActive({ template: tpl.id })}
                >
                  {isJa ? tpl.jaLabel : tpl.label}
                </button>
              )
            })}
          </div>

          <div
            className="jc2-segmented"
            role="group"
            aria-label={isJa ? '用紙サイズ' : 'Paper size'}
          >
            {PAPER_SIZES.map((size) => {
              const selected = paperSize === size.id
              return (
                <button
                  key={size.id}
                  type="button"
                  className={selected ? 'is-active' : ''}
                  aria-pressed={selected}
                  onClick={() => updateActive({ paperSize: size.id })}
                >
                  {isJa ? size.jaLabel : size.label}
                </button>
              )
            })}
          </div>

          <details className="jc2-popover">
            <summary>{isJa ? '書き分け目安' : 'When to write'}</summary>
            <div className="jc2-popover-card jc2-stack-xs">
              <strong className="jc2-sub-h">
                {isJa ? '1ページ書く場面と3文で済ませる場面' : 'When a Full Letter Helps vs. 3 Crisp Sentences'}
              </strong>
              <p className="jc2-copy">
                {isJa
                  ? '中小チーム・異業種転職・転居説明・研究教育職・リファラル応募では1ページレターが有効です。任意欄のある時給・大量採用フォームでは「職種・直結経験・勤務可能シフト」の3文で十分です。'
                  : 'Write 1 focused page for small teams, career pivots, relocations, academic/research roles, or referrals. When optional on high-volume portals, 3 plain sentences (role, relevant proof, availability) are plenty.'}
              </p>
            </div>
          </details>
        </div>

        <div className="jc2-toolbar-group">
          <button type="button" className="jc2-btn jc2-btn-sm" onClick={handleCopyPlainText}>
            {copiedPlainText
              ? isJa ? 'コピー済' : 'Copied'
              : isJa ? 'テキストをコピー' : 'Copy Text'}
          </button>
          <button type="button" className="jc2-btn jc2-btn-sm" onClick={handleDownloadTxt}>
            {isJa ? '.txt保存' : '.txt'}
          </button>
          <button type="button" className="jc2-btn jc2-btn-sm jc2-btn-primary" onClick={handleExportPdf}>
            {isJa ? '無料PDF出力' : 'Export Free PDF'}
          </button>
        </div>
      </section>

      {statusNote && (
        <div role="status" aria-live="polite" className="jc2-note-bar jc2-row-between">
          <span>{statusNote}</span>
          <button type="button" className="jc2-link-btn" onClick={() => setStatusNote('')}>
            {isJa ? '閉じる' : 'Dismiss'}
          </button>
        </div>
      )}

      {/* Main Two-Column Workspace */}
      <div className="jc2-split">
        {/* LEFT COLUMN: Single Cohesive Composer Sheet */}
        <section className="jc2-panel" aria-label={isJa ? 'カバーレター編集シート' : 'Cover Letter Composer'}>
          <div className="jc2-panel-head jc2-row-between">
            <div>
              <h2 className="jc2-section-h">
                {isJa ? 'カバーレタースタジオ' : 'Cover Letter Studio'}
              </h2>
              <p className="jc2-copy">
                {isJa
                  ? '求人の重要要件2つと自分の実務根拠を結び、1ページで簡潔に伝えます。'
                  : 'Connect two job priorities to concrete evidence from your experience.'}
              </p>
            </div>
            <button type="button" className="jc2-btn jc2-btn-sm" onClick={handleSyncFromResume}>
              {isJa ? 'レジュメから連絡先を同期' : 'Sync Contact From Resume'}
            </button>
          </div>

          {/* Draft Name + Collapsible Sender & Recipient Details */}
          <div className="jc2-stack-sm">
            <div className="jc2-field jc2-field-tight">
              <label htmlFor="jc2-cl-draft-name">
                {isJa ? '下書き名 (管理用・非印刷)' : 'Draft Name (saved list label, not printed)'}
              </label>
              <input
                id="jc2-cl-draft-name"
                type="text"
                className="jc2-input"
                value={active.name || ''}
                onChange={(e) => updateActive({ name: e.target.value })}
                placeholder="e.g., Cascade Logistics - Operations Coordinator"
              />
            </div>

            <details className="jc2-disclosure">
              <summary>
                <span>{isJa ? '差出人・宛先・日付の詳細' : 'Sender & Recipient Details'}</span>
                <span className="jc2-meta">{headerSummaryPreview}</span>
              </summary>

              <div className="jc2-stack-sm">
                <div className="jc2-grid-2">
                  <div className="jc2-field">
                    <label htmlFor="jc2-cl-sender-name">{isJa ? '氏名 (Sender Name)' : 'Sender Name'}</label>
                    <input
                      id="jc2-cl-sender-name"
                      type="text"
                      className="jc2-input"
                      value={active.senderName || ''}
                      onChange={(e) => updateActive({ senderName: e.target.value })}
                      placeholder="Jordan Tanaka"
                    />
                  </div>
                  <div className="jc2-field">
                    <label htmlFor="jc2-cl-sender-loc">{isJa ? '所在地 (Location)' : 'Location'}</label>
                    <input
                      id="jc2-cl-sender-loc"
                      type="text"
                      className="jc2-input"
                      value={active.senderLocation || ''}
                      onChange={(e) => updateActive({ senderLocation: e.target.value })}
                      placeholder="Seattle, WA"
                    />
                  </div>
                  <div className="jc2-field">
                    <label htmlFor="jc2-cl-sender-email">{isJa ? 'メール (Email)' : 'Email'}</label>
                    <input
                      id="jc2-cl-sender-email"
                      type="email"
                      className="jc2-input"
                      value={active.senderEmail || ''}
                      onChange={(e) => updateActive({ senderEmail: e.target.value })}
                      placeholder="jordan.tanaka@example.com"
                    />
                  </div>
                  <div className="jc2-field">
                    <label htmlFor="jc2-cl-sender-phone">{isJa ? '電話番号 (Phone)' : 'Phone'}</label>
                    <input
                      id="jc2-cl-sender-phone"
                      type="tel"
                      className="jc2-input"
                      value={active.senderPhone || ''}
                      onChange={(e) => updateActive({ senderPhone: e.target.value })}
                      placeholder="(206) 555-0148"
                    />
                  </div>
                  <div className="jc2-field">
                    <div className="jc2-row-between-baseline">
                      <label htmlFor="jc2-cl-date">{isJa ? '日付 (Date)' : 'Date'}</label>
                      <button
                        type="button"
                        className="jc2-link-btn"
                        onClick={() => {
                          const today = formatTodayDate()
                          if (today) updateActive({ date: today })
                        }}
                      >
                        {isJa ? '今日の日付' : 'Use today'}
                      </button>
                    </div>
                    <input
                      id="jc2-cl-date"
                      type="text"
                      className="jc2-input"
                      value={active.date || ''}
                      onChange={(e) => updateActive({ date: e.target.value })}
                      placeholder="December 3, 2026"
                    />
                  </div>
                  <div className="jc2-field">
                    <label htmlFor="jc2-cl-recipient">{isJa ? '宛名 (Recipient Name)' : 'Recipient Name'}</label>
                    <input
                      id="jc2-cl-recipient"
                      type="text"
                      className="jc2-input"
                      value={active.recipientName || ''}
                      onChange={(e) => updateActive({ recipientName: e.target.value })}
                      placeholder="Hiring Team"
                    />
                  </div>
                  <div className="jc2-field">
                    <label htmlFor="jc2-cl-company">{isJa ? '企業・組織名 (Company Name)' : 'Company Name'}</label>
                    <input
                      id="jc2-cl-company"
                      type="text"
                      className="jc2-input"
                      value={active.companyName || ''}
                      onChange={(e) => updateActive({ companyName: e.target.value })}
                      placeholder="Cascade Logistics Group"
                    />
                  </div>
                  <div className="jc2-field">
                    <label htmlFor="jc2-cl-role">{isJa ? '応募職種 (Role Title)' : 'Role Title'}</label>
                    <input
                      id="jc2-cl-role"
                      type="text"
                      className="jc2-input"
                      value={active.roleTitle || ''}
                      onChange={(e) => updateActive({ roleTitle: e.target.value })}
                      placeholder="Operations Coordinator"
                    />
                  </div>
                  <div className="jc2-field">
                    <label htmlFor="jc2-cl-company-loc">
                      {isJa ? '企業所在地 (Company Location)' : 'Company Location'}
                    </label>
                    <input
                      id="jc2-cl-company-loc"
                      type="text"
                      className="jc2-input"
                      value={active.companyLocation || ''}
                      onChange={(e) => updateActive({ companyLocation: e.target.value })}
                      placeholder="Seattle, WA"
                    />
                  </div>
                  <div className="jc2-field">
                    <label htmlFor="jc2-cl-salutation">{isJa ? '頭語 (Salutation)' : 'Salutation'}</label>
                    <input
                      id="jc2-cl-salutation"
                      type="text"
                      className="jc2-input"
                      value={active.salutation || ''}
                      onChange={(e) => updateActive({ salutation: e.target.value })}
                      placeholder="Dear Hiring Team,"
                    />
                  </div>
                </div>

                <div className="jc2-field jc2-field-tight">
                  <label htmlFor="jc2-cl-signoff">{isJa ? '結語 (Signoff)' : 'Signoff'}</label>
                  <input
                    id="jc2-cl-signoff"
                    type="text"
                    className="jc2-input"
                    value={active.signoff || ''}
                    onChange={(e) => updateActive({ signoff: e.target.value })}
                    placeholder="Sincerely,"
                  />
                </div>
              </div>
            </details>
          </div>

          {/* Compact Employer Priorities & Story Proof Bridge */}
          <div className="jc2-panel-section jc2-stack-sm">
            <div className="jc2-grid-2">
              <div className="jc2-field jc2-field-tight">
                <label htmlFor="jc2-cl-need1">
                  {isJa ? '求人要件メモ #1 (本文1の軸・非印刷)' : 'Employer Priority #1 (planning note)'}
                </label>
                <input
                  id="jc2-cl-need1"
                  type="text"
                  className="jc2-input"
                  value={active.need1 || ''}
                  onChange={(e) => updateActive({ need1: e.target.value })}
                  placeholder="e.g., Coordinating multi-warehouse schedules"
                />
              </div>
              <div className="jc2-field jc2-field-tight">
                <label htmlFor="jc2-cl-need2">
                  {isJa ? '求人要件メモ #2 (本文2の軸・非印刷)' : 'Employer Priority #2 (planning note)'}
                </label>
                <input
                  id="jc2-cl-need2"
                  type="text"
                  className="jc2-input"
                  value={active.need2 || ''}
                  onChange={(e) => updateActive({ need2: e.target.value })}
                  placeholder="e.g., Clean vendor invoicing & onboarding docs"
                />
              </div>
            </div>

            {stories.length > 0 && (
              <div className="jc2-stack-xs">
                <div className="jc2-row-between">
                  <span className="jc2-toolbar-label">
                    {isJa ? 'ストーリーバンクから根拠文を追加:' : 'Append Story Bank proof into:'}
                  </span>
                  <div
                    className="jc2-segmented"
                    role="group"
                    aria-label={isJa ? 'ストーリーの追加先段落' : 'Target paragraph for story proof'}
                  >
                    <button
                      type="button"
                      className={storyTarget === 'body1' ? 'is-active' : ''}
                      aria-pressed={storyTarget === 'body1'}
                      onClick={() => setStoryTarget('body1')}
                    >
                      {isJa ? '本文 1' : 'Body 1'}
                    </button>
                    <button
                      type="button"
                      className={storyTarget === 'body2' ? 'is-active' : ''}
                      aria-pressed={storyTarget === 'body2'}
                      onClick={() => setStoryTarget('body2')}
                    >
                      {isJa ? '本文 2' : 'Body 2'}
                    </button>
                  </div>
                </div>
                <div className="jc2-cluster-sm">
                  {stories.map((story) => (
                    <button
                      key={story.id}
                      type="button"
                      className="jc2-chip-btn"
                      title={buildStoryProofSentence(story)}
                      onClick={() => handleInsertStory(story)}
                    >
                      + {story.title}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 4 Letter Paragraphs Immediately Above the Fold */}
          <div className="jc2-panel-section jc2-stack-xs">
            <div className="jc2-field">
              <div className="jc2-row-between-baseline">
                <label htmlFor="jc2-cl-opening">
                  {isJa ? '1. 導入 (Opening: 応募職種と直結する背景)' : '1. Opening (Role & factual fit)'}
                </label>
                <span className="jc2-meta">
                  {wordCounts.opening} {isJa ? '語' : wordCounts.opening === 1 ? 'word' : 'words'}
                </span>
              </div>
              <textarea
                id="jc2-cl-opening"
                className="jc2-textarea"
                rows={3}
                value={active.opening || ''}
                onChange={(e) => updateActive({ opening: e.target.value })}
                placeholder="State the role you are applying for, summarize your relevant background in one sentence, and connect factually to the team's focus."
              />
            </div>

            <div className="jc2-field">
              <div className="jc2-row-between-baseline">
                <label htmlFor="jc2-cl-body1">
                  {isJa ? '2. 本文 1 (Body 1: 要件 #1 を裏づける具体例)' : '2. Body Paragraph 1 (Evidence for Priority #1)'}
                </label>
                <span className="jc2-meta">
                  {wordCounts.body1} {isJa ? '語' : wordCounts.body1 === 1 ? 'word' : 'words'}
                </span>
              </div>
              {active.need1?.trim() && (
                <div className="jc2-priority-cue">
                  <strong>{isJa ? '要件 #1:' : 'Priority #1:'}</strong> {active.need1}
                </div>
              )}
              <textarea
                id="jc2-cl-body1"
                className="jc2-textarea"
                rows={4}
                value={active.body1 || ''}
                onChange={(e) => updateActive({ body1: e.target.value })}
                placeholder="Share one concrete example of what you built, fixed, managed, or coordinated, and how that habit supports this team."
              />
            </div>

            <div className="jc2-field">
              <div className="jc2-row-between-baseline">
                <label htmlFor="jc2-cl-body2">
                  {isJa ? '3. 本文 2 (Body 2: 要件 #2 または協働・立ち上がり)' : '3. Body Paragraph 2 (Evidence for Priority #2 or teamwork)'}
                </label>
                <span className="jc2-meta">
                  {wordCounts.body2} {isJa ? '語' : wordCounts.body2 === 1 ? 'word' : 'words'}
                </span>
              </div>
              {active.need2?.trim() && (
                <div className="jc2-priority-cue">
                  <strong>{isJa ? '要件 #2:' : 'Priority #2:'}</strong> {active.need2}
                </div>
              )}
              <textarea
                id="jc2-cl-body2"
                className="jc2-textarea"
                rows={4}
                value={active.body2 || ''}
                onChange={(e) => updateActive({ body2: e.target.value })}
                placeholder="Add a second concrete proof point: how you document work, support teammates, handle peak volume, or transfer skills."
              />
            </div>

            <div className="jc2-field jc2-field-tight">
              <div className="jc2-row-between-baseline">
                <label htmlFor="jc2-cl-closing">
                  {isJa ? '4. 結び (Closing: 簡潔なお礼と次のステップ)' : '4. Closing (Calm, direct next step)'}
                </label>
                <span className="jc2-meta">
                  {wordCounts.closing} {isJa ? '語' : wordCounts.closing === 1 ? 'word' : 'words'}
                </span>
              </div>
              <textarea
                id="jc2-cl-closing"
                className="jc2-textarea"
                rows={2}
                value={active.closing || ''}
                onChange={(e) => updateActive({ closing: e.target.value })}
                placeholder="Thank you for considering my application. I would welcome a conversation about how my background can support your team."
              />
            </div>
          </div>

          {/* Quiet Inline Word-Count & Conditional Cliche Bar */}
          <div className="jc2-panel-foot jc2-stack-xs">
            <div className="jc2-row-between">
              <span className="jc2-meta">{wordRangeNote}</span>
              {cliches.length > 0 && (
                <span className="jc2-tag jc2-tag-brand">
                  {isJa ? `定型句の言い換え候補: ${cliches.length}件` : `${cliches.length} boilerplate ${cliches.length === 1 ? 'phrase' : 'phrases'} spotted`}
                </span>
              )}
            </div>

            {cliches.length > 0 && (
              <div className="jc2-inline-drawer jc2-stack-xs">
                {cliches.map((match) => (
                  <p key={match.phrase} className="jc2-copy">
                    <strong>"{match.phrase}"</strong>: {isJa ? match.jaTip : match.tip}
                  </p>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* RIGHT COLUMN: Sticky Live Bond-Paper Preview */}
        <aside className="jc2-paper-stage jc2-stack-sm" aria-label={isJa ? 'カバーレターのプレビュー' : 'Cover letter preview'}>
          <div className="jc2-row-between">
            <span className="jc2-meta">
              {isJa ? activeTemplateMeta.jaLabel : activeTemplateMeta.label}
              {' · '}
              {activePaperMeta.label} ({activePaperMeta.detail})
            </span>
            <span className="jc2-meta">
              {wordCounts.total} {isJa ? '語' : 'words'}
            </span>
          </div>

          <div className={`jc2-sheet jc2-letter-sheet tpl-${templateId}`} lang="en">
            <header className="jc2-letter-head">
              <div className="jc2-letter-name">
                {active.senderName?.trim() || 'Your Name'}
              </div>
              {contactLine && <div className="jc2-letter-contact">{contactLine}</div>}
            </header>

            {(active.date?.trim() ||
              active.recipientName?.trim() ||
              active.companyName?.trim() ||
              active.companyLocation?.trim()) && (
              <div className="jc2-letter-meta">
                {active.date?.trim() && <div>{active.date.trim()}</div>}
                {active.recipientName?.trim() && <div>{active.recipientName.trim()}</div>}
                {active.companyName?.trim() && <div>{active.companyName.trim()}</div>}
                {active.companyLocation?.trim() && <div>{active.companyLocation.trim()}</div>}
              </div>
            )}

            <p className="jc2-letter-p">{active.salutation?.trim() || 'Dear Hiring Team,'}</p>

            {previewParagraphs.length > 0 ? (
              previewParagraphs.map((paragraph, index) => (
                <p key={index} className="jc2-letter-p">
                  {paragraph}
                </p>
              ))
            ) : (
              <p className="jc2-sheet-empty">
                Draft your opening and evidence paragraphs on the left. Aim for 220 to 380 words so the letter fits comfortably on one page.
              </p>
            )}

            <div className="jc2-letter-signoff">
              <div>{active.signoff?.trim() || 'Sincerely,'}</div>
              <div className="jc2-letter-sig-name">{active.senderName?.trim() || ''}</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
