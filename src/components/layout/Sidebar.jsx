import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useNavigate, useLocation } from 'react-router-dom'
import LogoutModal from '../ui/LogoutModal'
import DeleteConfirmationModal from '../ui/DeleteConfirmationModal'
import { apiClient } from '../../services/api/apiClient'

function Sidebar({ isOpen, onToggle, conversations, currentConversationId, loadConversation, loadConversations, clearChat, isLoadingConversations }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [isProjectsExpanded, setIsProjectsExpanded] = useState(false)
  const [isChatsExpanded, setIsChatsExpanded] = useState(true) // Default to expanded
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [editingChatId, setEditingChatId] = useState(null)
  const [editingTitle, setEditingTitle] = useState('')
  const [isUpdating, setIsUpdating] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [chatToDelete, setChatToDelete] = useState(null)
  const [sidebarWidth, setSidebarWidth] = useState(320) // Default width
  const [isResizing, setIsResizing] = useState(false)
  const sidebarRef = useRef(null)
  const startXRef = useRef(0)
  const startWidthRef = useRef(0)

  const handleLogoutClick = () => {
    setShowLogoutModal(true)
  }

  const handleLogoutConfirm = async () => {
    setShowLogoutModal(false)
    await logout()
    navigate('/login')
  }

  const handleEditChat = (conversationId, currentTitle) => {
    setEditingChatId(conversationId)
    setEditingTitle(currentTitle)
  }

  const handleSaveEdit = async () => {
    if (!editingTitle.trim()) {
      handleCancelEdit()
      return
    }

    setIsUpdating(true)
    try {
      const response = await apiClient.put(
        `/conversations/${editingChatId}/title?new_title=${encodeURIComponent(editingTitle.trim())}`
      )
      
      if (response.data) {
        // Reload conversations to get updated data
        if (loadConversations) {
          await loadConversations()
        }
        console.log('Conversation title updated successfully')
      }
    } catch (error) {
      console.error('Failed to update conversation title:', error)
      alert('Failed to update conversation title. Please try again.')
    } finally {
      setIsUpdating(false)
      setEditingChatId(null)
      setEditingTitle('')
    }
  }

  const handleCancelEdit = () => {
    setEditingChatId(null)
    setEditingTitle('')
  }

  const handleDeleteChat = (conversationId, chatTitle) => {
    setChatToDelete({ id: conversationId, title: chatTitle })
    setShowDeleteModal(true)
  }

  const handleConfirmDelete = async () => {
    if (!chatToDelete) return

    setIsDeleting(true)
    try {
      const response = await apiClient.delete(`/conversations/${chatToDelete.id}`)
      
      if (response.data && response.data.success) {
        // Reload conversations to get updated data
        if (loadConversations) {
          await loadConversations()
        }
        
        // If the deleted conversation was currently active, clear the chat
        if (currentConversationId === chatToDelete.id && clearChat) {
          clearChat()
        }
        
        console.log('Conversation deleted successfully')
      }
    } catch (error) {
      console.error('Failed to delete conversation:', error)
      alert('Failed to delete conversation. Please try again.')
    } finally {
      setIsDeleting(false)
      setShowDeleteModal(false)
      setChatToDelete(null)
    }
  }

  const handleCancelDelete = () => {
    setShowDeleteModal(false)
    setChatToDelete(null)
  }

  const handleLogoutCancel = () => {
    setShowLogoutModal(false)
  }

  // Drag to resize handlers
  const handleMouseDown = (e) => {
    setIsResizing(true)
    startXRef.current = e.clientX
    startWidthRef.current = sidebarWidth
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
  }

  const handleMouseMove = (e) => {
    if (!isResizing) return
    
    const deltaX = e.clientX - startXRef.current
    const newWidth = Math.max(320, Math.min(600, startWidthRef.current + deltaX)) // Min 320px (default), Max 600px
    setSidebarWidth(newWidth)
  }

  const handleMouseUp = () => {
    setIsResizing(false)
    document.body.style.cursor = ''
    document.body.style.userSelect = ''
  }

  // Add event listeners for mouse events
  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isResizing, startWidthRef.current])

  // Update CSS custom property for sidebar width
  useEffect(() => {
    document.documentElement.style.setProperty('--sidebar-width', `${sidebarWidth}px`)
  }, [sidebarWidth])

  const isActive = (path) => {
    return location.pathname === path
  }

  if (!isOpen) return null

  return (
    <>
      <aside 
        ref={sidebarRef}
        className="fixed left-0 top-0 h-screen text-white flex flex-col p-3 custom-scrollbar overflow-y-auto z-40" 
        style={{ 
          backgroundColor: 'var(--sidebar-bg)',
          width: `${sidebarWidth}px`
        }}
      >
      <div className="relative mb-4" style={{ paddingRight: '50px' }}>
        <h1 
          className="text-xl font-bold cursor-pointer hover:text-blue-400 transition-colors truncate pr-2" 
          onClick={() => {
            if (location.pathname === '/dashboard') {
              // Clear messages and reset to fresh state
              window.location.reload()
            } else {
              navigate('/dashboard')
            }
          }}
          title="FreeGpt By Uzair"
        >
          FreeGpt By Uzair
        </h1>
        <button 
          onClick={onToggle}
          className="absolute top-0 right-0 p-2 rounded-lg hover:bg-[var(--input-bg)] transition-colors z-10" 
          style={{ color: 'var(--text-secondary)' }}
          title="Close sidebar"
        >
          <span className="material-symbols-outlined">menu_open</span>
        </button>
      </div>
      
      <button
        className={`flex items-center gap-3 px-4 py-2 rounded-lg font-medium mb-3 transition-colors ${
          isActive('/dashboard') ? 'text-white' : 'text-white'
        }`} 
        onClick={() => {
          if (clearChat) {
            clearChat()
          }
          navigate('/dashboard')
        }} 
        style={{ backgroundColor: 'var(--primary-color)' }}
      >
        <span className="material-symbols-outlined">add</span>
        <span>New Chat</span>
      </button>
      
      <div className="flex-grow space-y-1 mt-1">
        <p className="text-sm font-semibold px-4 mt-1 mb-1" style={{ color: 'var(--text-secondary)' }}>Chats</p>
        <div className="space-y-1">
          <button 
            onClick={() => setIsChatsExpanded(!isChatsExpanded)}
            className="flex items-center gap-3 px-4 py-2 rounded-lg w-full text-left transition-colors hover:text-white"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span className="material-symbols-outlined text-lg">chat_bubble_outline</span>
            <span className="flex-1 font-medium">My Chats ({conversations.length})</span>
            <span className={`material-symbols-outlined transition-transform ${isChatsExpanded ? 'rotate-180' : ''}`}>expand_more</span>
          </button>
          {isChatsExpanded && (
            <div className="pl-6 space-y-1">
              {isLoadingConversations ? (
                <div className="px-4 py-2 text-sm flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                  <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                  Loading chats...
                </div>
              ) : conversations.length === 0 ? (
                <div className="px-4 py-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  No conversations yet
                </div>
              ) : (
                conversations.map((conversation) => (
                  <div key={conversation.id} className="group relative">
                    {editingChatId === conversation.id ? (
                      // Edit mode
                      <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600">
                        <input
                          type="text"
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          className="flex-1 bg-transparent text-white text-sm border-none outline-none"
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleSaveEdit()
                            } else if (e.key === 'Escape') {
                              handleCancelEdit()
                            }
                          }}
                        />
                        <button
                          onClick={handleSaveEdit}
                          disabled={isUpdating}
                          className="p-1 hover:bg-white/20 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Save"
                        >
                          {isUpdating ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                              <path d="M20 6L9 17l-5-5"/>
                            </svg>
                          )}
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          disabled={isUpdating}
                          className="p-1 hover:bg-white/20 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Cancel"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                            <path d="M18 6L6 18M6 6l12 12"/>
                          </svg>
                        </button>
                      </div>
                    ) : (
                      // Normal mode
                      <div className="flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm group-hover:bg-gray-700/50">
                        <button
                          onClick={() => loadConversation(conversation.id)}
                          className={`flex-1 text-left flex items-center gap-3 ${
                            currentConversationId === conversation.id 
                              ? 'bg-blue-600 text-white' 
                              : 'hover:text-white'
                          } rounded-lg py-1 px-2 -mx-2 -my-1 transition-colors`}
                          style={{ 
                            color: currentConversationId === conversation.id ? 'white' : 'var(--text-secondary)' 
                          }}
                        >
                <span className="material-symbols-outlined text-sm">chat_bubble_outline</span>
                          <span className="flex-1 truncate" title={conversation.title}>
                            {conversation.title.length > 20 
                              ? `${conversation.title.substring(0, 20)}...` 
                              : conversation.title}
                          </span>
                        </button>
                        
                        {/* Action buttons - only show on hover */}
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleEditChat(conversation.id, conversation.title)
                            }}
                            className="p-1 hover:bg-white/20 rounded transition-colors"
                            title="Edit chat name"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-secondary)' }}>
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleDeleteChat(conversation.id, conversation.title)
                            }}
                            disabled={isDeleting}
                            className="p-1 hover:bg-red-500/20 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Delete chat"
                          >
                            {isDeleting ? (
                              <div className="w-3.5 h-3.5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-secondary)' }}>
                                <path d="M18 6L6 18M6 6l12 12"/>
                              </svg>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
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
        <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:text-white transition-colors cursor-pointer" href="#" onClick={handleLogoutClick} style={{ color: 'var(--text-secondary)' }}>
          <img alt="User avatar" className="size-8 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4eZReoqJjHqp4pnc9lnbptOb7sClXSRoOdZ48QhVgF1FJWovkvVwngvcOAkNx3Ni2M_b1DECkQyF-XM8PunMUYku4QbLASH8iIEL0uVl8Ls1Wms0rN2RUGBdJLRnKgXNzR8_Hv--MEeGAaS-zn4p6umFAzbJiCz_w5vp3ELmvzPgKBDm6dBSd0vMobiartLR9aGtLKJi9xY9Ph3KgUiNWAm1eH2nvEWw5PHh4QW_YhI5smYJiWbJEFPMTs_6kwaWOiirl323NdSQ"/>
          <span className="font-medium">Logout</span>
        </a>
      </div>

      {/* Logout Confirmation Modal */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={handleLogoutCancel}
        onConfirm={handleLogoutConfirm}
      />
    </aside>

    {/* Resize Handle */}
    <div
      className="fixed top-0 h-full w-2 cursor-col-resize hover:bg-blue-500/50 transition-colors z-50 flex items-center justify-center group"
      style={{ left: `${sidebarWidth - 1}px` }}
      onMouseDown={handleMouseDown}
    >
      <div className="w-0.5 h-8 bg-gray-400 group-hover:bg-blue-400 transition-colors rounded-full"></div>
    </div>

    {/* Delete Confirmation Modal */}
    <DeleteConfirmationModal
      isOpen={showDeleteModal}
      onClose={handleCancelDelete}
      onConfirm={handleConfirmDelete}
      chatTitle={chatToDelete?.title}
      isLoading={isDeleting}
    />
    </>
  )
}

export default Sidebar
