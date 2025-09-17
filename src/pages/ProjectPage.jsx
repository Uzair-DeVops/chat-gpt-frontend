import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/layout/Layout'

function ProjectPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [isProjectsExpanded, setIsProjectsExpanded] = useState(false)
  const [projectName, setProjectName] = useState('')
  const [projectPurpose, setProjectPurpose] = useState('')

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }


  const handleSubmit = (e) => {
    e.preventDefault()
    if (projectName.trim() && projectPurpose.trim()) {
      // Handle project creation
      console.log('Creating project:', { projectName, projectPurpose })
      // Reset form
      setProjectName('')
      setProjectPurpose('')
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
      <main className="flex-1 p-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Create a New Project</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }} htmlFor="project-name">Project Name</label>
              <input 
                className="w-full rounded-md px-4 py-2 transition focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)]" 
                style={{ 
                  backgroundColor: 'var(--input-bg)', 
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)'
                }}
                id="project-name" 
                name="project-name" 
                placeholder="e.g., AI Content Generator" 
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }} htmlFor="project-purpose">Project Purpose</label>
              <textarea 
                className="w-full rounded-md px-4 py-2 transition focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)]" 
                style={{ 
                  backgroundColor: 'var(--input-bg)', 
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)'
                }}
                id="project-purpose" 
                name="project-purpose" 
                placeholder="Describe the main goal of this project..." 
                rows="4"
                value={projectPurpose}
                onChange={(e) => setProjectPurpose(e.target.value)}
              ></textarea>
            </div>
            <div className="flex justify-end pt-4">
              <button 
                className="flex items-center justify-center gap-2 rounded-md px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-opacity-90" 
                style={{ backgroundColor: 'var(--primary-color)' }}
                type="submit"
              >
                <span className="material-symbols-outlined">add_circle</span>
                <span>Create Project</span>
              </button>
            </div>
          </form>
          
          <div className="mt-12">
            <div className="my-8" style={{ borderTop: '1px solid var(--border-color)' }}></div>
            <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Project Alpha Chats</h3>
            <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>A project focused on AI-driven content creation.</p>
            <div className="space-y-4">
              <a className="block p-6 rounded-lg transition-colors duration-200 ease-in-out hover:bg-[var(--input-bg)]" href="#" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>Initial Brainstorming Session</h4>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Discussing the core concepts and features...</p>
                  </div>
                  <p className="text-xs flex-shrink-0 ml-4" style={{ color: 'var(--text-secondary)' }}>2 days ago</p>
                </div>
              </a>
              <a className="block p-6 rounded-lg transition-colors duration-200 ease-in-out hover:bg-[var(--input-bg)]" href="#" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>User Persona Development</h4>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Exploring different user profiles and needs...</p>
                  </div>
                  <p className="text-xs flex-shrink-0 ml-4" style={{ color: 'var(--text-secondary)' }}>5 days ago</p>
                </div>
              </a>
              <button className="w-full flex items-center justify-center gap-2 rounded-md border-2 border-dashed px-4 py-3 text-sm font-medium transition-colors hover:bg-[var(--input-bg)] hover:text-white" style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>
                <span className="material-symbols-outlined">add</span>
                <span>New Chat</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  )
}

export default ProjectPage
