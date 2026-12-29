# aaryanpanchal.com — Design

The thinking behind the site. It doubles as the brief.

Two audiences, one place. A recruiter should understand in thirty seconds that
this is an engineer and builder with an unusually strong creative identity. A
curious person should be able to spend an hour and come away feeling they know
how he thinks.

The second thing is there for the person who goes looking. **Becoming** is not in
the menu and nothing announces it. It is behind a yellow tag (§13).

---

## 1. The metaphor

Not darkness. **Light entering something that used to be stone.**

A seven-year-old, after his parents separated and he spent six months in India,
told his father *mera dil patthar ho gaya* — my heart became stone — and meant it
as armour. Fifteen years later he found Ezekiel 36:26: *I will take the heart of
stone out of your flesh and give you a heart of flesh.* The site is the space
between those two sentences.

So the long story lives in daylight. Black is a text colour there, never a page
colour. Two chapters are deliberate exceptions — **Apart** goes to a pale dusk,
**Psalms** begins at night and arrives at dawn — and the story returns to
daylight after each.

---

## 2. Architecture

```
/                  the walk: one sentence, and a road in both directions (§11)
/resume · /about · /work · /work/episafe               sheets of paper in the same gates (§12)
/builds · /book · /rentals
/writing           the instrument + everything hung up on slips
/writing/[slug]    one piece
/becoming          a hallway, one door per chapter
/becoming/[slug]   20 chapters + 6 side chapters
/play.html         after hours, under the same moon
/void.html         a terminal
/panchal           the gate to his private hub, which lives somewhere else (lib/hub.ts)
```

Content is MDX read at build time, frontmatter validated by Zod
(`lib/schema.ts`), loaded through `lib/content.ts`, rendered with
`next-mdx-remote/rsc`. Adding a chapter or a poem means adding a file.

**Poems are not markdown.** Piece bodies render as preformatted text so lowercase,
odd capitalisation, misspellings, ragged breaks and unfinished last lines all
survive exactly as written. That is the point of the archive.

---

## 3. The colour arc

Every chapter is one setting of the same stylesheet. `lib/palette.ts` gives each
slug an OKLCH ground and accent, a `chroma` dial and a `becoming` position;
`components/ui/Tinted.tsx` applies them as custom properties, and
`app/globals.css` re-derives everything downstream inside `:root, .chapter`.

```css
--accent: oklch(var(--accent-l) calc(var(--accent-c) * var(--chroma)) var(--accent-h));
```

One multiplication is the whole mechanism. `--chroma: 0` leaves Stone in bright,
chromaless greys; `--chroma: 1` gives Flesh and Becoming the full spectrum. The
contents page shows the arc as a column of swatches, so it is legible at a glance.

| | | | |
|---|---|---|---|
| 01 Stone · graphite, chroma 0 | 02 India · marigold | 03 Want · ochre | 04 Search · sky |
| 05 Her · blush | 06 Love · sunset gold | 07 Faith · verdant | 08 Boundaries · limestone |
| 09 Apart · pale dusk | 10 Baptism · white + gold | 11 Return · bare paper | 12 Psalms · night → dawn |
| 13 Still Love · red | 14 Goodbye · rain | 15 Flesh · amber + skin | 16 Ghosts · pale wash |
| 17 Jealousy · hot vs cool | 18 Trust · steel | 19 Open Hands · sky | 20 Becoming · morning |

Only the long story uses the arc. The rest of the site has the five looks (§11).

**Two accent tokens.** `--accent` is tuned for fills, rules and shapes.
`--accent-ink` is the same hue mixed toward the page ink, for anything that is
*text* — the bright accent fails contrast at small sizes on the palest chapters.
Secondary inks and rules are mixed from `--page-ink` toward `--ground` for the
same reason, so they stay legible on a dark chapter without special-casing.

---

## 4. Type

Seven small files in `components/walk/fonts`, all served from the site itself.

- **Yuji Boku**, brushed, for titles, the lacquered boards, chapter names and the
  lines that get a whole screen.
- **Zen Kaku Gothic New** for everything you actually read.
- **Special Elite**, typed, for verse, wherever verse appears.
- **Kaisei Tokumin** for dates, numbers and anything under the moon.
- **Dela Gothic One** for the photo look.
- **Reenie Beanie**, by hand, for the life walk and for every question on a door.

Scale is storytelling. `<Monument>` gives one sentence a whole viewport where it
earns it: *I NEEDED GOD.* / *hi.* / *THE LOVE WAS NOT THE PROBLEM.* /
*FEELINGS ARE NOT FACTS.* / *TAKE THE STONE.*

> `<Monument>` renders a `<div>` with `role="heading"` rather than a real heading
> element. MDX wraps block children in a `<p>`, and neither `<p>` nor a heading
> may contain one — this keeps the HTML valid whatever a chapter puts inside.

---

## 5. `<Ledger>` — the recurring device

The site's most load-bearing component, and its philosophy in a data model.

`memory · fact · feeling · question · poem · prayer · anger · interpretation · later`

Something written in pain is not automatically history. Chapter 17 is built
almost entirely from it — *I saw two people sitting closely* → *I felt replaced*
→ *those are not the same statement* — and the same `kind` values are the
archive's filter facets, so the distinction is structural rather than decorative.

---

## 6. Scenes

Motion communicates or it doesn't ship. Each scene makes its chapter's argument
before the chapter states it.

| Chapter | Scene | What it does |
|---|---|---|
| 01 Stone | `Stone` | A bright slab. Striking it cracks it, and light comes through the crack — the only colour in the chapter, and the first in the whole book. |
| 03 Want | `Crowded` | Opens overfull. Scrolling *removes*. Ends with `am i full?` |
| 07 Faith | `Dependencies` | One cup, and the strangers holding it up. |
| 09 Apart | `Bookmark` | A ribbon. The sentence stops and stays stopped. |
| 12 Psalms | `PsalmScroll` | 95 → 151, and the chapter's own ground goes night → dawn as you read. |
| 17 Jealousy | `SplitPerception` | A divider between what I saw and what I felt. Dragging never changes the facts. |
| 19 Open Hands | `OpenHand` | Holding does nothing, forever. The page opens when you let go. |
| /writing | `Instrument` | Press a letter: something from the print floats up, a tone sounds, a poem opens. C is the crab. |

Every scene keeps its content under `prefers-reduced-motion` and is fully
keyboard-operable — Open Hands takes Space to hold and release, and offers a
plain control after a long hold for anyone who can't press-and-hold. Sound is
off until asked for, and is oscillators only: no audio files, nothing copyrighted.

---

## 7. Names

No third party is named anywhere — not in a chapter, not in a poem, not in the
page source. They are *her*, *a friend*, *my father*, *another man*,
*[redacted]*, rendered through `<Redacted>` so the absence is visible rather than
silent.

`npm run build` runs two guards (`scripts/check-names.mjs`): an exact check
against a gitignored `private/names.local.txt` that is never committed or bundled
and whose contents are never printed even on failure, and a listless heuristic
that flags capitalised words sitting where names sit. Details in
`content/README.md`.

Hidden is not private. Anything genuinely sensitive does not belong in a public
repo at all.

---

## 8. The emotional rule

She is not the villain. He is not the hero. Two people loved each other, both
made mistakes, circumstances were real, trust got complicated, and one of them
had to decide what kind of heart he wanted afterwards.

Anger stays anger and is labelled as anger. The story does not resolve, does not
promise reconciliation, does not turn grief into revenge or faith into certainty,
and does not make another person responsible for one man's transformation.

It ends *still becoming*, because he is.

---

## 9. The Map

`/becoming/map` — the knowledge map, and the one page that is entirely derived
rather than authored.

`lib/graph.ts` reads every theme tagged on a chapter or a piece. Each theme
becomes a node; two themes on the same document get an edge. Nothing is
positioned by hand, which means the map redraws itself as the archive grows and
can show Aaryan relationships he didn't arrange.

Every visual property carries information:

| Property | Means |
|---|---|
| Position on the ring | Mean chapter position — so the circle is the book, read clockwise. `india` and `childhood` sit at the top; `surrender` and `flesh` come back round to meet them. |
| Size | How much has been written about it. |
| Hue | The chapter the concept belongs to — `faith` verdant, `trust` steel, `love` gold, `surrender` sky. |
| Chroma | How far along the stone → flesh arc it sits, so the ring brightens clockwise. |
| Chords | Themes that genuinely co-occur, weighted by how often. |

Edges below weight 2 are dropped as noise; the rest sit at 13% opacity so the
resting state is a constellation, and selecting a concept lights only its own.

Selecting one opens what the brief asked for: what it connects to, the chapters
it runs through, everything written about it, the raw → shaped pairs where a
thought was caught mid-change, and — the point — **where the writing disagrees
with itself**. `contradicts` is declared in frontmatter and read from either
side. The first one it surfaces is the whole site: *mera dil patthar ho gaya*
vs *take the stone*.

Ring nodes are real focusable buttons with `aria-pressed`; below the
sm breakpoint the labels drop and the ring becomes a pure constellation, with a
chip list carrying the names. The panel is always text, so nothing depends on
being able to read the graph.


---

## 10. The locked doors

The contents page is the hallway the life walk starts in, with a door for every
chapter. Open doors stand ajar, and the light behind each one is that chapter's
colour. A shut door has a question pinned to it.

Chapters 01–04 are open, because nobody should hit a lock before they are
invested — by *I NEEDED GOD* at the end of Search, the reader is committed.
From 05 on, each chapter asks one question first, and the answer is always in
the chapter just finished. The only thing being tested is whether you read.

Baptism is deliberately harder: four questions drawn from the whole first half,
standing in front of the one chapter that is about refusing to treat baptism as
a transaction. The gate and the chapter argue the same thing.

A locked chapter withholds its **name** as well as its text — the hallway,
chapter navigation, the map, the browser tab. It shows a redaction
bar instead, at a fixed width so it cannot leak how long the title is. Both
states are rendered and CSS chooses, keyed off `data-unlocked` on `<html>`, so
nothing is ever briefly visible before being masked.

Mechanically: clues in `lib/gates.ts` (server-only — answers are hashed at build
time and only hashes cross to the client), a pre-paint script in
`LockScript.tsx` that sets `data-locked` and `data-unlocked` on `<html>` before
anything renders, `LockSync.tsx` re-applying the same decision on every
client-side navigation, and progress in `localStorage`.

> The soft-navigation half matters more than it sounds. Next routes between
> pages without reloading, so a script that only runs on a cold load never runs
> again — which meant every chapter opened the moment you arrived by clicking a
> link, which is how everybody arrives.

Three decisions worth keeping:

- **It fails open.** No storage, no JavaScript, or a crawler — the writing shows.
  Being locked out of an autobiography by a browser setting is a worse outcome
  than an unearned read.
- **Matching is generous.** Case, punctuation, accents, articles and stray
  spaces are discarded. The question is "did you read this", not "can you spell it".
- **Gated chapters are `noindex` and out of the sitemap**, since a crawler can
  never answer. 01–04 stay indexable, so the opening of the story is still findable.

It is a ritual, not security: the text is in the page source either way. That is
the same honesty the redaction guard is built on — hidden is not private.

---

## 11. The homepage

`/` is one sentence. *It's 2:14 am. I'm Aaryan. I build apps, take photos, write
poems, make music and once spent a term on crabs.* The time is live and can be
dragged. The page opens in the middle, with a road in both directions.

**Every phrase is a door.** Tap one and its look grows out of the word and covers
the screen. All five are made from his own work:

| Phrase | Look | Made from |
|---|---|---|
| build apps | a working drawing on indigo | the ink lines of his crab |
| take photos | Kyoto at night, melting at the edges | his photographs |
| write poems | black ink on crumpled red paper | his line drawing of the crab |
| make music | moon over a dark sea, which moves to the song | his Fukui artwork, at night |
| on crabs | a print: sun, sea, hills and the crab | his Fukui artwork, by day |

**Down is the work.** A tunnel of torii gates with photographs hanging in it. Walk
up to one and it melts outward until it fills the screen. Turn back and you turn
round: the poems are on the backs of the gates, as the writing is at Fushimi Inari.

**Up is the life walk.** Days and nights go by and the years count down to a door.
Behind it is the first thing he remembers. From there you walk forward again, from
Sughad to Fukui. Three rules hold it together:

- *The gates never stop.* Every memory fades up at the end of a run of them and
  fades out as the next run closes over it.
- *One sun follows you.* The same disc is the light behind the first door, the sun
  over the farmhouse, the real sun in a photo, the moon in a window, and the red
  sun at the end.
- *It is a loop.* The last thing in Fukui is a yellow tag. Then the sentence is
  back, and you know what the tag means.

**The first door is shut.** You can walk back through the years to the hallway, but
the door at the end has a slip pinned to it: a line from one of his poems with a
word missing. The whole line is painted on the back of a gate below the sentence.
Each look asks about its own poem, so the answer is always in the gates you came
from. A wrong guess says where to look and offers to walk you there, the second
gives the first letter, and the third gives it away. It asks once. While the door is
shut the page really ends there, so there is nothing to scroll past. The lines are
in `LOCK` in `words.ts`, and `engine/lock.ts` does the asking.

Photographs are real wherever one exists. Everything else is drawn on the spot and
"printed" to match his crab: flat colour, a dark line round it, specks of paper
showing through. Those drawings leave things out on purpose. The doors in the
hallway carry no numbers, and the phone can't be read.

Every word is in `components/walk/words.ts`, in order, with how many screens of
scrolling each line stays up. It goes through the same name guard as `content/`.

| Where | What |
|---|---|
| `components/walk/words.ts` | all the text, the photo captions, and the timing of the story |
| `engine/walk.ts` | scrolling, turning round, the sentence, the frame loop |
| `engine/life.ts` | where each memory starts and how it fades |
| `engine/gates.ts` | the tunnel and its four skins |
| `engine/melt.ts` | the photo effect, one fragment shader |
| `engine/sughad.ts`, `rooms.ts`, `pictures.ts` | the memories themselves |
| `engine/lock.ts` | the question on the first door |
| `look.css` | lettering, tabs and menu, shared with every other page |
| `public/walk/` | photographs and artwork |

It holds up without its tricks. With reduced motion the trips become jumps and
everything else is a fade. Without WebGL the photos are plain photos. Without
JavaScript the sentence is a sentence, with ordinary links. The whole story is real
text in the page, in order, for anyone listening instead of looking.

---

## 12. Every other page

Press anything and you stay in the same world. A page takes the look of the phrase
it belongs to, opens on that picture with its title on strips, and then you walk.
The gates go by behind, and what the page has to say is on sheets of paper in front
of them.

| Pages | Look |
|---|---|
| Résumé, About | the print, by day |
| Builds, EpiSafe | the working drawing |
| Writing, and every piece in it | ink on red paper, or one of his flower photographs |
| Photos, Gear rentals | Kyoto at night |
| Work, Becoming, a page that isn't there | the moon |

- *The posts carry names and dates.* At Fushimi Inari each gate says who gave it and
  when. On the résumé they say where he worked and when.
- *The menu is the sentence.* The same one as the homepage, at the bottom, with the
  phrase you are in marked. On a phone it steps aside while you read.
- *You come out at the sea.* Every page ends past the last gate, with the sun, the
  crab, and a way to say hi.

`components/inside/Inside.tsx` is the room, `parts.tsx` the pieces a page is made of
(`Open`, `Sheet`, `End`, `Menu`), `engine.ts` the walk behind it, borrowed from the
homepage, and `inside.css` how it all looks. A page is ordinary HTML first. Without
JavaScript the picture stays a picture and the sheets stay sheets.

The builds with no screenshot are drawn in `drawings.tsx` from the real thing: the
map from the writing itself, the keys that really have a poem behind them, the beat
the sequencer really opens with. The rental kit in `gear.tsx` is drawn to match the
crab, until there are photographs of it.

---

## 13. The yellow tag

The life walk ends on a yellow tag and says *now you know where to look*. This is
where. The crab holds one on the homepage and at the end of every page, and each
piece of writing that belongs to a chapter has one hanging from it. Press it and it
says *mera dil patthar ho gaya*, which is the way into Becoming. Nothing explains
this anywhere on the site, and nothing should.
