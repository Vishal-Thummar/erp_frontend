// src/data/authData.js
export const authData = {
  users: [
    {
      id: 1,
      email: "superadmin@erp.com",
      password: "superadmin123",
      name: "John Super",
      role: "super_admin",
      company: "ERP Solutions Inc.",
      avatar: "JS",
      permissions: ["all"]
    },
    {
      id: 2,
      email: "companyadmin@techcorp.com",
      password: "companyadmin123",
      name: "Sarah Admin",
      role: "company_admin",
      company: "TechCorp Solutions",
      avatar: "SA",
      permissions: [
        "hr:create", "hr:read", "hr:edit", "hr:delete",
        "account:read", "account:write",
        "projects:all",
        "employees:read", "employees:edit"
      ]
    },
    {
      id: 3,
      email: "hr@techcorp.com",
      password: "hr123",
      name: "Mike HR",
      role: "hr",
      company: "TechCorp Solutions",
      avatar: "MH",
      permissions: [
        "employees:create", "employees:read", "employees:edit",
        "employees:delete", "projects:read", "attendance:all"
      ]
    },
    {
      id: 4,
      email: "employee@techcorp.com",
      password: "employee123",
      name: "David Employee",
      role: "employee",
      company: "TechCorp Solutions",
      avatar: "DE",
      permissions: ["profile:read", "profile:edit", "projects:read", "tasks:read"],
      employee_id: "EMP001",
      phone: "+1 (555) 111-2222",
      department: "Development",
      position: "Senior Developer",
      salary: 85000,
      joining_date: "2023-06-15",
      status: "active",
      company_id: 1,
      manager_id: 2,
      manager_name: "Sarah Admin",
      address: "123 Main St, San Francisco, CA",
      date_of_birth: "1990-05-15",
      emergency_contact: "+1 (555) 999-8888",
      skills: ["React", "Node.js", "TypeScript", "AWS"],
      projects: [1, 2]
    }
  ]
}