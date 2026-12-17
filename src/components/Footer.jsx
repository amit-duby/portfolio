import { profile } from '../data.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        {profile.name}
        <span> · MERN stack</span>
      </p>
      <a href="#top">Back to top</a>
    </footer>
  )
}
