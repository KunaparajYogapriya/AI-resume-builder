import { useResume } from '../context/ResumeContext'
import { computeATSScore, getATSSuggestions, getATSScoreBand } from '../utils/atsScore'

export function ATSScoreCard() {
  const { resume } = useResume()
  const safeResume = resume ?? {}
  const score = computeATSScore(safeResume)
  const suggestions = getATSSuggestions(safeResume)
  const band = getATSScoreBand(score)

  return (
    <div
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
          fontFamily: 'Georgia, "Times New Roman", serif',
        }}
      >
        ATS Readiness Score
      </p>
      <div
        style={{
          height: 12,
          background: 'var(--color-muted)',
          borderRadius: 6,
          overflow: 'hidden',
          marginBottom: 'var(--space-16)',
        }}
      >
        <div
          style={{
            width: `${score}%`,
            height: '100%',
            background: band.color,
            borderRadius: 6,
            transition: 'width 0.2s ease',
          }}
        />
      </div>
      <p style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-text)', marginBottom: 'var(--space-4)' }}>
        {score}
        <span style={{ fontSize: '0.9rem', fontWeight: 400, color: 'var(--color-muted)' }}> / 100</span>
        <span style={{ fontSize: '0.8rem', color: band.color, marginLeft: 'var(--space-8)' }}>{band.label}</span>
      </p>
      {suggestions.length > 0 && (
        <>
          <p
            style={{
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--color-muted)',
              marginTop: 'var(--space-16)',
              marginBottom: 'var(--space-8)',
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            Improve your score
          </p>
          <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
            {suggestions.map((text, i) => (
              <li
                key={i}
                style={{
                  fontSize: '0.85rem',
                  color: 'var(--color-text)',
                  marginBottom: 'var(--space-8)',
                  paddingLeft: 'var(--space-16)',
                  position: 'relative',
                }}
              >
                <span style={{ position: 'absolute', left: 0, color: 'var(--color-muted)' }}>•</span>
                {text}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
