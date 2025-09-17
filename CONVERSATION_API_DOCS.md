# Conversation API Documentation

This document provides comprehensive documentation for the Conversation API, including all endpoints, data models, and implementation examples that the frontend needs to integrate with the backend.

## Table of Contents

1. [Authentication](#authentication)
2. [AI Chat Endpoints](#ai-chat-endpoints)
3. [Conversation Title Generation](#conversation-title-generation)
4. [Conversation Management](#conversation-management)
5. [Data Models](#data-models)
6. [Complete Flow Examples](#complete-flow-examples)
7. [Error Handling](#error-handling)
8. [Best Practices](#best-practices)

## Authentication

All endpoints require JWT authentication. Include the token in the Authorization header:

```javascript
const headers = {
  Authorization: `Bearer ${jwt_token}`,
  "Content-Type": "application/json",
};
```

### Getting a Token

```javascript
// Login endpoint
const response = await fetch("/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    username: "your_username",
    password: "your_password",
  }),
});

const data = await response.json();
const token = data.access_token;
```

## AI Chat Endpoints

### POST `/ai/chat`

Chat with the AI assistant. Supports both streaming and non-streaming responses.

#### Request Body

```typescript
interface AIRequest {
  user_input: string;
  user_context?: {
    // User information (automatically added by backend)
    user_id?: string;
    username?: string;
    user_email?: string;
    user_full_name?: string;

    // Conversation context
    conversation_id?: string; // Use for existing conversations
    temporary_messages?: Array<{
      // Use for new conversations (first 4 messages)
      role: "user" | "assistant";
      content: string;
      timestamp: string;
    }>;

    // Additional user context
    level?: string;
    domain?: string;
    interests?: string[];
    [key: string]: any;
  };
  stream?: boolean; // Default: false
}
```

#### Response (Non-streaming)

```typescript
interface AIResponse {
  response: string;
  success: boolean;
  error_message?: string;
}
```

#### Response (Streaming)

Server-Sent Events (SSE) format:

```
data: {"chunk": "Hello", "done": false, "success": true}

data: {"chunk": " there!", "done": false, "success": true}

data: {"chunk": "", "done": true, "success": true}
```

#### Examples

**New Conversation (First 4 Messages)**

```javascript
// Message 1
const response1 = await fetch("/ai/chat", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    user_input: "Hello! Can you explain machine learning?",
    user_context: {
      temporary_messages: [], // Empty for first message
    },
    stream: false,
  }),
});

const data1 = await response1.json();
// Frontend should store: {role: "user", content: "Hello! Can you explain machine learning?", timestamp: "..."}
// Frontend should store: {role: "assistant", content: data1.response, timestamp: "..."}

// Message 2
const response2 = await fetch("/ai/chat", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    user_input: "Can you give me a simple example?",
    user_context: {
      temporary_messages: [
        {
          role: "user",
          content: "Hello! Can you explain machine learning?",
          timestamp: "...",
        },
        { role: "assistant", content: data1.response, timestamp: "..." },
      ],
    },
    stream: false,
  }),
});
```

**Existing Conversation (After Conversation Created)**

```javascript
const response = await fetch("/ai/chat", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    user_input: "What was the first thing I asked you?",
    user_context: {
      conversation_id: "b6a6ac9f-d00a-431f-a9c7-3077dab90f05",
    },
    stream: false,
  }),
});
```

**Streaming Response**

```javascript
const response = await fetch("/ai/chat", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    user_input: "Explain quantum computing",
    user_context: {
      conversation_id: "b6a6ac9f-d00a-431f-a9c7-3077dab90f05",
    },
    stream: true,
  }),
});

const reader = response.body.getReader();
const decoder = new TextDecoder();

while (true) {
  const { done, value } = await reader.read();
  if (done) break;

  const chunk = decoder.decode(value);
  const lines = chunk.split("\n");

  for (const line of lines) {
    if (line.startsWith("data: ")) {
      const data = JSON.parse(line.slice(6));
      if (data.chunk) {
        // Display chunk to user
        displayChunk(data.chunk);
      }
      if (data.done) {
        // Streaming complete
        break;
      }
    }
  }
}
```

## Conversation Title Generation

### POST `/conversation-title/generate`

Generate a conversation title and create a conversation in the database.

#### Request Body

```typescript
interface ConversationTitleRequest {
  messages: Array<{
    role: "user" | "assistant";
    content: string;
  }>;
  user_context?: {
    // User information (automatically added by backend)
    user_id?: string;
    username?: string;
    user_email?: string;
    user_full_name?: string;

    // Additional context
    level?: string;
    domain?: string;
    interests?: string[];
    [key: string]: any;
  };
}
```

#### Response

```typescript
interface ConversationTitleResponse {
  title: string;
  success: boolean;
  error_message?: string;
  conversation_id?: string; // UUID of created conversation
}
```

#### Example

```javascript
const response = await fetch("/conversation-title/generate", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    messages: [
      { role: "user", content: "Hello! Can you explain machine learning?" },
      { role: "assistant", content: "Sure! Machine learning is..." },
      { role: "user", content: "Can you give me a simple example?" },
      { role: "assistant", content: "Here's a simple example..." },
    ],
    user_context: {
      level: "beginner",
      domain: "programming",
    },
  }),
});

const data = await response.json();
// data.title = "Machine Learning Basics and Examples"
// data.conversation_id = "b6a6ac9f-d00a-431f-a9c7-3077dab90f05"
```

## Conversation Management

### GET `/conversations/`

Get all conversations for the authenticated user.

#### Response

```typescript
interface ConversationResponse {
  id: string; // UUID
  title: string;
  user_id: string; // UUID
  is_active: boolean;
  created_at: string; // ISO datetime
  updated_at: string; // ISO datetime
  message_count?: number;
}
```

#### Example

```javascript
const response = await fetch("/conversations/", {
  method: "GET",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
});

const conversations = await response.json();
// Returns array of ConversationResponse objects
```

### GET `/conversations/{conversation_id}`

Get a specific conversation by ID.

#### Example

```javascript
const response = await fetch(
  "/conversations/b6a6ac9f-d00a-431f-a9c7-3077dab90f05",
  {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  }
);

const conversation = await response.json();
```

### GET `/conversations/{conversation_id}/messages`

Get all messages for a specific conversation.

#### Response

```typescript
interface MessageResponse {
  id: string; // UUID
  role: "user" | "assistant";
  content: string;
  conversation_id: string; // UUID
  created_at: string; // ISO datetime
}
```

#### Example

```javascript
const response = await fetch(
  "/conversations/b6a6ac9f-d00a-431f-a9c7-3077dab90f05/messages",
  {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  }
);

const messages = await response.json();
// Returns array of MessageResponse objects
```

### PUT `/conversations/{conversation_id}/title`

Update the title of a conversation.

#### Request Body

```typescript
interface ConversationUpdate {
  title: string;
}
```

#### Example

```javascript
const response = await fetch(
  "/conversations/b6a6ac9f-d00a-431f-a9c7-3077dab90f05/title",
  {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: "Updated Conversation Title",
    }),
  }
);
```

### DELETE `/conversations/{conversation_id}`

Delete a conversation.

#### Example

```javascript
const response = await fetch(
  "/conversations/b6a6ac9f-d00a-431f-a9c7-3077dab90f05",
  {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  }
);
```

## Data Models

### User Context Structure

```typescript
interface UserContext {
  // User information (automatically added by backend)
  user_id?: string;
  username?: string;
  user_email?: string;
  user_full_name?: string;

  // Conversation management
  conversation_id?: string; // For existing conversations
  temporary_messages?: TemporaryMessage[]; // For new conversations

  // User preferences (optional)
  level?: string; // e.g., "beginner", "intermediate", "advanced"
  domain?: string; // e.g., "programming", "science", "business"
  interests?: string[];
  language?: string;
  timezone?: string;

  // Custom fields
  [key: string]: any;
}

interface TemporaryMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
```

## Complete Flow Examples

### Frontend State Management

```javascript
class ConversationManager {
  constructor(token) {
    this.token = token;
    this.temporaryMessages = [];
    this.currentConversationId = null;
  }

  // Send message to AI
  async sendMessage(userInput, userContext = {}) {
    const requestBody = {
      user_input: userInput,
      user_context: {
        ...userContext,
        temporary_messages: this.currentConversationId
          ? undefined
          : this.temporaryMessages,
        conversation_id: this.currentConversationId,
      },
      stream: false,
    };

    const response = await fetch("/ai/chat", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    const data = await response.json();

    if (!this.currentConversationId) {
      // Add to temporary messages
      this.temporaryMessages.push({
        role: "user",
        content: userInput,
        timestamp: new Date().toISOString(),
      });
      this.temporaryMessages.push({
        role: "assistant",
        content: data.response,
        timestamp: new Date().toISOString(),
      });
    }

    return data;
  }

  // Create conversation after 4 messages
  async createConversation() {
    if (this.temporaryMessages.length < 4) {
      throw new Error("Need at least 4 messages to create conversation");
    }

    const response = await fetch("/conversation-title/generate", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: this.temporaryMessages,
        user_context: {
          level: "beginner",
          domain: "programming",
        },
      }),
    });

    const data = await response.json();
    this.currentConversationId = data.conversation_id;
    this.temporaryMessages = []; // Clear temporary messages

    return data;
  }

  // Get all conversations
  async getConversations() {
    const response = await fetch("/conversations/", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "application/json",
      },
    });

    return await response.json();
  }

  // Get conversation messages
  async getConversationMessages(conversationId) {
    const response = await fetch(`/conversations/${conversationId}/messages`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "application/json",
      },
    });

    return await response.json();
  }
}
```

### Usage Example

```javascript
// Initialize conversation manager
const conversationManager = new ConversationManager(jwtToken);

// First 4 messages (temporary)
const response1 = await conversationManager.sendMessage(
  "Hello! Can you explain machine learning?"
);
const response2 = await conversationManager.sendMessage(
  "Can you give me a simple example?"
);
const response3 = await conversationManager.sendMessage(
  "What are the main types of machine learning?"
);
const response4 = await conversationManager.sendMessage(
  "How do I get started with machine learning?"
);

// Create conversation (this will generate a title and save all messages)
const conversation = await conversationManager.createConversation();
console.log(`Conversation created: ${conversation.title}`);
console.log(`Conversation ID: ${conversation.conversation_id}`);

// Subsequent messages (saved to database)
const response5 = await conversationManager.sendMessage(
  "What programming language should I learn first?"
);

// Get all conversations
const conversations = await conversationManager.getConversations();
console.log("All conversations:", conversations);

// Get messages for a specific conversation
const messages = await conversationManager.getConversationMessages(
  conversation.conversation_id
);
console.log("Conversation messages:", messages);
```

## Error Handling

### Common HTTP Status Codes

- `200 OK`: Request successful
- `400 Bad Request`: Invalid request data
- `401 Unauthorized`: Invalid or missing JWT token
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

### Error Response Format

```typescript
interface ErrorResponse {
  detail: string;
  status_code: number;
}
```

### Example Error Handling

```javascript
async function sendMessage(userInput) {
  try {
    const response = await fetch("/ai/chat", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_input: userInput,
        user_context: { temporary_messages: [] },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`API Error: ${errorData.detail}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error sending message:", error);
    // Handle error appropriately
    throw error;
  }
}
```

## Best Practices

### 1. State Management

- Use a state management library (Redux, Zustand, etc.) to manage conversation state
- Keep temporary messages in memory until conversation is created
- Clear temporary messages after successful conversation creation

### 2. Error Handling

- Always handle network errors gracefully
- Implement retry logic for failed requests
- Show user-friendly error messages

### 3. Performance

- Implement message pagination for long conversations
- Use streaming for real-time responses
- Cache conversation lists and frequently accessed data

### 4. User Experience

- Show typing indicators during AI responses
- Implement message timestamps
- Allow users to edit conversation titles
- Provide conversation search functionality

### 5. Security

- Never store JWT tokens in localStorage (use httpOnly cookies)
- Validate all user inputs on the frontend
- Implement proper error logging

### 6. Conversation Flow

```javascript
// Recommended flow
const conversationFlow = {
  // Step 1: First 4 messages (temporary)
  temporary: {
    maxMessages: 4,
    storeInMemory: true,
    noDatabaseSave: true,
  },

  // Step 2: Create conversation
  createConversation: {
    trigger: "after4thMessage",
    generateTitle: true,
    saveToDatabase: true,
  },

  // Step 3: Subsequent messages
  persistent: {
    useConversationId: true,
    saveToDatabase: true,
    includeHistory: true,
  },
};
```

## Testing

### Test the Complete Flow

```javascript
async function testCompleteFlow() {
  const manager = new ConversationManager(token);

  // Test temporary messages
  console.log("Testing temporary messages...");
  await manager.sendMessage("What is AI?");
  await manager.sendMessage("How does it work?");
  await manager.sendMessage("Give me an example");
  await manager.sendMessage("What are the applications?");

  // Test conversation creation
  console.log("Creating conversation...");
  const conversation = await manager.createConversation();
  console.log("Created:", conversation.title);

  // Test persistent messages
  console.log("Testing persistent messages...");
  const response = await manager.sendMessage(
    "What was the first thing I asked?"
  );
  console.log("AI remembers:", response.response.includes("What is AI"));

  // Test conversation retrieval
  console.log("Getting conversations...");
  const conversations = await manager.getConversations();
  console.log("Total conversations:", conversations.length);

  // Test message retrieval
  console.log("Getting messages...");
  const messages = await manager.getConversationMessages(
    conversation.conversation_id
  );
  console.log("Total messages:", messages.length);
}
```

This documentation provides everything the frontend needs to implement the complete conversation flow with proper memory management and user experience.
