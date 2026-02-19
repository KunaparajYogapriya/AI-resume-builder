import { getBulletGuidance } from '../utils/bulletGuidance'

const hintStyle = {
  fontSize: '0.8rem',
  color: 'var(--color-muted)',
  marginTop: 'var(--space-8)',
}

export function BulletGuidance({ details }) {
  const { actionVerb, measurable, hasBullets } = getBulletGuidance(details)
  if (!hasBullets) return null
  const hints = []
  if (!actionVerb) hints.push('Start with a strong action verb.')
  if (!measurable) hints.push('Add measurable impact (numbers).')
  if (hints.length === 0) return null
  return (
    <p style={hintStyle}>
      {hints.join(' ')}
    </p>
  )
}
