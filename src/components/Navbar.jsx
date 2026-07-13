import { Link } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme.jsx'
import { MoonIcon, SunIcon } from './Icons.jsx'

const links = [
  { href: '#overview', label: 'Overview' },
  { href: '#technology', label: 'Technology' },
  { href: '#about', label: 'About' },
]

export default function Navbar() {
  const { dark, toggle } = useTheme()

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-gold/20 text-amber-gold">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <ellipse cx="12" cy="14" rx="6" ry="8" opacity="0.8" />
              <ellipse cx="12" cy="12" rx="4" ry="6" />
            </svg>
          </div>
          <span className="text-lg font-semibold tracking-tight">
            Cacao<span className="text-amber-gold">AI</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-cacao-700 transition hover:text-amber-gold dark:text-cream/70 dark:hover:text-amber-gold">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className="rounded-lg p-2 transition hover:bg-cacao-900/10 dark:hover:bg-white/10"
            aria-label="Toggle theme"
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
          <Link
            to="/dashboard"
            className="rounded-lg bg-amber-gold px-4 py-2 text-sm font-semibold text-cacao-950 transition hover:bg-amber-light"
          >
            View Dashboard
          </Link>
        </div>
      </div>
    </nav>
  )
}
