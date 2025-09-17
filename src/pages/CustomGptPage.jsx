import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/layout/Layout'

function CustomGptPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [gptName, setGptName] = useState('')
  const [description, setDescription] = useState('')
  const [instructions, setInstructions] = useState('')
  const [starters, setStarters] = useState('')
  const [capabilities, setCapabilities] = useState({
    webBrowsing: true,
    imageGeneration: true,
    codeInterpreter: true
  })

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }


  const handleCapabilityChange = (capability) => {
    setCapabilities(prev => ({
      ...prev,
      [capability]: !prev[capability]
    }))
  }

  const handleSaveDraft = () => {
    console.log('Saving draft:', { gptName, description, instructions, starters, capabilities })
  }

  const handleCreateGpt = () => {
    if (gptName.trim()) {
      console.log('Creating GPT:', { gptName, description, instructions, starters, capabilities })
    }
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
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>Create a GPT</h1>
            <div className="flex gap-2">
              <button 
                onClick={handleSaveDraft}
                className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-10 px-4 text-white text-sm font-bold leading-normal tracking-wide hover:bg-opacity-90 transition-colors"
                style={{ backgroundColor: 'var(--input-bg)' }}
              >
                <span className="truncate">Save Draft</span>
              </button>
              <button 
                onClick={handleCreateGpt}
                className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-10 px-4 text-white text-sm font-bold leading-normal tracking-wide hover:bg-opacity-90 transition-colors"
                style={{ backgroundColor: 'var(--primary-color)' }}
              >
                <span className="truncate">Create GPT</span>
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }} htmlFor="gpt-name">GPT Name</label>
                <input 
                  className="w-full rounded-md text-white border transition focus:border-[var(--primary-color)] focus:ring-[var(--primary-color)]" 
                  style={{ 
                    backgroundColor: 'var(--input-bg)', 
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                  id="gpt-name" 
                  placeholder="e.g. Data Analyst" 
                  type="text"
                  value={gptName}
                  onChange={(e) => setGptName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }} htmlFor="description">Description</label>
                <textarea 
                  className="w-full rounded-md text-white border transition focus:border-[var(--primary-color)] focus:ring-[var(--primary-color)] min-h-32" 
                  style={{ 
                    backgroundColor: 'var(--input-bg)', 
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                  id="description" 
                  placeholder="A brief description of what this GPT does."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }} htmlFor="instructions">Instructions</label>
                <textarea 
                  className="w-full rounded-md text-white border transition focus:border-[var(--primary-color)] focus:ring-[var(--primary-color)] min-h-48" 
                  style={{ 
                    backgroundColor: 'var(--input-bg)', 
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                  id="instructions" 
                  placeholder="Detailed instructions for the GPT's behavior and personality."
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }} htmlFor="starters">Conversation Starters</label>
                <input 
                  className="w-full rounded-md text-white border transition focus:border-[var(--primary-color)] focus:ring-[var(--primary-color)]" 
                  style={{ 
                    backgroundColor: 'var(--input-bg)', 
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                  id="starters" 
                  placeholder="e.g. 'Analyze this dataset'" 
                  type="text"
                  value={starters}
                  onChange={(e) => setStarters(e.target.value)}
                />
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] mb-4" style={{ color: 'var(--text-primary)' }}>Knowledge</h3>
                <div className="flex flex-col items-center justify-center gap-4 rounded-md border-2 border-dashed p-12 text-center" style={{ borderColor: 'var(--border-color)' }}>
                  <span className="material-symbols-outlined text-4xl" style={{ color: 'var(--text-secondary)' }}>upload_file</span>
                  <p className="text-lg font-medium" style={{ color: 'var(--text-primary)' }}>Upload files</p>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Enhance your GPT with your own files.</p>
                  <button className="mt-2 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-10 px-4 text-white text-sm font-bold leading-normal tracking-wide hover:bg-opacity-90 transition-colors" style={{ backgroundColor: 'var(--input-bg)' }}>
                    <span className="truncate">Upload</span>
                  </button>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] mb-4" style={{ color: 'var(--text-primary)' }}>Capabilities</h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-x-3 p-3 rounded-md cursor-pointer transition-colors hover:bg-opacity-80" style={{ backgroundColor: 'var(--input-bg)' }}>
                    <input 
                      checked={capabilities.webBrowsing}
                      onChange={() => handleCapabilityChange('webBrowsing')}
                      className="h-5 w-5 rounded border transition focus:ring-0 focus:ring-offset-0" 
                      style={{ 
                        borderColor: 'var(--border-color)', 
                        backgroundColor: 'var(--input-bg)', 
                        accentColor: 'var(--primary-color)' 
                      }}
                      type="checkbox"
                    />
                    <p className="text-base" style={{ color: 'var(--text-primary)' }}>Web browsing</p>
                  </label>
                  <label className="flex items-center gap-x-3 p-3 rounded-md cursor-pointer transition-colors hover:bg-opacity-80" style={{ backgroundColor: 'var(--input-bg)' }}>
                    <input 
                      checked={capabilities.imageGeneration}
                      onChange={() => handleCapabilityChange('imageGeneration')}
                      className="h-5 w-5 rounded border transition focus:ring-0 focus:ring-offset-0" 
                      style={{ 
                        borderColor: 'var(--border-color)', 
                        backgroundColor: 'var(--input-bg)', 
                        accentColor: 'var(--primary-color)' 
                      }}
                      type="checkbox"
                    />
                    <p className="text-base" style={{ color: 'var(--text-primary)' }}>Image generation</p>
                  </label>
                  <label className="flex items-center gap-x-3 p-3 rounded-md cursor-pointer transition-colors hover:bg-opacity-80" style={{ backgroundColor: 'var(--input-bg)' }}>
                    <input 
                      checked={capabilities.codeInterpreter}
                      onChange={() => handleCapabilityChange('codeInterpreter')}
                      className="h-5 w-5 rounded border transition focus:ring-0 focus:ring-offset-0" 
                      style={{ 
                        borderColor: 'var(--border-color)', 
                        backgroundColor: 'var(--input-bg)', 
                        accentColor: 'var(--primary-color)' 
                      }}
                      type="checkbox"
                    />
                    <p className="text-base" style={{ color: 'var(--text-primary)' }}>Code interpreter</p>
                  </label>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] mb-4" style={{ color: 'var(--text-primary)' }}>Actions</h3>
                <div className="flex flex-col items-center justify-center gap-4 rounded-md border-2 border-dashed p-12 text-center" style={{ borderColor: 'var(--border-color)' }}>
                  <span className="material-symbols-outlined text-4xl" style={{ color: 'var(--text-secondary)' }}>bolt</span>
                  <p className="text-lg font-medium" style={{ color: 'var(--text-primary)' }}>Add an action</p>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Connect your GPT to the real world.</p>
                  <button className="mt-2 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-10 px-4 text-white text-sm font-bold leading-normal tracking-wide hover:bg-opacity-90 transition-colors" style={{ backgroundColor: 'var(--input-bg)' }}>
                    <span className="truncate">Add action</span>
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

export default CustomGptPage
