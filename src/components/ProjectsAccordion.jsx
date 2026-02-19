import { useState } from 'react'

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
  marginBottom: 'var(--space-16)',
}
const labelStyle = { display: 'block', fontSize: '0.85rem', marginBottom: 'var(--space-8)', color: 'var(--color-text)' }
const DESC_MAX = 200

function TagInput({ value = [], onChange, placeholder }) {
  const [input, setInput] = useState('')
  const list = Array.isArray(value) ? value : []

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      const s = input.trim()
      if (s && !list.includes(s)) {
        onChange([...list, s])
        setInput('')
      }
    }
  }

  const remove = (i) => onChange(list.filter((_, idx) => idx !== i))

  return (
    <div style={{ marginBottom: 'var(--space-16)' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)', marginBottom: 'var(--space-8)' }}>
        {list.map((t, i) => (
          <span
            key={`${t}-${i}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-8)',
              padding: 'var(--space-8) var(--space-12)',
              background: 'var(--color-bg)',
              border: '1px solid var(--color-muted)',
              borderRadius: 'var(--radius)',
              fontSize: '0.85rem',
            }}
          >
            {t}
            <button type="button" onClick={() => remove(i)} style={{ background: 'none', padding: 0, color: 'var(--color-muted)' }}>
              ×
            </button>
          </span>
        ))}
      </div>
      <input
        type="text"
        placeholder={placeholder}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        style={fieldStyle}
      />
    </div>
  )
}

export function ProjectsAccordion({ projects, addProject, removeProject, updateProject }) {
  const [openId, setOpenId] = useState(projects[0]?.id ?? null)

  return (
    <section style={{ marginBottom: 'var(--space-24)' }}>
      <h2 style={sectionHeading}>Projects</h2>
      {projects.map((p) => {
        const title = p.title?.trim() || 'Untitled Project'
        const isOpen = openId === p.id
        return (
          <div
            key={p.id}
            style={{
              border: '1px solid var(--color-muted)',
              borderRadius: 'var(--radius)',
              marginBottom: 'var(--space-16)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: 'var(--space-16)',
                background: 'var(--color-bg)',
                cursor: 'pointer',
              }}
              onClick={() => setOpenId(isOpen ? null : p.id)}
              onKeyDown={(e) => e.key === 'Enter' && setOpenId(isOpen ? null : p.id)}
              role="button"
              tabIndex={0}
            >
              <span style={{ fontWeight: 600 }}>{title}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeProject(p.id)
                  }}
                  style={{ fontSize: '0.85rem', color: 'var(--color-muted)', background: 'none', padding: 'var(--space-8)' }}
                >
                  Delete
                </button>
                <span style={{ color: 'var(--color-muted)' }}>{isOpen ? '−' : '+'}</span>
              </div>
            </div>
            {isOpen && (
              <div style={{ padding: 'var(--space-16)', borderTop: '1px solid var(--color-muted)' }}>
                <label style={labelStyle}>Project Title</label>
                <input
                  placeholder="Project title"
                  value={p.title || ''}
                  onChange={(e) => updateProject(p.id, 'title', e.target.value)}
                  style={fieldStyle}
                />
                <label style={labelStyle}>Description (max 200 characters)</label>
                <textarea
                  placeholder="Brief description"
                  value={p.description || ''}
                  onChange={(e) => updateProject(p.id, 'description', e.target.value.slice(0, DESC_MAX))}
                  rows={3}
                  style={{ ...fieldStyle, resize: 'vertical' }}
                />
                <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)', marginTop: '-var(--space-8)', marginBottom: 'var(--space-16)' }}>
                  {(p.description || '').length} / {DESC_MAX}
                </p>
                <label style={labelStyle}>Tech Stack (type and press Enter)</label>
                <TagInput
                  value={p.techStack || []}
                  onChange={(arr) => updateProject(p.id, 'techStack', arr)}
                  placeholder="e.g. React, Node.js"
                />
                <label style={labelStyle}>Live URL (optional)</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={p.liveUrl || ''}
                  onChange={(e) => updateProject(p.id, 'liveUrl', e.target.value)}
                  style={fieldStyle}
                />
                <label style={labelStyle}>GitHub URL (optional)</label>
                <input
                  type="url"
                  placeholder="https://github.com/..."
                  value={p.githubUrl || ''}
                  onChange={(e) => updateProject(p.id, 'githubUrl', e.target.value)}
                  style={fieldStyle}
                />
              </div>
            )}
          </div>
        )
      })}
      <button
        type="button"
        onClick={addProject}
        style={{
          padding: 'var(--space-8) var(--space-16)',
          border: '1px solid var(--color-muted)',
          background: 'var(--color-bg)',
          color: 'var(--color-text)',
          fontSize: '0.9rem',
        }}
      >
        + Add Project
      </button>
    </section>
  )
}
