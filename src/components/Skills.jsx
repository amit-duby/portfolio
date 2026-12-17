import { skillGroups } from '../data.js'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-head">
        <p className="index">04</p>
        <h2>Skills</h2>
      </div>
      <div className="skill-grid">
        {skillGroups.map((group) => (
          <article key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
