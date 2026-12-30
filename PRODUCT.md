# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are technical recruiters (HR and engineering hiring managers) and prospective freelance or contract clients evaluating Nirwan Dinata for Full-Stack Developer roles or web application projects. They typically scan the portfolio quickly across mobile and desktop screens to understand who Nirwan is, what real systems he has built, and how to contact him directly.

## Product Purpose

Personal portfolio website for Nirwan Dinata that presents his shipped full-stack web applications, technical skill foundation (web development, IT support/hardware/networking, digital forensics), work and organizational experience, education, and direct contact channels. Success means a recruiter or client grasps his profile within seconds, scans all six real projects without visual fatigue, opens deeper technical details when interested, verifies concrete proof (such as the registered copyright PDF), and contacts him without friction.

## Positioning

Telkom University Computer Engineering graduate who combines full-stack production web engineering (React, Node.js/Express, Go/Gin, Django, MySQL/MariaDB, real-time Socket.IO/SSE, CI/CD) with operational hospital IT, government sectoral data, and automotive service systems, grounded in practical IT hardware/networking support and digital forensics training.

## Operating Context

Evaluated by busy recruiters and clients on desktop (1440px), tablet (768px), and mobile (375px) viewports during candidate screening or vendor shortlisting. Visitors scan project domains, roles, and tech stacks first, expand details on selected projects, and use Email, WhatsApp, LinkedIn, GitHub, or the embedded Web3Forms message form to reach out.

## Capabilities and Constraints

- Existing technical stack is fixed: React 19, Vite 8, vanilla CSS, and Web3Forms (`https://api.web3forms.com/submit`) for contact form submission.
- All existing factual copy, links, and interactive behaviors (navigation, contact form, copyright PDF link, external social/WhatsApp/mailto links, back-to-top) must be preserved.
- Project cards must support fast scanning: concise summary upfront with expandable full technical details.
- Never display internal IP addresses, internal domains, credentials, or patient data.
- Never fabricate statistics, testimonials, live demo links, or unverified claims.
- Keep animations purposeful and lightweight; respect `prefers-reduced-motion`.
- Each implementation stage must pass `npm run build`.

## Brand Commitments

- Preserve the `"ND."` wordmark/logo.
- Existing verified assets: portrait photo at `/assets/profile.jpg` and Hermina registered copyright document at `/assets/hak-cipta-hermina.pdf`.
- Visual palette, typography, and layout are open for a complete redesign; the incumbent dark purple-blue glassmorphism look serves only as evidence and anti-reference.

## Evidence on Hand

- Six real projects documented in `src/data/portfolio.js`:
  1. Patient Journey IGD RS Hermina Pasteur Website (`hermina`): React.js, Vite, Tailwind CSS, Node.js, CSR; 41% average Length of Stay reduction (from -70 to -41 minutes) across 4,000+ visits in Padma unit; verified copyright PDF at `public/assets/hak-cipta-hermina.pdf`.
  2. Government Data Management System (E-Walidata) (`ewalidata`): Django (Python), Vanilla JavaScript, HTML, CSS for DISBUDPORA Kab. Sukabumi; 2017-2025 time-series dashboard; load tested at 50 concurrent users with 140 ms median response time.
  3. Sistem E-Tiket Pelayanan & Pengembangan IT (`etiket`): React, Node.js, Express, MySQL/MariaDB, Socket.IO for RS UIN Syarif Hidayatullah Jakarta.
  4. RS UIN IT Assets Management (RSUIN ITAM) (`rsuin-itam`): React, Node.js, Express, MySQL, Tailwind CSS for RS UIN Syarif Hidayatullah Jakarta.
  5. Portal Terpadu Website Internal RS UIN Syarif Hidayatullah Jakarta (`portal-rsuin`): Go, Gin, React, Tailwind CSS, Vite single-binary (`go:embed`) database-less portal.
  6. SWD (Speed Wash Detailing) - Sistem Operasional Salon & Cuci Mobil (`swd`): Go (Gin), React, Tailwind CSS, MySQL, GitHub Actions mobile-first client workshop application.
- Academic and coursework records: Bachelor of Computer Engineering, Telkom University (Jul 2022 - Aug 2026, GPA 3.29/4.00); Digital Forensics Coursework grade A (97.30/100, Jan 2026).
- Organizational and competitive records: DISBUDPORA internship, Hermina Pasteur project, HMTK Aksata Cabinet, CENTURION 2025 (~500 students across 28 classes), national PUBG Mobile esports placements.
- Known absences (must not be fabricated): no third-party testimonials, no public live demo URLs, and no project UI screenshots currently stored in the repository.

## Product Principles

- Lead with verifiable engineering work: real hospital, government, and client systems plus registered copyright proof carry authority without hype or buzzwords.
- Scan first, inspect on demand: surface domain, role, and stack immediately while letting visitors expand full project architecture details at will.
- Keep contact reachable without intrusion: recruiters and clients can reach Email, WhatsApp, LinkedIn, GitHub, or the message form from any viewport.
- Build accessibility and performance into the structure: contrast, keyboard focus, responsive reflow, and reduced motion take priority over decorative effects.

## Accessibility & Inclusion

- Meet WCAG AA color contrast across all text (4.5:1 normal, 3:1 large) and UI boundaries/focus indicators (3:1).
- Support full keyboard navigation (Tab, Enter, Space, Escape) with high-contrast `:focus-visible` states and logical heading/landmark hierarchy.
- Reflow cleanly across 375px, 768px, and 1440px viewports with minimum 44x44px touch targets and zero horizontal overflow.
- Respect `prefers-reduced-motion: reduce` with non-destructive alternatives that preserve state clarity.
