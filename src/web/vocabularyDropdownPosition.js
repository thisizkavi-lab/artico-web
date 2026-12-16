// Work in viewport coordinates so browser zoom, app chrome and the keyboard
// constrain the menu independently of the scrolling lesson.
export function vocabularyDropdownPosition(anchor, viewport, naturalHeight, preferredWidth = 320, previousSide) {
  const inset = 10
  const gap = 6
  const width = Math.max(1, Math.min(preferredWidth, viewport.right - viewport.left - inset * 2))
  const startEdge = anchor.left + width <= viewport.right - inset
    ? anchor.left : (anchor.right ?? anchor.left + (anchor.width || 0)) - width
  const left = Math.max(viewport.left + inset, Math.min(startEdge, viewport.right - width - inset))
  const upper = viewport.top + inset
  const lower = viewport.bottom - inset
  const desired = Math.min(386, naturalHeight)
  const after = lower - anchor.bottom - gap
  const before = anchor.top - gap - upper
  const fitsAfter = after >= desired
  const fitsBefore = before >= desired
  const firstSide = fitsAfter || !fitsBefore && after >= before ? 'after' : 'before'
  const previousRoom = previousSide === 'after' ? after : before
  // A filtered list shouldn't jump to the other side while someone types.
  const side = previousSide && previousRoom >= Math.min(desired, 136) ? previousSide : firstSide
  const room = side === 'after' ? after : before
  const againstEdge = room < Math.min(136, desired)
  const usableHeight = Math.max(1, lower - upper)
  const height = Math.max(1, Math.min(desired, usableHeight, againstEdge ? usableHeight : room))
  const idealTop = side === 'after' ? anchor.bottom + gap : anchor.top - gap - height
  return {
    left: Math.round(left),
    top: Math.round(Math.max(upper, Math.min(idealTop, lower - height))),
    width: Math.floor(width),
    maxHeight: Math.floor(height),
    side,
  }
}
