import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { SidebarProvider } from './contexts/SidebarContext'
import ProtectedRoute from './components/auth/ProtectedRoute'
import LoginPage from './pages/auth/LoginPage'
import SignupPage from './pages/auth/SignupPage'
import Dashboard from './pages/Dashboard'
import ProjectPage from './pages/ProjectPage'
import CustomGptPage from './pages/CustomGptPage'
import UpgradePage from './pages/UpgradePage'
import MCPPage from './pages/MCPPage'
import SettingsPage from './pages/SettingsPage'
import ToolsPage from './pages/ToolsPage'

function App() {
  return (
    <AuthProvider>
      <SidebarProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/projects" element={
              <ProtectedRoute>
                <ProjectPage />
              </ProtectedRoute>
            } />
            <Route path="/custom-gpt" element={
              <ProtectedRoute>
                <CustomGptPage />
              </ProtectedRoute>
            } />
            <Route path="/upgrade" element={
              <ProtectedRoute>
                <UpgradePage />
              </ProtectedRoute>
            } />
            <Route path="/custom-mcp" element={
              <ProtectedRoute>
                <MCPPage />
              </ProtectedRoute>
            } />
            <Route path="/settings" element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            } />
            <Route path="/tools" element={
              <ProtectedRoute>
                <ToolsPage />
              </ProtectedRoute>
            } />
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </Router>
      </SidebarProvider>
    </AuthProvider>
  )
}

export default App