import Getuser from "../services/github"
import { useEffect,useState } from "react"
import type {GitHubUser} from '../types'
import Searchbar from "./Searchbar"
// Shows a GitHub user's profile, with a search bar to look up another user
export default function DeveloperProfile(){
     
    // user: the fetched profile (null until the first fetch finishes)
    const [user , setUser]  = useState<GitHubUser | null>(null)
    const [loading , setLoading]  = useState<boolean>(false)
    const [error , setError]  = useState<boolean>(false)
    const [errorMsg , setErrorMsg]  = useState<string>('')
    // login: the username to look up; Initially set to mine
    const [login , setLogin]  = useState<string>('mrgovernment-max')
    
    // Fetch the profile again every time login changes
    useEffect(()=>{
    async function GetGithubUser(){

        // Clear any old error and show the loader before fetching
        setError(false)
        setLoading(true)

      try{
        const data = await Getuser(login)
        if (data) {
        setUser(data)
        }
        }

        // Fetch failed (e.g. user not found): show the error state
        catch (err){
        console.log(err)
        setError(true)
        console.log(err)
        setError(true)
    if (err instanceof Error) {
        setErrorMsg(err.message)
    }
        }

        // Runs on success and failure, so the loader always goes away
        finally{
            setLoading(false)

        }

    }
    GetGithubUser()
    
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
        <p>{errorMsg}</p>
    </div>
    </>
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
        </div>

     </div>
     </>

    )

}