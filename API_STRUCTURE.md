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

## Testing with Postman

1. **Import Collection**: Create a new collection in Postman
2. **Set Base URL**: `http://localhost:8000`
3. **Add Environment Variable**: `token` for storing JWT
4. **Test Flow**:
   - Signup → Login → Get Me → Get Users

---

## Notes

- JWT tokens expire after 24 hours
- All timestamps are in UTC format
- Passwords are hashed using bcrypt
- Email and username must be unique
- Server runs on port 8000 by default
- CORS is enabled for all origins
