import { useState } from 'react'
import { ResumeLayout } from '../components/ResumeLayout'
import { ResumePreviewShell } from '../components/ResumePreviewShell'
import { ATSScoreCard } from '../components/ATSScoreCard'
import { TemplatePicker } from '../components/TemplatePicker'
import { BulletGuidance } from '../components/BulletGuidance'
import { SkillCategoryInput } from '../components/SkillCategoryInput'
import { ProjectsAccordion } from '../components/ProjectsAccordion'
import { useResume } from '../context/ResumeContext'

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

export function Builder() {
  const {
    resume,
    updatePersonal,
    setSummary,
    addEducation,
    removeEducation,
    updateEducation,
    addExperience,
    removeExperience,
    updateExperience,
    addProject,
    removeProject,
    updateProject,
    setSkills,
    addSkill,
    removeSkill,
    suggestSkills,
    updateLinks,
    loadSampleData,
  } = useResume()

  const [suggestingSkills, setSuggestingSkills] = useState(false)
  const { personal, summary, education, experience, projects, skills, links } = resume
  const skillsObj = typeof skills === 'object' && skills !== null ? skills : { technical: [], soft: [], tools: [] }
  const handleSuggestSkills = () => {
    setSuggestingSkills(true)
    setTimeout(() => {
      suggestSkills()
      setSuggestingSkills(false)
    }, 1000)
  }

  return (
    <ResumeLayout>
      <div
        className="builder-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'var(--space-24)',
          padding: 'var(--space-24)',
          maxWidth: 1400,
          margin: '0 auto',
          alignItems: 'start',
        }}
      >
        <div style={{ maxWidth: 520 }}>
          <div style={{ marginBottom: 'var(--space-24)' }}>
            <button
              type="button"
              onClick={loadSampleData}
              style={{
                padding: 'var(--space-8) var(--space-16)',
                background: 'var(--color-bg)',
                border: '1px solid var(--color-muted)',
                color: 'var(--color-text)',
                fontSize: '0.9rem',
              }}
            >
              Load Sample Data
            </button>
          </div>

          <section style={{ marginBottom: 'var(--space-24)' }}>
            <h2 style={sectionHeading}>Personal Info</h2>
            <input
              type="text"
              placeholder="Full name"
              value={personal.name}
              onChange={(e) => updatePersonal('name', e.target.value)}
              style={fieldStyle}
            />
            <input
              type="email"
              placeholder="Email"
              value={personal.email}
              onChange={(e) => updatePersonal('email', e.target.value)}
              style={fieldStyle}
            />
            <input
              type="tel"
              placeholder="Phone"
              value={personal.phone}
              onChange={(e) => updatePersonal('phone', e.target.value)}
              style={fieldStyle}
            />
            <input
              type="text"
              placeholder="Location"
              value={personal.location}
              onChange={(e) => updatePersonal('location', e.target.value)}
              style={fieldStyle}
            />
          </section>

          <section style={{ marginBottom: 'var(--space-24)' }}>
            <h2 style={sectionHeading}>Summary</h2>
            <textarea
              placeholder="Professional summary"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              rows={4}
              style={{ ...fieldStyle, resize: 'vertical' }}
            />
          </section>

          <section style={{ marginBottom: 'var(--space-24)' }}>
            <h2 style={sectionHeading}>Education</h2>
            {education.map((e) => (
              <div
                key={e.id}
                style={{
                  padding: 'var(--space-16)',
                  border: '1px solid var(--color-muted)',
                  borderRadius: 'var(--radius)',
                  marginBottom: 'var(--space-16)',
                }}
              >
                <input
                  placeholder="School"
                  value={e.school}
                  onChange={(ev) => updateEducation(e.id, 'school', ev.target.value)}
                  style={fieldStyle}
                />
                <input
                  placeholder="Degree"
                  value={e.degree}
                  onChange={(ev) => updateEducation(e.id, 'degree', ev.target.value)}
                  style={fieldStyle}
                />
                <input
                  placeholder="Dates"
                  value={e.dates}
                  onChange={(ev) => updateEducation(e.id, 'dates', ev.target.value)}
                  style={fieldStyle}
                />
                <textarea
                  placeholder="Details"
                  value={e.details}
                  onChange={(ev) => updateEducation(e.id, 'details', ev.target.value)}
                  rows={2}
                  style={{ ...fieldStyle, resize: 'vertical' }}
                />
                <button
                  type="button"
                  onClick={() => removeEducation(e.id)}
                  style={{ fontSize: '0.85rem', color: 'var(--color-muted)', background: 'none', padding: 0 }}
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addEducation}
              style={{
                padding: 'var(--space-8) var(--space-16)',
                border: '1px solid var(--color-muted)',
                background: 'var(--color-bg)',
                color: 'var(--color-text)',
                fontSize: '0.9rem',
              }}
            >
              + Add Education
            </button>
          </section>

          <section style={{ marginBottom: 'var(--space-24)' }}>
            <h2 style={sectionHeading}>Experience</h2>
            {experience.map((e) => (
              <div
                key={e.id}
                style={{
                  padding: 'var(--space-16)',
                  border: '1px solid var(--color-muted)',
                  borderRadius: 'var(--radius)',
                  marginBottom: 'var(--space-16)',
                }}
              >
                <input
                  placeholder="Role"
                  value={e.role}
                  onChange={(ev) => updateExperience(e.id, 'role', ev.target.value)}
                  style={fieldStyle}
                />
                <input
                  placeholder="Company"
                  value={e.company}
                  onChange={(ev) => updateExperience(e.id, 'company', ev.target.value)}
                  style={fieldStyle}
                />
                <input
                  placeholder="Dates"
                  value={e.dates}
                  onChange={(ev) => updateExperience(e.id, 'dates', ev.target.value)}
                  style={fieldStyle}
                />
                <textarea
                  placeholder="Details (one bullet per line)"
                  value={e.details}
                  onChange={(ev) => updateExperience(e.id, 'details', ev.target.value)}
                  rows={3}
                  style={{ ...fieldStyle, resize: 'vertical' }}
                />
                <BulletGuidance details={e.details} />
                <button
                  type="button"
                  onClick={() => removeExperience(e.id)}
                  style={{ fontSize: '0.85rem', color: 'var(--color-muted)', background: 'none', padding: 0 }}
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addExperience}
              style={{
                padding: 'var(--space-8) var(--space-16)',
                border: '1px solid var(--color-muted)',
                background: 'var(--color-bg)',
                color: 'var(--color-text)',
                fontSize: '0.9rem',
              }}
            >
              + Add Experience
            </button>
          </section>

          <ProjectsAccordion
            projects={projects}
            addProject={addProject}
            removeProject={removeProject}
            updateProject={updateProject}
          />

          <section style={{ marginBottom: 'var(--space-24)' }}>
            <h2 style={sectionHeading}>Skills</h2>
            <SkillCategoryInput
              label="Technical Skills"
              count={(skillsObj.technical || []).length}
              skills={skillsObj.technical || []}
              onAdd={(s) => addSkill('technical', s)}
              onRemove={(i) => removeSkill('technical', i)}
            />
            <SkillCategoryInput
              label="Soft Skills"
              count={(skillsObj.soft || []).length}
              skills={skillsObj.soft || []}
              onAdd={(s) => addSkill('soft', s)}
              onRemove={(i) => removeSkill('soft', i)}
            />
            <SkillCategoryInput
              label="Tools & Technologies"
              count={(skillsObj.tools || []).length}
              skills={skillsObj.tools || []}
              onAdd={(s) => addSkill('tools', s)}
              onRemove={(i) => removeSkill('tools', i)}
            />
            <button
              type="button"
              onClick={handleSuggestSkills}
              disabled={suggestingSkills}
              style={{
                padding: 'var(--space-8) var(--space-16)',
                border: '1px solid var(--color-muted)',
                background: 'var(--color-bg)',
                color: 'var(--color-text)',
                fontSize: '0.9rem',
              }}
            >
              {suggestingSkills ? 'Adding…' : '✨ Suggest Skills'}
            </button>
          </section>

          <section>
            <h2 style={sectionHeading}>Links</h2>
            <label style={labelStyle}>GitHub</label>
            <input
              type="url"
              placeholder="https://github.com/..."
              value={links.github}
              onChange={(e) => updateLinks('github', e.target.value)}
              style={fieldStyle}
            />
            <label style={labelStyle}>LinkedIn</label>
            <input
              type="url"
              placeholder="https://linkedin.com/in/..."
              value={links.linkedin}
              onChange={(e) => updateLinks('linkedin', e.target.value)}
              style={fieldStyle}
            />
          </section>
        </div>

        <div style={{ position: 'sticky', top: 'var(--space-24)' }}>
          <TemplatePicker />
          <ATSScoreCard />
          <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', marginBottom: 'var(--space-16)' }}>
            Live preview
          </p>
          <div style={{ minHeight: 320 }} aria-live="polite" aria-atomic="true">
            <ResumePreviewShell />
          </div>
        </div>
      </div>
    </ResumeLayout>
  )
}
