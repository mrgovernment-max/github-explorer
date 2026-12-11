import {getUser, getRepos} from "../services/github"
import { useEffect,useState } from "react"
import type {GitHubUser , RepositoryListResponse} from '../types'
import Searchbar from "./Searchbar"
import RepositoryCardLists from "./RepositoryCardLists"
import RepositoryCard from "./RepositoryCard"

// Shows a GitHub user's profile, with a search bar to look up another user
export default function DeveloperProfile(){
     
    // user: the fetched profile (null until the first fetch finishes)
    const [user , setUser]  = useState<GitHubUser | null>(null)
    const [repos , setRepos]  = useState<RepositoryListResponse | null>(null)
    const [loading , setLoading]  = useState<boolean>(false)
    const [error , setError]  = useState<boolean>(false)
    const [errorMessage , setErrorMessage]  = useState<string>('')
    // login: the username to look up; Initially set to mine
    const [login , setLogin]  = useState<string>('mrgovernment-max')
    const [showRepos , setShowRepos]  = useState<boolean>(false)

    // Name of the repo opened in the details view; '' means none is open
    const [selectedRepoName , setSelectedRepoName]  = useState<string>('')
    
    // Fetch the profile and repos again every time login changes
    useEffect(()=>{
    async function loadProfile(){

        // Clear any old error and show the loader before fetching
        setError(false)
        setLoading(true)

      try{
        const profile = await getUser(login)
        const userRepos = await getRepos(login)
    
        if (profile && userRepos) {
        setUser(profile)
        setRepos(userRepos)

    }
       
        }

        // Fetch failed (e.g. user not found): show the error state
        catch (err){
        console.log(err)
        setError(true)
    if (err instanceof Error) {
        setErrorMessage(err.message)
    }
        }

        // Runs on success and failure, so the loader always goes away
        finally{
            setLoading(false)
            

        }

    }
    loadProfile()
    
  },[login])

  // While fetching: keep the search bar, show the loader
  if(loading){
    return(
       <>
        <Searchbar setLogin = {setLogin}/>
        <div className="loader">
        <p>Loading</p>
    </div>
       </>
    )
  }

  // Fetch failed: keep the search bar so the user can try again
   if(error){
    return(
        <>
        <Searchbar setLogin = {setLogin}/>
        <div className="error">
        <p>{errorMessage}</p>
    </div>
    </>
    )
  }

    // Pick the view: repo details, then repo list, then the profile card
    if(selectedRepoName !== ''){
        // Find the clicked repo in the list we already have, so no extra fetch is needed
        const selectedRepo = repos?.find(repo => repo.name === selectedRepoName) ?? null
       return(
         <RepositoryCard setSelectedRepoName = {setSelectedRepoName} repo={selectedRepo} />
       )
    }


     if(showRepos){
        
  return(
    <RepositoryCardLists setSelectedRepoName = {setSelectedRepoName} repos = {repos} setShowRepos = {setShowRepos}/>
  )
  }

 
    // Loaded: show the profile card
    return(
     <>
        
     <Searchbar setLogin = {setLogin}/>

     <div className="user">
        <div className="userimg">
            {/* Optional chaining (?.) because user is null before the first fetch */}
            <img src={user?.avatar_url} alt={user?.name || undefined} />
        </div>

        <div className="userdetails">
            <h3>{user?.name}</h3>
            <p className="login">@{user?.login}</p>
            <p className="bio">{user?.bio}</p>
            <div className="stats">
                <p><strong>{user?.followers}</strong> followers</p>
                <p><strong>{user?.following}</strong> following</p>
                <p><strong>{user?.public_repos}</strong> repos</p>
            </div>
        </div>

        <div className="visit">
            <p>Visit <a target="_blank" href={`https://github.com/${user?.login}`}>{user?.login}</a> </p>
            <button className="viewrepos" onClick={()=>setShowRepos(true)}>View Repos</button>
        </div>

     </div>
     </>

    )

}