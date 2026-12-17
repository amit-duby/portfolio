import { experience } from '../data.js'

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-head">
        <p className="index">02</p>
        <h2>Experience</h2>
      </div>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company}>
            <div className="when">
              <time dateTime={job.dateTime}>{job.period}</time>
              <p>{job.location}</p>
            </div>
            <div className="what">
              <h3>{job.role}</h3>
              <p className="org">{job.company}</p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
