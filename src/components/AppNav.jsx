import { NavLink } from 'react-router-dom'

const navStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--space-24)',
  padding: 'var(--space-16) var(--space-24)',
  background: 'var(--color-bg)',
  borderBottom: '1px solid var(--color-muted)',
}

const linkStyle = {
  fontSize: '0.95rem',
  color: 'var(--color-text)',
  textDecoration: 'none',
}
const activeStyle = { ...linkStyle, color: 'var(--color-accent)', fontWeight: 600 }

export function AppNav() {
  return (
    <nav style={navStyle}>
      <NavLink to="/builder" style={({ isActive }) => (isActive ? activeStyle : linkStyle)}>
        Builder
      </NavLink>
      <NavLink to="/preview" style={({ isActive }) => (isActive ? activeStyle : linkStyle)}>
        Preview
      </NavLink>
      <NavLink to="/proof" style={({ isActive }) => (isActive ? activeStyle : linkStyle)}>
        Proof
      </NavLink>
    </nav>
  )
}
