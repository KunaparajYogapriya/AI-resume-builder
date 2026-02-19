function line(str) {
  return typeof str === 'string' && str.trim() ? str.trim() : ''
}

function block(title, content) {
  if (!content || (Array.isArray(content) && content.length === 0)) return ''
  const c = Array.isArray(content) ? content.filter(Boolean).join('\n\n') : content
  return c ? `${title}\n${c}\n` : ''
}

/**
 * Plain-text version: Name, Contact, Summary, Education, Experience, Projects, Skills, Links.
 */
export function resumeToPlainText(resume) {
  if (!resume) return ''
  const { personal, summary, education, experience, projects, skills, links } = resume

  const name = line(personal?.name) || 'Your Name'
  const contact = [personal?.email, personal?.phone, personal?.location]
    .filter((s) => line(s))
    .join(' · ') || 'Email · Phone · Location'

  const educationText = (education || [])
    .map((e) => {
      const parts = [line(e.school) || 'School', [line(e.degree), line(e.dates)].filter(Boolean).join(' · ')]
      if (line(e.details)) parts.push(line(e.details))
      return parts.join('\n')
    })
    .filter(Boolean)
    .join('\n\n')

  const experienceText = (experience || [])
    .map((e) => {
      const parts = [line(e.role) || 'Role', [line(e.company), line(e.dates)].filter(Boolean).join(' · ')]
      if (line(e.details)) parts.push(line(e.details))
      return parts.join('\n')
    })
    .filter(Boolean)
    .join('\n\n')

  const projectsText = (projects || [])
    .map((p) => {
      const title = line(p.title ?? p.name) || 'Project'
      const parts = [title]
      if (line(p.description ?? p.details)) parts.push(line(p.description ?? p.details))
      const stack = Array.isArray(p.techStack) ? p.techStack.filter(Boolean).join(', ') : ''
      if (stack) parts.push(stack)
      if (line(p.liveUrl ?? p.url)) parts.push(line(p.liveUrl ?? p.url))
      if (line(p.githubUrl)) parts.push(line(p.githubUrl))
      return parts.join('\n')
    })
    .filter(Boolean)
    .join('\n\n')

  let skillsText = ''
  if (skills && typeof skills === 'object' && !Array.isArray(skills)) {
    const labels = { technical: 'Technical', soft: 'Soft Skills', tools: 'Tools & Technologies' }
    skillsText = ['technical', 'soft', 'tools']
      .map((cat) => {
        const arr = skills[cat]
        return Array.isArray(arr) && arr.length > 0 ? `${labels[cat]}: ${arr.join(', ')}` : ''
      })
      .filter(Boolean)
      .join('\n')
  } else {
    skillsText = line(skills)
  }
  const linksText = [links?.github, links?.linkedin].map(line).filter(Boolean).join(' · ')

  const sections = [
    name,
    contact,
    block('Summary', line(summary)),
    block('Education', educationText),
    block('Experience', experienceText),
    block('Projects', projectsText),
    block('Skills', skillsText),
    block('Links', linksText),
  ]

  return sections.filter(Boolean).join('\n').replace(/\n{3,}/g, '\n\n').trim()
}

/**
 * True if name is missing or both experience and projects are empty.
 * Used to show "Your resume may look incomplete." — do NOT block export.
 */
export function isResumeIncomplete(resume) {
  if (!resume) return true
  const nameOk = line(resume.personal?.name)
  const hasExperience = Array.isArray(resume.experience) && resume.experience.some((e) => line(e.role) || line(e.company) || line(e.details))
  const hasProjects = Array.isArray(resume.projects) && resume.projects.some((p) => line(p.title ?? p.name) || line(p.description ?? p.details))
  if (!nameOk) return true
  if (!hasExperience && !hasProjects) return true
  return false
}
