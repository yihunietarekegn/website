async function adminRequest(path, options = {}) {
  let response
  try {
    response = await fetch(path, {
      ...options,
      credentials: 'include',
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    })
  } catch {
    throw new Error('Unable to connect to the admin service.')
  }

  const result = await response.json().catch(() => null)
  if (!response.ok || result?.success !== true) {
    const error = new Error(result?.message || 'Admin request failed.')
    error.status = response.status
    throw error
  }

  return result
}

export function getDashboardSummary() {
  return adminRequest('/api/admin/dashboard')
}

export async function getOrderRequests() {
  const result = await adminRequest('/api/orders')
  return result.orders
}

export async function setOrderStatus(id, status) {
  const result = await adminRequest(`/api/orders/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
  return result.order
}

export async function resendOrderEmail(id) {
  const result = await adminRequest(`/api/orders/${id}/resend-notification`, {
    method: 'POST',
  })
  return result.order
}

export async function getContactInquiries() {
  const result = await adminRequest('/api/inquiries')
  return result.inquiries
}

export async function setInquiryStatus(id, status) {
  const result = await adminRequest(`/api/inquiries/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
  return result.inquiry
}

export async function resendInquiryEmail(id) {
  const result = await adminRequest(`/api/inquiries/${id}/resend-notification`, {
    method: 'POST',
  })
  return result.inquiry
}
