import { siteConfig } from '../config/site'
import type { GitCommit } from '../types/journal'

interface GithubEvent {
  id: string
  type: string
  created_at: string
  actor?: { login?: string }
  repo?: { name: string }
  payload?: {
    before?: string
    head?: string
    ref?: string
  }
}

interface GithubComparison {
  commits?: Array<{
    sha: string
    commit?: { message?: string; author?: { name?: string } }
    html_url?: string
    author?: { login?: string }
  }>
}

export async function fetchGithubCommits(): Promise<GitCommit[]> {
  const response = await fetch(`https://api.github.com/users/${siteConfig.githubUsername}/events/public?per_page=100`)
  if (!response.ok) throw new Error(`GitHub activity returned ${response.status}`)
  const events = (await response.json()) as GithubEvent[]
  const pushes = events.filter(
    (event) => event.type === 'PushEvent' && event.repo && event.payload?.before && event.payload.head,
  )
  const comparisons = await Promise.allSettled(
    pushes.map(async (event) => {
      const repository = event.repo!.name
      const { before, head } = event.payload!
      const comparisonResponse = await fetch(
        `https://api.github.com/repos/${repository}/compare/${before}...${head}`,
      )
      if (!comparisonResponse.ok) return [] as GitCommit[]
      const comparison = (await comparisonResponse.json()) as GithubComparison
      return (comparison.commits ?? []).map((commit) => ({
        id: `github-${commit.sha}`,
        message: (commit.commit?.message ?? 'Commit').split('\n')[0],
        repository,
        repositoryUrl: `https://github.com/${repository}`,
        date: event.created_at,
        url: commit.html_url ?? `https://github.com/${repository}/commit/${commit.sha}`,
        platform: 'GitHub' as const,
        author: commit.author?.login ?? commit.commit?.author?.name ?? event.actor?.login,
      }))
    }),
  )

  return comparisons.flatMap((result) => (result.status === 'fulfilled' ? result.value : []))
}
