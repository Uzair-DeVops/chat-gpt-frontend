# API Structure Documentation

## Base URL

```
http://localhost:8000
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 1. Health Check

### GET /health

Check if the server is running.

**Response:**

```json
{
  "status": "healthy",
  "message": "Server is running"
}
```

**cURL Command:**

```bash
curl -X GET http://localhost:8000/health
```

---

## 2. User Authentication

### POST /auth/signup

Create a new user account.

**Request Body:**

```json
{
  "email": "user@example.com",
  "username": "username",
  "full_name": "Full Name",
  "password": "password123"
}
```

**Response:**

```json
{
  "id": "83fffa05-856e-49c2-8e84-8ff560ca3791",
  "email": "user@example.com",
  "username": "username",
  "full_name": "Full Name",
  "is_active": true,
  "created_at": "2025-09-17T11:37:31",
  "updated_at": "2025-09-17T11:37:31"
}
```

**cURL Command:**

```bash
curl -X POST http://localhost:8000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "username": "username",
    "full_name": "Full Name",
    "password": "password123"
  }'
```

**Error Responses:**

- `400 Bad Request`: Email or username already exists
- `422 Unprocessable Entity`: Invalid input data

---

### POST /auth/login

Login with email and password.

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": "83fffa05-856e-49c2-8e84-8ff560ca3791",
    "email": "user@example.com",
    "username": "username",
    "full_name": "Full Name",
    "is_active": true,
    "created_at": "2025-09-17T11:37:31",
    "updated_at": "2025-09-17T11:37:31"
  }
}
```

**cURL Command:**

```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

**Error Responses:**

- `401 Unauthorized`: Invalid credentials
- `422 Unprocessable Entity`: Invalid input data

---

## 3. Protected User Endpoints

### GET /auth/me

Get current user information.

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response:**

```json
{
  "id": "83fffa05-856e-49c2-8e84-8ff560ca3791",
  "email": "user@example.com",
  "username": "username",
  "full_name": "Full Name",
  "is_active": true,
  "created_at": "2025-09-17T11:37:31",
  "updated_at": "2025-09-17T11:37:31"
}
```

**cURL Command:**

```bash
curl -X GET http://localhost:8000/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Error Responses:**

- `401 Unauthorized`: Invalid or missing token

---

### GET /auth/users

Get all users (admin endpoint).

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response:**

```json
[
  {
    "id": "83fffa05-856e-49c2-8e84-8ff560ca3791",
    "email": "user1@example.com",
    "username": "user1",
    "full_name": "User One",
    "is_active": true,
    "created_at": "2025-09-17T11:37:31",
    "updated_at": "2025-09-17T11:37:31"
  },
  {
    "id": "a6ebffdc-6917-4336-83e9-d8df8e8fcdca",
    "email": "user2@example.com",
    "username": "user2",
    "full_name": "User Two",
    "is_active": true,
    "created_at": "2025-09-17T11:43:06",
    "updated_at": "2025-09-17T11:43:06"
  }
]
```

**cURL Command:**

```bash
curl -X GET http://localhost:8000/auth/users \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Error Responses:**

- `401 Unauthorized`: Invalid or missing token

---

### GET /auth/users/{user_id}

Get specific user by ID.

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Path Parameters:**

- `user_id` (string): UUID of the user

**Response:**

```json
{
  "id": "83fffa05-856e-49c2-8e84-8ff560ca3791",
  "email": "user@example.com",
  "username": "username",
  "full_name": "Full Name",
  "is_active": true,
  "created_at": "2025-09-17T11:37:31",
  "updated_at": "2025-09-17T11:37:31"
}
```

**cURL Command:**

```bash
curl -X GET http://localhost:8000/auth/users/83fffa05-856e-49c2-8e84-8ff560ca3791 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Error Responses:**

- `401 Unauthorized`: Invalid or missing token
- `404 Not Found`: User not found

---

## Data Models

### User Model

```json
{
  "id": "UUID",
  "email": "string (unique)",
  "username": "string (unique)",
  "full_name": "string",
  "is_active": "boolean",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### UserCreate Model (for signup)

```json
{
  "email": "string",
  "username": "string",
  "full_name": "string",
  "password": "string"
}
```

### UserLogin Model (for login)

```json
{
  "email": "string",
  "password": "string"
}
```

---

## Error Response Format

All errors follow this format:

```json
{
  "detail": "Error message description"
}
```

**Common HTTP Status Codes:**

- `200 OK`: Success
- `400 Bad Request`: Invalid request data
- `401 Unauthorized`: Authentication required or invalid
- `404 Not Found`: Resource not found
- `422 Unprocessable Entity`: Validation error
- `500 Internal Server Error`: Server error

---

## Frontend Integration Examples

### JavaScript/Fetch API

**Login:**

```javascript
const login = async (email, password) => {
  const response = await fetch("http://localhost:8000/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();
  if (response.ok) {
    localStorage.setItem("token", data.access_token);
    return data;
  }
  throw new Error(data.detail);
};
```

**Get Current User:**

```javascript
const getCurrentUser = async () => {
  const token = localStorage.getItem("token");
  const response = await fetch("http://localhost:8000/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.ok) {
    return await response.json();
  }
  throw new Error("Unauthorized");
};
```

**Signup:**

```javascript
const signup = async (userData) => {
  const response = await fetch("http://localhost:8000/auth/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  if (response.ok) {
    return await response.json();
  }
  const error = await response.json();
  throw new Error(error.detail);
};
```

### React Hook Example

```javascript
import { useState, useEffect } from "react";

const useAuth = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));

  const login = async (email, password) => {
    const response = await fetch("http://localhost:8000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    if (response.ok) {
      setToken(data.access_token);
      setUser(data.user);
      localStorage.setItem("token", data.access_token);
    }
    return data;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
  };

  useEffect(() => {
    if (token) {
      fetch("http://localhost:8000/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => setUser(data))
        .catch(() => logout());
    }
  }, [token]);

  return { user, token, login, logout };
};
```

---

## 3. AI Chat

### POST /ai/chat

Chat with the AI assistant. Requires authentication.

**Authentication Required:** ✅ Yes

**Request Body:**

```json
{
  "user_input": "What is Python?",
  "user_context": {
    "user_level": "beginner",
    "domain": "programming",
    "name": "Alex",
    "interests": ["web development", "data science"],
    "response_style": "detailed"
  },
  "stream": false
}
```

**Request Body Fields:**

| Field          | Type    | Required | Description                                |
| -------------- | ------- | -------- | ------------------------------------------ |
| `user_input`   | string  | ✅ Yes   | The user's question or input               |
| `user_context` | object  | ❌ No    | Additional context about the user          |
| `stream`       | boolean | ❌ No    | Enable streaming response (default: false) |

**User Context Fields (Optional):**

| Field             | Type   | Description                                                         |
| ----------------- | ------ | ------------------------------------------------------------------- |
| `user_level`      | string | User expertise level: "beginner", "intermediate", "advanced"        |
| `domain`          | string | Subject domain: "programming", "science", "business", "education"   |
| `name`            | string | User's name for personalization                                     |
| `interests`       | array  | List of user's interests                                            |
| `response_style`  | string | Preferred response style: "formal", "casual", "detailed", "concise" |
| `role`            | string | User's professional role                                            |
| `company`         | string | User's company                                                      |
| `current_project` | string | User's current project                                              |
| `goals`           | array  | User's learning/professional goals                                  |
| `challenges`      | array  | Current challenges the user faces                                   |

**Response (Non-Streaming):**

```json
{
  "response": "Python is a high-level programming language known for its readability and versatility. It's perfect for beginners because...",
  "success": true,
  "error_message": null
}
```

**Response Fields (Non-Streaming):**

| Field           | Type    | Description                        |
| --------------- | ------- | ---------------------------------- |
| `response`      | string  | AI assistant's complete response   |
| `success`       | boolean | Whether the request was successful |
| `error_message` | string  | Error message if request failed    |

**Response (Streaming):**

When `stream: true`, the response is sent as Server-Sent Events (SSE) with chunks:

```
data: {"chunk": "Python is a high-level", "done": false, "success": true, "error_message": null}

data: {"chunk": " programming language", "done": false, "success": true, "error_message": null}

data: {"chunk": "", "done": true, "success": true, "error_message": null}
```

**Streaming Response Fields:**

| Field           | Type    | Description                        |
| --------------- | ------- | ---------------------------------- |
| `chunk`         | string  | Partial response text              |
| `done`          | boolean | Whether streaming is complete      |
| `success`       | boolean | Whether the request was successful |
| `error_message` | string  | Error message if request failed    |

**cURL Commands:**

**Non-Streaming (Complete Response):**

```bash
curl -X POST http://localhost:8000/ai/chat \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -d '{
    "user_input": "How should I start learning Python?",
    "user_context": {
      "user_level": "beginner",
      "domain": "programming",
      "name": "John",
      "interests": ["web development"],
      "response_style": "detailed"
    },
    "stream": false
  }'
```

**Streaming (Real-time Chunks):**

```bash
curl -X POST http://localhost:8000/ai/chat \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -d '{
    "user_input": "How should I start learning Python?",
    "user_context": {
      "user_level": "beginner",
      "domain": "programming",
      "name": "John",
      "interests": ["web development"],
      "response_style": "detailed"
    },
    "stream": true
  }' \
  --no-buffer
```

**JavaScript Examples:**

**Non-Streaming:**

```javascript
const chatWithAI = async (userInput, userContext = {}, stream = false) => {
  const token = localStorage.getItem("token");

  const response = await fetch("http://localhost:8000/ai/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      user_input: userInput,
      user_context: userContext,
      stream: stream,
    }),
  });

  return await response.json();
};

// Usage examples
const simpleQuestion = await chatWithAI("What is machine learning?");
const contextualQuestion = await chatWithAI(
  "How should I structure my database?",
  {
    user_level: "intermediate",
    domain: "programming",
    current_project: "building a web app",
    response_style: "detailed",
  }
);
```

**Streaming:**

```javascript
const chatWithAIStream = async (userInput, userContext = {}, onChunk) => {
  const token = localStorage.getItem("token");

  const response = await fetch("http://localhost:8000/ai/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      user_input: userInput,
      user_context: userContext,
      stream: true,
    }),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let fullResponse = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value);
    const lines = chunk.split("\n");

    for (const line of lines) {
      if (line.startsWith("data: ")) {
        try {
          const data = JSON.parse(line.slice(6));
          if (data.chunk) {
            fullResponse += data.chunk;
            onChunk(data.chunk, fullResponse);
          }
          if (data.done) {
            return fullResponse;
          }
          if (data.error_message) {
            throw new Error(data.error_message);
          }
        } catch (e) {
          console.log("Parse error:", e, "Line:", line);
        }
      }
    }
  }
};

// Usage example
chatWithAIStream(
  "Explain machine learning",
  { user_level: "beginner" },
  (chunk, fullText) => {
    console.log("New chunk:", chunk);
    console.log("Full text so far:", fullText);
    // Update UI with new chunk
    document.getElementById("response").textContent = fullText;
  }
);
```

**Error Responses:**

```json
// No authentication
{
  "detail": "Not authenticated"
}

// Invalid request
{
  "response": "",
  "success": false,
  "error_message": "Error generating response: Invalid input"
}
```

**Features:**

- **Dynamic Instructions**: AI adapts responses based on user context
- **User Identification**: Automatically includes authenticated user information
- **Personalization**: Uses user context for tailored responses
- **Security**: Requires valid JWT token
- **Logging**: Tracks user requests for analytics
- **Unified Streaming**: Both streaming and non-streaming modes use the same underlying streaming mechanism for consistency

**Context Integration:**

The AI automatically receives the following user information from authentication:

- `user_id`: Authenticated user's ID
- `username`: User's username
- `user_email`: User's email
- `user_full_name`: User's full name

These are combined with any additional context provided in the request.

**Implementation Details:**

- **Unified Architecture**: Both streaming and non-streaming responses use the same underlying streaming mechanism (`get_ai_response_stream()`)
- **Streaming Mode**: Chunks are sent as Server-Sent Events (SSE) in real-time
- **Non-Streaming Mode**: All chunks are collected and returned as a complete response
- **Consistent Behavior**: Both modes provide the same AI responses, only the delivery method differs

---

## 4. Conversation Title Generation

### POST /conversation-title/generate

Generate a concise, descriptive title for a conversation based on chat messages. Requires authentication.

**Authentication Required:** ✅ Yes

**Request Body:**

```json
{
  "messages": [
    {
      "role": "user",
      "content": "What is Python programming?"
    },
    {
      "role": "assistant",
      "content": "Python is a high-level programming language known for its readability and simplicity."
    },
    {
      "role": "user",
      "content": "How do I get started with Python?"
    },
    {
      "role": "assistant",
      "content": "To get started with Python, you should first install Python from python.org, then learn basic syntax, variables, and control structures."
    }
  ],
  "user_context": {
    "user_level": "beginner",
    "domain": "programming"
  }
}
```

**Request Body Fields:**

| Field          | Type   | Required | Description                       |
| -------------- | ------ | -------- | --------------------------------- |
| `messages`     | array  | ✅ Yes   | Array of conversation messages    |
| `user_context` | object | ❌ No    | Additional context about the user |

**Message Fields:**

| Field     | Type   | Required | Description                         |
| --------- | ------ | -------- | ----------------------------------- |
| `role`    | string | ✅ Yes   | Message role: "user" or "assistant" |
| `content` | string | ✅ Yes   | Message content text                |

**Response:**

```json
{
  "title": "Getting Started With Python",
  "success": true,
  "error_message": null
}
```

**Response Fields:**

| Field           | Type    | Description                        |
| --------------- | ------- | ---------------------------------- |
| `title`         | string  | Generated conversation title       |
| `success`       | boolean | Whether the request was successful |
| `error_message` | string  | Error message if request failed    |

**cURL Command:**

```bash
curl -X POST http://localhost:8000/conversation-title/generate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -d '{
    "messages": [
      {
        "role": "user",
        "content": "What is Python programming?"
      },
      {
        "role": "assistant",
        "content": "Python is a high-level programming language known for its readability and simplicity."
      },
      {
        "role": "user",
        "content": "How do I get started with Python?"
      },
      {
        "role": "assistant",
        "content": "To get started with Python, you should first install Python from python.org, then learn basic syntax, variables, and control structures."
      }
    ],
    "user_context": {
      "user_level": "beginner",
      "domain": "programming"
    }
  }'
```

**JavaScript Example:**

```javascript
const generateConversationTitle = async (messages, userContext = {}) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    "http://localhost:8000/conversation-title/generate",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        messages: messages,
        user_context: userContext,
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return await response.json();
};

// Usage example
const conversationMessages = [
  { role: "user", content: "What is machine learning?" },
  {
    role: "assistant",
    content:
      "Machine learning is a subset of AI that enables computers to learn from data.",
  },
  { role: "user", content: "How does supervised learning work?" },
  {
    role: "assistant",
    content:
      "Supervised learning uses labeled training data to learn patterns and make predictions.",
  },
];

const titleResult = await generateConversationTitle(conversationMessages, {
  user_level: "intermediate",
  domain: "artificial intelligence",
});

console.log("Generated title:", titleResult.title); // "Machine Learning Basics"
```

**Error Responses:**

```json
// No authentication
{
  "detail": "Not authenticated"
}

// Invalid request
{
  "title": "",
  "success": false,
  "error_message": "Error generating title: Invalid message format"
}
```

**Title Generation Rules:**

The AI agent follows these rules for generating titles:

- **Length**: 3-8 words
- **Style**: Title case (capitalize important words)
- **Specificity**: Descriptive and specific to the conversation topic
- **Avoidance**: Generic titles like "Chat" or "Conversation"
- **Focus**: Main topic or question discussed
- **Tone**: Professional and clear

**Example Generated Titles:**

| Conversation Topic        | Generated Title             |
| ------------------------- | --------------------------- |
| Python programming help   | "Python Programming Help"   |
| Database design questions | "Database Design Questions" |
| Machine learning basics   | "Machine Learning Basics"   |
| Web development tips      | "Web Development Tips"      |
| Code debugging assistance | "Code Debugging Assistance" |

**Features:**

- **Specialized Agent**: Uses a dedicated "Conversation Title Agent" optimized for title generation
- **Context Awareness**: Incorporates user context for better title relevance
- **User Identification**: Automatically includes authenticated user information
- **Security**: Requires valid JWT token
- **Error Handling**: Graceful error handling with descriptive messages
- **Logging**: Tracks title generation requests for analytics

**Context Integration:**

The service automatically receives the following user information from authentication:

- `user_id`: Authenticated user's ID
- `username`: User's username
- `user_email`: User's email
- `user_full_name`: User's full name

These are combined with any additional context provided in the request to generate more relevant titles.

---

## Testing with Postman

1. **Import Collection**: Create a new collection in Postman
2. **Set Base URL**: `http://localhost:8000`
3. **Add Environment Variable**: `token` for storing JWT
4. **Test Flow**:
   - Signup → Login → Get Me → Get Users → AI Chat → Conversation Title
5. **AI Chat Testing**:
   - Use the token from login in Authorization header
   - Test with different user contexts
   - Try both simple and complex requests
   - Test both streaming and non-streaming modes
6. **Conversation Title Testing**:
   - Use the token from login in Authorization header
   - Test with various conversation examples
   - Try different message lengths and topics
   - Verify title generation rules are followed

---

## Notes

- JWT tokens expire after 24 hours
- All timestamps are in UTC format
- Passwords are hashed using bcrypt
- Email and username must be unique
- Server runs on port 8000 by default
- CORS is enabled for all origins
- AI responses are generated using dynamic instructions based on user context
- AI endpoints require authentication for security and user tracking
- User information is automatically included in AI context from JWT token
- AI responses are personalized based on provided user context
- Conversation title generation uses a specialized AI agent optimized for concise title creation
- Conversation title agent follows specific rules: 3-8 words, title case, topic-specific
- Both AI chat and conversation title modules are separate but share authentication and user context
- All protected endpoints automatically inject user information from JWT token
- Streaming AI responses use Server-Sent Events (SSE) for real-time delivery
- Non-streaming AI responses collect all chunks before returning complete response
