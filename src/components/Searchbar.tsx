import {useState } from "react"

// The parent passes setLogin so the search bar can tell it which user to load
type setLoginProp = {
        setLogin : (login : string) => void
    }
export default function Searchbar({setLogin}:setLoginProp){
 
    // What's typed in the input; it only becomes the login when the form is submitted
    const [searchInput,setSearchInput] = useState<string>('')

   function handleSearch(){
    // Ignore empty or whitespace-only searches
    if(!searchInput.trim()){
        return
    }
    setLogin(searchInput)
    setSearchInput('')
 }

    return(
        <>
       {/* preventDefault stops the browser from reloading the page on submit */}
       <form onSubmit={(e)=>{e.preventDefault()
        handleSearch()
       }}>
        <label htmlFor="serachbar"></label>
        <input 
        onChange={(e)=>{setSearchInput(e.target.value)}}
        value={searchInput}
        type="text" id="serachbar" />
        <button>Search</button>
       </form>
        </>
    )

}