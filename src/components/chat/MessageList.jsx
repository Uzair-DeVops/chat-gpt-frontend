import React from 'react'
import { formatTimestamp } from '../../utils/helpers'

const MessageList = ({ messages }) => {
  return (
    <>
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
                  {formatTimestamp(message.timestamp)}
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
    </>
  )
}

export default MessageList
