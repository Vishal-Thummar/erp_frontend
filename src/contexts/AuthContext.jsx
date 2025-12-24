// src/contexts/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react'
import { authData } from '../data/authData'

const AuthContext = createContext({})

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('erp_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    const foundUser = authData.users.find(
      u => u.email === email && u.password === password
    )

    if (foundUser) {
      const { password, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword)
      localStorage.setItem('erp_user', JSON.stringify(userWithoutPassword))
      localStorage.setItem('erp_token', 'dummy_token_' + Date.now())
      return { success: true, user: userWithoutPassword }
    }

    return { success: false, message: 'Invalid credentials' }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('erp_user')
    localStorage.removeItem('erp_token')
  }

  const hasPermission = (module, action) => {
    if (!user) return false
    if (user.role === 'super_admin') return true

    const permissionKey = `${module}:${action}`
    return user.permissions?.includes(permissionKey) ||
           user.permissions?.includes(`${module}:all`) ||
           user.permissions?.includes('all')
  }

  const updateUserPermissions = (permissions) => {
    if (user) {
      const updatedUser = { ...user, permissions }
      setUser(updatedUser)
      localStorage.setItem('erp_user', JSON.stringify(updatedUser))
    }
  }

  const value = {
    user,
    login,
    logout,
    hasPermission,
    updateUserPermissions,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}