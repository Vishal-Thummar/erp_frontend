// src/pages/HR/Dashboard.jsx
import React from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { employeesData } from '../../data/employeesData'
import StatsCard from '../../components/common/StatsCard'
import {
  UserGroupIcon,
  DocumentTextIcon,
  ChartBarIcon,
  CheckCircleIcon,
  BuildingOfficeIcon
} from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'

const HRDashboard = () => {
  const { user } = useAuth()
  const employees = employeesData.employees.filter(e => e.company_id === 1)

  const stats = [
    {
      name: 'Total Employees',
      value: employees.length,
      icon: UserGroupIcon,
      change: '+3',
      changeType: 'increase',
      color: 'blue'
    },
    {
      name: 'Active Employees',
      value: employees.filter(e => e.status === 'active').length,
      icon: CheckCircleIcon,
      change: '+2',
      changeType: 'increase',
      color: 'green'
    },
    {
      name: 'Departments',
      value: new Set(employees.map(e => e.department)).size,
      icon: BuildingOfficeIcon,
      change: '+1',
      changeType: 'increase',
      color: 'purple'
    },
    {
      name: 'Avg. Experience',
      value: '2.5 years',
      icon: ChartBarIcon,
      change: '+6 months',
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
              <p className="text-gray-600">HR Management Dashboard - {user?.company}</p>
              <p className="text-sm text-gray-500 mt-1">Manage employee profiles and HR operations</p>
            </div>
          </div>
          <Link
            to="/hr/employees/create"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
          >
            <UserGroupIcon className="h-4 w-4 mr-2" />
            Add Employee
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, idx) => (
          <StatsCard key={idx} {...item} />
        ))}
      </div>

      {/* Recent Employees */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-medium leading-6 text-gray-900">
                Recent Employees
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Recently added employees
              </p>
            </div>
            <Link
              to="/hr/employees"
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
                  Employee
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Position
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Joining Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {employees.slice(0, 5).map((employee) => (
                <tr key={employee.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <img
                          className="h-10 w-10 rounded-full"
                          src={`https://ui-avatars.com/api/?name=${employee.name}&background=random`}
                          alt={employee.name}
                        />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {employee.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {employee.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      {employee.department}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {employee.position}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {employee.joining_date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      employee.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {employee.status}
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

export default HRDashboard