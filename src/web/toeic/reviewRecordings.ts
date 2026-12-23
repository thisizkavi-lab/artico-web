// Studio Gemini 3.8 recordings are complete and unlocked across Diagnostic 30,
// Practice Parts 1-4, and Mock Forms 01-03.
const withheld = new Set<string>()

export function isReviewRecordingHeld(src?: string | null): boolean {
  const path = String(src ?? '').split(/[?#]/, 1)[0]
  return withheld.has(path.replace(/^\/?(?:artico-web\/)?/, ''))
}
