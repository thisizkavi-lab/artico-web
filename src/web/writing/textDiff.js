// Pure-JS word-level LCS diff with paragraph chunking for long drafts and chapters.
// Zero external dependencies; guarantees lossless reconstruction of both oldText and newText.

const MAX_LCS_CELLS = 220000

function normalizeText(value) {
  return typeof value === 'string' ? value.replace(/\r\n/g, '\n') : ''
}

function tokenizeWordsAndSpace(text) {
  if (!text) return []
  return text.match(/\S+|\s+/gu) || []
}

function splitParagraphBlocks(text) {
  if (!text) return []
  return text.match(/[^\n]+\n*|\n+/gu) || []
}

function splitSentenceBlocks(text) {
  if (!text) return []
  return text.match(/[^.!?]+[.!?]+\s*|[^.!?]+$/gu) || [text]
}

function mergeDiffTokens(tokens) {
  const merged = []
  for (const tok of tokens) {
    if (!tok || !tok.text) continue
    const prev = merged[merged.length - 1]
    if (prev && prev.type === tok.type) {
      prev.text += tok.text
    } else {
      merged.push({ type: tok.type, text: tok.text })
    }
  }
  return merged
}

function trimCommonEdges(a, b) {
  let start = 0
  let endA = a.length
  let endB = b.length

  while (start < endA && start < endB && a[start] === b[start]) {
    start += 1
  }
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA -= 1
    endB -= 1
  }

  return {
    prefix: a.slice(0, start),
    midA: a.slice(start, endA),
    midB: b.slice(start, endB),
    suffix: a.slice(endA),
  }
}

function lcsDiffArrays(a, b) {
  const n = a.length
  const m = b.length
  if (n === 0 && m === 0) return []
  if (n === 0) return b.map((text) => ({ type: 'add', text }))
  if (m === 0) return a.map((text) => ({ type: 'del', text }))

  const width = m + 1
  const dp = new Int32Array((n + 1) * width)

  for (let i = n - 1; i >= 0; i -= 1) {
    const row = i * width
    const nextRow = (i + 1) * width
    const tokenA = a[i]
    for (let j = m - 1; j >= 0; j -= 1) {
      if (tokenA === b[j]) {
        dp[row + j] = dp[nextRow + j + 1] + 1
      } else {
        const down = dp[nextRow + j]
        const right = dp[row + j + 1]
        dp[row + j] = down >= right ? down : right
      }
    }
  }

  const out = []
  let i = 0
  let j = 0
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      out.push({ type: 'same', text: a[i] })
      i += 1
      j += 1
    } else if (dp[(i + 1) * width + j] >= dp[i * width + (j + 1)]) {
      out.push({ type: 'del', text: a[i] })
      i += 1
    } else {
      out.push({ type: 'add', text: b[j] })
      j += 1
    }
  }
  while (i < n) {
    out.push({ type: 'del', text: a[i] })
    i += 1
  }
  while (j < m) {
    out.push({ type: 'add', text: b[j] })
    j += 1
  }
  return out
}

function diffWordTokens(tokensA, tokensB) {
  const { prefix, midA, midB, suffix } = trimCommonEdges(tokensA, tokensB)
  const out = []

  if (prefix.length > 0) {
    out.push({ type: 'same', text: prefix.join('') })
  }

  if (midA.length === 0 && midB.length === 0) {
    // Nothing changed in the middle.
  } else if (midA.length === 0) {
    out.push({ type: 'add', text: midB.join('') })
  } else if (midB.length === 0) {
    out.push({ type: 'del', text: midA.join('') })
  } else if (midA.length * midB.length <= MAX_LCS_CELLS) {
    out.push(...lcsDiffArrays(midA, midB))
  } else {
    // Bounded lookahead fallback for extraordinarily large single paragraphs.
    const windowSize = 48
    let i = 0
    let j = 0
    while (i < midA.length && j < midB.length) {
      if (midA[i] === midB[j]) {
        out.push({ type: 'same', text: midA[i] })
        i += 1
        j += 1
        continue
      }
      let bestShiftA = -1
      let bestShiftB = -1
      let bestCost = Infinity
      const maxA = Math.min(midA.length - i, windowSize)
      const maxB = Math.min(midB.length - j, windowSize)

      for (let da = 0; da < maxA; da += 1) {
        for (let db = 0; db < maxB; db += 1) {
          if (da === 0 && db === 0) continue
          if (da + db >= bestCost) break
          if (midA[i + da] === midB[j + db]) {
            bestCost = da + db
            bestShiftA = da
            bestShiftB = db
            break
          }
        }
      }

      if (bestShiftA === -1) {
        out.push({ type: 'del', text: midA[i] })
        out.push({ type: 'add', text: midB[j] })
        i += 1
        j += 1
      } else {
        for (let k = 0; k < bestShiftA; k += 1) {
          out.push({ type: 'del', text: midA[i + k] })
        }
        for (let k = 0; k < bestShiftB; k += 1) {
          out.push({ type: 'add', text: midB[j + k] })
        }
        i += bestShiftA
        j += bestShiftB
      }
    }
    while (i < midA.length) {
      out.push({ type: 'del', text: midA[i] })
      i += 1
    }
    while (j < midB.length) {
      out.push({ type: 'add', text: midB[j] })
      j += 1
    }
  }

  if (suffix.length > 0) {
    out.push({ type: 'same', text: suffix.join('') })
  }

  return out
}

function refineChangedBlock(oldChunk, newChunk) {
  const tokensA = tokenizeWordsAndSpace(oldChunk)
  const tokensB = tokenizeWordsAndSpace(newChunk)
  if (tokensA.length * tokensB.length <= MAX_LCS_CELLS) {
    return diffWordTokens(tokensA, tokensB)
  }

  const sentsA = splitSentenceBlocks(oldChunk)
  const sentsB = splitSentenceBlocks(newChunk)
  if (sentsA.length > 1 && sentsB.length > 1 && sentsA.length * sentsB.length <= MAX_LCS_CELLS) {
    const sentDiff = lcsDiffArrays(sentsA, sentsB)
    return refineGroupedOps(sentDiff, (delChunk, addChunk) =>
      diffWordTokens(tokenizeWordsAndSpace(delChunk), tokenizeWordsAndSpace(addChunk)),
    )
  }

  return diffWordTokens(tokensA, tokensB)
}

function refineGroupedOps(ops, refinePair) {
  const out = []
  let i = 0
  while (i < ops.length) {
    if (ops[i].type === 'same') {
      out.push(ops[i])
      i += 1
      continue
    }
    const dels = []
    const adds = []
    while (i < ops.length && ops[i].type !== 'same') {
      if (ops[i].type === 'del') dels.push(ops[i].text)
      else adds.push(ops[i].text)
      i += 1
    }
    if (dels.length > 0 && adds.length > 0) {
      out.push(...refinePair(dels.join(''), adds.join('')))
    } else if (dels.length > 0) {
      out.push({ type: 'del', text: dels.join('') })
    } else if (adds.length > 0) {
      out.push({ type: 'add', text: adds.join('') })
    }
  }
  return out
}

export function computeWordDiff(oldText, newText) {
  const a = normalizeText(oldText)
  const b = normalizeText(newText)

  if (!a && !b) return []
  if (a === b) return [{ type: 'same', text: a }]
  if (!a) return [{ type: 'add', text: b }]
  if (!b) return [{ type: 'del', text: a }]

  const tokensA = tokenizeWordsAndSpace(a)
  const tokensB = tokenizeWordsAndSpace(b)

  // Fast path for normal drafts (including large drafts with small edits after edge trimming).
  const trimmed = trimCommonEdges(tokensA, tokensB)
  if (trimmed.midA.length * trimmed.midB.length <= MAX_LCS_CELLS) {
    return mergeDiffTokens(diffWordTokens(tokensA, tokensB))
  }

  // Paragraph-chunked LCS for multi-thousand-word chapters with broad edits.
  const parasA = splitParagraphBlocks(a)
  const parasB = splitParagraphBlocks(b)
  if (parasA.length > 1 || parasB.length > 1) {
    const { prefix, midA, midB, suffix } = trimCommonEdges(parasA, parasB)
    const out = []
    if (prefix.length > 0) out.push({ type: 'same', text: prefix.join('') })

    if (midA.length * midB.length <= MAX_LCS_CELLS) {
      const paraOps = lcsDiffArrays(midA, midB)
      out.push(...refineGroupedOps(paraOps, refineChangedBlock))
    } else {
      out.push(...refineChangedBlock(midA.join(''), midB.join('')))
    }

    if (suffix.length > 0) out.push({ type: 'same', text: suffix.join('') })
    return mergeDiffTokens(out)
  }

  return mergeDiffTokens(refineChangedBlock(a, b))
}

function countTokenWords(text) {
  if (typeof text !== 'string') return 0
  const matches = text.match(/\S+/gu)
  return matches ? matches.length : 0
}

export function summarizeDiff(diffTokens) {
  let addedWords = 0
  let removedWords = 0
  let unchangedWords = 0

  if (!Array.isArray(diffTokens)) {
    return { addedWords, removedWords, unchangedWords }
  }

  for (const token of diffTokens) {
    if (!token || typeof token.text !== 'string') continue
    const count = countTokenWords(token.text)
    if (token.type === 'add') addedWords += count
    else if (token.type === 'del') removedWords += count
    else if (token.type === 'same') unchangedWords += count
  }

  return { addedWords, removedWords, unchangedWords }
}
