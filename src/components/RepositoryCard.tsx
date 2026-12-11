import type { Repository} from '../types'
type RepositoryCardProps = {
    repo : Repository | null
    setSelectedRepoName:(repoName:string) =>void
}

export default function RepositoryCard({repo,setSelectedRepoName} : RepositoryCardProps){
    return(
      <>
      {/* Clearing the name closes the details view and goes back to the list */}
      <button className="backbtn" onClick={()=> setSelectedRepoName('')}>back to Repo list </button>
      <div className="repodetail">
        <p className="repoowner">{repo?.owner.login} /</p>
        <h1>{repo?.name}</h1>
        <p className="repodesc">{repo?.description}</p>

        <div className="repostats">
          <p><strong>{repo?.stargazers_count}</strong> stars</p>
          <p><strong>{repo?.forks_count}</strong> forks</p>
          <p><strong>{repo?.open_issues_count}</strong> open issues</p>
          {repo?.language && <p><span className="langdot"></span>{repo.language}</p>}
        </div>

        <div className="repofooter">
          {/* updated_at is an ISO string, so turn it into a readable date */}
          <p>Updated {repo && new Date(repo.updated_at).toLocaleDateString()}</p>
          <a className="viewrepos" target="_blank" href={repo?.html_url}>View on GitHub</a>
        </div>
      </div>
      </>
    )
}