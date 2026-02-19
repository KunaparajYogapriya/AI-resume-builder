import { useResume } from '../context/ResumeContext'
import { computeATSScore, getATSSuggestions, getATSScoreBand } from '../utils/atsScore'

const SIZE = 140
const STROKE = 10
const R = (SIZE - STROKE) / 2
const CX = SIZE / 2
const CY = SIZE / 2

export function ATSCircularScore() {
  const { resume } = useResume()
  const safeResume = resume ?? {}
  const score = computeATSScore(safeResume)
  const suggestions = getATSSuggestions(safeResume)
  const band = getATSScoreBand(score)
  const circumference = 2 * Math.PI * R
  const offset = circumference - (score / 100) * circumference

  return (
    <div
      className="no-print"
      style={{
        background: 'var(--color-bg)',
        border: '1px solid var(--color-muted)',
        borderRadius: 'var(--radius)',
        padding: 'var(--space-24)',
        marginBottom: 'var(--space-24)',
      }}
    >
      <p
        style={{
          fontSize: '0.8rem',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: 'var(--color-muted)',
          marginBottom: 'var(--space-16)',
        }}
      >
        ATS Readiness Score
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-24)', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: SIZE, height: SIZE, flexShrink: 0 }}>
          <svg width={SIZE} height={SIZE} style={{ transform: 'rotate(-90deg)' }} aria-hidden="true">
            <circle
              cx={CX}
              cy={CY}
              r={R}
              fill="none"
              stroke="var(--color-muted)"
              strokeWidth={STROKE}
            />
            <circle
              cx={CX}
              cy={CY}
              r={R}
              fill="none"
              stroke={band.color}
              strokeWidth={STROKE}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.4s ease' }}
            />
          </svg>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <span style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-text)' }}>
              {score}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>/ 100</span>
          </div>
        </div>
        <div>
          <p
            style={{
              fontSize: '1rem',
              fontWeight: 600,
              color: band.color,
              marginBottom: 'var(--space-8)',
            }}
          >
            {band.label}
          </p>
          {suggestions.length > 0 && (
            <>
              <p
                style={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--color-muted)',
                  marginBottom: 'var(--space-8)',
                }}
              >
                Improve your score
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {suggestions.map((text, i) => (
                  <li
                    key={i}
                    style={{
                      fontSize: '0.85rem',
                      color: 'var(--color-text)',
                      marginBottom: 'var(--space-8)',
                    }}
                  >
                    {text}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
