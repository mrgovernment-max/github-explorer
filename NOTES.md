# Notes

A running log while building GitHub Developer Explorer. Newest entries at the bottom of each section. Write in your own words; record what you actually did, not what you intend to claim.

## Decisions
- choose to put loading , login states in DeveloperProfile beacuse it is the parent component and has to be aware of any changes so it can render accordingly
- all fetches are done by the github service. this improves reuseabilty and simplicity in my code
- Fetch does not automatically reject its hTTP errors because the server has successfully returned a response,so I used res.ok to check whether the request was successful 


## Problems & fixes
<!-- Step: what went wrong, how I found the cause, what I changed and how I verified the fix. -->

## New things I learned
<!-- Explain unfamiliar concepts in my own words. Include routing, TypeScript, Zod, caching and tests as I learn them. -->

## Testing
<!-- Step: what I tested, expected vs actual result, and any remaining issues. -->

## What I'd do next (if I had more time / if it was really needed)
<!-- Ideas to revisit once all the must-haves are done. -->
