import { useEffect, useState } from 'react'
import {
  ClipboardList,
  LayoutDashboard,
  Leaf,
  LogOut,
  MessageSquareText,
} from 'lucide-react'
import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { getAdminSession, logoutAdmin } from '../features/auth/auth.api'

const navigation = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/orders', label: 'Order requests', icon: ClipboardList },
  { to: '/admin/inquiries', label: 'Contact inquiries', icon: MessageSquareText },
]

function navItemClass({ isActive }) {
  return `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
    isActive
      ? 'bg-[#eaf2eb] text-[#1e5631]'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  }`
}

export function AdminLayout() {
  const navigate = useNavigate()
  const [session, setSession] = useState({ loading: true, admin: null, error: null })
  const [logoutError, setLogoutError] = useState('')

  async function checkSession() {
    setSession({ loading: true, admin: null, error: null })
    try {
      const result = await getAdminSession()
      setSession({ loading: false, admin: result.admin, error: null })
    } catch (error) {
      setSession({
        loading: false,
        admin: null,
        error: error instanceof Error ? error : new Error('Unable to verify admin session.'),
      })
    }
  }

  useEffect(() => {
    checkSession()
  }, [])

  async function handleLogout() {
    setLogoutError('')
    try {
      await logoutAdmin()
      navigate('/admin/login', { replace: true })
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : 'Unable to sign out.')
    }
  }

  if (session.loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50 text-sm text-slate-500">
        Checking administrator session…
      </div>
    )
  }

  if (session.error?.status === 401) {
    return <Navigate to="/admin/login" replace />
  }

  if (session.error) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50 px-5">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm">
          <p role="alert" className="text-sm leading-6 text-red-700">{session.error.message}</p>
          <button
            type="button"
            onClick={checkSession}
            className="mt-5 rounded-lg bg-[#1e5631] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#174427]"
          >
            Try again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white px-5 py-6 lg:flex lg:flex-col">
        <Link to="/" className="flex items-center gap-3 px-2">
          <span className="grid size-10 place-items-center rounded-xl bg-[#1e5631] text-white">
            <Leaf size={21} />
          </span>
          <span>
            <span className="block text-sm font-bold text-slate-900">Kasha Forest</span>
            <span className="text-xs text-slate-500">Admin workspace</span>
          </span>
        </Link>
        <nav className="mt-10 space-y-1" aria-label="Admin navigation">
          {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={navItemClass}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto border-t border-slate-100 pt-5">
          <Link to="/" className="text-sm font-medium text-slate-500 transition hover:text-[#1e5631]">
            View public website
          </Link>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex min-h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-7">
            <div className="flex items-center gap-3 lg:hidden">
              <span className="grid size-9 place-items-center rounded-lg bg-[#1e5631] text-white">
                <Leaf size={19} />
              </span>
              <span className="text-sm font-bold text-slate-900">Kasha Forest Admin</span>
            </div>
            <p className="hidden text-sm font-medium text-slate-700 lg:block">
              Administration workspace
            </p>
            <div className="ml-auto flex items-center gap-3">
              <span className="hidden text-sm text-slate-600 sm:inline">{session.admin.email}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <LogOut size={16} /> Sign out
              </button>
            </div>
          </div>
          <nav className="flex gap-2 overflow-x-auto border-t border-slate-100 px-4 py-2 lg:hidden" aria-label="Admin navigation">
            {navigation.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={navItemClass}>
                <Icon size={17} /> <span className="whitespace-nowrap">{label}</span>
              </NavLink>
            ))}
          </nav>
        </header>

        {logoutError && (
          <p role="alert" className="mx-auto mt-4 max-w-[1440px] px-4 text-sm text-red-700 sm:px-7">
            {logoutError}
          </p>
        )}
        <main className="mx-auto max-w-[1440px] px-4 py-7 sm:px-7 sm:py-9">
          <Outlet context={{ admin: session.admin }} />
        </main>
      </div>
    </div>
  )
}
