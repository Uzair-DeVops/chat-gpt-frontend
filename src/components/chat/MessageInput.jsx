import React, { useState, useRef, useEffect } from 'react'
import { Button } from '../ui'

const MessageInput = ({ value, onChange, onSend, onKeyPress, disabled, isStreaming, onStop }) => {
  const [isToolMenuOpen, setIsToolMenuOpen] = useState(false)
  const [isToolsMenuOpen, setIsToolsMenuOpen] = useState(false)
  const [selectedTools, setSelectedTools] = useState([])
  const toolMenuRef = useRef(null)
  const toolsMenuRef = useRef(null)

  // Handle clicking outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (toolMenuRef.current && !toolMenuRef.current.contains(event.target)) {
        setIsToolMenuOpen(false)
      }
      if (toolsMenuRef.current && !toolsMenuRef.current.contains(event.target)) {
        setIsToolsMenuOpen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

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

  const handleToolsToggle = (toolId) => {
    setSelectedTools(prev => {
      if (prev.includes(toolId)) {
        return prev.filter(id => id !== toolId)
      } else {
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

  return (
    <div className="flex items-center gap-4">
      <img 
        alt="User avatar" 
        className="size-10 rounded-full shrink-0" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4eZReoqJjHqp4pnc9lnbptOb7sClXSRoOdZ48QhVgF1FJWovkvVwngvcOAkNx3Ni2M_b1DECkQyF-XM8PunMUYku4QbLASH8iIEL0uVl8Ls1Wms0rN2RUGBdJLRnKgXNzR8_Hv--MEeGAaS-zn4p6umFAzbJiCz_w5vp3ELmvzPgKBDm6dBSd0vMobiartLR9aGtLKJi9xY9Ph3KgUiNWAm1eH2nvEWw5PHh4QW_YhI5smYJiWbJEFPMTs_6kwaWOiirl323NdSQ"
      />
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
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={onKeyPress}
          disabled={disabled}
          style={{ 
            backgroundColor: 'var(--input-bg)', 
            color: 'white'
          }}
        />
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
          <button className="w-8 h-8 rounded-full flex items-center justify-center transition-colors" style={{ color: 'var(--text-secondary)' }}>
            <span className="material-symbols-outlined text-lg">image</span>
          </button>
          <button className="w-8 h-8 rounded-full flex items-center justify-center transition-colors" style={{ color: 'var(--text-secondary)' }}>
            <span className="material-symbols-outlined text-lg">attach_file</span>
          </button>
          <button 
            onClick={isStreaming ? onStop : onSend}
            disabled={!isStreaming && (!value.trim() || disabled)}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
              isStreaming 
                ? 'bg-gray-600 hover:bg-gray-700' 
                : 'bg-gray-200 hover:bg-gray-300'
            }`}
          >
            {isStreaming ? (
              // Stop button - square icon
              <div className="w-3 h-3 bg-white rounded-sm"></div>
            ) : (
              // Send button - arrow icon
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="text-gray-800"
              >
                <path 
                  d="M12 19V5M5 12L12 5L19 12" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default MessageInput
