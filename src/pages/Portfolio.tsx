
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Portfolio.css'

type Project = {
  name: string
  cover: string
  feature?: string
  url: string
  year: number
  category: string
  stack: string
}

const projects: Project[] = [
  {
    name: 'Cademie',
    cover: 'cademie-cover.jpg',
    feature: 'cademie-image.jpg',
    url: 'https://cademie.org.uk/',
    year: 2025,
    category: 'EDUCATION & TRAVEL VISA',
    stack: 'Web Development',
  },
  {
    name: 'Brun Cafe',
    cover: 'brun-cafe-cover.jpg',
    url: '#',
    year: 2025,
    category: 'FOOD & BEVERAGE',
    stack: 'Web Development',
  },
  {
    name: 'Talkglam',
    cover: 'talkglam-cover.jpg',
    url: '#',
    year: 2025,
    category: 'BEAUTY & LIFESTYLE',
    stack: 'Web Development',
  },
  {
    name: 'Superblock',
    cover: 'superblock-cover.jpg',
    url: '#',
    year: 2025,
    category: 'BUSINESS & TECHNOLOGY',
    stack: 'Web Development',
  },
  {
    name: 'Coca-Cola',
    cover: 'cocacola-cover.jpg',
    url: '#',
    year: 2025,
    category: 'BRAND EXPERIENCE',
    stack: 'Web Development',
  },
  {
    name: 'CAS Models',
    cover: 'cas-models-cover.jpg',
    url: '#',
    year: 2025,
    category: 'FASHION & MODELING',
    stack: 'Web Development',
  },
  {
    name: 'Eclat Organics',
    cover: 'eclat-cover.jpg',
    url: '#',
    year: 2025,
    category: 'BEAUTY & SKINCARE',
    stack: 'Web Development',
  },
  {
    name: 'Annie’s',
    cover: 'annies-cover.jpg',
    url: '#',
    year: 2025,
    category: 'FOOD & RETAIL',
    stack: 'Web Development',
  },
  {
    name: 'Tools',
    cover: 'tools-cover.jpg',
    url: '#',
    year: 2024,
    category: 'DIGITAL TOOLS',
    stack: 'Web Development',
  },
  {
    name: 'Skills',
    cover: 'skills-cover.jpg',
    url: '#',
    year: 2024,
    category: 'DIGITAL PLATFORM',
    stack: 'Web Development',
  },
  {
    name: 'RAD',
    cover: 'rad-cover.jpg',
    url: '#',
    year: 2024,
    category: 'CREATIVE PROJECT',
    stack: 'Web Development',
  },
  {
    name: 'Fresh Milk',
    cover: 'fresh-milk-cover.jpg',
    url: '#',
    year: 2024,
    category: 'FOOD & BEVERAGE',
    stack: 'Web Development',
  },
  {
    name: 'Clouds',
    cover: 'clouds-cover.jpg',
    url: '#',
    year: 2024,
    category: 'CREATIVE PROJECT',
    stack: 'Web Development',
  },
  {
    name: 'Bizzjump',
    cover: 'bizzjump-cover.jpg',
    url: '#',
    year: 2024,
    category: 'BUSINESS & TECHNOLOGY',
    stack: 'Web Development',
  },
  {
    name: 'Sakura',
    cover: 'sakura-cover.jpg',
    url: '#',
    year: 2024,
    category: 'BRAND EXPERIENCE',
    stack: 'Web Development',
  },
]

const asset = (filename: string) => `/portfolio/${filename}`

function wrapIndex(index: number) {
  return (index + projects.length) % projects.length
}

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  const activeProject = projects[activeIndex]

  const previous = () => {
    setActiveIndex((current) => wrapIndex(current - 1))
  }

  const next = () => {
    setActiveIndex((current) => wrapIndex(current + 1))
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') previous()
      if (event.key === 'ArrowRight') next()
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const selectProject = (index: number) => {
    setActiveIndex(wrapIndex(index))
  }

  return (
    <main className="portfolio-archive">
      <header className="portfolio-archive-header">
        <Link to="/" className="portfolio-brand">
          PROF ADEFILA
        </Link>

        <span className="portfolio-header-line" />

        <span className="portfolio-header-title">
          PORTFOLIO ARCHIVE
        </span>

        <nav
          className={`portfolio-header-nav ${
            menuOpen ? 'is-open' : ''
          }`}
        >
          <a href="#archive">PROJECTS</a>
          <Link to="/about">ABOUT</Link>
          <Link to="/journal">JOURNAL</Link>
        </nav>

        <button
          className="portfolio-menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>

      <section className="portfolio-vhs" id="archive">
        <div className="portfolio-background-glyphs" aria-hidden="true">
          <span>書</span>
          <span>庫</span>
          <span>ポ</span>
          <span>ト</span>
        </div>

        <div className="portfolio-vhs-stage">
          <div className="portfolio-vhs-tapes">
            {Array.from({ length: 15 }, (_, tapePosition) => {
              const offset = tapePosition - 7
              const projectIndex = wrapIndex(activeIndex + offset)
              const tapeProject = projects[projectIndex]
              const distance = Math.abs(offset)
              const scale = Math.max(0.35, 1 - distance * 0.085)

              return (
                <button
                  key={`${tapeProject.name}-${tapePosition}`}
                  className={`portfolio-vhs-tape ${
                    offset === 0 ? 'is-active' : ''
                  }`}
                  style={{
                    transform: `translateX(${offset * 78}px) scale(${scale})`,
                    zIndex: 20 - distance,
                    opacity: distance > 7 ? 0 : 1,
                  }}
                  onClick={() => selectProject(projectIndex)}
                  aria-label={`View ${tapeProject.name}`}
                >
                  <img
                    src={asset(tapeProject.cover)}
                    alt={`${tapeProject.name} project cover`}
                    draggable="false"
                  />

                  <span className="portfolio-vhs-tape-spine">
                    {tapeProject.name}
                  </span>

                  <span className="portfolio-vhs-tape-bottom">
                    ADEFILA
                    <small>VHS</small>
                  </span>
                </button>
              )
            })}

            <div className="portfolio-vhs-feature">
              <img
                src={asset(activeProject.feature || activeProject.cover)}
                alt={`${activeProject.name} featured project`}
                draggable="false"
              />
            </div>
          </div>

          <div className="portfolio-vhs-project">
            <button
              className="portfolio-vhs-arrow portfolio-vhs-arrow-left"
              onClick={previous}
              aria-label="Previous project"
            >
              ←
            </button>

            <div className="portfolio-vhs-project-info">
              <h1 key={activeProject.name}>{activeProject.name}</h1>

              {activeProject.url !== '#' ? (
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noreferrer"
                  className="portfolio-vhs-project-url"
                >
                  {activeProject.url.replace(/^https?:\/\//, '')}
                  {' / '}学園サイト
                </a>
              ) : (
                <span className="portfolio-vhs-project-url">
                  PROJECT ARCHIVE / プロジェクト
                </span>
              )}

              <span className="portfolio-vhs-project-divider" />

              <p>
                {activeProject.year} — {activeProject.category}
              </p>
            </div>

            <button
              className="portfolio-vhs-arrow portfolio-vhs-arrow-right"
              onClick={next}
              aria-label="Next project"
            >
              →
            </button>
          </div>

          <div className="portfolio-vhs-timeline">
            <div className="portfolio-timeline-years">
              <span>2024</span>
              <span>2025</span>
              <span>2026</span>
            </div>

            <div className="portfolio-timeline-track">
              {Array.from({ length: 25 }, (_, tick) => (
                <span
                  key={tick}
                  className={`portfolio-timeline-tick ${
                    tick % 6 === 0 ? 'is-major' : ''
                  }`}
                />
              ))}

              <input
                type="range"
                min="0"
                max={projects.length - 1}
                value={activeIndex}
                onChange={(event) =>
                  selectProject(Number(event.target.value))
                }
                aria-label="Choose a project on the timeline"
              />

              <span
                className="portfolio-timeline-marker"
                style={{
                  left: `${
                    (activeIndex / (projects.length - 1)) * 100
                  }%`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="portfolio-archive-footer">
        <span>© PROF ADEFILA. ALL RIGHTS RESERVED.</span>
        <div>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer">
            IG
          </a>
          <span> / </span>
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GH
          </a>
        </div>
      </footer>
    </main>
  )
}
