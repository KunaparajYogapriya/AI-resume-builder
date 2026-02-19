import { createContext, useContext, useState, useCallback, useMemo } from 'react'

const ARTIFACT_KEYS = [
  'rb_step_1_artifact',
  'rb_step_2_artifact',
  'rb_step_3_artifact',
  'rb_step_4_artifact',
  'rb_step_5_artifact',
  'rb_step_6_artifact',
  'rb_step_7_artifact',
  'rb_step_8_artifact',
]

const STEP_ROUTES = [
  '/rb/01-problem',
  '/rb/02-market',
  '/rb/03-architecture',
  '/rb/04-hld',
  '/rb/05-lld',
  '/rb/06-build',
  '/rb/07-test',
  '/rb/08-ship',
]

const RB_FINAL_SUBMISSION_KEY = 'rb_final_submission'
const RB_CHECKLIST_KEY = 'rb_checklist'

function loadFinalSubmission() {
  try {
    const raw = localStorage.getItem(RB_FINAL_SUBMISSION_KEY)
    let lovable = ''
    let github = ''
    let deploy = ''
    if (raw) {
      const data = JSON.parse(raw)
      if (data && typeof data === 'object') {
        lovable = typeof data.lovable === 'string' ? data.lovable : ''
        github = typeof data.github === 'string' ? data.github : ''
        deploy = typeof data.deploy === 'string' ? data.deploy : ''
      }
    }
    if (!lovable && !github && !deploy) {
      lovable = localStorage.getItem('rb_proof_lovable') || ''
      github = localStorage.getItem('rb_proof_github') || ''
      deploy = localStorage.getItem('rb_proof_deploy') || ''
    }
    return { lovable, github, deploy }
  } catch (_) {
    return { lovable: '', github: '', deploy: '' }
  }
}

function loadChecklist() {
  try {
    const raw = localStorage.getItem(RB_CHECKLIST_KEY)
    if (!raw) return Array(10).fill(false)
    const arr = JSON.parse(raw)
    if (!Array.isArray(arr) || arr.length !== 10) return Array(10).fill(false)
    return arr.map((v) => Boolean(v))
  } catch (_) {
    return Array(10).fill(false)
  }
}

const BuildContext = createContext(null)

export function BuildProvider({ children }) {
  const [artifacts, setArtifacts] = useState(() => {
    const stored = {}
    ARTIFACT_KEYS.forEach((key) => {
      try {
        const v = localStorage.getItem(key)
        if (v) stored[key] = JSON.parse(v)
      } catch (_) {}
    })
    return stored
  })

  const [proofLinks, setProofLinks] = useState(loadFinalSubmission)
  const [checklistStatus, setChecklistStatus] = useState(loadChecklist)

  const setArtifact = useCallback((stepIndex, value) => {
    const key = ARTIFACT_KEYS[stepIndex]
    if (!key) return
    setArtifacts((prev) => {
      const next = { ...prev, [key]: value }
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch (_) {}
      return next
    })
  }, [])

  const setProofLink = useCallback((field, value) => {
    const s = typeof value === 'string' ? value : ''
    setProofLinks((prev) => {
      const next = { ...prev, [field]: s }
      try {
        localStorage.setItem(RB_FINAL_SUBMISSION_KEY, JSON.stringify(next))
      } catch (_) {}
      return next
    })
  }, [])

  const setChecklistItem = useCallback((index, value) => {
    setChecklistStatus((prev) => {
      const next = [...prev]
      next[index] = Boolean(value)
      try {
        localStorage.setItem(RB_CHECKLIST_KEY, JSON.stringify(next))
      } catch (_) {}
      return next
    })
  }, [])

  const hasArtifactForStep = useCallback(
    (stepIndex) => {
      const key = ARTIFACT_KEYS[stepIndex]
      const v = artifacts[key]
      return v != null && (typeof v === 'string' ? v.trim() !== '' : true)
    },
    [artifacts]
  )

  const allChecklistPassed = useMemo(
    () => checklistStatus.length === 10 && checklistStatus.every(Boolean),
    [checklistStatus]
  )

  const canProceedFromStep = useCallback(
    (stepIndex) => {
      if (!hasArtifactForStep(stepIndex)) return false
      if (stepIndex === 6) return allChecklistPassed
      return true
    },
    [hasArtifactForStep, allChecklistPassed]
  )

  const stepStatus = useMemo(
    () => ARTIFACT_KEYS.map((_, i) => hasArtifactForStep(i)),
    [artifacts, hasArtifactForStep]
  )

  const allStepsComplete = useMemo(() => stepStatus.every(Boolean), [stepStatus])

  const isProofLinkValid = useCallback((url) => {
    if (typeof url !== 'string' || !url.trim()) return false
    try {
      const u = new URL(url.trim())
      return u.protocol === 'http:' || u.protocol === 'https:'
    } catch (_) {
      return false
    }
  }, [])

  const allProofLinksValid = useMemo(
    () =>
      isProofLinkValid(proofLinks.lovable) &&
      isProofLinkValid(proofLinks.github) &&
      isProofLinkValid(proofLinks.deploy),
    [proofLinks, isProofLinkValid]
  )

  const isShipped = useMemo(
    () => allStepsComplete && allChecklistPassed && allProofLinksValid,
    [allStepsComplete, allChecklistPassed, allProofLinksValid]
  )

  return (
    <BuildContext.Provider
      value={{
        artifacts,
        setArtifact,
        proofLinks,
        setProofLink,
        checklistStatus,
        setChecklistItem,
        ARTIFACT_KEYS,
        STEP_ROUTES,
        hasArtifactForStep,
        canProceedFromStep,
        stepStatus,
        allStepsComplete,
        allChecklistPassed,
        allProofLinksValid,
        isProofLinkValid,
        isShipped,
      }}
    >
      {children}
    </BuildContext.Provider>
  )
}

export function useBuild() {
  const ctx = useContext(BuildContext)
  if (!ctx) throw new Error('useBuild must be used within BuildProvider')
  return ctx
}
