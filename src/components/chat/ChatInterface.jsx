import React, { useCallback } from 'react'
import ReactMarkdown from 'react-markdown'
import { useChat } from '../../hooks/useChat'
import MessageList from './MessageList'
import MessageInput from './MessageInput'
import ThinkingProcess from './ThinkingProcess'

const ChatInterface = ({ user, selectedMode, selectedModel, onConversationData }) => {
  const {
    messages,
    inputMessage,
    setInputMessage,
    isLoading,
    thinkingSteps,
    messagesEndRef,
    handleSendMessage,
    handleKeyPress,
    streamingResponse,
    isStreaming,
    stopAIResponse,
    conversations,
    currentConversationId,
    loadConversation,
    loadConversations,
    clearChat,
    isLoadingConversations,
    isLoadingConversation
  } = useChat(user, selectedMode, selectedModel)

  // Handle edit message - populate input with message content
  const handleEditMessage = useCallback((messageContent) => {
    setInputMessage(messageContent)
  }, [setInputMessage])

  // Handle resend message - populate input and trigger send
  const handleResendMessage = useCallback((messageContent) => {
    setInputMessage(messageContent)
    // Trigger send after a brief delay to ensure input is updated
    setTimeout(() => {
      handleSendMessage()
    }, 100)
  }, [setInputMessage, handleSendMessage])

  // Pass conversation data to parent component
  React.useEffect(() => {
    if (onConversationData) {
      onConversationData({
        conversations,
        currentConversationId,
        loadConversation,
        loadConversations,
        clearChat,
        isLoadingConversations,
        isLoadingConversation
      })
    }
  }, [conversations, currentConversationId, loadConversation, loadConversations, onConversationData, isLoadingConversations, isLoadingConversation])

  return (
    <div className="flex-1 flex flex-col h-screen relative">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-32">
         {isLoadingConversation ? (
           <div className="flex items-center justify-center h-full">
             <div className="text-center" style={{ color: 'var(--text-secondary)' }}>
               <div className="flex items-center justify-center mb-4">
                 <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
               </div>
               <h2 className="text-xl font-semibold text-white mb-2">Loading conversation...</h2>
               <p>Please wait while we fetch your chat history</p>
             </div>
           </div>
         ) : messages.length === 0 ? (
           <div className="flex items-center justify-center h-full">
             <div className="text-center" style={{ color: 'var(--text-secondary)' }}>
               <h2 className="text-3xl font-bold text-white mb-2">Welcome to AI Chat!</h2>
               <p>Loading your personalized greeting...</p>
             </div>
           </div>
         ) : (
          <div className="space-y-4 w-full max-w-4xl mx-auto">
            <MessageList 
              messages={messages} 
              onEditMessage={handleEditMessage}
              onResendMessage={handleResendMessage}
            />
            {isStreaming && streamingResponse && (
              <div className="flex justify-start w-full px-4">
                <div className="max-w-[70%] bg-gray-800 rounded-lg rounded-bl-sm p-4 border border-gray-700" style={{ minWidth: '200px' }}>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-white text-sm">smart_toy</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm leading-relaxed prose prose-invert max-w-none break-words overflow-wrap-anywhere">
                        <ReactMarkdown>{streamingResponse}</ReactMarkdown>
                        <span className="animate-pulse">|</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {isLoading && !isStreaming && <ThinkingProcess />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>
      
      {/* Fixed Input Area */}
      <div 
        className="fixed bottom-0 right-0 p-6 bg-gradient-to-t from-gray-900 via-gray-900 to-transparent z-30 transition-all duration-300"
        style={{ left: 'var(--sidebar-width, 320px)' }}
      >
        <div className="w-full max-w-4xl mx-auto">
          <MessageInput
            value={inputMessage}
            onChange={setInputMessage}
            onSend={handleSendMessage}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
            isStreaming={isStreaming}
            onStop={stopAIResponse}
          />
        </div>
      </div>
    </div>
  )
}

export default ChatInterface
