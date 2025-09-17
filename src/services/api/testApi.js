import { healthService, authService } from './index'

// Test backend API connectivity and functionality
export const testBackendAPI = async () => {
  try {
    console.log('Testing backend API connection...')
    
    // Test health check endpoint
    const healthResponse = await healthService.checkHealth()
    console.log('Health check response:', healthResponse)
    
    if (!healthResponse.healthy) {
      throw new Error('Backend API is not healthy')
    }

    return {
      health: healthResponse,
      success: true,
      message: 'Backend API is working correctly'
    }
  } catch (error) {
    console.error('Backend API test failed:', error)
    return {
      error: error.message,
      success: false,
      message: 'Backend API test failed'
    }
  }
}

// Test authentication endpoints
export const testAuthAPI = async () => {
  try {
    console.log('Testing authentication API...')
    
    // Test with invalid credentials first
    try {
      await authService.login('invalid@example.com', 'wrongpassword')
      throw new Error('Authentication should have failed')
    } catch (error) {
      if (error.message.includes('Invalid') || error.message.includes('401')) {
        console.log('Authentication error handling working correctly')
      } else {
        throw error
      }
    }

    return {
      success: true,
      message: 'Authentication API is working correctly'
    }
  } catch (error) {
    console.error('Authentication API test failed:', error)
    return {
      error: error.message,
      success: false,
      message: 'Authentication API test failed'
    }
  }
}

// Comprehensive API test
export const runAPITests = async () => {
  console.log('Running comprehensive API tests...')
  
  const results = {
    backend: await testBackendAPI(),
    auth: await testAuthAPI(),
    timestamp: new Date().toISOString()
  }
  
  const allPassed = results.backend.success && results.auth.success
  
  console.log('API Test Results:', results)
  
  return {
    ...results,
    overallSuccess: allPassed,
    message: allPassed ? 'All API tests passed' : 'Some API tests failed'
  }
}