/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        canvas: 'oklch(var(--bg-canvas-ch) / <alpha-value>)',
        surface: 'oklch(var(--bg-surface-ch) / <alpha-value>)',
        'surface-subtle': 'oklch(var(--bg-surface-subtle-ch) / <alpha-value>)',
        ink: 'oklch(var(--fg-ink-ch) / <alpha-value>)',
        muted: 'oklch(var(--fg-muted-ch) / <alpha-value>)',
        line: 'oklch(var(--border-line-ch) / <alpha-value>)',
        chlorophyll: {
          DEFAULT: 'oklch(var(--accent-primary-ch) / <alpha-value>)',
          soft: 'oklch(var(--accent-primary-soft-ch) / <alpha-value>)',
          fg: 'oklch(var(--accent-primary-fg-ch) / <alpha-value>)',
        },
        specimen: {
          DEFAULT: 'oklch(var(--accent-amber-ch) / <alpha-value>)',
          soft: 'oklch(var(--accent-amber-soft-ch) / <alpha-value>)',
          fg: 'oklch(var(--accent-amber-fg-ch) / <alpha-value>)',
          on: 'oklch(var(--accent-amber-on-ch) / <alpha-value>)',
        },
        cellular: {
          DEFAULT: 'oklch(var(--accent-teal-ch) / <alpha-value>)',
          soft: 'oklch(var(--accent-teal-soft-ch) / <alpha-value>)',
        },
        crimson: {
          DEFAULT: 'oklch(var(--accent-danger-ch) / <alpha-value>)',
          soft: 'oklch(var(--accent-danger-soft-ch) / <alpha-value>)',
          on: 'oklch(var(--accent-danger-on-ch) / <alpha-value>)',
        },
      },
      borderRadius: {
        card: '8px',
        chip: '4px',
      },
    },
  },
  plugins: [],
};
