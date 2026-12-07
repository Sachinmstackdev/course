# Design System: DeutschFlow

> Persisted from `ui-ux-pro-max` for the DeutschFlow Next.js project.

## Pattern
- **Name:** Hero + Testimonials + CTA
- **Conversion Focus:** Social proof before CTA. Concise verified testimonials with name and role, previous/next and pause controls, stop rotation on focus, hover, and reduced motion, and announce slide position.
- **CTA Placement:** Hero (sticky) + Post-testimonials
- **Sections:** Hero > Problem statement > Speaking Lab > Curriculum > Testimonials carousel > Pricing CTA > FAQ

## Style
- **Base Style:** Soft UI Evolution + Editorial Grid
- **Mode Support:** Light supported
- **Accessibility:** Contrast >= 4.5:1, visible keyboard focus rings (`outline: 3px solid #0D9488`), `prefers-reduced-motion` respected, native `<button>` semantics with `aria-pressed` / `aria-selected`.

## Colors
| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#0D9488` | `--color-primary` |
| Primary Dark | `#0F766E` | `--color-primary-dark` |
| Secondary | `#2DD4BF` | `--color-secondary` |
| Accent/CTA | `#EA580C` | `--color-accent` |
| Accent Hover | `#C2410C` | `--color-accent-hover` |
| Background | `#F8FAFC` | `--color-bg` |
| Background Mint | `#F0FDFA` | `--color-bg-mint` |
| Card Surface | `#FFFFFF` | `--color-surface` |
| Ink | `#0F172A` | `--color-ink` |
| Muted Ink | `#475569` | `--color-ink-muted` |
| Border | `#CBD5E1` | `--color-border` |
| Border Teal | `#99F6E4` | `--color-border-teal` |

## Typography
- **Pairing:** Classic Elegant (`Playfair Display` headings + `Inter` body)
- **CSS Variables:** `--font-display`, `--font-sans`

## Pre-Delivery Checklist
- [x] No emojis as icons (inline Lucide-style SVGs used throughout)
- [x] `cursor: pointer` on all clickable elements
- [x] Hover states with smooth 200ms transitions
- [x] Light mode text contrast >= 4.5:1
- [x] Focus states visible for keyboard navigation (`:focus-visible`)
- [x] `prefers-reduced-motion` respected
- [x] Responsive across 375px, 768px, 1024px, 1440px
