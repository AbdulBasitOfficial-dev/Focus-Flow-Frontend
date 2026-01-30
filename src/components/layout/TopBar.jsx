import PropTypes from "prop-types";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, Bell, Flame, User } from "lucide-react";
import { Button } from "../ui";
import { useNotifications } from "../../store/NotificationsContext";
import { useDashboard } from "../../hooks/useDashboard";
import { useAuth } from "../../store/AuthContext";

export function TopBar({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { unreadCount } = useNotifications();
  const { overview } = useDashboard();
  const { user } = useAuth();

  const streak = overview?.streaks?.longestCurrent || 0;

  const getPageTitle = () => {
    const path = location.pathname.split("/")[1];
    if (!path) return "Dashboard";
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200">
      <div className="flex items-center justify-between h-full px-4 lg:px-8">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="small"
            onClick={onMenuClick}
            className="lg:hidden -ml-2"
          >
            <Menu className="w-5 h-5" />
          </Button>

          {/* Breadcrumbs / Page Title */}
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="hidden sm:inline">FocusFlow</span>
            <span className="hidden sm:inline text-slate-300">/</span>
            <h1 className="font-semibold text-slate-900">{getPageTitle()}</h1>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          {/* Streak Counter */}
          <button
            onClick={() => navigate("/streaks")}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 text-orange-600 rounded-full border border-orange-100 hover:bg-orange-100 transition-colors"
          >
            <Flame className="w-4 h-4 fill-current" />
            <span className="text-sm font-bold">{streak}</span>
            <span className="text-xs font-medium opacity-80 hidden sm:inline">
              day streak
            </span>
          </button>

          <div className="h-6 w-px bg-slate-200 mx-1 hidden sm:block" />

          {/* Notifications */}
          <Button
            variant="ghost"
            size="small"
            onClick={() => navigate("/notifications")}
            className="relative text-slate-500 hover:text-slate-700"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 rounded-full border-2 border-white text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </Button>

          {/* User Profile */}
          <button
            onClick={() => navigate("/profile")}
            className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs hover:bg-indigo-200 transition-colors"
          >
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </button>
        </div>
      </div>
    </header>
  );
}

TopBar.propTypes = {
  onMenuClick: PropTypes.func.isRequired,
};

export default TopBar;
