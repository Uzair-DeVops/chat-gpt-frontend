import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/layout/Layout'

function ToolsPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [tools, setTools] = useState([
    {
      id: 'web-search',
      name: 'Web Search',
      description: 'Search the internet for real-time information and current events',
      icon: '🌐',
      category: 'Information',
      isActive: true,
      usage: 'High'
    },
    {
      id: 'document-reader',
      name: 'Document Reader',
      description: 'Read and analyze PDF, Word, and text documents',
      icon: '📄',
      category: 'Document',
      isActive: true,
      usage: 'Medium'
    },
    {
      id: 'code-interpreter',
      name: 'Code Interpreter',
      description: 'Execute and debug code in multiple programming languages',
      icon: '💻',
      category: 'Development',
      isActive: false,
      usage: 'High'
    },
    {
      id: 'image-generator',
      name: 'Image Generator',
      description: 'Create images from text descriptions using AI',
      icon: '🎨',
      category: 'Creative',
      isActive: true,
      usage: 'Medium'
    },
    {
      id: 'file-manager',
      name: 'File Manager',
      description: 'Upload, organize, and manage files and folders',
      icon: '📁',
      category: 'Utility',
      isActive: false,
      usage: 'Low'
    },
    {
      id: 'calculator',
      name: 'Calculator',
      description: 'Perform mathematical calculations and solve equations',
      icon: '🧮',
      category: 'Utility',
      isActive: true,
      usage: 'Medium'
    },
    {
      id: 'translator',
      name: 'Translator',
      description: 'Translate text between multiple languages',
      icon: '🌍',
      category: 'Language',
      isActive: false,
      usage: 'Low'
    },
    {
      id: 'data-analyzer',
      name: 'Data Analyzer',
      description: 'Analyze and visualize data from various sources',
      icon: '📊',
      category: 'Analytics',
      isActive: true,
      usage: 'Medium'
    },
    {
      id: 'email-composer',
      name: 'Email Composer',
      description: 'Compose and send professional emails',
      icon: '📧',
      category: 'Communication',
      isActive: false,
      usage: 'Low'
    },
    {
      id: 'calendar-manager',
      name: 'Calendar Manager',
      description: 'Manage events, appointments, and schedules',
      icon: '📅',
      category: 'Productivity',
      isActive: false,
      usage: 'Low'
    },
    {
      id: 'weather-forecast',
      name: 'Weather Forecast',
      description: 'Get current weather and forecasts for any location',
      icon: '🌤️',
      category: 'Information',
      isActive: true,
      usage: 'Medium'
    },
    {
      id: 'news-aggregator',
      name: 'News Aggregator',
      description: 'Fetch and summarize news from various sources',
      icon: '📰',
      category: 'Information',
      isActive: false,
      usage: 'Low'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('name')

  // Load tools state from localStorage on component mount
  useEffect(() => {
    const savedTools = localStorage.getItem('toolsState')
    if (savedTools) {
      setTools(JSON.parse(savedTools))
    }
  }, [])

  // Save tools state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('toolsState', JSON.stringify(tools))
  }, [tools])

  const handleToggleTool = (toolId) => {
    setTools(prev => prev.map(tool => 
      tool.id === toolId 
        ? { ...tool, isActive: !tool.isActive }
        : tool
    ))
  }

  const handleToggleAll = () => {
    const allActive = tools.every(tool => tool.isActive)
    setTools(prev => prev.map(tool => ({ ...tool, isActive: !allActive })))
  }

  const categories = ['All', ...new Set(tools.map(tool => tool.category))]

  const filteredTools = tools
    .filter(tool => {
      const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           tool.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'category':
          return a.category.localeCompare(b.category)
        case 'usage':
          const usageOrder = { 'High': 3, 'Medium': 2, 'Low': 1 }
          return usageOrder[b.usage] - usageOrder[a.usage]
        case 'status':
          return b.isActive - a.isActive
        default:
          return 0
      }
    })

  const activeToolsCount = tools.filter(tool => tool.isActive).length
  const totalToolsCount = tools.length

  // Default conversation data for non-chat pages
  const defaultConversationData = {
    conversations: [],
    currentConversationId: null,
    loadConversation: () => {},
    loadConversations: () => {},
    clearChat: () => {}
  }

  return (
    <Layout conversationData={defaultConversationData}>
      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Tools Management</h1>
            <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>Manage and configure your AI tools and integrations</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="rounded-xl p-6 text-white" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Total Tools</p>
                  <p className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>{totalToolsCount}</p>
                </div>
                <span className="text-4xl opacity-80">🔧</span>
              </div>
            </div>
            <div className="rounded-xl p-6 text-white" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Active Tools</p>
                  <p className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>{activeToolsCount}</p>
                </div>
                <span className="text-4xl opacity-80">✅</span>
              </div>
            </div>
            <div className="rounded-xl p-6 text-white" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Categories</p>
                  <p className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>{categories.length - 1}</p>
                </div>
                <span className="text-4xl opacity-80">📂</span>
              </div>
            </div>
            <div className="rounded-xl p-6 text-white" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Usage Rate</p>
                  <p className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>{Math.round((activeToolsCount / totalToolsCount) * 100)}%</p>
                </div>
                <span className="text-4xl opacity-80">📈</span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="rounded-xl p-6 mb-8 border" style={{ backgroundColor: 'var(--sidebar-bg)', borderColor: 'var(--border-color)' }}>
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                  <input
                    type="text"
                    placeholder="Search tools..."
                    className="w-full px-4 py-3 pl-10 rounded-lg border-0 transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                    style={{ 
                      backgroundColor: 'var(--input-bg)', 
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)'
                    }}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <span className="material-symbols-outlined absolute left-3 top-1/2 transform -translate-y-1/2" style={{ color: 'var(--text-secondary)' }}>
                    search
                  </span>
                </div>

                {/* Category Filter */}
                <select
                  className="px-4 py-3 rounded-lg border-0 transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                  style={{ 
                    backgroundColor: 'var(--input-bg)', 
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-color)'
                  }}
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>

                {/* Sort */}
                <select
                  className="px-4 py-3 rounded-lg border-0 transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                  style={{ 
                    backgroundColor: 'var(--input-bg)', 
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-color)'
                  }}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="name">Sort by Name</option>
                  <option value="category">Sort by Category</option>
                  <option value="usage">Sort by Usage</option>
                  <option value="status">Sort by Status</option>
                </select>
              </div>

              {/* Toggle All Button */}
              <button
                onClick={handleToggleAll}
                className="px-6 py-3 text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105"
                style={{ backgroundColor: 'var(--primary-color)' }}
              >
                {tools.every(tool => tool.isActive) ? 'Disable All' : 'Enable All'}
              </button>
            </div>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <div
                key={tool.id}
                className={`relative p-6 rounded-xl border-2 transition-all duration-200 transform hover:scale-105 ${
                  tool.isActive 
                    ? 'border-green-500/50' 
                    : ''
                }`}
                style={{ 
                  backgroundColor: tool.isActive ? 'var(--input-bg)' : 'var(--sidebar-bg)',
                  borderColor: tool.isActive ? 'var(--primary-color)' : 'var(--border-color)'
                }}
              >
                {/* Tool Icon and Status */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{tool.icon}</div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: 'var(--input-bg)', color: 'var(--text-secondary)' }}>
                      {tool.usage}
                    </span>
                    <button
                      onClick={() => handleToggleTool(tool.id)}
                      className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
                      style={{ backgroundColor: tool.isActive ? 'var(--primary-color)' : 'var(--text-secondary)' }}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          tool.isActive ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Tool Info */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                    {tool.name}
                  </h3>
                  <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>
                    {tool.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}>
                      {tool.category}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ 
                      backgroundColor: tool.isActive ? 'var(--primary-color)' : 'var(--text-secondary)', 
                      color: 'white' 
                    }}>
                      {tool.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    className="flex-1 px-4 py-2 text-white text-sm font-medium rounded-lg transition-colors"
                    style={{ backgroundColor: 'var(--primary-color)' }}
                    onClick={() => console.log(`Configure ${tool.name}`)}
                  >
                    Configure
                  </button>
                  <button
                    className="px-4 py-2 text-white text-sm font-medium rounded-lg transition-colors"
                    style={{ backgroundColor: 'var(--input-bg)' }}
                    onClick={() => console.log(`View details for ${tool.name}`)}
                  >
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredTools.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                No tools found
              </h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Try adjusting your search terms or filters
              </p>
            </div>
          )}
        </div>
      </main>
    </Layout>
  )
}

export default ToolsPage
