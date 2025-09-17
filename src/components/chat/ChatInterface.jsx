import React from 'react'
import { useChat } from '../../hooks/useChat'
import MessageList from './MessageList'
import MessageInput from './MessageInput'
import ThinkingProcess from './ThinkingProcess'

const ChatInterface = () => {
  const {
    messages,
    inputMessage,
    setInputMessage,
    isLoading,
    thinkingSteps,
    messagesEndRef,
    handleSendMessage,
    handleKeyPress
  } = useChat()

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Messages Area */}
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
            <MessageList messages={messages} />
            {isLoading && <ThinkingProcess steps={thinkingSteps} />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>
      
      {/* Input Area */}
      <div className="p-6">
        <div className="w-full max-w-4xl mx-auto">
          <MessageInput
            value={inputMessage}
            onChange={setInputMessage}
            onSend={handleSendMessage}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
          />
        </div>
      </div>
    </div>
  )
}

export default ChatInterface
