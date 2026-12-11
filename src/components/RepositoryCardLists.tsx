import type { RepositoryListResponse} from '../types'

type RepositoryCardListsProps = {
    repos : RepositoryListResponse | null
    setSelectedRepoName : (repoName: string) => void
    setShowRepos : (show: boolean) => void
}

export default function RepositoryCardLists({repos,setSelectedRepoName,setShowRepos}: RepositoryCardListsProps){
    return(
        <>
        <button className="backbtn" onClick={()=>setShowRepos(false)} >back to developer profile</button>
       <ul className="repolist">
    {repos?.map((repo) => (
        <li key={repo.id}>
            <h3>{repo.name}</h3>
            <p>{repo.description}</p>
            <div className="repometa">
                {repo.language && <span><span className="langdot"></span>{repo.language}</span>}
                <span>★ {repo.stargazers_count}</span>
                <span>{repo.forks_count} forks</span>
            </div>
            <button className="detailsbtn" onClick={()=>setSelectedRepoName(repo.name)}>View Details</button>
        </li>
    ))}
</ul>
        </>
    )

}