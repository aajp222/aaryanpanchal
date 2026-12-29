# aaryanpanchal.com

Personal site for **Aaryan Panchal** — mechanical engineer, founder of **EpiSafe**
(an epinephrine auto-injector thin enough to live in a phone case), and
Co-Marketing Chair of WPI's Student Government.

Three things live here. A homepage that is one long walk through torii gates, the
work in one direction and a life story in the other. The pages behind it, which are
sheets of paper in the same gates. And **Becoming** — a twenty-chapter autobiography about a seven-year-old who
decided his heart had become stone and everything that happened afterwards.

> The visual system and the thinking behind it live in **[DESIGN.md](./DESIGN.md)**.
> How to add writing, and the rules about names, live in **[content/README.md](./content/README.md)**.

---

## Stack

Next.js App Router + TypeScript + Tailwind v4 + MDX, built with `output: 'export'`
— so it compiles to plain static HTML and deploys anywhere the old site did.

```
app/                  routes, with the words of each page in its page.tsx
components/walk/      the homepage; every word on it is in words.ts
components/inside/    what every other page is made of
components/ui/        Monument, Ledger, Piece, Redacted, Plate, ChapterShell…
components/scenes/    one bespoke interaction per chapter
content/becoming/     the 20 chapters + 6 side chapters (MDX)
content/writing/      the archive — one file per piece
lib/palette.ts        the colour arc: every chapter as one setting of one system
lib/content.ts        build-time content loading, Zod-validated frontmatter
public/               static assets + the three "after hours" rooms
public/walk/          his photographs and artwork, used all over the site
source-images/        full-resolution originals — never deployed
scripts/              check-names, images, archive-index
```

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # → out/  (name check → archive index → next build)
npm start            # serve the built output
npm run images       # regenerate responsive WebP after adding a photo
```

## Deploy

Any static host — Vercel, Netlify, Cloudflare Pages, GitHub Pages. Publish `out/`.
No server, no env vars.

---

## What's signature here

- **The homepage is one sentence.** Each phrase pours its own look over the screen,
  all five made from his own drawings and photographs. Scroll down to walk through
  the work, or up to walk back to the first door, which is shut until you finish a
  line from one of his poems. See [DESIGN.md §11](./DESIGN.md).
- **Every other page is in the same gates.** On the résumé the posts carry company
  names and dates, the way the real ones do. See [DESIGN.md §12](./DESIGN.md).
- **One dial, twenty-six settings.** Every chapter sets `--chroma` (0 → 1), which
  scales the saturation of the entire chapter. Stone is bright but chromaless;
  Flesh and Becoming are full spectrum. Same stylesheet throughout.
- **`<Ledger>`** — memory / fact / feeling / question / poem / prayer / anger /
  interpretation / later. Something written in pain is not automatically history,
  and the site keeps the distinction on the page. The same values are the
  archive's filter facets.
- **Eight scenes**, one per chapter, each making its chapter's argument before the
  chapter states it — including **Open Hands**, where holding the object does
  nothing at all and the page opens only when you let go.
- **The instrument** at `/writing` — press a letter, get something from the print, a
  synthesised tone and a poem. No audio files; oscillators only, silent until asked.
- **The map** at `/becoming/map` — the concepts as a ring, computed from the
  writing rather than drawn. Position is where an idea sits in the twenty
  chapters, size is how much there is, hue is the chapter it belongs to and
  chroma is how far along the arc it sits. It surfaces the contradictions,
  including the site's own thesis: *mera dil patthar ho gaya* vs *take the stone*.
- **Names are enforced, not just intended.** `npm run build` fails if a private
  name reaches `content/`. See [content/README.md](./content/README.md).

## After hours

`/play.html` (Beat Lab, arcade, Darkroom) sits under the same moon as the rest of the
site; `public/assets/css/play-night.css` is the only thing that makes it look that
way. `/void.html` is a text terminal, with an `archive` command that queries the
writing. It is plain on purpose.

## Panchal

Spelling `panchal` anywhere on the site, or typing it at the first door of the life
walk, leads to `/panchal`, and from there to a private hub that only Aaryan’s own
account can open. The hub is not in this repo and neither is anything in it: this
repo and the site are public, so only the way in lives here (`lib/hub.ts`).

## Verified

Static export of 63 pages. No 404s, console errors, or horizontal overflow from
320px to 2560px wide. Every scene keeps its meaning under `prefers-reduced-motion` and
is operable by keyboard alone. Text contrast passes WCAG AA on every chapter
including the twilight and night ones (body 8:1–12:1).
