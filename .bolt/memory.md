# Project memory

## Product intent & audience

- **Temu UKM**: web app recommending student organizations (UKM/UKK) for new students at UIN Sunan Gunung Djati Bandung, based on an in-app survey.
- Primary users: mahasiswa baru (freshmen) deciding which unit to join.
- Core flow: Halaman Masuk (name + username) → intro → quiz → Top 3 recommendations with match percentages and personalized reasons → catalog of 25 units filterable by field/category.
- Quiz expanded to **17 questions**: first 6 are reflective light-psychotest items (personality, response to challenges, social energy, taking a leading role when a group lacks a leader, comfortable activity rhythm), followed by 11 interest/general questions — including new items on pre-college activity experience, preferred form of contribution, and feasible activity commitment.
- Commitment question grounds recommendations realistically (e.g., low-availability users are not steered toward intensive training units).
- All new questions feed the recommendation logic, affecting Top 3 and "Kenapa masuk Top 3" reasons.
- User's name (from login) is displayed across header, survey, and results pages.

## Brand personality & voice

- Professional, welcoming, student-oriented; content in Bahasa Indonesia, formal register with "Anda" throughout (headings, quiz, answers, results, buttons, catalog).
- Psychotest framed as light self-reflection, not psychological diagnosis; the reflective note now appears on all 6 psychotest questions.
- Helpful guide for campus life orientation, not a generic quiz site.

## Visual design & UX direction

- Professional, non-templated, production-quality look; responsive (quiz verified mobile-safe); tab title carries "Temu UKM".
- Icons via lucide-react; JSX + Tailwind styling.
- UX patterns: login step, multi-step quiz, ranked results with match percentages and answer-referencing reasons, category filters, catalog cards with "Daftar resmi" CTA (nav + cards).
- Avoid cookie-cutter layouts; keep flows simple and guided for first-semester users.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, lucide-react; no extra UI/icon packages unless necessary; `@/` path alias for imports (per `.bolt/prompt`).
- Dataset of 25 units includes UKK Universitas category (Menwa, Pramuka, Kopma, KSR PMI); Bela Diri vs. Olahraga categories cleanly separated.
- Quiz is in-house authored; psychotest section first; scoring weights psychotest profile more strongly, combined with interest answers for match percentages. Question count indicators kept in sync with quiz changes (now 17 / 6 / 11).
- All "Daftar resmi" links point to the single official university page: https://uinsgd.ac.id/unit-kegiatan-mahasiswa/ — no per-UKM links.
- Full copy pass done to enforce formal register; future text must match it.
- Prior fix: adopted user-supplied revised file replacing an older version with a syntax error (unquoted object key `ksr-pmi`); builds verified clean.
- UKM PUPQ description kept generic (name meaning unconfirmed).
- Recommendation logic is heuristic weighting, not validated psychometrics.
- Login uses simple name/username entry; no authentication or secure storage requirement has been established (no credentials involved).

## Open questions & assumptions

- Exact expansion of "PUPQ" unconfirmed.
- Psychotest vs. interest weight balance (now with 17 questions) may need tuning from feedback.
- Single official link is a simplification; deeper per-UKM links may be desirable later.
- Whether the 25-unit list is complete/current for the university is unverified.
- Unconfirmed whether user wants a standalone psychotest result screen or more psychotest items beyond 6.