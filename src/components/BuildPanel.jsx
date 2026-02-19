import { useState } from 'react'
import { useBuild } from '../context/BuildContext'

export function BuildPanel({ stepIndex, copyContent = '', stepTitle }) {
  const { setArtifact, hasArtifactForStep } = useBuild()
  const [outcome, setOutcome] = useState(null)
  const [screenshot, setScreenshot] = useState('')

  const handleCopy = () => {
    if (!copyContent) return
    navigator.clipboard.writeText(copyContent)
  }

  const markWorked = () => {
    setOutcome('worked')
    setArtifact(stepIndex, { type: 'worked', at: new Date().toISOString() })
  }

  const markError = () => {
    setOutcome('error')
    setArtifact(stepIndex, { type: 'error', at: new Date().toISOString() })
  }

  const addScreenshot = () => {
    const value = screenshot.trim()
    if (value) {
      setArtifact(stepIndex, { type: 'screenshot', url: value, at: new Date().toISOString() })
      setOutcome('screenshot')
    }
  }

  const hasArtifact = hasArtifactForStep(stepIndex)

  return (
    <aside
      style={{
        width: '30%',
        minWidth: 256,
        background: 'var(--color-bg)',
        borderLeft: '1px solid var(--color-muted)',
        padding: 'var(--space-16)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-16)',
        overflow: 'auto',
      }}
    >
      <div
        style={{
          fontSize: '0.9rem',
          fontWeight: 600,
          color: 'var(--color-muted)',
        }}
      >
        Build panel
      </div>

      <label style={{ fontSize: '0.85rem', color: 'var(--color-text)' }}>
        Copy this into Lovable
      </label>
      <textarea
        value={copyContent}
        readOnly
        rows={6}
        style={{
          width: '100%',
          padding: 'var(--space-16)',
          resize: 'vertical',
          fontSize: '0.8rem',
        }}
      />
      <button
        type="button"
        onClick={handleCopy}
        style={{
          padding: 'var(--space-8) var(--space-16)',
          background: 'var(--color-accent)',
          color: 'var(--color-bg)',
          alignSelf: 'flex-start',
        }}
      >
        Copy
      </button>

      <a
        href="https://lovable.dev"
        target="_blank"
        rel="noopener noreferrer"
        style={{ fontSize: '0.9rem' }}
      >
        Build in Lovable →
      </a>

      <div
        style={{
          marginTop: 'var(--space-8)',
          paddingTop: 'var(--space-16)',
          borderTop: '1px solid var(--color-muted)',
        }}
      >
        <div
          style={{
            fontSize: '0.85rem',
            marginBottom: 'var(--space-8)',
            color: 'var(--color-text)',
          }}
        >
          Confirm:
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-8)', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={markWorked}
            style={{
              padding: 'var(--space-8) var(--space-16)',
              background: outcome === 'worked' ? 'var(--color-muted)' : 'var(--color-bg)',
              color: outcome === 'worked' ? 'var(--color-bg)' : 'var(--color-text)',
              border: '1px solid var(--color-muted)',
            }}
          >
            It Worked
          </button>
          <button
            type="button"
            onClick={markError}
            style={{
              padding: 'var(--space-8) var(--space-16)',
              background: outcome === 'error' ? 'var(--color-muted)' : 'var(--color-bg)',
              color: outcome === 'error' ? 'var(--color-bg)' : 'var(--color-text)',
              border: '1px solid var(--color-muted)',
            }}
          >
            Error
          </button>
        </div>
        <div
          style={{
            marginTop: 'var(--space-16)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-8)',
          }}
        >
          <input
            type="text"
            placeholder="Screenshot URL"
            value={screenshot}
            onChange={(e) => setScreenshot(e.target.value)}
            style={{
              padding: 'var(--space-8) var(--space-16)',
              width: '100%',
              fontSize: '0.85rem',
            }}
          />
          <button
            type="button"
            onClick={addScreenshot}
            style={{
              padding: 'var(--space-8) var(--space-16)',
              background: 'var(--color-bg)',
              color: 'var(--color-text)',
              border: '1px solid var(--color-muted)',
            }}
          >
            Add Screenshot
          </button>
        </div>
      </div>

      {hasArtifact && (
        <div
          style={{
            marginTop: 'var(--space-8)',
            padding: 'var(--space-8)',
            background: 'transparent',
            borderRadius: 8,
            fontSize: '0.8rem',
            color: 'var(--color-muted)',
            border: '1px solid var(--color-muted)',
          }}
        >
          ✓ Artifact recorded — Next step unlocked
        </div>
      )}
    </aside>
  )
}
