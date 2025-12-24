// src/pages/Employee/Tasks.jsx
import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { tasksData } from '../../data/tasksData'
import {
  ClipboardDocumentCheckIcon,
  ClockIcon,
  CalendarIcon,
  CheckCircleIcon,
  XCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  PlusIcon
} from '@heroicons/react/24/outline'

const Tasks = () => {
  const { user } = useAuth()
  const [tasks] = useState(tasksData.tasks.filter(t => t.assigned_to === 1))
  const [expandedTask, setExpandedTask] = useState(null)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = filter === 'all' || task.status === filter
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getStatusInfo = (status) => {
    return tasksData.statusOptions.find(s => s.value === status) || tasksData.statusOptions[0]
  }

  const getPriorityInfo = (priority) => {
    return tasksData.priorityOptions.find(p => p.value === priority) || tasksData.priorityOptions[0]
  }

  const toggleExpand = (taskId) => {
    setExpandedTask(expandedTask === taskId ? null : taskId)
  }

  const getCompletedSubtasks = (subtasks) => {
    return subtasks.filter(st => st.completed).length
  }

  const calculateProgress = (task) => {
    if (task.status === 'completed') return 100
    const completedSubtasks = getCompletedSubtasks(task.subtasks)
    return Math.round((completedSubtasks / task.subtasks.length) * 100)
  }

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    inProgress: tasks.filter(t => t.status === 'in_progress').length,
    pending: tasks.filter(t => t.status === 'todo').length
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
          <p className="text-gray-600">Manage and track your assigned tasks</p>
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
          <PlusIcon className="h-4 w-4 mr-2" />
          New Task
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-100 rounded-md p-2">
                <ClipboardDocumentCheckIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-5">
                <div className="text-sm font-medium text-gray-500">Total Tasks</div>
                <div className="text-lg font-semibold text-gray-900">{stats.total}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-100 rounded-md p-2">
                <CheckCircleIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-5">
                <div className="text-sm font-medium text-gray-500">Completed</div>
                <div className="text-lg font-semibold text-gray-900">{stats.completed}</div>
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
                <div className="text-sm font-medium text-gray-500">In Progress</div>
                <div className="text-lg font-semibold text-gray-900">{stats.inProgress}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-gray-100 rounded-md p-2">
                <ClipboardDocumentCheckIcon className="h-6 w-6 text-gray-600" />
              </div>
              <div className="ml-5">
                <div className="text-sm font-medium text-gray-500">Pending</div>
                <div className="text-lg font-semibold text-gray-900">{stats.pending}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search tasks..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FunnelIcon className="h-5 w-5 text-gray-400" />
              </div>
              <select
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                {tasksData.statusOptions.map(status => (
                  <option key={status.value} value={status.value}>{status.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Tasks List */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="divide-y divide-gray-200">
          {filteredTasks.map((task) => {
            const statusInfo = getStatusInfo(task.status)
            const priorityInfo = getPriorityInfo(task.priority)
            const progress = calculateProgress(task)
            const isExpanded = expandedTask === task.id

            return (
              <div key={task.id} className="p-6 hover:bg-gray-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <button
                        onClick={() => toggleExpand(task.id)}
                        className="mr-3 text-gray-400 hover:text-gray-600"
                      >
                        {isExpanded ? (
                          <ChevronUpIcon className="h-5 w-5" />
                        ) : (
                          <ChevronDownIcon className="h-5 w-5" />
                        )}
                      </button>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">
                          {task.title}
                          <span className="ml-2 text-sm font-normal text-gray-500">
                            #{task.task_id}
                          </span>
                        </h3>
                        <p className="mt-1 text-sm text-gray-600">
                          {task.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusInfo.color}`}>
                        {statusInfo.label}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${priorityInfo.color}`}>
                        {priorityInfo.label} Priority
                      </span>
                      <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-800">
                        <CalendarIcon className="h-3 w-3 mr-1" />
                        Due: {task.due_date}
                      </span>
                      <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                        Project: {task.project_name}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-4">
                      <div className="flex justify-between text-sm text-gray-500 mb-1">
                        <span>Progress</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <div className="mt-1 text-xs text-gray-500">
                        {getCompletedSubtasks(task.subtasks)} of {task.subtasks.length} subtasks completed
                      </div>
                    </div>

                    {/* Task Details (Expanded) */}
                    {isExpanded && (
                      <div className="mt-6 border-t border-gray-200 pt-6">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          {/* Task Information */}
                          <div>
                            <h4 className="text-sm font-medium text-gray-900 mb-3">Task Details</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Assigned By</span>
                                <span className="text-sm text-gray-900">{task.assigned_by_name}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Created On</span>
                                <span className="text-sm text-gray-900">{task.created_at}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Estimated Hours</span>
                                <span className="text-sm text-gray-900">{task.estimated_hours}h</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Actual Hours</span>
                                <span className="text-sm text-gray-900">{task.actual_hours}h</span>
                              </div>
                              {task.completed_at && (
                                <div className="flex justify-between">
                                  <span className="text-sm text-gray-500">Completed On</span>
                                  <span className="text-sm text-gray-900">{task.completed_at}</span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Subtasks */}
                          <div>
                            <h4 className="text-sm font-medium text-gray-900 mb-3">Subtasks</h4>
                            <div className="space-y-2">
                              {task.subtasks.map((subtask) => (
                                <div key={subtask.id} className="flex items-center">
                                  {subtask.completed ? (
                                    <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                                  ) : (
                                    <div className="h-5 w-5 border-2 border-gray-300 rounded-full mr-2" />
                                  )}
                                  <span className={`text-sm ${subtask.completed ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                                    {subtask.title}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Tags */}
                        <div className="mt-6">
                          <h4 className="text-sm font-medium text-gray-900 mb-2">Tags</h4>
                          <div className="flex flex-wrap gap-2">
                            {task.tags.map((tag, index) => (
                              <span
                                key={index}
                                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-6 flex space-x-3">
                          <button className="px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                            Update Progress
                          </button>
                          <button className="px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                            Add Comment
                          </button>
                          {task.status !== 'completed' && (
                            <button className="px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700">
                              Mark Complete
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Tasks