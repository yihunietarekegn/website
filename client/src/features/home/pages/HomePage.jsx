import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Globe2,
  Handshake,
  Leaf,
  MapPin,
  PackageCheck,
  Sprout,
  Truck,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const strengths = [
  { icon: Globe2, title: 'Import & export expertise', text: 'Connecting trusted suppliers with local and international buyers.' },
  { icon: PackageCheck, title: 'Bulk & institutional supply', text: 'Sourcing support for organizations with substantial needs.' },
  { icon: BadgeCheck, title: 'Quality-minded sourcing', text: 'Clear communication and careful attention to product requirements.' },
  { icon: MapPin, title: 'Locally based in Addis Ababa', text: 'A dependable local point of contact in Addisugebeya.' },
]

export function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#f5f8f4]">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2200&q=85"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102219]/90 via-[#102219]/75 to-[#102219]/25" />
        </div>
        <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div className="max-w-3xl text-white">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur">
              <span className="size-2 rounded-full bg-[#9bd39e]" />
              Sourcing with trust. Supplying with purpose.
            </p>
            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Trusted import &amp; export partner for{' '}
              <span className="text-[#b9dfb5]">agriculture</span> and industry.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              Reliable bulk sourcing and trade solutions across Ethiopia and
              international markets for government, private sector, wholesale, and NGO
              partners.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/order"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2d6a4f] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#3b805e]"
              >
                Order Products <ArrowUpRight size={17} />
              </Link>
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                View Products &amp; Services <ArrowDown size={16} />
              </a>
            </div>
            <div className="mt-12 flex items-center gap-3 text-sm text-white/70">
              <MapPin size={17} />
              <span>Addisugebeya, Addis Ababa, Ethiopia</span>
            </div>
          </div>

          <div className="hidden justify-end lg:flex">
            <div className="max-w-sm rounded-2xl border border-white/20 bg-white/10 p-7 text-white shadow-2xl backdrop-blur-md">
              <div className="grid size-12 place-items-center rounded-xl bg-[#b9dfb5]/15 text-[#c8e8c3]">
                <Handshake size={24} />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                Your procurement partner
              </p>
              <p className="mt-3 text-2xl font-medium leading-snug">
                Built around dependable supply and long-term partnerships.
              </p>
              <div className="mt-7 border-t border-white/20 pt-5 text-sm text-white/70">
                Agriculture <span className="px-2 text-[#b9dfb5]">/</span> Industrial
                plant solutions
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#edf5ee] text-[#1e5631]">
                <Icon size={21} />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2d6a4f]">
                What we do
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Trade solutions built around your needs
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
              From agricultural commodities to industrial plant inputs, we help
              organizations source the products and supplies their operations rely on.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="group relative min-h-[330px] overflow-hidden rounded-2xl bg-[#163723] p-8 text-white sm:p-10">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
                alt="Green agricultural fields"
                className="absolute inset-0 size-full object-cover opacity-30 transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#163723]/95 via-[#163723]/65 to-transparent" />
              <div className="relative flex h-full min-h-[250px] flex-col items-start">
                <span className="grid size-12 place-items-center rounded-xl bg-white/15">
                  <Sprout size={24} />
                </span>
                <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-[#c5e1c2]">
                  Division 01
                </p>
                <h3 className="mt-2 text-2xl font-semibold">Agricultural Products</h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-white/80">
                  Import and export sourcing for quality agricultural commodities,
                  domestic bulk distribution, and international markets.
                </p>
                <Link to="/order?category=Agricultural%20Products" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold hover:text-[#c5e1c2]">
                  Discuss your requirements <ArrowRight size={16} />
                </Link>
              </div>
            </article>

            <article className="group relative min-h-[330px] overflow-hidden rounded-2xl bg-[#293847] p-8 text-white sm:p-10">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
                alt="Industrial engineer at work"
                className="absolute inset-0 size-full object-cover opacity-25 transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#172633]/95 via-[#172633]/65 to-transparent" />
              <div className="relative flex h-full min-h-[250px] flex-col items-start">
                <span className="grid size-12 place-items-center rounded-xl bg-white/15">
                  <Truck size={24} />
                </span>
                <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-[#c5e1c2]">
                  Division 02
                </p>
                <h3 className="mt-2 text-2xl font-semibold">Industrial Plant &amp; Solutions</h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-white/80">
                  Machinery, spare parts, and operational inputs for factories,
                  commercial projects, and institutional facilities.
                </p>
                <Link to="/order?category=Industrial%20Plant" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold hover:text-[#c5e1c2]">
                  Discuss your requirements <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f8f4] px-5 py-16 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-[#1e5631] shadow-sm">
              <Leaf size={22} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">
                Who we serve
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                A partner for organizations that keep things moving.
              </h2>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Government', 'Private companies', 'Wholesalers', 'NGOs'].map((audience) => (
              <span key={audience} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                {audience}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 rounded-2xl bg-[#1e5631] px-7 py-9 text-white sm:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/65">
              Let’s work together
            </p>
            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
              Ready to place an order or request a quote?
            </h2>
            <p className="mt-3 text-sm text-white/75">
              Tell us what you need and our team will be in touch.
            </p>
          </div>
          <Link
            to="/order"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#1e5631] transition hover:bg-[#edf5ee]"
          >
            Start an Order <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  )
}
