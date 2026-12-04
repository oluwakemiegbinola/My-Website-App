
export default function Projects() {
  return (
    <section className="page content-page">
      <p className="eyebrow">SELECTED PROJECTS</p>
      <h1>Things I've worked on.</h1>
      <p className="lead">
        A selection of projects across education, software development
        and digital services.
      </p>

      <div className="project-list">
        {projects.map(project => (
          <article className="project-row" key={project.number}>
            <span className="project-number">{project.number}</span>
            <div>
              <p className="eyebrow">{project.category}</p>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <span className="project-tech">{project.technologies}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
