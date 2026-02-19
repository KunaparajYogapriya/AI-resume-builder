import { Link, useNavigate } from 'react-router-dom'
import { useBuild } from '../context/BuildContext'
import { PremiumLayout } from './PremiumLayout'

const STEP_TITLES = [
  'Problem',
  'Market',
  'Architecture',
  'HLD',
  'LLD',
  'Build',
  'Test',
  'Ship',
]

export function StepPage({ stepNumber, copyContentPlaceholder }) {
  const { STEP_ROUTES, canProceedFromStep, hasArtifactForStep, allChecklistPassed } = useBuild()
  const stepIndex = stepNumber - 1
  const nextRoute = stepNumber < 8 ? STEP_ROUTES[stepNumber] : null
  const canProceed = canProceedFromStep(stepIndex)
  const hasArtifact = hasArtifactForStep(stepIndex)
  const isStep7 = stepNumber === 7
  const blockedByChecklist = isStep7 && hasArtifact && !allChecklistPassed
  const title = STEP_TITLES[stepIndex] || `Step ${stepNumber}`
  const navigate = useNavigate()

  const copyContent =
    copyContentPlaceholder ||
    `Step ${stepNumber}: ${title}\n\n(Placeholder — paste instructions or prompt for Lovable here.)`

  return (
    <PremiumLayout
      projectTitle="AI Resume Builder"
      stepNumber={stepNumber}
      stepLabel={`Project 3 — Step ${stepNumber} of 8`}
      statusBadge={hasArtifact ? 'done' : undefined}
      contextTitle={title}
      contextSubtitle="Complete this step and confirm with an artifact to unlock the next step."
      buildPanelStepIndex={stepIndex}
      buildPanelCopyContent={copyContent}
      showBuildPanel={true}
    >
      <div style={{ maxWidth: 720 }}>
        <p
          style={{
            color: 'var(--color-muted)',
            marginBottom: 'var(--space-16)',
          }}
        >
          This is step {stepNumber} of 8. Use the build panel on the right to copy content into
          Lovable, build, then confirm with &quot;It Worked&quot;, &quot;Error&quot;, or add a
          screenshot. The next step will unlock after you record an artifact.
        </p>
        <div
          style={{
            display: 'flex',
            gap: 'var(--space-16)',
            alignItems: 'center',
            marginTop: 'var(--space-24)',
          }}
        >
          {stepNumber > 1 && (
            <Link
              to={STEP_ROUTES[stepIndex - 1]}
              style={{
                padding: 'var(--space-8) var(--space-16)',
                background: 'var(--color-bg)',
                border: '1px solid var(--color-muted)',
                borderRadius: 8,
                color: 'var(--color-text)',
                fontSize: '0.9rem',
              }}
            >
              ← Previous
            </Link>
          )}
          {nextRoute ? (
            canProceed ? (
              <Link
                to={nextRoute}
                style={{
                  padding: 'var(--space-8) var(--space-16)',
                  background: 'var(--color-accent)',
                  color: 'var(--color-bg)',
                  borderRadius: 8,
                  fontSize: '0.9rem',
                }}
              >
                Next →
              </Link>
            ) : (
              <span
                style={{
                  padding: 'var(--space-8) var(--space-16)',
                  background: 'var(--color-bg)',
                  color: 'var(--color-muted)',
                  borderRadius: 8,
                  fontSize: '0.9rem',
                  cursor: 'not-allowed',
                  border: '1px solid var(--color-muted)',
                }}
              >
                {blockedByChecklist
                  ? 'Next (complete 10-item checklist on Proof page to unlock)'
                  : 'Next (upload artifact to unlock)'}
              </span>
            )
          ) : (
            canProceed && (
              <button
                type="button"
                onClick={() => navigate('/rb/proof')}
                style={{
                  padding: 'var(--space-8) var(--space-16)',
                  background: 'var(--color-accent)',
                  color: 'var(--color-bg)',
                  borderRadius: 8,
                  fontSize: '0.9rem',
                }}
              >
                Go to Proof →
              </button>
            )
          )}
        </div>
      </div>
    </PremiumLayout>
  )
}
