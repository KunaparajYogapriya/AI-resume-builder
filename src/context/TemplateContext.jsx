import { createContext, useContext, useState, useCallback, useEffect, useLayoutEffect } from 'react'

const STORAGE_KEY = 'resumeBuilderTemplate'
const COLOR_STORAGE_KEY = 'resumeBuilderAccentColor'
const VALID = ['classic', 'modern', 'minimal']

export const THEME_COLORS = {
  teal: 'hsl(168, 60%, 40%)',
  navy: 'hsl(220, 60%, 35%)',
  burgundy: 'hsl(345, 60%, 35%)',
  forest: 'hsl(150, 50%, 30%)',
  charcoal: 'hsl(0, 0%, 25%)',
}
const COLOR_KEYS = Object.keys(THEME_COLORS)

function loadTemplate() {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return VALID.includes(v) ? v : 'classic'
  } catch (_) {
    return 'classic'
  }
}

function loadAccentColor() {
  try {
    const v = localStorage.getItem(COLOR_STORAGE_KEY)
    return COLOR_KEYS.includes(v) ? v : 'teal'
  } catch (_) {
    return 'teal'
  }
}

const TemplateContext = createContext(null)

export function TemplateProvider({ children }) {
  const [template, setTemplateState] = useState(loadTemplate)
  const [accentColorKey, setAccentColorKeyState] = useState(loadAccentColor)

  const setTemplate = useCallback((value) => {
    if (!VALID.includes(value)) return
    setTemplateState(value)
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch (_) {}
  }, [])

  const setAccentColor = useCallback((key) => {
    if (!COLOR_KEYS.includes(key)) return
    setAccentColorKeyState(key)
    try {
      localStorage.setItem(COLOR_STORAGE_KEY, key)
    } catch (_) {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, template)
    } catch (_) {}
  }, [template])

  useEffect(() => {
    try {
      localStorage.setItem(COLOR_STORAGE_KEY, accentColorKey)
    } catch (_) {}
  }, [accentColorKey])

  useLayoutEffect(() => {
    const hsl = THEME_COLORS[accentColorKey] || THEME_COLORS.teal
    document.documentElement.style.setProperty('--color-accent', hsl)
  }, [accentColorKey])

  const accentHsl = THEME_COLORS[accentColorKey] || THEME_COLORS.teal

  return (
    <TemplateContext.Provider
      value={{
        template,
        setTemplate,
        accentColorKey,
        setAccentColor,
        accentHsl,
        themeColors: THEME_COLORS,
      }}
    >
      {children}
    </TemplateContext.Provider>
  )
}

export function useTemplate() {
  const ctx = useContext(TemplateContext)
  if (!ctx) throw new Error('useTemplate must be used within TemplateProvider')
  return ctx
}
