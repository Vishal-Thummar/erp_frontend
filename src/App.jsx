import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Login from "./pages/Login";
import DashboardLayout from "./layouts/DashboardLayout";

// Super Admin Pages
import SuperAdminDashboard from "./pages/SuperAdmin/Dashboard";
import CreateCompanyAdmin from "./pages/SuperAdmin/CreateCompanyAdmin";
import CompanyAdmins from "./pages/SuperAdmin/CompanyAdmins";
import AllCompanies from "./pages/SuperAdmin/AllCompanies";

// Company Admin Pages
import CompanyAdminDashboard from "./pages/CompanyAdmin/Dashboard";
import ManagePermissions from "./pages/CompanyAdmin/ManagePermissions";
import HRManagement from "./pages/CompanyAdmin/HRManagement";
import FinancialDashboard from "./pages/CompanyAdmin/FinancialDashboard";

// HR Pages
import HRDashboard from "./pages/HR/Dashboard";
import HREmployees from "./pages/HR/Employees";
import CreateEmployee from "./pages/HR/CreateEmployee";

// Employee Pages
import EmployeeDashboard from "./pages/Employee/Dashboard";
import EmployeeProfile from "./pages/Employee/Profile";

// Shared Pages
import Projects from "./pages/Projects";
import Tasks from "./pages/Employee/Tasks";
import Leave from "./pages/Employee/Leave";

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          {/* Super Admin Routes */}
          <Route
            path="/super-admin"
            element={
              <ProtectedRoute allowedRoles={["super_admin"]}>
                <DashboardLayout>
                  <SuperAdminDashboard />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/super-admin/create-admin"
            element={
              <ProtectedRoute allowedRoles={["super_admin"]}>
                <DashboardLayout>
                  <CreateCompanyAdmin />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/super-admin/admins"
            element={
              <ProtectedRoute allowedRoles={["super_admin"]}>
                <DashboardLayout>
                  <CompanyAdmins />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/super-admin/companies"
            element={
              <ProtectedRoute allowedRoles={["super_admin"]}>
                <DashboardLayout>
                  <AllCompanies />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* Company Admin Routes */}
          <Route
            path="/company-admin"
            element={
              <ProtectedRoute allowedRoles={["company_admin"]}>
                <DashboardLayout>
                  <CompanyAdminDashboard />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/company-admin/permissions"
            element={
              <ProtectedRoute allowedRoles={["company_admin"]}>
                <DashboardLayout>
                  <ManagePermissions />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/company-admin/hr-management"
            element={
              <ProtectedRoute allowedRoles={["company_admin"]}>
                <DashboardLayout>
                  <HRManagement />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/company-admin/finance"
            element={
              <ProtectedRoute allowedRoles={["company_admin"]}>
                <DashboardLayout>
                  <FinancialDashboard />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* HR Routes */}
          <Route
            path="/hr"
            element={
              <ProtectedRoute allowedRoles={["hr"]}>
                <DashboardLayout>
                  <HRDashboard />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/hr/employees"
            element={
              <ProtectedRoute allowedRoles={["hr"]}>
                <DashboardLayout>
                  <HREmployees />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/hr/employees/create"
            element={
              <ProtectedRoute allowedRoles={["hr"]}>
                <DashboardLayout>
                  <CreateEmployee />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* Employee Routes */}
          <Route
            path="/employee"
            element={
              <ProtectedRoute allowedRoles={["employee"]}>
                <DashboardLayout>
                  <EmployeeDashboard />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee/profile"
            element={
              <ProtectedRoute allowedRoles={["employee"]}>
                <DashboardLayout>
                  <EmployeeProfile />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/employee/tasks"
            element={
              <ProtectedRoute allowedRoles={["employee"]}>
                <DashboardLayout>
                  <Tasks />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee/leave"
            element={
              <ProtectedRoute allowedRoles={["employee"]}>
                <DashboardLayout>
                  <Leave/>
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* Projects Route - Accessible by multiple roles */}
          <Route
            path="/projects"
            element={
              <ProtectedRoute
                allowedRoles={[
                  "super_admin",
                  "company_admin",
                  "hr",
                  "employee",
                ]}
              >
                <DashboardLayout>
                  <Projects />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
