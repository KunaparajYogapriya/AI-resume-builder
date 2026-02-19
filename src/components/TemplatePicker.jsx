import { useTemplate } from '../context/TemplateContext'

const THUMB_WIDTH = 120
const thumbBase = {
  width: THUMB_WIDTH,
  height: Math.round(THUMB_WIDTH * 1.3),
  borderRadius: 'var(--radius)',
  border: '2px solid var(--color-muted)',
  cursor: 'pointer',
  overflow: 'hidden',
  flexShrink: 0,
  position: 'relative',
  background: 'var(--color-bg)',
}

/** Layout sketches for each template (simplified preview) */
function ClassicThumb() {
  return (
    <div style={{ padding: 8, height: '100%', display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ height: 10, background: 'var(--color-text)', borderRadius: 2 }} />
      <div style={{ height: 6, background: 'var(--color-muted)', borderRadius: 2, width: '80%' }} />
      <div style={{ borderBottom: '1px solid var(--color-muted)', marginTop: 4 }} />
      <div style={{ height: 6, background: 'var(--color-muted)', borderRadius: 2, width: '60%' }} />
      <div style={{ height: 5, background: 'var(--color-bg)', border: '1px solid var(--color-muted)', borderRadius: 2 }} />
      <div style={{ borderBottom: '1px solid var(--color-muted)', marginTop: 2 }} />
      <div style={{ height: 6, background: 'var(--color-muted)', borderRadius: 2, width: '50%' }} />
      <div style={{ height: 5, background: 'var(--color-bg)', border: '1px solid var(--color-muted)', borderRadius: 2 }} />
    </div>
  )
}

function ModernThumb() {
  return (
    <div style={{ display: 'flex', height: '100%' }}>
      <div style={{ width: '32%', background: 'var(--color-accent)', padding: 6, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ height: 8, background: 'rgba(255,255,255,0.9)', borderRadius: 2 }} />
        <div style={{ height: 4, background: 'rgba(255,255,255,0.6)', borderRadius: 2, width: '90%' }} />
        <div style={{ flex: 1, marginTop: 4 }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,0.5)', borderRadius: 2, marginBottom: 4 }} />
          <div style={{ height: 4, background: 'rgba(255,255,255,0.5)', borderRadius: 2, width: '80%' }} />
        </div>
      </div>
      <div style={{ flex: 1, padding: 6, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ height: 6, background: 'var(--color-muted)', borderRadius: 2, width: '70%' }} />
        <div style={{ height: 4, background: 'var(--color-bg)', border: '1px solid var(--color-muted)', borderRadius: 2 }} />
        <div style={{ height: 6, background: 'var(--color-muted)', borderRadius: 2, width: '50%' }} />
        <div style={{ height: 4, background: 'var(--color-bg)', border: '1px solid var(--color-muted)', borderRadius: 2 }} />
      </div>
    </div>
  )
}

function MinimalThumb() {
  return (
    <div style={{ padding: 14, height: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ height: 12, background: 'var(--color-text)', borderRadius: 2 }} />
      <div style={{ height: 6, background: 'var(--color-muted)', borderRadius: 2, width: '85%' }} />
      <div style={{ height: 8, background: 'var(--color-muted)', borderRadius: 2, width: '40%' }} />
      <div style={{ height: 5, background: 'var(--color-bg)', borderRadius: 2 }} />
      <div style={{ height: 8, background: 'var(--color-muted)', borderRadius: 2, width: '35%' }} />
      <div style={{ height: 5, background: 'var(--color-bg)', borderRadius: 2 }} />
    </div>
  )
}

const thumbComponents = {
  classic: ClassicThumb,
  modern: ModernThumb,
  minimal: MinimalThumb,
}

const templateLabels = {
  classic: 'Classic',
  modern: 'Modern',
  minimal: 'Minimal',
}

export function TemplatePicker() {
  const { template, setTemplate, accentColorKey, setAccentColor, themeColors } = useTemplate()

  return (
    <div style={{ marginBottom: 'var(--space-24)' }}>
      <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', marginBottom: 'var(--space-8)' }}>
        Template
      </p>
      <div style={{ display: 'flex', gap: 'var(--space-16)', marginBottom: 'var(--space-24)', flexWrap: 'wrap' }}>
        {['classic', 'modern', 'minimal'].map((id) => {
          const isActive = template === id
          const Thumb = thumbComponents[id]
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTemplate(id)}
              style={{
                ...thumbBase,
                borderColor: isActive ? '#2563eb' : 'var(--color-muted)',
                borderWidth: isActive ? 2 : 1,
                outline: 'none',
              }}
              title={templateLabels[id]}
            >
              <Thumb />
              {isActive && (
                <span
                  style={{
                    position: 'absolute',
                    top: 4,
                    right: 4,
                    width: 18,
                    height: 18,
                    borderRadius: '50%',
                    background: '#2563eb',
                    color: '#fff',
                    fontSize: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                  }}
                >
                  ✓
                </span>
              )}
            </button>
          )
        })}
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', marginBottom: 'var(--space-8)' }}>
        Color theme
      </p>
      <div style={{ display: 'flex', gap: 'var(--space-12)', alignItems: 'center', flexWrap: 'wrap' }}>
        {Object.entries(themeColors).map(([key, hsl]) => (
          <button
            key={key}
            type="button"
            onClick={() => setAccentColor(key)}
            title={key}
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: hsl,
              border: accentColorKey === key ? '2px solid #2563eb' : '2px solid transparent',
              cursor: 'pointer',
              flexShrink: 0,
              boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
            }}
          />
        ))}
      </div>
    </div>
  )
}
