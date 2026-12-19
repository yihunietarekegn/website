import { useState } from 'react'
import { ArrowLeft, Eye, EyeOff, Leaf, LockKeyhole, ShieldCheck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { loginAdmin } from '../auth.api'

export function AdminLoginPage() {
  const navigate = useNavigate()
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    setSubmitting(true)

    const formData = new FormData(event.currentTarget)
    const credentials = Object.fromEntries(formData.entries())
    try {
      await loginAdmin(credentials)
      navigate('/admin', { replace: true })
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to sign in. Please try again.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f8f4] lg:grid lg:grid-cols-[1fr_1fr]">
      <section className="relative hidden overflow-hidden bg-[#173b28] px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -right-36 -top-32 size-[520px] rounded-full border border-white/10" />
        <div className="absolute -right-20 -top-16 size-[380px] rounded-full border border-white/10" />
        <div className="absolute -bottom-48 -left-36 size-[520px] rounded-full border border-white/10" />
        <Link to="/" className="relative inline-flex w-fit items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-white/10">
            <Leaf size={22} />
          </span>
          <span>
            <span className="block font-semibold">Kasha Forest</span>
            <span className="mt-0.5 block text-xs text-white/60">General Trading P.L.C.</span>
          </span>
        </Link>

        <div className="relative max-w-xl py-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/75">
            <ShieldCheck size={15} /> Administration portal
          </span>
          <h1 className="mt-7 text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
            Welcome back to your workspace.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/70">
            Sign in to review order requests and manage contact inquiries for Kasha
            Forest General Trading.
          </p>
        </div>

        <p className="relative text-xs text-white/45">
          © 2026 Kasha Forest General Trading P.L.C.
        </p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-9 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#1e5631] lg:hidden">
            <ArrowLeft size={16} /> Back to website
          </Link>

          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="grid size-10 place-items-center rounded-xl bg-[#1e5631] text-white">
              <Leaf size={20} />
            </span>
            <span>
              <span className="block text-sm font-bold text-slate-900">Kasha Forest</span>
              <span className="text-xs text-slate-500">General Trading P.L.C.</span>
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="grid size-12 place-items-center rounded-xl bg-[#edf5ee] text-[#1e5631]">
              <LockKeyhole size={22} />
            </div>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">
              Admin portal
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              Sign in to your account
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Enter your administrator credentials to continue.
            </p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="admin-email" className="mb-2 block text-sm font-medium text-slate-700">
                  Email address
                </label>
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  placeholder="name@company.com"
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label htmlFor="admin-password" className="block text-sm font-medium text-slate-700">
                    Password
                  </label>
                  <a
                    href="mailto:kashatrading@gmail.com?subject=Admin%20Password%20Assistance"
                    className="text-xs font-semibold text-[#1e5631] hover:text-[#2d6a4f]"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <input
                    id="admin-password"
                    name="password"
                    type={passwordVisible ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10"
                  />
                  <button
                    type="button"
                    onClick={() => setPasswordVisible(!passwordVisible)}
                    aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 grid w-11 place-items-center text-slate-400 transition hover:text-slate-700"
                  >
                    {passwordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {errorMessage && (
                <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm leading-6 text-red-800">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center rounded-lg bg-[#1e5631] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#174427] focus:outline-none focus:ring-4 focus:ring-[#2d6a4f]/20 disabled:cursor-wait disabled:opacity-70"
              >
                {submitting ? 'Signing in…' : 'Sign in'}
              </button>
            </form>

            <div className="mt-7 border-t border-slate-100 pt-5 text-center">
              <Link to="/" className="text-sm font-medium text-slate-500 transition hover:text-[#1e5631]">
                Return to Kasha Forest website
              </Link>
            </div>
          </div>
          <p className="mt-5 text-center text-xs text-slate-400">
            Authorized personnel only.
          </p>
        </div>
      </section>
    </main>
  )
}