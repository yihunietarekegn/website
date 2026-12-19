import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Clock3, Mail, PackageCheck, ShieldCheck } from 'lucide-react'
import { submitOrderRequest } from '../order.api'

const fieldClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10'

const organizationTypes = [
  'Government',
  'Private Company',
  'Wholesale',
  'NGO',
  'Other',
]

const categories = ['Agricultural Products', 'Industrial Plant']

function FieldLabel({ htmlFor, children, required = false }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-slate-700">
      {children}
      {required && <span className="ml-1 text-[#1e5631]" aria-hidden="true">*</span>}
    </label>
  )
}

export function OrdersPage() {
  const [searchParams] = useSearchParams()
  const requestedCategory = searchParams.get('category')
  const initialCategory = categories.includes(requestedCategory)
    ? requestedCategory
    : ''
  const initialProduct = searchParams.get('product') || ''
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const order = Object.fromEntries(new FormData(form).entries())
    setSubmitting(true)
    setErrorMessage('')
    setSubmitted(false)

    try {
      await submitOrderRequest(order)
      setSubmitted(true)
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'We could not submit your request. Please try again or email us directly.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <section className="bg-[#f5f8f4] px-5 py-14 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2d6a4f]">
            Order products
          </p>
          <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Tell us what your organization needs.
            </h1>
            <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              Request a product order or quote. Share a few details and our team will
              review your requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            {submitted && (
              <div role="status" aria-live="polite" className="mb-7 flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-700" size={20} />
                <p className="text-sm font-medium leading-6">
                  Thank you. Our team will review your order request and respond within
                  1 business day.
                </p>
              </div>
            )}

            {errorMessage && (
              <div role="alert" className="mb-7 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-800">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <section aria-labelledby="organization-heading">
                <div className="mb-5 border-b border-slate-100 pb-4">
                  <h2 id="organization-heading" className="text-lg font-semibold text-slate-900">
                    Organization details
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    How can our team identify and reach your organization?
                  </p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <FieldLabel htmlFor="organizationName" required>Organization / Company Name</FieldLabel>
                    <input
                      className={fieldClass}
                      id="organizationName"
                      name="organizationName"
                      type="text"
                      autoComplete="organization"
                      maxLength={200}
                      placeholder="Your organization"
                      required
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="contactPersonName" required>Contact Person Name</FieldLabel>
                    <input
                      className={fieldClass}
                      id="contactPersonName"
                      name="contactPersonName"
                      type="text"
                      autoComplete="name"
                      maxLength={160}
                      placeholder="Full name"
                      required
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="organizationType">Organization Type</FieldLabel>
                    <select className={fieldClass} id="organizationType" name="organizationType" defaultValue="">
                      <option value="">Select organization type</option>
                      {organizationTypes.map((type) => <option key={type} value={type}>{type}</option>)}
                    </select>
                  </div>
                  <div>
                    <FieldLabel htmlFor="emailAddress" required>Email Address</FieldLabel>
                    <input
                      className={fieldClass}
                      id="emailAddress"
                      name="emailAddress"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      placeholder="name@organization.com"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <FieldLabel htmlFor="phoneNumber" required>Phone Number</FieldLabel>
                    <input
                      className={fieldClass}
                      id="phoneNumber"
                      name="phoneNumber"
                      type="tel"
                      autoComplete="tel"
                      maxLength={32}
                      placeholder="+251 ..."
                      required
                    />
                  </div>
                </div>
              </section>

              <section aria-labelledby="request-heading">
                <div className="mb-5 border-b border-slate-100 pb-4">
                  <h2 id="request-heading" className="text-lg font-semibold text-slate-900">
                    Product requirements
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Include quantities or specifications so we can prepare an accurate response.
                  </p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <FieldLabel htmlFor="category" required>Category</FieldLabel>
                    <select className={fieldClass} id="category" name="category" defaultValue={initialCategory} required>
                      <option value="" disabled>Select a product category</option>
                      {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <FieldLabel htmlFor="productsAndQuantity" required>Specific Product(s) &amp; Quantity / Unit</FieldLabel>
                    <textarea
                      className={`${fieldClass} min-h-32 resize-y`}
                      id="productsAndQuantity"
                      name="productsAndQuantity"
                      defaultValue={initialProduct}
                      maxLength={5000}
                      placeholder="List the products you need, quantities, units, and any relevant packaging details."
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <FieldLabel htmlFor="deliveryLocationTimeline">Delivery Location &amp; Preferred Timeline</FieldLabel>
                    <input
                      className={fieldClass}
                      id="deliveryLocationTimeline"
                      name="deliveryLocationTimeline"
                      type="text"
                      maxLength={1000}
                      placeholder="City / delivery location and preferred date"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <FieldLabel htmlFor="additionalNotes">Additional Notes / Specifications</FieldLabel>
                    <textarea
                      className={`${fieldClass} min-h-28 resize-y`}
                      id="additionalNotes"
                      name="additionalNotes"
                      maxLength={5000}
                      placeholder="Share technical requirements, standards, or other details."
                    />
                  </div>
                </div>
              </section>

              <div className="border-t border-slate-100 pt-6">
                <p className="mb-5 text-xs text-slate-500">
                  Fields marked <span className="font-semibold text-[#1e5631]">*</span> are required.
                  Your details will be used to respond to this request.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1e5631] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#174427] focus:outline-none focus:ring-4 focus:ring-[#2d6a4f]/20 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
                >
                  {submitting ? 'Submitting request…' : 'Submit Order Request'}
                  {!submitting && <ArrowRight size={17} />}
                </button>
              </div>
            </form>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl bg-[#163723] p-6 text-white">
              <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-[#c5e1c2]">
                <PackageCheck size={22} />
              </span>
              <h2 className="mt-5 text-lg font-semibold">What happens next?</h2>
              <ol className="mt-4 space-y-4 text-sm leading-6 text-white/75">
                <li className="flex gap-3"><span className="font-semibold text-[#b9dfb5]">01</span><span>Your request is sent to our team.</span></li>
                <li className="flex gap-3"><span className="font-semibold text-[#b9dfb5]">02</span><span>We review your products, quantities, and delivery needs.</span></li>
                <li className="flex gap-3"><span className="font-semibold text-[#b9dfb5]">03</span><span>We respond within 1 business day.</span></li>
              </ol>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-[#f8faf8] p-6">
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 shrink-0 text-[#2d6a4f]" size={19} />
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">Need help with your request?</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Our team can help clarify product categories and specifications.
                  </p>
                </div>
              </div>
              <a href="mailto:kashatrading@gmail.com" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1e5631] hover:text-[#2d6a4f]">
                <Mail size={16} /> kashatrading@gmail.com
              </a>
            </div>
            <p className="flex items-start gap-2 px-1 text-xs leading-5 text-slate-500">
              <ShieldCheck className="mt-0.5 shrink-0 text-[#2d6a4f]" size={15} />
              Your order details are sent securely to our business team.
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}