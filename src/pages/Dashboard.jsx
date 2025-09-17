import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import ChatInterface from '../components/chat/ChatInterface'
import { Dropdown } from '../components/ui'
import { CHAT_MODES, AI_MODELS, MCP_OPTIONS } from '../utils/constants'

function Dashboard() {
  const { user, logout, loading } = useAuth()
  const navigate = useNavigate()
  
  // State for dropdown selections
  const [selectedMode, setSelectedMode] = useState('deep-search')
  const [selectedModel, setSelectedModel] = useState('gpt-4')
  const [selectedMCPs, setSelectedMCPs] = useState(['openai'])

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

  const handleMCPChange = (mcpId) => {
    setSelectedMCPs(prev => {
      if (prev.includes(mcpId)) {
        return prev.filter(id => id !== mcpId)
      } else {
        return [...prev, mcpId]
      }
    })
  }

  const getSelectedMCPNames = () => {
    if (selectedMCPs.length === 0) {
      return 'None Selected'
    } else if (selectedMCPs.length === 1) {
      return MCP_OPTIONS.find(option => option.id === selectedMCPs[0])?.name
    } else {
      return `${selectedMCPs.length} MCPs Selected`
    }
  }

  return (
    <Layout>
      <main className="flex-1 flex flex-col">
        <div className="flex-1 p-6 flex flex-col items-center">
          <div className="w-full max-w-4xl mx-auto flex flex-col h-full">
            {/* Control Bar */}
            <div className="flex justify-between items-center mb-6 gap-4">
              <div className="flex gap-4">
                {/* MCP Selection */}
                <div className="relative">
                  <button 
                    className="appearance-none rounded-lg px-4 py-2 pr-8 font-semibold transition-colors focus:ring-2 border-0 flex items-center gap-2" 
                    style={{ backgroundColor: 'var(--input-bg)', color: 'white' }}
                  >
                    <span>MCP: {getSelectedMCPNames()}</span>
                    <span className="material-symbols-outlined text-base">expand_more</span>
                  </button>
                </div>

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
            <ChatInterface />
          </div>
        </div>
      </main>
    </Layout>
  )
}

export default Dashboard
