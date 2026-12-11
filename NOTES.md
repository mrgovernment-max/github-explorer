# Notes

A running log while building GitHub Developer Explorer. Newest entries at the bottom of each section. Write in your own words; record what you actually did, not what you intend to claim.

## Decisions
- choose to put loading , login states in DeveloperProfile beacuse it is the parent component and has to be aware of any changes so it can render accordingly
- all fetches are done by the github service. this improves reuseabilty and simplicity in my code
- Fetch does not automatically reject its hTTP errors because the server has successfully returned a response,so I used res.ok to check whether the request was successful 
- Step 4: I fetch the repos in the same effect as the profile, so the list is already there when "View Repos" is clicked. Trade-off: if the repos request fails, the whole profile shows the error. The spec wants these separate, so I still need to split them.
- Step 4: for now I switch between profile, repo list and repo details with state (showRepos and selectedRepoName) instead of routes. This gets replaced by React Router in step 6.
- The details view uses the repo I already have from the list instead of calling /repos/{owner}/{repo}. The list already has every field I show, and it saves a request (the limit is only 60 an hour).


## Problems & fixes
<!-- Step: what went wrong, how I found the cause, what I changed and how I verified the fix. -->
- Step 4: the profile stopped showing on first load. I was checking `if (data && repo)`, but `repo` was my state (still null), not the `repos` I had just fetched, so setUser never ran. TypeScript didn't catch it because both names existed. Fixed the check, then renamed things (repos, userRepos, profile) so the names don't clash again.
- Step 4: I had repoName in the effect's dependency array, so clicking a repo refetched the user and the whole list, and flashed the loader. Searching a new user while a repo was open would also have asked for the old repo under the new user. Took it out so the effect only depends on login.
- Step 4: the details view was always empty. My find() was inside the effect, which only runs when login changes, and repoName is '' at that point. Moved the find() into the render so it runs with the current repoName.
- Step 4: the "back to profile" button gave a type error. I passed the prop as setSelectRepo but the list component called it setRepo. Renamed it to setShowRepos on both sides.

## New things I learned
<!-- Explain unfamiliar concepts in my own words. Include routing, TypeScript, Zod, caching and tests as I learn them. -->
- JSX written inside an `if` without `return` does nothing. It just builds an element and throws it away.
- A prop has to have the same name where it's passed and where it's received, or the child just gets undefined.
- If something can be worked out from state I already have (like the selected repo from the list and its name), I can calculate it during render instead of putting it in its own state.

## Testing
<!-- Step: what I tested, expected vs actual result, and any remaining issues. -->
- Step 4 (so far): lint and build pass. Haven't clicked through every view in the browser yet.

## What I'd do next (if I had more time / if it was really needed)
<!-- Ideas to revisit once all the must-haves are done. -->
Still missing from the spec before I can tick these steps:
- Step 2: the search label has no text, and the spec wants a labelled form.
- Step 3: no retry button, no rate-limit message for 403/429, and nothing stops an older search from overwriting a newer one.
- Step 4: pages of 10 with Previous/Next using the Link header, a separate loading/error for repos, an empty state for users with no repos, and resetting to page 1 when the user changes.
