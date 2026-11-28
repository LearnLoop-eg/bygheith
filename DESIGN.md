# Design: ByGheith

Cinematic personal-brand site on a light, warm field: cream ivory and warm beige chapters, burnt orange as the spot colour, olive as the second accent, matte black only for type and small details (Nov 2026 palette; the site must not read as dark). References: Lando Norris (Awwwards SOTY 2025) for spot-colour discipline and cinematic scroll; By-Kin / Mat Voyce for weighted smooth scroll and kinetic type.

## Tokens (`src/app/globals.css`)
- `--chalk #f7f5ed` cream ivory: the page and most chapters; `--chalk-2 #efe7da` light beige band; `--sand #d9c9b1` warm beige (Long Game, About quote, footer)
- `--ink #1b1b1b` matte black: text, button hover fills, small details. Never a section background.
- `--olive #556b3f` second accent: golf lines, the About quote, Work-with-me row hover
- `--signal #c75a2b` burnt orange: primary actions, emphasis, the ball flight, the career marquee band; `--signal-ink #f7f5ed` type on orange
- `--line #cdbda4` rules, `--mute #6b655b` / `--mute-dark #8c8578` secondary text and placeholders

## Type
- Mona Sans variable (self-hosted, OFL), width 112 weight 800 for `.display`, 400 for `.display-light`. Masks pad 0.18em so descenders never clip.
- Geist 100-900 (self-hosted, OFL): body and UI. `.label` for small caps labels.

## Motion (GSAP 3.15 + ScrollTrigger + SplitText, Lenis smooth scroll)
- Preloader: 000-100 count, GHEITH wordmark, curtain lift. First visit per session only.
- Hero: name left on cream; portrait bleeds off the right edge (58vw, full height) and melts into the cream (left edge is a CSS mask, bottom/top are overlays). Scroll pins; name slides away, photo widens to full screen, line lands over it.
- WordScrub manifesto, SplitReveal headings (lines rise from masks), ImageReveal (clip rise + scale settle + parallax), Counter.
- One velocity-reactive marquee (career). Pinned horizontal shoot strip with inner drift. Long Game: pinned ball flight drawn along an SVG arc, lessons swap per third.
- Magnetic buttons, fill-wipe hovers. All motion off under prefers-reduced-motion.

## Shape
- Photos 18px radius, pills for buttons, round 44 CTA in footer. Film grain fixed overlay.
