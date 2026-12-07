
import { useCallback, useEffect, useState } from 'react'
import './Portfolio.css'


type Project = {
  name: string
  cover: string
  color: string
  accentColor?: string
  feature?: string
  url?: string
  link?: string
  external?: boolean
  year: number
  category: string
  overview: string
  stack: string[]
  features: string[]
  architecture: string
}


const projects: Project[] = [
  {
    name: 'Cademie',
    cover: 'cademie-cover.jpg',
    color: '#176B50',
    feature: 'cademie-image.jpg',
    url: 'https://cademie.org.uk/',
    year: 2025,
    category: 'EDUCATION & TRAVEL VISA',
    overview:
      'Cademie is an education and travel-visa website. This project presents its services and information through a dedicated online experience.',
    stack: ['Web development', 'Project-specific technologies to be confirmed'],
    features: [
      'Dedicated website for the organisation',
      'Structured presentation of services and information',
      'Navigation to key website sections',
    ],
    architecture:
      'A website organised around its public-facing pages, content and service information. The exact application structure and integrations should be documented against the project source.',
  },
 {
  name: 'Stylique',
  cover: 'stylique-cover.jpg',
  color: '#D96B91',
  accentColor: '#F8DCE7',
  url: 'https://www.stylique.co.za/',
  year: 2026,
  category: 'BEAUTY TECHNOLOGY & DIGITAL MARKETPLACE',
  overview:
    'Stylique is a beauty technology platform designed to simplify how customers discover, connect with and book trusted beauty professionals across South Africa. The platform brings together salons, barbers, nail technicians, makeup artists, spas and skincare specialists in one convenient digital marketplace. Through its website and mobile application, customers can explore beauty services, compare professionals, request appointments and manage their bookings, while beauty businesses gain digital visibility and tools to grow their customer base.',
  stack: [
    'Web application development',
    'Mobile application development',
    'Responsive user interface design',
    'Marketplace architecture',
    'Appointment booking integration',
    'Vendor management system',
    'Payment integration',
    'Real-time notifications',
    'Customer and vendor communication'
  ],
  features: [
    'Beauty professional discovery and search',
    'Verified salon and beauty vendor profiles',
    'Service listings and category browsing',
    'Appointment booking and scheduling',
    'Booking confirmations and reminders',
    'Direct customer-to-vendor messaging',
    'Customer reviews and professional discovery',
    'Vendor registration and onboarding',
    'Business profiles and service management',
    'Vendor booking and earnings dashboard',
    'Payment and commission management',
    'Favourite professionals and repeat bookings',
    'Customer appointment management',
    'Google Play and Huawei AppGallery availability',
    'Responsive web and mobile experiences'
  ],
  architecture:
    'Stylique is structured as a multi-sided digital marketplace connecting customers with independent beauty professionals and service providers. Its web and mobile experiences support customer discovery, vendor profiles, service catalogues and appointment booking workflows. Dedicated vendor functionality supports business onboarding, booking management and marketplace visibility, while customer-facing features provide appointment updates, messaging and booking management. The platform is designed to bring beauty discovery, service management and customer engagement together in a connected digital ecosystem.'
},
  {
    name: 'Talkglam',
    cover: 'talkglam-cover.jpg',
    color: '#AD647F',
    year: 2025,
    category: 'BEAUTY & LIFESTYLE',
    overview:
      'A beauty-and-lifestyle project designed around presenting its brand, content and services online.',
    stack: ['Web development', 'Specific frameworks and APIs to be confirmed'],
    features: ['Brand presentation', 'Lifestyle content', 'Service information'],
    architecture:
      'A content-led website structure. Add the confirmed application architecture and integrations for this project.',
  },
  {
  name: 'Swissquote',
  cover: 'swissquote-cover.jpg',
  color: '#E30613',
  accentColor: '#FFFFFF',
  url: 'https://www.swissquote.com/',
  year: 2025,
  category: 'FINTECH, DIGITAL BANKING & INVESTMENT TECHNOLOGY',
  overview:
    'Swissquote is a Swiss digital banking and financial technology platform that brings together online banking, investment management and multi-asset trading. Its digital ecosystem enables individuals and businesses to manage finances, explore global financial markets and access investment opportunities through an integrated web and mobile experience. The platform combines traditional banking services with modern financial technology, offering access to stocks, ETFs, cryptocurrencies, forex, bonds and other financial instruments.',
  stack: [
    'Digital banking platform',
    'Web application development',
    'Mobile application development',
    'Financial technology integration',
    'Real-time market data integration',
    'Trading and investment infrastructure',
    'Secure financial services architecture',
    'API-driven application services'
  ],
  features: [
    'Online banking and multi-currency accounts',
    'Mobile banking and financial management app',
    'Stock, ETF and cryptocurrency trading',
    'Forex and CFD trading capabilities',
    'Investment portfolio management',
    'Real-time market prices and financial news',
    'Interactive charts and market analysis tools',
    'Customisable trading dashboards and watchlists',
    'Price alerts and investment notifications',
    'Savings plans and automated investment solutions',
    'Digital payment and debit card services',
    'Secure account access and transaction management',
    'Financial education and investment resources',
    'Cross-platform access through web and mobile'
  ],
  architecture:
    'Swissquote operates as an integrated digital financial services ecosystem, combining web-based banking, dedicated trading platforms and mobile applications. Its architecture supports financial account management, multi-asset trading, investment portfolios, market information and digital payment services. The platform brings together secure financial infrastructure, real-time market data, analytical tools and account services to deliver a connected experience across desktop and mobile devices.'
},
  {
    name: 'Coca-Cola',
    cover: 'cocacola-cover.jpg',
    color: '#A51F32',
    year: 2025,
    category: 'BRAND EXPERIENCE',
    overview:
      'A brand-experience project exploring a digital presentation for a globally recognised beverage brand. This portfolio entry represents the project work, not an official Coca-Cola website.',
    stack: ['Web development', 'Specific frameworks and APIs to be confirmed'],
    features: ['Brand-led visual presentation', 'Digital content', 'Responsive layout'],
    architecture:
      'A standalone brand-experience project. Add the confirmed implementation details and clarify whether this was a concept or commissioned work.',
  },
 {
  name: 'Annapurna',
  cover: 'annapurna-cover.jpg',
  color: '#F2C300',
  accentColor: '#111111',
  url: 'https://www.annapurna.com/',
  year: 2024,
  category: 'ENTERTAINMENT, FILM & INTERACTIVE MEDIA',
  overview:
    'Annapurna is a creative entertainment company bringing together visionary storytelling, independent film production, television, video game publishing, animation and theatre. Its digital experience serves as a central showcase for its creative portfolio, presenting films, interactive entertainment, television productions and theatrical works through a distinctive cinematic interface. The website reflects the company’s commitment to artistic expression, original storytelling and creative collaboration.',
  stack: [
    'Web development',
    'Responsive web design',
    'Interactive user interface',
    'Digital content presentation',
    'Media and portfolio integration',
    'Creative visual storytelling'
  ],
  features: [
    'Cinematic homepage and visual presentation',
    'Film production portfolio',
    'Interactive video game portfolio',
    'Television and theatre categories',
    'Animation and creative project showcase',
    'Project discovery and content navigation',
    'Company information and creative identity',
    'News and announcements section',
    'Careers and recruitment information',
    'Responsive digital experience'
  ],
  architecture:
    'Annapurna’s website is structured as a content-driven corporate entertainment platform. Its architecture organises creative productions into distinct categories, including film, interactive entertainment, television, theatre and animation. A visually immersive presentation, project listings and intuitive navigation create a unified digital experience for audiences, filmmakers, creative partners and industry professionals.'
},
  {
    name: 'Eclat Organics',
    cover: 'eclat-cover.jpg',
    color: '#788B69',
    year: 2025,
    category: 'BEAUTY & SKINCARE',
    overview:
      'A beauty-and-skincare project focused on presenting the brand and its products through a dedicated website experience.',
    stack: ['Web development', 'Specific frameworks and APIs to be confirmed'],
    features: ['Brand presentation', 'Product-focused content', 'Responsive website experience'],
    architecture:
      'A product and brand-focused website structure. Add the confirmed commerce, content and integration details if applicable.',
  },
  {
    name: 'Annie’s',
    cover: 'annies-cover.jpg',
    color: '#B66F43',
    year: 2025,
    category: 'FOOD & RETAIL',
    overview:
      'A food-and-retail web project created to present a brand and its offering through an online experience.',
    stack: ['Web development', 'Specific frameworks and APIs to be confirmed'],
    features: ['Retail brand presentation', 'Product or service information', 'Website navigation'],
    architecture:
      'A retail-focused website structure. Add the confirmed frontend, backend and any ordering or payment integrations.',
  },
  {
    name: 'Tools',
    cover: 'tools-cover.jpg',
    color: '#515C68',
    year: 2024,
    category: 'DIGITAL TOOLS',
    overview:
      'A digital-tools project focused on presenting or providing useful online tools through a dedicated web experience.',
    stack: ['Web development', 'Specific frameworks and APIs to be confirmed'],
    features: ['Digital tool presentation', 'Utility-focused interface', 'Web-based access'],
    architecture:
      'A tools-oriented application structure. Add the specific tools, processing logic, APIs and technologies used.',
  },
 
{
  name: 'Class Time',
  cover: 'class-time-cover.jpg',
  color: '#287D7A',
  year: 2024,
  category: 'DIGITAL PLATFORM',
  url: 'https://www.classtime.com/',
  link: 'https://www.classtime.com/',
  external: true,
  overview:
    'A digital learning and assessment platform inspired by Classtime, designed to support interactive learning, online assessments, and student progress monitoring.',
  stack: [
    'Web development',
    'Interactive learning tools',
    'Assessment and progress tracking',
  ],
  features: [
    'Interactive learning experience',
    'Online quizzes and assessments',
    'Student progress tracking',
    'Classroom learning tools',
    'Structured platform navigation',
    'Responsive interface',
  ],
  architecture:
    'A platform-oriented website structure with dedicated sections for learning content, assessments, and student progress.',
},

  {
    name: 'RAD',
    cover: 'rad-cover.jpg',
    color: '#78834B',
    year: 2024,
    category: 'CREATIVE PROJECT',
    overview:
      'A creative web project exploring a distinct digital presentation and online experience.',
    stack: ['Web development', 'Specific frameworks and APIs to be confirmed'],
    features: ['Creative direction', 'Digital presentation', 'Responsive layout'],
    architecture:
      'A creative website structure. Add the confirmed design, frontend and backend implementation details.',
  },
  
{
  name: 'MetaVOX',
  cover: 'metavox-cover.jpg',
  color: '#006B3F',
  accentColor: '#FCD116',
  url: 'https://latest-platform.metavox.workers.dev/',
  year: 2026,
  category: 'EDUCATIONAL TECHNOLOGY & AI-POWERED LEARNING',
  overview:
    'MetaVOX Academy is an educational technology platform designed to make quality learning, examination preparation and academic support more accessible. Built around the philosophy "Learn. Master. Evolve.", MetaVOX brings together JAMB, WAEC and NECO past questions, computer-based testing, AI-powered tutoring, digital learning resources and interactive study tools in one integrated learning environment. The platform also supports international examination pathways, including IGCSE and Cambridge A-Level preparation.',
  stack: [
    'React and TypeScript',
    'Vite',
    'Cloudflare Workers',
    'Cloudflare D1 Database',
    'Cloudflare R2 Storage',
    'AI-powered tutoring integration',
    'REST API architecture'
  ],
  features: [
    'JAMB, WAEC and NECO past questions with answers',
    'Interactive Computer-Based Testing (CBT)',
    'AI Tutor for personalised learning assistance',
    'Digital E-Library and free learning resources',
    'Interactive flashcards and revision tools',
    'Academic counselling and student support',
    'NSMQ and other examination preparation resources',
    'IGCSE, Cambridge A-Level and international learning pathways',
    'Student accounts and learning dashboards',
    'Administrative dashboard for platform management'
  ],
  architecture:
    'MetaVOX is built around a modern web application architecture, combining a React and TypeScript frontend with Cloudflare Workers for server-side API operations. Cloudflare D1 provides relational data storage, while Cloudflare R2 supports file and media storage. Its modular learning environment brings together examination content, assessment workflows, student management and AI-assisted learning services. The architecture is designed to support scalable educational delivery, accessible learning resources and continuous platform development.'
},

  {
  name: 'GTI Securities',
  cover: 'gti-securities-cover.jpg',
  color: '#174A8B',
  year: 2024,
  category: 'FINANCIAL SERVICES',
  overview:
    'A corporate website experience for GTI Securities Limited, presenting its board of directors, leadership profiles, and institutional credibility within Nigeria’s financial services industry.',
  stack: [
    'Web development',
    'Corporate website design',
    'Responsive interface',
  ],
  features: [
    'Board of Directors profiles',
    'Corporate leadership presentation',
    'Professional company information',
    'Responsive website layout',
  ],
  architecture:
    'A corporate information experience structured to present leadership profiles and company information through a clear, professional interface. The Board of Directors page highlights the experience and credentials of GTI Securities Limited’s leadership.',
  url: 'https://securities.gti.com.ng/board-of-directors/',
},
  {
    name: 'Bizzjump',
    cover: 'bizzjump-cover.jpg',
    color: '#947344',
    year: 2024,
    category: 'BUSINESS & TECHNOLOGY',
    overview:
      'A business-and-technology project focused on presenting a digital service or business offering online.',
    stack: ['Web development', 'Specific frameworks and APIs to be confirmed'],
    features: ['Business presentation', 'Service information', 'Digital interface'],
    architecture:
      'A business-focused website structure. Add the confirmed frontend, backend, database and integration details.',
  },
  {
    name: 'Sakura',
    cover: 'sakura-cover.jpg',
    color: '#BB8292',
    year: 2024,
    category: 'BRAND EXPERIENCE',
    overview:
      'A brand-experience project developed around a distinct identity and digital presentation.',
    stack: ['Web development', 'Specific frameworks and APIs to be confirmed'],
    features: ['Brand presentation', 'Visual storytelling', 'Responsive layout'],
    architecture:
      'A standalone brand-focused web experience. Add the confirmed implementation and integration details.',
  },
]

const asset = (filename: string) => `/portfolio/${filename}`

type DetailTab = 'stack' | 'features' | 'architecture'

function wrapIndex(index: number) {
  return (index + projects.length) % projects.length
}

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState<DetailTab>('stack')

  const activeProject = projects[activeIndex]
  const selectedProject =
    selectedIndex === null ? null : projects[selectedIndex]

  const previous = useCallback(() => {
    setActiveIndex((current) => wrapIndex(current - 1))
  }, [])

  const next = useCallback(() => {
    setActiveIndex((current) => wrapIndex(current + 1))
  }, [])

  const openProject = useCallback((index: number) => {
    const safeIndex = wrapIndex(index)
    setActiveIndex(safeIndex)
    setSelectedIndex(safeIndex)
    setActiveTab('stack')
  }, [])

  const closeProject = useCallback(() => {
    setSelectedIndex(null)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedIndex !== null) {
        closeProject()
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()

        if (selectedIndex !== null) {
          openProject(wrapIndex(selectedIndex - 1))
        } else {
          previous()
        }
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()

        if (selectedIndex !== null) {
          openProject(wrapIndex(selectedIndex + 1))
        } else {
          next()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedIndex, closeProject, openProject, previous, next])

  const renderProjectArtwork = (
    project: Project,
    featured = false,
  ) => (
    <div
      className={`portfolio-artwork ${featured ? 'is-featured' : ''}`}
      style={{ '--project-color': project.color } as React.CSSProperties}
    >
      <img
        src={asset(featured ? project.feature || project.cover : project.cover)}
        alt={`${project.name} project artwork`}
        draggable="false"
        onError={(event) => {
          event.currentTarget.style.display = 'none'
        }}
      />

      <span className="portfolio-artwork-fallback">
        <small>PORTFOLIO VOLUME</small>
        <strong>{project.name}</strong>
        <span>{project.year} / EGBINOLA</span>
      </span>
    </div>
  )

  return (
    <main className="portfolio-archive">
      <section className="portfolio-vhs" id="archive">
        <div className="portfolio-background-glyphs" aria-hidden="true">
          <span>書</span>
          <span>庫</span>
          <span>ポ</span>
          <span>ト</span>
        </div>

        <div className="portfolio-projects-heading">
          <span>PROJECT ARCHIVE</span>
          <span>15 VOLUMES</span>
          <span>2024 — 2025</span>
        </div>

        <div className="portfolio-vhs-stage">
          <div className="portfolio-vhs-tapes">
            {Array.from({ length: projects.length }, (_, tapePosition) => {
              const offset = tapePosition - 7
              const projectIndex = wrapIndex(activeIndex + offset)
              const tapeProject = projects[projectIndex]
              const distance = Math.abs(offset)
              const scale = Math.max(0.35, 1 - distance * 0.085)

              return (
                <button
                  key={tapeProject.name}
                  className={`portfolio-vhs-tape ${
                    offset === 0 ? 'is-active' : ''
                  }`}
                  style={{
                    '--project-color': tapeProject.color,
                    transform: `translate(-50%, -50%) translateX(${offset * 78}px) scale(${scale})`,
                    zIndex: 20 - distance,
                    opacity: distance > 7 ? 0 : 1,
                  } as React.CSSProperties}
                  onClick={() => openProject(projectIndex)}
                  aria-label={`Open ${tapeProject.name} project details`}
                >
                  {renderProjectArtwork(tapeProject)}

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

            <button
              className="portfolio-vhs-feature"
              style={{
                '--project-color': activeProject.color,
              } as React.CSSProperties}
              onClick={() => openProject(activeIndex)}
              aria-label={`Open ${activeProject.name} project details`}
            >
              {renderProjectArtwork(activeProject, true)}
              <span className="portfolio-feature-open">
                OPEN PROJECT ↗
              </span>
            </button>
          </div>

          <div className="portfolio-vhs-project">
            <button
              className="portfolio-vhs-arrow"
              onClick={previous}
              aria-label="Previous project"
            >
              ←
            </button>

            <div className="portfolio-vhs-project-info">
              <h1
                key={activeProject.name}
                style={{ color: activeProject.color }}
              >
                {activeProject.name}
              </h1>

              <button
                className="portfolio-vhs-project-url"
                onClick={() => openProject(activeIndex)}
              >
                VIEW PROJECT DETAILS ↗
              </button>

              <span className="portfolio-vhs-project-divider" />

              <p>
                {activeProject.year} — {activeProject.category}
              </p>
            </div>

            <button
              className="portfolio-vhs-arrow"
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

            <div
              className="portfolio-timeline-track"
              style={{
                '--project-color': activeProject.color,
              } as React.CSSProperties}
            >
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
                  setActiveIndex(Number(event.target.value))
                }
                aria-label="Choose a project on the timeline"
              />

              <span
                className="portfolio-timeline-marker"
                style={{
                  left: `${(activeIndex / (projects.length - 1)) * 100}%`,
                  background: activeProject.color,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {selectedProject && selectedIndex !== null && (
        <section
          className="portfolio-detail-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.name} project details`}
          style={{
            '--project-color': selectedProject.color,
          } as React.CSSProperties}
        >
          <div className="portfolio-detail-panel">
            <div className="portfolio-detail-topbar">
              <span>
                PROJECT ARCHIVE / VOLUME {String(selectedIndex + 1).padStart(2, '0')}
              </span>

              <button onClick={closeProject}>
                CLOSE ×
              </button>
            </div>

            <div className="portfolio-detail-heading">
              <div>
                <p>
                  VOLUME {String(selectedIndex + 1).padStart(2, '0')} / 15
                </p>

                <h2>{selectedProject.name}</h2>

                <span>
                  {selectedProject.year} — {selectedProject.category}
                </span>
              </div>

              <div className="portfolio-detail-artwork">
                {renderProjectArtwork(selectedProject, true)}
              </div>
            </div>

            <p className="portfolio-detail-overview">
              {selectedProject.overview}
            </p>

            <div className="portfolio-detail-tabs" role="tablist">
              <button
                className={activeTab === 'stack' ? 'is-active' : ''}
                onClick={() => setActiveTab('stack')}
                role="tab"
                aria-selected={activeTab === 'stack'}
              >
                STACK & APIS
              </button>

              <button
                className={activeTab === 'features' ? 'is-active' : ''}
                onClick={() => setActiveTab('features')}
                role="tab"
                aria-selected={activeTab === 'features'}
              >
                KEY FEATURES
              </button>

              <button
                className={activeTab === 'architecture' ? 'is-active' : ''}
                onClick={() => setActiveTab('architecture')}
                role="tab"
                aria-selected={activeTab === 'architecture'}
              >
                ARCHITECTURE
              </button>
            </div>

            <div className="portfolio-detail-tab-content" role="tabpanel">
              {activeTab === 'stack' && (
                <ul>
                  {selectedProject.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              {activeTab === 'features' && (
                <ul>
                  {selectedProject.features.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              {activeTab === 'architecture' && (
                <p>{selectedProject.architecture}</p>
              )}
            </div>

            <div className="portfolio-detail-actions">
              {selectedProject.url ? (
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-visit-link"
                >
                  VISIT LIVE SITE ↗
                </a>
              ) : (
                <span className="portfolio-no-live-link">
                  LIVE SITE LINK NOT ADDED
                </span>
              )}
            </div>

            <div className="portfolio-detail-navigation">
              <button
                onClick={() => openProject(wrapIndex(selectedIndex - 1))}
              >
                ← PREV PROJECT
              </button>

              <span>
                {String(selectedIndex + 1).padStart(2, '0')} / 15
              </span>

              <button
                onClick={() => openProject(wrapIndex(selectedIndex + 1))}
              >
                NEXT PROJECT →
              </button>
            </div>

            <p className="portfolio-detail-credit">
              Designed and engineered by Prof Adefila.
            </p>
          </div>
        </section>
      )}
    </main>
  )
}
