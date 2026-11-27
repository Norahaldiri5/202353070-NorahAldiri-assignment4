# Norah Al Diri — Portfolio (Assignment 3)

This portfolio builds on Assignments 1 and 2 without redesigning the existing layout. It includes two featured projects, a searchable/filterable/sortable project list, a GitHub repositories feed, persistent theme preferences, and a demo contact form with client-side validation.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a browser, or serve the folder with `python3 -m http.server 8000` and visit `http://localhost:8000`.
3. Internet access is required for the GitHub API section. If the API is unavailable, a friendly error and retry button appear.

## Features

- Featured projects: search by keyword, filter by category, sort alphabetically.
- GitHub API: fetches up to six public, non-fork repositories for `Norahaldiri5`.
- Light/dark mode saved in `localStorage`.
- Contact form validation (demo only; **does not send email**).
- Lazy-loaded project images and reduced-motion-aware reveal animation.

## Project files

- `index.html`: semantic content and controls.
- `css/styles.css`: original design plus minimal controls styling.
- `js/script.js`: interactions, API handling, validation.
- `docs/technical-documentation.md`: implementation details and testing checklist.
- `docs/ai-usage-report.md`: AI use disclosure and log to complete before submission.

## AI use

ChatGPT (GPT-6) was used to propose and draft the Assignment 3 changes. Review, test, and document all accepted code changes. See `docs/ai-usage-report.md`. Complete evidence is submitted separately to Blackboard, not committed here.
