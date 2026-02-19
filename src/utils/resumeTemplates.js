/**
 * Layout styling. Classic / Modern / Minimal.
 * sectionHeader uses --color-accent for headings/borders where applicable.
 */
export function getTemplateStyles(template) {
  const base = {
    layout: 'single',
    wrapper: {
      background: 'var(--color-bg)',
      border: '1px solid var(--color-muted)',
      borderRadius: 'var(--radius)',
      minHeight: 320,
      maxWidth: 720,
      color: 'var(--color-text)',
      fontFamily: 'Georgia, "Times New Roman", serif',
    },
    sectionHeader: {
      fontSize: '0.8rem',
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      marginBottom: 'var(--space-8)',
      color: 'var(--color-accent)',
      borderBottom: '1px solid var(--color-accent)',
      paddingBottom: 'var(--space-8)',
    },
    blockMargin: { marginBottom: 'var(--space-24)' },
    nameSize: '1.35rem',
    bodySize: '0.9rem',
  }
  if (template === 'modern') {
    return {
      ...base,
      layout: 'twoColumn',
      wrapper: { ...base.wrapper, padding: 0, overflow: 'hidden' },
      blockMargin: { marginBottom: 'var(--space-16)' },
      nameSize: '1.25rem',
      sectionHeader: {
        ...base.sectionHeader,
        letterSpacing: '0.08em',
        color: 'var(--color-accent)',
        borderBottom: '1px solid var(--color-accent)',
      },
      sidebarStyle: {
        background: 'var(--color-accent)',
        color: '#fff',
        padding: 'var(--space-24)',
        minWidth: 160,
      },
    }
  }
  if (template === 'minimal') {
    return {
      ...base,
      layout: 'single',
      wrapper: {
        ...base.wrapper,
        padding: 'var(--space-40) var(--space-24)',
        fontFamily: '"Segoe UI", system-ui, sans-serif',
      },
      blockMargin: { marginBottom: 'var(--space-40)' },
      nameSize: '1.5rem',
      sectionHeader: {
        fontSize: '0.8rem',
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        marginBottom: 'var(--space-16)',
        color: 'var(--color-accent)',
        borderBottom: 'none',
        paddingBottom: 0,
      },
    }
  }
  return {
    ...base,
    wrapper: { ...base.wrapper, padding: 'var(--space-24)' },
    sectionHeader: {
      ...base.sectionHeader,
      color: 'var(--color-accent)',
      borderBottom: '1px solid var(--color-accent)',
    },
  }
}

/** Full-page preview (/preview route) layout variants. */
export function getPreviewTemplateStyles(template) {
  const base = {
    layout: 'single',
    page: {
      maxWidth: 720,
      margin: '0 auto',
      padding: 'var(--space-40) var(--space-24)',
      background: '#fff',
      color: '#1a1a1a',
      fontFamily: 'Georgia, "Times New Roman", serif',
      lineHeight: 1.5,
    },
    blockMargin: 'var(--space-24)',
    nameSize: '1.75rem',
    sectionTitle: {
      fontSize: '0.8rem',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      marginBottom: 'var(--space-16)',
      color: 'var(--color-accent)',
      borderBottom: '1px solid var(--color-accent)',
      paddingBottom: 'var(--space-8)',
    },
  }
  if (template === 'modern') {
    return {
      ...base,
      layout: 'twoColumn',
      page: { ...base.page, padding: 0, maxWidth: 900 },
      blockMargin: 'var(--space-16)',
      nameSize: '1.5rem',
      sectionTitle: { ...base.sectionTitle, color: 'var(--color-accent)' },
      sidebarStyle: {
        background: 'var(--color-accent)',
        color: '#fff',
        padding: 'var(--space-24)',
        minWidth: 220,
      },
    }
  }
  if (template === 'minimal') {
    return {
      ...base,
      page: {
        ...base.page,
        padding: 'var(--space-64) var(--space-24)',
        fontFamily: '"Segoe UI", system-ui, sans-serif',
      },
      blockMargin: 'var(--space-40)',
      nameSize: '1.85rem',
      sectionTitle: {
        fontSize: '0.8rem',
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        marginBottom: 'var(--space-16)',
        color: 'var(--color-accent)',
        borderBottom: 'none',
        paddingBottom: 0,
      },
    }
  }
  return base
}
