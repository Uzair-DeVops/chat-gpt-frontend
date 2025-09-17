import { apiClient } from './apiClient'

// User service functions
export const userService = {
  // Get current user profile
  getProfile: async () => {
    try {
      const response = await apiClient.get('/auth/me')
      return response.data
    } catch (error) {
      console.error('Get profile error:', error)
      throw error
    }
  },

  // Get user by ID
  getUserById: async (userId) => {
    try {
      const response = await apiClient.get(`/auth/users/${userId}`)
      return response.data
    } catch (error) {
      console.error('Get user by ID error:', error)
      throw error
    }
  },

  // Get all users (admin endpoint)
  getAllUsers: async () => {
    try {
      const response = await apiClient.get('/auth/users')
      return response.data
    } catch (error) {
      console.error('Get all users error:', error)
      throw error
    }
  },

  // Update user profile (if your backend supports this)
  updateProfile: async (userData) => {
    try {
      // This endpoint might not exist in your current API structure
      // You would need to add it to your backend
      const response = await apiClient.put('/auth/users/me', userData)
      return response.data
    } catch (error) {
      console.error('Update profile error:', error)
      throw error
    }
  },

  // Delete user account (if your backend supports this)
  deleteAccount: async () => {
    try {
      // This endpoint might not exist in your current API structure
      // You would need to add it to your backend
      const response = await apiClient.delete('/auth/users/me')
      return response.data
    } catch (error) {
      console.error('Delete account error:', error)
      throw error
    }
  }
}
