import { apiClient } from './apiClient'

// Authentication service functions
export const authService = {
  // Login user using backend API
  login: async (email, password) => {
    try {
      const response = await apiClient.post('/auth/login', {
        email: email,
        password: password
      })

      if (response.data && response.data.access_token) {
        // Set the token in the API client for future requests
        apiClient.setAuthToken(response.data.access_token)
        
        return {
          user: response.data.user,
          token: response.data.access_token,
          tokenType: response.data.token_type || 'bearer'
        }
      }

      throw new Error('Invalid login response')
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  },

  // Register new user using backend API
  register: async (userData) => {
    try {
      const response = await apiClient.post('/auth/signup', {
        email: userData.email,
        username: userData.username || userData.email.split('@')[0],
        full_name: userData.full_name || userData.name,
        password: userData.password
      })

      if (response.data && response.data.id) {
        // After successful registration, login the user
        return await authService.login(userData.email, userData.password)
      }

      throw new Error('Registration failed')
    } catch (error) {
      console.error('Registration error:', error)
      throw error
    }
  },

  // Get current user profile
  getCurrentUser: async () => {
    try {
      const response = await apiClient.get('/auth/me')
      
      if (response.data) {
        return response.data
      }

      throw new Error('User not found')
    } catch (error) {
      console.error('Get current user error:', error)
      throw error
    }
  },

  // Get user by ID (admin endpoint)
  getUserById: async (userId) => {
    try {
      const response = await apiClient.get(`/auth/users/${userId}`)
      
      if (response.data) {
        return response.data
      }

      throw new Error('User not found')
    } catch (error) {
      console.error('Get user by ID error:', error)
      throw error
    }
  },

  // Get all users (admin endpoint)
  getAllUsers: async () => {
    try {
      const response = await apiClient.get('/auth/users')
      
      if (response.data) {
        return response.data
      }

      throw new Error('Failed to fetch users')
    } catch (error) {
      console.error('Get all users error:', error)
      throw error
    }
  },

  // Logout user
  logout: async () => {
    try {
      // Remove token from API client
      apiClient.removeAuthToken()
      return { success: true }
    } catch (error) {
      // Even if API fails, logout locally
      apiClient.removeAuthToken()
      return { success: true }
    }
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token')
    return !!token
  },

  // Set auth token
  setToken: (token) => {
    if (token) {
      localStorage.setItem('token', token)
      apiClient.setAuthToken(token)
    } else {
      localStorage.removeItem('token')
      apiClient.removeAuthToken()
    }
  },

  // Get stored token
  getToken: () => {
    return localStorage.getItem('token')
  },

  // Initialize auth from stored token
  initializeAuth: () => {
    const token = localStorage.getItem('token')
    if (token) {
      apiClient.setAuthToken(token)
      return token
    }
    return null
  }
}