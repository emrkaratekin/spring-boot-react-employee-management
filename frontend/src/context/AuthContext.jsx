import { createContext, useContext, useState } from 'react'
import { login as loginRequest } from '../api/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [username, setUsername] = useState(() => sessionStorage.getItem('username'))
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function login(usernameInput, password) {
    setError('')
    setLoading(true)
    try {
      const data = await loginRequest(usernameInput, password)
      sessionStorage.setItem('token', data.token)
      sessionStorage.setItem('username', data.username)
      setUsername(data.username)
      return true
    } catch (err) {
      setError(err.response?.data?.message || 'Could not log in. Please try again.')
      return false
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('username')
    setUsername(null)
  }

  const value = { username, isAuthenticated: !!username, login, logout, error, loading }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
