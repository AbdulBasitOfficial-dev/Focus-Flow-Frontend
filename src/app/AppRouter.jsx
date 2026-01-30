import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppProviders from "./AppProviders";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import DesignSystemDemo from "../components/ui/demo/DesignSystemDemo";
import TasksPage from "../features/tasks/pages/TasksPage";
import DashboardPage from "../pages/DashboardPage";
import LoginPage from "../pages/Auth/LoginPage";
import SignupPage from "../pages/Auth/SignupPage";
import RewardsPage from "../features/rewards/pages/RewardsPage";
import TitlesPage from "../features/rewards/pages/TitlesPage";
import StreaksPage from "../pages/StreaksPage";
import NotificationsPage from "../pages/NotificationsPage";
import ProfilePage from "../pages/ProfilePage";
import HistoryPage from "../pages/HistoryPage";
import SettingsPage from "../pages/SettingsPage";

// 404 Page
const NotFoundPage = () => (
  <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-center p-4">
    <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-300">
      <span className="text-5xl font-black">404</span>
    </div>
    <h1 className="text-2xl font-black text-slate-900 mb-2">Page Not Found</h1>
    <p className="text-slate-500 max-w-md mb-6">
      The page you're looking for doesn't exist or has been moved.
    </p>
    <a
      href="/dashboard"
      className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors"
    >
      Go to Dashboard
    </a>
  </div>
);

/**
 * App Router - defines all application routes
 */
export function AppRouter() {
  return (
    <BrowserRouter>
      <AppProviders>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoute>
                <SignupPage />
              </PublicRoute>
            }
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tasks"
            element={
              <ProtectedRoute>
                <TasksPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/streaks"
            element={
              <ProtectedRoute>
                <StreaksPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/rewards"
            element={
              <ProtectedRoute>
                <RewardsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/rewards/titles"
            element={
              <ProtectedRoute>
                <TitlesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/titles"
            element={<Navigate to="/rewards/titles" replace />}
          />
          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <HistoryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <NotificationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />

          {/* Design System Demo */}
          <Route path="/demo" element={<DesignSystemDemo />} />

          {/* Default Routes */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppProviders>
    </BrowserRouter>
  );
}

export default AppRouter;
