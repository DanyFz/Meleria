---
name: meleria-ui-design-system
description: >-
  Architectural UI/UX Design System and responsive layout auditor for Meleria (desktop and mobile).
  Use this skill whenever designing, restyling, reviewing layout proportions, fixing mobile/desktop
  ergonomics, updating typography, colors, SVG illustrations, or adding interactive UI components.
---

# Meleria UI/UX Design System Skill

## Aesthetic Direction: "Precision Architectural Craft"
- **Tone:** Trustworthy, organized, modern engineering & renovation studio in Barcelona — never cluttered, never generic startup gradients, never walls of plain text.
- **Typography:**
  - Headings (`font-display`): `Plus Jakarta Sans` (weights 700–800, tight tracking `-0.025em`).
  - Body & Controls (`font-sans`): `Inter` (clean legibility at `12px–15px`, `tabular-nums` for phone numbers, reference codes, and timelines).
- **Color & Token Discipline:**
  - Bind accents strictly through `brand-50`..`brand-900` and `--surface-hero` in `src/styles/design-tokens.css` so all 4 live themes (`corporate-slate`, `mediterranean-navy`, `warm-architect`, `industrial-amber`) render with proper WCAG AA contrast.
  - Semantic status colors: `emergency-*` (urgent repairs/faults), `emerald-*` (WhatsApp, verified RC insurance, completed states), `amber-*` (schedule notices).

## Spatial & Ergonomic Laws (Desktop + Mobile)
1. **Above-the-Fold Clarity:** Single-row sticky header (`h-14` mobile / `h-16` desktop). Hero must present value proposition, dual CTA, and interactive Quick Search within the first viewport.
2. **Zero Gesture Collisions:** Interactive sliders (like Before/After `input[type="range"]`) must live in static containers with a dedicated control bar underneath—never inside a horizontal swipe carousel.
3. **All Options Discoverable:** On mobile (`375px`), category selectors and hub tabs must use compact 2-column or wrap matrices rather than hiding half the tabs off-screen.
4. **Balanced Desktop Density:** Use 12-column asymmetric grids (`7/5` or `4/8` Master-Detail) so laptop screens (`1366x768` / `1440x900`) display complete, self-contained modules without dead vertical whitespace.

## Verification Step
Run the automated UI & accessibility layout audit script after making visual changes:
```bash
node .agents/skills/meleria-ui-design-system/scripts/audit-ui-layout.mjs
```
