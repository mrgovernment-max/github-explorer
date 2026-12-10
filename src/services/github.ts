const baseUrl = 'https://api.github.com/users'
import type { GitHubUser } from '../types'

// Fetches one user's public profile from the GitHub REST API
export default async function Getuser(user: string) {
    const res = await fetch(`${baseUrl}/${user}`)

    // fetch only rejects on network errors, so treat 404 and other bad statuses as errors too
    if (!res.ok) {
        throw new Error('Failed to fetch GitHub user')
    }

    const data: GitHubUser = await res.json()
    return data
}