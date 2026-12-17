import { profile } from '../data.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <p className="eyebrow">
        <span className="dot" aria-hidden="true" />
        {profile.role}
        <span className="eyebrow-sep">·</span>
        {profile.location}
      </p>

      <h1>
        Web and mobile products, built to stay{' '}
        <em>secure and usable.</em>
      </h1>

      <p className="lede">
        I am a MERN stack developer who solves problems carefully and ships
        scalable web and mobile products. I stay professional, meet the
        deadline, and work closely with the team.
      </p>

      <div className="hero-actions">
        <a className="button" href="#projects">
          Selected work
        </a>
        <a className="button button-ghost" href={profile.resume} download>
          Download resume
        </a>
      </div>

      <dl className="facts">
        <div>
          <dt>Now</dt>
          <dd>Freelancing, open to client projects</dd>
        </div>
        <div>
          <dt>Focus</dt>
          <dd>React, Node.js, MongoDB, React Native</dd>
        </div>
        <div>
          <dt>Background</dt>
          <dd>B.Tech, Information Technology</dd>
        </div>
      </dl>
    </section>
  )
}
