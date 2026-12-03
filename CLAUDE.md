# Erőtér demo

VarBro portfolio **concept** site for a fictional Budapest gym, not a real client. Static HTML/CSS/JS,
no build step, deployed to GitHub Pages from `main` (root).

- Repo: `vargagyorgy1204-create/fitass` (the repo and URL keep the old "Fitass" name)
- Live: https://vargagyorgy1204-create.github.io/fitass/
- The earlier Fitass site and concepts A/B are archived: branch `redesign`, tag `archive-concepts-abc`.

## Testing: FAST vs FULL

**FAST** (default, after any change): one screenshot at 1440x900 and one at 390x844, plus a console check
(0 errors). Keep reports short. Screenshots go in `audit/` (only `audit/tmp/` is git-ignored).

**FULL CHECK** (only when the prompt says so): content audit of every section, drawer and booking;
function checks (all 6 picker classes, all 4 trainer drawers, every schedule slot, price tabs, form
validation + success, menu, anchors, Esc/focus, reduced motion); viewports 1920x1080, 1536x864,
1440x900, 1366x768, 1280x720, 820x1180, 390x844, 360x740 (no overflow, no clipped text, CTAs visible);
Lighthouse mobile + desktop, 3 runs; console and network (0 errors, 0 404s, nothing fetched twice);
first-load weight.

## Site notes (concept "Erőtér")

- One gym in Budapest: Erőtér, 1095 Budapest, IX. kerület, Vasöntő utca 7. (invented address); e-mail info@eroter.hu (plain text).
- Informal Hungarian ("te"), sentence case. No "Ön" forms.
- Palette ("more energy"): near-black base `#120708` (`--ox`), dark wine surface `#1E0C0E` (`--wine`),
  signal red `#FF3B2F` (`--red`), cream `#F3E9DA`, ink `#130406` (text on red/cream), mute `#DCCDB8`.
  Small red text on dark uses `#FF5A4E` (`--red-text`), on cream `#B3170D`, errors `#9B1C1C`.
  Neon: a glowing red strip under the header and thin glowing section dividers, glow on the primary
  CTA hover/focus and on the active picker item / filter (box-shadow, keep to 3-4 glowing things in view).
- Section rhythm: hero (base) > picker (surface) > red band > trainers (base) > schedule (surface) >
  red band "Az első alkalom ingyenes." > prices (base) > booking (cream) > location (surface) > footer.
- Fonts (self-hosted woff2, latin + latin-ext in `fonts/`): Big Shoulders Display 800/900 (display),
  Space Grotesk (text).
- Icons: inline SVG copied from `lucide-static` (stroke 1.75, `currentColor`, `aria-hidden`). No icon script.
- Images: our own Canva visuals as WebP in `media/` (hero 1280/1920/2560 + phone crop, classes 720/480,
  trainers 720/480, location 800/1280/1680). Originals live in `media/src/` (git-ignored). No hotlinked media.
- Keep `noindex`, the footer concept sentence, the image-illustration line and the "Made by VarBro" pill
  (links to https://varbro.pro).
- Contact is fake: `tel:+36300000000`, e-mail as plain text (no `mailto:`), social buttons are demo buttons.
- Only claims the content can back: no invented stats, no superlatives, no medical promises, no
  champion titles. Facts must match everywhere (picker, schedule, trainer rows, drawer, prices, booking).
- Files: `index.html`, `css/style.css`, `js/script.js`. No libraries.

### Single sources of truth (`js/script.js`)

- `CLASSES`: class names, tag line, duration, level, intensity, description, trainers.
- `SCHEDULE`: weekly slots `[day, time, class, trainer, free spots]` (Mon = 0). Free spots (1-8) are static demo values; 2 or fewer shows the red "Kevés hely" tag. The filter buttons (Összes + the 6 classes) are built from `CLASSES`; filtering uses View Transitions when supported, a CSS fade otherwise, nothing under reduced motion. Opening hours: Mon-Fri 7:30-21:00,
  Sat-Sun 9:30-14:30 (also in the hero status, Helyszín section and `openStatus`).
- `PLANS`: all prices (group, personal, paros = "Páros edzések": two people, one trainer; prices are per person, shown with "/ fő"). Nothing else in the page states a price.
- `INC` / `REC` (next to `PLANS`): the "Tartalmazza" list per bérlet row (by session count, `unl` for the cards) and the one "Ajánlott" bérlet per tab (8 edzés · 1 hónap). Keep includes to things the gym and photos support (no sauna). The SZÉP banner under the Árak heading names OTP, MBH and K&H.
- Opening hours appear in the hero status, the booking-side "Nyitvatartás" block and Helyszín; `openStatus` fills both "Most nyitva" lines.
- Footer legal links (Adatkezelési tájékoztató, ÁSZF, Cookie beállítások) open one shared demo `<dialog>`.
- Trainer rows, experience and the drawer content (bio, qualifications in a `<template>`) are in
  `index.html`; the drawer reads them from there.

### Trainer - class mapping

- Kovács Anna: Stretching (8 év)
- Nagy Péter: Boxing, Upper Body (10 év)
- Szabó Réka: Yoga flow, Stretching (7 év)
- Tóth Márton: Functional Training, TRX (9 év)

The drawer CTA prefills the booking with the trainer's first class and their own next session.

### Behaviour notes

- Hero: line-mask reveal (<= 1 s, no preloader); desktop photo scrub with CSS scroll-driven animation
  (`@supports` guarded). Primary CTA is magnetic on fine pointers.
- Trainers: cursor-following portrait on fine pointer >= 901px (off under reduced motion; then a static
  photo). Click/Enter opens a native modal `<dialog>` drawer (focus trap, Esc, backdrop, scroll lock).
- `.btn{text-shadow:none}` is required: a text-shadow on `.hero__in` leaks into the contrast calculation.
- Schedule board and price ledger are built in idle time (or on first interaction), below the fold.
- Target: Lighthouse mobile >= 95, TBT < 150 ms, CLS 0.

### Typography and motion notes

- Big Shoulders accents (É, Ő, Á ...) rise 0.18em above the caps (accent top = 0.98em, caps = 0.80em).
  Stacked display lines therefore need line-height >= 1.04 (>= 1.14 if the line above has a comma);
  single headings get `padding-top:.1em` so the accent clears the eyebrow above. Never go below that.
- The red facts band is exactly two lines on desktop (sized with `cqw` so line 1 never wraps), three phrases
  stacked on mobile.
- Trainer drawer fits one screen (photo 38vh, 15px bio, 2-column qualifications); only viewports shorter
  than ~680px may scroll inside it.
- Motion is added by JS only when motion is allowed (`html.anim`): masked heading reveal, fade-up blocks,
  schedule rows/slots/"Kevés hely" pulse, SZÉP frame drawing, and the price "training board" reveal
  (price slides up from a mask, thin red line draws under each row, the AJÁNLOTT frame draws last,
  tab switch slides rows out and in). Final prices are always in the DOM; reduced motion shows everything at once.

