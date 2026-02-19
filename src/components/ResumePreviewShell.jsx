import { useResume } from '../context/ResumeContext'
import { useTemplate } from '../context/TemplateContext'
import { getTemplateStyles } from '../utils/resumeTemplates'

function hasContent(str) {
  if (str == null || typeof str !== 'string') return false
  return str.trim().length > 0
}

function entryHasContent(entry, fields) {
  return fields.some((f) => hasContent(entry[f]))
}

export function ResumePreviewShell() {
  const { resume } = useResume()
  const { template } = useTemplate()
  const styles = getTemplateStyles(template)
  const { personal, summary, education, experience, projects, skills, links } = resume

  const hasEducation = education?.some((e) => entryHasContent(e, ['school', 'degree', 'dates', 'details']))
  const hasExperience = experience?.some((e) => entryHasContent(e, ['role', 'company', 'dates', 'details']))
  const hasProjects = projects?.some((p) =>
    hasContent(p.title ?? p.name) ||
    hasContent(p.description ?? p.details) ||
    (Array.isArray(p.techStack) && p.techStack.length > 0) ||
    hasContent(p.liveUrl ?? p.url) ||
    hasContent(p.githubUrl)
  )
  const skillsObj = skills && typeof skills === 'object' && !Array.isArray(skills) ? skills : null
  const hasSkillsObj =
    skillsObj &&
    ((skillsObj.technical && skillsObj.technical.length > 0) ||
      (skillsObj.soft && skillsObj.soft.length > 0) ||
      (skillsObj.tools && skillsObj.tools.length > 0))
  const hasSkills = hasSkillsObj || (typeof skills === 'string' && hasContent(skills))
  const hasLinks = hasContent(links?.github) || hasContent(links?.linkedin)

  const pill = {
    display: 'inline-block',
    padding: 'var(--space-4) var(--space-8)',
    marginRight: 'var(--space-8)',
    marginBottom: 'var(--space-8)',
    background: 'var(--color-bg)',
    border: '1px solid var(--color-muted)',
    borderRadius: 'var(--radius)',
    fontSize: '0.8rem',
  }
  const pillSidebar = template === 'modern' ? { ...pill, background: 'rgba(255,255,255,0.2)', borderColor: 'rgba(255,255,255,0.5)', color: '#fff' } : pill
  const isTwoCol = styles.layout === 'twoColumn'
  const contentFont = { fontFamily: styles.wrapper.fontFamily || 'Georgia, "Times New Roman", serif', color: 'var(--color-text)' }

  const headerBlock = (
    <header style={styles.blockMargin}>
      <h1 style={{ fontSize: styles.nameSize, letterSpacing: '0.04em', marginBottom: 'var(--space-8)', fontWeight: 600 }}>
        {(typeof personal.name === 'string' ? personal.name.trim() : '') || 'Your Name'}
      </h1>
      <p style={{ fontSize: '0.9rem', color: isTwoCol ? 'rgba(255,255,255,0.9)' : 'var(--color-muted)' }}>
        {[personal.email, personal.phone, personal.location].filter((s) => hasContent(s)).join(' · ') ||
          'Email · Phone · Location'}
      </p>
    </header>
  )

  const skillsBlock = hasSkills && (
    <section style={styles.blockMargin}>
      <h2 style={styles.sectionHeader}>Skills</h2>
      {hasSkillsObj ? (
        <>
          {skillsObj.technical && skillsObj.technical.length > 0 && (
            <div style={{ marginBottom: 'var(--space-16)' }}>
              <p style={{ fontSize: '0.75rem', color: isTwoCol ? 'rgba(255,255,255,0.8)' : 'var(--color-muted)', marginBottom: 'var(--space-8)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Technical Skills</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)' }}>
                {skillsObj.technical.map((s, i) => (
                  <span key={`t-${i}`} style={pillSidebar}>{s}</span>
                ))}
              </div>
            </div>
          )}
          {skillsObj.soft && skillsObj.soft.length > 0 && (
            <div style={{ marginBottom: 'var(--space-16)' }}>
              <p style={{ fontSize: '0.75rem', color: isTwoCol ? 'rgba(255,255,255,0.8)' : 'var(--color-muted)', marginBottom: 'var(--space-8)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Soft Skills</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)' }}>
                {skillsObj.soft.map((s, i) => (
                  <span key={`s-${i}`} style={pillSidebar}>{s}</span>
                ))}
              </div>
            </div>
          )}
          {skillsObj.tools && skillsObj.tools.length > 0 && (
            <div>
              <p style={{ fontSize: '0.75rem', color: isTwoCol ? 'rgba(255,255,255,0.8)' : 'var(--color-muted)', marginBottom: 'var(--space-8)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Tools & Technologies</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)' }}>
                {skillsObj.tools.map((s, i) => (
                  <span key={`u-${i}`} style={pillSidebar}>{s}</span>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <p style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>{skills}</p>
      )}
    </section>
  )

  const mainContent = (
    <>
        {hasContent(summary) && (
          <section style={styles.blockMargin}>
            <h2 style={styles.sectionHeader}>Summary</h2>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.55 }}>{summary}</p>
          </section>
        )}

        {hasEducation && (
          <section style={styles.blockMargin}>
            <h2 style={styles.sectionHeader}>Education</h2>
            {education.map((e) => (
              <div key={e.id} style={{ marginBottom: 'var(--space-16)' }}>
                <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{(typeof e.school === 'string' ? e.school.trim() : '') || 'School'}</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                  {[e.degree, e.dates].map((s) => (typeof s === 'string' ? s.trim() : '')).filter(Boolean).join(' · ')}
                </p>
                {hasContent(e.details) && (
                  <p style={{ fontSize: '0.85rem', marginTop: 'var(--space-8)', lineHeight: 1.45 }}>{e.details}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {hasExperience && (
          <section style={styles.blockMargin}>
            <h2 style={styles.sectionHeader}>Experience</h2>
            {experience.map((e) => (
              <div key={e.id} style={{ marginBottom: 'var(--space-16)' }}>
                <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{(typeof e.role === 'string' ? e.role.trim() : '') || 'Role'}</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                  {[e.company, e.dates].map((s) => (typeof s === 'string' ? s.trim() : '')).filter(Boolean).join(' · ')}
                </p>
                {hasContent(e.details) && (
                  <p style={{ fontSize: '0.85rem', marginTop: 'var(--space-8)', lineHeight: 1.45 }}>{e.details}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {hasProjects && (
          <section style={styles.blockMargin}>
            <h2 style={styles.sectionHeader}>Projects</h2>
            {projects.map((p) => {
              const title = (typeof (p.title ?? p.name) === 'string' ? (p.title ?? p.name).trim() : '') || 'Project'
              const desc = p.description ?? p.details
              const stack = Array.isArray(p.techStack) ? p.techStack : []
              const liveUrl = p.liveUrl ?? p.url
              const githubUrl = p.githubUrl
              return (
                <div
                  key={p.id}
                  style={{
                    marginBottom: 'var(--space-16)',
                    padding: 'var(--space-16)',
                    border: '1px solid var(--color-muted)',
                    borderRadius: 'var(--radius)',
                  }}
                >
                  <p style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: 'var(--space-8)' }}>{title}</p>
                  {hasContent(desc) && (
                    <p style={{ fontSize: '0.85rem', lineHeight: 1.45, marginBottom: 'var(--space-8)' }}>{desc}</p>
                  )}
                  {stack.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)', marginBottom: 'var(--space-8)' }}>
                      {stack.map((t, i) => (
                        <span key={`${t}-${i}`} style={pill}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  {(hasContent(liveUrl) || hasContent(githubUrl)) && (
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                      {hasContent(liveUrl) && (
                        <span style={{ marginRight: 'var(--space-16)' }}>
                          🔗 Live: {liveUrl}
                        </span>
                      )}
                      {hasContent(githubUrl) && <span>🔗 GitHub: {githubUrl}</span>}
                    </p>
                  )}
                </div>
              )
            })}
          </section>
        )}
    </>
  )

  const linksBlock = hasLinks && (
    <section>
      <h2 style={styles.sectionHeader}>Links</h2>
      <p style={{ fontSize: '0.9rem' }}>
        {[links.github, links.linkedin].map((s) => (typeof s === 'string' ? s.trim() : '')).filter(Boolean).join(' · ')}
      </p>
    </section>
  )

  if (isTwoCol) {
    return (
      <div style={styles.wrapper}>
        <div style={{ display: 'flex', minHeight: 320 }}>
          <div style={styles.sidebarStyle}>
            <div style={contentFont}>
              {headerBlock}
              {skillsBlock}
            </div>
          </div>
          <div style={{ flex: 1, padding: 'var(--space-24)', ...contentFont }}>
            {mainContent}
            {linksBlock}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.wrapper}>
      <div style={contentFont}>
        {headerBlock}
        {mainContent}
        {skillsBlock}
        {linksBlock}
      </div>
    </div>
  )
}
