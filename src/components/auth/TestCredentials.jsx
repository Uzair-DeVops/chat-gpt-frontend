import { useState } from 'react'
import { healthService, testBackendAPI } from '../../services/api'

export default function TestCredentials() {
  const [testResults, setTestResults] = useState(null)
  const [loading, setLoading] = useState(false)

  const runTests = async () => {
    setLoading(true)
    try {
      const results = await testBackendAPI()
      setTestResults(results)
    } catch (error) {
      setTestResults({
        success: false,
        error: error.message
      })
    } finally {
      setLoading(false)
    }
  }

  const checkHealth = async () => {
    setLoading(true)
    try {
      const health = await healthService.checkHealth()
      setTestResults({
        success: health.healthy,
        health: health,
        message: health.message
      })
    } catch (error) {
      setTestResults({
        success: false,
        error: error.message
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Backend API Test</h2>
      
      <div className="space-y-4">
        <div className="flex gap-4">
          <button
            onClick={runTests}
            disabled={loading}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-4 py-2 rounded-md transition-colors"
          >
            {loading ? 'Testing...' : 'Run Full API Tests'}
          </button>
          
          <button
            onClick={checkHealth}
            disabled={loading}
            className="bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white px-4 py-2 rounded-md transition-colors"
          >
            {loading ? 'Checking...' : 'Check Health'}
          </button>
        </div>

        {testResults && (
          <div className={`p-4 rounded-md ${
            testResults.success 
              ? 'bg-green-50 border border-green-200' 
              : 'bg-red-50 border border-red-200'
          }`}>
            <h3 className={`font-semibold mb-2 ${
              testResults.success ? 'text-green-800' : 'text-red-800'
            }`}>
              {testResults.success ? '✅ API Test Results' : '❌ API Test Failed'}
            </h3>
            
            {testResults.message && (
              <p className={`mb-2 ${
                testResults.success ? 'text-green-700' : 'text-red-700'
              }`}>
                {testResults.message}
              </p>
            )}
            
            {testResults.error && (
              <p className="text-red-700 mb-2">
                <strong>Error:</strong> {testResults.error}
              </p>
            )}
            
            {testResults.health && (
              <div className="text-sm text-gray-600">
                <p><strong>Status:</strong> {testResults.health.status}</p>
                <p><strong>Message:</strong> {testResults.health.message}</p>
              </div>
            )}
            
            <details className="mt-2">
              <summary className="cursor-pointer text-sm font-medium">
                View Raw Results
              </summary>
              <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-auto">
                {JSON.stringify(testResults, null, 2)}
              </pre>
            </details>
          </div>
        )}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-md">
        <h3 className="font-semibold text-blue-800 mb-2">API Endpoints Available:</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• <strong>POST</strong> /auth/signup - Create new user account</li>
          <li>• <strong>POST</strong> /auth/login - Login with email and password</li>
          <li>• <strong>GET</strong> /auth/me - Get current user info (requires auth)</li>
          <li>• <strong>GET</strong> /auth/users - Get all users (admin, requires auth)</li>
          <li>• <strong>GET</strong> /auth/users/{'{user_id}'} - Get specific user (requires auth)</li>
          <li>• <strong>GET</strong> /health - Check server health</li>
        </ul>
      </div>
    </div>
  )
}