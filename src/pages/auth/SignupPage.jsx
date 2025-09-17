import { Link } from 'react-router-dom'
import AuthHeader from '../../components/auth/AuthHeader'
import SignupForm from '../../components/auth/SignupForm'
import SocialLogin from '../../components/auth/SocialLogin'

function SignupPage() {
  return (
    <div className="container-primary relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
      <div className="flex h-full grow flex-col">
        <AuthHeader />

        {/* Main Content */}
        <main className="flex flex-1 items-center justify-center px-6 py-12">
          <div className="w-full max-w-md animate-fade-in">
            {/* Signup Card */}
            <div className="card-primary">
              {/* Welcome Section */}
              <div className="mb-8 text-center animate-slide-up">
                <h2 className="text-3xl font-bold tracking-tight text-primary">Join FreeGpt</h2>
                <p className="mt-2 text-base text-secondary">Create your account to get started</p>
              </div>

              <SignupForm />

              <SocialLogin />

              {/* Login Link */}
              <div className="mt-6 text-center">
                <p className="text-sm text-secondary">
                  Already have an account?{' '}
                  <Link 
                    to="/login" 
                    className="font-medium text-accent hover:text-primary-700 transition-colors"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </div>

            {/* Benefits Section */}
            <div className="mt-6 rounded-lg bg-dark-card border border-dark-input p-4 animate-slide-up">
              <h3 className="text-sm font-medium text-primary mb-3">Why join FreeGpt?</h3>
              <div className="space-y-2 text-xs text-secondary">
                <div className="flex items-center space-x-2">
                  <span className="material-symbols-outlined text-accent text-sm">check_circle</span>
                  <span>Unlimited AI conversations</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="material-symbols-outlined text-accent text-sm">check_circle</span>
                  <span>Advanced AI models</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="material-symbols-outlined text-accent text-sm">check_circle</span>
                  <span>Secure and private</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="material-symbols-outlined text-accent text-sm">check_circle</span>
                  <span>Free forever</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default SignupPage
