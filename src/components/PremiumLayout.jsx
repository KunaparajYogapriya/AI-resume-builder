import { TopBar } from './TopBar'
import { ContextHeader } from './ContextHeader'
import { BuildPanel } from './BuildPanel'
import { ProofFooter } from './ProofFooter'

export function PremiumLayout({
  projectTitle = 'AI Resume Builder',
  stepNumber,
  stepLabel,
  statusBadge,
  contextTitle,
  contextSubtitle,
  children,
  buildPanelStepIndex,
  buildPanelCopyContent,
  showBuildPanel = true,
}) {
  const stepText = stepNumber != null ? `Project 3 — Step ${stepNumber} of 8` : stepLabel

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}
    >
      <TopBar
        projectTitle={projectTitle}
        stepLabel={stepText}
        statusBadge={statusBadge}
      />
      <ContextHeader title={contextTitle} subtitle={contextSubtitle} />
      <div
        style={{
          flex: 1,
          display: 'flex',
          overflow: 'hidden',
        }}
      >
        <main
          style={{
            flex: 1,
            width: showBuildPanel ? '70%' : '100%',
            overflow: 'auto',
            padding: 'var(--space-24)',
            background: 'var(--color-bg)',
          }}
        >
          {children}
        </main>
        {showBuildPanel && buildPanelStepIndex != null && (
          <BuildPanel
            stepIndex={buildPanelStepIndex}
            copyContent={buildPanelCopyContent}
          />
        )}
      </div>
      <ProofFooter />
    </div>
  )
}
