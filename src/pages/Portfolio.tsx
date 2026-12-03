import { Link } from 'react-router-dom'

export default function Portfolio() {
  return (
    <section className="page content-page">
      <p className="eyebrow">MY PORTFOLIO</p>
      <h1>A collection of my work, skills and interests.</h1>
      <p className="lead">
        I build web applications and digital solutions with a focus on
        usability, functionality and solving real problems.
      </p>
      <div className="content-panel">
        <h2>What I do</h2>
        <p>Frontend development, backend development, database integration and educational technology.</p>
      </div>
      <Link to="/projects" className="text-link">Explore selected projects ↗</Link>
    </section>
  )
}
