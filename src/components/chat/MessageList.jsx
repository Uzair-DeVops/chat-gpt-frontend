import React, { useState } from 'react'
import ReactMarkdown from 'react-markdown'

const MessageList = ({ messages, onEditMessage, onResendMessage }) => {
  const [copiedMessageId, setCopiedMessageId] = useState(null)
  const [editingMessageId, setEditingMessageId] = useState(null)
  const [editingContent, setEditingContent] = useState('')

  const handleCopyMessage = async (messageId, content) => {
    try {
      await navigator.clipboard.writeText(content)
      setCopiedMessageId(messageId)
      setTimeout(() => setCopiedMessageId(null), 2000) // Reset after 2 seconds
    } catch (err) {
      console.error('Failed to copy message:', err)
    }
  }

  const handleStartEdit = (messageId, content) => {
    setEditingMessageId(messageId)
    setEditingContent(content)
  }

  const handleSaveEdit = () => {
    if (onEditMessage && editingContent.trim()) {
      onEditMessage(editingContent.trim())
    }
    setEditingMessageId(null)
    setEditingContent('')
  }

  const handleSendEdit = () => {
    if (onResendMessage && editingContent.trim()) {
      onResendMessage(editingContent.trim())
    }
    setEditingMessageId(null)
    setEditingContent('')
  }

  const handleCancelEdit = () => {
    setEditingMessageId(null)
    setEditingContent('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendEdit()
    } else if (e.key === 'Escape') {
      handleCancelEdit()
    }
  }

  return (
    <>
      {messages.map((message) => (
        <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} group w-full px-4 mb-2`}>
          <div className={`max-w-[70%] rounded-lg p-4 ${
            message.type === 'user' 
              ? 'rounded-br-sm' 
              : 'rounded-bl-sm'
          }`} style={{
            backgroundColor: message.type === 'user' ? 'var(--primary-color)' : 'var(--input-bg)',
            color: 'white',
            minWidth: '200px'
          }}>
            <div className="flex items-start gap-3">
              {message.type === 'ai' && (
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
                  <span className="text-sm font-bold">AI</span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                {editingMessageId === message.id ? (
                  // Inline editing mode
                  <div className="flex flex-col gap-2">
                    <textarea
                      value={editingContent}
                      onChange={(e) => setEditingContent(e.target.value)}
                      onKeyDown={handleKeyDown}
                      className="w-full text-sm leading-relaxed break-words overflow-wrap-anywhere resize-none border-none outline-none bg-transparent text-white"
                      style={{ minHeight: '40px', overflow: 'hidden' }}
                      autoFocus
                      rows={Math.max(1, editingContent.split('\n').length)}
                    />
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={handleSendEdit}
                        className="px-3 py-1 text-xs bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors flex items-center gap-1"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 2L11 13"/>
                          <path d="M22 2L15 22L11 13L2 9L22 2Z"/>
                        </svg>
                        Send
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="px-3 py-1 text-xs bg-gray-600 hover:bg-gray-700 text-white rounded transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  // Normal display mode
                  <div className="text-sm leading-relaxed prose prose-invert max-w-none break-words overflow-wrap-anywhere">
                    <ReactMarkdown>{message.content}</ReactMarkdown>
                  </div>
                )}
              </div>
              {message.type === 'user' && (
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
                  <span className="text-sm font-bold">U</span>
                </div>
              )}
            </div>
          </div>
          
          {/* Action Buttons - Outside the message container */}
          {editingMessageId !== message.id && message.type === 'user' ? (
            // User message buttons (Edit and Resend) - positioned at bottom right
            <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ml-2 self-end">
              <button
                onClick={() => handleStartEdit(message.id, message.content)}
                className="p-1.5 rounded-md hover:bg-gray-700/50 transition-colors"
                style={{ backgroundColor: 'var(--input-bg)' }}
                title="Edit message"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-secondary)' }}>
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </button>
              <button
                onClick={() => onResendMessage && onResendMessage(message.content)}
                className="p-1.5 rounded-md hover:bg-gray-700/50 transition-colors"
                style={{ backgroundColor: 'var(--input-bg)' }}
                title="Resend message"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-secondary)' }}>
                  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
                  <path d="M21 3v5h-5"/>
                  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
                  <path d="M3 21v-5h5"/>
                </svg>
              </button>
            </div>
          ) : !editingMessageId && message.type === 'ai' ? (
            // AI message button (Copy only) - positioned at bottom right
            <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ml-2 self-end">
              <button
                onClick={() => handleCopyMessage(message.id, message.content)}
                className="p-1.5 rounded-md hover:bg-gray-700/50 transition-colors"
                style={{ backgroundColor: 'var(--input-bg)' }}
                title={copiedMessageId === message.id ? 'Copied!' : 'Copy message'}
              >
                {copiedMessageId === message.id ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#10b981' }}>
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-secondary)' }}>
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
                  </svg>
                )}
              </button>
            </div>
          ) : null}
        </div>
      ))}
    </>
  )
}

export default MessageList
