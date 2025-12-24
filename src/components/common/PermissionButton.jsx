// src/components/common/PermissionButton.jsx
import React from 'react'
import { useAuth } from '../../contexts/AuthContext'

const PermissionButton = ({
  module,
  action,
  children,
  onClick,
  className = '',
  disabled = false,
  ...props
}) => {
  const { hasPermission } = useAuth()

  const hasAccess = hasPermission(module, action)

  if (!hasAccess) return null

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className}
      {...props}
    >
      {children}
    </button>
  )
}

export default PermissionButton