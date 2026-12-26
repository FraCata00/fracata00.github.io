/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  // Vuetify ships its own reset; disabling Tailwind's preflight prevents the two
  // from fighting over base element styles. We only use Tailwind utilities.
  corePlugins: { preflight: false },
  // "tw-" prefix avoids collisions with Vuetify utility classes (d-flex, mb-4, …)
  prefix: 'tw-',
  // Only apply `hover:` utilities on devices that actually support hover, so
  // tapping on touchscreens doesn't leave elements stuck in their hover state.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      // The CSS variables of assets/main.css, which change with the theme.
      colors: {
        paper: 'var(--paper)',
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        rule: 'var(--rule)',
        'rule-soft': 'var(--rule-soft)',
        accent: 'var(--accent)',
      },
      fontFamily: {
        serif: 'var(--serif)',
        sans: 'var(--sans)',
      },
      // Staggered entrance for the fullscreen mobile menu links.
      keyframes: {
        'menu-rise': {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        'menu-rise': 'menu-rise 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) backwards',
      },
    },
  },
  plugins: [],
}
