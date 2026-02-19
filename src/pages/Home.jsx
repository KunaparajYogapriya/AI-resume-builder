import { Link } from 'react-router-dom'
import { ResumeLayout } from '../components/ResumeLayout'

export function Home() {
  return (
    <ResumeLayout>
      <div
        style={{
          maxWidth: 720,
          margin: '0 auto',
          padding: 'var(--space-64) var(--space-24)',
          textAlign: 'center',
        }}
      >
        <h1
          className="heading-serif"
          style={{
            fontSize: '2rem',
            lineHeight: 1.2,
            marginBottom: 'var(--space-24)',
            letterSpacing: '0.04em',
            color: 'var(--color-text)',
          }}
        >
          Build a Resume That Gets Read.
        </h1>
        <p
          style={{
            fontSize: '1.05rem',
            color: 'var(--color-muted)',
            marginBottom: 'var(--space-40)',
            lineHeight: 1.5,
          }}
        >
          One clear layout. Premium typography. Ready for your next step.
        </p>
        <Link
          to="/builder"
          style={{
            display: 'inline-block',
            padding: 'var(--space-16) var(--space-24)',
            background: 'var(--color-accent)',
            color: 'var(--color-bg)',
            borderRadius: 'var(--radius)',
            fontSize: '1rem',
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          Start Building
        </Link>
      </div>
    </ResumeLayout>
  )
}
