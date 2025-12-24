// src/data/leaveData.js
export const leaveData = {
  leaveRequests: [
    {
      id: 1,
      leave_id: "LEAVE001",
      employee_id: 1,
      employee_name: "David Employee",
      leave_type: "annual",
      start_date: "2024-04-01",
      end_date: "2024-04-05",
      total_days: 5,
      reason: "Family vacation",
      status: "approved",
      applied_date: "2024-03-15",
      approved_by: 2,
      approved_by_name: "Sarah Admin",
      approved_date: "2024-03-18",
      notes: "Enjoy your vacation!"
    },
    {
      id: 2,
      leave_id: "LEAVE002",
      employee_id: 1,
      employee_name: "David Employee",
      leave_type: "sick",
      start_date: "2024-03-10",
      end_date: "2024-03-12",
      total_days: 3,
      reason: "Medical appointment and recovery",
      status: "approved",
      applied_date: "2024-03-08",
      approved_by: 2,
      approved_by_name: "Sarah Admin",
      approved_date: "2024-03-09",
      notes: "Get well soon"
    },
    {
      id: 3,
      leave_id: "LEAVE003",
      employee_id: 1,
      employee_name: "David Employee",
      leave_type: "casual",
      start_date: "2024-04-15",
      end_date: "2024-04-16",
      total_days: 2,
      reason: "Personal work",
      status: "pending",
      applied_date: "2024-03-22",
      approved_by: null,
      approved_by_name: null,
      approved_date: null,
      notes: ""
    },
    {
      id: 4,
      leave_id: "LEAVE004",
      employee_id: 1,
      employee_name: "David Employee",
      leave_type: "annual",
      start_date: "2024-01-05",
      end_date: "2024-01-10",
      total_days: 6,
      reason: "New Year celebration",
      status: "approved",
      applied_date: "2023-12-20",
      approved_by: 2,
      approved_by_name: "Sarah Admin",
      approved_date: "2023-12-22",
      notes: "Happy New Year!"
    }
  ],

  leaveTypes: [
    { value: "annual", label: "Annual Leave", days_allowed: 20, color: "bg-blue-100 text-blue-800" },
    { value: "sick", label: "Sick Leave", days_allowed: 15, color: "bg-green-100 text-green-800" },
    { value: "casual", label: "Casual Leave", days_allowed: 12, color: "bg-yellow-100 text-yellow-800" },
    { value: "maternity", label: "Maternity Leave", days_allowed: 90, color: "bg-pink-100 text-pink-800" },
    { value: "paternity", label: "Paternity Leave", days_allowed: 10, color: "bg-purple-100 text-purple-800" },
    { value: "unpaid", label: "Unpaid Leave", days_allowed: 30, color: "bg-gray-100 text-gray-800" }
  ],

  leaveBalances: [
    { type: "annual", total: 20, used: 6, remaining: 14 },
    { type: "sick", total: 15, used: 3, remaining: 12 },
    { type: "casual", total: 12, used: 0, remaining: 12 },
    { type: "maternity", total: 90, used: 0, remaining: 90 },
    { type: "paternity", total: 10, used: 0, remaining: 10 }
  ],

  statusOptions: [
    { value: "pending", label: "Pending", color: "bg-yellow-100 text-yellow-800" },
    { value: "approved", label: "Approved", color: "bg-green-100 text-green-800" },
    { value: "rejected", label: "Rejected", color: "bg-red-100 text-red-800" },
    { value: "cancelled", label: "Cancelled", color: "bg-gray-100 text-gray-800" }
  ]
}