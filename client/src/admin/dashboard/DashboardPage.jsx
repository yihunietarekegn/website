import { useEffect, useState } from 'react'
import { ArrowRight, ClipboardList, MessageSquareText, RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getDashboardSummary } from '../admin.api'

function formatDate(value) {
  return value ? new Date(value).toLocaleDateString() : '—'
}

export function DashboardPage() {
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  async function loadDashboard() {
    setLoading(true)
    setErrorMessage('')
    try {
      setDashboard(await getDashboardSummary())
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Dashboard could not be loaded.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  const summary = dashboard?.summary
  const metrics = [
    { label: 'Total orders', value: summary?.totalOrders, icon: ClipboardList, detail: summary ? `${summary.newOrders} new` : '' },
    { label: 'Open orders', value: summary?.openOrders, icon: ClipboardList, detail: 'New or under review' },
    { label: 'Contact inquiries', value: summary?.totalInquiries, icon: MessageSquareText, detail: summary ? `${summary.newInquiries} new` : '' },
  ]

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-[#2d6a4f]">Overview</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">Dashboard</h1>
          <p className="mt-2 text-sm text-slate-500">A quick view of incoming orders and messages.</p>
        </div>
        <button
          type="button"
          onClick={loadDashboard}
          disabled={loading}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60 sm:self-auto"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      {errorMessage && (
        <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {errorMessage}
        </div>
      )}

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map(({ label, value, icon: Icon, detail }) => (
          <article key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <p className="text-sm font-medium text-slate-500">{label}</p>
              <span className="grid size-9 place-items-center rounded-lg bg-[#edf5ee] text-[#1e5631]">
                <Icon size={18} />
              </span>
            </div>
            <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
              {loading || value === undefined ? '—' : value}
            </p>
            <p className="mt-1 text-xs text-slate-500">{detail}</p>
          </article>
        ))}
      </div>

      <div className="mt-8 grid gap-5 xl:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="font-semibold text-slate-900">Recent order requests</h2>
              <p className="mt-1 text-xs text-slate-500">Latest submissions from buyers</p>
            </div>
            <Link to="/admin/orders" className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e5631] hover:text-[#2d6a4f]">
              View all <ArrowRight size={15} />
            </Link>
          </div>
          {loading ? (
            <p className="p-5 text-sm text-slate-500">Loading orders…</p>
          ) : dashboard?.recentOrders?.length ? (
            <ul className="divide-y divide-slate-100">
              {dashboard.recentOrders.map((order) => (
                <li key={order._id} className="flex items-center justify-between gap-4 px-5 py-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">{order.organizationName}</p>
                    <p className="mt-1 truncate text-xs text-slate-500">{order.category} · {order.contactPersonName}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-xs font-medium capitalize text-slate-700">{order.status}</p>
                    <p className="mt-1 text-xs text-slate-400">{formatDate(order.createdAt)}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-5 text-sm text-slate-500">No order requests yet.</p>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="font-semibold text-slate-900">Recent contact inquiries</h2>
              <p className="mt-1 text-xs text-slate-500">Latest messages from the website</p>
            </div>
            <Link to="/admin/inquiries" className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e5631] hover:text-[#2d6a4f]">
              View all <ArrowRight size={15} />
            </Link>
          </div>
          {loading ? (
            <p className="p-5 text-sm text-slate-500">Loading inquiries…</p>
          ) : dashboard?.recentInquiries?.length ? (
            <ul className="divide-y divide-slate-100">
              {dashboard.recentInquiries.map((inquiry) => (
                <li key={inquiry._id} className="flex items-center justify-between gap-4 px-5 py-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">{inquiry.name}</p>
                    <p className="mt-1 truncate text-xs text-slate-500">{inquiry.subject || inquiry.emailAddress}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-xs font-medium capitalize text-slate-700">{inquiry.status.replace('_', ' ')}</p>
                    <p className="mt-1 text-xs text-slate-400">{formatDate(inquiry.createdAt)}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-5 text-sm text-slate-500">No contact inquiries yet.</p>
          )}
        </section>
      </div>
    </div>
  )
}