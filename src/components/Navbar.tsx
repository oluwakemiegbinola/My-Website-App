import { Link, NavLink } from 'react-router-dom'

const links = [
  { name: 'Home', path: '/' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">EGBINOLA OLUWAKEMI<span>.</span></Link>
      <nav>
        {links.map(link => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
