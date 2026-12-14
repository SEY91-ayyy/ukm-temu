# Project memory

## Product intent & audience

- **Temu UKM**: web app recommending student organizations (UKM/UKK) for new students at UIN Sunan Gunung Djati Bandung, based on an in-app survey.
- Primary users: mahasiswa baru (freshmen) deciding which unit to join.
- Core flow: Halaman Masuk (name + username) → intro → quiz → Top 3 recommendations with match percentages and personalized reasons → catalog of 25 units filterable by field/category.
- Quiz: **17 questions** — 6 reflective light-psychotest items first, then 11 interest/general questions (including pre-college activity experience, preferred form of contribution, feasible activity commitment).
- Commitment question grounds recommendations realistically (e.g., low-availability users not steered toward intensive units).
- All questions recently rewritten in **short, everyday language** for easier comprehension (answer options also shortened).
- User's name (from login) is displayed across header, survey, and results pages.

## Brand personality & voice

- Professional, welcoming, student-oriented; Bahasa Indonesia, formal register with "Anda" throughout — but quiz phrasing deliberately simple/colloquial-friendly so freshmen understand instantly.
- Psychotest framed as light self-reflection, not psychological diagnosis; reflective note appears on all 6 psychotest questions.
- Helpful guide for campus life orientation, not a generic quiz site.

## Visual design & UX direction

- Professional, non-templated, production-quality look; responsive (quiz verified mobile-safe); tab title carries "Temu UKM".
- Icons via lucide-react; JSX + Tailwind styling.
- UX patterns: login step, multi-step quiz, ranked results with match percentages and answer-referencing reasons, category filters, catalog cards with "Daftar resmi" CTA.
- Avoid cookie-cutter layouts; keep flows simple and guided for first-semester users.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, lucide-react; no extra UI/icon packages unless necessary; `@/` path alias (per `.bolt/prompt`).
- Dataset of 25 units includes UKK Universitas category (Menwa, Pramuka, Kopma, KSR PMI); Bela Diri vs. Olahraga categories cleanly separated.
- **Match percentages (latest revision)**: computed directly from answer weights; the three result cards always show distinct numbers that vary with how far apart the user's answer scores are (rank 1 typically ~74–96%, rank 2 lower, rank 3 lowest). Equal percentages are no longer possible.
- **Top 3 reasons (latest revision)**: each rank uses a different opening phrasing and cites the user's most relevant answer(s), plus a secondary supporting answer when available — reasons must never be identical across ranks.
- Question count indicators kept in sync (17 / 6 / 11).
- All "Daftar resmi" links point to the single official university page: https://uinsgd.ac.id/unit-kegiatan-mahasiswa/ — no per-UKM links.
- Full copy pass done to enforce formal register; new quiz text follows the simpler rewritten style.
- Prior fix: adopted user-supplied revised file replacing an older version with a syntax error (unquoted object key `ksr-pmi`); builds and type checks verified clean (one typing fix on ranked results applied during last revision).
- UKM PUPQ description kept generic (name meaning unconfirmed).
- Recommendation logic is heuristic weighting, not validated psychometrics.
- Login uses simple name/username entry; no authentication or secure storage requirement has been established (no credentials involved).

## Open questions & assumptions

- Exact expansion of "PUPQ" unconfirmed.
- The specific percentage ranges (74–96% for rank 1) are heuristics; may need tuning from feedback.
- Single official link is a simplification; deeper per-UKM links may be desirable later.
- Whether the 25-unit list is complete/current for the university is unverified.
- Unconfirmed whether user wants a standalone psychotest result screen or more psychotest items beyond 6.