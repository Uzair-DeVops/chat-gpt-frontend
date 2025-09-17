import { apiClient } from './apiClient'

// Health service functions
export const healthService = {
  // Check server health
  checkHealth: async () => {
    try {
      const response = await apiClient.get('/health')
      return {
        status: response.data.status,
        message: response.data.message,
        healthy: response.data.status === 'healthy' || response.data.status === 'The server is running successfully'
      }
    } catch (error) {
      console.error('Health check error:', error)
      return {
        status: 'unhealthy',
        message: error.message || 'Server is not responding',
        healthy: false
      }
    }
  },

  // Test API connectivity
  testConnection: async () => {
    try {
      console.log('Testing backend API connection...')
      const response = await apiClient.get('/health')
      console.log('Health check response:', response.data)
      
      return {
        connected: true,
        status: response.data.status,
        message: response.data.message
      }
    } catch (error) {
      console.error('API connection test failed:', error)
      return {
        connected: false,
        error: error.message,
        message: 'Failed to connect to backend API'
      }
    }
  }
}
