# Assignment 3 — Technical Documentation

## Architecture
Static HTML/CSS/JavaScript frontend; no custom backend or database. Browser `fetch` requests public JSON from GitHub REST API. The original portfolio layout is preserved.

## API integration
`loadGithubRepos()` calls `https://api.github.com/users/Norahaldiri5/repos?per_page=100&sort=updated`. It verifies HTTP status, parses JSON, removes forks, displays up to six repositories, and handles empty responses. DOM elements are built with `createElement` and `textContent` to avoid injecting API-provided HTML. Failures show a user-friendly message and Retry button. GitHub API rate limits can affect unauthenticated requests.

## Complex logic
`updateProjects()` combines keyword search, category filter, and alphabetical sorting. Original order is preserved as a selectable option. Project categories are explicitly assigned to the two existing featured cards.

## State
The existing theme preference is stored in `localStorage` under `portfolio-theme`. Filter and sort selections are transient UI state.

## Performance and accessibility
Project images use `loading=lazy` and `decoding=async`. Existing images are modest in size. Search and filter avoid network requests. Status feedback uses `role=status` and `aria-live=polite`. Existing reduced-motion handling remains intact.

## Test checklist — complete on your device

- [ ] Search returns expected projects and shows empty-state text.
- [ ] Filter Web / Application and Design / Concept, then combine with search.
- [ ] Sort A–Z and Z–A, then restore original order.
- [ ] GitHub cards load with working external links.
- [ ] Disable network: error appears; restore network and retry.
- [ ] Theme persists after refresh.
- [ ] Contact form rejects empty/invalid fields and states that no email is sent.
- [ ] Check narrow mobile layout and Chrome/Firefox/Safari.
- [ ] Run Lighthouse and record results (do not claim scores without measurement).

## Known limitations
GitHub API data requires network access and is subject to rate limits. The contact form is a demo and does not submit data to a server.
