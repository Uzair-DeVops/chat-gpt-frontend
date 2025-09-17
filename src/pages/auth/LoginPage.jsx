import { Link } from 'react-router-dom'
import { testDummyJSONAPI } from '../../services/api/testApi'
import AuthHeader from '../../components/auth/AuthHeader'
import LoginForm from '../../components/auth/LoginForm'
import SocialLogin from '../../components/auth/SocialLogin'
import TestCredentials from '../../components/auth/TestCredentials'

function LoginPage() {
  const handleTestAPI = async () => {
    console.log('Testing DummyJSON API...')
    const result = await testDummyJSONAPI()
    console.log('API Test Result:', result)
    alert(`API Test ${result.success ? 'PASSED' : 'FAILED'}. Check console for details.`)
  }

  return (
    <div className="container-primary relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
      <div className="flex h-full grow flex-col">
        <AuthHeader />

        {/* Main Content */}
        <main className="flex flex-1 items-center justify-center px-6 py-12">
          <div className="w-full max-w-md animate-fade-in">
            {/* Login Card */}
            <div className="card-primary">
              {/* Welcome Section */}
              <div className="mb-8 text-center animate-slide-up">
                <h2 className="text-3xl font-bold tracking-tight text-primary">Welcome to FreeGpt</h2>
                <p className="mt-2 text-base text-secondary">Log in to your account to continue</p>
              </div>

              <LoginForm />

              <SocialLogin />

              {/* Sign Up Link */}
              <div className="mt-6 text-center">
                <p className="text-sm text-secondary">
                  Don't have an account?{' '}
                  <Link 
                    to="/signup" 
                    className="font-medium text-accent hover:text-primary-700 transition-colors"
                  >
                    Sign up
                  </Link>
                </p>
              </div>
            </div>

            <TestCredentials />
            
            {/* API Test Button */}
            <div className="mt-4 text-center">
              <button
                onClick={handleTestAPI}
                className="text-xs text-accent hover:text-primary-700 transition-colors underline"
              >
                Test DummyJSON API Connection
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default LoginPage
