const ACTION_VERBS = [
  'built',
  'developed',
  'designed',
  'implemented',
  'led',
  'improved',
  'created',
  'optimized',
  'automated',
]

function hasNumberInText(text) {
  if (!text || typeof text !== 'string') return false
  return /\d|%|\d+\s*[kKmM]|\d+\.\d+/.test(text)
}

/**
 * Get bullet guidance for a details string (newline-separated bullets).
 * Returns { actionVerb: boolean, measurable: boolean } for the whole block.
 */
export function getBulletGuidance(details) {
  const str = typeof details === 'string' ? details : ''
  const lines = str.split(/\n/).map((s) => s.trim()).filter(Boolean)
  let allStartWithAction = true
  let hasMeasurable = false
  for (const line of lines) {
    const firstWord = line.split(/\s+/)[0]
    if (firstWord && !ACTION_VERBS.includes(firstWord.toLowerCase())) {
      allStartWithAction = false
    }
    if (hasNumberInText(line)) hasMeasurable = true
  }
  if (lines.length === 0) {
    return { actionVerb: true, measurable: false, hasBullets: false }
  }
  return {
    actionVerb: allStartWithAction,
    measurable: hasMeasurable,
    hasBullets: true,
  }
}
