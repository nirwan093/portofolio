---
name: Nirwan Dinata Portfolio
description: Clinical and engineering dossier portfolio designed around crisp architectural typography, verified high-contrast light surfaces, and rapid project scanning.
colors:
  academic-maroon: "#8B1E32"
  academic-maroon-deep: "#6E1627"
  maroon-tint: "#F9ECEF"
  maroon-border: "#D9A7B2"
  on-maroon: "#FFFFFF"
  cool-alabaster: "#F7F8FA"
  paper-white: "#FFFFFF"
  slate-subtle: "#EDF0F4"
  portrait-mat: "#E2E4E6"
  slate-ink: "#111827"
  slate-body: "#374151"
  slate-muted: "#4B5563"
  rule-subtle: "#CBD5E1"
  rule-strong: "#94A3B8"
  control-border: "#64748B"
  status-success: "#14532D"
  status-success-bg: "#E6F4EA"
  status-error: "#991B1B"
  status-error-bg: "#FEE2E2"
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
  md: "10px"
  lg: "14px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.academic-maroon}"
    textColor: "{colors.on-maroon}"
    rounded: "{rounded.sm}"
    padding: "11.5px 22.4px"
  button-primary-hover:
    backgroundColor: "{colors.academic-maroon-deep}"
    textColor: "{colors.on-maroon}"
  button-secondary:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.sm}"
    padding: "11.5px 22.4px"
  button-secondary-hover:
    backgroundColor: "{colors.maroon-tint}"
    textColor: "{colors.academic-maroon}"
  chip-tech:
    backgroundColor: "{colors.slate-subtle}"
    textColor: "{colors.slate-body}"
    rounded: "4px"
    padding: "3.8px 9.6px"
  dossier-card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.md}"
    padding: "24px"
---

# Design System: Nirwan Dinata Portfolio

## Overview

**Creative North Star: "Rekam Sistem: Clinical & Engineering Dossier"**

This visual system draws its discipline from clinical specification records, institutional engineering dossiers, and single-binary systems documentation. It rejects dark-mode neon developer templates, gradient typography, floating blur cards, and decorative particle canvases in favor of crisp architectural daylight surfaces that harmonize naturally with Nirwan Dinata's formal Telkom University maroon studio portrait.

Every section uses measured structural contrast, hairline dividers, and progressive disclosure so busy recruiters and clients can verify six shipped production systems, registered copyright proof, and contact channels within seconds across desktop, tablet, and mobile viewports.

**Key Characteristics:**
- Verified WCAG AA and AAA contrast across every ink, tag, input border, and interactive state.
- Flat architectural hierarchy built from surface alternation (alabaster and paper white) and 1px hairline rules instead of soft drop shadows.
- Single restrained brand accent (Academic Maroon) paired with neutral slate typography and tabular monospace metadata.
- Progressive disclosure in the Projects dossier so all six systems remain scannable upfront and expandable on demand.

## Colors

The palette pairs cool alabaster and pure white architectural surfaces with high-contrast slate ink and a single authoritative maroon accent derived from the portfolio portrait.

### Primary
- **Academic Maroon** (`#8B1E32`): Reserved for primary actions, active navigation states, focus indicators, the period in the `ND.` wordmark, domain labels, and verified document highlights (9.01:1 white text contrast on solid fills; 8.48:1 against cool alabaster).
- **Academic Maroon Deep** (`#6E1627`): Hover and pressed fill state for primary calls to action.
- **Maroon Tint** (`#F9ECEF`) and **Maroon Border** (`#D9A7B2`): Subtle tinted background and boundary for active states, advanced skill badges, and the registered copyright document action (7.84:1 contrast with Academic Maroon text).

### Neutral
- **Cool Alabaster** (`#F7F8FA`): Primary page ground and alternating quiet section canvas (Hero, Skills, Experience, Contact).
- **Paper White** (`#FFFFFF`): Elevated card surface and alternating content sections (About, Projects, Education, Footer).
- **Slate Subtle** (`#EDF0F4`): Secondary surface for tech-stack tags, intermediate skill pills, and subtle hover fills.
- **Portrait Mat** (`#E2E4E6`): Neutral studio backdrop mat matching the portrait photography seamlessly.
- **Slate Ink** (`#111827`): Primary headings, logo wordmark, and primary values (16.69:1 on alabaster).
- **Slate Body** (`#374151`): Long-form prose, project feature descriptions, and secondary labels (10.31:1 on white).
- **Slate Muted** (`#4B5563`): Technical metadata, dates, and form placeholders (7.56:1 on white; 6.61:1 on subtle tags).
- **Rule Subtle** (`#CBD5E1`) and **Control Border** (`#64748B`): Structural 1px dividers and >=4.5:1 interactive input/button boundaries.
- **Semantic Status** (`#14532D` / `#E6F4EA` for success; `#991B1B` / `#FEE2E2` for validation errors): Strictly scoped to availability indicators and form submission feedback.

### Named Rules
**The Single-Accent Discipline Rule.** Academic Maroon is the only brand color on the page; never introduce ad-hoc accent hues for individual cards or sections.
**The Verified-Contrast Rule.** Every text token must remain >=4.5:1 against its actual rendered surface, and every interactive input or button border must remain >=3:1 against its adjacent background.

## Typography

**Display Font:** Schibsted Grotesk (weights 600, 700, 800; fallback system sans)
**Body Font:** Source Sans 3 (weights 400, 500, 600; fallback system sans)
**Label/Mono Font:** Spline Sans Mono (weights 400, 500, 600; fallback system monospace)

**Character:** Editorial Nordic grotesk headings provide calm technical authority, paired with humanist Source Sans 3 for dense bilingual Indonesian/English prose and Spline Sans Mono strictly for data, dates, tech stacks, and the `ND.` wordmark.

### Hierarchy
- **Display** (800, `clamp(2.4rem, 5.2vw, 4.25rem)`, line-height 1.06, tracking -0.03em): Hero name only.
- **Headline** (800, `clamp(1.75rem, 3.2vw, 2.5rem)`, line-height 1.15, tracking -0.025em): Section `<h2>` headings, balanced with `text-wrap: balance`.
- **Title** (700, `clamp(1.125rem, 1.8vw, 1.3rem)`, line-height 1.28, tracking -0.015em): Project titles, role titles, education headers, and category `<h3>` headings.
- **Body** (400-500, `1rem` to `1.0625rem`, line-height 1.65-1.75): Narrative copy and bullet breakdowns, capped at `60ch` to `65ch` measure with `text-wrap: pretty`.
- **Label** (500-600, `0.78rem` to `0.85rem`, `tabular-nums`): Monospace metadata, dates, domain tags, and tech stack chips without decorative all-caps wide tracking.

### Named Rules
**The No-Kicker Rule.** Never park uppercase tracked eyebrow labels above section headings; let the `<h2>` and crisp bottom hairline divider anchor each section directly.
**The Measure Cap Rule.** Keep all multi-sentence body paragraphs and bullet lists within `58ch` to `65ch` across desktop and tablet viewports.

## Layout

Content lives inside a centered `1160px` container (`padding-inline: clamp(1rem, 3.5vw, 2rem)`) with alternating full-bleed background bands (`Cool Alabaster` and `Paper White`) separated by 1px horizontal rules. Section vertical padding scales smoothly via `clamp(4.25rem, 7vw, 6.25rem)`.

Each section uses a deliberate composition matching its content rather than repeating one card grid:
- **Hero:** Asymmetric 7:5 split (content left, 4:5 portrait frame right); collapses text-first above the fold below `920px`.
- **About:** Two-column narrative and structured `<dl>` profile dossier (`1.25fr / 0.95fr`), stacking below `880px`.
- **Skills:** Responsive 3-column grid (`>1040px`), 2-column tablet grid (`681px-1040px`), and 1-column mobile stack (`<=680px`).
- **Projects:** Full-width horizontal dossier rows (`minmax(168px, 196px) / 1fr / auto`) collapsing into clean vertical cards below `960px`.
- **Experience:** Two-column chronological ledger (`minmax(210px, 270px) / 1fr`) separated by horizontal rules, stacking below `820px`.
- **Education:** Balanced 2-column grid pairing the Telkom University degree card beside the Digital Forensics Coursework card, stacking below `920px`.
- **Contact:** Two-column layout pairing direct contact channels beside the validated message form, stacking below `920px`.

## Elevation & Depth

This system is deliberately flat by default. Depth and grouping are established through two crisp surface planes (`#F7F8FA` ground vs `#FFFFFF` elevated surfaces) and clean 1px structural borders (`#CBD5E1`) rather than soft drop shadows, blurs, or glowing halos. Interactive states respond through crisp border darkening, subtle background tint shifts, and high-contrast `:focus-visible` outlines (`2.5px solid #8B1E32`, `3px` offset).

### Named Rules
**The Flat-By-Default Rule.** Declare structure with crisp 1px borders and tonal surface planes; never combine 1px borders with wide blurred drop shadows.

## Shapes

Corners follow a restrained, functional three-step radius scale: compact controls, tags, and inputs (`6px`), structural cards and grouped dossiers (`10px`), and the hero portrait frame (`14px`). Circular `50%` geometry is reserved exclusively for the floating BackToTop control and small list/status dots. Never use one-sided colored left accent bars on rounded containers.

## Components

### Buttons
- **Shape:** Subtle technical rectangle (`6px` radius), minimum `44px-48px` height for touch reliability.
- **Primary:** Solid Academic Maroon (`#8B1E32`) fill with Paper White (`#FFFFFF`) text and `1.5px` matching border; darkens to `#6E1627` on hover and translates `1px` on press (disabled under reduced motion).
- **Secondary:** Paper White (`#FFFFFF`) surface with Slate Ink (`#111827`) text and `1.5px` `#64748B` border; shifts to Maroon Tint (`#F9ECEF`) with maroon border and ink on hover.

### Chips
- **Style:** Tech stack tags use Slate Subtle (`#EDF0F4`) fill, 1px `#CBD5E1` border, `4px` radius, and Spline Sans Mono `0.78rem` text.
- **State:** Skill tier badges distinguish `Advanced` (Maroon Tint + Maroon ink), `Intermediate` (Slate Subtle + Slate Body), and `Basic` (Paper White + Slate Muted).

### Cards / Containers
- **Corner Style:** `10px` radius (`14px` for hero portrait container).
- **Background:** Alternates against its parent section (`#FFFFFF` on `#F7F8FA` ground, `#F7F8FA` on `#FFFFFF` sections).
- **Shadow Strategy:** None; flat 1px `#CBD5E1` borders.
- **Internal Padding:** `1.25rem` on compact viewports scaling to `1.65rem-2rem` on desktop.

### Inputs / Fields
- **Style:** Paper White (`#FFFFFF`) surface, `1.5px solid #64748B` border, `6px` radius, minimum `46px` height, explicit `<label for>` and `autocomplete`.
- **Focus:** `2.5px solid #8B1E32` `:focus-visible` outline with `2px` offset (never `outline: none`).
- **Error / Disabled:** Invalid fields apply `#991B1B` border, `#FEE2E2` fill tint, `aria-invalid="true"`, and paired icon+text inline alert messages.

### Navigation
- Sticky `68px` hairline header anchored by the `ND.` Spline Sans Mono wordmark (with Academic Maroon period), `IntersectionObserver`-driven `aria-current="location"` active highlight, and a labeled mobile drawer (`Menu` / `Close`, `>=44px`) supporting `Escape` and outside-click dismissal.

### Expandable Project Dossier Row
- Signature portfolio pattern combining 5-second scanning with full architectural depth: displays domain label, point count, semantic `<h3>` title, role, tech stack tags, prominent `Lihat Hak Cipta` link (when present), and a native `<button aria-expanded>` disclosure toggle (`Lihat detail` / `Tutup detail`) that reveals the full 3-point technical breakdown at `65ch` measure. Includes a section-level `Buka semua detail` / `Tutup semua detail` control.

## Do's and Don'ts

### Do:
- **Do** preserve the `ND.` wordmark with its Academic Maroon period and crisp monospace weight.
- **Do** maintain >=44x44px hit areas and visible `:focus-visible` outlines on every link, button, and form control.
- **Do** keep all body copy immediately visible at `opacity: 1` and gate non-essential motion behind `prefers-reduced-motion: no-preference`.
- **Do** use consistent `1.75px` stroke inline SVGs with `aria-hidden="true"` beside visible labels.

### Don't:
- **Don't** reintroduce gradient text, pulsing status dots, blinking fake terminal cursors, dark glows, or animated particle canvases.
- **Don't** place uppercase eyebrow kickers above section `<h2>` headings.
- **Don't** use raw emoji glyphs as UI icons or stack decorative icon tiles above headings.
- **Don't** fabricate metrics, testimonials, internal IPs/domains, credentials, or patient data.
