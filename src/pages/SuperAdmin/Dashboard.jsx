// src/pages/SuperAdmin/Dashboard.jsx
import React from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { companiesData } from '../../data/companiesData'
import StatsCard from '../../components/common/StatsCard'
import {
  BuildingOfficeIcon,
  UserGroupIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'

const SuperAdminDashboard = () => {
  const { user } = useAuth()
  const { companies, admins } = companiesData

  const stats = [
    {
      name: 'Total Companies',
      value: companies.length,
      icon: BuildingOfficeIcon,
      change: '+2',
      changeType: 'increase',
      color: 'blue'
    },
    {
      name: 'Active Admins',
      value: admins.length,
      icon: UserGroupIcon,
      change: '+1',
      changeType: 'increase',
      color: 'green'
    },
    {
      name: 'Active Companies',
      value: companies.filter(c => c.status === 'active').length,
      icon: CheckCircleIcon,
      change: '85%',
      changeType: 'increase',
      color: 'purple'
    },
    {
      name: 'Total Revenue',
      value: `$${companies.reduce((sum, company) => sum + company.revenue, 0).toLocaleString()}`,
      icon: CurrencyDollarIcon,
      change: '+23%',
      changeType: 'increase',
      color: 'orange'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img
              className="h-16 w-16 rounded-full"
              src={`https://ui-avatars.com/api/?name=${user?.name}&background=random`}
              alt=""
            />
            <div className="ml-4">
              <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name}!</h1>
              <p className="text-gray-600">Super Admin Dashboard</p>
              <p className="text-sm text-gray-500 mt-1">Manage all companies and administrators</p>
            </div>
          </div>
          <Link
            to="/super-admin/create-admin"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
          >
            <UserGroupIcon className="h-4 w-4 mr-2" />
            Create Company Admin
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, idx) => (
          <StatsCard key={idx} {...item} />
        ))}
      </div>

      {/* Recent Companies */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-medium leading-6 text-gray-900">
                Recent Companies
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Recently registered companies in the system
              </p>
            </div>
            <Link
              to="/super-admin/companies"
              className="text-sm text-blue-600 hover:text-blue-900 font-medium"
            >
              View all →
            </Link>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Admin
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Employees
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Projects
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {companies.slice(0, 3).map((company) => (
                <tr key={company.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <BuildingOfficeIcon className="h-10 w-10 text-gray-400" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {company.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {company.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {admins.find(a => a.id === company.admin_id)?.name || 'N/A'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      {company.employees_count}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {company.projects_count}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${company.revenue.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      company.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {company.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default SuperAdminDashboard