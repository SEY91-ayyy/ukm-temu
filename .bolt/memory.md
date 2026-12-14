# Project memory

## Product intent & audience

- **Temu UKM**: web app recommending student organizations (UKM/UKK) for new students at UIN Sunan Gunung Djati Bandung, based on a 12-question survey.
- Primary users: mahasiswa baru (freshmen) deciding which unit to join.
- Core flow: Halaman Masuk (name + username) → intro → 12-question quiz → Top 3 recommendations with match percentages and personalized reasons → catalog of 25 units filterable by field/category.
- Quiz structure: first 4 questions are reflective light-psychotest items (personality, response to challenges, social energy), followed by 8 interest/talent/activity questions.
- Results personalize reasons ("Kenapa masuk Top 3") referencing the user's own answers.
- User's name (from login) is displayed across header, survey, and results pages.

## Brand personality & voice

- Professional, welcoming, student-oriented; content in Bahasa Indonesia, formal register with "Anda" throughout (headings, quiz, answers, results, buttons, catalog).
- Psychotest framed as light self-reflection, not psychological diagnosis.
- Helpful guide for campus life orientation, not a generic quiz site.

## Visual design & UX direction

- Professional, non-templated, production-quality look; responsive (quiz verified mobile-safe); tab title carries "Temu UKM".
- Icons via lucide-react; JSX + Tailwind styling.
- UX patterns: login step, multi-step quiz, ranked results with match percentages and answer-referencing reasons, category filters, catalog cards with "Daftar resmi" CTA (nav + cards).
- Avoid cookie-cutter layouts; keep flows simple and guided for first-semester users.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, lucide-react; no extra UI/icon packages unless necessary; `@/` path alias for imports (per `.bolt/prompt`).
- Dataset expanded from 21 to 25 units: added UKK Universitas category (Menwa, Pramuka, Kopma, KSR PMI).
- Categories cleanly separated: Bela Diri (karate, taekwondo, pencak silat) vs. Olahraga (basket, voli, sepak bola, bulu tangkis).
- Quiz is in-house authored; psychotest section placed first; scoring weights psychotest profile more strongly, combined with interest answers for match percentages.
- All "Daftar resmi" links point to the single official university page: https://uinsgd.ac.id/unit-kegiatan-mahasiswa/ — no per-UKM links.
- Full copy pass done to enforce formal register; future text must match it.
- User-supplied revised file was adopted as the active source, replacing an older version that had a syntax error (unquoted object key `ksr-pmi`); build verified clean.
- UKM PUPQ description kept generic (name meaning unconfirmed).
- Recommendation logic is heuristic weighting, not validated psychometrics.

## Open questions & assumptions

- Exact expansion of "PUPQ" unconfirmed.
- Psychotest vs. interest weight balance may need tuning from feedback.
- Single official link is a simplification; deeper per-UKM links may be desirable later.
- Whether the 25-unit list is complete/current for the university is unverified.
- Unconfirmed whether user wants more psychotest items or a standalone psychotest result screen.
- Login currently uses simple name/username entry; no authentication or secure storage requirement has been established (no credentials involved).