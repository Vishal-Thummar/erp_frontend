// src/pages/Projects.jsx
import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { projectsData } from '../data/projectsData'
import { employeesData } from '../data/employeesData'
import {
  FolderIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
  FunnelIcon
} from '@heroicons/react/24/outline'

const Projects = () => {
  const { user } = useAuth()
  const [projects, setProjects] = useState(projectsData.projects)
  const [filter, setFilter] = useState('all')

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.status === filter)

  const getStatusColor = (status) => {
    switch(status) {
      case 'in_progress': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'planning': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTeamMembers = (memberIds) => {
    if (!memberIds || memberIds.length === 0) return []
    return employeesData.employees.filter(e => memberIds.includes(e.id))
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="text-gray-600">Manage and track all projects</p>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex items-center space-x-4">
          <FunnelIcon className="h-5 w-5 text-gray-400" />
          <div className="flex space-x-2 overflow-x-auto pb-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-sm font-medium rounded-full ${
                filter === 'all'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              All Projects ({projects.length})
            </button>
            <button
              onClick={() => setFilter('in_progress')}
              className={`px-4 py-2 text-sm font-medium rounded-full ${
                filter === 'in_progress'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              In Progress ({projects.filter(p => p.status === 'in_progress').length})
            </button>
            <button
              onClick={() => setFilter('planning')}
              className={`px-4 py-2 text-sm font-medium rounded-full ${
                filter === 'planning'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              Planning ({projects.filter(p => p.status === 'planning').length})
            </button>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {filteredProjects.map((project) => {
          const teamMembers = getTeamMembers(project.team_members)
          const completionRate = (project.tasks_completed / project.total_tasks) * 100

          return (
            <div key={project.id} className="bg-white shadow rounded-lg overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center">
                      <FolderIcon className="h-8 w-8 text-blue-500 mr-3" />
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{project.name}</h3>
                        <p className="text-sm text-gray-500">{project.client}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-gray-600 line-clamp-2">{project.description}</p>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
                      {project.status.replace('_', ' ')}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(project.priority)}`}>
                      {project.priority} priority
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between text-sm text-gray-500 mb-1">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Budget Info */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-sm text-gray-500">Budget</div>
                      <div className="text-lg font-semibold text-gray-900">
                        ${project.budget.toLocaleString()}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-500">Spent</div>
                      <div className="text-lg font-semibold text-gray-900">
                        ${project.spent.toLocaleString()}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-500">Remaining</div>
                      <div className="text-lg font-semibold text-gray-900">
                        ${(project.budget - project.spent).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                      <CalendarIcon className="h-4 w-4 mr-1" />
                      <span>Start: {project.start_date}</span>
                    </div>
                    <div className="flex items-center">
                      <CalendarIcon className="h-4 w-4 mr-1" />
                      <span>End: {project.end_date}</span>
                    </div>
                  </div>

                  {/* Team Members */}
                  {teamMembers.length > 0 && (
                    <div>
                      <div className="flex items-center text-sm text-gray-500 mb-2">
                        <UserGroupIcon className="h-4 w-4 mr-2" />
                        <span>Team ({teamMembers.length})</span>
                      </div>
                      <div className="flex -space-x-2">
                        {teamMembers.slice(0, 5).map((member) => (
                          <img
                            key={member.id}
                            className="h-8 w-8 rounded-full border-2 border-white"
                            src={`https://ui-avatars.com/api/?name=${member.name}&background=random`}
                            alt={member.name}
                            title={member.name}
                          />
                        ))}
                        {teamMembers.length > 5 && (
                          <div className="h-8 w-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs text-gray-600">
                            +{teamMembers.length - 5}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Tasks */}
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Tasks</span>
                      <span className="font-medium text-gray-900">
                        {project.tasks_completed} of {project.total_tasks} completed
                      </span>
                    </div>
                    <div className="mt-2 w-full bg-gray-200 rounded-full h-1">
                      <div
                        className="bg-green-600 h-1 rounded-full"
                        style={{ width: `${completionRate}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Projects