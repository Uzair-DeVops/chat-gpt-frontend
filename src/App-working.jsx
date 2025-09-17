import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'

// Working LoginPage with minimal components
const WorkingLoginPage = () => {
  return (
    <div style={{ 
      backgroundColor: '#101a23', 
      color: 'white', 
      minHeight: '100vh',
      padding: '50px'
    }}>
      {/* Header */}
      <header className="flex h-16 w-full items-center justify-between px-6 py-4 mb-8">
        <div className="flex items-center space-x-2">
          <div style={{ 
            backgroundColor: '#0d7ff2', 
            height: '32px', 
            width: '32px', 
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <span style={{ color: 'white', fontSize: '14px', fontWeight: 'bold' }}>FG</span>
          </div>
          <span style={{ fontSize: '18px', fontWeight: '600', color: '#0d7ff2' }}>FreeGpt</span>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ 
        display: 'flex', 
        flex: 1, 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '48px 24px'
      }}>
        <div style={{ 
          width: '100%', 
          maxWidth: '400px'
        }}>
          {/* Login Card */}
          <div style={{
            backgroundColor: '#1c2a38',
            borderRadius: '12px',
            padding: '32px',
            border: '1px solid #314d68'
          }}>
            {/* Welcome Section */}
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <h2 style={{ 
                fontSize: '24px', 
                fontWeight: 'bold', 
                color: '#0d7ff2',
                marginBottom: '8px'
              }}>
                Welcome to FreeGpt
              </h2>
              <p style={{ color: '#90adcb' }}>
                Log in to your account to continue
              </p>
            </div>

            {/* Simple Form */}
            <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  color: '#90adcb',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: '#223649',
                    border: '1px solid #314d68',
                    borderRadius: '8px',
                    color: 'white',
                    fontSize: '16px'
                  }}
                />
              </div>

              <div>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  color: '#90adcb',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: '#223649',
                    border: '1px solid #314d68',
                    borderRadius: '8px',
                    color: 'white',
                    fontSize: '16px'
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '12px',
                  backgroundColor: '#0d7ff2',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  marginTop: '8px'
                }}
                onClick={(e) => {
                  e.preventDefault()
                  window.location.href = '/dashboard'
                }}
              >
                Sign In
              </button>
            </form>

            {/* Links */}
            <div style={{ 
              textAlign: 'center', 
              marginTop: '24px',
              color: '#90adcb'
            }}>
              <p>
                Don't have an account?{' '}
                <a 
                  href="/signup" 
                  style={{ color: '#0d7ff2', textDecoration: 'none' }}
                >
                  Sign up
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

const WorkingDashboard = () => (
  <div style={{ 
    backgroundColor: '#101a23', 
    color: 'white', 
    padding: '50px',
    minHeight: '100vh',
    textAlign: 'center'
  }}>
    <h1>Dashboard</h1>
    <p>This is the working dashboard page.</p>
    <button 
      style={{ 
        backgroundColor: '#0d7ff2', 
        color: 'white', 
        padding: '10px 20px', 
        border: 'none', 
        borderRadius: '5px',
        cursor: 'pointer',
        marginTop: '20px'
      }}
      onClick={() => window.location.href = '/login'}
    >
      Logout
    </button>
  </div>
)

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<WorkingLoginPage />} />
          <Route path="/dashboard" element={<WorkingDashboard />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
