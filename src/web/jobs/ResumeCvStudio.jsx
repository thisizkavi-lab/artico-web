import { useState, useRef } from 'react'
import { useLanguage } from '../Language'
import { createStarterResume } from './jobsState.js'
import { JOBS_PROFILES, JOBS_REGIONS } from './jobsNavigation.js'
import {
  RESUME_SECTION_META,
  visibleResumeSections,
  buildResumePlainText,
  buildResumeLatex,
  buildResumePrintHtml,
  printHtmlAsPdf,
  downloadTextFile,
} from './exportDocument.js'

const TEMPLATES = [
  {
    id: 'classic-serif',
    label: 'Classic Serif',
    jaLabel: 'クラシック・セリフ',
    note: 'Corporate & General',
  },
  {
    id: 'latex-compact',
    label: 'Technical Compact',
    jaLabel: 'テクニカル高密度',
    note: 'Engineering & Quantitative',
  },
  {
    id: 'modern-clean',
    label: 'Modern Sans',
    jaLabel: 'モダン・サンセリフ',
    note: 'Clean Royal-Blue Accents',
  },
  {
    id: 'academic-cv',
    label: 'Academic CV',
    jaLabel: 'アカデミックCV',
    note: 'Multi-Page Research Record',
  },
]

const VALID_TEMPLATE_IDS = new Set(TEMPLATES.map((t) => t.id))
const VALID_REGION_IDS = new Set(JOBS_REGIONS.map((r) => r.id))
const ALL_SECTION_IDS = Object.keys(RESUME_SECTION_META)
const ACADEMIC_SECTION_IDS = ['publications', 'grants', 'teaching']

const REGIONAL_GUARDRAILS = {
  'us-canada': {
    title: 'US & Canada Format Conventions',
    jaTitle: '米国・カナダの書類基準',
    body: 'Omit photo, date of birth, age, marital status, and street address (city and state/province only). Target 1 page early in your career and 1-2 pages with extensive experience; Academic CVs have no page cap.',
    jaBody: '顔写真・生年月日・年齢・婚姻状況・番地までの住所は記載しません (都市名と州名のみ)。若手は1頁、実務経験が豊富な場合は1-2頁が目安です。アカデミックCVに頁数制限はありません。',
  },
  'uk-ireland': {
    title: 'UK & Ireland Format Conventions',
    jaTitle: '英国・アイルランドの書類基準',
    body: 'A 2-page CV is standard across most roles. Omit photo, date of birth, age, and marital status, and list city or region rather than a full street address.',
    jaBody: '英国・アイルランドでは2頁のCVが標準です。顔写真・生年月日・年齢・婚姻状況は記載せず、住所は都市・地域名のみとします。',
  },
  'eu-intl': {
    title: 'Continental EU & International Conventions',
    jaTitle: '欧州・国際企業の書類基準',
    body: 'A clean single-column layout without rigid Europass tables is preferred by international employers. Include job-relevant contact details only; photos are optional outside traditional DACH roles.',
    jaBody: '国際企業では定型Europass表よりも簡潔な単一カラム構成が好まれます。業務関連の連絡先のみを記載し、顔写真は伝統的なDACH圏の一部を除き不要です。',
  },
  'japan-intl': {
    title: 'Japan (Global / Gaishikei) Conventions',
    jaTitle: '日本 (外資系・英語採用) の書類基準',
    body: 'For English resumes at global or gaishikei employers, omit photo, date of birth, gender, and nearest station. Highlight concrete outcomes in 1-2 pages; prepare Japanese rirekisho / shokumu-keirekisho separately when requested.',
    jaBody: '外資系や英語採用の英文レジュメでは、顔写真・生年月日・性別・最寄駅は不要です。具体的な実績を1-2頁に凝縮し、和文書類を求められた場合は別途用意します。',
  },
}

const EDITOR_TABS = [
  { id: 'header', label: 'Header & Sections', jaLabel: '基本情報・構成' },
  { id: 'experience', label: 'Experience', jaLabel: '職務経歴' },
  { id: 'education-projects', label: 'Education & Projects', jaLabel: '学歴・プロジェクト' },
  { id: 'skills-certs', label: 'Skills & Credentials', jaLabel: 'スキル・資格' },
  { id: 'academic', label: 'Academic CV', jaLabel: 'アカデミックCV' },
]

const STRONG_ACTION_VERBS = new Set([
  'led', 'lead', 'built', 'build', 'ran', 'run', 'wrote', 'write', 'cut', 'set',
  'made', 'make', 'kept', 'keep', 'held', 'hold', 'met', 'meet', 'sold', 'sell',
  'taught', 'teach', 'sent', 'send', 'won', 'win', 'drew', 'draw', 'paid', 'pay',
  'gave', 'give', 'found', 'find', 'spoke', 'speak', 'spent', 'spend', 'drove', 'drive',
  'grew', 'grow', 'took', 'take', 'brought', 'bring', 'caught', 'catch', 'dealt', 'deal',
  'manage', 'coordinate', 'organize', 'maintain', 'support', 'assist', 'resolve',
  'train', 'balance', 'reconcile', 'prepare', 'analyze', 'track', 'verify', 'inspect',
  'operate', 'schedule', 'deliver', 'reduce', 'improve', 'implement', 'refactor',
  'profile', 'standardize', 'streamline', 'document', 'automate', 'audit', 'draft',
  'review', 'plan', 'conduct', 'supervise', 'mentor', 'publish', 'present', 'negotiate',
  'collaborate', 'partner', 'troubleshoot', 'diagnose', 'triage', 'administer',
  'dispense', 'calibrate', 'assemble', 'process', 'monitor', 'evaluate', 'launch',
  'establish', 'serve', 'stock', 'greet', 'ship', 'receive', 'clean', 'open', 'close',
  'handle', 'update', 'file', 'log', 'sort', 'pack', 'check', 'test', 'deploy',
  'migrate', 'integrate', 'optimize', 'measure', 'collect', 'compile', 'summarize',
  'translate', 'interpret', 'advise', 'coach', 'guide', 'facilitate', 'direct',
  'oversee', 'oversaw', 'allocate', 'forecast', 'budget', 'reorganize', 'eliminate', 'prevent',
  'ensure', 'protect', 'repair', 'install', 'configure', 'upgrade', 'research',
  'investigate', 'model', 'simulate', 'validate', 'benchmark', 'author', 'edit',
  'proofread', 'format', 'curate', 'recruit', 'onboard', 'retain', 'answer', 'create',
  'design', 'develop', 'execute', 'produce', 'perform', 'complete',
])

const WEAK_OPENER_RE = /^(?:responsible\s+for|duties\s+includ\w*|tasked\s+with|in\s+charge\s+of|was\s+responsible|worked\s+on|helped\s+with|involved\s+in|participated\s+in|various\s+duties)\b/i
const FIRST_PERSON_RE = /^(?:i|my|me|we|our)\b/i
const SCOPE_OR_CONTEXT_RE = /(?:\d|\b(?:daily|weekly|monthly|quarterly|annual|consecutive|shift|shifts|team|teams|warehouse|warehouses|clinic|clinics|store|branch|patient|patients|customer|customers|client|clients|student|students|vendor|vendors|order|orders|ticket|tickets|invoice|invoices|drawer|drawers|delivery|deliveries|shipment|shipments|workflow|workflows|checklist|runbook|runbooks|protocol|database|pipeline|query|queries|report|reports|budget|inventory|schedule|schedules|allergen|pos|sql|python|excel|react|node|docker|git|using|across|through|without|zero|reducing|cutting|eliminating|keeping|preventing|saving|improving|resulting|under|between|before|after)\b|used\s+(?:by|to)|so\s+that)/i
const CLICHE_RE = /\b(synergy|rockstar|ninja|passionate|go-getter|thought leader|results-driven|dynamic self-starter|team player|wear many hats|hit the ground running|guru|wizard|world-class)\b/i

function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
}

function getSectionState(doc) {
  const rawOrder = Array.isArray(doc.sectionOrder)
    ? doc.sectionOrder.filter((id) => Boolean(RESUME_SECTION_META[id]))
    : []
  const fullOrder = Array.from(new Set([...rawOrder, ...ALL_SECTION_IDS]))
  const visibleSet = new Set(visibleResumeSections(doc))
  const hiddenSet = new Set(fullOrder.filter((id) => !visibleSet.has(id)))
  return { fullOrder, visibleSet, hiddenSet }
}

function countDocumentWords(plainText) {
  if (!plainText) return 0
  return plainText
    .split(/\s+/)
    .filter((token) => token && !/^-+$/.test(token) && token !== '|')
    .length
}

function getDensityText(words, doc, visibleSections, isJa) {
  const isAcademicLayout =
    doc.template === 'academic-cv' ||
    visibleSections.some((id) => ACADEMIC_SECTION_IDS.includes(id))

  if (isAcademicLayout) {
    return isJa ? `約 ${words} 語 · 学術CV (複数頁)` : `~${words} words · Academic CV`
  }
  if (words < 180) {
    return isJa ? `約 ${words} 語 · 下書き段階` : `~${words} words · Light draft`
  }
  if (words <= 480) {
    return isJa ? `約 ${words} 語 · 1頁の目安` : `~${words} words · Fits 1 page`
  }
  if (words <= 740) {
    return isJa ? `約 ${words} 語 · 高密度1頁 / 2頁` : `~${words} words · 1-2 pages`
  }
  return isJa ? `約 ${words} 語 · 2頁以上` : `~${words} words · 2+ pages`
}

function stripFirstPersonStart(text = '') {
  const trimmed = String(text).trim()
  if (!trimmed) return ''
  const stripped = trimmed.replace(/^I\s+(?:also\s+|then\s+|personally\s+|quickly\s+)?/i, '')
  return stripped.charAt(0).toUpperCase() + stripped.slice(1)
}

function buildBulletFromStory(story) {
  const actionPart = stripFirstPersonStart(story?.action || '').replace(/\.+$/, '')
  const rawResult = String(story?.result || '').trim().replace(/^I\s+/i, '')
  if (actionPart && rawResult) {
    const formattedResult =
      rawResult.length > 1 && /^[A-Z][a-z]/.test(rawResult)
        ? rawResult.charAt(0).toLowerCase() + rawResult.slice(1)
        : rawResult
    const endedResult = /[.!?]$/.test(formattedResult) ? formattedResult : `${formattedResult}.`
    return `${actionPart}; ${endedResult}`
  }
  if (actionPart) return `${actionPart}.`
  if (rawResult) return stripFirstPersonStart(rawResult)
  return String(story?.title || '').replace(/^Example:\s*/i, '')
}

function analyzeBullet(text = '') {
  const trimmed = String(text).trim()
  if (!trimmed) {
    return { empty: true }
  }
  const words = trimmed.split(/\s+/).filter(Boolean)
  const firstToken = words[0].replace(/^[^A-Za-z]+|[^A-Za-z-]+$/g, '').toLowerCase()
  const hasWeakOpener = WEAK_OPENER_RE.test(trimmed)
  const hasFirstPerson = FIRST_PERSON_RE.test(trimmed)
  const looksPastVerb =
    firstToken.length >= 4 &&
    firstToken.endsWith('ed') &&
    !/^(need|seed|feed|speed|bleed|breed|greed|steed|weed|shed|sled)$/.test(firstToken)
  const hasActionStart =
    !hasWeakOpener &&
    !hasFirstPerson &&
    (STRONG_ACTION_VERBS.has(firstToken) || looksPastVerb)
  const hasScopeOrContext = SCOPE_OR_CONTEXT_RE.test(trimmed)
  const clicheMatch = trimmed.match(CLICHE_RE)?.[1] || ''
  return {
    empty: false,
    wordCount: words.length,
    hasActionStart,
    hasWeakOpener,
    hasFirstPerson,
    hasScopeOrContext,
    clicheMatch,
    isShort: words.length < 7,
    isLong: words.length > 38,
  }
}

function hasCustomResumeContent(doc) {
  if (!doc) return false
  const baseline = createStarterResume(doc.profileType || 'experienced')
  return (
    (doc.header?.fullName || '') !== baseline.header.fullName ||
    (doc.header?.email || '') !== baseline.header.email ||
    (doc.summary || '') !== baseline.summary ||
    JSON.stringify(doc.experience || []) !== JSON.stringify(baseline.experience) ||
    JSON.stringify(doc.education || []) !== JSON.stringify(baseline.education) ||
    JSON.stringify(doc.projects || []) !== JSON.stringify(baseline.projects)
  )
}

function sanitiseImportedResume(raw, fallbackDoc) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      ok: false,
      errorEn: 'Invalid JSON file: expected a resume object.',
      errorJa: '無効なJSON形式です: レジュメオブジェクトが必要です。',
    }
  }
  const recognizedKeys = [
    'header', 'summary', 'experience', 'education', 'projects',
    'skills', 'certifications', 'publications', 'grants', 'teaching',
  ]
  const hasAny = recognizedKeys.some((k) => k in raw)
  if (!hasAny) {
    return {
      ok: false,
      errorEn: 'This JSON file does not contain recognized Artico resume fields.',
      errorJa: '認識可能なレジュメ項目がJSONファイルに含まれていません。',
    }
  }

  const base = fallbackDoc || createStarterResume('experienced')
  const safeStr = (val, fallback = '') => (typeof val === 'string' ? val.slice(0, 2000) : fallback)
  const safeBullets = (arr) =>
    Array.isArray(arr) ? arr.filter((b) => typeof b === 'string').map((b) => b.slice(0, 800)) : []

  const header =
    raw.header && typeof raw.header === 'object' && !Array.isArray(raw.header)
      ? {
          fullName: safeStr(raw.header.fullName, base.header?.fullName || ''),
          headline: safeStr(raw.header.headline, base.header?.headline || ''),
          location: safeStr(raw.header.location, base.header?.location || ''),
          email: safeStr(raw.header.email, base.header?.email || ''),
          phone: safeStr(raw.header.phone, base.header?.phone || ''),
          links: safeStr(raw.header.links, base.header?.links || ''),
        }
      : { ...(base.header || {}) }

  const merged = {
    template: VALID_TEMPLATE_IDS.has(raw.template) ? raw.template : base.template || 'classic-serif',
    paperSize: raw.paperSize === 'a4' || raw.paperSize === 'letter' ? raw.paperSize : base.paperSize || 'letter',
    region: VALID_REGION_IDS.has(raw.region) ? raw.region : base.region || 'us-canada',
    profileType: typeof raw.profileType === 'string' ? raw.profileType.slice(0, 48) : base.profileType || 'experienced',
    header,
    sectionOrder: Array.isArray(raw.sectionOrder)
      ? Array.from(new Set(raw.sectionOrder.filter((id) => Boolean(RESUME_SECTION_META[id]))))
      : base.sectionOrder || ALL_SECTION_IDS,
    hiddenSections: Array.isArray(raw.hiddenSections)
      ? Array.from(new Set(raw.hiddenSections.filter((id) => Boolean(RESUME_SECTION_META[id]))))
      : base.hiddenSections || [],
    summary: typeof raw.summary === 'string' ? raw.summary.slice(0, 2000) : base.summary || '',
    experience: Array.isArray(raw.experience)
      ? raw.experience
          .filter((item) => item && typeof item === 'object')
          .slice(0, 25)
          .map((item, idx) => ({
            id: typeof item.id === 'string' && item.id ? item.id : makeId(`exp-${idx}`),
            role: safeStr(item.role),
            org: safeStr(item.org),
            location: safeStr(item.location),
            dates: safeStr(item.dates),
            bullets: safeBullets(item.bullets),
          }))
      : base.experience || [],
    education: Array.isArray(raw.education)
      ? raw.education
          .filter((item) => item && typeof item === 'object')
          .slice(0, 15)
          .map((item, idx) => ({
            id: typeof item.id === 'string' && item.id ? item.id : makeId(`edu-${idx}`),
            degree: safeStr(item.degree),
            school: safeStr(item.school),
            location: safeStr(item.location),
            dates: safeStr(item.dates),
            details: safeStr(item.details),
          }))
      : base.education || [],
    projects: Array.isArray(raw.projects)
      ? raw.projects
          .filter((item) => item && typeof item === 'object')
          .slice(0, 20)
          .map((item, idx) => ({
            id: typeof item.id === 'string' && item.id ? item.id : makeId(`proj-${idx}`),
            name: safeStr(item.name),
            stack: safeStr(item.stack),
            dates: safeStr(item.dates),
            bullets: safeBullets(item.bullets),
          }))
      : base.projects || [],
    skills: Array.isArray(raw.skills)
      ? raw.skills
          .filter((item) => item && typeof item === 'object')
          .slice(0, 15)
          .map((item, idx) => ({
            id: typeof item.id === 'string' && item.id ? item.id : makeId(`sk-${idx}`),
            category: safeStr(item.category),
            items: safeStr(item.items),
          }))
      : base.skills || [],
    certifications: Array.isArray(raw.certifications)
      ? raw.certifications
          .filter((item) => item && typeof item === 'object')
          .slice(0, 20)
          .map((item, idx) => ({
            id: typeof item.id === 'string' && item.id ? item.id : makeId(`cert-${idx}`),
            name: safeStr(item.name),
            issuer: safeStr(item.issuer),
            date: safeStr(item.date),
          }))
      : base.certifications || [],
    publications: Array.isArray(raw.publications)
      ? raw.publications
          .filter((item) => item && typeof item === 'object')
          .slice(0, 60)
          .map((item, idx) => ({
            id: typeof item.id === 'string' && item.id ? item.id : makeId(`pub-${idx}`),
            citation: safeStr(item.citation),
          }))
      : base.publications || [],
    grants: Array.isArray(raw.grants)
      ? raw.grants
          .filter((item) => item && typeof item === 'object')
          .slice(0, 30)
          .map((item, idx) => ({
            id: typeof item.id === 'string' && item.id ? item.id : makeId(`gr-${idx}`),
            title: safeStr(item.title),
            org: safeStr(item.org),
            dates: safeStr(item.dates),
          }))
      : base.grants || [],
    teaching: Array.isArray(raw.teaching)
      ? raw.teaching
          .filter((item) => item && typeof item === 'object')
          .slice(0, 25)
          .map((item, idx) => ({
            id: typeof item.id === 'string' && item.id ? item.id : makeId(`tch-${idx}`),
            role: safeStr(item.role),
            org: safeStr(item.org),
            dates: safeStr(item.dates),
            details: safeStr(item.details),
          }))
      : base.teaching || [],
  }

  return { ok: true, resume: merged }
}

function sectionEntryCount(doc, secId) {
  if (secId === 'summary') return doc.summary?.trim() ? 1 : 0
  const list = doc[secId]
  if (!Array.isArray(list)) return 0
  return list.length
}

export default function ResumeCvStudio({ resume, stories = [], profile, onChangeResume }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const doc = resume || createStarterResume(profile?.profileType || 'experienced')
  const header = doc.header || {}
  const activeRegion = VALID_REGION_IDS.has(doc.region) ? doc.region : 'us-canada'
  const activeTemplate = VALID_TEMPLATE_IDS.has(doc.template) ? doc.template : 'classic-serif'
  const activePaper = doc.paperSize === 'a4' ? 'a4' : 'letter'

  const [editorTab, setEditorTab] = useState('header')
  const [previewMode, setPreviewMode] = useState('paper')
  const [selectedProfile, setSelectedProfile] = useState(
    doc.profileType || profile?.profileType || 'experienced',
  )
  const [hasEdited, setHasEdited] = useState(false)
  const [confirmStarter, setConfirmStarter] = useState(false)
  const [pdfTipVisible, setPdfTipVisible] = useState(false)
  const [statusMessage, setStatusMessage] = useState(null)
  const [openCoachIds, setOpenCoachIds] = useState({})
  const [openStoryPickerFor, setOpenStoryPickerFor] = useState(null)

  const fileInputRef = useRef(null)

  const { fullOrder, visibleSet } = getSectionState(doc)
  const visibleSections = visibleResumeSections(doc)
  const plainText = buildResumePlainText(doc)
  const latexSource = buildResumeLatex(doc)
  const wordCount = countDocumentWords(plainText)
  const densityText = getDensityText(wordCount, doc, visibleSections, isJa)
  const guardrail = REGIONAL_GUARDRAILS[activeRegion] || REGIONAL_GUARDRAILS['us-canada']

  const updateResume = (next, markEdited = true) => {
    if (markEdited) setHasEdited(true)
    if (typeof onChangeResume === 'function') {
      onChangeResume(next)
    }
  }

  const updateHeader = (field, value) => {
    updateResume({
      ...doc,
      header: {
        ...header,
        [field]: value,
      },
    })
  }

  const flashStatus = (text) => {
    setStatusMessage(text)
  }

  const handleLoadStarterClick = () => {
    if (hasEdited || hasCustomResumeContent(doc)) {
      setConfirmStarter(true)
      return
    }
    applyStarterProfile()
  }

  const applyStarterProfile = () => {
    const starter = createStarterResume(selectedProfile)
    updateResume(
      {
        ...starter,
        region: activeRegion,
        paperSize: activePaper,
      },
      false,
    )
    setHasEdited(false)
    setConfirmStarter(false)
    const chosen = JOBS_PROFILES.find((p) => p.id === selectedProfile)
    flashStatus(
      isJa
        ? `サンプル (${chosen?.jaLabel || selectedProfile}) を読み込みました。`
        : `Loaded "${chosen?.label || selectedProfile}" starter example.`,
    )
  }

  const moveSection = (index, delta) => {
    const target = index + delta
    if (target < 0 || target >= fullOrder.length) return
    const nextOrder = [...fullOrder]
    const [moved] = nextOrder.splice(index, 1)
    nextOrder.splice(target, 0, moved)
    const nextHidden = nextOrder.filter((id) => !visibleSet.has(id))
    updateResume({
      ...doc,
      sectionOrder: nextOrder,
      hiddenSections: nextHidden,
    })
  }

  const toggleSectionVisibility = (secId) => {
    const nextVisible = new Set(visibleSet)
    if (nextVisible.has(secId)) {
      nextVisible.delete(secId)
    } else {
      nextVisible.add(secId)
    }
    const nextHidden = fullOrder.filter((id) => !nextVisible.has(id))
    updateResume({
      ...doc,
      sectionOrder: fullOrder,
      hiddenSections: nextHidden,
    })
  }

  const hiddenAcademicSections = ACADEMIC_SECTION_IDS.filter((id) => !visibleSet.has(id))
  const revealAcademicSections = () => {
    const nextVisible = new Set(visibleSet)
    for (const id of ACADEMIC_SECTION_IDS) nextVisible.add(id)
    const nextHidden = fullOrder.filter((id) => !nextVisible.has(id))
    updateResume({
      ...doc,
      sectionOrder: fullOrder,
      hiddenSections: nextHidden,
    })
    flashStatus(
      isJa
        ? '論文・研究費・教育歴セクションを表示しました。'
        : 'Publications, Grants & Teaching sections are now visible.',
    )
  }

  const handleExportPdf = () => {
    const ok = printHtmlAsPdf(buildResumePrintHtml(doc))
    setPdfTipVisible(true)
    if (!ok) {
      flashStatus(
        isJa
          ? '印刷ダイアログを開けませんでした。ブラウザ設定を確認してください。'
          : 'Could not open the print dialog in this browser environment.',
      )
    }
  }

  const handleDownloadLatex = () => {
    downloadTextFile('resume.tex', latexSource, 'application/x-tex;charset=utf-8')
    flashStatus(isJa ? 'resume.tex をダウンロードしました。' : 'Downloaded resume.tex.')
  }

  const handleCopyPlainText = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(plainText)
      } else if (typeof document !== 'undefined') {
        const ta = document.createElement('textarea')
        ta.value = plainText
        ta.setAttribute('readonly', '')
        ta.className = 'jc2-sr-only'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        ta.remove()
      }
      flashStatus(isJa ? 'プレーンテキストをコピーしました。' : 'Plain text copied to clipboard.')
    } catch {
      setPreviewMode('plain')
      flashStatus(
        isJa
          ? '右側のテキスト表示から直接選択してコピーしてください。'
          : 'Select and copy directly from the Plain-Text Parsing pane.',
      )
    }
  }

  const handleExportJson = () => {
    downloadTextFile(
      'artico-resume-backup.json',
      JSON.stringify(doc, null, 2),
      'application/json;charset=utf-8',
    )
    flashStatus(isJa ? 'JSONバックアップを保存しました。' : 'Exported artico-resume-backup.json.')
  }

  const handleImportJsonFile = (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''))
        const result = sanitiseImportedResume(parsed, doc)
        if (!result.ok) {
          flashStatus(isJa ? result.errorJa : result.errorEn)
          return
        }
        updateResume(result.resume, true)
        flashStatus(isJa ? 'JSONバックアップを読み込みました。' : 'Imported JSON backup.')
      } catch {
        flashStatus(
          isJa
            ? 'JSONの解析に失敗しました。ファイル形式を確認してください。'
            : 'Could not parse JSON file. Check that it is valid JSON.',
        )
      }
    }
    reader.onerror = () => {
      flashStatus(isJa ? 'ファイルの読み込みに失敗しました。' : 'Failed to read the selected file.')
    }
    reader.readAsText(file)
  }

  // Experience CRUD
  const experienceList = Array.isArray(doc.experience) ? doc.experience : []

  const addExperience = () => {
    updateResume({
      ...doc,
      experience: [
        ...experienceList,
        {
          id: makeId('exp'),
          role: '',
          org: '',
          location: '',
          dates: '',
          bullets: [''],
        },
      ],
    })
  }

  const updateExperienceField = (id, field, value) => {
    updateResume({
      ...doc,
      experience: experienceList.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    })
  }

  const removeExperience = (id) => {
    updateResume({
      ...doc,
      experience: experienceList.filter((item) => item.id !== id),
    })
  }

  const updateExperienceBullet = (expId, bulletIndex, value) => {
    updateResume({
      ...doc,
      experience: experienceList.map((item) => {
        if (item.id !== expId) return item
        const nextBullets = [...(item.bullets || [])]
        nextBullets[bulletIndex] = value
        return { ...item, bullets: nextBullets }
      }),
    })
  }

  const addExperienceBullet = (expId, initialText = '') => {
    updateResume({
      ...doc,
      experience: experienceList.map((item) => {
        if (item.id !== expId) return item
        const existing = item.bullets || []
        const hasSingleBlank = existing.length === 1 && !existing[0].trim() && initialText
        return {
          ...item,
          bullets: hasSingleBlank ? [initialText] : [...existing, initialText],
        }
      }),
    })
  }

  const removeExperienceBullet = (expId, bulletIndex) => {
    updateResume({
      ...doc,
      experience: experienceList.map((item) => {
        if (item.id !== expId) return item
        const nextBullets = (item.bullets || []).filter((_, idx) => idx !== bulletIndex)
        return { ...item, bullets: nextBullets }
      }),
    })
  }

  // Education CRUD
  const educationList = Array.isArray(doc.education) ? doc.education : []

  const addEducation = () => {
    updateResume({
      ...doc,
      education: [
        ...educationList,
        { id: makeId('edu'), degree: '', school: '', location: '', dates: '', details: '' },
      ],
    })
  }

  const updateEducation = (id, field, value) => {
    updateResume({
      ...doc,
      education: educationList.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    })
  }

  const removeEducation = (id) => {
    updateResume({
      ...doc,
      education: educationList.filter((item) => item.id !== id),
    })
  }

  // Projects CRUD
  const projectsList = Array.isArray(doc.projects) ? doc.projects : []

  const addProject = () => {
    updateResume({
      ...doc,
      projects: [
        ...projectsList,
        { id: makeId('proj'), name: '', stack: '', dates: '', bullets: [''] },
      ],
    })
  }

  const updateProject = (id, field, value) => {
    updateResume({
      ...doc,
      projects: projectsList.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    })
  }

  const removeProject = (id) => {
    updateResume({
      ...doc,
      projects: projectsList.filter((item) => item.id !== id),
    })
  }

  const updateProjectBullet = (projId, bulletIndex, value) => {
    updateResume({
      ...doc,
      projects: projectsList.map((item) => {
        if (item.id !== projId) return item
        const nextBullets = [...(item.bullets || [])]
        nextBullets[bulletIndex] = value
        return { ...item, bullets: nextBullets }
      }),
    })
  }

  const addProjectBullet = (projId, initialText = '') => {
    updateResume({
      ...doc,
      projects: projectsList.map((item) => {
        if (item.id !== projId) return item
        const existing = item.bullets || []
        const hasSingleBlank = existing.length === 1 && !existing[0].trim() && initialText
        return {
          ...item,
          bullets: hasSingleBlank ? [initialText] : [...existing, initialText],
        }
      }),
    })
  }

  const removeProjectBullet = (projId, bulletIndex) => {
    updateResume({
      ...doc,
      projects: projectsList.map((item) => {
        if (item.id !== projId) return item
        return {
          ...item,
          bullets: (item.bullets || []).filter((_, idx) => idx !== bulletIndex),
        }
      }),
    })
  }

  // Skills CRUD
  const skillsList = Array.isArray(doc.skills) ? doc.skills : []

  const addSkill = () => {
    updateResume({
      ...doc,
      skills: [...skillsList, { id: makeId('sk'), category: '', items: '' }],
    })
  }

  const updateSkill = (id, field, value) => {
    updateResume({
      ...doc,
      skills: skillsList.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    })
  }

  const removeSkill = (id) => {
    updateResume({
      ...doc,
      skills: skillsList.filter((item) => item.id !== id),
    })
  }

  // Certifications CRUD
  const certificationsList = Array.isArray(doc.certifications) ? doc.certifications : []

  const addCertification = () => {
    updateResume({
      ...doc,
      certifications: [
        ...certificationsList,
        { id: makeId('cert'), name: '', issuer: '', date: '' },
      ],
    })
  }

  const updateCertification = (id, field, value) => {
    updateResume({
      ...doc,
      certifications: certificationsList.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    })
  }

  const removeCertification = (id) => {
    updateResume({
      ...doc,
      certifications: certificationsList.filter((item) => item.id !== id),
    })
  }

  // Academic CV CRUD
  const publicationsList = Array.isArray(doc.publications) ? doc.publications : []
  const grantsList = Array.isArray(doc.grants) ? doc.grants : []
  const teachingList = Array.isArray(doc.teaching) ? doc.teaching : []

  const addPublication = () => {
    updateResume({
      ...doc,
      publications: [...publicationsList, { id: makeId('pub'), citation: '' }],
    })
  }

  const updatePublication = (id, value) => {
    updateResume({
      ...doc,
      publications: publicationsList.map((item) =>
        item.id === id ? { ...item, citation: value } : item,
      ),
    })
  }

  const removePublication = (id) => {
    updateResume({
      ...doc,
      publications: publicationsList.filter((item) => item.id !== id),
    })
  }

  const addGrant = () => {
    updateResume({
      ...doc,
      grants: [...grantsList, { id: makeId('gr'), title: '', org: '', dates: '' }],
    })
  }

  const updateGrant = (id, field, value) => {
    updateResume({
      ...doc,
      grants: grantsList.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    })
  }

  const removeGrant = (id) => {
    updateResume({
      ...doc,
      grants: grantsList.filter((item) => item.id !== id),
    })
  }

  const addTeaching = () => {
    updateResume({
      ...doc,
      teaching: [
        ...teachingList,
        { id: makeId('tch'), role: '', org: '', dates: '', details: '' },
      ],
    })
  }

  const updateTeaching = (id, field, value) => {
    updateResume({
      ...doc,
      teaching: teachingList.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    })
  }

  const removeTeaching = (id) => {
    updateResume({
      ...doc,
      teaching: teachingList.filter((item) => item.id !== id),
    })
  }

  const contactParts = [header.location, header.phone, header.email, header.links].filter(Boolean)

  const renderPaperSection = (secId) => {
    const meta = RESUME_SECTION_META[secId]
    if (!meta) return null

    if (secId === 'summary') {
      if (!doc.summary?.trim()) {
        return (
          <div key={secId}>
            <h3 className="jc2-sheet-sec-h">{meta.title}</h3>
            <p className="jc2-sheet-empty">[Empty summary - omitted in PDF until filled or hidden]</p>
          </div>
        )
      }
      return (
        <div key={secId}>
          <h3 className="jc2-sheet-sec-h">{meta.title}</h3>
          <p className="jc2-sheet-entry">{doc.summary}</p>
        </div>
      )
    }

    if (secId === 'experience') {
      const items = experienceList.filter(
        (it) => it.role || it.org || (it.bullets || []).some((b) => b.trim()),
      )
      return (
        <div key={secId}>
          <h3 className="jc2-sheet-sec-h">{meta.title}</h3>
          {items.length === 0 ? (
            <p className="jc2-sheet-empty">[No experience entries yet]</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="jc2-sheet-entry">
                <div className="jc2-sheet-row">
                  <strong>{item.role}</strong>
                  <span className="jc2-sheet-dates">{item.dates}</span>
                </div>
                {(item.org || item.location) && (
                  <div className="jc2-sheet-row jc2-sheet-sub">
                    <em>{item.org}</em>
                    <span>{item.location}</span>
                  </div>
                )}
                {(item.bullets || []).some((b) => b.trim()) && (
                  <ul>
                    {(item.bullets || [])
                      .filter((b) => b.trim())
                      .map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                  </ul>
                )}
              </div>
            ))
          )}
        </div>
      )
    }

    if (secId === 'education') {
      const items = educationList.filter((e) => e.school || e.degree)
      return (
        <div key={secId}>
          <h3 className="jc2-sheet-sec-h">{meta.title}</h3>
          {items.length === 0 ? (
            <p className="jc2-sheet-empty">[No education entries yet]</p>
          ) : (
            items.map((edu) => (
              <div key={edu.id} className="jc2-sheet-entry">
                <div className="jc2-sheet-row">
                  <strong>{edu.school}</strong>
                  <span className="jc2-sheet-dates">{edu.dates}</span>
                </div>
                {(edu.degree || edu.location) && (
                  <div className="jc2-sheet-row jc2-sheet-sub">
                    <em>{edu.degree}</em>
                    <span>{edu.location}</span>
                  </div>
                )}
                {edu.details && <p className="jc2-sheet-line">{edu.details}</p>}
              </div>
            ))
          )}
        </div>
      )
    }

    if (secId === 'projects') {
      const items = projectsList.filter(
        (p) => p.name || (p.bullets || []).some((b) => b.trim()),
      )
      return (
        <div key={secId}>
          <h3 className="jc2-sheet-sec-h">{meta.title}</h3>
          {items.length === 0 ? (
            <p className="jc2-sheet-empty">[No projects yet]</p>
          ) : (
            items.map((p) => (
              <div key={p.id} className="jc2-sheet-entry">
                <div className="jc2-sheet-row">
                  <span>
                    <strong>{p.name}</strong>
                    {p.stack ? <span className="jc2-sheet-stack"> | {p.stack}</span> : null}
                  </span>
                  <span className="jc2-sheet-dates">{p.dates}</span>
                </div>
                {(p.bullets || []).some((b) => b.trim()) && (
                  <ul>
                    {(p.bullets || [])
                      .filter((b) => b.trim())
                      .map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                  </ul>
                )}
              </div>
            ))
          )}
        </div>
      )
    }

    if (secId === 'skills') {
      const items = skillsList.filter((s) => s.category || s.items)
      return (
        <div key={secId}>
          <h3 className="jc2-sheet-sec-h">{meta.title}</h3>
          {items.length === 0 ? (
            <p className="jc2-sheet-empty">[No skills listed yet]</p>
          ) : (
            items.map((sk) => (
              <p key={sk.id} className="jc2-sheet-line">
                {sk.category ? <strong>{sk.category}: </strong> : null}
                {sk.items}
              </p>
            ))
          )}
        </div>
      )
    }

    if (secId === 'certifications') {
      const items = certificationsList.filter((c) => c.name)
      return (
        <div key={secId}>
          <h3 className="jc2-sheet-sec-h">{meta.title}</h3>
          {items.length === 0 ? (
            <p className="jc2-sheet-empty">[No certifications listed yet]</p>
          ) : (
            items.map((c) => (
              <div key={c.id} className="jc2-sheet-row jc2-sheet-line">
                <span>
                  <strong>{c.name}</strong>
                  {c.issuer ? `, ${c.issuer}` : ''}
                </span>
                <span className="jc2-sheet-dates">{c.date}</span>
              </div>
            ))
          )}
        </div>
      )
    }

    if (secId === 'publications') {
      const items = publicationsList.filter((p) => p.citation?.trim())
      return (
        <div key={secId}>
          <h3 className="jc2-sheet-sec-h">{meta.title}</h3>
          {items.length === 0 ? (
            <p className="jc2-sheet-empty">[No publications added yet]</p>
          ) : (
            <ul>
              {items.map((pub) => (
                <li key={pub.id}>{pub.citation}</li>
              ))}
            </ul>
          )}
        </div>
      )
    }

    if (secId === 'grants') {
      const items = grantsList.filter((g) => g.title?.trim())
      return (
        <div key={secId}>
          <h3 className="jc2-sheet-sec-h">{meta.title}</h3>
          {items.length === 0 ? (
            <p className="jc2-sheet-empty">[No grants or awards added yet]</p>
          ) : (
            items.map((g) => (
              <div key={g.id} className="jc2-sheet-row jc2-sheet-line">
                <span>
                  <strong>{g.title}</strong>
                  {g.org ? `, ${g.org}` : ''}
                </span>
                <span className="jc2-sheet-dates">{g.dates}</span>
              </div>
            ))
          )}
        </div>
      )
    }

    if (secId === 'teaching') {
      const items = teachingList.filter((t) => t.role?.trim())
      return (
        <div key={secId}>
          <h3 className="jc2-sheet-sec-h">{meta.title}</h3>
          {items.length === 0 ? (
            <p className="jc2-sheet-empty">[No teaching entries added yet]</p>
          ) : (
            items.map((t) => (
              <div key={t.id} className="jc2-sheet-entry">
                <div className="jc2-sheet-row">
                  <strong>{t.role}</strong>
                  <span className="jc2-sheet-dates">{t.dates}</span>
                </div>
                {t.org && (
                  <div className="jc2-sheet-sub">
                    <em>{t.org}</em>
                  </div>
                )}
                {t.details && <p className="jc2-sheet-line">{t.details}</p>}
              </div>
            ))
          )}
        </div>
      )
    }

    return null
  }

  return (
    <div className="jc2-stack-md">
      {/* Sleek Document Studio Toolbar */}
      <section className="jc2-studio-toolbar" aria-label={isJa ? 'レジュメスタジオ・ツールバー' : 'Document Studio Toolbar'}>
        <div className="jc2-toolbar-group">
          <div className="jc2-toolbar-field">
            <label htmlFor="jc2-tpl-select" className="jc2-toolbar-label">
              {isJa ? '書式' : 'Template'}
            </label>
            <select
              id="jc2-tpl-select"
              className="jc2-select jc2-select-compact"
              value={activeTemplate}
              onChange={(e) => updateResume({ ...doc, template: e.target.value }, false)}
            >
              {TEMPLATES.map((tpl) => (
                <option key={tpl.id} value={tpl.id}>
                  {isJa ? tpl.jaLabel : `${tpl.label} (${tpl.note})`}
                </option>
              ))}
            </select>
          </div>

          <div className="jc2-segmented" role="group" aria-label={isJa ? '用紙サイズ' : 'Paper size'}>
            <button
              type="button"
              className={activePaper === 'letter' ? 'is-active' : ''}
              aria-pressed={activePaper === 'letter'}
              onClick={() => updateResume({ ...doc, paperSize: 'letter' }, false)}
            >
              {isJa ? 'USレター' : 'US Letter'}
            </button>
            <button
              type="button"
              className={activePaper === 'a4' ? 'is-active' : ''}
              aria-pressed={activePaper === 'a4'}
              onClick={() => updateResume({ ...doc, paperSize: 'a4' }, false)}
            >
              A4
            </button>
          </div>

          <div className="jc2-toolbar-field">
            <label htmlFor="jc2-region-select" className="jc2-toolbar-label">
              {isJa ? '地域' : 'Region'}
            </label>
            <select
              id="jc2-region-select"
              className="jc2-select jc2-select-compact"
              value={activeRegion}
              onChange={(e) => updateResume({ ...doc, region: e.target.value }, false)}
            >
              {JOBS_REGIONS.map((reg) => (
                <option key={reg.id} value={reg.id}>
                  {isJa ? reg.jaLabel : reg.label}
                </option>
              ))}
            </select>
          </div>

          <details className="jc2-popover">
            <summary>{isJa ? '地域ルール' : 'Format rules'}</summary>
            <div className="jc2-popover-card jc2-stack-xs">
              <strong className="jc2-sub-h">{isJa ? guardrail.jaTitle : guardrail.title}</strong>
              <p className="jc2-copy">{isJa ? guardrail.jaBody : guardrail.body}</p>
            </div>
          </details>

          <details className="jc2-popover">
            <summary>{isJa ? '見本・バックアップ' : 'Samples & JSON'}</summary>
            <div className="jc2-popover-card jc2-stack-sm">
              <div className="jc2-field jc2-field-tight">
                <label htmlFor="jc2-starter-select">
                  {isJa ? '職種別スターター見本' : 'Load Starter Example by Profile'}
                </label>
                <div className="jc2-inline-input-row">
                  <select
                    id="jc2-starter-select"
                    className="jc2-select"
                    value={selectedProfile}
                    onChange={(e) => {
                      setSelectedProfile(e.target.value)
                      setConfirmStarter(false)
                    }}
                  >
                    {JOBS_PROFILES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {isJa ? p.jaLabel : p.label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="jc2-btn jc2-btn-sm"
                    onClick={handleLoadStarterClick}
                  >
                    {isJa ? '読込' : 'Load'}
                  </button>
                </div>
              </div>

              <div className="jc2-panel-foot jc2-cluster-sm">
                <button type="button" className="jc2-btn jc2-btn-sm" onClick={handleExportJson}>
                  {isJa ? 'JSON書出' : 'Export JSON'}
                </button>
                <button
                  type="button"
                  className="jc2-btn jc2-btn-sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {isJa ? 'JSON読込' : 'Import JSON'}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleImportJsonFile}
                  className="jc2-sr-only"
                  aria-label={isJa ? 'JSONファイルを選択' : 'Import resume JSON file'}
                />
              </div>
            </div>
          </details>
        </div>

        <div className="jc2-toolbar-group">
          <button
            type="button"
            className={`jc2-btn jc2-btn-sm ${previewMode === 'plain' ? 'is-selected' : ''}`}
            aria-pressed={previewMode === 'plain'}
            onClick={() => setPreviewMode(previewMode === 'plain' ? 'paper' : 'plain')}
          >
            {isJa ? 'テキスト抽出確認' : 'Plain-Text Parsing'}
          </button>
          <button type="button" className="jc2-btn jc2-btn-sm" onClick={handleDownloadLatex}>
            {isJa ? 'LaTeX (.tex) 保存' : 'Download LaTeX (.tex)'}
          </button>
          <button type="button" className="jc2-btn jc2-btn-sm jc2-btn-primary" onClick={handleExportPdf}>
            {isJa ? '無料PDF出力' : 'Export Free PDF'}
          </button>
        </div>
      </section>

      {confirmStarter && (
        <div className="jc2-note-bar jc2-row-between" role="alert">
          <span>
            {isJa
              ? '現在の編集内容をサンプル見本で置き換えますか? (地域設定と用紙サイズは維持されます)'
              : 'Replace your current entries with this starter example? Your paper size and region will stay unchanged.'}
          </span>
          <div className="jc2-cluster-sm">
            <button type="button" className="jc2-btn jc2-btn-primary jc2-btn-sm" onClick={applyStarterProfile}>
              {isJa ? '置き換える' : 'Confirm Load'}
            </button>
            <button type="button" className="jc2-btn jc2-btn-sm" onClick={() => setConfirmStarter(false)}>
              {isJa ? 'キャンセル' : 'Cancel'}
            </button>
          </div>
        </div>
      )}

      {pdfTipVisible && (
        <div className="jc2-note-bar jc2-note-bar-brand jc2-row-between" role="status">
          <span>
            {isJa
              ? '印刷ダイアログで「PDFに保存」を選び、ブラウザのヘッダーとフッターをオフにしてください。'
              : 'In the print dialog, select "Save as PDF" and uncheck Headers & Footers for a clean selectable-text PDF.'}
          </span>
          <button type="button" className="jc2-btn jc2-btn-sm" onClick={() => setPdfTipVisible(false)}>
            {isJa ? '閉じる' : 'Dismiss'}
          </button>
        </div>
      )}

      {statusMessage && (
        <div className="jc2-note-bar jc2-row-between" role="status" aria-live="polite">
          <span>{statusMessage}</span>
          <button type="button" className="jc2-link-btn" onClick={() => setStatusMessage(null)}>
            {isJa ? '閉じる' : 'Dismiss'}
          </button>
        </div>
      )}

      {/* Two-Column Workspace */}
      <div className="jc2-split">
        {/* LEFT COLUMN: Single-Surface Editor */}
        <section className="jc2-panel" aria-label={isJa ? 'レジュメ編集フォーム' : 'Resume editor'}>
          <div
            role="tablist"
            aria-label={isJa ? '編集セクション' : 'Editor sections'}
            className="jc2-tab-strip"
          >
            {EDITOR_TABS.map((tab) => {
              const active = editorTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`jc2-nav-pill ${active ? 'is-active' : ''}`}
                  onClick={() => setEditorTab(tab.id)}
                >
                  {isJa ? tab.jaLabel : tab.label}
                </button>
              )
            })}
          </div>

          {/* TAB 1: Header & Sections */}
          {editorTab === 'header' && (
            <div className="jc2-stack-md">
              <div>
                <div className="jc2-grid-2">
                  <div className="jc2-field">
                    <label htmlFor="jc2-fullName">{isJa ? '氏名 (Full Name)' : 'Full Name'}</label>
                    <input
                      id="jc2-fullName"
                      className="jc2-input"
                      value={header.fullName || ''}
                      onChange={(e) => updateHeader('fullName', e.target.value)}
                      placeholder="Jordan Tanaka"
                    />
                  </div>
                  <div className="jc2-field">
                    <label htmlFor="jc2-headline">{isJa ? '希望職種・見出し (Headline)' : 'Target Headline'}</label>
                    <input
                      id="jc2-headline"
                      className="jc2-input"
                      value={header.headline || ''}
                      onChange={(e) => updateHeader('headline', e.target.value)}
                      placeholder="Operations & Customer Experience Coordinator"
                    />
                  </div>
                  <div className="jc2-field">
                    <label htmlFor="jc2-location">
                      {isJa ? '所在地 (都市・州/国のみ)' : 'Location (City, State/Country)'}
                    </label>
                    <input
                      id="jc2-location"
                      className="jc2-input"
                      value={header.location || ''}
                      onChange={(e) => updateHeader('location', e.target.value)}
                      placeholder="Seattle, WA"
                    />
                    <span className="jc2-field-hint">
                      {isJa
                        ? '番地までの住所は記載せず、都市名と州・国名のみにします。'
                        : 'City and state/country only - omit street address.'}
                    </span>
                  </div>
                  <div className="jc2-field">
                    <label htmlFor="jc2-email">{isJa ? 'メールアドレス' : 'Email'}</label>
                    <input
                      id="jc2-email"
                      type="email"
                      className="jc2-input"
                      value={header.email || ''}
                      onChange={(e) => updateHeader('email', e.target.value)}
                      placeholder="jordan.tanaka@example.com"
                    />
                  </div>
                  <div className="jc2-field">
                    <label htmlFor="jc2-phone">{isJa ? '電話番号' : 'Phone'}</label>
                    <input
                      id="jc2-phone"
                      className="jc2-input"
                      value={header.phone || ''}
                      onChange={(e) => updateHeader('phone', e.target.value)}
                      placeholder="(206) 555-0148"
                    />
                  </div>
                  <div className="jc2-field">
                    <label htmlFor="jc2-links">
                      {isJa ? 'リンク (LinkedIn / GitHub / ORCID)' : 'Links (LinkedIn / GitHub / Portfolio / ORCID)'}
                    </label>
                    <input
                      id="jc2-links"
                      className="jc2-input"
                      value={header.links || ''}
                      onChange={(e) => updateHeader('links', e.target.value)}
                      placeholder="linkedin.com/in/name | github.com/name"
                    />
                  </div>
                </div>

                <div className="jc2-field jc2-field-tight">
                  <label htmlFor="jc2-summary">
                    {isJa ? '職務要約 (Summary)' : 'Positioning Summary'}
                  </label>
                  <textarea
                    id="jc2-summary"
                    className="jc2-textarea"
                    rows={3}
                    value={doc.summary || ''}
                    onChange={(e) => updateResume({ ...doc, summary: e.target.value })}
                    placeholder={
                      isJa
                        ? '2-3行で現在の専門領域・経験年数・実務上の強みを記述します。'
                        : 'A concise 2-3 line factual summary of your background, focus area, and scope.'
                    }
                  />
                  <span className="jc2-field-hint">
                    {isJa
                      ? '学生・新卒は下の表示管理で要約を非表示にし、学歴やプロジェクトを優先する構成も一般的です。'
                      : 'Students and recent graduates often hide Summary below to prioritize Education and Projects.'}
                  </span>
                </div>
              </div>

              <div className="jc2-panel-section jc2-stack-sm">
                <div>
                  <h3 className="jc2-sub-h">
                    {isJa ? 'セクション順序・表示管理' : 'Section Order & Visibility'}
                  </h3>
                  <p className="jc2-copy">
                    {isJa
                      ? '順序や表示の切り替えは紙面・PDF・テキスト・LaTeXすべてに反映されます。'
                      : 'Reordering or hiding sections updates Paper Preview, PDF, Plain Text, and LaTeX together.'}
                  </p>
                </div>

                <div className="jc2-hairline-list">
                  {fullOrder.map((secId, idx) => {
                    const meta = RESUME_SECTION_META[secId]
                    const isVisible = visibleSet.has(secId)
                    const count = sectionEntryCount(doc, secId)
                    return (
                      <div key={secId} className={`jc2-hairline-row ${isVisible ? '' : 'is-muted'}`}>
                        <div className="jc2-cluster">
                          <span className="jc2-lesson-num">{idx + 1}.</span>
                          <strong className="jc2-sub-h">{isJa ? meta.jaTitle : meta.title}</strong>
                          <span className="jc2-meta">
                            {secId === 'summary'
                              ? count > 0
                                ? isJa ? '入力あり' : 'Filled'
                                : isJa ? '未入力' : 'Empty'
                              : isJa
                                ? `${count}件`
                                : `${count} ${count === 1 ? 'item' : 'items'}`}
                          </span>
                        </div>

                        <div className="jc2-cluster-sm">
                          <button
                            type="button"
                            className="jc2-btn jc2-btn-sm"
                            disabled={idx === 0}
                            onClick={() => moveSection(idx, -1)}
                            aria-label={isJa ? `${meta.jaTitle}を上に移動` : `Move ${meta.title} up`}
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            className="jc2-btn jc2-btn-sm"
                            disabled={idx === fullOrder.length - 1}
                            onClick={() => moveSection(idx, 1)}
                            aria-label={isJa ? `${meta.jaTitle}を下に移動` : `Move ${meta.title} down`}
                          >
                            ↓
                          </button>
                          <button
                            type="button"
                            className={`jc2-btn jc2-btn-sm ${isVisible ? 'is-selected' : ''}`}
                            aria-pressed={isVisible}
                            onClick={() => toggleSectionVisibility(secId)}
                          >
                            {isVisible ? (isJa ? '表示中' : 'Visible') : isJa ? '非表示' : 'Hidden'}
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Experience (Flattened Hairline Entries) */}
          {editorTab === 'experience' && (
            <div className="jc2-stack-md">
              <div className="jc2-row-between">
                <div>
                  <h3 className="jc2-sub-h">
                    {isJa ? '職務経歴 (Experience)' : 'Work & Relevant Experience'}
                  </h3>
                  <p className="jc2-copy">
                    {isJa
                      ? '職務・シフト・インターン・現場業務を新しい順に記載します。'
                      : 'List roles, shifts, internships, or operational work in reverse chronological order.'}
                  </p>
                </div>
                <button type="button" className="jc2-btn jc2-btn-primary jc2-btn-sm" onClick={addExperience}>
                  {isJa ? '+ 職歴を追加' : '+ Add Role'}
                </button>
              </div>

              {experienceList.length === 0 ? (
                <p className="jc2-muted-note">
                  {isJa ? 'まだ職歴がありません。「+ 職歴を追加」から始められます。' : 'No roles added yet. Click "+ Add Role" to begin.'}
                </p>
              ) : (
                <div className="jc2-entry-list">
                  {experienceList.map((entry, idx) => {
                    const bullets = Array.isArray(entry.bullets) ? entry.bullets : []
                    const analyses = bullets.map((b) => analyzeBullet(b))
                    const nonEmptyAnalyses = analyses.filter((a) => !a.empty)
                    const strongCount = nonEmptyAnalyses.filter(
                      (a) => a.hasActionStart && a.hasScopeOrContext && !a.clicheMatch && !a.isShort && !a.isLong,
                    ).length
                    const coachOpen = Boolean(openCoachIds[entry.id])
                    const pickerOpen = openStoryPickerFor === entry.id

                    return (
                      <div key={entry.id} className="jc2-entry-item jc2-stack-sm">
                        <div className="jc2-row-between">
                          <strong className="jc2-sub-h">
                            {entry.role || entry.org
                              ? `${idx + 1}. ${entry.role || (isJa ? '役職未入力' : 'Untitled Role')}${entry.org ? ` · ${entry.org}` : ''}`
                              : `${isJa ? '職歴' : 'Role'} #${idx + 1}`}
                          </strong>
                          <button
                            type="button"
                            className="jc2-btn jc2-btn-sm"
                            onClick={() => removeExperience(entry.id)}
                            aria-label={isJa ? `職歴${idx + 1}を削除` : `Remove role ${idx + 1}`}
                          >
                            {isJa ? '削除' : 'Remove'}
                          </button>
                        </div>

                        <div className="jc2-grid-2">
                          <div className="jc2-field">
                            <label htmlFor={`exp-role-${entry.id}`}>{isJa ? '職種・役職' : 'Role / Title'}</label>
                            <input
                              id={`exp-role-${entry.id}`}
                              className="jc2-input"
                              value={entry.role || ''}
                              onChange={(e) => updateExperienceField(entry.id, 'role', e.target.value)}
                              placeholder="Operations Coordinator"
                            />
                          </div>
                          <div className="jc2-field">
                            <label htmlFor={`exp-org-${entry.id}`}>{isJa ? '企業・組織名' : 'Organization'}</label>
                            <input
                              id={`exp-org-${entry.id}`}
                              className="jc2-input"
                              value={entry.org || ''}
                              onChange={(e) => updateExperienceField(entry.id, 'org', e.target.value)}
                              placeholder="Cedarbrook Health Supply"
                            />
                          </div>
                          <div className="jc2-field">
                            <label htmlFor={`exp-loc-${entry.id}`}>{isJa ? '勤務地' : 'Location'}</label>
                            <input
                              id={`exp-loc-${entry.id}`}
                              className="jc2-input"
                              value={entry.location || ''}
                              onChange={(e) => updateExperienceField(entry.id, 'location', e.target.value)}
                              placeholder="Seattle, WA"
                            />
                          </div>
                          <div className="jc2-field">
                            <label htmlFor={`exp-dates-${entry.id}`}>{isJa ? '期間' : 'Dates'}</label>
                            <input
                              id={`exp-dates-${entry.id}`}
                              className="jc2-input"
                              value={entry.dates || ''}
                              onChange={(e) => updateExperienceField(entry.id, 'dates', e.target.value)}
                              placeholder="Apr 2023 - Present"
                            />
                          </div>
                        </div>

                        <div className="jc2-stack-xs">
                          <div className="jc2-row-between">
                            <span className="jc2-toolbar-label">
                              {isJa ? '実績箇条書き (Bullets)' : 'Accomplishment Bullets'}
                            </span>
                            <div className="jc2-cluster-sm">
                              <button
                                type="button"
                                className={`jc2-btn jc2-btn-sm ${coachOpen ? 'is-selected' : ''}`}
                                onClick={() =>
                                  setOpenCoachIds((prev) => ({ ...prev, [entry.id]: !prev[entry.id] }))
                                }
                                aria-expanded={coachOpen}
                              >
                                {isJa
                                  ? `動詞・具体性チェック (${strongCount}/${nonEmptyAnalyses.length})`
                                  : `Bullet Check (${strongCount}/${nonEmptyAnalyses.length})`}
                              </button>
                              <button
                                type="button"
                                className={`jc2-btn jc2-btn-sm ${pickerOpen ? 'is-selected' : ''}`}
                                onClick={() => setOpenStoryPickerFor(pickerOpen ? null : entry.id)}
                                aria-expanded={pickerOpen}
                              >
                                {isJa ? 'ストーリーバンクから引用' : 'From Story Bank'}
                              </button>
                            </div>
                          </div>

                          {pickerOpen && (
                            <div className="jc2-inline-drawer jc2-stack-sm">
                              <strong className="jc2-sub-h">
                                {isJa
                                  ? 'ストーリーバンクから箇条書きを作成 (行動 + 結果)'
                                  : 'Insert Editable Bullet from Story Bank'}
                              </strong>
                              {stories.length === 0 ? (
                                <p className="jc2-copy">
                                  {isJa
                                    ? 'まだストーリーが保存されていません。ストーリーバンクから追加できます。'
                                    : 'No stories saved yet. Add stories in Story Bank to insert them here.'}
                                </p>
                              ) : (
                                <div className="jc2-hairline-list">
                                  {stories.map((story) => {
                                    const draftBullet = buildBulletFromStory(story)
                                    return (
                                      <div key={story.id} className="jc2-hairline-row">
                                        <div className="jc2-stack-xs">
                                          <strong className="jc2-sub-h">{story.title}</strong>
                                          <p className="jc2-copy">{draftBullet}</p>
                                        </div>
                                        <button
                                          type="button"
                                          className="jc2-btn jc2-btn-primary jc2-btn-sm"
                                          onClick={() => {
                                            addExperienceBullet(entry.id, draftBullet)
                                            setOpenStoryPickerFor(null)
                                            flashStatus(
                                              isJa
                                                ? 'ストーリーから箇条書きを追加しました。'
                                                : 'Inserted draft bullet from Story Bank.',
                                            )
                                          }}
                                        >
                                          {isJa ? '挿入' : 'Insert'}
                                        </button>
                                      </div>
                                    )
                                  })}
                                </div>
                              )}
                            </div>
                          )}

                          {coachOpen && (
                            <div className="jc2-inline-drawer jc2-stack-xs">
                              <strong className="jc2-sub-h">
                                {isJa ? '箇条書きチェック' : 'Bullet Clarity Check'}
                              </strong>
                              <p className="jc2-muted-note">
                                {isJa
                                  ? '具体的な動作動詞で始まり、対象範囲・ツール・頻度・結果のいずれかが確認できるかを点検します。'
                                  : 'Checks whether each bullet leads with a concrete action verb and includes verifiable scope, tools, frequency, or outcome.'}
                              </p>
                              {nonEmptyAnalyses.length === 0 ? (
                                <p className="jc2-copy">
                                  {isJa ? '箇条書きを入力すると確認メモが表示されます。' : 'Type a bullet below to inspect clarity cues.'}
                                </p>
                              ) : (
                                analyses.map((a, bIdx) => {
                                  if (a.empty) return null
                                  const notes = []
                                  if (a.hasFirstPerson) {
                                    notes.push(
                                      isJa
                                        ? '一人称 ("I / My") を省き、動詞から始めましょう。'
                                        : 'Drop first-person pronoun ("I / My") and start directly with the verb.',
                                    )
                                  } else if (a.hasWeakOpener) {
                                    notes.push(
                                      isJa
                                        ? '「Responsible for...」ではなく、実際に行った動作動詞から始めましょう。'
                                        : 'Replace passive duty phrasing with the concrete verb describing what you did.',
                                    )
                                  } else if (!a.hasActionStart) {
                                    notes.push(
                                      isJa
                                        ? '文頭を具体的な動作動詞 (Built, Managed, Coordinated等) にすると明確になります。'
                                        : 'Start with a direct action verb (e.g., Coordinated, Built, Balanced, Resolved).',
                                    )
                                  }
                                  if (!a.hasScopeOrContext) {
                                    notes.push(
                                      isJa
                                        ? '対象人数・使用ツール・頻度・防げた問題などを1つ添えましょう。'
                                        : 'Add verifiable scope or context (team size, tool, cadence, or problem prevented).',
                                    )
                                  }
                                  if (a.clicheMatch) {
                                    notes.push(
                                      isJa
                                        ? `抽象語 ("${a.clicheMatch}") は具体的な行動に言い換えましょう。`
                                        : `Replace buzzword "${a.clicheMatch}" with observable work.`,
                                    )
                                  }
                                  if (a.isShort) {
                                    notes.push(
                                      isJa
                                        ? `短め (${a.wordCount}語) です。背景や結果を少し補えます。`
                                        : `Short (${a.wordCount} words) - add brief context or outcome.`,
                                    )
                                  } else if (a.isLong) {
                                    notes.push(
                                      isJa
                                        ? `長め (${a.wordCount}語) です。簡潔に削るか2行に分けましょう。`
                                        : `Dense (${a.wordCount} words) - tighten or split into two bullets.`,
                                    )
                                  }
                                  const isSolid = notes.length === 0
                                  return (
                                    <div key={bIdx} className={`jc2-bullet-cue ${isSolid ? 'is-solid' : ''}`}>
                                      <strong>{isJa ? `#${bIdx + 1}: ` : `#${bIdx + 1}: `}</strong>
                                      {isSolid
                                        ? isJa
                                          ? '具体的な動詞と検証可能な文脈が揃っています。'
                                          : 'Clear action verb and verifiable scope.'
                                        : notes.join(' ')}
                                    </div>
                                  )
                                })
                              )}
                            </div>
                          )}

                          <div className="jc2-stack-sm">
                            {bullets.map((bullet, bIdx) => (
                              <div key={bIdx} className="jc2-inline-input-row">
                                <textarea
                                  className="jc2-textarea"
                                  rows={2}
                                  value={bullet}
                                  onChange={(e) => updateExperienceBullet(entry.id, bIdx, e.target.value)}
                                  aria-label={isJa ? `箇条書き ${bIdx + 1}` : `Bullet ${bIdx + 1}`}
                                  placeholder={
                                    isJa
                                      ? '動詞 + 具体的な対象/ツール + 確認できる結果や状況'
                                      : 'Action verb + concrete scope or tool + verifiable result'
                                  }
                                />
                                <button
                                  type="button"
                                  className="jc2-btn jc2-btn-sm"
                                  onClick={() => removeExperienceBullet(entry.id, bIdx)}
                                  aria-label={isJa ? `箇条書き ${bIdx + 1} を削除` : `Remove bullet ${bIdx + 1}`}
                                >
                                  {isJa ? '削除' : 'Del'}
                                </button>
                              </div>
                            ))}
                          </div>

                          <div>
                            <button
                              type="button"
                              className="jc2-btn jc2-btn-sm"
                              onClick={() => addExperienceBullet(entry.id)}
                            >
                              {isJa ? '+ 箇条書きを追加' : '+ Add Bullet'}
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Education & Projects */}
          {editorTab === 'education-projects' && (
            <div className="jc2-stack-md">
              <div className="jc2-stack-sm">
                <div className="jc2-row-between">
                  <h3 className="jc2-sub-h">{isJa ? '学歴 (Education)' : 'Education'}</h3>
                  <button type="button" className="jc2-btn jc2-btn-primary jc2-btn-sm" onClick={addEducation}>
                    {isJa ? '+ 学歴を追加' : '+ Add Education'}
                  </button>
                </div>

                {educationList.length === 0 ? (
                  <p className="jc2-muted-note">{isJa ? '学歴エントリがありません。' : 'No education entries yet.'}</p>
                ) : (
                  <div className="jc2-entry-list">
                    {educationList.map((edu, idx) => (
                      <div key={edu.id} className="jc2-entry-item jc2-stack-xs">
                        <div className="jc2-row-between">
                          <strong className="jc2-sub-h">
                            {edu.school || `${isJa ? '学歴' : 'Education'} #${idx + 1}`}
                          </strong>
                          <button type="button" className="jc2-btn jc2-btn-sm" onClick={() => removeEducation(edu.id)}>
                            {isJa ? '削除' : 'Remove'}
                          </button>
                        </div>
                        <div className="jc2-grid-2">
                          <div className="jc2-field">
                            <label htmlFor={`edu-school-${edu.id}`}>{isJa ? '学校・大学名' : 'School / Institution'}</label>
                            <input
                              id={`edu-school-${edu.id}`}
                              className="jc2-input"
                              value={edu.school || ''}
                              onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                              placeholder="University of Washington"
                            />
                          </div>
                          <div className="jc2-field">
                            <label htmlFor={`edu-degree-${edu.id}`}>{isJa ? '学位・専攻' : 'Degree / Program'}</label>
                            <input
                              id={`edu-degree-${edu.id}`}
                              className="jc2-input"
                              value={edu.degree || ''}
                              onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                              placeholder="B.A. in Business & Communication"
                            />
                          </div>
                          <div className="jc2-field">
                            <label htmlFor={`edu-loc-${edu.id}`}>{isJa ? '所在地' : 'Location'}</label>
                            <input
                              id={`edu-loc-${edu.id}`}
                              className="jc2-input"
                              value={edu.location || ''}
                              onChange={(e) => updateEducation(edu.id, 'location', e.target.value)}
                              placeholder="Seattle, WA"
                            />
                          </div>
                          <div className="jc2-field">
                            <label htmlFor={`edu-dates-${edu.id}`}>{isJa ? '卒業時期・予定' : 'Graduation / Dates'}</label>
                            <input
                              id={`edu-dates-${edu.id}`}
                              className="jc2-input"
                              value={edu.dates || ''}
                              onChange={(e) => updateEducation(edu.id, 'dates', e.target.value)}
                              placeholder="Jun 2022"
                            />
                          </div>
                        </div>
                        <div className="jc2-field jc2-field-tight">
                          <label htmlFor={`edu-details-${edu.id}`}>
                            {isJa ? '補足 (関連履修・指導教員・受賞など)' : 'Details (Coursework, Advisor, Honors - optional)'}
                          </label>
                          <input
                            id={`edu-details-${edu.id}`}
                            className="jc2-input"
                            value={edu.details || ''}
                            onChange={(e) => updateEducation(edu.id, 'details', e.target.value)}
                            placeholder="Relevant coursework: Operations Management, Data Analysis"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="jc2-panel-section jc2-stack-sm">
                <div className="jc2-row-between">
                  <h3 className="jc2-sub-h">{isJa ? 'プロジェクト (Projects)' : 'Projects'}</h3>
                  <button type="button" className="jc2-btn jc2-btn-primary jc2-btn-sm" onClick={addProject}>
                    {isJa ? '+ プロジェクトを追加' : '+ Add Project'}
                  </button>
                </div>

                {projectsList.length === 0 ? (
                  <p className="jc2-muted-note">{isJa ? 'プロジェクトエントリがありません。' : 'No projects added yet.'}</p>
                ) : (
                  <div className="jc2-entry-list">
                    {projectsList.map((proj, idx) => (
                      <div key={proj.id} className="jc2-entry-item jc2-stack-xs">
                        <div className="jc2-row-between">
                          <strong className="jc2-sub-h">
                            {proj.name || `${isJa ? 'プロジェクト' : 'Project'} #${idx + 1}`}
                          </strong>
                          <button type="button" className="jc2-btn jc2-btn-sm" onClick={() => removeProject(proj.id)}>
                            {isJa ? '削除' : 'Remove'}
                          </button>
                        </div>
                        <div className="jc2-grid-3">
                          <div className="jc2-field">
                            <label htmlFor={`proj-name-${proj.id}`}>{isJa ? 'プロジェクト名' : 'Project Name'}</label>
                            <input
                              id={`proj-name-${proj.id}`}
                              className="jc2-input"
                              value={proj.name || ''}
                              onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                              placeholder="Regional Inventory Handoff Guide"
                            />
                          </div>
                          <div className="jc2-field">
                            <label htmlFor={`proj-stack-${proj.id}`}>{isJa ? '使用技術・ツール' : 'Tools / Stack'}</label>
                            <input
                              id={`proj-stack-${proj.id}`}
                              className="jc2-input"
                              value={proj.stack || ''}
                              onChange={(e) => updateProject(proj.id, 'stack', e.target.value)}
                              placeholder="Excel Power Query, SOP Documentation"
                            />
                          </div>
                          <div className="jc2-field">
                            <label htmlFor={`proj-dates-${proj.id}`}>{isJa ? '時期' : 'Dates'}</label>
                            <input
                              id={`proj-dates-${proj.id}`}
                              className="jc2-input"
                              value={proj.dates || ''}
                              onChange={(e) => updateProject(proj.id, 'dates', e.target.value)}
                              placeholder="2025"
                            />
                          </div>
                        </div>

                        <div className="jc2-stack-sm">
                          {(proj.bullets || []).map((b, bIdx) => (
                            <div key={bIdx} className="jc2-inline-input-row">
                              <textarea
                                className="jc2-textarea"
                                rows={2}
                                value={b}
                                onChange={(e) => updateProjectBullet(proj.id, bIdx, e.target.value)}
                                aria-label={isJa ? `プロジェクト箇条書き ${bIdx + 1}` : `Project bullet ${bIdx + 1}`}
                                placeholder={
                                  isJa
                                    ? '何を作り、どう検証し、誰の役に立ったかを記述します。'
                                    : 'Describe what you built, how you tested it, and what problem it solved.'
                                }
                              />
                              <button
                                type="button"
                                className="jc2-btn jc2-btn-sm"
                                onClick={() => removeProjectBullet(proj.id, bIdx)}
                              >
                                {isJa ? '削除' : 'Del'}
                              </button>
                            </div>
                          ))}
                        </div>
                        <div>
                          <button
                            type="button"
                            className="jc2-btn jc2-btn-sm"
                            onClick={() => addProjectBullet(proj.id)}
                          >
                            {isJa ? '+ 箇条書きを追加' : '+ Add Bullet'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: Skills & Credentials */}
          {editorTab === 'skills-certs' && (
            <div className="jc2-stack-md">
              <div className="jc2-stack-sm">
                <div className="jc2-row-between">
                  <div>
                    <h3 className="jc2-sub-h">
                      {isJa ? 'スキル・語学 (Skills & Languages)' : 'Skills & Languages'}
                    </h3>
                    <p className="jc2-copy">
                      {isJa
                        ? '2-4分類に整理し、主観的な星評価やパーセント表記は避けます。'
                        : 'Group into 2-4 scannable categories without subjective star bars.'}
                    </p>
                  </div>
                  <button type="button" className="jc2-btn jc2-btn-primary jc2-btn-sm" onClick={addSkill}>
                    {isJa ? '+ 分類を追加' : '+ Add Skill Row'}
                  </button>
                </div>

                <div className="jc2-entry-list">
                  {skillsList.map((sk) => (
                    <div key={sk.id} className="jc2-entry-item">
                      <div className="jc2-grid-2 jc2-grid-end">
                        <div className="jc2-field jc2-field-tight">
                          <label htmlFor={`sk-cat-${sk.id}`}>{isJa ? 'カテゴリ' : 'Category'}</label>
                          <input
                            id={`sk-cat-${sk.id}`}
                            className="jc2-input"
                            value={sk.category || ''}
                            onChange={(e) => updateSkill(sk.id, 'category', e.target.value)}
                            placeholder="Operations & Tools"
                          />
                        </div>
                        <div className="jc2-field jc2-field-tight">
                          <label htmlFor={`sk-items-${sk.id}`}>{isJa ? 'スキル一覧' : 'Items'}</label>
                          <div className="jc2-inline-input-row">
                            <input
                              id={`sk-items-${sk.id}`}
                              className="jc2-input"
                              value={sk.items || ''}
                              onChange={(e) => updateSkill(sk.id, 'items', e.target.value)}
                              placeholder="Excel (PivotTables, XLOOKUP), Zendesk, Asana"
                            />
                            <button
                              type="button"
                              className="jc2-btn jc2-btn-sm"
                              onClick={() => removeSkill(sk.id)}
                            >
                              {isJa ? '削除' : 'Del'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="jc2-panel-section jc2-stack-sm">
                <div className="jc2-row-between">
                  <h3 className="jc2-sub-h">
                    {isJa ? '資格・免許 (Licenses & Certifications)' : 'Licenses & Certifications'}
                  </h3>
                  <button type="button" className="jc2-btn jc2-btn-primary jc2-btn-sm" onClick={addCertification}>
                    {isJa ? '+ 資格を追加' : '+ Add Certification'}
                  </button>
                </div>

                {certificationsList.length === 0 ? (
                  <p className="jc2-muted-note">
                    {isJa ? '資格・免許は未登録です。' : 'No licenses or certifications listed yet.'}
                  </p>
                ) : (
                  <div className="jc2-entry-list">
                    {certificationsList.map((cert) => (
                      <div key={cert.id} className="jc2-entry-item">
                        <div className="jc2-grid-3 jc2-grid-end">
                          <div className="jc2-field jc2-field-tight">
                            <label htmlFor={`cert-name-${cert.id}`}>{isJa ? '資格・免許名' : 'Credential Name'}</label>
                            <input
                              id={`cert-name-${cert.id}`}
                              className="jc2-input"
                              value={cert.name || ''}
                              onChange={(e) => updateCertification(cert.id, 'name', e.target.value)}
                              placeholder="ServSafe Food Handler"
                            />
                          </div>
                          <div className="jc2-field jc2-field-tight">
                            <label htmlFor={`cert-issuer-${cert.id}`}>{isJa ? '発行機関' : 'Issuer'}</label>
                            <input
                              id={`cert-issuer-${cert.id}`}
                              className="jc2-input"
                              value={cert.issuer || ''}
                              onChange={(e) => updateCertification(cert.id, 'issuer', e.target.value)}
                              placeholder="National Restaurant Association"
                            />
                          </div>
                          <div className="jc2-field jc2-field-tight">
                            <label htmlFor={`cert-date-${cert.id}`}>{isJa ? '取得年・有効期間' : 'Date'}</label>
                            <div className="jc2-inline-input-row">
                              <input
                                id={`cert-date-${cert.id}`}
                                className="jc2-input"
                                value={cert.date || ''}
                                onChange={(e) => updateCertification(cert.id, 'date', e.target.value)}
                                placeholder="2025"
                              />
                              <button
                                type="button"
                                className="jc2-btn jc2-btn-sm"
                                onClick={() => removeCertification(cert.id)}
                              >
                                {isJa ? '削除' : 'Del'}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: Academic CV */}
          {editorTab === 'academic' && (
            <div className="jc2-stack-md">
              {hiddenAcademicSections.length > 0 && (
                <div className="jc2-note-bar jc2-note-bar-brand jc2-row-between">
                  <span>
                    {isJa
                      ? '論文・研究費・教育歴セクションは現在非表示です。'
                      : 'Publications, Grants, and Teaching are currently hidden on your document.'}
                  </span>
                  <button
                    type="button"
                    className="jc2-btn jc2-btn-primary jc2-btn-sm"
                    onClick={revealAcademicSections}
                  >
                    {isJa ? 'ドキュメントに表示する' : 'Show on Document'}
                  </button>
                </div>
              )}

              <div className="jc2-stack-sm">
                <div className="jc2-row-between">
                  <h3 className="jc2-sub-h">{isJa ? '論文・出版物 (Publications)' : 'Publications'}</h3>
                  <button type="button" className="jc2-btn jc2-btn-primary jc2-btn-sm" onClick={addPublication}>
                    {isJa ? '+ 論文を追加' : '+ Add Publication'}
                  </button>
                </div>
                {publicationsList.length === 0 ? (
                  <p className="jc2-muted-note">{isJa ? 'まだ論文が登録されていません。' : 'No publications added yet.'}</p>
                ) : (
                  <div className="jc2-stack-sm">
                    {publicationsList.map((pub, idx) => (
                      <div key={pub.id} className="jc2-inline-input-row">
                        <textarea
                          className="jc2-textarea"
                          rows={2}
                          value={pub.citation || ''}
                          onChange={(e) => updatePublication(pub.id, e.target.value)}
                          aria-label={isJa ? `論文引用 ${idx + 1}` : `Publication citation ${idx + 1}`}
                          placeholder="Author, A., & Author, B. (2025). Title of paper. Journal Name, 12(3), 45-60."
                        />
                        <button
                          type="button"
                          className="jc2-btn jc2-btn-sm"
                          onClick={() => removePublication(pub.id)}
                        >
                          {isJa ? '削除' : 'Del'}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="jc2-panel-section jc2-stack-sm">
                <div className="jc2-row-between">
                  <h3 className="jc2-sub-h">
                    {isJa ? '研究費・奨学金・受賞 (Grants & Awards)' : 'Grants, Fellowships & Awards'}
                  </h3>
                  <button type="button" className="jc2-btn jc2-btn-primary jc2-btn-sm" onClick={addGrant}>
                    {isJa ? '+ 研究費・受賞を追加' : '+ Add Grant / Award'}
                  </button>
                </div>
                {grantsList.length === 0 ? (
                  <p className="jc2-muted-note">{isJa ? '研究費・受賞は未登録です。' : 'No grants or fellowships added yet.'}</p>
                ) : (
                  <div className="jc2-entry-list">
                    {grantsList.map((gr) => (
                      <div key={gr.id} className="jc2-entry-item">
                        <div className="jc2-grid-3 jc2-grid-end">
                          <div className="jc2-field jc2-field-tight">
                            <label htmlFor={`gr-title-${gr.id}`}>{isJa ? '名称' : 'Title'}</label>
                            <input
                              id={`gr-title-${gr.id}`}
                              className="jc2-input"
                              value={gr.title || ''}
                              onChange={(e) => updateGrant(gr.id, 'title', e.target.value)}
                              placeholder="Graduate Research Fellowship"
                            />
                          </div>
                          <div className="jc2-field jc2-field-tight">
                            <label htmlFor={`gr-org-${gr.id}`}>{isJa ? '授与機関' : 'Organization'}</label>
                            <input
                              id={`gr-org-${gr.id}`}
                              className="jc2-input"
                              value={gr.org || ''}
                              onChange={(e) => updateGrant(gr.id, 'org', e.target.value)}
                              placeholder="National Science Foundation"
                            />
                          </div>
                          <div className="jc2-field jc2-field-tight">
                            <label htmlFor={`gr-dates-${gr.id}`}>{isJa ? '期間・年' : 'Dates'}</label>
                            <div className="jc2-inline-input-row">
                              <input
                                id={`gr-dates-${gr.id}`}
                                className="jc2-input"
                                value={gr.dates || ''}
                                onChange={(e) => updateGrant(gr.id, 'dates', e.target.value)}
                                placeholder="2024 - 2027"
                              />
                              <button
                                type="button"
                                className="jc2-btn jc2-btn-sm"
                                onClick={() => removeGrant(gr.id)}
                              >
                                {isJa ? '削除' : 'Del'}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="jc2-panel-section jc2-stack-sm">
                <div className="jc2-row-between">
                  <h3 className="jc2-sub-h">
                    {isJa ? '教育・指導歴 (Teaching & Mentoring)' : 'Teaching & Mentoring'}
                  </h3>
                  <button type="button" className="jc2-btn jc2-btn-primary jc2-btn-sm" onClick={addTeaching}>
                    {isJa ? '+ 教育歴を追加' : '+ Add Teaching Role'}
                  </button>
                </div>
                {teachingList.length === 0 ? (
                  <p className="jc2-muted-note">{isJa ? '教育・指導歴は未登録です。' : 'No teaching roles added yet.'}</p>
                ) : (
                  <div className="jc2-entry-list">
                    {teachingList.map((tch) => (
                      <div key={tch.id} className="jc2-entry-item jc2-stack-xs">
                        <div className="jc2-grid-3">
                          <div className="jc2-field">
                            <label htmlFor={`tch-role-${tch.id}`}>{isJa ? '担当・科目' : 'Role / Course'}</label>
                            <input
                              id={`tch-role-${tch.id}`}
                              className="jc2-input"
                              value={tch.role || ''}
                              onChange={(e) => updateTeaching(tch.id, 'role', e.target.value)}
                              placeholder="Graduate Teaching Assistant, BIOST 511"
                            />
                          </div>
                          <div className="jc2-field">
                            <label htmlFor={`tch-org-${tch.id}`}>{isJa ? '大学・機関' : 'Institution'}</label>
                            <input
                              id={`tch-org-${tch.id}`}
                              className="jc2-input"
                              value={tch.org || ''}
                              onChange={(e) => updateTeaching(tch.id, 'org', e.target.value)}
                              placeholder="University of Washington"
                            />
                          </div>
                          <div className="jc2-field">
                            <label htmlFor={`tch-dates-${tch.id}`}>{isJa ? '期間' : 'Dates'}</label>
                            <input
                              id={`tch-dates-${tch.id}`}
                              className="jc2-input"
                              value={tch.dates || ''}
                              onChange={(e) => updateTeaching(tch.id, 'dates', e.target.value)}
                              placeholder="Fall 2024 - Spring 2025"
                            />
                          </div>
                        </div>
                        <div className="jc2-inline-input-row">
                          <textarea
                            className="jc2-textarea"
                            rows={2}
                            value={tch.details || ''}
                            onChange={(e) => updateTeaching(tch.id, 'details', e.target.value)}
                            aria-label={isJa ? '教育歴の詳細' : 'Teaching details'}
                            placeholder="Led weekly R lab sections for 35 graduate students..."
                          />
                          <button
                            type="button"
                            className="jc2-btn jc2-btn-sm"
                            onClick={() => removeTeaching(tch.id)}
                          >
                            {isJa ? '削除' : 'Del'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* RIGHT COLUMN: Sticky Preview Stage */}
        <aside className="jc2-paper-stage jc2-stack-sm" aria-label={isJa ? 'リアルタイムプレビュー' : 'Live document preview'}>
          <div className="jc2-row-between">
            <div className="jc2-segmented" role="tablist" aria-label={isJa ? 'プレビュー形式' : 'Preview mode'}>
              <button
                type="button"
                role="tab"
                aria-selected={previewMode === 'paper'}
                className={previewMode === 'paper' ? 'is-active' : ''}
                onClick={() => setPreviewMode('paper')}
              >
                {isJa ? '紙面' : 'Paper'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={previewMode === 'plain'}
                className={previewMode === 'plain' ? 'is-active' : ''}
                onClick={() => setPreviewMode('plain')}
              >
                {isJa ? 'テキスト抽出' : 'Plain-Text Parsing'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={previewMode === 'latex'}
                className={previewMode === 'latex' ? 'is-active' : ''}
                onClick={() => setPreviewMode('latex')}
              >
                LaTeX
              </button>
            </div>

            <div className="jc2-cluster-sm">
              <span className="jc2-meta">{densityText}</span>
              <button type="button" className="jc2-btn jc2-btn-sm" onClick={handleCopyPlainText}>
                {isJa ? 'テキストをコピー' : 'Copy Text'}
              </button>
            </div>
          </div>

          {previewMode === 'paper' && (
            <div className={`jc2-sheet tpl-${activeTemplate}`}>
              <header className="jc2-sheet-header">
                <h2 className="jc2-sheet-name">{header.fullName || 'Your Name'}</h2>
                {header.headline && <p className="jc2-sheet-headline">{header.headline}</p>}
                {contactParts.length > 0 && (
                  <p className="jc2-sheet-contact">{contactParts.join(' · ')}</p>
                )}
              </header>

              {visibleSections.length === 0 ? (
                <p className="jc2-sheet-empty">
                  {isJa
                    ? 'すべてのセクションが非表示です。「基本情報・構成」タブでオンにしてください。'
                    : 'All sections are hidden. Enable sections under Header & Sections.'}
                </p>
              ) : (
                visibleSections.map((secId) => renderPaperSection(secId))
              )}
            </div>
          )}

          {previewMode === 'plain' && (
            <div className="jc2-stack-xs">
              <p className="jc2-muted-note">
                {isJa
                  ? '応募データベースが単一カラム書類を上から下へ読み取る際の直線的なテキスト順序です。'
                  : 'Top-to-bottom linear text order extracted by standard applicant databases.'}
              </p>
              <pre className="jc2-pre">{plainText}</pre>
            </div>
          )}

          {previewMode === 'latex' && (
            <div className="jc2-stack-xs">
              <p className="jc2-muted-note">
                {isJa
                  ? 'pdflatex や Overleaf でそのままコンパイル可能な単一カラム LaTeX ソースです。'
                  : 'Compilable single-column LaTeX source with Unicode ligature mapping for pdflatex or Overleaf.'}
              </p>
              <pre className="jc2-pre">{latexSource}</pre>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
