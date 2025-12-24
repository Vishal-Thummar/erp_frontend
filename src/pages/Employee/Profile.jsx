import React from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { employeesData } from '../../data/employeesData'
import {
  UserIcon,
  BuildingOfficeIcon,
  CurrencyDollarIcon,
  CalendarIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ShieldCheckIcon,
  PencilIcon
} from '@heroicons/react/24/outline'
import { authData } from '../../data/authData'

const EmployeeProfile = () => {
  const { user } = useAuth()
  const employee = authData.users.find(e => e.email === user?.email)


  console.log(employee,18,"fetch profile")

  if (!employee) {
    return (
      <div className="bg-white shadow rounded-lg p-6">
        <div className="text-center py-8">
          <UserIcon className="h-12 w-12 text-gray-400 mx-auto" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Profile not found</h3>
          <p className="mt-1 text-sm text-gray-500">Unable to load employee profile.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex justify-between items-start">
          <div className="flex items-center">
            <img
              className="h-24 w-24 rounded-full"
              src={`https://ui-avatars.com/api/?name=${employee.name}&background=random`}
              alt=""
            />
            <div className="ml-6">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-gray-900">{employee.name}</h1>
                <span className="ml-3 px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                  {employee.status}
                </span>
              </div>
              <p className="text-gray-600">{employee.position} • {employee.department}</p>
              <p className="text-sm text-gray-500 mt-1">{employee.company_name}</p>
              <div className="mt-2 flex items-center space-x-4">
                <span className="flex items-center text-sm text-gray-500">
                  <EnvelopeIcon className="h-4 w-4 mr-1" />
                  {employee.email}
                </span>
                <span className="flex items-center text-sm text-gray-500">
                  <PhoneIcon className="h-4 w-4 mr-1" />
                  {employee.phone}
                </span>
              </div>
            </div>
          </div>
          <button className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 hover:bg-gray-50">
            <PencilIcon className="h-4 w-4 mr-2" />
            Edit Profile
          </button>
        </div>
      </div>

      {/* Employee Information Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Personal Details */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              <UserIcon className="h-5 w-5 mr-2 text-gray-400" />
              Personal Details
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Employee ID</span>
                <span className="text-sm text-gray-900">{employee.employee_id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Date of Birth</span>
                <span className="text-sm text-gray-900">{employee.date_of_birth || 'Not specified'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Emergency Contact</span>
                <span className="text-sm text-gray-900">{employee.emergency_contact || 'Not specified'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Address</span>
                <span className="text-sm text-gray-900 text-right">{employee.address || 'Not specified'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Employment Details */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              <BuildingOfficeIcon className="h-5 w-5 mr-2 text-gray-400" />
              Employment Details
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Department</span>
                <span className="text-sm text-gray-900">{employee.department}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Position</span>
                <span className="text-sm text-gray-900">{employee.position}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Joining Date</span>
                <span className="text-sm text-gray-900">{employee.joining_date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Manager</span>
                <span className="text-sm text-gray-900">{employee.manager_name}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Salary Information */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              <CurrencyDollarIcon className="h-5 w-5 mr-2 text-gray-400" />
              Salary Information
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Base Salary</span>
                <span className="text-sm text-gray-900">${employee.salary.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Pay Frequency</span>
                <span className="text-sm text-gray-900">Monthly</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Payment Method</span>
                <span className="text-sm text-gray-900">Direct Deposit</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Tax Status</span>
                <span className="text-sm text-gray-900">Regular</span>
              </div>
            </div>
          </div>
        </div>

        {/* Skills & Competencies */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              <ShieldCheckIcon className="h-5 w-5 mr-2 text-gray-400" />
              Skills & Competencies
            </h3>
            <div className="flex flex-wrap gap-2">
              {employee.skills?.map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Company Hierarchy */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Company Hierarchy</h3>
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <div className="relative">
                {/* Super Admin */}
                <div className="mb-8">
                  <div className="inline-flex flex-col items-center">
                    <div className="h-16 w-16 rounded-full bg-purple-100 flex items-center justify-center">
                      <ShieldCheckIcon className="h-8 w-8 text-purple-600" />
                    </div>
                    <div className="mt-2">
                      <div className="text-sm font-medium text-gray-900">Super Admin</div>
                      <div className="text-xs text-gray-500">John Super</div>
                    </div>
                  </div>
                </div>

                {/* Connection Line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 h-4 w-0.5 bg-gray-300"></div>

                {/* Company Admin */}
                <div className="mt-8 mb-4">
                  <div className="inline-flex flex-col items-center">
                    <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center">
                      <BuildingOfficeIcon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="mt-2">
                      <div className="text-sm font-medium text-gray-900">Company Admin</div>
                      <div className="text-xs text-gray-500">{employee.manager_name}</div>
                    </div>
                  </div>
                </div>

                {/* Connection Line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 h-4 w-0.5 bg-gray-300 mt-8"></div>

                {/* Current Employee */}
                <div className="mt-8">
                  <div className="inline-flex flex-col items-center">
                    <div className="h-14 w-14 rounded-full bg-green-100 flex items-center justify-center">
                      <UserIcon className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="mt-2">
                      <div className="text-sm font-medium text-gray-900">You</div>
                      <div className="text-xs text-gray-500">{employee.name}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeeProfile