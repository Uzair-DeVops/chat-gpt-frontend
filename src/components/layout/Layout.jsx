import Sidebar from './Sidebar'
import { useSidebar } from '../../contexts/SidebarContext'

function Layout({ children, conversationData }) {
  const { isSidebarOpen, toggleSidebar } = useSidebar()

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'var(--background-color)' }}>
      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onToggle={toggleSidebar}
        {...conversationData}
      />

      {/* Toggle Button when sidebar is closed */}
      {!isSidebarOpen && (
        <button 
          onClick={toggleSidebar}
          className="fixed top-4 left-4 z-50 p-2 rounded-lg hover:bg-[var(--input-bg)] transition-colors" 
          style={{ backgroundColor: 'var(--sidebar-bg)', color: 'var(--text-secondary)' }}
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      )}

      {/* Main Content */}
      <div 
        className="flex-1 min-h-screen transition-all duration-300"
        style={{ 
          marginLeft: isSidebarOpen ? 'var(--sidebar-width, 320px)' : '0px'
        }}
      >
        {children}
      </div>
    </div>
  )
}

export default Layout
