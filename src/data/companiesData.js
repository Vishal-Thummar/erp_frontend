// src/data/companiesData.js
export const companiesData = {
  companies: [
    {
      id: 1,
      name: "TechCorp Solutions",
      email: "info@techcorp.com",
      phone: "+1 (555) 123-4567",
      address: "123 Tech Street, San Francisco, CA",
      status: "active",
      admin_id: 2,
      created_at: "2024-01-15",
      employees_count: 45,
      projects_count: 12,
      revenue: 1250000,
      website: "https://techcorp.com"
    },
    {
      id: 2,
      name: "InnovateTech Ltd",
      email: "contact@innovatetech.com",
      phone: "+1 (555) 987-6543",
      address: "456 Innovation Ave, New York, NY",
      status: "active",
      admin_id: 5,
      created_at: "2024-02-20",
      employees_count: 32,
      projects_count: 8,
      revenue: 850000,
      website: "https://innovatetech.com"
    },
    {
      id: 3,
      name: "Digital Solutions Inc",
      email: "hello@digitalsolutions.com",
      phone: "+1 (555) 456-7890",
      address: "789 Digital Lane, Austin, TX",
      status: "pending",
      admin_id: 6,
      created_at: "2024-03-10",
      employees_count: 28,
      projects_count: 6,
      revenue: 620000,
      website: "https://digitalsolutions.com"
    },
    {
      id: 4,
      name: "Cloud Systems Co",
      email: "support@cloudsystems.com",
      phone: "+1 (555) 234-5678",
      address: "101 Cloud Drive, Seattle, WA",
      status: "active",
      admin_id: 7,
      created_at: "2024-01-30",
      employees_count: 55,
      projects_count: 15,
      revenue: 1800000,
      website: "https://cloudsystems.com"
    }
  ],
  admins: [
    {
      id: 2,
      name: "Sarah Admin",
      email: "sarah@techcorp.com",
      company_id: 1,
      status: "active",
      created_at: "2024-01-15",
      last_login: "2024-03-20 14:30:00"
    },
    {
      id: 5,
      name: "Robert Manager",
      email: "robert@innovatetech.com",
      company_id: 2,
      status: "active",
      created_at: "2024-02-20",
      last_login: "2024-03-19 09:15:00"
    },
    {
      id: 6,
      name: "Lisa Director",
      email: "lisa@digitalsolutions.com",
      company_id: 3,
      status: "pending",
      created_at: "2024-03-10",
      last_login: "2024-03-18 11:45:00"
    },
    {
      id: 7,
      name: "Michael CEO",
      email: "michael@cloudsystems.com",
      company_id: 4,
      status: "active",
      created_at: "2024-01-30",
      last_login: "2024-03-20 16:20:00"
    }
  ]
}