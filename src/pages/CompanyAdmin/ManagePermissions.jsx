// src/pages/CompanyAdmin/ManagePermissions.jsx
import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { CogIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline'

const ManagePermissions = () => {
  const { user, updateUserPermissions } = useAuth()
  const [permissions, setPermissions] = useState({
    hr: { read: true, write: true, edit: true, delete: true },
    account: { read: true, write: true, edit: true, delete: false },
    projects: { read: true, write: true, edit: true, delete: true },
    employees: { read: true, write: false, edit: false, delete: false }
  })

  const [roles, setRoles] = useState([
    { id: 1, name: 'HR Manager', modules: ['hr', 'employees'] },
    { id: 2, name: 'Accountant', modules: ['account'] },
    { id: 3, name: 'Project Manager', modules: ['projects'] },
    { id: 4, name: 'Team Lead', modules: ['projects', 'employees'] }
  ])

  const togglePermission = (module, action) => {
    setPermissions(prev => ({
      ...prev,
      [module]: {
        ...prev[module],
        [action]: !prev[module][action]
      }
    }))
  }

  const handleSavePermissions = () => {
    // Convert permissions to string array format
    const permissionArray = []
    Object.entries(permissions).forEach(([module, actions]) => {
      Object.entries(actions).forEach(([action, enabled]) => {
        if (enabled) {
          permissionArray.push(`${module}:${action}`)
        }
      })
    })
    updateUserPermissions(permissionArray)
    alert('Permissions updated successfully!')
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Permissions</h1>
          <p className="text-gray-600">Configure module-wise permissions for different roles</p>
        </div>
        <button
          onClick={handleSavePermissions}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
        >
          <CogIcon className="h-4 w-4 mr-2" />
          Save Permissions
        </button>
      </div>

      {/* Permissions Matrix */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Module Permissions</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Module
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Read
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Write
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Edit
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Delete
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {Object.entries(permissions).map(([module, actions]) => (
                  <tr key={module}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900 capitalize">
                        {module} Module
                      </div>
                    </td>
                    {['read', 'write', 'edit', 'delete'].map((action) => (
                      <td key={action} className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => togglePermission(module, action)}
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${
                            actions[action]
                              ? 'bg-green-100 text-green-600'
                              : 'bg-red-100 text-red-600'
                          }`}
                        >
                          {actions[action] ? (
                            <CheckIcon className="h-5 w-5" />
                          ) : (
                            <XMarkIcon className="h-5 w-5" />
                          )}
                        </button>
                      </td>
                    ))}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button className="text-blue-600 hover:text-blue-900 text-sm font-medium">
                        Advanced Settings
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Role Permissions */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Role-based Permissions</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {roles.map((role) => (
              <div key={role.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-md font-medium text-gray-900">{role.name}</h4>
                  <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                    {role.modules.length} modules
                  </span>
                </div>
                <div className="space-y-2">
                  {role.modules.map((module) => (
                    <div key={module} className="flex items-center">
                      <div className="flex-shrink-0 h-2 w-2 rounded-full bg-blue-600 mr-2" />
                      <span className="text-sm text-gray-600 capitalize">{module}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex space-x-2">
                  <button className="text-sm text-blue-600 hover:text-blue-900">
                    Edit Role
                  </button>
                  <button className="text-sm text-red-600 hover:text-red-900">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ManagePermissions