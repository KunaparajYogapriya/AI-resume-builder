/**
 * ATS Score: deterministic 0–100, no AI.
 * Rules: name +10, email +10, summary >50 chars +10, 1 experience w/ bullets +15,
 * 1 education +10, ≥5 skills +10, ≥1 project +10, phone +5, LinkedIn +5, GitHub +5,
 * summary has action verbs +10.
 */

function wordCount(str) {
  if (!str || typeof str !== 'string') return 0
  return str.trim().split(/\s+/).filter(Boolean).length
}

function skillsCount(skills) {
  if (typeof skills === 'string') {
    return skills.split(',').map((s) => s.trim()).filter(Boolean).length
  }
  if (skills && typeof skills === 'object' && !Array.isArray(skills)) {
    const t = skills.technical || []
    const s = skills.soft || []
    const u = skills.tools || []
    return (Array.isArray(t) ? t.length : 0) + (Array.isArray(s) ? s.length : 0) + (Array.isArray(u) ? u.length : 0)
  }
  return 0
}

const ACTION_VERBS = [
  'built', 'led', 'designed', 'improved', 'created', 'developed', 'implemented',
  'managed', 'delivered', 'achieved', 'increased', 'reduced', 'launched', 'established',
  'optimized', 'coordinated', 'executed', 'drove', 'spearheaded', 'transformed',
]
function summaryHasActionVerbs(summary) {
  if (!summary || typeof summary !== 'string') return false
  const lower = summary.toLowerCase()
  return ACTION_VERBS.some((verb) => lower.includes(verb))
}

function hasExperienceWithBullets(experience) {
  if (!Array.isArray(experience) || experience.length === 0) return false
  return experience.some((e) => (e.details || '').trim().length > 0)
}

function hasEducationEntry(education) {
  if (!Array.isArray(education) || education.length === 0) return false
  return education.some((e) => (e.school || e.degree || e.dates || '').trim().length > 0)
}

/** Criterion keys and their point value for suggestions. */
export const ATS_CRITERIA = [
  { key: 'name', points: 10, label: 'Add your full name', check: (r) => (r.personal?.name || '').trim().length > 0 },
  { key: 'email', points: 10, label: 'Add your email', check: (r) => (r.personal?.email || '').trim().length > 0 },
  { key: 'summaryLength', points: 10, label: 'Add a professional summary (50+ characters)', check: (r) => (r.summary || '').trim().length > 50 },
  { key: 'experienceBullets', points: 15, label: 'Add at least one experience entry with details', check: (r) => hasExperienceWithBullets(r.experience) },
  { key: 'education', points: 10, label: 'Add at least one education entry', check: (r) => hasEducationEntry(r.education) },
  { key: 'skills', points: 10, label: 'Add at least 5 skills', check: (r) => skillsCount(r.skills) >= 5 },
  { key: 'project', points: 10, label: 'Add at least one project', check: (r) => Array.isArray(r.projects) && r.projects.length >= 1 },
  { key: 'phone', points: 5, label: 'Add your phone number', check: (r) => (r.personal?.phone || '').trim().length > 0 },
  { key: 'linkedin', points: 5, label: 'Add your LinkedIn URL', check: (r) => (r.links?.linkedin || '').trim().length > 0 },
  { key: 'github', points: 5, label: 'Add your GitHub URL', check: (r) => (r.links?.github || '').trim().length > 0 },
  { key: 'actionVerbs', points: 10, label: 'Use action verbs in your summary (e.g. built, led, designed)', check: (r) => summaryHasActionVerbs(r.summary) },
]

export function computeATSScore(resume) {
  if (resume == null || typeof resume !== 'object') return 0
  let score = 0
  try {
    for (const { check, points } of ATS_CRITERIA) {
      if (check(resume)) score += points
    }
  } catch (_) {
    return 0
  }
  const n = Math.min(100, Math.max(0, Number(score)))
  return n !== n ? 0 : n
}

/** Missing items that would increase score, with points. Safe for null/undefined. */
export function getATSSuggestions(resume) {
  if (resume == null || typeof resume !== 'object') {
    return ATS_CRITERIA.map((c) => `${c.label} (+${c.points} points)`)
  }
  try {
    return ATS_CRITERIA
      .filter((c) => !c.check(resume))
      .map((c) => `${c.label} (+${c.points} points)`)
  } catch (_) {
    return ATS_CRITERIA.map((c) => `${c.label} (+${c.points} points)`)
  }
}

/** Band for display: 0-40 red, 41-70 amber, 71-100 green. Safe for NaN/undefined. */
export function getATSScoreBand(score) {
  const n = Number(score)
  if (n !== n || n < 0) return { color: '#dc2626', label: 'Needs Work' }
  if (n <= 40) return { color: '#dc2626', label: 'Needs Work' }
  if (n <= 70) return { color: '#d97706', label: 'Getting There' }
  return { color: '#16a34a', label: 'Strong Resume' }
}

// Legacy exports for any existing callers
export function getTopImprovements(resume) {
  return getATSSuggestions(resume).slice(0, 5)
}
