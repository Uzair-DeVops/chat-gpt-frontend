import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useNavigate, useLocation } from 'react-router-dom'

function Sidebar({ isOpen, onToggle }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [isProjectsExpanded, setIsProjectsExpanded] = useState(false)
  const [isChatsExpanded, setIsChatsExpanded] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const isActive = (path) => {
    return location.pathname === path
  }

  if (!isOpen) return null

  return (
    <aside className="w-80 text-white flex flex-col p-3 custom-scrollbar overflow-y-auto" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
      <div className="flex items-center justify-between mb-4">
        <h1 
          className="text-xl font-bold cursor-pointer hover:text-blue-400 transition-colors" 
          onClick={() => {
            if (location.pathname === '/dashboard') {
              // Clear messages and reset to fresh state
              window.location.reload()
            } else {
              navigate('/dashboard')
            }
          }}
        >
          FreeGpt By Uzair
        </h1>
        <button 
          onClick={onToggle}
          className="p-2 rounded-lg hover:bg-[var(--input-bg)] transition-colors" 
          style={{ color: 'var(--text-secondary)' }}
        >
          <span className="material-symbols-outlined">menu_open</span>
        </button>
      </div>
      
      <a 
        className={`flex items-center gap-3 px-4 py-2 rounded-lg font-medium mb-3 transition-colors ${
          isActive('/dashboard') ? 'text-white' : 'text-white'
        }`} 
        href="#" 
        onClick={() => navigate('/dashboard')} 
        style={{ backgroundColor: 'var(--primary-color)' }}
      >
        <span className="material-symbols-outlined">add</span>
        <span>New Chat</span>
      </a>
      
      <div className="flex-grow space-y-1 mt-1">
        <p className="text-sm font-semibold px-4 mt-1 mb-1" style={{ color: 'var(--text-secondary)' }}>Chats</p>
        <div className="space-y-1">
          <button 
            onClick={() => setIsChatsExpanded(!isChatsExpanded)}
            className="flex items-center gap-3 px-4 py-2 rounded-lg w-full text-left transition-colors hover:text-white"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span className="material-symbols-outlined text-lg">chat_bubble_outline</span>
            <span className="flex-1 font-medium">My Chats</span>
            <span className={`material-symbols-outlined transition-transform ${isChatsExpanded ? 'rotate-180' : ''}`}>expand_more</span>
          </button>
          {isChatsExpanded && (
            <div className="pl-6 space-y-1">
              <a className="flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm hover:text-white" href="#" style={{ color: 'var(--text-secondary)' }}>
                <span className="material-symbols-outlined text-sm">chat_bubble_outline</span>
                <span className="flex-1 truncate">Alternative to Midjourney</span>
              </a>
              <a className="flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm hover:text-white" href="#" style={{ color: 'var(--text-secondary)' }}>
                <span className="material-symbols-outlined text-sm">chat_bubble_outline</span>
                <span className="flex-1 truncate">How to learn React?</span>
              </a>
              <a className="flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm hover:text-white" href="#" style={{ color: 'var(--text-secondary)' }}>
                <span className="material-symbols-outlined text-sm">chat_bubble_outline</span>
                <span className="flex-1 truncate">Node.js authentication</span>
              </a>
              <a className="flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm hover:text-white" href="#" style={{ color: 'var(--text-secondary)' }}>
                <span className="material-symbols-outlined text-sm">chat_bubble_outline</span>
                <span className="flex-1 truncate">Python best practices</span>
              </a>
              <a className="flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm hover:text-white" href="#" style={{ color: 'var(--text-secondary)' }}>
                <span className="material-symbols-outlined text-sm">chat_bubble_outline</span>
                <span className="flex-1 truncate">Database design tips</span>
              </a>
            </div>
          )}
        </div>
        
        <p className="text-sm font-semibold px-4 mt-1 mb-1" style={{ color: 'var(--text-secondary)' }}>Projects</p>
        <div className="space-y-1">
          <button 
            onClick={() => setIsProjectsExpanded(!isProjectsExpanded)}
            className="flex items-center gap-3 px-4 py-2 rounded-lg w-full text-left transition-colors hover:text-white"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span className="material-symbols-outlined text-lg">folder</span>
            <span className="flex-1 font-medium">My Projects</span>
            <span className={`material-symbols-outlined transition-transform ${isProjectsExpanded ? 'rotate-180' : ''}`}>expand_more</span>
          </button>
          {isProjectsExpanded && (
            <div className="pl-6 space-y-1">
              <a className="flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm hover:text-white" href="#" style={{ color: 'var(--text-secondary)' }}>Project Alpha</a>
              <a className="flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm hover:text-white" href="#" style={{ color: 'var(--text-secondary)' }}>Project Beta</a>
              <a className="flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm hover:text-white" href="#" style={{ color: 'var(--text-secondary)' }}>Marketing Campaign</a>
            </div>
          )}
        </div>
      </div>
      
      <div className="border-t my-1" style={{ borderColor: 'var(--border-color)' }}></div>
      
      <div className="flex flex-col gap-1">
        <a 
          className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors hover:text-white ${
            isActive('/projects') ? 'text-white' : ''
          }`} 
          href="#" 
          onClick={() => navigate('/projects')} 
          style={{ 
            color: 'var(--text-secondary)',
            backgroundColor: isActive('/projects') ? 'var(--input-bg)' : 'transparent'
          }}
        >
          <span className="material-symbols-outlined">folder</span>
          <span className="font-medium">Projects</span>
        </a>
        <a 
          className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors hover:text-white ${
            isActive('/custom-gpt') ? 'text-white' : ''
          }`} 
          href="#" 
          onClick={() => navigate('/custom-gpt')} 
          style={{ 
            color: 'var(--text-secondary)',
            backgroundColor: isActive('/custom-gpt') ? 'var(--input-bg)' : 'transparent'
          }}
        >
          <span className="material-symbols-outlined">auto_awesome</span>
          <span className="font-medium">Custom Gpt</span>
        </a>
        <a 
          className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors hover:text-white ${
            isActive('/custom-mcp') ? 'text-white' : ''
          }`} 
          href="#" 
          onClick={() => navigate('/custom-mcp')} 
          style={{ 
            color: 'var(--text-secondary)',
            backgroundColor: isActive('/custom-mcp') ? 'var(--input-bg)' : 'transparent'
          }}
        >
          <span className="material-symbols-outlined">settings_input_component</span>
          <span className="font-medium">Custom MCP</span>
        </a>
        <a 
          className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors hover:text-white ${
            isActive('/tools') ? 'text-white' : ''
          }`} 
          href="#" 
          onClick={() => navigate('/tools')} 
          style={{ 
            color: 'var(--text-secondary)',
            backgroundColor: isActive('/tools') ? 'var(--input-bg)' : 'transparent'
          }}
        >
          <span className="material-symbols-outlined">build</span>
          <span className="font-medium">Tools</span>
        </a>
        <a 
          className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors hover:text-white ${
            isActive('/settings') ? 'text-white' : ''
          }`} 
          href="#" 
          onClick={() => navigate('/settings')} 
          style={{ 
            color: 'var(--text-secondary)',
            backgroundColor: isActive('/settings') ? 'var(--input-bg)' : 'transparent'
          }}
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="font-medium">Settings</span>
        </a>
        <a 
          className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors hover:text-white ${
            isActive('/upgrade') ? 'text-white' : ''
          }`} 
          href="#" 
          onClick={() => navigate('/upgrade')} 
          style={{ 
            color: 'var(--text-secondary)',
            backgroundColor: isActive('/upgrade') ? 'var(--input-bg)' : 'transparent'
          }}
        >
          <span className="material-symbols-outlined">rocket_launch</span>
          <span className="font-medium">Upgrade</span>
        </a>
        <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:text-white transition-colors" href="#" onClick={handleLogout} style={{ color: 'var(--text-secondary)' }}>
          <img alt="User avatar" className="size-8 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4eZReoqJjHqp4pnc9lnbptOb7sClXSRoOdZ48QhVgF1FJWovkvVwngvcOAkNx3Ni2M_b1DECkQyF-XM8PunMUYku4QbLASH8iIEL0uVl8Ls1Wms0rN2RUGBdJLRnKgXNzR8_Hv--MEeGAaS-zn4p6umFAzbJiCz_w5vp3ELmvzPgKBDm6dBSd0vMobiartLR9aGtLKJi9xY9Ph3KgUiNWAm1eH2nvEWw5PHh4QW_YhI5smYJiWbJEFPMTs_6kwaWOiirl323NdSQ"/>
          <span className="font-medium">{user?.name || 'User'}</span>
        </a>
      </div>
    </aside>
  )
}

export default Sidebar
