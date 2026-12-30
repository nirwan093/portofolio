---
name: Nirwan Dinata Portfolio
description: High-contrast dark Carbon Obsidian engineering portfolio with GPU-composited animated gradient silk layers, warm amber-copper modern accents, and scannable expandable project rows.
colors:
  obsidian-ground: "#0B0D12"
  obsidian-surface: "#131722"
  obsidian-raised: "#1A202F"
  obsidian-subtle: "#202738"
  portrait-mat: "#E2E4E6"
  ink-light: "#F3F4F6"
  ink-secondary: "#CBD5E1"
  ink-muted: "#9CA3AF"
  amber-gold: "#F59E0B"
  warm-copper: "#FB923C"
  luminous-gold: "#FBBF24"
  copper-link: "#FDBA74"
  bronze-tint: "#2A1B14"
  bronze-border: "#78492A"
  on-gradient-ink: "#140B02"
  rule-subtle: "#262D40"
  rule-strong: "#39435C"
  control-border: "#788296"
  status-success: "#6EE7B7"
  status-success-bg: "#0D2C22"
  status-error: "#FDA4AF"
  status-error-bg: "#33131A"
typography:
  display:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(2.4rem, 5.2vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(1.125rem, 1.8vw, 1.3rem)"
    fontWeight: 700
    lineHeight: 1.28
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Source Sans 3, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Spline Sans Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.8rem"
    fontWeight: 500
    lineHeight: 1.35
rounded:
  sm: "6px"
  md: "12px"
  lg: "16px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.amber-gold}"
    textColor: "{colors.on-gradient-ink}"
    rounded: "{rounded.sm}"
    padding: "11.5px 22.4px"
  button-secondary:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.sm}"
    padding: "11.5px 22.4px"
  chip-tech:
    backgroundColor: "{colors.obsidian-subtle}"
    textColor: "{colors.ink-secondary}"
    rounded: "4px"
    padding: "3.8px 9.6px"
  dossier-card:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.md}"
    padding: "24px"
---

# Design System: Nirwan Dinata Portfolio

## Overview

**Creative North Star: "Carbon Obsidian & Warm Copper Dossier"**

Crafted per explicit user direction for a dark theme with an animated modern gradient background and effortless readability. Deep carbon obsidian surfaces (`#0B0D12` and `#131722`) rest over slow GPU-composited diagonal silk-gradient layers (deep burgundy, warm bronze, and midnight slate) that echo Nirwan Dinata's maroon Telkom University studio portrait without resorting to purple-neon or cyan-on-dark AI clichés.

High-opacity obsidian cards protect copy legibility at every scroll position while an Amber Gold to Warm Copper gradient (`#F59E0B` to `#FB923C`) anchors primary actions, section divider rules, and active highlights.

**Key Characteristics:**
- Verified WCAG AA and AAA contrast on dark surfaces (16.26:1-17.66:1 primary ink, 10.95:1-12.05:1 body copy, 5.87:1-7.05:1 muted metadata, 8.60:1-9.07:1 dark ink on amber-copper gradient CTAs).
- GPU-only animated diagonal gradient silk background (`transform: translate3d`) with `prefers-reduced-motion` support and a dedicated `Jeda latar` / `Putar latar` button in the footer.
- Progressive disclosure in Featured Projects so all six shipped systems remain scannable upfront and expandable on demand.

## Colors

### Primary
- **Amber Gold to Warm Copper** (`#F59E0B` -> `#FB923C`): Modern diagonal gradient for primary actions, active project toggles, advanced skill bars, and section header dividers. Always paired with dark ink (`#140B02`, 8.60:1 to 9.07:1 contrast).
- **Luminous Gold** (`#FBBF24`) and **Copper Link** (`#FDBA74`): High-contrast dark-mode accent ink for domain tags, active states, links, and the `ND.` wordmark period (10.72:1 to 11.64:1).
- **Bronze Tint** (`#2A1B14`) and **Bronze Border** (`#78492A`): Subtle tinted container for active navigation, advanced skill pills, portrait frame border, and the registered copyright document link.

### Neutral
- **Obsidian Ground** (`#0B0D12`), **Obsidian Surface** (`#131722`), **Obsidian Raised** (`#1A202F`), and **Obsidian Subtle** (`#202738`): Four calibrated dark tonal planes.
- **Ink Light** (`#F3F4F6`), **Ink Secondary** (`#CBD5E1`), and **Ink Muted** (`#9CA3AF`): Three-step light ink scale passing WCAG AA on every surface.
- **Rule Subtle** (`#262D40`), **Rule Strong** (`#39435C`), and **Control Border** (`#788296`): Hairline structural rules and >=3.7:1 interactive control boundaries.
- **Semantic Status** (`#6EE7B7` on `#0D2C22` / `#34D399` solid for success; `#FDA4AF` on `#33131A` / `#B91C1C` solid for errors).

## Typography

**Display Font:** Schibsted Grotesk (600, 700, 800)
**Body Font:** Source Sans 3 (400, 500, 600)
**Label/Mono Font:** Spline Sans Mono (400, 500, 600)

## Layout

Centered `1160px` container alternating shaded obsidian bands over the fixed GPU animated gradient background, cleanly responsive across `375px`, `768px`, and `1440px` with zero horizontal overflow.

## Elevation & Depth

Layered obsidian surface stepping (`#0B0D12` -> `#131722` -> `#1A202F` -> `#202738`), full 1px borders, subtle animated gradient atmosphere behind sections, and a single scrolled navbar blur (`backdrop-filter: blur(14px)`).

## Shapes

Compact controls (`6px`), dossier cards (`12px`), and hero portrait container (`16px` outer with `10px` obsidian bezel framing the `8px`-rounded portrait).

## Components

### Buttons
- **Primary:** `linear-gradient(135deg, #F59E0B 0%, #FB923C 100%)` with `#140B02` bold text, `6px` radius, `>=46px` height.
- **Secondary:** `#131722` surface, `1.5px solid #788296` border, `#F3F4F6` text.

### Ambient Background & Footer Pause Control
- Two full-bleed GPU-composited diagonal gradient silk layers drifting slowly over `26s-32s`, automatically paused under `prefers-reduced-motion: reduce`, with a `Jeda latar` / `Putar latar` button (`>=44px`) in the footer.

## Do's and Don'ts

### Do:
- **Do** keep `color-scheme: dark` and verified >=4.5:1 text / >=3:1 border contrast on all dark surfaces.
- **Do** preserve `ND.` wordmark, `>=44px` touch targets, `:focus-visible` outlines, and expandable project rows.

### Don't:
- **Don't** use purple-blue or cyan-on-dark gradients, floating circular spotlight orbs, or one-sided border stripes on rounded cards.
