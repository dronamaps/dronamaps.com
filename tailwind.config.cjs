/** Same settings the old in-page Tailwind CDN config used, now compiled at build time. */
module.exports = {
  content: ['./src/**/*.{astro,js,ts,md,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      spacing: { 18: '4.5rem' },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
};
