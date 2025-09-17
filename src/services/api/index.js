// Export API client and services
export { apiClient, createApiClient } from './apiClient'
export { authService } from './authService'
export { userService } from './userService'
export { healthService } from './healthService'
export { chatService } from './chatService'
export { testBackendAPI, testAuthAPI, runAPITests } from './testApi'

// Service configuration
export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  timeout: 10000,
  retryAttempts: 3,
}

// Utility functions for API services
export const apiUtils = {
  // Handle API errors
  handleError: (error) => {
    console.error('API Error:', error)
    
    if (error.message.includes('401')) {
      return 'Unauthorized access. Please login again.'
    }
    if (error.message.includes('403')) {
      return 'Access forbidden. You do not have permission.'
    }
    if (error.message.includes('404')) {
      return 'Resource not found.'
    }
    if (error.message.includes('422')) {
      return 'Invalid input data. Please check your information.'
    }
    if (error.message.includes('500')) {
      return 'Server error. Please try again later.'
    }
    
    return error.message || 'An unexpected error occurred.'
  },

  // Check if response is successful
  isSuccess: (response) => {
    return response && response.ok && response.status >= 200 && response.status < 300
  },

  // Format API response
  formatResponse: (response) => {
    return {
      data: response.data,
      status: response.status,
      success: response.ok,
      message: response.message || 'Success',
    }
  },

  // Extract error message from backend response
  extractErrorMessage: (error) => {
    if (error.message) {
      return error.message
    }
    if (error.detail) {
      return error.detail
    }
    return 'An unexpected error occurred'
  }
}