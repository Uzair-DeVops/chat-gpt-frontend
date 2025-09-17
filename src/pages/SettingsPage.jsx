import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/layout/Layout'

function SettingsPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [settings, setSettings] = useState({
    apiKey: '',
    model: 'gpt-4',
    temperature: 0.7,
    topP: 1.0,
    maxTokens: 2048,
    presencePenalty: 0.0,
    frequencyPenalty: 0.0
  })
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')

  // Load settings from localStorage on component mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('modelSettings')
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }
  }, [])

  const handleInputChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSave = async () => {
    setIsSaving(true)
    
    // Simulate save operation
    setTimeout(() => {
      localStorage.setItem('modelSettings', JSON.stringify(settings))
      setIsSaving(false)
      setSaveMessage('Settings saved successfully!')
      
      // Clear message after 3 seconds
      setTimeout(() => {
        setSaveMessage('')
      }, 3000)
    }, 1000)
  }

  const modelOptions = [
    { value: 'gpt-4', label: 'GPT-4' },
    { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
    { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
    { value: 'claude-3-opus', label: 'Claude 3 Opus' },
    { value: 'claude-3-sonnet', label: 'Claude 3 Sonnet' },
    { value: 'gemini-pro', label: 'Gemini Pro' }
  ]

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
          <h1 className="text-4xl font-bold mb-8" style={{ color: 'var(--text-primary)' }}>Personalization</h1>
          
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-8 shadow-2xl border border-gray-600">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }} htmlFor="api-key">
                    API Key
                  </label>
                  <input
                    type="password"
                    id="api-key"
                    className="w-full rounded-lg px-4 py-3 border-0 transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                    style={{ 
                      backgroundColor: 'var(--input-bg)', 
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)'
                    }}
                    placeholder="Enter your API key"
                    value={settings.apiKey}
                    onChange={(e) => handleInputChange('apiKey', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }} htmlFor="temperature">
                    Temperature
                  </label>
                  <input
                    type="number"
                    id="temperature"
                    min="0"
                    max="2"
                    step="0.1"
                    className="w-full rounded-lg px-4 py-3 border-0 transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                    style={{ 
                      backgroundColor: 'var(--input-bg)', 
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)'
                    }}
                    placeholder="Enter temperature (0.0 - 2.0)"
                    value={settings.temperature}
                    onChange={(e) => handleInputChange('temperature', parseFloat(e.target.value))}
                  />
                  <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                    Controls randomness. Lower values make responses more focused and deterministic.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }} htmlFor="top-p">
                    Top P
                  </label>
                  <input
                    type="number"
                    id="top-p"
                    min="0"
                    max="1"
                    step="0.1"
                    className="w-full rounded-lg px-4 py-3 border-0 transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                    style={{ 
                      backgroundColor: 'var(--input-bg)', 
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)'
                    }}
                    placeholder="Enter top P (0.0 - 1.0)"
                    value={settings.topP}
                    onChange={(e) => handleInputChange('topP', parseFloat(e.target.value))}
                  />
                  <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                    Controls diversity via nucleus sampling. Lower values focus on more likely tokens.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }} htmlFor="presence-penalty">
                    Presence Penalty
                  </label>
                  <input
                    type="number"
                    id="presence-penalty"
                    min="-2"
                    max="2"
                    step="0.1"
                    className="w-full rounded-lg px-4 py-3 border-0 transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                    style={{ 
                      backgroundColor: 'var(--input-bg)', 
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)'
                    }}
                    placeholder="Enter presence penalty (-2.0 - 2.0)"
                    value={settings.presencePenalty}
                    onChange={(e) => handleInputChange('presencePenalty', parseFloat(e.target.value))}
                  />
                  <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                    Reduces likelihood of repeating topics. Positive values encourage new topics.
                  </p>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }} htmlFor="model">
                    Model
                  </label>
                  <select
                    id="model"
                    className="w-full rounded-lg px-4 py-3 border-0 transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                    style={{ 
                      backgroundColor: 'var(--input-bg)', 
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)'
                    }}
                    value={settings.model}
                    onChange={(e) => handleInputChange('model', e.target.value)}
                  >
                    {modelOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                    Choose the AI model for generating responses.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }} htmlFor="max-tokens">
                    Max Tokens
                  </label>
                  <input
                    type="number"
                    id="max-tokens"
                    min="1"
                    max="4096"
                    step="1"
                    className="w-full rounded-lg px-4 py-3 border-0 transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                    style={{ 
                      backgroundColor: 'var(--input-bg)', 
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)'
                    }}
                    placeholder="Enter max tokens"
                    value={settings.maxTokens}
                    onChange={(e) => handleInputChange('maxTokens', parseInt(e.target.value))}
                  />
                  <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                    Maximum number of tokens to generate in the response.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }} htmlFor="frequency-penalty">
                    Frequency Penalty
                  </label>
                  <input
                    type="number"
                    id="frequency-penalty"
                    min="-2"
                    max="2"
                    step="0.1"
                    className="w-full rounded-lg px-4 py-3 border-0 transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                    style={{ 
                      backgroundColor: 'var(--input-bg)', 
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)'
                    }}
                    placeholder="Enter frequency penalty (-2.0 - 2.0)"
                    value={settings.frequencyPenalty}
                    onChange={(e) => handleInputChange('frequencyPenalty', parseFloat(e.target.value))}
                  />
                  <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                    Reduces likelihood of repeating the same line verbatim.
                  </p>
                </div>

                {/* Additional Settings */}
                <div className="pt-4">
                  <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Advanced Settings</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
                      <div>
                        <h4 className="font-medium" style={{ color: 'var(--text-primary)' }}>Auto-save Settings</h4>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Automatically save settings when changed</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Save Button and Message */}
            <div className="flex justify-end items-center gap-4 mt-8 pt-6 border-t" style={{ borderColor: 'var(--border-color)' }}>
              {saveMessage && (
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white text-sm">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  {saveMessage}
                </div>
              )}
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg disabled:cursor-not-allowed"
              >
                {isSaving ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </div>
                ) : (
                  'Save Changes'
                )}
              </button>
            </div>
          </div>

          {/* Settings Preview */}
          <div className="mt-8 bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-6 border border-gray-600">
            <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Current Configuration</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-400">Model:</span>
                <p className="font-medium text-white">{settings.model}</p>
              </div>
              <div>
                <span className="text-gray-400">Temperature:</span>
                <p className="font-medium text-white">{settings.temperature}</p>
              </div>
              <div>
                <span className="text-gray-400">Max Tokens:</span>
                <p className="font-medium text-white">{settings.maxTokens}</p>
              </div>
              <div>
                <span className="text-gray-400">Top P:</span>
                <p className="font-medium text-white">{settings.topP}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  )
}

export default SettingsPage