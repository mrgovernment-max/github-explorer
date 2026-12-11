// Types for the GitHub API responses this app needs.
// The API returns more fields, but we only define the ones we use.

// GET /users/{username}
export type GitHubUser = {
    login: string              // GitHub username
    avatar_url: string         // Profile picture
    name: string | null       // Display name (may not be provided)
    bio: string | null
    followers: number
    following: number
    public_repos: number
}

// The owner is a nested object in each repository response.
export type RepositoryOwner = {
    login: string
}

// One repository: used for both list cards and the repository detail page.
//https://api.github.com/repos/facebook/react
export type Repository = {
    id: number                 // Stable ID for keys and favourites
    name: string
    owner: RepositoryOwner     // Used to build repository detail URLs
    description: string | null
    language: string | null    // A repository may not have a primary language
    stargazers_count: number
    forks_count: number
    updated_at: string         // Date returned as a string
    open_issues_count: number
    html_url: string           // Link to the repository on GitHub
}

// GET /users/{username}/repos
// Unlike PokéAPI, this endpoint returns the array directly.
// Pagination links are in the HTTP Link header, not the JSON body.
export type RepositoryListResponse = Repository[]
