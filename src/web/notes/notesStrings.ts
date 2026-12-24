import type { NoteColor } from './notesModel'

export type NotesLang = 'en' | 'ja' | 'ko' | 'ne' | 'zh'

const LANGS: readonly NotesLang[] = ['en', 'ja', 'ko', 'ne', 'zh'] as const
const INTL_LOCALES: Record<NotesLang, string> = {
  en: 'en',
  ja: 'ja-JP',
  ko: 'ko-KR',
  ne: 'ne-NP',
  zh: 'zh-CN',
}

const ROWS = {
  myNotes: ['My Notes', 'マイノート', '내 노트', 'मेरा नोटहरू', '我的笔记'],
  floatingNotepad: ['Floating notepad', 'フローティングメモ', '플로팅 메모장', 'फ्लोटिङ नोटप्याड', '悬浮便签'],
  showWidget: ['Show floating notepad', 'メモ帳ウィジェットを表示', '플로팅 메모장 표시', 'फ्लोटिङ नोटप्याड देखाउनुहोस्', '显示悬浮便签'],
  settingsHint: [
    'Drag anywhere while studying. Notes auto-save to My Notes.',
    '学習中に好きな場所へドラッグ可能。書いたメモはマイノートに自動保存されます。',
    '학습 중 화면 어디든 끌어다 놓을 수 있어요. 메모는 내 노트에 자동 저장돼요.',
    'पढ्दा स्क्रिनको जहाँसुकै सार्नुहोस्। नोटहरू स्वतः मेरा नोटहरूमा सुरक्षित हुन्छन्।',
    '学习时可拖到屏幕任意位置，内容会自动保存到“我的笔记”。',
  ],
  untitled: ['Untitled', '無題', '제목 없음', 'शीर्षकविहीन', '无标题'],
  titlePlaceholder: ['Title', 'タイトル', '제목', 'शीर्षक', '标题'],
  bodyPlaceholder: ['Take a note...', 'メモを書く...', '메모를 작성하세요...', 'नोट लेख्नुहोस्...', '记一条笔记...'],
  searchPlaceholder: ['Search notes', 'ノートを検索', '노트 검색', 'नोट खोज्नुहोस्', '搜索笔记'],
  newNote: ['New note', '新しいノート', '새 노트', 'नयाँ नोट', '新建笔记'],
  allNotes: ['Open My Notes', 'マイノートを開く', '내 노트 열기', 'मेरा नोटहरू खोल्नुहोस्', '打开我的笔记'],
  recentNotes: ['Your notes', 'ノート一覧', '저장된 노트', 'तपाईंका नोटहरू', '已有笔记'],
  backToEditor: ['Back to note', '編集に戻る', '노트로 돌아가기', 'नोटमा फर्कनुहोस्', '返回编辑'],
  done: ['Done', '完了', '완료', 'सम्पन्न', '完成'],
  saved: ['Saved', '保存済み', '저장됨', 'सुरक्षित भयो', '已保存'],
  savedUntitled: ['Saved as Untitled', '無題として保存済み', '제목 없음으로 저장됨', 'शीर्षकविहीनको रूपमा सुरक्षित', '已保存为无标题'],
  saving: ['Saving...', '保存中...', '저장 중...', 'सुरक्षित हुँदै...', '保存中...'],
  openWidget: ['Open floating notepad', 'メモ帳を開く', '메모장 열기', 'नोटप्याड खोल्नुहोस्', '展开悬浮便签'],
  moveWidget: ['Drag or use arrow keys to move notepad', 'ドラッグまたは矢印キーで移動', '드래그하거나 방향키로 이동', 'तान्दै वा तीर कुञ्जीले सार्नुहोस्', '拖动或按方向键移动便签'],
  minimize: ['Minimize notepad', '最小化', '최소화', 'सानो बनाउनुहोस्', '收起便签'],
  hideWidget: ['Hide notepad', '非表示にする', '메모장 숨기기', 'नोटप्याड लुकाउनुहोस्', '隐藏便签'],
  pin: ['Pin note', 'ピン留め', '고정', 'पिन गर्नुहोस्', '置顶笔记'],
  unpin: ['Unpin note', 'ピン留めを解除', '고정 해제', 'पिन हटाउनुहोस्', '取消置顶'],
  pinnedSection: ['Pinned', 'ピン留め済み', '고정됨', 'पिन गरिएका', '已置顶'],
  othersSection: ['Others', 'その他', '기타', 'अन्य', '其他'],
  deleteNote: ['Delete note', '削除', '삭제', 'मेटाउनुहोस्', '删除笔记'],
  deletedToast: ['Note deleted.', 'ノートを削除しました。', '노트를 삭제했어요.', 'नोट मेटियो।', '笔记已删除。'],
  undo: ['Undo', '元に戻す', '실행 취소', 'पूर्ववत गर्नुहोस्', '撤销'],
  copy: ['Copy text', 'コピー', '복사', 'कपी गर्नुहोस्', '复制内容'],
  copied: ['Copied', 'コピー済み', '복사됨', 'कपी भयो', '已复制'],
  colorLabel: ['Note tint', '色を変える', '메모 색상', 'नोटको रङ', '笔记底色'],
  openInWidget: ['Edit in floating notepad', 'ウィジェットで開く', '플로팅 메모장에서 열기', 'फ्लोटिङ नोटप्याडमा खोल्नुहोस्', '在悬浮便签中打开'],
  close: ['Close', '閉じる', '닫기', 'बन्द गर्नुहोस्', '关闭'],
  emptyTitle: ['No notes yet', 'まだノートがありません', '아직 노트가 없어요', 'अहिलेसम्म कुनै नोट छैन', '还没有笔记'],
  emptyBody: [
    'Jot down phrases, grammar points, or questions as you study. Everything auto-saves here.',
    '学習中に気づいた表現や文法メモをいつでも書き留められます。すべてここに自動保存されます。',
    '공부하다 떠오른 표현이나 문법 메모를 자유롭게 적어 두세요. 모든 내용이 이곳에 자동 저장돼요.',
    'पढ्दै गर्दा वाक्यांश, व्याकरण वा प्रश्नहरू टिप्नुहोस्। सबै यहाँ स्वतः सुरक्षित हुन्छन्।',
    '学习中随时记下地道表达、语法要点或疑问，内容都会自动保存在这里。',
  ],
  noSearchMatch: ['No matching notes.', '一致するノートがありません。', '일치하는 노트가 없어요.', 'मिल्ने नोट भेटिएन।', '没有找到匹配的笔记。'],
  clearSearch: ['Clear search', '検索をクリア', '검색 지우기', 'खोजी हटाउनुहोस्', '清除搜索'],
  fromLesson: ['From', 'メモ元', '출처', 'स्रोत', '来自'],
  colorDefault: ['Paper', '標準', '기본', 'सादा', '默认'],
  colorSand: ['Warm sand', 'サンド', '샌드', 'बालुवा', '暖沙'],
  colorSage: ['Soft sage', 'セージ', '세이지', 'सेज', '浅绿'],
  colorMist: ['Sky mist', 'ミスト', '미스트', 'मिस्ट', '浅蓝'],
  colorBlush: ['Warm blush', 'ブラッシュ', '블러시', 'ब्लस', '浅粉'],
} as const

export type NotesCopy = { [K in keyof typeof ROWS]: string }

export function normalizeNotesLang(raw: string | null | undefined): NotesLang {
  const code = String(raw || '').toLowerCase().slice(0, 2)
  if (code === 'ja' || code === 'ko' || code === 'ne' || code === 'zh') return code
  return 'en'
}

export function notesCopy(language: string | null | undefined): NotesCopy {
  const lang = normalizeNotesLang(language)
  const idx = LANGS.indexOf(lang)
  const result = {} as Record<string, string>
  for (const [key, values] of Object.entries(ROWS)) {
    result[key] = values[idx] ?? values[0]
  }
  return result as NotesCopy
}

export function colorName(color: NoteColor, copy: NotesCopy): string {
  const map: Record<NoteColor, string> = {
    default: copy.colorDefault,
    sand: copy.colorSand,
    sage: copy.colorSage,
    mist: copy.colorMist,
    blush: copy.colorBlush,
  }
  return map[color]
}

export function formatNoteTime(timestamp: number, language: string | null | undefined): string {
  const lang = normalizeNotesLang(language)
  const locale = INTL_LOCALES[lang]
  const date = new Date(timestamp)
  const now = new Date()
  const sameDay =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  if (sameDay) {
    return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(date)
  }
  const sameYear = date.getFullYear() === now.getFullYear()
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  }).format(date)
}

export function formatNoteCount(count: number, language: string | null | undefined): string {
  const lang = normalizeNotesLang(language)
  if (lang === 'ja') return `${count}件`
  if (lang === 'ko') return `${count}개`
  if (lang === 'zh') return `${count} 条`
  if (lang === 'ne') return `${count} नोट`
  return count === 1 ? '1 note' : `${count} notes`
}
