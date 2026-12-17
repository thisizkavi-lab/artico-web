import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

test('all Social Fluency Study dialogue blocks expose one caption, the original translations and unique line anchors', { timeout: 45000 }, async () => {
  const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
  const langs = ['en', 'ja', 'ne', 'zh', 'ko']
  const counts = { scenes: 0, messages: 0, emails: 0, turns: 0 }
  try {
    const { ConversationCard } = await vite.ssrLoadModule('/src/web/social-fluency/components/study/StudyBlocks.tsx')
    for (let n = 1; n <= 145; n++) {
      const lesson = JSON.parse(readFileSync(new URL(`../public/social-fluency/lessons/lesson-${n}.json`, import.meta.url)))
      const blocks = lesson.sections.flatMap(section => section.blocks).filter(block => block.kind === 'conversation')
      for (const [idx, block] of blocks.entries()) {
        if (block.mode === 'email-thread') {
          const html = renderToStaticMarkup(createElement(ConversationCard, { lesson, block, lang: 'ja' }))
          assert.match(html, /ar-email-thread/)
          assert.doesNotMatch(html, /pia-caption-dock/)
          for (const email of block.emails) assert.ok(html.includes(`id="line-${email.id}"`), email.id)
          counts.emails++
          continue
        }
        const lang = langs[(n + idx) % langs.length]
        const turn = block.turns.at(-1)
        const html = renderToStaticMarkup(createElement(ConversationCard, { lesson, block, lang, highlightedLineId: turn.id }))
        const caption = html.match(/<div class="pia-caption-dock">.*?<\/button>/)?.[0] ?? ''
        assert.ok(caption.includes(`id="line-${turn.id}"`), block.id)
        assert.ok(caption.includes(`lang="en">${turn.who}</span>`), block.id)
        assert.ok(caption.includes('pia-caption-english'), block.id)
        assert.equal(caption.includes('pia-caption-meaning'), lang !== 'en' && Boolean(turn.meaning?.[lang] || turn.meaning?.en), block.id)
        assert.doesNotMatch(html, /pia-stage-bubble/)
        for (const line of block.turns) assert.equal(html.split(`id="line-${line.id}"`).length - 1, 1, line.id)
        if (html.includes('data-cinema-caption="messages"')) {
          assert.match(html, /is-text-message/)
          assert.doesNotMatch(html, /pia-caption-transcript/)
          counts.messages++
        } else {
          assert.match(html, /data-cinema-caption="scene"/)
          assert.match(html, /<details class="pia-caption-transcript">/)
          counts.scenes++
        }
        counts.turns += block.turns.length
      }
    }
    // Retain the published 1,156 turns; the separate scene-production script has six extra turns without matching live audio.
    assert.deepEqual(counts, { scenes: 278, messages: 11, emails: 1, turns: 1156 })
  } finally {
    await vite.close()
  }
})
