import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-cacao-800/20 bg-cacao-900/10 px-6 py-12 dark:bg-cacao-950/50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <div className="text-lg font-semibold">
            Cacao<span className="text-amber-gold">AI</span>
          </div>
          <p className="mt-1 text-sm text-cacao-700 dark:text-cream/50">
            Smart Agriculture Capstone Project — Computer Engineering Research
          </p>
        </div>
        <div className="flex gap-6 text-sm">
          <a href="#overview" className="text-cacao-700 transition hover:text-amber-gold dark:text-cream/60">Overview</a>
          <a href="#technology" className="text-cacao-700 transition hover:text-amber-gold dark:text-cream/60">Technology</a>
          <Link to="/dashboard" className="text-cacao-700 transition hover:text-amber-gold dark:text-cream/60">Dashboard</Link>
        </div>
        <p className="text-xs text-cacao-700 dark:text-cream/40">
          &copy; 2026 CacaoAI. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
