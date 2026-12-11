import { ELEMENTARY_STORIES_A } from './elementaryStoriesA.js'
import { ELEMENTARY_STORIES_B } from './elementaryStoriesB.js'

export const ELEMENTARY_BANDS = [
  {
    band: 100,
    title: 'First 100 words',
    jaTitle: '基礎100語',
    format: 'Picture Book I · One picture, one simple idea',
    jaFormat: '絵本I・1枚の絵に1つのシンプルな文',
    fontNote: 'Andika (single-story a & g)',
  },
  {
    band: 300,
    title: 'First 300 words',
    jaTitle: '基礎300語',
    format: 'Picture Book II · One illustration, one or two sentences',
    jaFormat: '絵本II・リズムと短い会話',
    fontNote: 'Andika',
  },
  {
    band: 500,
    title: 'First 500 words',
    jaTitle: '基礎500語',
    format: 'Early Storybook · Connected scenes & dialogue',
    jaFormat: '初期ストーリーブック・因果関係と会話',
    fontNote: 'Andika',
  },
  {
    band: 1000,
    title: 'First 1,000 words',
    jaTitle: '基礎1,000語',
    format: 'Illustrated Spreads · Short paragraphs & motives',
    jaFormat: '見開き物語・段落で読む',
    fontNote: 'Lexend',
  },
  {
    band: 2000,
    title: 'First 2,000 words',
    jaTitle: '基礎2,000語',
    format: 'Classic Storybooks · Full narrative arcs',
    jaFormat: '名作ストーリー・豊かな展開',
    fontNote: 'Lexend',
  },
  {
    band: 3000,
    title: 'First 3,000 words',
    jaTitle: '基礎3,000語',
    format: 'Chapter Storybooks · Text leads, plates illuminate',
    jaFormat: 'チャプターブック・文章が主役に',
    fontNote: 'Literata serif',
  },
  {
    band: 5000,
    title: 'First 5,000 words',
    jaTitle: '基礎5,000語',
    format: 'Illustrated Classics · Bridge to real books',
    jaFormat: '挿絵入り名作・本格的な読書への橋渡し',
    fontNote: 'Literata serif',
  },
]

export const ELEMENTARY_CULTURES = [
  { id: 'all', label: 'All traditions', ja: 'すべての地域' },
  { id: 'english', label: 'English & American', ja: '英語圏・アメリカ' },
  { id: 'nepalese', label: 'Nepalese', ja: 'ネパール' },
  { id: 'japanese', label: 'Japanese', ja: '日本' },
  { id: 'korean', label: 'Korean', ja: '韓国' },
  { id: 'chinese', label: 'Chinese', ja: '中国' },
]

export const ELEMENTARY_STORIES = [
  ...ELEMENTARY_STORIES_A,
  ...ELEMENTARY_STORIES_B,
]

export const ELEMENTARY_STORY_BY_ID = Object.fromEntries(
  ELEMENTARY_STORIES.map((story) => [story.id, story]),
)
