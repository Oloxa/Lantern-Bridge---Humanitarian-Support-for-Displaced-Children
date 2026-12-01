# Lantern Bridge · Most Světla · גשר האור

> **Concept portfolio case study designed by Michael.** Not a registered charity. Donation, partnership, and volunteer forms are client-side demonstrations and do not process payments or transmit personal data.

A production-grade, trilingual (**English**, **Czech**, **Hebrew with full RTL**), WCAG 2.2 AA accessible website for a fictional humanitarian NGO supporting displaced and vulnerable children across the Czech Republic (`Prague`, `Brno`, `Ostrava`) and Israel (`Tel Aviv`, `Beersheba`, `Haifa`).

---

## Pages & Features

1. **Home (`#/`)**
   - Hero set on a Cool Mineral Daylight (`#EFF3F6`) and Deep Harbor Teal (`#123842`) palette with a 3-photo documentary editorial mosaic, concise impact strip, and an animated SVG Prague ↔ Tel Aviv bridge arc with a travelling lantern.
   - *Our Promise* three pillars, documentary-photo *Two Countries, One Bridge* cards that deep-link into country-filtered programmes, and 5 photo-led colour-block programme tiles.
   - *Winter Appeal* poster band with condensed uppercase typography and monochrome circular documentary photography.
   - Verified 2025 impact counters with a 3-photo field strip, composite Brno beneficiary story with scribble-framed portrait, 84% / 9% / 7% audited financial donut chart with text table alternative, accountability credentials, mini FAQ, and final CTA.
2. **Programs & Impact (`#/programs`)**
   - Keyboard-accessible country filter tabs (`All Countries`, `Czech Republic`, `Israel`) syncing with the URL hash.
   - Expandable protocol accordions for all five programmes (*Warm Winters*, *Learning Lanterns*, *Safe Corners*, *Family Pathways*, *Holiday of Hope*).
   - Dynamic *Year in Numbers* dashboard, 2023–2026 milestone timeline, composite Czech & Israeli stories, monitoring & evaluation framework, child-safeguarding/GDPR/audit governance, and an accessible focus-trapped **2025 Annual Summary Table** modal.
3. **Get Involved (`#/get-involved`)**
   - Demonstration giving planner with one-time/monthly toggle, `EUR` / `CZK` / `ILS` currency selector, 4 gift tiers with live photo & impact previews, and full field validation.
   - Corporate partnership models & enquiry form, safeguarded weekly volunteer roles & application form, regional city/district offices, and full FAQ accordion.

---

## Multilingual, RTL & Accessibility

- Persistent `EN | CS | HE` language switcher (`localStorage` wrapped in `try/catch`) updating `<html lang>`, `<html dir="rtl" | "ltr">`, locale number/currency formatting, `<title>`, Open Graph tags, and `hreflang` links.
- Built-in **Accessibility Toolbar** supporting text scaling (`100%`, `115%`, `130%`), high-contrast palette mode, readable sans-serif override, and motion pause (paired with `prefers-reduced-motion`).
- Semantic landmarks, skip-to-content link, `>= 44px` touch targets, `aria-live` form feedback, and keyboard-operable tabs, accordions, and modals.

---

## Local Development & Verification

```bash
npm install
npm run dev        # Runs Vite dev server on http://localhost:3000
npm run lint       # TypeScript typecheck (tsc --noEmit)
npm run build      # Production build to dist/
npx tsx --test src/data/impactData.test.ts
```

---

## Pre-Public Swap Checklist

Before showing or deploying outside a concept portfolio context:
- Replace `*.example.org` email addresses and add your production `og:url` / `canonical` domain.
- Swap generated concept photography in `src/assets/images/` for verified, consent-documented documentary photos if publishing for a live organisation.
- Connect a real payment gateway, form submission backend, and statutory registration/audit PDFs if converting from demonstration mode to a registered entity.
