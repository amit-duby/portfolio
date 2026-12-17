import { projects } from '../data.js'

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-head">
        <p className="index">03</p>
        <h2>Selected work</h2>
      </div>
      <p className="section-note">
        A company platform, a doctor booking app, and a student app for
        assignments, attendance, and results.
      </p>
      <ol className="projects">
        {projects.map((project, index) => (
          <li key={project.title}>
            <p className="project-index">
              {String(index + 1).padStart(2, '0')}
            </p>
            <div>
              <p className="kind">{project.kind}</p>
              <h3>{project.title}</h3>
              <p className="lead">{project.lead}</p>
              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="stack" aria-label="Tech stack">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
