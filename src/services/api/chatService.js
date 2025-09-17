import { apiClient } from './apiClient'

export const chatService = {
  // Send streaming message to AI (as per API docs)
  sendStreamingMessageToAI: async (userInput, userContext = {}, onChunk) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        throw new Error('No authentication token found')
      }

      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          user_input: userInput,
          user_context: userContext,
          stream: true
        })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let fullResponse = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        const lines = chunk.split('\n')

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6))
              if (data.chunk) {
                fullResponse += data.chunk
                onChunk(data.chunk, fullResponse)
              }
              if (data.done) {
                return fullResponse
              }
              if (data.error_message) {
                throw new Error(data.error_message)
              }
            } catch (e) {
              console.log('Parse error:', e, 'Line:', line)
            }
          }
        }
      }

      return fullResponse
    } catch (error) {
      console.error('AI streaming chat error:', error)
      throw error
    }
  },

  // Generate conversation title and create conversation (as per API docs)
  generateConversationTitle: async (messages, userContext = {}) => {
    try {
      const response = await apiClient.post('/conversation-title/generate', {
        messages: messages.map(msg => ({
          role: msg.role,
          content: msg.content
        })),
        user_context: {
          level: 'beginner',
          domain: 'general',
          ...userContext
        }
      })
      return response.data
    } catch (error) {
      console.error('Failed to generate conversation title:', error)
      throw error
    }
  },

  // Get user's conversations (as per API docs)
  getConversations: async () => {
    try {
      const response = await apiClient.get('/conversations/')
      return response.data
    } catch (error) {
      console.error('Failed to load conversations:', error)
      return []
    }
  },

  // Get conversation messages (as per API docs)
  getConversationMessages: async (conversationId) => {
    try {
      const response = await apiClient.get(`/conversations/${conversationId}/messages`)
      return response.data
    } catch (error) {
      console.error('Failed to load conversation messages:', error)
      throw error
    }
  },

  // Update conversation title (as per API docs)
  updateConversationTitle: async (conversationId, title) => {
    try {
      const response = await apiClient.put(`/conversations/${conversationId}/title`, { title })
      return response.data
    } catch (error) {
      console.error('Failed to update conversation title:', error)
      throw error
    }
  },

  // Delete conversation (as per API docs)
  deleteConversation: async (conversationId) => {
    try {
      const response = await apiClient.delete(`/conversations/${conversationId}`)
      return response.data
    } catch (error) {
      console.error('Failed to delete conversation:', error)
      throw error
    }
  }
}
