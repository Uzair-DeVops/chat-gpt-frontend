// Application constants
export const APP_CONFIG = {
  name: 'FreeGpt By Uzair',
  version: '1.0.0',
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:8000'
}

// Chat modes
export const CHAT_MODES = [
  { value: 'simple', label: 'Simple Mode' },
  { value: 'deep-search', label: 'Deep Search' },
  { value: 'create-image', label: 'Create Image' },
  { value: 'study-learn', label: 'Study & Learn' }
]

// AI Models
export const AI_MODELS = [
  { 
    value: 'gpt-4', 
    label: 'GPT-4', 
    description: 'Most capable model',
    icon: '🧠'
  },
  { 
    value: 'gpt-4-turbo', 
    label: 'GPT-4 Turbo', 
    description: 'Faster and cheaper',
    icon: '⚡'
  },
  { 
    value: 'gpt-3.5-turbo', 
    label: 'GPT-3.5 Turbo', 
    description: 'Fast and efficient',
    icon: '🚀'
  },
  { 
    value: 'claude-3-opus', 
    label: 'Claude 3 Opus', 
    description: 'Most powerful Claude',
    icon: '🎭'
  },
  { 
    value: 'claude-3-sonnet', 
    label: 'Claude 3 Sonnet', 
    description: 'Balanced performance',
    icon: '🎨'
  },
  { 
    value: 'gemini-pro', 
    label: 'Gemini Pro', 
    description: 'Google\'s advanced model',
    icon: '💎'
  }
]

// MCP Options
export const MCP_OPTIONS = [
  { id: 'openai', name: 'OpenAI API', icon: '🤖' },
  { id: 'gemini', name: 'Google Gemini', icon: '💎' },
  { id: 'claude', name: 'Anthropic Claude', icon: '🧠' }
]

// Tools Options
export const TOOLS_OPTIONS = [
  { 
    id: 'web-search', 
    name: 'Web Search', 
    description: 'Search the internet for real-time information', 
    icon: '🌐',
    category: 'Information'
  },
  { 
    id: 'document-reader', 
    name: 'Document Reader', 
    description: 'Read and analyze documents', 
    icon: '📄',
    category: 'Document'
  },
  { 
    id: 'code-interpreter', 
    name: 'Code Interpreter', 
    description: 'Execute and debug code', 
    icon: '💻',
    category: 'Development'
  },
  { 
    id: 'image-generator', 
    name: 'Image Generator', 
    description: 'Create images from text descriptions', 
    icon: '🎨',
    category: 'Creative'
  },
  { 
    id: 'file-manager', 
    name: 'File Manager', 
    description: 'Upload and manage files', 
    icon: '📁',
    category: 'Utility'
  },
  { 
    id: 'calculator', 
    name: 'Calculator', 
    description: 'Perform mathematical calculations', 
    icon: '🧮',
    category: 'Utility'
  },
  { 
    id: 'translator', 
    name: 'Translator', 
    description: 'Translate text between languages', 
    icon: '🌍',
    category: 'Language'
  },
  { 
    id: 'data-analyzer', 
    name: 'Data Analyzer', 
    description: 'Analyze and visualize data', 
    icon: '📊',
    category: 'Analytics'
  }
]

// Default AI responses for demo
export const DEMO_RESPONSES = [
  "That's an interesting question! Let me help you with that. Based on your query, I can provide some insights and suggestions.",
  "I understand what you're looking for. Here's what I think about your question and some recommendations.",
  "Great question! I'd be happy to assist you with this. Let me break down the key points for you.",
  "I see what you're asking about. This is a common topic, and I can share some valuable information with you.",
  "Thanks for your message! I can definitely help you with this. Here are some thoughts and suggestions.",
  "That's a good point you've raised. Let me provide you with some detailed information on this topic.",
  "I appreciate your question. This is something I can help you understand better. Here's my analysis.",
  "Interesting! I can see why you'd ask about this. Let me give you a comprehensive answer."
]
