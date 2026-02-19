import { useResume } from '../context/ResumeContext'
import { useTemplate } from '../context/TemplateContext'
import { getPreviewTemplateStyles } from '../utils/resumeTemplates'

const role = { fontWeight: 600, fontSize: '1rem' }
const meta = { fontSize: '0.9rem', color: '#666', marginTop: 'var(--space-8)' }
const body = { fontSize: '0.95rem', marginTop: 'var(--space-8)' }

function hasContent(str) {
  return str != null && typeof str === 'string' && str.trim().length > 0
}

export function PreviewResume() {
  const { resume } = useResume()
  const { template } = useTemplate()
  const t = getPreviewTemplateStyles(template)
  const { personal, summary, education, experience, projects, skills, links } = resume
  const isTwoCol = t.layout === 'twoColumn'
  const sectionTitle = t.sectionTitle || {
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: 'var(--space-16)',
    color: 'var(--color-accent)',
    borderBottom: '1px solid var(--color-accent)',
    paddingBottom: 'var(--space-8)',
  }
  const skillsObj = skills && typeof skills === 'object' && !Array.isArray(skills) ? skills : null
  const hasSkills = skillsObj
    ? (skillsObj.technical?.length || skillsObj.soft?.length || skillsObj.tools?.length)
    : (typeof skills === 'string' && hasContent(skills))

  const headerBlock = (
    <header style={{ marginBottom: t.blockMargin }}>
      <h1 style={{ fontSize: t.nameSize, letterSpacing: '0.04em', marginBottom: 'var(--space-8)' }}>{personal.name || 'Your Name'}</h1>
      <p style={{ ...meta, color: isTwoCol ? 'rgba(255,255,255,0.9)' : meta.color }}>
        {[personal.email, personal.phone, personal.location].filter(Boolean).join(' · ') ||
          'Email · Phone · Location'}
      </p>
    </header>
  )

  const skillsBlock = hasSkills && (
    <section style={{ marginBottom: t.blockMargin }}>
      <h2 style={sectionTitle}>Skills</h2>
      {typeof skills === 'object' && !Array.isArray(skills) ? (
        <>
          {skills.technical?.length > 0 && (
            <div style={{ marginBottom: 'var(--space-16)' }}>
              <p style={{ fontSize: '0.75rem', color: isTwoCol ? 'rgba(255,255,255,0.8)' : '#666', marginBottom: 'var(--space-8)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Technical Skills</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {skills.technical.map((s, i) => (
                  <span key={`t-${i}`} style={{ display: 'inline-block', padding: '2px 8px', marginRight: '8px', marginBottom: '8px', background: isTwoCol ? 'rgba(255,255,255,0.2)' : '#f0f0f0', border: `1px solid ${isTwoCol ? 'rgba(255,255,255,0.5)' : '#ccc'}`, borderRadius: '4px', fontSize: '0.8rem', color: isTwoCol ? '#fff' : undefined }}>{s}</span>
                ))}
              </div>
            </div>
          )}
          {skills.soft?.length > 0 && (
            <div style={{ marginBottom: 'var(--space-16)' }}>
              <p style={{ fontSize: '0.75rem', color: isTwoCol ? 'rgba(255,255,255,0.8)' : '#666', marginBottom: 'var(--space-8)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Soft Skills</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {skills.soft.map((s, i) => (
                  <span key={`s-${i}`} style={{ display: 'inline-block', padding: '2px 8px', marginRight: '8px', marginBottom: '8px', background: isTwoCol ? 'rgba(255,255,255,0.2)' : '#f0f0f0', border: `1px solid ${isTwoCol ? 'rgba(255,255,255,0.5)' : '#ccc'}`, borderRadius: '4px', fontSize: '0.8rem', color: isTwoCol ? '#fff' : undefined }}>{s}</span>
                ))}
              </div>
            </div>
          )}
          {skills.tools?.length > 0 && (
            <div>
              <p style={{ fontSize: '0.75rem', color: isTwoCol ? 'rgba(255,255,255,0.8)' : '#666', marginBottom: 'var(--space-8)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Tools & Technologies</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {skills.tools.map((s, i) => (
                  <span key={`u-${i}`} style={{ display: 'inline-block', padding: '2px 8px', marginRight: '8px', marginBottom: '8px', background: isTwoCol ? 'rgba(255,255,255,0.2)' : '#f0f0f0', border: `1px solid ${isTwoCol ? 'rgba(255,255,255,0.5)' : '#ccc'}`, borderRadius: '4px', fontSize: '0.8rem', color: isTwoCol ? '#fff' : undefined }}>{s}</span>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <p style={body}>{skills}</p>
      )}
    </section>
  )

  const mainContent = (
    <>
      {summary ? (
        <section style={{ marginBottom: t.blockMargin }}>
          <h2 style={sectionTitle}>Summary</h2>
          <p style={body}>{summary}</p>
        </section>
      ) : null}

      <section style={{ marginBottom: t.blockMargin }}>
        <h2 style={sectionTitle}>Education</h2>
        {education.map((e) => (
          <div key={e.id} style={{ marginBottom: 'var(--space-16)' }}>
            <p style={role}>{e.school || 'School'}</p>
            <p style={meta}>
              {e.degree}
              {e.dates ? ` · ${e.dates}` : ''}
            </p>
            {e.details ? <p style={body}>{e.details}</p> : null}
          </div>
        ))}
      </section>

      <section style={{ marginBottom: t.blockMargin }}>
        <h2 style={sectionTitle}>Experience</h2>
        {experience.map((e) => (
          <div key={e.id} style={{ marginBottom: 'var(--space-16)' }}>
            <p style={role}>{e.role || 'Role'}</p>
            <p style={meta}>
              {e.company}
              {e.dates ? ` · ${e.dates}` : ''}
            </p>
            {e.details ? <p style={body}>{e.details}</p> : null}
          </div>
        ))}
      </section>

      <section style={{ marginBottom: t.blockMargin }}>
        <h2 style={sectionTitle}>Projects</h2>
        {projects.map((p) => {
          const title = p.title ?? p.name ?? 'Project'
          const desc = p.description ?? p.details
          const stack = Array.isArray(p.techStack) ? p.techStack : []
          const liveUrl = p.liveUrl ?? p.url
          const githubUrl = p.githubUrl
          const pill = {
            display: 'inline-block',
            padding: '2px 8px',
            marginRight: '8px',
            marginBottom: '8px',
            background: '#f0f0f0',
            border: '1px solid #ccc',
            borderRadius: '4px',
            fontSize: '0.8rem',
          }
          return (
            <div
              key={p.id}
              style={{
                marginBottom: 'var(--space-16)',
                padding: 'var(--space-16)',
                border: '1px solid #ddd',
                borderRadius: '4px',
              }}
            >
              <p style={role}>{title}</p>
              {desc ? <p style={body}>{desc}</p> : null}
              {stack.length > 0 ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: 'var(--space-8)' }}>
                  {stack.map((tech, i) => (
                    <span key={`${tech}-${i}`} style={pill}>{tech}</span>
                  ))}
                </div>
              ) : null}
              {(liveUrl || githubUrl) ? (
                <p style={{ ...meta, marginTop: 'var(--space-8)' }}>
                  {liveUrl ? <span style={{ marginRight: 'var(--space-16)' }}>🔗 Live: {liveUrl}</span> : null}
                  {githubUrl ? <span>🔗 GitHub: {githubUrl}</span> : null}
                </p>
              ) : null}
            </div>
          )
        })}
      </section>

    </>
  )

  const linksBlock = (links.github || links.linkedin) && (
    <section style={{ marginBottom: t.blockMargin }}>
      <h2 style={sectionTitle}>Links</h2>
      <p style={body}>
        {[links.github, links.linkedin].filter(Boolean).join(' · ')}
      </p>
    </section>
  )

  const articleStyle = {
    ...t.page,
    overflowWrap: 'break-word',
    wordBreak: 'break-word',
  }

  if (isTwoCol) {
    return (
      <article style={articleStyle}>
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          <div style={t.sidebarStyle}>
            {headerBlock}
            {skillsBlock}
          </div>
          <div style={{ flex: 1, padding: 'var(--space-24)', color: '#1a1a1a' }}>
            {mainContent}
            {linksBlock}
          </div>
        </div>
      </article>
    )
  }

  return (
    <article style={articleStyle}>
      {headerBlock}
      {mainContent}
      {skillsBlock}
      {linksBlock}
    </article>
  )
}
