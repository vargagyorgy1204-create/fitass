# Fitass redesign: két koncepció

Előnézet (a repo gyökeréből): `python -m http.server 8765`, majd
`http://localhost:8765/concepts/a/` és `http://localhost:8765/concepts/b/`.

## A: Acél és tölgy (prémium, konverzió-fókusz)
- Ötlet: a hero-ban edzésformát választ a látogató, és az oldal azonnal megmutatja a következő időpontot és az edzőt; az „Ezt foglalom” gomb előtölti a foglalási űrlapot.
- Paletta: mist `#EDF1F0`, petrol `#0C2426`, oak `#A8501A`, sand `#E7DCCB`, oak-hi `#E8A268`.
- Betűk: Bricolage Grotesque (cím), Instrument Sans (szöveg), saját tárhelyről.
- Signature: osztályválasztó, amely a heróképet, a következő időpontot, az edzőt és az űrlapot együtt vezérli.

## B: Pálya (merész, tipográfia-vezérelt)
- Ötlet: ultramarin háttér, óriás kondenzált betűk, kemény élek. Az oldal egy edzőtábla: nincs dekoráció, a tipográfia a látvány.
- Paletta: blue `#2230FF`, deep `#1620C7`, ink `#0A0A23`, chalk `#F2FF7A`, bone `#F4F4EE`.
- Betűk: Big Shoulders Display 800/900 (cím), Space Grotesk (szöveg), saját tárhelyről.
- Signature: edzőnév-lista; a névre mutatva/kattintva ott játszódik le az edző videója (egyetlen videóelem, csak a kiválasztott töltődik).

## Lighthouse (lokális, headless Chrome, szimulált mobil / desktop)
Lásd `lighthouse-summary.json`. Egy mérés eredménye (futásonként kb. ±3 pont ingadozik):

| | Teljesítmény mobil | Teljesítmény desktop | Akadálymentesség | Bevált gyakorlatok |
|---|---|---|---|---|
| A | 96 | 100 | 100 | 100 |
| B | 93–97 | 100 | 100 | 100 |

A SEO pont (63) szándékosan alacsony: `noindex` van az oldalon, ezt a Lighthouse „nem indexelhető” hibaként jelzi.

## Képernyőképek
`{a|b}-{1440x900|390x844}-{hero|trainers|prices|booking|booking-errors|booking-success}.png`

## C: Erőtér (B + A hibrid, oxblood paletta)
- Márka: Erőtér. Cím: Budapest, IX. kerület, Vasöntő utca 7. (kitalált). Telefon és e-mail kitalált (`+36 30 000 0000`, `info@erotter.example`).
- Paletta: oxblood `#2A0B0E`, wine `#3D1116`, signal red `#E63A2E`, cream `#F3E9DA`, ink `#130406`.
- Betűk: Big Shoulders Display 900/800 + Space Grotesk, saját tárhelyről.
- Signature: osztályválasztó (kép, következő időpont, edző, előtöltött foglalás) + edzőnév-lista videóval.
- Lighthouse (3 futás): mobil 94 / 98 / 95, desktop 100; akadálymentesség 100; bevált gyakorlatok 100.
- Kontraszt: lásd a jelentést; a piros csak gombokon (ink szöveggel, 4,78:1), nagy címeken és kiemeléseken szerepel.
- Képernyőképek: `c-{1440x900|390x844}-{hero|picker|booking-prefilled|trainers|prices|booking-errors|booking-success}.png`

### C: Ironforge-ötletek (SZÉP-badge, körvonalas H1, hero-reveal)
- Motion: tiszta CSS (keyframes + `animation-timeline: scroll()`), nincs GSAP/Lenis; mágneses CTA ~12 sor JS. `prefers-reduced-motion` alatt minden végállapotban jelenik meg.
- Lighthouse mobil (6 futás): 99, 72 (gépi zaj, TBT 1,8 s), 91, 99, 93, 99; desktop 99–100; CLS 0.
- Képek: `c-motion-*.png` (betöltés, scrub, reduced-motion, mobil).

### C: osztályadatok, szakaszszámozás, tegező hang
- Picker: címke, időtartam, szint, 5 szegmenses intenzitásmérő (`aria-label="Intenzitás: x/5"`); hover/fókusz: piros él + 1,04-es kép-zoom (mozgáscsökkentésnél nincs zoom).
- Szakaszok: [ 01 // ÓRÁK ] … [ 06 // HELYSZÍN ]; az apró piros szöveg világosabb pirosat (`#FF6A5C`, 5,8:1 a wine-on) használ, krémen sötét pirosat (`#A81F15`, 6,1:1).
- Hang: végig tegező (meta, gombok, űrlap, hibaüzenetek, siker).
- Lighthouse mobil: 92 / 90 / 91 (ebben a mérési körben a TBT ~350 ms), desktop 100.

### C: új Canva vizuálok, edzőfotók videók helyett
- Képek: `concepts/media/c3-*.webp` (q80, metaadat nélkül); eredeti JPG-k a `concepts/media/src/` mappában, ez git-ignorált.
- A videók kikerültek a C-ből (a/ és b/ még használja a régi videókat/posztereket, ezért a fájlok maradtak).
- Lighthouse mobil (3 futás): 93 / 95 / 93, desktop 100; akadálymentesség 100; CLS 0. Átvitt méret: ~700 KB (ebből ~760 KB tömörítetlen Lucide a CDN-ről), a saját fájlok ~430 KB.
- Képernyőképek: `c3-*.png`.

## Erőtér (C) – picker CTA + inline SVG
- Picker: the heading moved into the left column, so the card starts at the section top; facts row compacted. "Ezt foglalom" is fully visible with the section in view at 1440×900, 1366×768, 1280×720 and 390×844 (all six classes checked).
- Lucide CDN script removed; 18 icons are inline SVG copied from lucide-static (currentColor, stroke 1.75, aria-hidden, width/height set). The open/closed door icon swaps its inner markup in JS.
- Schedule board and price ledger build in idle time (or on first interaction).
- Lighthouse mobile ×3: perf 100 / 99 / 99, TBT 90 / 110 / 100 ms, CLS 0, a11y/best-practices 100 (SEO 63 is the intentional noindex). Desktop 100 ×3.

## Erőtér (C) – trainer roster
- Rows: index, name, specialty, experience badge (Anna 8, Péter 10, Réka 7, Márton 9 év), arrow. Desktop fine-pointer: cursor-following portrait preview (transform-only); touch/reduced motion: static photo.
- Click/Enter opens a native modal dialog drawer (focus trap, Esc, backdrop, scroll lock). CTA prefills booking with the trainer first class and their own next slot.
- Lighthouse mobile x3: 99/99/99, TBT 110/90/80 ms, CLS 0. Screenshots: c-trainers-*.png.
