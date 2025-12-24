// src/components/common/ProtectedRoute.jsx
import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (!allowedRoles.includes(user.role)) {
    const rolePath = user.role === 'super_admin' ? '/super-admin' :
                     user.role === 'company_admin' ? '/company-admin' :
                     user.role === 'hr' ? '/hr' : '/employee'
    return <Navigate to={rolePath} replace />
  }

  return children
}

export default ProtectedRoute