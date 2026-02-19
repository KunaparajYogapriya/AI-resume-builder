import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useBuild } from '../context/BuildContext'
import { PremiumLayout } from '../components/PremiumLayout'

const STEP_NAMES = [
  '01 Problem',
  '02 Market',
  '03 Architecture',
  '04 HLD',
  '05 LLD',
  '06 Build',
  '07 Test',
  '08 Ship',
]

const CHECKLIST_LABELS = [
  'Form sections save to localStorage',
  'Live preview updates in real-time',
  'Template switching preserves data',
  'Color theme persists after refresh',
  'ATS score calculates correctly',
  'Score updates live on edit',
  'Export buttons work (copy/download)',
  'Empty states handled gracefully',
  'Mobile responsive layout works',
  'No console errors on any page',
]

const sectionHeading = {
  fontSize: '1rem',
  marginBottom: 'var(--space-16)',
  letterSpacing: '0.04em',
  color: 'var(--color-text)',
  fontFamily: 'Georgia, "Times New Roman", serif',
}

const inputStyle = {
  width: '100%',
  padding: 'var(--space-12) var(--space-16)',
  border: '1px solid var(--color-muted)',
  borderRadius: 'var(--radius)',
  background: 'var(--color-bg)',
  color: 'var(--color-text)',
  fontSize: '0.95rem',
}

export function RbProof() {
  const {
    stepStatus,
    STEP_ROUTES,
    proofLinks,
    setProofLink,
    checklistStatus,
    setChecklistItem,
    isProofLinkValid,
    isShipped,
  } = useBuild()
  const [copied, setCopied] = useState(false)

  const lovableValid = proofLinks.lovable.trim() === '' || isProofLinkValid(proofLinks.lovable)
  const githubValid = proofLinks.github.trim() === '' || isProofLinkValid(proofLinks.github)
  const deployValid = proofLinks.deploy.trim() === '' || isProofLinkValid(proofLinks.deploy)

  const finalSubmissionText = [
    '------------------------------------------',
    'AI Resume Builder — Final Submission',
    '',
    `Lovable Project: ${proofLinks.lovable || '(not provided)'}`,
    `GitHub Repository: ${proofLinks.github || '(not provided)'}`,
    `Live Deployment: ${proofLinks.deploy || '(not provided)'}`,
    '',
    'Core Capabilities:',
    '- Structured resume builder',
    '- Deterministic ATS scoring',
    '- Template switching',
    '- PDF export with clean formatting',
    '- Persistence + validation checklist',
    '------------------------------------------',
  ].join('\n')

  const handleCopyFinal = () => {
    navigator.clipboard.writeText(finalSubmissionText).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <PremiumLayout
      projectTitle="AI Resume Builder"
      stepLabel="Project 3 — Proof & submission"
      contextTitle="Proof & submission"
      contextSubtitle="Complete all 8 steps, pass the 10-item checklist, and provide proof links to mark as Shipped."
      statusBadge={isShipped ? 'shipped' : 'In Progress'}
      showBuildPanel={false}
    >
      <div style={{ maxWidth: 720 }}>
        {isShipped && (
          <section
            style={{
              marginBottom: 'var(--space-24)',
              padding: 'var(--space-24)',
              background: 'var(--color-bg)',
              border: '1px solid var(--color-muted)',
              borderRadius: 'var(--radius)',
            }}
          >
            <p
              style={{
                fontSize: '1.1rem',
                color: 'var(--color-text)',
                margin: 0,
                fontWeight: 500,
              }}
            >
              Project 3 Shipped Successfully.
            </p>
          </section>
        )}

        <section style={{ marginBottom: 'var(--space-24)' }}>
          <h2 className="heading-serif" style={sectionHeading}>
            A) Step Completion Overview
          </h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {STEP_NAMES.map((name, i) => (
              <li
                key={name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-16)',
                  padding: 'var(--space-12) 0',
                  borderBottom: '1px solid var(--color-muted)',
                }}
              >
                <span
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: stepStatus[i] ? '#16a34a' : 'var(--color-muted)',
                    color: 'var(--color-bg)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                  }}
                >
                  {stepStatus[i] ? '✓' : i + 1}
                </span>
                <Link to={STEP_ROUTES[i]} style={{ flex: 1, color: 'var(--color-accent)', fontSize: '0.95rem' }}>
                  {name}
                </Link>
                <span style={{ color: 'var(--color-muted)', fontSize: '0.85rem' }}>
                  {stepStatus[i] ? 'Completed' : 'Pending'}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section style={{ marginBottom: 'var(--space-24)' }}>
          <h2 className="heading-serif" style={sectionHeading}>
            B) Artifact Collection (Required to mark Shipped)
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)', marginBottom: 'var(--space-16)' }}>
            Provide valid URLs for all three links. Stored in localStorage under <code>rb_final_submission</code>.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: 'var(--space-8)', color: 'var(--color-text)' }}>
                Lovable Project Link
              </label>
              <input
                type="url"
                value={proofLinks.lovable}
                onChange={(e) => setProofLink('lovable', e.target.value)}
                placeholder="https://..."
                style={{ ...inputStyle, borderColor: !lovableValid ? '#dc2626' : undefined }}
              />
              {!lovableValid && (
                <p style={{ fontSize: '0.8rem', color: '#dc2626', marginTop: 'var(--space-8)' }}>Enter a valid URL (e.g. https://...)</p>
              )}
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: 'var(--space-8)', color: 'var(--color-text)' }}>
                GitHub Repository Link
              </label>
              <input
                type="url"
                value={proofLinks.github}
                onChange={(e) => setProofLink('github', e.target.value)}
                placeholder="https://github.com/..."
                style={{ ...inputStyle, borderColor: !githubValid ? '#dc2626' : undefined }}
              />
              {!githubValid && (
                <p style={{ fontSize: '0.8rem', color: '#dc2626', marginTop: 'var(--space-8)' }}>Enter a valid URL (e.g. https://github.com/...)</p>
              )}
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: 'var(--space-8)', color: 'var(--color-text)' }}>
                Deployed URL
              </label>
              <input
                type="url"
                value={proofLinks.deploy}
                onChange={(e) => setProofLink('deploy', e.target.value)}
                placeholder="https://..."
                style={{ ...inputStyle, borderColor: !deployValid ? '#dc2626' : undefined }}
              />
              {!deployValid && (
                <p style={{ fontSize: '0.8rem', color: '#dc2626', marginTop: 'var(--space-8)' }}>Enter a valid URL (e.g. https://...)</p>
              )}
            </div>
          </div>
        </section>

        <section style={{ marginBottom: 'var(--space-24)' }}>
          <h2 className="heading-serif" style={sectionHeading}>
            Checklist (10 tests — all required for Shipped)
          </h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {CHECKLIST_LABELS.map((label, i) => (
              <li
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-12)',
                  padding: 'var(--space-8) 0',
                  borderBottom: '1px solid var(--color-muted)',
                }}
              >
                <input
                  type="checkbox"
                  id={`check-${i}`}
                  checked={checklistStatus[i] || false}
                  onChange={(e) => setChecklistItem(i, e.target.checked)}
                  style={{ width: 18, height: 18 }}
                />
                <label htmlFor={`check-${i}`} style={{ flex: 1, fontSize: '0.9rem', color: 'var(--color-text)' }}>
                  {label}
                </label>
                {checklistStatus[i] && <span style={{ fontSize: '0.8rem', color: '#16a34a' }}>Passed</span>}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="heading-serif" style={sectionHeading}>
            Final Submission Export
          </h2>
          <button
            type="button"
            onClick={handleCopyFinal}
            style={{
              padding: 'var(--space-12) var(--space-24)',
              background: 'var(--color-accent)',
              color: 'var(--color-bg)',
              borderRadius: 'var(--radius)',
              fontSize: '0.95rem',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            {copied ? 'Copied!' : 'Copy Final Submission'}
          </button>
        </section>
      </div>
    </PremiumLayout>
  )
}
