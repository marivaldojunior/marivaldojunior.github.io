import { profile } from '../data/resume'
import { Section } from './Section'

export function About() {
  return (
    <Section id="sobre" kicker="01" title="Sobre">
      <div className="about">
        <div className="about__text">
          {profile.summary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="stats">
          {profile.stats.map((s) => (
            <li key={s.label} className="stat">
              <span className="stat__value">{s.value}</span>
              <span className="stat__label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
