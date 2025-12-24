// src/pages/Employee/Leave.jsx
import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { leaveData } from '../../data/leaveData'
import {
  CalendarDaysIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  PlusIcon,
  ExclamationTriangleIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline'

const Leave = () => {
  const { user } = useAuth()
  const [leaveRequests] = useState(leaveData.leaveRequests)
  const [showNewLeaveForm, setShowNewLeaveForm] = useState(false)
  const [filter, setFilter] = useState('all')
  const [formData, setFormData] = useState({
    leave_type: 'annual',
    start_date: '',
    end_date: '',
    reason: '',
    notes: ''
  })

  const filteredRequests = filter === 'all'
    ? leaveRequests
    : leaveRequests.filter(req => req.status === filter)

  const getLeaveTypeInfo = (type) => {
    return leaveData.leaveTypes.find(lt => lt.value === type) || leaveData.leaveTypes[0]
  }

  const getStatusInfo = (status) => {
    return leaveData.statusOptions.find(s => s.value === status) || leaveData.statusOptions[0]
  }

  const calculateDays = (startDate, endDate) => {
    const start = new Date(startDate)
    const end = new Date(endDate)
    const diffTime = Math.abs(end - start)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
    return diffDays
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    // Auto-calculate total days when dates change
    if ((name === 'start_date' || name === 'end_date') && formData.start_date && formData.end_date) {
      if (formData.start_date && formData.end_date) {
        const days = calculateDays(formData.start_date, formData.end_date)
        // Update form data with calculated days if needed
      }
    }
  }

  const handleSubmitLeave = (e) => {
    e.preventDefault()
    // Here you would typically make an API call
    console.log('Submit leave request:', formData)
    alert('Leave request submitted successfully!')
    setShowNewLeaveForm(false)
    setFormData({
      leave_type: 'annual',
      start_date: '',
      end_date: '',
      reason: '',
      notes: ''
    })
  }

  const stats = {
    total: leaveRequests.length,
    approved: leaveRequests.filter(r => r.status === 'approved').length,
    pending: leaveRequests.filter(r => r.status === 'pending').length,
    usedAnnual: leaveData.leaveBalances.find(b => b.type === 'annual')?.used || 0,
    remainingAnnual: leaveData.leaveBalances.find(b => b.type === 'annual')?.remaining || 0
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Leave Management</h1>
          <p className="text-gray-600">Apply for leave and track your leave history</p>
        </div>
        <button
          onClick={() => setShowNewLeaveForm(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
        >
          <PlusIcon className="h-4 w-4 mr-2" />
          Apply for Leave
        </button>
      </div>

      {/* Leave Balance Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-100 rounded-md p-2">
                <CalendarDaysIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-5">
                <div className="text-sm font-medium text-gray-500">Annual Leave Used</div>
                <div className="text-lg font-semibold text-gray-900">{stats.usedAnnual} days</div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-100 rounded-md p-2">
                <CalendarDaysIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-5">
                <div className="text-sm font-medium text-gray-500">Annual Leave Remaining</div>
                <div className="text-lg font-semibold text-gray-900">{stats.remainingAnnual} days</div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-yellow-100 rounded-md p-2">
                <ClockIcon className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-5">
                <div className="text-sm font-medium text-gray-500">Pending Requests</div>
                <div className="text-lg font-semibold text-gray-900">{stats.pending}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-purple-100 rounded-md p-2">
                <CheckCircleIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-5">
                <div className="text-sm font-medium text-gray-500">Approved Requests</div>
                <div className="text-lg font-semibold text-gray-900">{stats.approved}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Leave Balances */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Leave Balances</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {leaveData.leaveBalances.map((balance) => {
              const leaveType = getLeaveTypeInfo(balance.type)
              const percentage = (balance.used / balance.total) * 100

              return (
                <div key={balance.type} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${leaveType.color}`}>
                      {leaveType.label}
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      {balance.used}/{balance.total}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500">
                    {balance.remaining} days remaining
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* New Leave Form Modal */}
      {showNewLeaveForm && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-medium text-gray-900">Apply for Leave</h3>
              <button
                onClick={() => setShowNewLeaveForm(false)}
                className="text-gray-400 hover:text-gray-500"
              >
                <XCircleIcon className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmitLeave} className="space-y-4">
              <div>
                <label htmlFor="leave_type" className="block text-sm font-medium text-gray-700">
                  Leave Type *
                </label>
                <select
                  id="leave_type"
                  name="leave_type"
                  value={formData.leave_type}
                  onChange={handleFormChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  {leaveData.leaveTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label} ({type.days_allowed} days)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="start_date" className="block text-sm font-medium text-gray-700">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    id="start_date"
                    name="start_date"
                    value={formData.start_date}
                    onChange={handleFormChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="end_date" className="block text-sm font-medium text-gray-700">
                    End Date *
                  </label>
                  <input
                    type="date"
                    id="end_date"
                    name="end_date"
                    value={formData.end_date}
                    onChange={handleFormChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    required
                  />
                </div>
              </div>

              {formData.start_date && formData.end_date && (
                <div className="bg-blue-50 p-3 rounded-md">
                  <div className="text-sm text-blue-700">
                    Total days: {calculateDays(formData.start_date, formData.end_date)} days
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="reason" className="block text-sm font-medium text-gray-700">
                  Reason *
                </label>
                <textarea
                  id="reason"
                  name="reason"
                  rows={3}
                  value={formData.reason}
                  onChange={handleFormChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Briefly explain the reason for leave"
                  required
                />
              </div>

              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
                  Additional Notes
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={2}
                  value={formData.notes}
                  onChange={handleFormChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Any additional information"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowNewLeaveForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex space-x-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 text-sm font-medium rounded-md ${
              filter === 'all'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            All Requests ({leaveRequests.length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 text-sm font-medium rounded-md ${
              filter === 'pending'
                ? 'bg-yellow-100 text-yellow-700'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Pending ({leaveRequests.filter(r => r.status === 'pending').length})
          </button>
          <button
            onClick={() => setFilter('approved')}
            className={`px-4 py-2 text-sm font-medium rounded-md ${
              filter === 'approved'
                ? 'bg-green-100 text-green-700'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Approved ({leaveRequests.filter(r => r.status === 'approved').length})
          </button>
        </div>
      </div>

      {/* Leave Requests Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Leave Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Dates
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Duration
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRequests.map((request) => {
                const leaveType = getLeaveTypeInfo(request.leave_type)
                const statusInfo = getStatusInfo(request.status)

                return (
                  <tr key={request.id}>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${leaveType.color} mr-2`}>
                            {leaveType.label}
                          </span>
                          {request.reason}
                        </div>
                        <div className="text-sm text-gray-500 mt-1">
                          ID: {request.leave_id}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          Applied: {request.applied_date}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        <div>Start: {request.start_date}</div>
                        <div>End: {request.end_date}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {request.total_days} days
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${statusInfo.color}`}>
                        {request.status === 'approved' ? (
                          <CheckCircleIcon className="h-3 w-3 mr-1" />
                        ) : request.status === 'rejected' ? (
                          <XCircleIcon className="h-3 w-3 mr-1" />
                        ) : null}
                        {statusInfo.label}
                      </span>
                      {request.approved_by_name && (
                        <div className="text-xs text-gray-500 mt-1">
                          By: {request.approved_by_name}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">
                      <div className="flex space-x-3">
                        <button className="text-blue-600 hover:text-blue-900">
                          View
                        </button>
                        {request.status === 'pending' && (
                          <>
                            <button className="text-green-600 hover:text-green-900">
                              Edit
                            </button>
                            <button className="text-red-600 hover:text-red-900">
                              Cancel
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upcoming Leave Notice */}
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
        <div className="flex">
          <ExclamationTriangleIcon className="h-5 w-5 text-yellow-400" />
          <div className="ml-3">
            <p className="text-sm text-yellow-700">
              You have upcoming approved leave from <span className="font-medium">April 1 to April 5, 2024</span>.
              Please ensure all your tasks are completed or delegated before your leave.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Leave