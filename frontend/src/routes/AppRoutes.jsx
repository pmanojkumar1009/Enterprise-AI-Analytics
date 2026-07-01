import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../components/auth/AuthLayout";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import RoleProtectedRoute from "../components/auth/RoleProtectedRoute";

import Dashboard from "../pages/Dashboard/Dashboard";
import Revenue from "../pages/Revenue/Revenue";
import Customers from "../pages/Customers/Customers";
import Products from "../pages/Products/Products";
import SalesPerformance from "../pages/SalesPerformance/SalesPerformance";
import AIAssistant from "../pages/AIAssistant/AIAssistant";

import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import ForgotPassword from "../pages/Auth/ForgotPassword";
import Admin from "../pages/Admin/Admin";
import UserManagement from "../pages/UserManagement/UserManagement";
import Reports from "../pages/Reports/Reports";
import Settings from "../pages/Settings/Settings";
import Profile from "../pages/Profile/Profile";
import ChangePassword from "../pages/ChangePassword/ChangePassword";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= Authentication ================= */}
        <Route element={<AuthLayout />}>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>

        {/* ================= Protected Dashboard ================= */}
        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route
            path="/dashboard"
            element={
              <RoleProtectedRoute allowedRoles={["Viewer", "Analyst", "Admin", "Super Admin"]}>
                <Dashboard />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/revenue"
            element={
              <RoleProtectedRoute allowedRoles={["Viewer", "Analyst", "Admin", "Super Admin"]}>
                <Revenue />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/customers"
            element={
              <RoleProtectedRoute allowedRoles={["Viewer", "Analyst", "Admin", "Super Admin"]}>
                <Customers />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/products"
            element={
              <RoleProtectedRoute allowedRoles={["Viewer", "Analyst", "Admin", "Super Admin"]}>
                <Products />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/sales-performance"
            element={
              <RoleProtectedRoute allowedRoles={["Viewer", "Analyst", "Admin", "Super Admin"]}>
                <SalesPerformance />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/ai"
            element={
              <RoleProtectedRoute allowedRoles={["Analyst", "Admin", "Super Admin"]}>
                <AIAssistant />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <RoleProtectedRoute allowedRoles={["Admin", "Super Admin"]}>
                <Admin />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/users"
            element={
              <RoleProtectedRoute allowedRoles={["Admin", "Super Admin"]}>
                <UserManagement />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/reports"
            element={
              <RoleProtectedRoute allowedRoles={["Viewer", "Analyst", "Admin", "Super Admin"]}>
                <Reports />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <RoleProtectedRoute allowedRoles={["Admin", "Super Admin"]}>
                <Settings />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <RoleProtectedRoute allowedRoles={["Viewer", "Analyst", "Admin", "Super Admin"]}>
                <Profile />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/change-password"
            element={
              <RoleProtectedRoute allowedRoles={["Viewer", "Analyst", "Admin", "Super Admin"]}>
                <ChangePassword />
              </RoleProtectedRoute>
            }
          />
        </Route>

        {/* ================= Unknown Routes ================= */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
