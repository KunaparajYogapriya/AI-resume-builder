export function TopBar({ projectTitle = 'AI Resume Builder', stepLabel, statusBadge }) {
  return (
    <header
      style={{
        background: 'var(--color-bg)',
        padding: 'var(--space-16) var(--space-24)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--color-muted)',
        minHeight: 'var(--space-40)',
      }}
    >
      <div style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--color-text)' }}>
        {projectTitle}
      </div>
      <div
        style={{
          flex: 1,
          textAlign: 'center',
          color: 'var(--color-muted)',
          fontSize: '0.9rem',
        }}
      >
        {stepLabel || '—'}
      </div>
      <div>
        {statusBadge != null ? (
          <span
            style={{
              display: 'inline-block',
              padding: 'var(--space-8) var(--space-16)',
              borderRadius: 8,
              fontSize: '0.8rem',
              background: statusBadge === 'shipped' ? '#16a34a' : 'var(--color-muted)',
              color: 'var(--color-bg)',
            }}
          >
            {statusBadge === 'shipped' ? 'Shipped' : statusBadge === 'done' ? 'Done' : 'In Progress'}
          </span>
        ) : null}
      </div>
    </header>
  )
}
