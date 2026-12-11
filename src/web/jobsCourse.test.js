import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { sanitizeLearning, emptyLearning, parseRoute } from './learning.js'
import { JOBS_INDUSTRIES, JOBS_PROFILES, JOBS_REGIONS, JOBS_WORKSPACES, jobsPath, jobsHash } from './jobs/jobsNavigation.js'
import {
  JOBS_STORAGE_KEY,
  createStarterResume,
  createStarterCoverLetter,
  emptyJobsState,
  sanitiseJobsState,
  extractLegacyJobsNotes,
} from './jobs/jobsState.js'
import {
  escapeLatex,
  buildResumePlainText,
  buildResumeLatex,
  buildResumePrintHtml,
  buildCoverLetterPrintHtml,
} from './jobs/exportDocument.js'
import { JOBS_STAGES, JOBS_LESSONS, getJobsLesson, getStageLessons } from './jobs/curriculum/index.js'
import {
  MOCK_TRACKS,
  MOCK_RUBRIC_CRITERIA,
  MOCK_INTEGRITY_DISCLAIMER,
  buildMockSessionQuestions,
} from './jobs/mockScenarios.js'

const dir = dirname(fileURLToPath(import.meta.url))

test('Jobs & Interviews curriculum has 6 stages and 18 unique transferable lessons', () => {
  assert.equal(JOBS_STAGES.length, 6)
  assert.equal(JOBS_LESSONS.length, 18)
  assert.equal(new Set(JOBS_LESSONS.map((l) => l.id)).size, 18)
  const flattened = JOBS_STAGES.flatMap((s) => getStageLessons(s.id).map((l) => l.id))
  assert.deepEqual(flattened, JOBS_LESSONS.map((l) => l.id))

  for (const lesson of JOBS_LESSONS) {
    assert.ok(lesson.title.trim(), `title missing on ${lesson.id}`)
    assert.ok(lesson.jaTitle.trim(), `jaTitle missing on ${lesson.id}`)
    assert.ok(lesson.study?.coreInsight?.en?.trim(), `coreInsight.en missing on ${lesson.id}`)
    assert.ok(lesson.study?.coreInsight?.ja?.trim(), `coreInsight.ja missing on ${lesson.id}`)
    assert.ok(lesson.study?.interactive, `interactive missing on ${lesson.id}`)
    assert.ok(lesson.practice?.prompt?.trim(), `practice.prompt missing on ${lesson.id}`)
    assert.ok(lesson.practice?.quickCheck?.options?.length >= 2, `quickCheck missing on ${lesson.id}`)
    assert.ok(
      lesson.practice.quickCheck.correctIndex >= 0 &&
        lesson.practice.quickCheck.correctIndex < lesson.practice.quickCheck.options.length,
      `valid correctIndex on ${lesson.id}`,
    )
    assert.ok(getJobsLesson(lesson.id), `lookup works for ${lesson.id}`)
  }
})

test('Jobs routing resolves all 5 workspaces and lesson study/practice queries cleanly', () => {
  assert.equal(JOBS_WORKSPACES.length, 5)
  assert.equal(JOBS_INDUSTRIES.length, 8)
  assert.equal(JOBS_PROFILES.length, 7)
  assert.equal(JOBS_REGIONS.length, 4)

  const home = parseRoute('#/application/interviews')
  assert.equal(home.id, 'interviews')
  assert.equal(home.section, 'home')

  for (const section of ['curriculum', 'resume', 'cover-letter', 'stories', 'mock']) {
    const parsed = parseRoute(jobsHash(section))
    assert.equal(parsed.id, 'interviews')
    assert.equal(parsed.section, section)
  }

  const lessonRoute = parseRoute(jobsHash('curriculum', { lesson: '05-writing-honest-bullets', mode: 'practice' }))
  assert.equal(lessonRoute.section, 'curriculum')
  assert.equal(lessonRoute.lesson, '05-writing-honest-bullets')
  assert.equal(lessonRoute.mode, 'practice')
  assert.equal(jobsPath('curriculum', { lesson: 'bad/slug!' }), '/application/interviews/curriculum')
})

test('Resume & CV export builders produce valid plain text, print HTML, and compilable LaTeX', () => {
  assert.equal(escapeLatex('A & B 10% \\ {x}_1'), 'A \\& B 10\\% \\textbackslash{} \\{x\\}\\_1')

  for (const profile of ['student', 'service-hourly', 'engineer', 'researcher', 'experienced']) {
    const resume = createStarterResume(profile)
    const plain = buildResumePlainText(resume)
    const tex = buildResumeLatex(resume)
    const html = buildResumePrintHtml(resume)

    assert.ok(plain.includes(resume.header.fullName.toUpperCase()))
    assert.ok(tex.includes('\\input{glyphtounicode}'))
    assert.ok(tex.includes('\\pdfgentounicode=1'))
    assert.ok(tex.includes('\\documentclass[letterpaper,10pt]{article}'))
    assert.ok(!tex.includes('\\textbackslash\\{\\}'), 'no double-escaped backslashes in LaTeX')
    assert.ok(html.includes('<!DOCTYPE html>') && html.includes('@page'))
  }

  // Empty sections must never emit empty LaTeX itemize environments
  const sparse = {
    ...createStarterResume('researcher'),
    experience: [{ id: 'e1', role: 'Lab Assistant', org: 'Bio Lab', location: '', dates: '2025', bullets: [] }],
    publications: [{ id: 'p1', citation: '   ' }],
    grants: [],
    skills: [],
  }
  const sparseTex = buildResumeLatex(sparse)
  assert.ok(!sparseTex.includes('\\begin{itemize}\n\\end{itemize}'), 'no empty itemize blocks')
  assert.ok(sparseTex.includes('\\par\\vspace{4pt}'), 'zero-bullet experience stays vertically separated')

  const letter = createStarterCoverLetter()
  const letterHtml = buildCoverLetterPrintHtml({ ...letter, template: 'compact-direct', paperSize: 'a4' })
  assert.ok(letterHtml.includes('size: A4') && letterHtml.includes('white-space: pre-line'))
})

test('Jobs state sanitisation preserves empty story bank deletion and guards corrupted coverLetters', () => {
  assert.equal(JOBS_STORAGE_KEY, 'artico.jobs.career.v1')
  const fresh = emptyJobsState()
  assert.equal(fresh.stories.length, 1)

  // Deleting all stories must persist as empty array instead of resurrecting starter
  const deletedStories = sanitiseJobsState({ ...fresh, stories: [] })
  assert.deepEqual(deletedStories.stories, [])

  // Malformed coverLetters must safely fall back without throwing
  const corruptedLetters = sanitiseJobsState({ ...fresh, coverLetters: [null, { bad: true }] })
  assert.equal(corruptedLetters.coverLetters.length, 1)
  assert.ok(corruptedLetters.activeCoverLetterId)
})

test('Mock interview generator covers all 32 track x industry combos with follow-up probes and 7 honest criteria', () => {
  assert.equal(MOCK_TRACKS.length, 4)
  assert.equal(MOCK_RUBRIC_CRITERIA.length, 7)
  assert.ok(MOCK_INTEGRITY_DISCLAIMER.en.includes('personality'))

  for (const track of MOCK_TRACKS) {
    for (const industry of JOBS_INDUSTRIES) {
      const qs = buildMockSessionQuestions({
        trackId: track.id,
        industryId: industry.id,
        targetRole: 'Operations Lead',
        targetEmployer: 'Harbor Health',
      })
      assert.equal(qs.length, track.questionCount, `${track.id} x ${industry.id}`)
      for (const q of qs) {
        assert.ok(q.prompt.trim().length > 15)
        assert.ok(Array.isArray(q.followUps) && q.followUps.length >= 2)
        assert.ok(q.debriefFocus.trim().length > 10)
      }
    }
  }
})

test('Legacy saved Jobs drafts survive sanitization and extract read-only for Story Bank', () => {
  const responses = {
    'application-jobs-location': '8.3',
    'application-jobs-role': 'developer',
    'application-jobs-note-3.7': 'A'.repeat(4900),
    'application-jobs-done-3.7': '1',
    'application-jobs-note-9.1': 'invalid extra',
  }
  const cleaned = sanitizeLearning({ ...emptyLearning, responses })
  assert.equal(cleaned.responses['application-jobs-location'], '8.3')
  assert.equal(cleaned.responses['application-jobs-role'], 'developer')
  assert.equal(cleaned.responses['application-jobs-note-3.7'].length, 4900)
  assert.equal(cleaned.responses['application-jobs-done-3.7'], '1')
  assert.equal(cleaned.responses['application-jobs-note-9.1'], undefined)

  const extracted = extractLegacyJobsNotes(cleaned.responses)
  assert.equal(extracted.length, 1)
  assert.equal(extracted[0].legacyId, '3.7')
})

test('Zero em dashes exist across all redesigned Jobs & Interviews source files', () => {
  const files = [
    'JobsCourse.jsx',
    'jobs/jobsNavigation.js',
    'jobs/jobsState.js',
    'jobs/exportDocument.js',
    'jobs/jobs.css',
    'jobs/JobsLessonWorkspace.jsx',
    'jobs/ResumeCvStudio.jsx',
    'jobs/CoverLetterStudio.jsx',
    'jobs/StoryBankWorkspace.jsx',
    'jobs/mockScenarios.js',
    'jobs/MockInterviewSimulator.jsx',
    'jobs/curriculum/index.js',
    'jobs/curriculum/stages1to3.js',
    'jobs/curriculum/stages4to6.js',
  ]
  for (const rel of files) {
    const content = readFileSync(join(dir, rel), 'utf8')
    assert.equal(content.includes('\u2014'), false, `Found em dash in ${rel}`)
  }
})
