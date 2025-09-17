import { useState, useEffect, useRef, useCallback } from 'react'
import { chatService } from '../services/api/chatService'
import { generateId } from '../utils/helpers'

export const useChat = (user = null, selectedMode = 'simple', selectedModel = 'gpt-4') => {
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [streamingResponse, setStreamingResponse] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const [shouldStop, setShouldStop] = useState(false)
  const [currentConversationId, setCurrentConversationId] = useState(null)
  const [temporaryMessages, setTemporaryMessages] = useState([]) // As per API docs
  const [conversations, setConversations] = useState([])
  const [isLoadingConversations, setIsLoadingConversations] = useState(false)
  const [isLoadingConversation, setIsLoadingConversation] = useState(false)
  const messagesEndRef = useRef(null)

  // Add welcome message when user is available and no messages exist (but not when loading existing conversation)
  useEffect(() => {
    console.log('Welcome message useEffect triggered:', { user: !!user, messagesLength: messages.length, currentConversationId })
    if (user && messages.length === 0 && !currentConversationId) {
      const userName = user.full_name || user.username || 'there'
      const welcomeMessage = {
        id: generateId(),
        type: 'ai',
        content: `Hello ${userName}! 👋 How can I help you today?`,
        timestamp: new Date().toISOString()
      }
      console.log('Setting welcome message:', welcomeMessage)
      setMessages([welcomeMessage])
    }
  }, [user, currentConversationId])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Load conversations on mount
  useEffect(() => {
    if (user) {
      loadConversations()
      loadTemporaryMessagesFromStorage()
    }
  }, [user])

  // Load temporary messages from localStorage (as per API docs)
  const loadTemporaryMessagesFromStorage = () => {
    try {
      const stored = localStorage.getItem('temporaryMessages')
      if (stored) {
        const parsedMessages = JSON.parse(stored)
        setTemporaryMessages(parsedMessages)
      }
    } catch (error) {
      console.error('Failed to load temporary messages from storage:', error)
    }
  }

  // Save temporary messages to localStorage (as per API docs)
  const saveTemporaryMessagesToStorage = (messages) => {
    try {
      localStorage.setItem('temporaryMessages', JSON.stringify(messages))
    } catch (error) {
      console.error('Failed to save temporary messages to storage:', error)
    }
  }

  // Clear temporary messages from localStorage (as per API docs)
  const clearTemporaryMessagesFromStorage = () => {
    try {
      localStorage.removeItem('temporaryMessages')
    } catch (error) {
      console.error('Failed to clear temporary messages from storage:', error)
    }
  }

  // Load conversations
  const loadConversations = useCallback(async () => {
    setIsLoadingConversations(true)
    try {
      const conversationsData = await chatService.getConversations()
      setConversations(conversationsData)
    } catch (error) {
      console.error('Failed to load conversations:', error)
    } finally {
      setIsLoadingConversations(false)
    }
  }, [])

  // Load conversations silently (no loading indicator)
  const loadConversationsSilently = useCallback(async () => {
    try {
      const conversationsData = await chatService.getConversations()
      setConversations(conversationsData)
    } catch (error) {
      console.error('Failed to load conversations silently:', error)
    }
  }, [])

  // Check if we should create conversation (after 4 messages as per API docs)
  const shouldCreateConversation = () => {
    return temporaryMessages.length >= 4 // 2 user + 2 AI messages
  }

  // Create conversation with AI-generated title (as per API docs)
  const createConversation = async () => {
    try {
      if (temporaryMessages.length < 4) {
        throw new Error('Need at least 4 messages to create conversation')
      }

      // Use the API docs pattern for conversation creation
      const titleResponse = await chatService.generateConversationTitle(
        temporaryMessages,
        {
          level: 'beginner',
          domain: 'general'
        }
      )
      
      if (titleResponse.success) {
        setCurrentConversationId(titleResponse.conversation_id)
        setTemporaryMessages([]) // Clear temporary messages as per API docs
        clearTemporaryMessagesFromStorage() // Clear from localStorage
        
        // Immediately refresh conversations list to show new conversation (silently)
        await loadConversationsSilently()
        
        console.log(`Created conversation: "${titleResponse.title}" with ID: ${titleResponse.conversation_id}`)
        return titleResponse.conversation_id
      } else {
        throw new Error(titleResponse.error_message || 'Failed to generate title')
      }
    } catch (error) {
      console.error('Failed to create conversation:', error)
      throw error
    }
  }

  // Load conversation (as per API docs)
  const loadConversation = useCallback(async (conversationId) => {
    setIsLoadingConversation(true)
    try {
      console.log('Loading conversation:', conversationId)
      
      // Set conversation ID first to prevent welcome message from showing
      setCurrentConversationId(conversationId)
      
      // Get conversation messages using the correct API endpoint
      const messages = await chatService.getConversationMessages(conversationId)
      console.log('Loaded messages:', messages)
      
      // Format messages for UI
      const formattedMessages = messages.map(msg => ({
        id: msg.id,
        type: msg.role,
        content: msg.content,
        timestamp: msg.created_at
      }))
      
      console.log('Formatted messages:', formattedMessages)
      console.log('Setting messages to:', formattedMessages)
      setMessages(formattedMessages)
      setTemporaryMessages([]) // Clear temporary messages when loading existing conversation
      clearTemporaryMessagesFromStorage() // Clear from localStorage
    } catch (error) {
      console.error('Failed to load conversation:', error)
      // Reset conversation ID on error
      setCurrentConversationId(null)
    } finally {
      setIsLoadingConversation(false)
    }
  }, [])

  // Get AI streaming response from backend (as per API docs)
  const getAIResponse = async (userMessage) => {
    try {
      if (!user) {
        throw new Error('User not authenticated')
      }
      
      setIsStreaming(true)
      setStreamingResponse('')
      setShouldStop(false)
      
      // Build user context as per API docs
      const userContext = {
        conversation_id: currentConversationId,
        temporary_messages: currentConversationId ? undefined : temporaryMessages,
        level: 'beginner',
        domain: 'general',
        response_style: selectedMode === 'simple' ? 'concise' : 'detailed',
        model_preference: selectedModel
      }
      
      const fullResponse = await chatService.sendStreamingMessageToAI(
        userMessage,
        userContext,
        (chunk, fullText) => {
          if (!shouldStop) {
            setStreamingResponse(fullText)
          }
        }
      )
      
      setIsStreaming(false)
      setStreamingResponse('')
      return shouldStop ? streamingResponse : fullResponse
    } catch (error) {
      console.error('AI API Error:', error)
      setIsStreaming(false)
      setStreamingResponse('')
      return `I apologize, but I'm having trouble connecting to the AI service right now. Please try again in a moment.\n\nError: ${error.message}`
    }
  }

  // Handle sending message (as per API docs pattern)
  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage = {
      id: generateId(),
      type: 'user',
      content: inputMessage.trim(),
      timestamp: new Date().toISOString()
    }

    // Add user message to UI
    setMessages(prev => [...prev, userMessage])
    
    // Add to temporary messages (as per API docs)
    const newTemporaryMessages = [...temporaryMessages, {
      role: 'user',
      content: inputMessage.trim(),
      timestamp: new Date().toISOString()
    }]
    setTemporaryMessages(newTemporaryMessages)
    saveTemporaryMessagesToStorage(newTemporaryMessages)

    const messageContent = inputMessage.trim()
    setInputMessage('')
    setIsLoading(true)

    // Get AI response
    setTimeout(async () => {
      try {
        const aiResponseText = await getAIResponse(messageContent)
        const aiResponse = {
          id: generateId(),
          type: 'ai',
          content: aiResponseText,
          timestamp: new Date().toISOString()
        }

        // Add AI response to UI
        setMessages(prev => [...prev, aiResponse])
        
        // Add to temporary messages (as per API docs)
        const updatedTemporaryMessages = [...newTemporaryMessages, {
          role: 'assistant',
          content: aiResponseText,
          timestamp: new Date().toISOString()
        }]
        setTemporaryMessages(updatedTemporaryMessages)
        saveTemporaryMessagesToStorage(updatedTemporaryMessages)

        // Check if we should create conversation (after 4 messages as per API docs)
        if (updatedTemporaryMessages.length >= 4) {
          console.log('Creating conversation with', updatedTemporaryMessages.length, 'messages')
          // Create conversation in background without showing loading indicator
          createConversation()
            .then((conversationId) => {
              console.log('Conversation created successfully:', conversationId)
            })
            .catch(error => {
              console.error('Failed to create conversation:', error)
            })
        }

      } catch (error) {
        console.error('Error getting AI response:', error)
        const errorResponse = {
          id: generateId(),
          type: 'ai',
          content: `I apologize, but I encountered an error: ${error.message}. Please try again.`,
          timestamp: new Date().toISOString()
        }
        setMessages(prev => [...prev, errorResponse])
        setTemporaryMessages(prev => [...prev, {
          role: 'assistant',
          content: errorResponse.content,
          timestamp: errorResponse.timestamp
        }])
      } finally {
        setIsLoading(false)
      }
    }, 1000)
  }

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  // Stop AI response
  const stopAIResponse = () => {
    setShouldStop(true)
    setIsStreaming(false)
    setIsLoading(false)
  }

  // Clear chat
  const clearChat = useCallback(() => {
    setMessages([])
    setInputMessage('')
    setIsLoading(false)
    setCurrentConversationId(null)
    setTemporaryMessages([]) // Clear temporary messages as per API docs
    clearTemporaryMessagesFromStorage() // Clear from localStorage
  }, [])

  return {
    messages,
    inputMessage,
    setInputMessage,
    isLoading,
    messagesEndRef,
    handleSendMessage,
    handleKeyPress,
    clearChat,
    streamingResponse,
    isStreaming,
    stopAIResponse,
    // Conversation-related exports (as per API docs)
    conversations,
    currentConversationId,
    loadConversation,
    loadConversations,
    loadConversationsSilently,
    isLoadingConversations,
    isLoadingConversation,
    temporaryMessages, // Export for debugging/monitoring
    createConversation // Export for manual conversation creation
  }
}

