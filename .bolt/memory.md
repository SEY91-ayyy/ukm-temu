# Project memory

## Product intent & audience

- **Temu UKM**: web app recommending student organizations (UKM) for new students at UIN Sunan Gunung Djati Bandung, based on questionnaire answers.
- Primary users: mahasiswa baru (freshmen) deciding which UKM to join.
- Core flow: intro page → 12-question quiz → top 3 UKM recommendations with match percentages → catalog of 21 UKM filterable by field/category.
- Quiz structure: first 4 questions are reflective light-psychotest items (personality, response to challenges, social energy), followed by 8 interest/talent/activity questions.

## Brand personality & voice

- Professional, welcoming, student-oriented; content in Bahasa Indonesia.
- All user-facing copy revised to consistently formal, professional Indonesian — including headings, quiz instructions, answer options, results, buttons, and catalog descriptions — while remaining friendly for freshmen.
- Helpful guide for campus life orientation, not a generic quiz site.
- Psychotest section framed as light self-reflection, explicitly not psychological diagnosis.

## Visual design & UX direction

- Professional, non-templated look; production-quality for sharing.
- Responsive across devices — 12-question quiz verified mobile-safe; browser tab title carries "Temu UKM" branding.
- Icons via lucide-react; JSX + Tailwind styling.
- UX patterns: multi-step quiz flow, match-percentage display with reasons for fit, category filters, catalog cards with registration CTA ("Daftar resmi") in both top nav and catalog cards.
- Avoid cookie-cutter layouts; keep flows simple and guided for first-semester users.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, lucide-react; no extra UI/icon packages unless necessary; `@/` path alias for imports.
- Quiz is in-house authored; expanded from 8 to 12 questions, psychotest section placed first.
- Scoring: psychotest profile gets stronger weighting, combined with interest/talent answers to compute match percentages against the 21-UKM dataset.
- All "Daftar resmi" registration links (nav + catalog) point to the single official university page: https://uinsgd.ac.id/unit-kegiatan-mahasiswa/ — replaces earlier per-UKM links.
- Full copy pass completed: informal greetings/slang removed across home, quiz, answers, results, buttons, and catalog; build verified clean afterward. Future text additions should match this formal register.
- UKM PUPQ description kept generic because its full name/meaning isn't confirmed.
- Recommendation logic is heuristic weighting, not validated psychometrics.

## Open questions & assumptions

- Exact expansion of "PUPQ" still unconfirmed.
- Psychotest weighting is heuristic; balance between personality vs. interest weights may need tuning based on feedback.
- Single official link is a simplification — no per-UKM registration pages; may want deeper links if UKM-specific pages become available.
- Whether the 21-UKM list is complete/current for the university is unverified.
- Unconfirmed whether user wants more psychotest items or a separate standalone psychotest result screen beyond the combined match output.