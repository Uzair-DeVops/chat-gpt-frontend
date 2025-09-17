import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/layout/Layout'

function MCPPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mcpName, setMcpName] = useState('')
  const [mcpUrl, setMcpUrl] = useState('')
  const [customParams, setCustomParams] = useState('')
  const [connections, setConnections] = useState([
    {
      id: 1,
      name: 'OpenAI GPT-4',
      url: 'https://api.openai.com/v1/...',
      status: 'enabled'
    },
    {
      id: 2,
      name: 'Anthropic Claude',
      url: 'https://api.anthropic.com/...',
      status: 'disabled'
    },
    {
      id: 3,
      name: 'My Custom Local LLM',
      url: 'http://localhost:8080/v1/...',
      status: 'enabled'
    }
  ])

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (mcpName.trim() && mcpUrl.trim()) {
      const newConnection = {
        id: Date.now(),
        name: mcpName,
        url: mcpUrl,
        status: 'enabled'
      }
      setConnections(prev => [...prev, newConnection])
      setMcpName('')
      setMcpUrl('')
      setCustomParams('')
      console.log('New MCP connection added:', newConnection)
    }
  }

  const handleEdit = (id) => {
    console.log('Edit connection:', id)
    // Here you would typically open an edit modal or navigate to edit page
  }

  const handleDelete = (id) => {
    setConnections(prev => prev.filter(conn => conn.id !== id))
    console.log('Deleted connection:', id)
  }

  const toggleStatus = (id) => {
    setConnections(prev => prev.map(conn => 
      conn.id === id 
        ? { ...conn, status: conn.status === 'enabled' ? 'disabled' : 'enabled' }
        : conn
    ))
  }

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
        <div className="max-w-4xl mx-auto">
          <h2 className="text-white tracking-light text-3xl font-bold leading-tight">Multiple MCP Connections</h2>
          <p className="text-slate-400 mt-1">Connect and manage your third-party AI platform accounts.</p>
          
          <div className="mt-8">
            <h3 className="text-white text-xl font-bold leading-tight tracking-[-0.015em]">Add New MCP Connection</h3>
            <div className="mt-4 p-6 bg-[#182634] rounded-lg border border-slate-800">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
                <div className="col-span-1">
                  <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="mcp-name">MCP Name</label>
                  <input 
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-md text-white focus:outline-0 focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] border border-[#314d68] bg-[#101a23] h-12 placeholder:text-[#90adcb] px-4 text-base font-normal" 
                    id="mcp-name" 
                    placeholder="e.g., My Custom GPT" 
                    value={mcpName}
                    onChange={(e) => setMcpName(e.target.value)}
                    required
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="mcp-url">URL</label>
                  <input 
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-md text-white focus:outline-0 focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] border border-[#314d68] bg-[#101a23] h-12 placeholder:text-[#90adcb] px-4 text-base font-normal" 
                    id="mcp-url" 
                    placeholder="Enter the MCP endpoint URL" 
                    type="url" 
                    value={mcpUrl}
                    onChange={(e) => setMcpUrl(e.target.value)}
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="custom-params">Custom Parameters (optional)</label>
                  <textarea 
                    className="form-textarea flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-md text-white focus:outline-0 focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] border border-[#314d68] bg-[#101a23] placeholder:text-[#90adcb] px-4 py-3 text-base font-normal" 
                    id="custom-params" 
                    placeholder="Enter parameters as key-value pairs, e.g., model=gpt-4, temperature=0.7" 
                    rows="3"
                    value={customParams}
                    onChange={(e) => setCustomParams(e.target.value)}
                  ></textarea>
                </div>
                <div className="md:col-span-2 flex justify-end">
                  <button 
                    className="flex items-center justify-center gap-2 rounded-md h-11 px-6 bg-[var(--primary-color)] text-white text-sm font-bold leading-normal tracking-wide hover:bg-blue-600 transition-colors" 
                    type="submit"
                  >
                    <span className="material-symbols-outlined">add_link</span>
                    <span>Add Connection</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
          
          <div className="mt-12">
            <h3 className="text-white text-xl font-bold leading-tight tracking-[-0.015em]">Existing Connections</h3>
            <div className="mt-4 overflow-hidden rounded-lg border border-[#314d68] bg-[#182634]">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-[#101a23]">
                    <tr>
                      <th className="px-6 py-4 text-left text-white text-xs font-medium uppercase tracking-wider">MCP Name</th>
                      <th className="px-6 py-4 text-left text-white text-xs font-medium uppercase tracking-wider">URL</th>
                      <th className="px-6 py-4 text-left text-white text-xs font-medium uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-right text-white text-xs font-medium uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#314d68]">
                    {connections.map((connection) => (
                      <tr key={connection.id} className="hover:bg-[#223649]/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-white text-sm font-medium">{connection.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-slate-400 text-sm">{connection.url}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => toggleStatus(connection.id)}
                            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                              connection.status === 'enabled'
                                ? 'bg-green-900/50 text-green-300 border-green-700/60 hover:bg-green-800/50'
                                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                            }`}
                          >
                            <span className={`w-2 h-2 mr-2 rounded-full ${
                              connection.status === 'enabled' ? 'bg-green-500' : 'bg-slate-500'
                            }`}></span>
                            {connection.status === 'enabled' ? 'Enabled' : 'Disabled'}
                          </button>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button 
                            className="text-[var(--primary-color)] hover:text-blue-400 transition-colors mr-4"
                            onClick={() => handleEdit(connection.id)}
                          >
                            Edit
                          </button>
                          <button 
                            className="text-red-500 hover:text-red-400 transition-colors"
                            onClick={() => handleDelete(connection.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  )
}

export default MCPPage



