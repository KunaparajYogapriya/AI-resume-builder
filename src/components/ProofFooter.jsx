import { Link } from 'react-router-dom'

export function ProofFooter() {
  return (
    <footer
      style={{
        background: 'var(--color-bg)',
        padding: 'var(--space-16) var(--space-24)',
        borderTop: '1px solid var(--color-muted)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-16)',
        minHeight: 'var(--space-40)',
      }}
    >
      <Link to="/rb/proof" style={{ fontSize: '0.9rem' }}>
        Proof & submission
      </Link>
    </footer>
  )
}
