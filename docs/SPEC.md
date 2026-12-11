# GitHub Developer Explorer: build spec

The goal is to build a public GitHub profile and repository explorer, while learning how a React application is structured, routed, tested and made more reliable.

This is a learning project, not a race to finish. Build one step → check its "Done when" → record decisions or problems in [NOTES.md](../NOTES.md) → commit → move on. Do not start a later step until the current one works. Read documentation and inspect API responses before implementing unfamiliar features.

## Progress
- [x] 0. Clean up the starter
- [x] 1. Understand the API and define types
- [ ] 2. Developer search and profile
- [ ] 3. Loading, errors and retry
- [ ] 4. Repository list and pagination
- [ ] 5. Filter and sort
- [ ] 6. Routing and repository detail
- [ ] 7. Recent commits
- [ ] 8. Favourites and persistence
- [ ] 9. API validation (Zod)
- [ ] 10. Caching and request safety
- [ ] 11. Testing, accessibility and README

## Scope and tools
- React + TypeScript + Vite + Oxlint (already scaffolded).
- Install React Router in Step 6, Zod in Step 9 and Vitest in Step 11, not all at once.
- Public GitHub REST API only. No login, backend, database, API token or write access to GitHub is needed.
- Never put a private token in a frontend bundle or browser storage.
- Keep the layout simple until the functionality works. Use your own design.

## API reference
Base URL: https://api.github.com/users/

| Request | Purpose |
| --- | --- |
| GET /users/{username} | Get one developer/profile |
| GET /users/{username}/repos?per_page=10&page=1 | Get a page of public repositories owned by that user (by default) |
| GET /repos/{owner}/{repo} | Get one repository |
| GET /repos/{owner}/{repo}/commits?per_page=5 | Get recent commits |

Read: https://docs.github.com/en/rest
Repositories: https://docs.github.com/en/rest/repos/repos
Pagination: https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api
Rate limits: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api

GitHub's unauthenticated REST API generally allows 60 requests per hour per IP, with separate limits for some endpoints. Avoid fetching details for each card when the list already supplies enough data. Do not deliberately exhaust the live API to test rate limits.

---

## 0. Clean up the starter
Remove the Vite demo logos, counter and unused styles. Set the page title and show a "GitHub Developer Explorer" heading. Create a components folder when needed. Run npm run dev, npm run lint and npm run build. Initialize a local Git repository if one does not exist and make your baseline commit.

**Done when:** only your heading is shown, there are no console errors, lint and build pass, and you have a clean starting commit.

## 1. Understand the API and define types
Open a real profile response (try octocat) and that user's repos response. Compare the structures with the single repository endpoint. Identify which fields are strings, numbers, objects, arrays or nullable. Create src/types.ts with types for only the fields you need. Add commit types in Step 7 if not needed now.

**Done when:** you can explain how each response is shaped, how to access nested fields, why some values can be null, and the types compile. Record any unfamiliar fields in NOTES.md.

## 2. Developer search and profile
- [ ] SearchBar: a labelled form with a controlled input. Search only on submit; trim spaces, handle case and ignore empty input.
- [x] DeveloperProfile: receives typed developer data and displays avatar, username, display name, bio, followers, following and public repository count; handle missing optional display fields gracefully.
- [x] Create a small src/services/github.ts module and put the first API request there. Keep rendering out of the service and fetching out of presentational components.
- [x] Decide which component owns the selected developer and pass data/callbacks through props. Keep the search bar available after a successful search.

**Done when:** searching octocat or another known user displays the correct profile; searching another user replaces the old profile; pressing Enter works and the page does not reload. No request on empty input. Record why you chose where state and fetching live.

## 3. Loading, errors and retry
Improve the search without adding new features. Show a loading message for an active request, distinguish an unknown username (404) from a network/server failure, and show a helpful rate-limit error when GitHub indicates the limit is exhausted (403 or 429 as appropriate). Check HTTP status before parsing the success response. Provide a retry of the failed search; do not automatically loop on failures. Clear stale errors on a new valid search; do not display an old profile as the new result. Prevent multiple overlapping searches or ensure an older response cannot replace a newer one.

- [x] Loading message for an active request
- [x] Unknown username (404) shown differently from a network/server failure
- [ ] Helpful rate-limit error for 403/429
- [x] HTTP status checked before parsing the response
- [ ] Retry of the failed search
- [x] Stale errors cleared on a new search; old profile not shown as the new result
- [ ] Overlapping searches prevented / older response can't replace a newer one

**Done when:** loading, success, unknown username, retry and network failure can all be demonstrated. Test offline or with a temporary mocked failure. Record why fetch alone does not catch HTTP errors.

## 4. Repository list and pagination
- [ ] After a successful developer search, request their public repositories in pages of 10.
- [ ] RepositoryList displays the collection; RepositoryCard accepts one typed repository and displays name, description, language, stars, forks and last updated date. Do not fetch each repository again for the card.
- [ ] Previous/Next controls with current page number. Inspect the pagination Link response header; use the presence or absence of a next link to decide when the last page is reached (even when the last page is full).
- [ ] Reset page to 1 when changing developer. Keep repository loading/errors independent of the profile. Include a friendly empty-list state.

**Done when:** a developer with many repositories can page forward and back; controls disable at both ends and while paging; changing users does not keep the old user's page or repositories. A user with no public repos displays an empty state. Count the requests in DevTools and record why the card does not fetch.

## 5. Filter and sort
Add a labelled filter by programming language and sorting by most stars or most recently updated. Apply these to the repositories already fetched for the current page (not every repo). Include All languages and an Unknown language option if necessary. Keep the original array unchanged; sort a copy, not the state array. Choose whether the filter resets or persists on page changes and make the UI agree with the state. Show a message when no repositories match. State explicitly in the UI that these controls affect only the current page.

**Done when:** filtering and sorting work together with no new API request. The original list is recoverable, sorting is correct, and the empty result and page-change behaviour work. Record your decision about filter state.

## 6. Routing and repository detail
Learn the basics of React Router before adding it. Create routes:
- / — search/home
- /developers/:username — developer profile and repository list
- /repositories/:owner/:repo — repository details

Move to URL-based navigation rather than just conditional rendering. The same successful search should lead to the developer route; clicking a card navigates using its owner and repo name. Keep search accessible via the shared layout. Fetch repository detail using the URL parameters when the detail route opens. Display name, description, owner, language, stars, forks, open issues and a link to GitHub. Loading, error and unknown repository states must work here too. Preserve the list page on Back (consider storing page in the URL query string). Add a not-found route.

**Done when:** a copied detail URL works in a new tab; refresh keeps the same repository; Back returns to the same developer and page; malformed or unknown routes have useful messages. Explain route parameters versus query parameters in NOTES.md. Test locally before worrying about deployment.

## 7. Recent commits
Inspect the commits endpoint and define types just for the fields you need. Show the five most recent commits, including message, date, author name and short SHA. Use a separate loading/error state so a failed commit fetch does not hide the repository details. Handle an empty repository (including the API's empty-repository response) and commits with missing GitHub user information.

**Done when:** a normal repo shows its recent commits, an empty repo and a failed request are understandable, and no extra calls are made for list cards. Explain why separate requests can fail independently.

## 8. Favourites and persistence
Add a button to save/remove a repository and create a /favourites page. Store the minimum data needed for the list in localStorage. Use a stable repository identifier to prevent duplicates. Read saved favourites safely when the app starts and handle malformed or unavailable storage. Keep appearance in sync across the list, details and favourites page.

**Done when:** favourites survive a browser refresh, duplicate saves do not create extra entries, removing an item updates the UI, and an empty favourites page is useful. You should be able to explain localStorage vs React state.

## 9. API validation (Zod)
Install Zod. Revisit your existing service and validate the API responses at runtime, starting with profile, repository list and detail, then commits. Inspect the real values and nullable fields. Consider deriving the TypeScript types from schemas instead of maintaining two definitions. Route validation failures into your normal error UI. Do not rewrite working components unnecessarily.

**Done when:** valid response data works and incorrectly shaped mock data is rejected with a controlled error. Explain the difference between a TypeScript annotation, a type assertion and runtime validation. Log how you avoided duplicated types.

## 10. Caching and request safety
Learn what an in-memory cache is, then cache successful repository pages and details using a key that includes the relevant username/page or owner/repo. Keep pagination metadata with cached pages. Choose a simple freshness policy (e.g. a short expiry or explicit refresh) and a reasonable entry limit. Never cache failures. Prevent stale responses or updates to the wrong page when navigating quickly (research AbortController and effect cleanup). Ensure a deliberate Retry/Refresh can request fresh data. Handle rate-limit messages without repeated automated requests.

**Done when:** navigating back to a cached page/detail within the freshness window requires no duplicate API request; expired/refreshed data fetches again; changing username or page never shows the wrong cached data. Use the Network tab to demonstrate the before/after request count. Record the cache lifetime, key and trade-offs.

## 11. Testing, accessibility and README
Install Vitest and add a test script. Start with pure functions: search normalization, language filtering, sort ordering and favourites deduplication. Test schemas with valid/invalid fixtures and API errors using mocked requests (no live GitHub calls in automated tests). Check keyboard navigation, meaningful avatar alt text, visible focus, labelled forms, status/error announcements and responsive layout.

Update README.md with features, install/run/test instructions, technologies, known limitations and your key decisions. Review NOTES.md and check every item in this spec against your app.

**Done when:** npm run lint, npm run build and npm run test all pass; no mouse is needed for core navigation; the app is usable on mobile; a fresh installation can follow the README. You can explain the code without relying on AI.

---

## Nice to have (only after the must-haves)
- Repository language breakdown chart using the languages endpoint.
- Readme preview (safely render untrusted content).
- Persistent cache with expiry.
- Deploy the SPA with a fallback to index.html for direct route loads.

## Before moving on from each step
- Check the "Done when" manually or with a relevant test.
- Inspect console and Network tab; check the request count when relevant.
- Update NOTES.md: decision + reason + trade-off, and problems + fixes.
- Tick the step, commit your own work, then start the next step.
