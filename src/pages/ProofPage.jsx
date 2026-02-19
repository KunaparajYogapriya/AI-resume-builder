import { ResumeLayout } from '../components/ResumeLayout'

export function ProofPage() {
  return (
    <ResumeLayout>
      <div
        style={{
          maxWidth: 720,
          margin: '0 auto',
          padding: 'var(--space-64) var(--space-24)',
        }}
      >
        <h1
          className="heading-serif"
          style={{
            fontSize: '1.5rem',
            letterSpacing: '0.04em',
            marginBottom: 'var(--space-24)',
            color: 'var(--color-text)',
          }}
        >
          Proof
        </h1>
        <p style={{ color: 'var(--color-muted)', lineHeight: 1.5 }}>
          Placeholder for artifacts and proof of work.
        </p>
      </div>
    </ResumeLayout>
  )
}
