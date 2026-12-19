import { ArrowUpRight, Check, Compass, Eye, Handshake, ShieldCheck, Target } from 'lucide-react'

const values = ['Integrity', 'Reliability', 'Quality compliance', 'Partnership', 'Efficiency']

export function AboutPage() {
  return (
    <>
      <section className="bg-[#f5f8f4] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2d6a4f]">About Kasha Forest</p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Bridging supply and demand with dependable trade.
            </h1>
            <p className="max-w-xl text-base leading-8 text-slate-600">
              Based in Addisugebeya, Addis Ababa, we connect organizations to
              agricultural commodities and industrial plant solutions through
              efficient import and export operations.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="relative min-h-[360px] overflow-hidden rounded-2xl bg-[#163723]">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85"
              alt="Agricultural landscape"
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102219]/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-7 text-white sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Kasha Forest General Trading P.L.C.</p>
              <p className="mt-2 text-xl font-medium">Rooted in Ethiopia. Connected to opportunity.</p>
            </div>
          </div>
          <div className="self-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2d6a4f]">Who we are</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
              A procurement partner you can count on
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              Kasha Forest General Trading P.L.C. is a general trading company
              dedicated to bridging supply and demand. We focus on two core pillars:
              agricultural commodities and industrial plant solutions.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-600">
              By combining strong supplier networks with transparent business
              practices, we serve government bodies, private businesses, wholesalers,
              and non-governmental organizations. Our aim is to make sourcing clear,
              timely, and dependable.
            </p>
            <a href="mailto:kashatrading@gmail.com?subject=Business%20Inquiry" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#1e5631] hover:text-[#2d6a4f]">
              Talk to our team <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f8f4] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2d6a4f]">Our direction</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
              Guided by purpose. Focused on lasting partnerships.
            </h2>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9">
              <span className="grid size-11 place-items-center rounded-xl bg-[#edf5ee] text-[#1e5631]"><Target size={21} /></span>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">Our mission</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                To provide reliable, high-quality agricultural products and industrial
                plant supplies through transparent, timely, and scalable import and
                export services.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9">
              <span className="grid size-11 place-items-center rounded-xl bg-[#edf5ee] text-[#1e5631]"><Eye size={21} /></span>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">Our vision</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                To become a leading and trusted general trading partner in Ethiopia
                and the wider region, recognized for supply chain excellence and
                long-term institutional partnerships.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2d6a4f]">What we stand for</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">Values in every partnership</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Strong working relationships grow from doing business with clarity,
              care, and consistency.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {values.map((value, index) => {
              const Icon = [ShieldCheck, Check, Compass, Handshake, Target][index]
              return (
                <div key={value} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <span className="grid size-9 place-items-center rounded-lg bg-[#edf5ee] text-[#1e5631]"><Icon size={18} /></span>
                  <span className="text-sm font-semibold text-slate-800">{value}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
