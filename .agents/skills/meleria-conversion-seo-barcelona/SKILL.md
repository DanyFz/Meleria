---
name: meleria-conversion-seo-barcelona
description: >-
  Conversion Rate Optimization (CRO), interactive scope configurators, fuzzy customer search,
  and Local SEO rules for Barcelona and Metropolitan Area home services. Use when adding interactive
  conversion tools, improving copy, editing service pages, or optimizing structured data.
---

# Meleria Conversion & Local SEO Barcelona Skill

## Conversion Mechanics for Multi-Trade Home Services
1. **Three Frictionless Entry Paths:**
   - **Urgent Faults:** Symptom pill selector -> Immediate precautionary tip + contextual WhatsApp message (`wa.me`) + direct `tel:` call.
   - **Multi-Trade Scope Configurator:** Let visitors combine multiple trades (e.g., *Albañilería + Fontanería + Electricidad*) and property type (*Vivienda, Comunidad, Local*) and pass that exact scope in 1 click into the Quote Wizard or WhatsApp.
   - **2-Step Quote Wizard:** Step 1 captures scope, city, description & optional photos; Step 2 captures name, phone & RGPD consent.
2. **Colloquial & Typo-Tolerant Search (`src/data/quickSearchIndex.ts`):**
   - Always include everyday symptoms (*agua, sin luz, saltan plomos, humedad, gotelé*) and Barcelona local terms (*lampista, paleta, racholas, fuster, bajante, boletín CIE*).
3. **Structured Trust Signals:**
   - Keep **Seguro de Responsabilidad Civil** and **Garantía Legal conforme a normativa** visible near primary CTAs.
   - Never promise 24/7 nocturnal coverage unless `settings.contact.operatingHours.is24HoursActive` is `true`.

## Local SEO Checklist
- Maintain valid JSON-LD schemas: `HomeAndConstructionBusiness` (`Layout.astro`), `FAQPage` (`BudgetForm.astro` / `FaqSection.astro`), and `BreadcrumbList` (`servicios/[slug].astro`).
- Ensure every neighborhood/municipality selector pre-fills `locationCity` in `#presupuesto`.
