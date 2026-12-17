#!/usr/bin/env node
/**
 * Mint a single-use Instagram DM beta invite link without needing the tester's email upfront.
 *
 * Usage:
 *   ARTICO_ADMIN_SECRET=... ARTICO_BASE_URL=https://... node scripts/mint-beta-invite.mjs \
 *     --note "Instagram tester: Yuki" --courses social-fluency --days 14
 */
const args = process.argv.slice(2)
function flag(name, fallback) {
  const idx = args.indexOf(`--${name}`)
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback
}

const adminSecret = process.env.ARTICO_ADMIN_SECRET || ''
const baseUrl = (flag('base', process.env.ARTICO_BASE_URL || '')).replace(/\/$/, '')
const note = flag('note', 'Instagram beta tester')
const courses = flag('courses', 'social-fluency').split(',').map((s) => s.trim()).filter(Boolean)
const expiresInDays = Number(flag('days', '14'))

if (!adminSecret || !baseUrl) {
  console.error('Set ARTICO_ADMIN_SECRET and ARTICO_BASE_URL (or --base https://...)')
  process.exit(1)
}

const endpoint = `${baseUrl}/api/artico/invites/create`
const res = await fetch(endpoint, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-artico-admin-secret': adminSecret,
  },
  body: JSON.stringify({ note, grantCourses: courses, expiresInDays }),
})

const data = await res.json().catch(() => ({}))
if (!res.ok || !data?.token) {
  console.error('Failed to mint invite:', res.status, data)
  process.exit(1)
}

console.log('Single-use invite link (send via Instagram DM):')
console.log(`${baseUrl}/#/invite/${data.token}`)
console.log(`Grants: ${(data.grantCourses || courses).join(', ')} | Expires: ${data.expiresAt}`)
