import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="bg-[#14251b] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_0.8fr_1fr] md:gap-16 md:py-16">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-[#2d6a4f] text-lg font-bold">
              K
            </span>
            <span>
              <span className="block font-bold">Kasha Forest</span>
              <span className="text-xs text-white/60">General Trading P.L.C.</span>
            </span>
          </Link>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/65">
            A reliable import and export partner, connecting buyers with agricultural
            products and industrial plant solutions in Ethiopia and beyond.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm text-white/65">
            <li><Link className="transition hover:text-white" to="/">Home</Link></li>
            <li><Link className="transition hover:text-white" to="/about">About Us</Link></li>
            <li><a className="transition hover:text-white" href="/#products">Products &amp; Services</a></li>
            <li><Link className="transition hover:text-white" to="/contact">Contact Us</Link></li>
            <li>
              <Link className="inline-flex items-center gap-1 transition hover:text-white" to="/order">
                Order Products <ArrowUpRight size={14} />
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Get in touch</h2>
          <ul className="mt-5 space-y-4 text-sm text-white/65">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 shrink-0 text-[#8ec49e]" size={17} />
              <span>Addisugebeya, Addis Ababa, Ethiopia</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="shrink-0 text-[#8ec49e]" size={17} />
              <a className="transition hover:text-white" href="mailto:kashatrading@gmail.com">
                kashatrading@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-white/50 sm:px-8 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Kasha Forest General Trading P.L.C. All rights reserved.</p>
          <p>Import &amp; export solutions from Addis Ababa, Ethiopia.</p>
        </div>
      </div>
    </footer>
  )
}
