import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const WEB_ROOT = path.resolve(__dirname, 'src/web')
const STUBS_DIR = path.resolve(__dirname, '.protected-stubs')
const PROTECTED_VIEWS_DIR = path.resolve(__dirname, 'src/web/protected')
const isVercelProtected = process.env.ARTICO_VERCEL_PROTECTED === '1'

const NULL_VIEW = path.join(PROTECTED_VIEWS_DIR, 'ProtectedNullView.jsx')
const REF_MOCKS_VIEW = path.join(PROTECTED_VIEWS_DIR, 'ProtectedRefMocksView.jsx')
const IELTS_EMPTY = path.join(STUBS_DIR, 'ielts-empty-data.js')
const TOEIC_EMPTY = path.join(STUBS_DIR, 'toeic-empty.js')

/**
 * Maps locked Application Layer data banks and locked runner components to
 * auto-generated zero-leak metadata + Free Lesson 1 stubs ONLY during
 * protected Vercel builds (ARTICO_VERCEL_PROTECTED=1).
 *
 * Every course hub, course outline, skill entrance, library shelf, overview,
 * and Free Lesson 1 renders from the exact canonical origin/main UI components.
 */
const PROTECTED_MODULE_ALIASES = {
  // IELTS - keep RefHomeView, RefOverviewView, RefSkillGuide, RefMocksHub; strip exam banks, transcripts & 3D studio
  'ielts/ref/data/refUnifiedBank': path.join(STUBS_DIR, 'ielts-unified-bank.js'),
  'ielts/ref/refAudioManifest': IELTS_EMPTY,
  'ielts/ref/RefMocksView': REF_MOCKS_VIEW,
  'ielts/data/overviewCurriculum': IELTS_EMPTY,
  'ielts/data/listeningCurriculum': IELTS_EMPTY,
  'ielts/data/readingCurriculum': IELTS_EMPTY,
  'ielts/data/writingCurriculum': IELTS_EMPTY,
  'ielts/data/speakingCurriculum': IELTS_EMPTY,
  'ielts/data/listeningPracticeBank': IELTS_EMPTY,
  'ielts/data/readingPracticeBank': IELTS_EMPTY,
  'ielts/data/writingPracticeBank': IELTS_EMPTY,
  'ielts/data/speakingPracticeBank': IELTS_EMPTY,
  'ielts/data/guidedTestsData': IELTS_EMPTY,
  'ielts/data/mockFormsData': IELTS_EMPTY,
  'ielts/data/audioTimingsV2': IELTS_EMPTY,
  'ielts/components/OverviewModule': NULL_VIEW,
  'ielts/components/StudyLessonView': NULL_VIEW,
  'ielts/components/PracticeRunner': NULL_VIEW,
  'ielts/components/GuidedTestRunner': NULL_VIEW,
  'ielts/components/CdiMockSimulator': NULL_VIEW,
  'ielts/components/LanguageReference': NULL_VIEW,
  'ielts/components/AttemptsHistory': NULL_VIEW,
  'ielts/LegacyIeltsRoutes': NULL_VIEW,
  'ielts/ref/RefPartStudy': NULL_VIEW,
  'ielts/ref/RefListeningView': NULL_VIEW,
  'ielts/ref/RefReadingView': NULL_VIEW,
  'ielts/ref/RefWritingView': NULL_VIEW,
  'ielts/ref/RefSpeakingView': NULL_VIEW,
  'ielts/ref/RefPaperView': NULL_VIEW,
  'ielts/ref/RefGuidedWalkthrough': NULL_VIEW,
  'ielts/ref/RefCdiMockPrototype': NULL_VIEW,
  'ielts/ref/RefSelfAssessmentFeedback': NULL_VIEW,

  // TOEIC - keep ToeicHome, ToeicOverview, ToeicStudyLessonView (Free Part 1 Lesson 1), and ToeicMockEngine (Free Diagnostic 30); strip Parts 2-7 & paid mocks
  'toeic/study/index': path.join(STUBS_DIR, 'toeic-study-index.js'),
  'toeic/study': path.join(STUBS_DIR, 'toeic-study-index.js'),
  'toeic/bankLoader': path.join(STUBS_DIR, 'toeic-bank-loader.js'),
  'toeic/practice/index': TOEIC_EMPTY,
  'toeic/practice': TOEIC_EMPTY,
  'toeic/mocks/index': TOEIC_EMPTY,
  'toeic/mocks': TOEIC_EMPTY,
  'toeic/audioTimings.generated': path.join(STUBS_DIR, 'toeic-timings.json'),
  'toeic/ToeicPracticeRunner': NULL_VIEW,
  'toeic/ToeicGuidedWalkthrough': NULL_VIEW,
  'toeic/ToeicReviewHub': NULL_VIEW,

  // Reading - keep ReadingHome, all shelves, and Free Story 1 (lion-and-mouse) in ElementaryReader
  'reading/data/elementaryIndex': path.join(STUBS_DIR, 'reading-elementary.js'),
  'reading/data/intermediateData': path.join(STUBS_DIR, 'reading-intermediate.js'),
  'reading/data/advancedData': path.join(STUBS_DIR, 'reading-advanced.js'),
  'reading/IntermediateReader': NULL_VIEW,
  'reading/AdvancedReader': NULL_VIEW,

  // Interviews - keep Hub + Free "The big picture" overview; strip paid courses, desks, Typst PDF & 3D Studio
  'interviews/UnifiedCourseView': NULL_VIEW,
  'interviews/UnifiedQuestionBank': NULL_VIEW,
  'interviews/MySpaceWorkspace': NULL_VIEW,
  'interviews/AnswerBuilderHub': NULL_VIEW,
  'interviews/WritingDesk': NULL_VIEW,
  'interviews/documents/DocumentWorkspace': NULL_VIEW,
  'interviews/studio/RehearsalStudio': NULL_VIEW,
  'jobs/curriculum/index': path.join(STUBS_DIR, 'jobs-curriculum.js'),
  'jobs/curriculum': path.join(STUBS_DIR, 'jobs-curriculum.js'),
  'jobs/ResumeCvStudio': NULL_VIEW,
  'jobs/CoverLetterStudio': NULL_VIEW,
  'jobs/StoryBankWorkspace': NULL_VIEW,
  'jobs/MockInterviewSimulator': NULL_VIEW,

  // Presentations - keep Hub + Free Lesson 01
  'presentations/curriculum/index': path.join(STUBS_DIR, 'presentations-curriculum.js'),
  'presentations/curriculum': path.join(STUBS_DIR, 'presentations-curriculum.js'),
  'presentations/PresentationCases': NULL_VIEW,
  'presentations/PresentationWorkshop': NULL_VIEW,
  'presentations/PresentationRegistry': NULL_VIEW,

  // Academic & Research Writing - keep Hub + Free Lesson 01
  'academic/curriculum/index': path.join(STUBS_DIR, 'academic-curriculum.js'),
  'academic/curriculum': path.join(STUBS_DIR, 'academic-curriculum.js'),
  'academic/AcademicLanguageStudio': NULL_VIEW,
  'academic/AcademicWorkshopStudio': NULL_VIEW,
  'academic/AcademicSourceRegistry': NULL_VIEW,

  // Writing Studio - keep Hub + Expression outline + Free Expression Lesson 01
  'writing/expression/expressionData': path.join(STUBS_DIR, 'writing-expression.js'),
  'writing/creative/creativeData': path.join(STUBS_DIR, 'writing-creative.js'),
  'writing/workshops/workshopsData': path.join(STUBS_DIR, 'writing-workshops.js'),
  'writing/prompts/taxonomy': path.join(STUBS_DIR, 'writing-taxonomy.js'),
  'writing/WritingLabWorkspace': NULL_VIEW,
  'writing/creative/CreativeStudio': NULL_VIEW,
  'writing/workshops/CreativeWorkshopsStudio': NULL_VIEW,
  'writing/MyWritingPortfolio': NULL_VIEW,

  // Ideas & Expression - keep Hub + Free Lesson 01
  'ideas/curriculum/index': path.join(STUBS_DIR, 'ideas-curriculum.js'),
  'ideas/curriculum': path.join(STUBS_DIR, 'ideas-curriculum.js'),
  'ideas/IdeasLabIncubator': NULL_VIEW,
  'ideas/IdeasSpokenStudio': NULL_VIEW,
  'ideas/IdeasLanguageStudio': NULL_VIEW,
  'ideas/IdeasThinkersArchive': NULL_VIEW,

  // The Other Half of English - keep canonical OtherHalfEssay; strip locked reference book views
  'other-half/OhBookViews': NULL_VIEW,
}

const PROTECTED_PREFIX_ALIASES = [
  ['toeic/practice/', TOEIC_EMPTY],
  ['toeic/mocks/', TOEIC_EMPTY],
  ['toeic/banks/mockForm02', TOEIC_EMPTY],
  ['toeic/banks/mockForm03', TOEIC_EMPTY],
  ['toeic/banks/pilotPractice', TOEIC_EMPTY],
  ['toeic/banks/expansionPractice1', TOEIC_EMPTY],
  ['toeic/study/expanded', TOEIC_EMPTY],
  ['toeic/study/flagshipReadingStudy', TOEIC_EMPTY],
]

function stripLockedApplicationData() {
  return {
    name: 'artico-strip-locked-application-data',
    enforce: 'pre',
    resolveId(source, importer) {
      if (!importer || (!source.startsWith('.') && !source.startsWith('/'))) return null
      const resolved = source.startsWith('/')
        ? source
        : path.resolve(path.dirname(importer), source)
      const rel = path.relative(WEB_ROOT, resolved).replace(/\\/g, '/')
      if (rel.startsWith('..')) return null
      const key = rel.replace(/\.(?:[jt]sx?|json)$/, '')
      if (Object.prototype.hasOwnProperty.call(PROTECTED_MODULE_ALIASES, key)) {
        return PROTECTED_MODULE_ALIASES[key]
      }
      for (const [prefix, target] of PROTECTED_PREFIX_ALIASES) {
        if (key.startsWith(prefix)) return target
      }
      return null
    },
  }
}

export default defineConfig({
  // Vercel serves at /; GitHub Pages serves under /artico-web/; local dev uses /.
  base:
    process.env.VERCEL || isVercelProtected
      ? '/'
      : process.env.NODE_ENV === 'production'
        ? '/artico-web/'
        : '/',
  plugins: [
    ...(isVercelProtected ? [stripLockedApplicationData()] : []),
    react(),
  ],
  build: {
    // Protected Vercel builds selectively copy ONLY free public assets in build-vercel.mjs
    // so paid lessons, answers, timings, and audio NEVER enter dist/.
    copyPublicDir: !isVercelProtected,
  },
})
