# Conversation Management API Requirements

## Overview
This document outlines the backend API endpoints needed to support the conversation management system implemented in the frontend.

## Database Schema

### Conversations Table
```sql
CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Messages Table
```sql
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    role VARCHAR(10) NOT NULL, -- 'user' or 'ai'
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    metadata JSONB DEFAULT '{}'::jsonb
);
```

## Required API Endpoints

### 1. Create Conversation
**POST** `/conversations`

**Request Body:**
```json
{
  "title": "Chat about Python Programming"
}
```

**Response:**
```json
{
  "id": "uuid",
  "user_id": "uuid", 
  "title": "Chat about Python Programming",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T10:30:00Z"
}
```

### 2. Get User Conversations
**GET** `/conversations`

**Response:**
```json
[
  {
    "id": "uuid",
    "user_id": "uuid",
    "title": "Chat about Python Programming", 
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:35:00Z"
  }
]
```

### 3. Get Conversation with Messages
**GET** `/conversations/{conversation_id}`

**Response:**
```json
{
  "id": "uuid",
  "user_id": "uuid",
  "title": "Chat about Python Programming",
  "created_at": "2024-01-15T10:30:00Z", 
  "updated_at": "2024-01-15T10:35:00Z",
  "messages": [
    {
      "id": "uuid",
      "conversation_id": "uuid",
      "role": "user",
      "content": "What is Python?",
      "created_at": "2024-01-15T10:30:00Z",
      "metadata": {}
    },
    {
      "id": "uuid",
      "conversation_id": "uuid", 
      "role": "ai",
      "content": "Python is a programming language...",
      "created_at": "2024-01-15T10:30:05Z",
      "metadata": {}
    }
  ]
}
```

### 4. Add Message to Conversation
**POST** `/conversations/{conversation_id}/messages`

**Request Body:**
```json
{
  "role": "user",
  "content": "Tell me more about Python",
  "metadata": {
    "chat_mode": "simple",
    "model": "gpt-4"
  }
}
```

**Response:**
```json
{
  "id": "uuid",
  "conversation_id": "uuid",
  "role": "user", 
  "content": "Tell me more about Python",
  "created_at": "2024-01-15T10:36:00Z",
  "metadata": {
    "chat_mode": "simple",
    "model": "gpt-4"
  }
}
```

### 5. Update Conversation Title
**PUT** `/conversations/{conversation_id}`

**Request Body:**
```json
{
  "title": "Updated Conversation Title"
}
```

**Response:**
```json
{
  "id": "uuid",
  "user_id": "uuid",
  "title": "Updated Conversation Title",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T10:40:00Z"
}
```

### 6. Delete Conversation
**DELETE** `/conversations/{conversation_id}`

**Response:**
```json
{
  "message": "Conversation deleted successfully"
}
```

## Authentication
All endpoints require JWT authentication via the `Authorization: Bearer <token>` header.

## Error Responses
Standard error format:
```json
{
  "detail": "Error message description"
}
```

## Implementation Notes

1. **User Isolation**: Users can only access their own conversations
2. **Cascade Delete**: Deleting a conversation should delete all associated messages
3. **Timestamp Updates**: The `updated_at` field should be updated when messages are added
4. **Metadata Support**: Store chat mode, model, and other context in message metadata
5. **Existing API Integration**: The conversation title generation endpoint already exists at `/conversation-title/generate`

## Frontend Integration (As Per API Documentation)

The frontend has been updated to follow the exact API documentation pattern:

### 1. Temporary Messages Pattern
- Store messages in `temporaryMessages` array until 4 total messages (2 user + 2 AI)
- Use `temporary_messages` in API calls for new conversations
- Clear `temporaryMessages` after conversation creation

### 2. Conversation Management
- Use `/conversation-title/generate` endpoint to create conversations with AI-generated titles
- The endpoint returns both `title` and `conversation_id`
- Use `conversation_id` for subsequent messages

### 3. API Integration
- Use `chatService.sendStreamingMessageToAI()` for AI responses
- Support both `conversation_id` and `temporary_messages` in user context
- Follow exact request/response formats from CONVERSATION_API_DOCS.md

### 4. UI Updates
- Display conversations in sidebar with proper loading
- Show conversation titles and dates
- Allow loading previous conversations
- Support conversation switching

## Testing Flow (As Per Documentation)

Test the complete flow according to CONVERSATION_API_DOCS.md:

1. **Temporary Messages Phase:**
   - Send 4 messages (2 user + 2 AI responses)
   - Verify messages stored in `temporaryMessages`
   - Verify no database conversation created yet

2. **Conversation Creation:**
   - After 4th message, verify conversation creation triggered
   - Verify `/conversation-title/generate` called with all 4 messages
   - Verify `conversation_id` returned and stored
   - Verify `temporaryMessages` cleared

3. **Persistent Messages:**
   - Send 5th message and verify it uses `conversation_id`
   - Verify message saved to database conversation
   - Verify AI has access to conversation history

4. **Conversation Management:**
   - Verify conversation appears in sidebar
   - Click conversation and verify all messages loaded
   - Verify conversation switching works
   - Verify conversation titles display correctly

5. **Error Handling:**
   - Test with invalid conversation IDs
   - Test network failures
   - Verify graceful error handling
