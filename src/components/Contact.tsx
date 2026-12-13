import { profile } from '../data/resume'
import { fetchedAt, formatMonthYear } from '../lib/github'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import { Section } from './Section'

const year = new Date().getFullYear()

export function Contact() {
  return (
    <>
      <Section
        id="contato"
        kicker="05"
        title="Contato"
        intro="Estou aberto a conversar sobre vagas e projetos de mobile, Android corporativo e full stack .NET + React."
      >
        <div className="contact">
          <a className="card contact__item" href={`mailto:${profile.email}`}>
            <MailIcon size={22} />
            <span>
              <span className="contact__label">E-mail</span>
              <span className="contact__value">{profile.email}</span>
            </span>
          </a>
          <a className="card contact__item" href={profile.links.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon size={22} />
            <span>
              <span className="contact__label">LinkedIn</span>
              <span className="contact__value">marivaldo-pereira</span>
            </span>
          </a>
          <a className="card contact__item" href={profile.links.github} target="_blank" rel="noreferrer">
            <GitHubIcon size={22} />
            <span>
              <span className="contact__label">GitHub</span>
              <span className="contact__value">marivaldojunior</span>
            </span>
          </a>
        </div>
      </Section>

      <footer className="footer">
        <div className="container footer__inner">
          <span>
            © {year} {profile.name}
          </span>
          <span className="mono">
            React + Vite · GitHub Pages
            {fetchedAt && ` · repositórios de ${formatMonthYear(fetchedAt)}`}
          </span>
        </div>
      </footer>
    </>
  )
}
