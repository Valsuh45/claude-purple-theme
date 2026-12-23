import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Shades of purple, by day and by night.
const { theme, problems } = makeColors({
  label: 'Violet',
  roles: {
    accent: '#7c3aed',
    danger: '#b33a5c',
    success: '#4e8d6a',
    warning: '#a8761f',
    pro: '#9b59b6',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f1eafb',
        'surface-1': '#f7f2fd',
        'surface-2': '#fdfbfe',
        'text-primary': '#241b36',
        'text-secondary': '#4a3b63',
        'text-muted': '#6f5f8a',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#140e1f',
        'surface-1': '#1c1430',
        'surface-2': '#251a3d',
        'surface-3': '#2f2250',
        'text-primary': '#f1ecfa',
        'text-secondary': '#d4c7ec',
        'text-muted': '#ab9bc9',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
