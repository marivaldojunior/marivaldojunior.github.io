import data from '../data/github.json'

export type Repo = {
  name: string
  description: string
  url: string
  homepage: string
  language: string
  topics: string[]
  stars: number
  fork: boolean
  archived: boolean
  pushedAt: string
}

const repos = data.repos as Repo[]

export const fetchedAt: string | null = data.fetchedAt

export function findRepo(name: string): Repo | undefined {
  return repos.find((r) => r.name === name)
}

const monthYear = new Intl.DateTimeFormat('pt-BR', { month: 'short', year: 'numeric' })

export function formatMonthYear(iso: string): string {
  return monthYear.format(new Date(iso)).replace('.', '')
}

export function repoUrl(user: string, name: string): string {
  return findRepo(name)?.url ?? `https://github.com/${user}/${name}`
}
