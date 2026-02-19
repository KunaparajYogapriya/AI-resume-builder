import { Link } from 'react-router-dom'
import { AppNav } from './AppNav'

export function ResumeLayout({ children }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        background: 'var(--color-bg)',
      }}
    >
      <header
        className="no-print"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 'var(--space-16) var(--space-24)',
          borderBottom: '1px solid var(--color-muted)',
        }}
      >
        <Link
          to="/"
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: '1.25rem',
            letterSpacing: '0.04em',
            color: 'var(--color-text)',
            textDecoration: 'none',
          }}
        >
          AI Resume Builder
        </Link>
        <AppNav />
      </header>
      <main style={{ flex: 1, overflow: 'auto' }}>{children}</main>
    </div>
  )
}
