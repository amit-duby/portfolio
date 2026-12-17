import { useState } from 'react'
import { profile } from '../data.js'

export default function Contact() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const subject = encodeURIComponent(
      name.trim() ? `Portfolio note from ${name.trim()}` : 'Portfolio note',
    )
    const body = encodeURIComponent(message.trim())
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="section contact" id="contact">
      <div className="section-head">
        <p className="index">06</p>
        <h2>Contact</h2>
      </div>
      <div className="contact-grid">
        <div>
          <p className="contact-lead">
            I am freelancing and open to new client projects. The fastest way
            to reach me is email.
          </p>
          <ul className="contact-list">
            <li>
              <span>Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <span>Phone</span>
              <a href={profile.phoneHref}>{profile.phone}</a>
            </li>
            <li>
              <span>Based in</span>
              <p>{profile.location}</p>
            </li>
            <li>
              <span>Profiles</span>
              <p className="profile-links">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </p>
            </li>
          </ul>
        </div>

        <form className="note" onSubmit={handleSubmit}>
          <label>
            Your name
            <input
              name="name"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="What should I call you?"
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              required
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="A role, a project, or a question."
            />
          </label>
          <button className="button" type="submit">
            Write an email
          </button>
          <p className="form-hint">Opens your mail app addressed to me.</p>
        </form>
      </div>
    </section>
  )
}
