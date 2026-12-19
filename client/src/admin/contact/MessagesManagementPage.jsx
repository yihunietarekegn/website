import { useEffect, useMemo, useState } from 'react'
import { RefreshCw, RotateCw } from 'lucide-react'
import {
  getContactInquiries,
  resendInquiryEmail,
  setInquiryStatus,
} from '../admin.api'

const inquiryStatuses = [
  { value: 'new', label: 'New' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'resolved', label: 'Resolved' },
]

function formatDate(value) {
  return value
    ? new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
    : '—'
}

export function MessagesManagementPage() {
  const [inquiries, setInquiries] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [notice, setNotice] = useState('')

  async function loadInquiries() {
    setLoading(true)
    setErrorMessage('')
    try {
      setInquiries(await getContactInquiries())
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Contact inquiries could not be loaded.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadInquiries()
  }, [])

  const filteredInquiries = useMemo(() => {
    const search = query.trim().toLowerCase()
    if (!search) return inquiries
    return inquiries.filter((inquiry) =>
      [
        inquiry.name,
        inquiry.organization,
        inquiry.emailAddress,
        inquiry.subject,
        inquiry.message,
      ].some((value) => value?.toLowerCase().includes(search)),
    )
  }, [inquiries, query])

  async function handleStatusChange(inquiry, status) {
    setBusyId(inquiry._id)
    setErrorMessage('')
    setNotice('')
    try {
      const updatedInquiry = await setInquiryStatus(inquiry._id, status)
      setInquiries((current) => current.map((item) => item._id === inquiry._id ? updatedInquiry : item))
      setNotice('Inquiry status updated.')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Inquiry status could not be updated.')
    } finally {
      setBusyId('')
    }
  }

  async function handleResend(inquiry) {
    setBusyId(inquiry._id)
    setErrorMessage('')
    setNotice('')
    try {
      const updatedInquiry = await resendInquiryEmail(inquiry._id)
      setInquiries((current) => current.map((item) => item._id === inquiry._id ? updatedInquiry : item))
      setNotice('Inquiry notification email sent.')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Inquiry email could not be sent.')
    } finally {
      setBusyId('')
    }
  }

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-[#2d6a4f]">Administration</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">Contact inquiries</h1>
          <p className="mt-2 text-sm text-slate-500">Read incoming messages and track follow-up.</p>
        </div>
        <button
          type="button"
          onClick={loadInquiries}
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
        <label htmlFor="inquiry-search" className="sr-only">Search contact inquiries</label>
        <input
          id="inquiry-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search name, organization, email, or message"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10 sm:max-w-md"
        />
        <p className="text-sm text-slate-500">{filteredInquiries.length} message{filteredInquiries.length === 1 ? '' : 's'}</p>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {loading ? (
          <p className="p-6 text-sm text-slate-500">Loading contact inquiries…</p>
        ) : filteredInquiries.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">
            {inquiries.length ? 'No inquiries match your search.' : 'No contact inquiries have been submitted yet.'}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Sender</th>
                  <th className="px-5 py-3 font-semibold">Message</th>
                  <th className="px-5 py-3 font-semibold">Received</th>
                  <th className="px-5 py-3 font-semibold">Notification</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredInquiries.map((inquiry) => (
                  <tr key={inquiry._id} className="align-top">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">{inquiry.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{inquiry.organization || 'Organization not provided'}</p>
                      <a className="mt-1 block w-fit text-xs text-[#1e5631] hover:underline" href={`mailto:${inquiry.emailAddress}`}>
                        {inquiry.emailAddress}
                      </a>
                    </td>
                    <td className="max-w-[360px] px-5 py-4">
                      <p className="font-medium text-slate-800">{inquiry.subject || 'No subject'}</p>
                      <details className="mt-2">
                        <summary className="cursor-pointer text-xs font-semibold text-[#1e5631]">
                          Read message
                        </summary>
                        <p className="mt-2 whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-700">
                          {inquiry.message}
                        </p>
                      </details>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                      {formatDate(inquiry.createdAt)}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        inquiry.notificationStatus === 'sent'
                          ? 'bg-emerald-50 text-emerald-700'
                          : inquiry.notificationStatus === 'failed'
                            ? 'bg-red-50 text-red-700'
                            : 'bg-amber-50 text-amber-700'
                      }`}>
                        {inquiry.notificationStatus || 'pending'}
                      </span>
                      {inquiry.notificationStatus !== 'sent' && (
                        <button
                          type="button"
                          disabled={busyId === inquiry._id}
                          onClick={() => handleResend(inquiry)}
                          className="mt-2 flex items-center gap-1 text-xs font-semibold text-[#1e5631] hover:underline disabled:opacity-50"
                        >
                          <RotateCw size={13} /> Retry email
                        </button>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <label className="sr-only" htmlFor={`inquiry-status-${inquiry._id}`}>
                        Status for {inquiry.name}
                      </label>
                      <select
                        id={`inquiry-status-${inquiry._id}`}
                        value={inquiry.status}
                        disabled={busyId === inquiry._id}
                        onChange={(event) => handleStatusChange(inquiry, event.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 outline-none focus:border-[#2d6a4f] disabled:opacity-50"
                      >
                        {inquiryStatuses.map((status) => (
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