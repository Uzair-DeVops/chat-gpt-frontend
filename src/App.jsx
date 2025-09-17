import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { SidebarProvider } from './contexts/SidebarContext'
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
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/projects" element={<ProjectPage />} />
            <Route path="/custom-gpt" element={<CustomGptPage />} />
            <Route path="/upgrade" element={<UpgradePage />} />
            <Route path="/custom-mcp" element={<MCPPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </Router>
      </SidebarProvider>
    </AuthProvider>
  )
}

export default App