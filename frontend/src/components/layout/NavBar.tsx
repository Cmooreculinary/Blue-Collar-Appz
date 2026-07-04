import { Link, NavLink } from 'react-router-dom'
import Logo from '../icons/Logo'

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/trench', label: 'The Trench' },
  { to: '/founder', label: 'Founder' },
  { to: '/engine', label: 'The Engine' },
]

export default function NavBar() {
  return (
    <header className="hidden md:flex sticky top-0 z-40 items-center justify-between px-8 h-16 bg-s1/95 backdrop-blur-sm hairline-b">
      <Link to="/" className="flex items-center gap-3 group" aria-label="Blue Collar Apps Co. — Home">
        <Logo size={32} />
        <span className="font-display text-xl tracking-widest text-cream group-hover:text-orange transition-colors">
          BCA
        </span>
        <span className="hidden lg:block text-muted text-xs tracking-label uppercase border-l border-s3 pl-3">
          Blue Collar Apps Co.
        </span>
      </Link>

      <nav className="flex items-center gap-1" aria-label="Main navigation">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `px-4 py-2 text-sm tracking-label uppercase transition-colors rounded ${
                isActive
                  ? 'text-orange'
                  : 'text-muted hover:text-cream'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <Link
        to="/get-in"
        className="px-4 py-2 text-sm font-medium tracking-label uppercase bg-orange text-obsidian rounded hover:bg-orange/90 transition-colors"
      >
        Get In
      </Link>
    </header>
  )
}
