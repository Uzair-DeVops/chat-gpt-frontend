import React, { useState, useCallback } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import ChatInterface from '../components/chat/ChatInterface'
import { Dropdown } from '../components/ui'
import { CHAT_MODES, AI_MODELS } from '../utils/constants'

function Dashboard() {
  const { user, logout, loading } = useAuth()
  const navigate = useNavigate()
  
  // State for dropdown selections
  const [selectedMode, setSelectedMode] = useState('simple')
  const [selectedModel, setSelectedModel] = useState('gpt-4')
  
  // State for conversation data
  const [conversationData, setConversationData] = useState({
    conversations: [],
    currentConversationId: null,
    loadConversation: null,
    loadConversations: null,
    clearChat: null,
    isLoadingConversations: false,
    isLoadingConversation: false
  })

  // Memoize the callback to prevent infinite re-renders
  const handleConversationData = useCallback((data) => {
    setConversationData(data)
  }, [])

  // Show loading state while user data is being fetched
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen" style={{ backgroundColor: 'var(--background-color)' }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-white">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  // If no user, redirect to login
  if (!user) {
    navigate('/login')
    return null
  }

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }


  return (
    <Layout conversationData={conversationData}>
      <main className="flex-1 flex flex-col">
        <div className="flex-1 p-6 flex flex-col items-center">
          <div className="w-full max-w-4xl mx-auto flex flex-col h-full">
            {/* Control Bar */}
            <div className="flex justify-between items-center mb-6 gap-4">
              <div className="flex gap-4">

                {/* Model Selection */}
                <Dropdown
                  options={AI_MODELS.map(model => ({
                    value: model.value,
                    label: model.label,
                    description: model.description,
                    icon: model.icon
                  }))}
                  selectedValue={selectedModel}
                  onSelect={setSelectedModel}
                  placeholder="Select Model"
                  className="w-72"
                />
              </div>
              
              {/* Mode Selection */}
              <Dropdown
                options={CHAT_MODES}
                selectedValue={selectedMode}
                onSelect={setSelectedMode}
                placeholder="Select Mode"
                className="w-48"
              />
            </div>
            
            {/* Chat Interface */}
            <ChatInterface 
              user={user}
              selectedMode={selectedMode}
              selectedModel={selectedModel}
              onConversationData={handleConversationData}
            />
          </div>
        </div>
      </main>
    </Layout>
  )
}

export default Dashboard
