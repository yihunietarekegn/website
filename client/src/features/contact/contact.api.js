export async function submitContactInquiry(inquiry) {
  let response
  try {
    response = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiry),
    })
  } catch {
    throw new Error('Unable to connect to the contact service. Please try again later.')
  }

  const result = await response.json().catch(() => null)
  if (!response.ok || result?.success !== true) {
    throw new Error(result?.message || 'Your message could not be submitted. Please try again.')
  }

  return result
}