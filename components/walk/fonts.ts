import localFont from 'next/font/local';

/**
 * Faces for the homepage only. Each file is cut down to Latin plus the few
 * Japanese characters on the page, so all seven together weigh less than one
 * photograph. Licences are in fonts/README.md.
 *
 * The canvas can't use a CSS class, so the engine reads the generated family
 * names back out of these variables (see `faces` in engine/stage.ts).
 */
const body = localFont({
  src: [
    { path: './fonts/zen-kaku-gothic-new-500.woff2', weight: '500' },
    { path: './fonts/zen-kaku-gothic-new-700.woff2', weight: '700' },
  ],
  variable: '--f-body',
  display: 'swap',
});
const heavy = localFont({ src: './fonts/dela-gothic-one.woff2', variable: '--f-heavy', display: 'swap' });
const brush = localFont({ src: './fonts/yuji-boku.woff2', variable: '--f-brush', display: 'swap' });
const pen = localFont({ src: './fonts/reenie-beanie.woff2', variable: '--f-pen', display: 'swap' });
const typed = localFont({ src: './fonts/special-elite.woff2', variable: '--f-typed', display: 'swap' });
const serif = localFont({
  src: './fonts/kaisei-tokumin-700.woff2',
  weight: '700',
  variable: '--f-serif',
  display: 'swap',
});

export const walkFonts = [body, heavy, brush, pen, typed, serif].map((f) => f.variable).join(' ');
