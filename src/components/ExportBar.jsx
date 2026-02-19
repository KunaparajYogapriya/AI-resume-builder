import { useState } from 'react'
import { useResume } from '../context/ResumeContext'
import { resumeToPlainText, isResumeIncomplete } from '../utils/exportResume'

const barStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'var(--space-16)',
  marginBottom: 'var(--space-24)',
}

const btnStyle = {
  padding: 'var(--space-8) var(--space-16)',
  border: '1px solid var(--color-muted)',
  background: 'var(--color-bg)',
  color: 'var(--color-text)',
  fontSize: '0.9rem',
}

const warningStyle = {
  fontSize: '0.85rem',
  color: 'var(--color-muted)',
  padding: 'var(--space-8) var(--space-16)',
  border: '1px solid var(--color-muted)',
  borderRadius: 'var(--radius)',
  background: 'var(--color-bg)',
}

export function ExportBar() {
  const { resume } = useResume()
  const [copied, setCopied] = useState(false)
  const [pdfToast, setPdfToast] = useState(false)
  const incomplete = isResumeIncomplete(resume)

  const handlePrint = () => {
    window.print()
    setPdfToast(true)
    setTimeout(() => setPdfToast(false), 3000)
  }

  const handleCopyText = () => {
    const text = resumeToPlainText(resume)
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div style={barStyle}>
      <button type="button" onClick={handlePrint} style={btnStyle}>
        Download PDF
      </button>
      <button type="button" onClick={handleCopyText} style={btnStyle}>
        {copied ? 'Copied' : 'Copy Resume as Text'}
      </button>
      {pdfToast && (
        <p style={{ ...warningStyle, borderColor: 'var(--color-accent)', color: 'var(--color-text)' }} role="status">
          PDF export ready! Check your downloads.
        </p>
      )}
      {incomplete && (
        <p style={warningStyle} role="status">
          Your resume may look incomplete.
        </p>
      )}
    </div>
  )
}
