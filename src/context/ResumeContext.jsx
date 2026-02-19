import { createContext, useContext, useState, useCallback, useEffect } from 'react'

const STORAGE_KEY = 'resumeBuilderData'

const defaultPersonal = { name: '', email: '', phone: '', location: '' }
const defaultEducation = () => ({ id: crypto.randomUUID(), school: '', degree: '', dates: '', details: '' })
const defaultExperience = () => ({ id: crypto.randomUUID(), role: '', company: '', dates: '', details: '' })
const defaultProject = () => ({
  id: crypto.randomUUID(),
  title: '',
  description: '',
  techStack: [],
  liveUrl: '',
  githubUrl: '',
})
const defaultSkills = () => ({ technical: [], soft: [], tools: [] })
const SUGGESTED_SKILLS = {
  technical: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'],
  soft: ['Team Leadership', 'Problem Solving'],
  tools: ['Git', 'Docker', 'AWS'],
}

function ensureId(obj) {
  return { ...obj, id: obj.id || crypto.randomUUID() }
}

function safeStr(val) {
  return typeof val === 'string' ? val : ''
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data || typeof data !== 'object') return null
    const personal =
      data.personal && typeof data.personal === 'object'
        ? {
            name: safeStr(data.personal.name),
            email: safeStr(data.personal.email),
            phone: safeStr(data.personal.phone),
            location: safeStr(data.personal.location),
          }
        : defaultPersonal
    const summary = safeStr(data.summary)
    const education = Array.isArray(data.education)
      ? data.education.map(ensureId).map((e) => ({
          id: e.id,
          school: safeStr(e.school),
          degree: safeStr(e.degree),
          dates: safeStr(e.dates),
          details: safeStr(e.details),
        }))
      : null
    const experience = Array.isArray(data.experience)
      ? data.experience.map(ensureId).map((e) => ({
          id: e.id,
          role: safeStr(e.role),
          company: safeStr(e.company),
          dates: safeStr(e.dates),
          details: safeStr(e.details),
        }))
      : null
    const projects = Array.isArray(data.projects)
      ? data.projects.map(ensureId).map((p) => {
          const arr = (v) => (Array.isArray(v) ? v.map(safeStr).filter(Boolean) : [])
          return {
            id: p.id,
            title: safeStr(p.title ?? p.name),
            description: safeStr(p.description ?? p.details).slice(0, 200),
            techStack: arr(p.techStack),
            liveUrl: safeStr(p.liveUrl ?? p.url),
            githubUrl: safeStr(p.githubUrl),
          }
        })
      : null
    let skills = data.skills
    if (typeof skills === 'string') {
      const list = skills.split(',').map((s) => s.trim()).filter(Boolean)
      skills = { technical: list, soft: [], tools: [] }
    } else if (!skills || typeof skills !== 'object' || !Array.isArray(skills.technical)) {
      skills = defaultSkills()
    } else {
      skills = {
        technical: Array.isArray(skills.technical) ? skills.technical.map(safeStr).filter(Boolean) : [],
        soft: Array.isArray(skills.soft) ? skills.soft.map(safeStr).filter(Boolean) : [],
        tools: Array.isArray(skills.tools) ? skills.tools.map(safeStr).filter(Boolean) : [],
      }
    }
    const links =
      data.links && typeof data.links === 'object'
        ? { github: safeStr(data.links.github), linkedin: safeStr(data.links.linkedin) }
        : { github: '', linkedin: '' }
    return {
      personal,
      summary,
      education: education && education.length > 0 ? education : [defaultEducation()],
      experience: experience && experience.length > 0 ? experience : [defaultExperience()],
      projects: projects && projects.length > 0 ? projects : [defaultProject()],
      skills: skills ?? defaultSkills(),
      links,
    }
  } catch (_) {
    return null
  }
}

const sampleData = {
  personal: {
    name: 'Jordan Chen',
    email: 'jordan.chen@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
  },
  summary:
    'Product-minded engineer with 6+ years building web applications. Focus on clarity, performance, and inclusive design.',
  education: [
    {
      id: 'e1',
      school: 'State University',
      degree: 'B.S. Computer Science',
      dates: '2015 – 2019',
      details: 'Relevant coursework: algorithms, systems.',
    },
  ],
  experience: [
    {
      id: 'x1',
      role: 'Senior Software Engineer',
      company: 'Tech Co',
      dates: '2021 – Present',
      details: 'Lead features for the core product. Collaborate with design and product.',
    },
    {
      id: 'x2',
      role: 'Software Engineer',
      company: 'Startup Inc',
      dates: '2019 – 2021',
      details: 'Full-stack development. Shipped major integrations.',
    },
  ],
  projects: [
    {
      id: 'p1',
      title: 'Side Project',
      description: 'Open-source tool for developers.',
      techStack: ['React', 'Node.js'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example/repo',
    },
  ],
  skills: {
    technical: ['JavaScript', 'React', 'TypeScript', 'Node.js', 'SQL'],
    soft: ['Communication', 'Collaboration'],
    tools: ['Figma', 'Git'],
  },
  links: { github: 'https://github.com/username', linkedin: 'https://linkedin.com/in/username' },
}

const ResumeContext = createContext(null)

function getLoaded() {
  try {
    return loadFromStorage()
  } catch (_) {
    return null
  }
}

export function ResumeProvider({ children }) {
  const loaded = getLoaded()
  const [personal, setPersonal] = useState(loaded?.personal ?? defaultPersonal)
  const [summary, setSummary] = useState(loaded?.summary ?? '')
  const [education, setEducation] = useState(
    loaded?.education ?? [defaultEducation()]
  )
  const [experience, setExperience] = useState(
    loaded?.experience ?? [defaultExperience()]
  )
  const [projects, setProjects] = useState(loaded?.projects ?? [defaultProject()])
  const [skills, setSkills] = useState(loaded?.skills ?? defaultSkills())
  const [links, setLinks] = useState(loaded?.links ?? { github: '', linkedin: '' })

  const resume = {
    personal,
    summary,
    education,
    experience,
    projects,
    skills,
    links,
  }

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resume))
    } catch (_) {}
  }, [personal, summary, education, experience, projects, skills, links])

  const updatePersonal = useCallback((field, value) => {
    setPersonal((p) => ({ ...p, [field]: value }))
  }, [])
  const updateLinks = useCallback((field, value) => {
    setLinks((l) => ({ ...l, [field]: value }))
  }, [])

  const addEducation = useCallback(() => setEducation((e) => [...e, defaultEducation()]), [])
  const removeEducation = useCallback((id) => setEducation((e) => e.filter((x) => x.id !== id)), [])
  const updateEducation = useCallback((id, field, value) => {
    setEducation((e) => e.map((x) => (x.id === id ? { ...x, [field]: value } : x)))
  }, [])

  const addExperience = useCallback(() => setExperience((e) => [...e, defaultExperience()]), [])
  const removeExperience = useCallback((id) => setExperience((e) => e.filter((x) => x.id !== id)), [])
  const updateExperience = useCallback((id, field, value) => {
    setExperience((e) => e.map((x) => (x.id === id ? { ...x, [field]: value } : x)))
  }, [])

  const addProject = useCallback(() => setProjects((p) => [...p, defaultProject()]), [])
  const removeProject = useCallback((id) => setProjects((p) => p.filter((x) => x.id !== id)), [])
  const updateProject = useCallback((id, field, value) => {
    setProjects((p) => p.map((x) => (x.id === id ? { ...x, [field]: value } : x)))
  }, [])

  const addSkill = useCallback((category, skill) => {
    const s = typeof skill === 'string' ? skill.trim() : ''
    if (!s) return
    setSkills((prev) => ({
      ...prev,
      [category]: [...(prev[category] || []), s].filter((v, i, a) => a.indexOf(v) === i),
    }))
  }, [])
  const removeSkill = useCallback((category, index) => {
    setSkills((prev) => ({
      ...prev,
      [category]: (prev[category] || []).filter((_, i) => i !== index),
    }))
  }, [])
  const setProjectTechStack = useCallback((projectId, techStack) => {
    setProjects((p) => p.map((x) => (x.id === projectId ? { ...x, techStack: Array.isArray(techStack) ? techStack : [] } : x)))
  }, [])
  const suggestSkills = useCallback(() => {
    setSkills((prev) => ({
      technical: [...(prev.technical || []), ...SUGGESTED_SKILLS.technical].filter((v, i, a) => a.indexOf(v) === i),
      soft: [...(prev.soft || []), ...SUGGESTED_SKILLS.soft].filter((v, i, a) => a.indexOf(v) === i),
      tools: [...(prev.tools || []), ...SUGGESTED_SKILLS.tools].filter((v, i, a) => a.indexOf(v) === i),
    }))
  }, [])

  const loadSampleData = useCallback(() => {
    setPersonal(sampleData.personal)
    setSummary(sampleData.summary)
    setEducation(sampleData.education.map((e) => ({ ...e, id: crypto.randomUUID() })))
    setExperience(sampleData.experience.map((e) => ({ ...e, id: crypto.randomUUID() })))
    setProjects(
      sampleData.projects.map((p) => ({
        ...p,
        id: crypto.randomUUID(),
        techStack: p.techStack || [],
      }))
    )
    setSkills(sampleData.skills)
    setLinks(sampleData.links)
  }, [])

  return (
    <ResumeContext.Provider
      value={{
        resume,
        setPersonal,
        setSummary,
        setEducation,
        setExperience,
        setProjects,
        setSkills,
        setLinks,
        updatePersonal,
        updateLinks,
        addEducation,
        removeEducation,
        updateEducation,
        addExperience,
        removeExperience,
        updateExperience,
        addProject,
        removeProject,
        updateProject,
        addSkill,
        removeSkill,
        setProjectTechStack,
        suggestSkills,
        loadSampleData,
      }}
    >
      {children}
    </ResumeContext.Provider>
  )
}

export function useResume() {
  const ctx = useContext(ResumeContext)
  if (!ctx) throw new Error('useResume must be used within ResumeProvider')
  return ctx
}
