async function authRequest(path, options = {}) {
  let response
  try {
    response = await fetch(`/api/auth${path}`, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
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

export async function loginAdmin(credentials) {
  return authRequest('/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  })
}

export async function logoutAdmin() {
  return authRequest('/logout', { method: 'POST' })
}

export async function getAdminSession() {
  return authRequest('/me')
}