const baseUrl = 'https://api.github.com/users'
import type { GitHubUser } from '../types'

// Fetches one user's public profile from the GitHub REST API
export default async function Getuser(user: string) {
    const res = await fetch(`${baseUrl}/${user}`)
    if (!res.ok) {
        if(res.status === 404){
            throw new Error('GitHub user not Found')
        }
        throw new Error('Failed to fetch GitHub user')
    }

    const data: GitHubUser = await res.json()
    return data
}