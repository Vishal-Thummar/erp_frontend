// src/pages/CompanyAdmin/Dashboard.jsx
import React from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { employeesData } from '../../data/employeesData'
import { projectsData } from '../../data/projectsData'
import StatsCard from '../../components/common/StatsCard'
import {
  UserGroupIcon,
  CurrencyDollarIcon,
  FolderIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline'

const CompanyAdminDashboard = () => {
  const { user } = useAuth()
  const employees = employeesData.employees.filter(e => e.company_id === 1)
  const projects = projectsData.projects.filter(p => p.company_id === 1)

  const stats = [
    {
      name: 'Total Employees',
      value: employees.length,
      icon: UserGroupIcon,
      change: '+5',
      changeType: 'increase',
      color: 'blue'
    },
    {
      name: 'Active Projects',
      value: projects.filter(p => p.status === 'in_progress').length,
      icon: FolderIcon,
      change: '+2',
      changeType: 'increase',
      color: 'green'
    },
    {
      name: 'Project Budget',
      value: `$${projects.reduce((sum, p) => sum + p.budget, 0).toLocaleString()}`,
      icon: CurrencyDollarIcon,
      change: '+15%',
      changeType: 'increase',
      color: 'purple'
    },
    {
      name: 'Completion Rate',
      value: `${Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length)}%`,
      icon: ChartBarIcon,
      change: '+8%',
      changeType: 'increase',
      color: 'orange'
    }
  ]

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      {/* Welcome Section */}
      <div className="bg-white shadow rounded-lg p-4 md:p-6">
        <div className="flex flex-col md:flex-row items-center">
          <img
            className="h-16 w-16 rounded-full mb-4 md:mb-0"
            src={`https://ui-avatars.com/api/?name=${user?.name}&background=random`}
            alt=""
          />
          <div className="ml-0 md:ml-4 text-center md:text-left">
            <h1 className="text-xl md:text-2xl font-bold text-gray-900">Welcome, {user?.name}!</h1>
            <p className="text-gray-600">Company Admin Dashboard - {user?.company}</p>
            <p className="text-sm text-gray-500 mt-1">Manage HR, permissions, and company operations</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, idx) => (
          <StatsCard key={idx} {...item} />
        ))}
      </div>

      {/* Departments Overview */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-4 md:px-6 md:py-5 border-b border-gray-200">
          <h3 className="text-base md:text-lg font-medium leading-6 text-gray-900">
            Departments Overview
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Employee distribution across departments
          </p>
        </div>
        <div className="p-4 md:p-6">
          <div className="space-y-4">
            {employeesData.departments.map((dept) => (
              <div key={dept.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
                <div className="w-full sm:w-auto">
                  <h4 className="text-sm font-medium text-gray-900">{dept.name}</h4>
                  <p className="text-sm text-gray-500">{dept.head_count} employees</p>
                </div>
                <div className="w-full sm:w-48 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${Math.min((dept.head_count / 30) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CompanyAdminDashboard
