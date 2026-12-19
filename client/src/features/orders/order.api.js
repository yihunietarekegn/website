export async function submitOrderRequest(order) {
  let response
  try {
    response = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(order),
    })
  } catch {
    throw new Error('Unable to connect to the order service. Please try again later.')
  }

  const result = await response.json().catch(() => null)

  if (!response.ok || result?.success !== true) {
    throw new Error(result?.message || 'We could not submit your request. Please try again.')
  }

  return result
}
