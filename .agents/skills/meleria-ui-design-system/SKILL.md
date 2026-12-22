---
name: meleria-ui-design-system
description: >-
  Architectural UI/UX Design System and responsive layout auditor for Meleria (desktop and mobile).
  Use this skill whenever designing, restyling, reviewing layout proportions, fixing mobile/desktop
  ergonomics, updating typography, colors, brand logos, SVG illustrations, or adding interactive UI components.
---

# Meleria UI/UX Design System Skill

## Official Visual Identity: "Meleria Home Services — Architectural Craft"
- **Official Brand Assets (`public/brand/` & `Logos/`):**
  - Horizontal dark/light logos (`logo-horizontal-dark.webp`, `logo-horizontal-light.webp`), vertical logos (`logo-vertical-dark.webp`, `logo-vertical-light.webp`), orange icon (`icon-orange.webp`), and OpenGraph cover (`og-cover.jpg`).
- **Typography:**
  - `Poppins` across display headings and UI controls, paired with `.meleria-eyebrow` (`— HOME SERVICES —` tracked uppercase accent bar), `.meleria-h1`, `.meleria-h2`, and `tabular-nums`.
- **Color & Token Architecture (`src/styles/design-tokens.css` & `tailwind.config.mjs`):**
  - Default theme (`corporate-slate`): Official Meleria Orange (`#e86400`), Charcoal (`#141414`), Warm Cream (`#f6f3ee`), Warm Stone (`#e9e3d8` / `#d0c7b9`), and Balanced Architectural Emerald (`#1f9d55` / `#178546`).
  - Architectural geometry: crisp `2px` border radius by default (adaptable via `data-rounded="sharp|modern|soft"` and 4 live themes).
  - Elevated panels use `.meleria-panel` and header links use `.meleria-nav-link`.

## Spatial & Ergonomic Laws (Desktop + Mobile)
1. **Above-the-Fold Clarity:** Single-row sticky header, clear brand mark, dual CTA, and fuzzy Quick Search within the first viewport.
2. **Zero Gesture Collisions:** Interactive sliders (`input[type="range"]`) must live in static containers with dedicated control bars underneath—never inside horizontal swipe carousels.
3. **Portfolio Visibility Flag:** Respect `SHOW_PORTFOLIO_PUBLICLY` (`src/config/businessInfo.ts`) when rendering links or sections pointing to `PortfolioSection` / `/trabajos`.

## Verification Step
```bash
node .agents/skills/meleria-ui-design-system/scripts/audit-ui-layout.mjs
```
