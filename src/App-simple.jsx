import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'

// Simple test components
const SimpleLoginPage = () => (
  <div style={{ 
    backgroundColor: '#101a23', 
    color: 'white', 
    padding: '50px',
    minHeight: '100vh',
    textAlign: 'center'
  }}>
    <h1>Login Page</h1>
    <p>This is a simplified login page to test routing.</p>
    <button 
      style={{ 
        backgroundColor: '#0d7ff2', 
        color: 'white', 
        padding: '10px 20px', 
        border: 'none', 
        borderRadius: '5px',
        cursor: 'pointer'
      }}
      onClick={() => window.location.href = '/dashboard'}
    >
      Go to Dashboard
    </button>
  </div>
)

const SimpleDashboard = () => (
  <div style={{ 
    backgroundColor: '#101a23', 
    color: 'white', 
    padding: '50px',
    minHeight: '100vh',
    textAlign: 'center'
  }}>
    <h1>Dashboard</h1>
    <p>This is a simplified dashboard page.</p>
    <button 
      style={{ 
        backgroundColor: '#0d7ff2', 
        color: 'white', 
        padding: '10px 20px', 
        border: 'none', 
        borderRadius: '5px',
        cursor: 'pointer'
      }}
      onClick={() => window.location.href = '/login'}
    >
      Go to Login
    </button>
  </div>
)

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<SimpleLoginPage />} />
          <Route path="/dashboard" element={<SimpleDashboard />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
