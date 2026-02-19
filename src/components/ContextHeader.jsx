export function ContextHeader({ title, subtitle }) {
  return (
    <div
      style={{
        background: 'var(--color-bg)',
        padding: 'var(--space-16) var(--space-24)',
        borderBottom: '1px solid var(--color-muted)',
      }}
    >
      <h1
        className="heading-serif"
        style={{
          fontSize: '1.25rem',
          fontWeight: 600,
          color: 'var(--color-text)',
          letterSpacing: '0.04em',
          marginBottom: subtitle ? 'var(--space-8)' : 0,
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          style={{
            fontSize: '0.85rem',
            color: 'var(--color-muted)',
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
