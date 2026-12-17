import { education } from '../data.js'

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="section-head">
        <p className="index">05</p>
        <h2>Education</h2>
      </div>
      <article className="education">
        <div className="education-top">
          <div>
            <h3>{education.degree}</h3>
            <p className="org">
              {education.school}
              <span> · {education.place}</span>
            </p>
          </div>
          <div className="education-meta">
            <time dateTime={education.dateTime}>{education.period}</time>
            <p>{education.score}</p>
          </div>
        </div>
        <ul className="coursework" aria-label="Coursework">
          {education.coursework.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      </article>
    </section>
  )
}
