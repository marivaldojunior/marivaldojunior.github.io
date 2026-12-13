import { profile } from '../data/resume'
import { DownloadIcon, GitHubIcon, LinkedInIcon, PinIcon } from './Icons'

export function Hero() {
  return (
    <section id="topo" className="hero">
      <div className="container hero__inner">
        <div className="hero__text reveal">
          <p className="eyebrow">Olá, eu sou</p>
          <h1 className="hero__name">{profile.shortName}</h1>
          <p className="hero__title">{profile.title}</p>
          <p className="hero__subtitle mono">{profile.subtitle}</p>
          <p className="hero__location">
            <PinIcon /> {profile.location}
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#projetos">
              Ver projetos
            </a>
            <a className="btn" href="#contato">
              Contato
            </a>
            {profile.cvPdf && (
              <a className="btn" href={profile.cvPdf} download>
                <DownloadIcon /> Currículo em PDF
              </a>
            )}
          </div>

          <div className="hero__social">
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon size={22} />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon size={22} />
            </a>
          </div>
        </div>

        <div className="hero__visual reveal">
          <div className="avatar">
            <img src={profile.avatar} alt={`Foto de ${profile.shortName}`} width={280} height={280} />
          </div>
          <pre className="code-card mono" aria-hidden="true">
            <span className="tok-k">final</span> dev = <span className="tok-t">Developer</span>(
            {'\n'}  stack: [<span className="tok-s">'Android'</span>, <span className="tok-s">'Flutter'</span>,
            {'\n'}          <span className="tok-s">'.NET'</span>, <span className="tok-s">'React'</span>],
            {'\n'}  hardware: [<span className="tok-s">'RFID'</span>, <span className="tok-s">'Barcode'</span>],
            {'\n'});
          </pre>
        </div>
      </div>
    </section>
  )
}
