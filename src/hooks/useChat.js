import { useState, useEffect, useRef } from 'react'
import { DEMO_RESPONSES, generateId } from '../utils/helpers'

export const useChat = () => {
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [thinkingSteps, setThinkingSteps] = useState([])
  const [currentStep, setCurrentStep] = useState(0)
  const messagesEndRef = useRef(null)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Generate dummy AI response
  const generateDummyResponse = (userMessage) => {
    return DEMO_RESPONSES[Math.floor(Math.random() * DEMO_RESPONSES.length)]
  }

  // Handle sending message
  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage = {
      id: generateId(),
      type: 'user',
      content: inputMessage.trim(),
      timestamp: new Date().toISOString()
    }

    // Add user message
    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)
    setCurrentStep(0)

    // Define thinking steps
    const steps = [
      {
        id: 1,
        title: "Analyzing User Query",
        description: `Identified keywords: "${extractKeywords(inputMessage.trim())}"`,
        status: 'pending',
        icon: 'search'
      },
      {
        id: 2,
        title: "Information Retrieval",
        description: `Searching knowledge base for "${inputMessage.trim().toLowerCase()}"`,
        status: 'pending',
        icon: 'database'
      },
      {
        id: 3,
        title: "Synthesizing Answer",
        description: "Compiling information into a coherent response",
        status: 'pending',
        icon: 'lightbulb'
      }
    ]

    setThinkingSteps(steps)

    // Simulate step-by-step thinking process
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        const nextStep = prev + 1
        if (nextStep <= steps.length) {
          // Mark current step as completed
          setThinkingSteps(prevSteps => 
            prevSteps.map(step => 
              step.id === nextStep 
                ? { ...step, status: 'completed' }
                : step.id < nextStep 
                  ? { ...step, status: 'completed' }
                  : step
            )
          )
          return nextStep
        } else {
          clearInterval(stepInterval)
          return prev
        }
      })
    }, 500)

    // Generate final response after all steps
    setTimeout(() => {
      const aiResponse = {
        id: generateId(),
        type: 'ai',
        content: generateDummyResponse(inputMessage),
        timestamp: new Date().toISOString()
      }
      
      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
      setThinkingSteps([])
      setCurrentStep(0)
    }, 2000)
  }

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  // Clear chat
  const clearChat = () => {
    setMessages([])
    setInputMessage('')
    setIsLoading(false)
    setThinkingSteps([])
    setCurrentStep(0)
  }

  return {
    messages,
    inputMessage,
    setInputMessage,
    isLoading,
    thinkingSteps,
    currentStep,
    messagesEndRef,
    handleSendMessage,
    handleKeyPress,
    clearChat
  }
}

// Helper function to extract keywords (moved here to avoid import issues)
const extractKeywords = (message) => {
  const words = message.toLowerCase().split(' ')
  const stopWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'what', 'how', 'when', 'where', 'why', 'who']
  return words.filter(word => word.length > 2 && !stopWords.includes(word)).slice(0, 3).join('", "')
}
