import { useTemplate } from '../context/TemplateContext'

const tabs = [
  { id: 'classic', label: 'Classic' },
  { id: 'modern', label: 'Modern' },
  { id: 'minimal', label: 'Minimal' },
]

export function TemplateTabs() {
  const { template, setTemplate } = useTemplate()

  return (
    <div
      style={{
        display: 'flex',
        gap: 'var(--space-8)',
        marginBottom: 'var(--space-16)',
      }}
    >
      {tabs.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          onClick={() => setTemplate(id)}
          style={{
            padding: 'var(--space-8) var(--space-16)',
            background: template === id ? 'var(--color-text)' : 'var(--color-bg)',
            color: template === id ? 'var(--color-bg)' : 'var(--color-text)',
            border: '1px solid var(--color-muted)',
            fontSize: '0.85rem',
          }}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
