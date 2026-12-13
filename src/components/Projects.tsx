import { useState } from 'react'
import { featuredProjects, githubUser, studyPlan } from '../data/resume'
import { findRepo, formatMonthYear, repoUrl } from '../lib/github'
import { DemoDialog } from './DemoDialog'
import { GitHubIcon, PlayIcon, StarIcon } from './Icons'
import { Section } from './Section'

type Demo = { title: string; url: string }

function DemoButton({ title, url, onOpen }: Demo & { onOpen: (d: Demo) => void }) {
  return (
    <button type="button" className="btn btn--sm btn--primary" onClick={() => onOpen({ title, url })}>
      <PlayIcon size={14} /> Demo ao vivo
    </button>
  )
}

function RepoMeta({ name }: { name: string }) {
  const repo = findRepo(name)
  if (!repo) return null
  return (
    <span className="repo-meta mono">
      {repo.language && <span className={`lang lang--${repo.language.toLowerCase().replace(/[^a-z]/g, '')}`}>{repo.language}</span>}
      {repo.stars > 0 && (
        <span>
          <StarIcon /> {repo.stars}
        </span>
      )}
      <span>atualizado em {formatMonthYear(repo.pushedAt)}</span>
    </span>
  )
}

export function Projects() {
  const [demo, setDemo] = useState<Demo | null>(null)

  return (
    <Section
      id="projetos"
      kicker="03"
      title="Projetos"
      intro="Projetos open source em que pratico arquitetura, testes, CI e IA no aparelho. O código está no GitHub."
    >
      <div className="featured">
        {featuredProjects.map((p) => (
          <article key={p.repo} className="card project">
            <div className="project__head">
              <h3 className="project__name">{p.name}</h3>
              <div className="project__links">
                {p.demo && <DemoButton title={p.name} url={p.demo} onOpen={setDemo} />}
                <a
                  className="icon-btn"
                  href={repoUrl(githubUser, p.repo)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Código de ${p.name} no GitHub`}
                  title="Código no GitHub"
                >
                  <GitHubIcon />
                </a>
              </div>
            </div>
            <p className="project__tagline">{p.tagline}</p>
            <ul className="project__highlights">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <ul className="chips" aria-label="Tecnologias">
              {p.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
            <RepoMeta name={p.repo} />
          </article>
        ))}
      </div>

      <div className="study">
        <h3 className="subhead">{studyPlan.title}</h3>
        <p className="study__intro">{studyPlan.description}</p>
        <ol className="study__grid">
          {studyPlan.apps.map((app) => (
            <li key={app.repo} className="card study-app">
              <span className="study-app__order mono">App {app.order}</span>
              <h4 className="study-app__name">{app.name}</h4>
              <p className="study-app__desc">{app.description}</p>
              <ul className="chips chips--sm" aria-label="Tecnologias">
                {app.stack.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="study-app__links">
                {app.demo && <DemoButton title={app.name} url={app.demo} onOpen={setDemo} />}
                <a className="btn btn--sm" href={repoUrl(githubUser, app.repo)} target="_blank" rel="noreferrer">
                  <GitHubIcon size={14} /> Código
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <DemoDialog demo={demo} onClose={() => setDemo(null)} />
    </Section>
  )
}
