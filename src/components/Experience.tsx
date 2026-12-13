import { experience } from '../data/resume'
import { Section } from './Section'

export function Experience() {
  return (
    <Section id="experiencia" kicker="02" title="Experiência">
      <ol className="timeline">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="timeline__item">
            <div className="timeline__dot" aria-hidden="true" />
            <div className="job">
              <div className="job__head">
                <h3 className="job__role">
                  {job.role} <span className="job__company">· {job.company}</span>
                </h3>
                <span className="job__period mono">{job.period}</span>
              </div>
              <p className="job__place">{job.place}</p>
              {job.summary && <p className="job__summary">{job.summary}</p>}
              {job.groups.map((g, i) => (
                <div key={g.title ?? i} className="job__group">
                  {g.title && <h4 className="job__group-title">{g.title}</h4>}
                  <ul className="job__list">
                    {g.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
