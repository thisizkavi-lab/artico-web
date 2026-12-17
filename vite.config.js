import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const isVercelProtected = process.env.ARTICO_VERCEL_PROTECTED === '1'

const LOCKED_APP_MODULES = new Set([
  'OtherHalfCourse',
  'IeltsCourse',
  'ToeicCourse',
  'ReadingCourse',
  'IdeasCourse',
  'JobsCourse',
  'PresentationCourse',
  'AcademicCourse',
  'WritingStudio',
])

function stripLockedApplicationModules() {
  const stub = path.resolve(__dirname, 'src/web/ProtectedApplicationCourse.jsx')
  return {
    name: 'artico-strip-locked-application-modules',
    enforce: 'pre',
    resolveId(source) {
      const m = /^\.\/([A-Za-z0-9]+)(?:\.jsx?)?$/.exec(source)
      if (m && LOCKED_APP_MODULES.has(m[1])) {
        return stub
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
    ...(isVercelProtected ? [stripLockedApplicationModules()] : []),
    react(),
  ],
  build: {
    // Protected Vercel builds selectively copy ONLY free public assets in build-vercel.mjs
    // so paid lessons, answers, timings, and audio NEVER enter dist/.
    copyPublicDir: !isVercelProtected,
  },
})
