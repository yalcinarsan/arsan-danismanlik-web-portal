import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      // Yalnız-yazı denemesi (27 Kas 2026): siyah-beyaz, tek dikkat rengi turkuaz (vurgu).
      // Kural: siyah = lamba sönük, turkuaz = lamba yanık; turkuaz yalnız dikkat noktalarında.
      // Eski adlar korunuyor ki sayfalar değişmeden yeni renge geçsin:
      // ink = ana yazı, paper = sayfa zemini, accent = artık siyah (bağlantı ve etiketler).
      colors: {
        serit: { zemin: '#ffffff', cizgi: '#111111', metin: '#111111', vurgu: '#111111' },
        ink: '#111111',
        accent: '#111111',
        vurgu: '#007179',
        // "Mavi = veri ve kaynak" kuralı denemede askıda: tek renk kuralı gereği siyah.
        veri: '#111111',
        paper: '#ffffff',
        sand: '#f4f4f4',
        kart: '#ffffff',
        'warm-border': '#d6d6d6',
        'warm-700': '#222222',
        'warm-600': '#333333',
        'warm-500': '#6b6b6b',
        'warm-400': '#737373',
      },
      typography: () => {
        const acik = {
          '--tw-prose-body': '#111111', '--tw-prose-headings': '#111111', '--tw-prose-lead': '#333333',
          '--tw-prose-links': '#007179', '--tw-prose-bold': '#111111', '--tw-prose-counters': '#6b6b6b',
          '--tw-prose-bullets': '#111111', '--tw-prose-hr': '#d6d6d6', '--tw-prose-quotes': '#111111',
          '--tw-prose-quote-borders': '#111111', '--tw-prose-captions': '#6b6b6b', '--tw-prose-code': '#111111',
          '--tw-prose-pre-code': '#111111', '--tw-prose-pre-bg': '#f4f4f4', '--tw-prose-th-borders': '#111111',
          '--tw-prose-td-borders': '#d6d6d6',
        };
        return { DEFAULT: { css: acik }, stone: { css: acik } };
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        // Tek yazı tipi: eski serif sınıfları da Inter'e düşer.
        serif: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [typography],
};
