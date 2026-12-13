// Busca os repositórios públicos do GitHub e grava src/data/github.json.
//
// Roda antes de cada build (script "prebuild" do package.json). O site lê o
// arquivo gerado, e o navegador do visitante não chama a API do GitHub: assim
// o limite de 60 requisições por hora sem token não afeta quem visita o site.
//
// Se a API falhar (sem rede ou limite atingido), o script mantém o arquivo que
// já existe e o build continua.
//
// Variáveis de ambiente opcionais:
// - GITHUB_TOKEN: aumenta o limite de requisições (o GitHub Actions já fornece).

import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const USER = 'marivaldojunior'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outFile = resolve(root, 'src/data/github.json')

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'portfolio-build',
  'X-GitHub-Api-Version': '2022-11-28',
}
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

async function main() {
  const url = `https://api.github.com/users/${USER}/repos?per_page=100&type=owner&sort=pushed`
  const res = await fetch(url, { headers })
  if (!res.ok) throw new Error(`GitHub respondeu ${res.status} ${res.statusText}`)
  const data = await res.json()

  const repos = data.map((r) => ({
    name: r.name,
    description: r.description ?? '',
    url: r.html_url,
    homepage: r.homepage || '',
    language: r.language ?? '',
    topics: r.topics ?? [],
    stars: r.stargazers_count,
    fork: r.fork,
    archived: r.archived,
    pushedAt: r.pushed_at,
  }))

  mkdirSync(dirname(outFile), { recursive: true })
  writeFileSync(
    outFile,
    JSON.stringify({ fetchedAt: new Date().toISOString(), repos }, null, 2) + '\n',
  )
  console.log(`github.json: ${repos.length} repositórios gravados.`)
}

main().catch((err) => {
  if (existsSync(outFile)) {
    console.warn(`Aviso: falha ao buscar o GitHub (${err.message}). Mantive o github.json atual.`)
    return
  }
  console.warn(`Aviso: falha ao buscar o GitHub (${err.message}). Gravei uma lista vazia.`)
  mkdirSync(dirname(outFile), { recursive: true })
  writeFileSync(outFile, JSON.stringify({ fetchedAt: null, repos: [] }, null, 2) + '\n')
})
