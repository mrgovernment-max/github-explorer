const baseUrl = 'https://api.github.com/users'
import type { GitHubUser ,RepositoryListResponse} from '../types'

// Fetches one user's public profile from the GitHub REST API
export async function getUser(username: string) {
    const res = await fetch(`${baseUrl}/${username}`)
    if (!res.ok) {
        if(res.status === 404){
            throw new Error('GitHub user not Found')
        }
        throw new Error('Failed to fetch GitHub user')
    }

    const user: GitHubUser = await res.json()
    return user
}

// Fetches the user's public repos (GitHub returns the first 30 by default)
export async function getRepos(owner:string) {
    const res = await fetch(`${baseUrl}/${owner}/repos`)
    if (!res.ok) {
        throw new Error('Failed to fetch GitHub Repos')
    }

    const repos: RepositoryListResponse = await res.json()
    return repos
}
