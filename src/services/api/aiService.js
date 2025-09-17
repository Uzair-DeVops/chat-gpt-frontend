import { apiClient } from './apiClient'
import { authService } from './authService'

// Base API URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export const aiService = {
  // Chat with AI assistant (streaming only)
  chat: async (userInput, userContext = {}, onChunk) => {
    try {
      const token = authService.getToken()
      if (!token) {
        throw new Error('No authentication token found')
      }

      const response = await fetch(`${API_BASE_URL}/ai/chat`, {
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

  // Create minimal user context
  createUserContext: (user, additionalContext = {}) => {
    // Only send response_style and model_preference
    return {
      response_style: additionalContext.response_style || 'concise',
      model_preference: additionalContext.model_preference || 'gpt-4'
    }
  },

  // Get contextual streaming response based on chat mode
  getContextualResponse: async (userInput, user, selectedMode, selectedModel, onChunk) => {
    let response_style = 'concise'
    
    // Set response style based on selected mode
    switch (selectedMode) {
      case 'simple':
        response_style = 'concise'
        break
      case 'deep-search':
        response_style = 'detailed'
        break
      case 'create-image':
        response_style = 'detailed'
        break
      case 'study-learn':
        response_style = 'detailed'
        break
      default:
        response_style = 'concise'
    }

    const userContext = aiService.createUserContext(user, {
      response_style: response_style,
      model_preference: selectedModel
    })

    return await aiService.chat(userInput, userContext, onChunk)
  }
}
