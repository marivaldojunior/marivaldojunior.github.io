import { education, skills } from '../data/resume'
import { Section } from './Section'

export function Skills() {
  return (
    <Section id="competencias" kicker="04" title="Competências">
      <div className="skills">
        {skills.map((group) => (
          <div key={group.area} className="card skill-group">
            <h3 className="skill-group__title">{group.area}</h3>
            <ul className="chips chips--sm">
              {group.items.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="edu">
        <div className="card edu__item">
          <h3 className="skill-group__title">Formação</h3>
          <p className="edu__degree">{education.degree}</p>
          <p className="edu__school">
            {education.school} · {education.year}
          </p>
        </div>
        <div className="card edu__item">
          <h3 className="skill-group__title">Idiomas</h3>
          <ul className="edu__list">
            {education.languages.map((l) => (
              <li key={l.name}>
                <strong>{l.name}:</strong> {l.level}
              </li>
            ))}
          </ul>
        </div>
        <div className="card edu__item">
          <h3 className="skill-group__title">Cursos e certificações</h3>
          <ul className="edu__list">
            {education.courses.map((c) => (
              <li key={c.from}>
                <strong>{c.from}:</strong> {c.items.join(', ')}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
