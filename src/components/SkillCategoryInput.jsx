import { useState, useEffect } from 'react'

const sectionHeading = {
  fontFamily: 'Georgia, "Times New Roman", serif',
  fontSize: '1rem',
  letterSpacing: '0.04em',
  marginBottom: 'var(--space-16)',
  color: 'var(--color-text)',
}
const fieldStyle = {
  width: '100%',
  padding: 'var(--space-8) var(--space-16)',
  marginBottom: 'var(--space-8)',
}
const pillWrap = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--space-8)',
  marginBottom: 'var(--space-8)',
  maxHeight: 200,
  overflowY: 'auto',
}
const pill = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 'var(--space-8)',
  padding: 'var(--space-8) var(--space-12)',
  background: 'var(--color-bg)',
  border: '1px solid var(--color-muted)',
  borderRadius: 'var(--radius)',
  fontSize: '0.85rem',
}
const removeBtn = { background: 'none', padding: 0, color: 'var(--color-muted)', fontSize: '1rem', lineHeight: 1 }

const MAX_SKILLS_PER_CATEGORY = 30

export function SkillCategoryInput({ label, count, skills = [], onAdd, onRemove, maxSkills = MAX_SKILLS_PER_CATEGORY }) {
  const [input, setInput] = useState('')
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2000)
    return () => clearTimeout(t)
  }, [toast])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      const s = input.trim()
      if (!s) return
      if (skills.length >= maxSkills) {
        setToast('Max skills per category reached')
        return
      }
      const alreadyAdded = skills.some((skill) => String(skill).trim().toLowerCase() === s.toLowerCase())
      if (alreadyAdded) {
        setToast('Already added')
        return
      }
      onAdd(s)
      setInput('')
    }
  }

  return (
    <div style={{ marginBottom: 'var(--space-24)' }}>
      <h3 style={sectionHeading}>
        {label} ({count})
      </h3>
      {toast && (
        <p
          role="status"
          style={{
            fontSize: '0.8rem',
            color: 'var(--color-muted)',
            marginBottom: 'var(--space-8)',
          }}
        >
          {toast}
        </p>
      )}
      <div style={pillWrap}>
        {skills.map((s, i) => (
          <span key={`${s}-${i}`} style={pill}>
            {s}
            <button type="button" onClick={() => onRemove(i)} style={removeBtn} aria-label="Remove">
              ×
            </button>
          </span>
        ))}
      </div>
      <input
        type="text"
        placeholder="Type a skill and press Enter"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        style={fieldStyle}
      />
    </div>
  )
}
