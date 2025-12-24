// src/data/tasksData.js
export const tasksData = {
  tasks: [
    {
      id: 1,
      task_id: "TASK001",
      title: "Implement Login Authentication",
      description: "Create secure login system with JWT tokens and refresh mechanism",
      project_id: 1,
      project_name: "ERP System Redesign",
      assigned_to: 1,
      assigned_to_name: "David Employee",
      assigned_by: 2,
      assigned_by_name: "Sarah Admin",
      status: "in_progress",
      priority: "high",
      due_date: "2024-03-25",
      created_at: "2024-03-01",
      completed_at: null,
      estimated_hours: 24,
      actual_hours: 16,
      tags: ["authentication", "security", "frontend"],
      subtasks: [
        { id: 1, title: "Design login UI", completed: true },
        { id: 2, title: "Implement JWT tokens", completed: true },
        { id: 3, title: "Add refresh token mechanism", completed: false },
        { id: 4, title: "Write unit tests", completed: false }
      ]
    },
    {
      id: 2,
      task_id: "TASK002",
      title: "Fix Dashboard Responsive Issues",
      description: "Make dashboard fully responsive on mobile devices",
      project_id: 1,
      project_name: "ERP System Redesign",
      assigned_to: 1,
      assigned_to_name: "David Employee",
      assigned_by: 2,
      assigned_by_name: "Sarah Admin",
      status: "completed",
      priority: "medium",
      due_date: "2024-03-15",
      created_at: "2024-03-05",
      completed_at: "2024-03-14",
      estimated_hours: 12,
      actual_hours: 10,
      tags: ["responsive", "mobile", "css"],
      subtasks: [
        { id: 1, title: "Fix mobile menu", completed: true },
        { id: 2, title: "Adjust grid layouts", completed: true },
        { id: 3, title: "Test on different devices", completed: true }
      ]
    },
    {
      id: 3,
      task_id: "TASK003",
      title: "Add Data Export Feature",
      description: "Implement CSV and PDF export functionality for reports",
      project_id: 2,
      project_name: "Mobile Banking App",
      assigned_to: 1,
      assigned_to_name: "David Employee",
      assigned_by: 2,
      assigned_by_name: "Sarah Admin",
      status: "todo",
      priority: "medium",
      due_date: "2024-04-10",
      created_at: "2024-03-20",
      completed_at: null,
      estimated_hours: 18,
      actual_hours: 0,
      tags: ["export", "reports", "backend"],
      subtasks: [
        { id: 1, title: "Design export interface", completed: false },
        { id: 2, title: "Implement CSV export", completed: false },
        { id: 3, title: "Implement PDF export", completed: false }
      ]
    },
    {
      id: 4,
      task_id: "TASK004",
      title: "Performance Optimization",
      description: "Optimize application performance and reduce loading time",
      project_id: 1,
      project_name: "ERP System Redesign",
      assigned_to: 1,
      assigned_to_name: "David Employee",
      assigned_by: 2,
      assigned_by_name: "Sarah Admin",
      status: "in_progress",
      priority: "low",
      due_date: "2024-04-05",
      created_at: "2024-03-10",
      completed_at: null,
      estimated_hours: 20,
      actual_hours: 8,
      tags: ["performance", "optimization"],
      subtasks: [
        { id: 1, title: "Analyze performance metrics", completed: true },
        { id: 2, title: "Optimize database queries", completed: true },
        { id: 3, title: "Implement lazy loading", completed: false },
        { id: 4, title: "Cache optimization", completed: false }
      ]
    }
  ],

  statusOptions: [
    { value: 'todo', label: 'To Do', color: 'bg-gray-100 text-gray-800' },
    { value: 'in_progress', label: 'In Progress', color: 'bg-blue-100 text-blue-800' },
    { value: 'review', label: 'Review', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'completed', label: 'Completed', color: 'bg-green-100 text-green-800' }
  ],

  priorityOptions: [
    { value: 'low', label: 'Low', color: 'bg-green-100 text-green-800' },
    { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'high', label: 'High', color: 'bg-red-100 text-red-800' }
  ]
}