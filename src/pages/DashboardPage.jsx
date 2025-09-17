import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/layout/Layout'

function DashboardPage() {
  const { user, logout, loading } = useAuth()
  const navigate = useNavigate()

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

  // If no user, redirect to login (this should be handled by ProtectedRoute, but just in case)
  if (!user) {
    navigate('/login')
    return null
  }
  const [isModeMenuOpen, setIsModeMenuOpen] = useState(false)
  const [selectedMode, setSelectedMode] = useState('Deep Search')
  const [isToolMenuOpen, setIsToolMenuOpen] = useState(false)
  const [isMCPMenuOpen, setIsMCPMenuOpen] = useState(false)
  const [selectedMCPs, setSelectedMCPs] = useState(['OpenAI API'])
  const [isModelMenuOpen, setIsModelMenuOpen] = useState(false)
  const [selectedModel, setSelectedModel] = useState('GPT-4')
  const [isToolsMenuOpen, setIsToolsMenuOpen] = useState(false)
  const [selectedTools, setSelectedTools] = useState([])
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [thinkingSteps, setThinkingSteps] = useState([])
  const [currentStep, setCurrentStep] = useState(0)
  const modeMenuRef = useRef(null)
  const toolMenuRef = useRef(null)
  const mcpMenuRef = useRef(null)
  const modelMenuRef = useRef(null)
  const toolsMenuRef = useRef(null)
  const messagesEndRef = useRef(null)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }


  const handleModeSelect = (mode) => {
    setSelectedMode(mode)
    setIsModeMenuOpen(false)
  }

  const handleToolMenuToggle = () => {
    setIsToolMenuOpen(!isToolMenuOpen)
  }

  const mcpOptions = [
    { id: 'openai', name: 'OpenAI API', icon: '🤖' },
    { id: 'gemini', name: 'Google Gemini', icon: '💎' },
    { id: 'claude', name: 'Anthropic Claude', icon: '🧠' }
  ]

  const modelOptions = [
    { id: 'gpt-4', name: 'GPT-4', description: 'Most capable model', icon: '🧠' },
    { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', description: 'Faster and cheaper', icon: '⚡' },
    { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', description: 'Fast and efficient', icon: '🚀' },
    { id: 'claude-3-opus', name: 'Claude 3 Opus', description: 'Most powerful Claude', icon: '🎭' },
    { id: 'claude-3-sonnet', name: 'Claude 3 Sonnet', description: 'Balanced performance', icon: '🎨' },
    { id: 'gemini-pro', name: 'Gemini Pro', description: 'Google\'s advanced model', icon: '💎' }
  ]

  const toolsOptions = [
    { id: 'web-search', name: 'Web Search', description: 'Search the internet for real-time information', icon: '🌐' },
    { id: 'document-reader', name: 'Document Reader', description: 'Read and analyze documents', icon: '📄' },
    { id: 'code-interpreter', name: 'Code Interpreter', description: 'Execute and debug code', icon: '💻' },
    { id: 'image-generator', name: 'Image Generator', description: 'Create images from text descriptions', icon: '🎨' },
    { id: 'file-manager', name: 'File Manager', description: 'Upload and manage files', icon: '📁' },
    { id: 'calculator', name: 'Calculator', description: 'Perform mathematical calculations', icon: '🧮' },
    { id: 'translator', name: 'Translator', description: 'Translate text between languages', icon: '🌍' },
    { id: 'data-analyzer', name: 'Data Analyzer', description: 'Analyze and visualize data', icon: '📊' }
  ]

  const handleMCPToggle = (mcpId) => {
    setSelectedMCPs(prev => {
      if (prev.includes(mcpId)) {
        // Remove if already selected
        return prev.filter(id => id !== mcpId)
      } else {
        // Add if not selected
        return [...prev, mcpId]
      }
    })
  }

  const getSelectedMCPNames = () => {
    if (selectedMCPs.length === 0) {
      return 'None Selected'
    } else if (selectedMCPs.length === 1) {
      return mcpOptions.find(option => option.id === selectedMCPs[0])?.name
    } else {
      return `${selectedMCPs.length} MCPs Selected`
    }
  }

  const handleModelSelect = (modelId) => {
    setSelectedModel(modelId)
    setIsModelMenuOpen(false)
  }

  const handleToolsToggle = (toolId) => {
    setSelectedTools(prev => {
      if (prev.includes(toolId)) {
        // Remove if already selected
        return prev.filter(id => id !== toolId)
      } else {
        // Add if not selected
        return [...prev, toolId]
      }
    })
  }

  const getSelectedToolsNames = () => {
    if (selectedTools.length === 0) {
      return 'No tools selected'
    } else if (selectedTools.length === 1) {
      return toolsOptions.find(option => option.id === selectedTools[0])?.name
    } else {
      return `${selectedTools.length} tools selected`
    }
  }

  // Generate dummy AI response
  const generateDummyResponse = (userMessage) => {
    const responses = [
      "That's an interesting question! Let me help you with that. Based on your query, I can provide some insights and suggestions.",
      "I understand what you're looking for. Here's what I think about your question and some recommendations.",
      "Great question! I'd be happy to assist you with this. Let me break down the key points for you.",
      "I see what you're asking about. This is a common topic, and I can share some valuable information with you.",
      "Thanks for your message! I can definitely help you with this. Here are some thoughts and suggestions.",
      "That's a good point you've raised. Let me provide you with some detailed information on this topic.",
      "I appreciate your question. This is something I can help you understand better. Here's my analysis.",
      "Interesting! I can see why you'd ask about this. Let me give you a comprehensive answer."
    ]
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)]
    return randomResponse
  }

  // Handle sending message
  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage.trim(),
      timestamp: new Date().toISOString()
    }

    // Add user message
    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)
    setCurrentStep(0)

    // Define thinking steps based on user message
    const steps = [
      {
        id: 1,
        title: "Analyzing User Query",
        description: `Identified keywords: "${extractKeywords(inputMessage.trim())}"`,
        status: 'pending',
        icon: 'search'
      },
      {
        id: 2,
        title: "Information Retrieval",
        description: `Searching knowledge base for "${inputMessage.trim().toLowerCase()}"`,
        status: 'pending',
        icon: 'database'
      },
      {
        id: 3,
        title: "Synthesizing Answer",
        description: "Compiling information into a coherent response",
        status: 'pending',
        icon: 'lightbulb'
      }
    ]

    setThinkingSteps(steps)

    // Simulate step-by-step thinking process
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        const nextStep = prev + 1
        if (nextStep <= steps.length) {
          // Mark current step as completed
          setThinkingSteps(prevSteps => 
            prevSteps.map(step => 
              step.id === nextStep 
                ? { ...step, status: 'completed' }
                : step.id < nextStep 
                  ? { ...step, status: 'completed' }
                  : step
            )
          )
          return nextStep
        } else {
          clearInterval(stepInterval)
          return prev
        }
      })
    }, 500)

    // Generate final response after all steps
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        type: 'ai',
        content: generateDummyResponse(inputMessage),
        timestamp: new Date().toISOString()
      }
      
      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
      setThinkingSteps([])
      setCurrentStep(0)
    }, 2000)
  }

  // Extract keywords from user message
  const extractKeywords = (message) => {
    const words = message.toLowerCase().split(' ')
    const stopWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'what', 'how', 'when', 'where', 'why', 'who']
    return words.filter(word => word.length > 2 && !stopWords.includes(word)).slice(0, 3).join('", "')
  }

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modeMenuRef.current && !modeMenuRef.current.contains(event.target)) {
        setIsModeMenuOpen(false)
      }
      if (toolMenuRef.current && !toolMenuRef.current.contains(event.target)) {
        setIsToolMenuOpen(false)
      }
      if (mcpMenuRef.current && !mcpMenuRef.current.contains(event.target)) {
        setIsMCPMenuOpen(false)
      }
      if (modelMenuRef.current && !modelMenuRef.current.contains(event.target)) {
        setIsModelMenuOpen(false)
      }
      if (toolsMenuRef.current && !toolsMenuRef.current.contains(event.target)) {
        setIsToolsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <Layout>
      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <div className="flex-1 p-6 flex flex-col items-center">
          <div className="w-full max-w-4xl mx-auto flex flex-col h-full">
            <div className="flex justify-between items-center mb-6 gap-4">
              <div className="flex gap-4">
                <div className="relative" ref={mcpMenuRef}>
                  <button 
                    onClick={() => setIsMCPMenuOpen(!isMCPMenuOpen)}
                    className="appearance-none rounded-lg px-4 py-2 pr-8 font-semibold transition-colors focus:ring-2 border-0 flex items-center gap-2" 
                    style={{ backgroundColor: 'var(--input-bg)', color: 'white' }}
                  >
                    <span>MCP: {getSelectedMCPNames()}</span>
                    <span className="material-symbols-outlined text-base">expand_more</span>
                  </button>
                  {isMCPMenuOpen && (
                    <div className="absolute top-full left-0 mt-2 w-64 rounded-lg shadow-lg z-10" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
                      <div className="p-2">
                        <p className="text-white text-sm font-semibold px-2 py-1 mb-2">Select MCPs</p>
                        {mcpOptions.map((option) => (
                          <label key={option.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-[var(--input-bg)] cursor-pointer transition-colors">
                            <input
                              type="checkbox"
                              checked={selectedMCPs.includes(option.id)}
                              onChange={() => handleMCPToggle(option.id)}
                            />
                            <span className="text-lg">{option.icon}</span>
                            <span className="text-white">{option.name}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="relative" ref={modelMenuRef}>
                  <button 
                    onClick={() => setIsModelMenuOpen(!isModelMenuOpen)}
                    className="appearance-none rounded-lg px-4 py-2 pr-8 font-semibold transition-colors focus:ring-2 border-0 flex items-center gap-2" 
                    style={{ backgroundColor: 'var(--input-bg)', color: 'white' }}
                  >
                    <span>Model: {modelOptions.find(option => option.id === selectedModel)?.name}</span>
                    <span className="material-symbols-outlined text-base">expand_more</span>
                  </button>
                  {isModelMenuOpen && (
                    <div className="absolute top-full left-0 mt-2 w-72 rounded-lg shadow-lg z-10" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
                      <div className="p-2">
                        <p className="text-white text-sm font-semibold px-2 py-1 mb-2">Select Model</p>
                        {modelOptions.map((option) => (
                          <button
                            key={option.id}
                            onClick={() => handleModelSelect(option.id)}
                            className="w-full text-left flex items-center gap-3 p-3 rounded-md hover:bg-[var(--input-bg)] transition-colors"
                          >
                            <span className="text-lg">{option.icon}</span>
                            <div className="flex-1">
                              <div className="text-white font-medium">{option.name}</div>
                              <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>{option.description}</div>
                            </div>
                            {selectedModel === option.id && (
                              <span className="material-symbols-outlined text-sm" style={{ color: 'var(--primary-color)' }}>check</span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="relative" ref={modeMenuRef}>
                <button 
                  onClick={() => setIsModeMenuOpen(!isModeMenuOpen)}
                  className="rounded-lg px-4 py-2 flex items-center gap-2 font-semibold transition-colors hover:bg-[var(--sidebar-bg)]" 
                  style={{ backgroundColor: 'var(--input-bg)', color: 'white' }}
                >
                  <span>Mode: {selectedMode}</span>
                  <span className="material-symbols-outlined text-base">expand_more</span>
                </button>
                {isModeMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 rounded-lg shadow-lg z-10" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
                    <button 
                      onClick={() => handleModeSelect('Deep Search')}
                      className="block w-full text-left px-4 py-2 text-white hover:bg-[var(--input-bg)] transition-colors"
                    >
                      Deep Search
                    </button>
                    <button 
                      onClick={() => handleModeSelect('Create Image')}
                      className="block w-full text-left px-4 py-2 text-white hover:bg-[var(--input-bg)] transition-colors"
                    >
                      Create Image
                    </button>
                    <button 
                      onClick={() => handleModeSelect('Study & Learn')}
                      className="block w-full text-left px-4 py-2 text-white hover:bg-[var(--input-bg)] transition-colors"
                    >
                      Study & Learn
                    </button>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center" style={{ color: 'var(--text-secondary)' }}>
                    <h2 className="text-3xl font-bold text-white mb-2">How can I help you today?</h2>
                    <p>Your chat history will appear here. Start by sending a message.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-3xl rounded-lg p-4 ${
                        message.type === 'user' 
                          ? 'rounded-br-sm' 
                          : 'rounded-bl-sm'
                      }`} style={{
                        backgroundColor: message.type === 'user' ? 'var(--primary-color)' : 'var(--input-bg)',
                        color: 'white'
                      }}>
                        <div className="flex items-start gap-3">
                          {message.type === 'ai' && (
                            <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                              <span className="text-sm font-bold">AI</span>
                            </div>
                          )}
                          <div className="flex-1">
                            <p className="text-sm leading-relaxed">{message.content}</p>
                            <p className="text-xs mt-2 opacity-70">
                              {new Date(message.timestamp).toLocaleTimeString()}
                            </p>
                          </div>
                          {message.type === 'user' && (
                            <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
                              <span className="text-sm font-bold">U</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="max-w-3xl rounded-lg rounded-bl-sm p-4" style={{ backgroundColor: 'var(--input-bg)', color: 'white' }}>
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                            <span className="text-sm font-bold">AI</span>
                          </div>
                          <div className="flex-1">
                            <div className="space-y-4">
                              <div className="flex items-center gap-2">
                                <span className="text-lg">✨</span>
                                <h3 className="text-lg font-semibold">Thinking Process</h3>
                                <span className="material-symbols-outlined text-sm opacity-70">expand_more</span>
                              </div>
                              
                              <div className="space-y-3">
                                {thinkingSteps.map((step, index) => (
                                  <div key={step.id} className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5" style={{
                                      backgroundColor: step.status === 'completed' ? 'var(--primary-color)' : 'var(--text-secondary)',
                                      opacity: step.status === 'completed' ? 1 : 0.5
                                    }}>
                                      {step.status === 'completed' ? (
                                        <span className="material-symbols-outlined text-xs text-white">check</span>
                                      ) : step.id === currentStep ? (
                                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                                      ) : (
                                        <span className="material-symbols-outlined text-xs text-white opacity-50">
                                          {step.icon === 'search' ? 'search' : step.icon === 'database' ? 'storage' : 'lightbulb'}
                                        </span>
                                      )}
                                    </div>
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2">
                                        <h4 className="font-medium text-sm">{step.title}</h4>
                                        {step.status === 'completed' && (
                                          <span className="material-symbols-outlined text-xs" style={{ color: 'var(--primary-color)' }}>check_circle</span>
                                        )}
                                      </div>
                                      <p className="text-xs mt-1 opacity-70">{step.description}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="w-full max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
              <img alt="User avatar" className="size-10 rounded-full shrink-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4eZReoqJjHqp4pnc9lnbptOb7sClXSRoOdZ48QhVgF1FJWovkvVwngvcOAkNx3Ni2M_b1DECkQyF-XM8PunMUYku4QbLASH8iIEL0uVl8Ls1Wms0rN2RUGBdJLRnKgXNzR8_Hv--MEeGAaS-zn4p6umFAzbJiCz_w5vp3ELmvzPgKBDm6dBSd0vMobiartLR9aGtLKJi9xY9Ph3KgUiNWAm1eH2nvEWw5PHh4QW_YhI5smYJiWbJEFPMTs_6kwaWOiirl323NdSQ"/>
              <div className="relative flex-1 group" ref={toolMenuRef}>
                {isToolMenuOpen && (
                  <div className="absolute bottom-full mb-2 w-64 rounded-lg shadow-lg p-2 z-10" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
                    <p className="text-white text-sm font-semibold px-2 py-1">Available Tools</p>
                    <button className="flex items-center gap-2 p-2 rounded-md hover:bg-[var(--input-bg)] w-full text-left transition-colors">
                      <span className="material-symbols-outlined" style={{ color: 'var(--text-secondary)' }}>public</span>
                      <span className="text-white">Web Search</span>
                    </button>
                    <button className="flex items-center gap-2 p-2 rounded-md hover:bg-[var(--input-bg)] w-full text-left transition-colors">
                      <span className="material-symbols-outlined" style={{ color: 'var(--text-secondary)' }}>description</span>
                      <span className="text-white">Document Reader</span>
                    </button>
                    <button className="flex items-center gap-2 p-2 rounded-md hover:bg-[var(--input-bg)] w-full text-left transition-colors">
                      <span className="material-symbols-outlined" style={{ color: 'var(--text-secondary)' }}>code</span>
                      <span className="text-white">Code Interpreter</span>
                    </button>
                  </div>
                )}
                <textarea 
                  className="w-full rounded-xl py-3 pl-12 pr-32 border-0 resize-none transition-shadow placeholder:text-[var(--text-secondary)]" 
                  placeholder="Message FreeGpt By Uzair" 
                  rows="1"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  onFocus={() => setIsToolMenuOpen(true)}
                  onBlur={() => setTimeout(() => setIsToolMenuOpen(false), 200)}
                  disabled={isLoading}
                  style={{ 
                    backgroundColor: 'var(--input-bg)', 
                    color: 'white'
                  }}
                ></textarea>
                <div className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center" ref={toolsMenuRef}>
                  <button 
                    onClick={() => setIsToolsMenuOpen(!isToolsMenuOpen)}
                    className="p-2 rounded-full transition-colors hover:bg-[var(--sidebar-bg)]" 
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span className="material-symbols-outlined">add_circle</span>
                  </button>
                  {isToolsMenuOpen && (
                    <div className="absolute bottom-full left-0 mb-2 w-80 rounded-lg shadow-lg z-10" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
                      <div className="p-3">
                        <p className="text-white text-sm font-semibold px-2 py-1 mb-3">Select Tools</p>
                        <div className="max-h-64 overflow-y-auto custom-scrollbar">
                          {toolsOptions.map((option) => (
                            <label key={option.id} className="flex items-start gap-3 p-2 rounded-md hover:bg-[var(--input-bg)] cursor-pointer transition-colors">
                              <input
                                type="checkbox"
                                checked={selectedTools.includes(option.id)}
                                onChange={() => handleToolsToggle(option.id)}
                                className="mt-1"
                              />
                              <span className="text-lg">{option.icon}</span>
                              <div className="flex-1">
                                <div className="text-white font-medium text-sm">{option.name}</div>
                                <div className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{option.description}</div>
                              </div>
                            </label>
                          ))}
                        </div>
                        {selectedTools.length > 0 && (
                          <div className="mt-3 pt-3 border-t" style={{ borderColor: 'var(--border-color)' }}>
                            <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                              Selected: {getSelectedToolsNames()}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <button className="p-2 rounded-full transition-colors" style={{ color: 'var(--text-secondary)' }}>
                    <span className="material-symbols-outlined">image</span>
                  </button>
                  <button className="p-2 rounded-full transition-colors" style={{ color: 'var(--text-secondary)' }}>
                    <span className="material-symbols-outlined">attach_file</span>
                  </button>
                  <button 
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isLoading}
                    className="rounded-lg px-4 py-2 flex items-center gap-2 font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
                    style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}
                  >
                    <span>Send</span>
                    <span className="material-symbols-outlined text-base">send</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  )
}

export default DashboardPage