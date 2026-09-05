import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { navLinks } from '../data/navigation.js'
import Disclaimer from './Disclaimer.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Logo />
              <span className="text-lg font-bold text-white">
                AutoWire<span className="text-spark-400"> Academy</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Interactive learning for automotive electrical systems and vehicle wiring.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Explore</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-400 transition-colors hover:text-spark-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Educational use</h2>
            <div className="mt-4">
              <Disclaimer />
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-500">
          AutoWire Academy — educational prototype. All diagrams are original simplified drawings created for teaching.
        </p>
      </div>
    </footer>
  )
}
