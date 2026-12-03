import { Link } from 'react-router-dom'

const projects = [
  {
    number: '01',
    name: 'SciPrep',
    category: 'EDUCATION TECHNOLOGY',
    description:
      'An educational platform helping students prepare for examinations through past questions, CBT practice and digital learning.',
    year: '2026',
    stack: 'React · TypeScript · Cloudflare · SQL',
  },
  {
    number: '02',
    name: 'MetaVox',
    category: 'DIGITAL LEARNING',
    description:
      'An education initiative connecting students with learning resources, online lessons and academic support.',
    year: '2026',
    stack: 'Educational Technology · Digital Learning',
  },
  {
    number: '03',
    name: 'CancerTone',
    category: 'HEALTH AWARENESS',
    description:
      'A cancer awareness platform designed to share information, stories and educational resources.',
    year: 'PROJECT',
    stack: 'PHP · MySQL · Bootstrap',
  },
  {
    number: '04',
    name: 'PlanCodeHub',
    category: 'BUSINESS & TECHNOLOGY',
    description:
      'A digital platform combining business-plan development, financial analysis and technology services.',
    year: 'PROJECT',
    stack: 'Business Analysis · Financial Planning · Web Development',
  },
]

export default function Home() {
  return (
    <div className="home-page">
      <section className="home-intro">
        <div className="home-intro-main">
          <p className="home-kicker">INDEPENDENT DEVELOPER / NIGERIA</p>

          <h1>
            Egbinola
            <br />
            Oluwakemi<span>.</span>
          </h1>

          <p className="home-role">Full-Stack Software Developer</p>

          <p className="home-bio">
            I build digital products, web applications and technology-driven
            solutions. My work brings together software development,
            practical problem-solving and a passion for creating useful
            experiences.
          </p>

          <div className="home-status">
            <span className="status-dot"></span>
            Open to meaningful projects and collaborations
          </div>
        </div>

        <div className="home-intro-side">
          <p className="home-side-label">WHAT I DO</p>
          <p>Web Development</p>
          <p>Application Development</p>
          <p>Educational Technology</p>
          <p>Digital Products</p>

          <div className="home-socials">
            <a
              href="https://www.linkedin.com/in/oluwakemi-egbinola-222792127/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/oluwakemiebinola"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </section>

      <section className="home-work" id="selected-work">
        <div className="home-section-heading">
          <div>
            <p className="home-kicker">01 / PORTFOLIO</p>
            <h2>Selected Work</h2>
          </div>
          <span className="home-section-note">A selection of projects</span>
        </div>

        <div className="home-project-list">
          {projects.map((project) => (
            <article className="home-project" key={project.number}>
              <span className="home-project-number">{project.number}</span>

              <div className="home-project-content">
                <p className="home-project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="home-project-description">
                  {project.description}
                </p>
                <p className="home-project-stack">{project.stack}</p>
              </div>

              <div className="home-project-meta">
                <span>{project.year}</span>
                <Link to="/projects" aria-label={`View ${project.name}`}>
                  View project ↗
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-open-source">
        <div>
          <p className="home-kicker">02 / DEVELOPMENT</p>
          <h2>Open Source & Code</h2>
        </div>

        <p>
          I enjoy learning, building and improving software through practical
          development. Explore my GitHub profile to see my code and ongoing work.
        </p>

        <a
          className="home-outline-link"
          href="https://github.com/oluwakemiebinola"
          target="_blank"
          rel="noreferrer"
        >
          Explore GitHub ↗
        </a>
      </section>

      <section className="home-contact">
        <p className="home-kicker">03 / GET IN TOUCH</p>
        <h2>Have something<br />interesting in mind?</h2>
        <p>Let's connect and explore what we can build together.</p>
        <Link to="/contact" className="home-contact-link">
          Start a conversation ↗
        </Link>
      </section>

      <footer className="home-bottom">
        <span>© {new Date().getFullYear()} Egbinola Oluwakemi</span>
        <span>Designed with purpose. Built with code.</span>
        <a href="#top" onClick={() => window.scrollTo(0, 0)}>
          Back to top ↑
        </a>
      </footer>
    </div>
  )
}
