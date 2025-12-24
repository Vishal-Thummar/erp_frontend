// // src/pages/Employee/Dashboard.jsx
// import React from 'react'
// import { useAuth } from '../../contexts/AuthContext'
// import { employeesData } from '../../data/employeesData'
// import { projectsData } from '../../data/projectsData'
// import {
//   UserIcon,
//   BuildingOfficeIcon,
//   CurrencyDollarIcon,
//   CalendarIcon,
//   PhoneIcon,
//   EnvelopeIcon
// } from '@heroicons/react/24/outline'
// import { Link } from 'react-router-dom'
// import { authData } from '../../data/authData'

// const EmployeeDashboard = () => {
//   const { user } = useAuth()
//   console.log('Finding employee:', user?.email);
// const employee = authData.users.find(e => e.email === user?.email)
// console.log('Found employee:', employee);
// const employeeProjects = projectsData.projects.filter(p =>
//     p.team_members?.includes(employee?.id)
//   )
// console.log('Employee projects:', employeeProjects);
//   if (!employee) return null

//   return (
//     <div className="space-y-6">
//       {/* Welcome Section */}
//       <div className="bg-white shadow rounded-lg p-6">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center">
//             <img
//               className="h-20 w-20 rounded-full"
//               src={`https://ui-avatars.com/api/?name=${employee.name}&background=random`}
//               alt=""
//             />
//             <div className="ml-6">
//               <h1 className="text-2xl font-bold text-gray-900">Welcome, {employee.name}!</h1>
//               <p className="text-gray-600">{employee.position} • {employee.department}</p>
//               <p className="text-sm text-gray-500 mt-1">{employee.company}</p>
//             </div>
//           </div>
//           <Link
//             to="/employee/profile"
//             className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
//           >
//             <UserIcon className="h-4 w-4 mr-2" />
//             View Profile
//           </Link>
//         </div>
//       </div>

//       {/* Quick Stats */}
//       <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
//         <div className="bg-white overflow-hidden shadow rounded-lg">
//           <div className="p-5">
//             <div className="flex items-center">
//               <div className="flex-shrink-0">
//                 <BuildingOfficeIcon className="h-6 w-6 text-gray-400" />
//               </div>
//               <div className="ml-5">
//                 <div className="text-sm font-medium text-gray-500">Department</div>
//                 <div className="text-lg font-semibold text-gray-900">{employee.department}</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white overflow-hidden shadow rounded-lg">
//           <div className="p-5">
//             <div className="flex items-center">
//               <div className="flex-shrink-0">
//                 <CurrencyDollarIcon className="h-6 w-6 text-gray-400" />
//               </div>
//               <div className="ml-5">
//                 <div className="text-sm font-medium text-gray-500">Salary</div>
//                 <div className="text-lg font-semibold text-gray-900">
//                   ${employee.salary.toLocaleString()}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white overflow-hidden shadow rounded-lg">
//           <div className="p-5">
//             <div className="flex items-center">
//               <div className="flex-shrink-0">
//                 <CalendarIcon className="h-6 w-6 text-gray-400" />
//               </div>
//               <div className="ml-5">
//                 <div className="text-sm font-medium text-gray-500">Joining Date</div>
//                 <div className="text-lg font-semibold text-gray-900">{employee.joining_date}</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white overflow-hidden shadow rounded-lg">
//           <div className="p-5">
//             <div className="flex items-center">
//               <div className="flex-shrink-0">
//                 <BuildingOfficeIcon className="h-6 w-6 text-gray-400" />
//               </div>
//               <div className="ml-5">
//                 <div className="text-sm font-medium text-gray-500">Projects</div>
//                 <div className="text-lg font-semibold text-gray-900">{employeeProjects.length}</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Contact Info */}
//       <div className="bg-white shadow rounded-lg">
//         <div className="px-4 py-5 sm:p-6">
//           <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h3>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="flex items-center">
//               <EnvelopeIcon className="h-5 w-5 text-gray-400 mr-3" />
//               <div>
//                 <div className="text-sm font-medium text-gray-500">Email</div>
//                 <div className="text-sm text-gray-900">{employee.email}</div>
//               </div>
//             </div>
//             <div className="flex items-center">
//               <PhoneIcon className="h-5 w-5 text-gray-400 mr-3" />
//               <div>
//                 <div className="text-sm font-medium text-gray-500">Phone</div>
//                 <div className="text-sm text-gray-900">{employee.phone}</div>
//               </div>
//             </div>
//             <div className="flex items-center">
//               <BuildingOfficeIcon className="h-5 w-5 text-gray-400 mr-3" />
//               <div>
//                 <div className="text-sm font-medium text-gray-500">Manager</div>
//                 <div className="text-sm text-gray-900">{employee.manager_name}</div>
//               </div>
//             </div>
//             <div className="flex items-center">
//               <BuildingOfficeIcon className="h-5 w-5 text-gray-400 mr-3" />
//               <div>
//                 <div className="text-sm font-medium text-gray-500">Company</div>
//                 <div className="text-sm text-gray-900">{employee.company}</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* My Projects */}
//       <div className="bg-white shadow rounded-lg">
//         <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
//           <div className="flex justify-between items-center">
//             <div>
//               <h3 className="text-lg font-medium leading-6 text-gray-900">
//                 My Projects
//               </h3>
//               <p className="mt-1 text-sm text-gray-500">
//                 Projects assigned to you
//               </p>
//             </div>
//             <Link
//               to="/projects"
//               className="text-sm text-blue-600 hover:text-blue-900 font-medium"
//             >
//               View all →
//             </Link>
//           </div>
//         </div>
//         <div className="p-6">
//           {employeeProjects.length > 0 ? (
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               {employeeProjects.map((project) => (
//                 <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
//                   <div className="flex justify-between items-start">
//                     <div>
//                       <h4 className="text-md font-medium text-gray-900">{project.name}</h4>
//                       <p className="text-sm text-gray-500 mt-1 line-clamp-2">{project.description}</p>
//                     </div>
//                     <span className={`px-2 py-1 text-xs font-medium rounded-full ${
//                       project.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
//                       project.status === 'completed' ? 'bg-green-100 text-green-800' :
//                       'bg-yellow-100 text-yellow-800'
//                     }`}>
//                       {project.status.replace('_', ' ')}
//                     </span>
//                   </div>
//                   <div className="mt-4">
//                     <div className="flex justify-between text-sm text-gray-500 mb-2">
//                       <span>Progress</span>
//                       <span>{project.progress}%</span>
//                     </div>
//                     <div className="w-full bg-gray-200 rounded-full h-2">
//                       <div
//                         className="bg-blue-600 h-2 rounded-full"
//                         style={{ width: `${project.progress}%` }}
//                       />
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="text-center py-8">
//               <BuildingOfficeIcon className="h-12 w-12 text-gray-400 mx-auto" />
//               <h3 className="mt-2 text-sm font-medium text-gray-900">No projects assigned</h3>
//               <p className="mt-1 text-sm text-gray-500">You haven't been assigned to any projects yet.</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default EmployeeDashboard


// Update src/pages/Employee/Dashboard.jsx
// Add this to the existing Dashboard component:

import React from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { employeesData } from '../../data/employeesData'
import { projectsData } from '../../data/projectsData'
import { tasksData } from '../../data/tasksData'
import { leaveData } from '../../data/leaveData'
import {
  UserIcon,
  BuildingOfficeIcon,
  CurrencyDollarIcon,
  CalendarIcon,
  PhoneIcon,
  EnvelopeIcon,
  ClipboardDocumentCheckIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { authData } from '../../data/authData'

const EmployeeDashboard = () => {
  const { user } = useAuth()
  const employee = authData.users.find(e => e.email === user?.email)
  const employeeTasks = tasksData.tasks.filter(t => t.assigned_to === 1)
  const employeeLeave = leaveData.leaveRequests.filter(l => l.employee_id === 1)
  const employeeProjects = projectsData.projects.filter(p =>
    p.team_members?.includes(employee?.id)
  )

  if (!employee) return null

  const pendingTasks = employeeTasks.filter(t => t.status === 'todo' || t.status === 'in_progress')
  const pendingLeave = employeeLeave.find(l => l.status === 'pending')
  const upcomingLeave = employeeLeave.filter(l =>
    l.status === 'approved' &&
    new Date(l.start_date) > new Date()
  )

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img
              className="h-20 w-20 rounded-full"
              src={`https://ui-avatars.com/api/?name=${employee.name}&background=random`}
              alt=""
            />
            <div className="ml-6">
              <h1 className="text-2xl font-bold text-gray-900">Welcome, {employee.name}!</h1>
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
          <Link
            to="/employee/profile"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
          >
            <UserIcon className="h-4 w-4 mr-2" />
            View Profile
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Link to="/employee/tasks" className="block">
          <div className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-blue-100 rounded-md p-2">
                  <ClipboardDocumentCheckIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-5">
                  <div className="text-sm font-medium text-gray-500">Pending Tasks</div>
                  <div className="text-lg font-semibold text-gray-900">{pendingTasks.length}</div>
                  <div className="text-xs text-gray-500 mt-1">View all tasks</div>
                </div>
              </div>
            </div>
          </div>
        </Link>

        <Link to="/employee/leave" className="block">
          <div className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-green-100 rounded-md p-2">
                  <CalendarIcon className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-5">
                  <div className="text-sm font-medium text-gray-500">Leave Balance</div>
                  <div className="text-lg font-semibold text-gray-900">
                    {leaveData.leaveBalances.find(b => b.type === 'annual')?.remaining || 0} days
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Annual leave remaining</div>
                </div>
              </div>
            </div>
          </div>
        </Link>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-purple-100 rounded-md p-2">
                <BuildingOfficeIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-5">
                <div className="text-sm font-medium text-gray-500">Active Projects</div>
                <div className="text-lg font-semibold text-gray-900">{employeeProjects.length}</div>
                <div className="text-xs text-gray-500 mt-1">Assigned projects</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-orange-100 rounded-md p-2">
                <ClockIcon className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-5">
                <div className="text-sm font-medium text-gray-500">Upcoming Leave</div>
                <div className="text-lg font-semibold text-gray-900">{upcomingLeave.length}</div>
                <div className="text-xs text-gray-500 mt-1">Approved requests</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Access Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Pending Tasks Card */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium leading-6 text-gray-900">
                Recent Tasks
              </h3>
              <Link
                to="/employee/tasks"
                className="text-sm text-blue-600 hover:text-blue-900 font-medium"
              >
                View all →
              </Link>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {pendingTasks.slice(0, 3).map((task) => (
                <div key={task.id} className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <ClipboardDocumentCheckIcon className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <h4 className="text-sm font-medium text-gray-900">{task.title}</h4>
                        <p className="text-xs text-gray-500 mt-1">Due: {task.due_date}</p>
                      </div>
                    </div>
                  </div>
                  <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${
                    task.priority === 'high' ? 'bg-red-100 text-red-800' :
                    task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {task.priority}
                  </span>
                </div>
              ))}
              {pendingTasks.length === 0 && (
                <div className="text-center py-4">
                  <CheckCircleIcon className="h-8 w-8 text-green-400 mx-auto" />
                  <p className="mt-2 text-sm text-gray-500">No pending tasks</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Leave Status Card */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium leading-6 text-gray-900">
                Leave Status
              </h3>
              <Link
                to="/employee/leave"
                className="text-sm text-blue-600 hover:text-blue-900 font-medium"
              >
                View all →
              </Link>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {upcomingLeave.slice(0, 2).map((leave) => (
                <div key={leave.id} className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {leave.reason.substring(0, 30)}...
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {leave.start_date} to {leave.end_date}
                    </p>
                  </div>
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                    Approved
                  </span>
                </div>
              ))}
              {pendingLeave && (
                <div className="bg-yellow-50 p-3 rounded-md">
                  <div className="flex items-center">
                    <ExclamationTriangleIcon className="h-5 w-5 text-yellow-400 mr-2" />
                    <div>
                      <p className="text-sm font-medium text-yellow-800">Pending Leave Request</p>
                      <p className="text-xs text-yellow-600 mt-1">
                        {pendingLeave.start_date} to {pendingLeave.end_date}
                      </p>
                    </div>
                  </div>
                </div>
              )}
              {upcomingLeave.length === 0 && !pendingLeave && (
                <div className="text-center py-4">
                  <CalendarIcon className="h-8 w-8 text-gray-400 mx-auto" />
                  <p className="mt-2 text-sm text-gray-500">No upcoming leave</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Links Card */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-lg font-medium leading-6 text-gray-900">
              Quick Actions
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              <Link
                to="/employee/tasks"
                className="flex items-center p-3 border border-gray-200 rounded-md hover:bg-gray-50"
              >
                <ClipboardDocumentCheckIcon className="h-5 w-5 text-blue-500 mr-3" />
                <span className="text-sm font-medium text-gray-900">View All Tasks</span>
              </Link>
              <Link
                to="/employee/leave"
                className="flex items-center p-3 border border-gray-200 rounded-md hover:bg-gray-50"
              >
                <CalendarIcon className="h-5 w-5 text-green-500 mr-3" />
                <span className="text-sm font-medium text-gray-900">Apply for Leave</span>
              </Link>
              <Link
                to="/employee/profile"
                className="flex items-center p-3 border border-gray-200 rounded-md hover:bg-gray-50"
              >
                <UserIcon className="h-5 w-5 text-purple-500 mr-3" />
                <span className="text-sm font-medium text-gray-900">Update Profile</span>
              </Link>
              <Link
                to="/projects"
                className="flex items-center p-3 border border-gray-200 rounded-md hover:bg-gray-50"
              >
                <BuildingOfficeIcon className="h-5 w-5 text-orange-500 mr-3" />
                <span className="text-sm font-medium text-gray-900">View Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-center">
              <EnvelopeIcon className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <div className="text-sm font-medium text-gray-500">Email</div>
                <div className="text-sm text-gray-900">{employee.email}</div>
              </div>
            </div>
            <div className="flex items-center">
              <PhoneIcon className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <div className="text-sm font-medium text-gray-500">Phone</div>
                <div className="text-sm text-gray-900">{employee.phone}</div>
              </div>
            </div>
            <div className="flex items-center">
              <BuildingOfficeIcon className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <div className="text-sm font-medium text-gray-500">Manager</div>
                <div className="text-sm text-gray-900">{employee.manager_name}</div>
              </div>
            </div>
            <div className="flex items-center">
              <BuildingOfficeIcon className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <div className="text-sm font-medium text-gray-500">Company</div>
                <div className="text-sm text-gray-900">{employee.company_name}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeeDashboard