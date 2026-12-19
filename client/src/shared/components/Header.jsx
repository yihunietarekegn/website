import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors hover:text-[#1e5631] ${
    isActive ? 'text-[#1e5631]' : 'text-slate-600'
  }`

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-3"
          aria-label="Kasha Forest home"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-[#1e5631] text-lg font-bold text-white">
            K
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-slate-900 sm:text-base">
              Kasha Forest
            </span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              General Trading P.L.C.
            </span>
          </span>
        </Link>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>
          <a href="/#products" className={navLinkClass({ isActive: false })}>
            Products &amp; Services
          </a>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
          <Link
            to="/order"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1e5631] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#174427]"
          >
            Order Products <ArrowUpRight size={16} />
          </Link>
        </nav>
      </div>

      {menuOpen && (
        <nav
          className="absolute inset-x-0 top-full border-b border-slate-200 bg-white px-5 py-5 shadow-lg md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-5">
            <NavLink to="/" end onClick={closeMenu} className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" onClick={closeMenu} className={navLinkClass}>
              About Us
            </NavLink>
            <a href="/#products" onClick={closeMenu} className={navLinkClass({ isActive: false })}>
              Products &amp; Services
            </a>
            <NavLink to="/contact" onClick={closeMenu} className={navLinkClass}>
              Contact
            </NavLink>
            <Link
              to="/order"
              onClick={closeMenu}
              className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#1e5631] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Order Products <ArrowUpRight size={16} />
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
