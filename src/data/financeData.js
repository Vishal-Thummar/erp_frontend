// src/data/financeData.js
export const financeData = {
  revenue: {
    monthly: [
      { month: 'Jan', revenue: 85000, expenses: 65000 },
      { month: 'Feb', revenue: 92000, expenses: 72000 },
      { month: 'Mar', revenue: 105000, expenses: 78000 },
      { month: 'Apr', revenue: 98000, expenses: 71000 },
      { month: 'May', revenue: 112000, expenses: 82000 },
      { month: 'Jun', revenue: 125000, expenses: 85000 }
    ],
    yearly: 1250000,
    growth: 18.5
  },
  expenses: {
    categories: [
      { name: 'Salaries', amount: 650000, percentage: 52 },
      { name: 'Infrastructure', amount: 120000, percentage: 9.6 },
      { name: 'Marketing', amount: 80000, percentage: 6.4 },
      { name: 'Operations', amount: 150000, percentage: 12 },
      { name: 'Others', amount: 250000, percentage: 20 }
    ],
    total: 1250000
  },
  salaries: [
    { employee_id: 'EMP001', name: 'David Employee', department: 'Development', salary: 85000, bonus: 5000 },
    { employee_id: 'EMP002', name: 'Lisa Developer', department: 'Development', salary: 75000, bonus: 4000 },
    { employee_id: 'EMP003', name: 'Mark Tester', department: 'QA', salary: 65000, bonus: 3000 },
    { employee_id: 'EMP004', name: 'Emma Designer', department: 'Design', salary: 70000, bonus: 3500 }
  ],
  budgets: [
    { project_id: 1, project_name: 'ERP System Redesign', budget: 150000, spent: 98000, remaining: 52000 },
    { project_id: 2, project_name: 'Mobile Banking App', budget: 200000, spent: 82000, remaining: 118000 },
    { project_id: 3, project_name: 'E-commerce Platform', budget: 180000, spent: 27000, remaining: 153000 },
    { project_id: 4, project_name: 'Healthcare System', budget: 250000, spent: 210000, remaining: 40000 }
  ]
}