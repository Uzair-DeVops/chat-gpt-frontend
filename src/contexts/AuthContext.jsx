import { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in
    const token = authService.initializeAuth()
    if (token) {
      // Verify token and get user profile
      authService.getCurrentUser()
        .then(userData => {
          setUser(userData)
        })
        .catch(error => {
          console.error('Token verification failed:', error)
          authService.setToken(null)
        })
        .finally(() => {
          setLoading(false)
        })
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    try {
      const result = await authService.login(email, password)
      setUser(result.user)
      authService.setToken(result.token)
      return result.user
    } catch (error) {
      throw error
    }
  }

  const register = async (userData) => {
    try {
      const result = await authService.register(userData)
      setUser(result.user)
      authService.setToken(result.token)
      return result.user
    } catch (error) {
      throw error
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setUser(null)
      authService.setToken(null)
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}