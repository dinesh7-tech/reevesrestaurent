
# Reeves Royale Restaurant — Luxury Hospitality Site

A bespoke, editorial luxury restaurant experience for Reeves Royale (Kakinada). No template patterns, no stock images, no external image URLs — purely typographic, arch-motif, gold-on-parchment design with cinematic motion.

## Design Foundation

**Palette** (parchment + espresso + royal gold):
- Backgrounds: `#F6F0E4` / `#ECE2CD` / `#FBF8F1`
- Espresso: `#3A271B` / Deep brown: `#2C1A0E`
- Gold trio: `#B8860B` / `#D4A843` / `#E9C977`
- Text: `#2C1A0E` / `#5C3D2E` / `#8C6D5B`

**Typography** (loaded via `<link>` in `__root.tsx`):
- Display: Cormorant Garamond (300–700)
- Body: Jost (300–600)
- Hero scale: `clamp(72px, 10vw, 150px)`

**Motif:** Royal arch (`border-radius: 280px 280px 24px 24px`) used as a global decorative system in hero, story, menu panels, ambience, and CTA.

**Texture:** Parchment gradient body + subtle gold radial-dot pattern overlay.

## Sections (single-page, route `/`)

1. **Navbar** — Fixed, glass-cream (`backdrop-blur`), centered serif logo, gold underline link hover, "Reserve Table" gold pill. Gains shadow on scroll.
2. **Hero** — 100vh, 2-col. Left: label + massive heading "WHERE GREAT TASTE MEETS ROYAL HOSPITALITY" (Royal in gold italic) + dual CTAs. Right: giant pure-CSS royal arch with "ROYALE" watermark + floating gold particles.
3. **Story** — Alternate cream bg. Left: copy + pull quote. Right: arch card with Utensils icon, "Est. 2018", hours.
4. **Experience Timeline** — Vertical timeline alternating L/R, 120px+ gold outline numerals 01–04 (Biryanis / Ambience / Hospitality / Multi-cuisine).
5. **Signature Menu** — Horizontal snap-scroll, 3 giant arch panels (Biryani Royale / Andhra Heritage / Global Kitchen) with item lists.
6. **Royal Ambience** — 3 arch cards (Fine Dining / Family Celebrations / Private Gatherings), gradient interiors, floating gold accents.
7. **Info Strip** — Horizontal luxury bar: Clock / MapPin / Wifi / Truck with hours, address, amenities, dining options.
8. **Reservation CTA** — Sole dark espresso section. Centered "READY FOR A ROYAL EXPERIENCE?" with gold dividers + dual CTAs.
9. **Footer** — Centered luxury layout: logo, tagline, divider, location, hours, quick links, copyright.

## Motion System (Framer Motion, ease `[0.22, 1, 0.36, 1]`)

- `WordsPullUp` / `WordsPullUpMultiStyle` — hero word reveal with blur→sharp
- Section clip-path reveals
- Card scale 0.92 → 1
- Timeline stagger
- Menu panel slide reveal
- `AnimatedCounter` for numbers
- Floating arch motion + slow particle drift
- `MouseGlow` — desktop cursor radial-gradient follower (500px, soft-light blend, pointer-events none)

## Components

`Navbar`, `HeroSection`, `StorySection`, `ExperienceTimeline`, `SignatureMenu`, `RoyalAmbience`, `InfoStrip`, `ReservationSection`, `Footer`, `WordsPullUp`, `WordsPullUpMultiStyle`, `AnimatedCounter`, `GoldDivider`, `SectionBadge`, `MouseGlow`, `FloatingParticles`, `ArchCard`.

## Technical Notes

- **Stack:** TanStack Start (existing) + React + TS + Tailwind v4 + Framer Motion + Lucide. Install `framer-motion`.
- **Design tokens** added to `src/styles.css` under `@theme` (colors, fonts, arch radius). No `tailwind.config.js`.
- **Fonts** loaded via `<link>` in `src/routes/__root.tsx` head (preconnect + Cormorant Garamond + Jost). Update site `<title>` and meta to Reeves Royale.
- **Index route** (`src/routes/index.tsx`) replaces placeholder with full page composition.
- **Zero external images** — all visuals from CSS gradients, arches, typography, Lucide icons.
- **Responsive:** mobile single-col + hamburger, tablet 2-col, desktop full luxury layout.
- **SEO:** route-level title "Reeves Royale — Royal Dining in Kakinada", description, OG tags. Sitemap.xml + robots.txt.

## Out of Scope (this pass)

- Backend / Lovable Cloud (no reservation persistence — CTAs are visual; can add later)
- Multiple routes (single immersive page as specified)
- Dark mode toggle

Ready to build on approval.
