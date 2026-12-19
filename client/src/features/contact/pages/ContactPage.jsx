import { useState } from 'react'
import { Clock3, Mail, MapPin, MessageCircle } from 'lucide-react'
import { submitContactInquiry } from '../contact.api'

export function ContactPage() {
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  async function handleInquirySubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const inquiry = Object.fromEntries(new FormData(form).entries())
    setSubmitting(true)
    setErrorMessage('')
    setSuccessMessage('')

    try {
      const result = await submitContactInquiry(inquiry)
      setSuccessMessage(result.message)
      form.reset()
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Your message could not be submitted.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <section className="bg-[#f5f8f4] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2d6a4f]">Contact us</p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Let’s discuss what your organization needs.
            </h1>
            <p className="max-w-lg text-base leading-8 text-slate-600">
              Reach out to our team about agricultural products, industrial plant
              supplies, or a bulk order inquiry.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2d6a4f]">Get in touch</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
              We’re here to help you source with confidence.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Send us an email with your product requirements, quantities, and
              preferred timeline. We’ll be glad to hear from you.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href="mailto:kashatrading@gmail.com"
                className="flex items-start gap-4 rounded-xl border border-slate-200 p-5 transition hover:border-[#9bbca3]"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#edf5ee] text-[#1e5631]"><Mail size={20} /></span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">Email</span>
                  <span className="mt-1 block text-sm font-semibold text-slate-900">kashatrading@gmail.com</span>
                </span>
              </a>
              <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#edf5ee] text-[#1e5631]"><MapPin size={20} /></span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">Office</span>
                  <span className="mt-1 block text-sm font-semibold leading-6 text-slate-900">Addisugebeya, Addis Ababa, Ethiopia</span>
                </span>
              </div>
              <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#edf5ee] text-[#1e5631]"><Clock3 size={20} /></span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">Business hours</span>
                  <span className="mt-1 block text-sm leading-6 text-slate-700">Contact us by email for current business hours.</span>
                </span>
              </div>
            </div>

            <a
              href="mailto:kashatrading@gmail.com?subject=Business%20Inquiry"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#1e5631] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#174427]"
            >
              <MessageCircle size={17} /> Send us an email
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <iframe
              title="Map showing Addisugebeya, Addis Ababa"
              src="https://maps.google.com/maps?q=Addisugebeya%2C%20Addis%20Ababa%2C%20Ethiopia&z=14&output=embed"
              className="h-[420px] w-full border-0 sm:h-full sm:min-h-[560px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#f5f8f4] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2d6a4f]">Send an inquiry</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
              Have a question for our team?
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Leave us a message and we’ll get back to you. For product orders or
              quotations, use our dedicated order request form.
            </p>
          </div>

          <form onSubmit={handleInquirySubmit} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            {successMessage && (
              <p role="status" aria-live="polite" className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                {successMessage}
              </p>
            )}
            {errorMessage && (
              <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                {errorMessage}
              </p>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="inquiry-name" className="mb-2 block text-sm font-medium text-slate-700">Your name *</label>
                <input id="inquiry-name" name="name" autoComplete="name" maxLength={160} required className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10" />
              </div>
              <div>
                <label htmlFor="inquiry-email" className="mb-2 block text-sm font-medium text-slate-700">Email address *</label>
                <input id="inquiry-email" name="emailAddress" type="email" autoComplete="email" maxLength={254} required className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10" />
              </div>
              <div>
                <label htmlFor="inquiry-organization" className="mb-2 block text-sm font-medium text-slate-700">Organization <span className="font-normal text-slate-400">(optional)</span></label>
                <input id="inquiry-organization" name="organization" autoComplete="organization" maxLength={200} className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10" />
              </div>
              <div>
                <label htmlFor="inquiry-subject" className="mb-2 block text-sm font-medium text-slate-700">Subject <span className="font-normal text-slate-400">(optional)</span></label>
                <input id="inquiry-subject" name="subject" maxLength={200} className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="inquiry-message" className="mb-2 block text-sm font-medium text-slate-700">Message *</label>
                <textarea id="inquiry-message" name="message" maxLength={5000} required rows={5} className="w-full resize-y rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10" />
              </div>
            </div>
            <button type="submit" disabled={submitting} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1e5631] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#174427] disabled:cursor-wait disabled:opacity-70">
              {submitting ? 'Sending message…' : 'Send message'}
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
