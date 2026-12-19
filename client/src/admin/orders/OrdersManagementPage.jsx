import { useEffect, useMemo, useState } from 'react'
import { RefreshCw, RotateCw } from 'lucide-react'
import {
  getOrderRequests,
  resendOrderEmail,
  setOrderStatus,
} from '../admin.api'

const orderStatuses = [
  { value: 'new', label: 'New' },
  { value: 'reviewing', label: 'Reviewing' },
  { value: 'responded', label: 'Responded' },
  { value: 'closed', label: 'Closed' },
]

function formatDate(value) {
  return value
    ? new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
    : '—'
}

export function OrdersManagementPage() {
  const [orders, setOrders] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [notice, setNotice] = useState('')

  async function loadOrders() {
    setLoading(true)
    setErrorMessage('')
    try {
      setOrders(await getOrderRequests())
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Order requests could not be loaded.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadOrders()
  }, [])

  const filteredOrders = useMemo(() => {
    const search = query.trim().toLowerCase()
    if (!search) return orders
    return orders.filter((order) =>
      [
        order.organizationName,
        order.contactPersonName,
        order.emailAddress,
        order.category,
        order.productsAndQuantity,
      ].some((value) => value?.toLowerCase().includes(search)),
    )
  }, [orders, query])

  async function handleStatusChange(order, status) {
    setBusyId(order._id)
    setErrorMessage('')
    setNotice('')
    try {
      const updatedOrder = await setOrderStatus(order._id, status)
      setOrders((current) => current.map((item) => item._id === order._id ? updatedOrder : item))
      setNotice('Order status updated.')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Order status could not be updated.')
    } finally {
      setBusyId('')
    }
  }

  async function handleResend(order) {
    setBusyId(order._id)
    setErrorMessage('')
    setNotice('')
    try {
      const updatedOrder = await resendOrderEmail(order._id)
      setOrders((current) => current.map((item) => item._id === order._id ? updatedOrder : item))
      setNotice('Order notification email sent.')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Order email could not be sent.')
    } finally {
      setBusyId('')
    }
  }

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-[#2d6a4f]">Administration</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">Order requests</h1>
          <p className="mt-2 text-sm text-slate-500">Review buyer requests and track follow-up.</p>
        </div>
        <button
          type="button"
          onClick={loadOrders}
          disabled={loading}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60 sm:self-auto"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      {errorMessage && (
        <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {errorMessage}
        </p>
      )}
      {notice && (
        <p role="status" className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {notice}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <label htmlFor="order-search" className="sr-only">Search order requests</label>
        <input
          id="order-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search organization, contact, category, or product"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10 sm:max-w-md"
        />
        <p className="text-sm text-slate-500">{filteredOrders.length} request{filteredOrders.length === 1 ? '' : 's'}</p>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {loading ? (
          <p className="p-6 text-sm text-slate-500">Loading order requests…</p>
        ) : filteredOrders.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">
            {orders.length ? 'No requests match your search.' : 'No order requests have been submitted yet.'}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Buyer / request</th>
                  <th className="px-5 py-3 font-semibold">Delivery</th>
                  <th className="px-5 py-3 font-semibold">Received</th>
                  <th className="px-5 py-3 font-semibold">Notification</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => (
                  <tr key={order._id} className="align-top">
                    <td className="max-w-[360px] px-5 py-4">
                      <p className="font-semibold text-slate-900">{order.organizationName}</p>
                      <p className="mt-1 text-xs text-slate-500">{order.contactPersonName} · {order.organizationType || 'Organization type not provided'}</p>
                      <a className="mt-1 block w-fit text-xs text-[#1e5631] hover:underline" href={`mailto:${order.emailAddress}`}>
                        {order.emailAddress}
                      </a>
                      <p className="mt-1 text-xs text-slate-500">{order.phoneNumber}</p>
                      <details className="mt-3">
                        <summary className="cursor-pointer text-xs font-semibold text-[#1e5631]">
                          {order.category} · View requirements
                        </summary>
                        <div className="mt-2 whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-700">
                          <p className="font-semibold">Products &amp; quantity</p>
                          <p>{order.productsAndQuantity}</p>
                          <p className="mt-2 font-semibold">Additional notes</p>
                          <p>{order.additionalNotes || 'None provided'}</p>
                        </div>
                      </details>
                    </td>
                    <td className="max-w-[210px] px-5 py-4 text-slate-600">
                      {order.deliveryLocationTimeline || 'Not provided'}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        order.notificationStatus === 'sent'
                          ? 'bg-emerald-50 text-emerald-700'
                          : order.notificationStatus === 'failed'
                            ? 'bg-red-50 text-red-700'
                            : 'bg-amber-50 text-amber-700'
                      }`}>
                        {order.notificationStatus || 'pending'}
                      </span>
                      {order.notificationStatus !== 'sent' && (
                        <button
                          type="button"
                          disabled={busyId === order._id}
                          onClick={() => handleResend(order)}
                          className="mt-2 flex items-center gap-1 text-xs font-semibold text-[#1e5631] hover:underline disabled:opacity-50"
                        >
                          <RotateCw size={13} /> Retry email
                        </button>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <label className="sr-only" htmlFor={`order-status-${order._id}`}>
                        Status for {order.organizationName}
                      </label>
                      <select
                        id={`order-status-${order._id}`}
                        value={order.status}
                        disabled={busyId === order._id}
                        onChange={(event) => handleStatusChange(order, event.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 outline-none focus:border-[#2d6a4f] disabled:opacity-50"
                      >
                        {orderStatuses.map((status) => (
                          <option key={status.value} value={status.value}>{status.label}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}