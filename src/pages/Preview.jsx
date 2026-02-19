import { ResumeLayout } from '../components/ResumeLayout'
import { TemplatePicker } from '../components/TemplatePicker'
import { ExportBar } from '../components/ExportBar'
import { ATSCircularScore } from '../components/ATSCircularScore'
import { PreviewResume } from '../components/PreviewResume'

export function Preview() {
  return (
    <ResumeLayout>
      <div className="preview-content" style={{ background: 'var(--color-bg)', padding: 'var(--space-24)' }}>
        <div className="no-print" style={{ maxWidth: 720, margin: '0 auto' }}>
          <TemplatePicker />
          <ATSCircularScore />
          <ExportBar />
        </div>
        <div className="resume-print-area" style={{ maxWidth: 720, margin: '0 auto' }}>
          <PreviewResume />
        </div>
      </div>
    </ResumeLayout>
  )
}
