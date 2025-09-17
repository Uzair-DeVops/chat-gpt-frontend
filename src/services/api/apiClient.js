// Base API client configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

// Default headers
const defaultHeaders = {
  'Content-Type': 'application/json',
}

// Create API client with base configuration
export const createApiClient = (baseURL = API_BASE_URL) => {
  const client = {
    baseURL,
    headers: { ...defaultHeaders },
  }

  // Add authorization header
  const setAuthToken = (token) => {
    client.headers.Authorization = `Bearer ${token}`
  }

  // Remove authorization header
  const removeAuthToken = () => {
    delete client.headers.Authorization
  }

  // Generic request function
  const request = async (endpoint, options = {}) => {
    const url = `${client.baseURL}${endpoint}`
    const config = {
      headers: { ...client.headers, ...options.headers },
      ...options,
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        let errorMessage = `HTTP error! status: ${response.status}`
        try {
          const errorData = await response.json()
          errorMessage = errorData.detail || errorMessage
        } catch {
          // If response is not JSON, use status text
          errorMessage = response.statusText || errorMessage
        }
        console.error(`API Error ${response.status}:`, errorMessage)
        throw new Error(errorMessage)
      }

      const data = await response.json()
      return { data, status: response.status, ok: response.ok }
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  // HTTP methods
  const get = (endpoint, options = {}) => 
    request(endpoint, { ...options, method: 'GET' })

  const post = (endpoint, data, options = {}) =>
    request(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(data),
    })

  const put = (endpoint, data, options = {}) =>
    request(endpoint, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(data),
    })

  const patch = (endpoint, data, options = {}) =>
    request(endpoint, {
      ...options,
      method: 'PATCH',
      body: JSON.stringify(data),
    })

  const del = (endpoint, options = {}) =>
    request(endpoint, { ...options, method: 'DELETE' })

  return {
    get,
    post,
    put,
    patch,
    delete: del,
    setAuthToken,
    removeAuthToken,
  }
}

// Default API client instance
export const apiClient = createApiClient()
