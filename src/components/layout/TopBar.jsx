import PropTypes from "prop-types";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, Bell, Flame, User } from "lucide-react";
import { Button } from "../ui";
import { useNotifications } from "../../store/NotificationsContext";
import { useDashboard } from "../../hooks/useDashboard";
import { useAuth } from "../../store/AuthContext";
import { useAvatar } from "../../hooks/useAvatar";

export function TopBar({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { unreadCount } = useNotifications();
  const { overview } = useDashboard();
  const { user } = useAuth();
  const { currentAvatar } = useAvatar();

  const streak = overview?.streaks?.longestCurrent || 0;

  const getPageTitle = () => {
    const path = location.pathname.split("/")[1];
    if (!path) return "Dashboard";
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  // Render avatar based on selection
  const renderAvatar = () => {
    if (currentAvatar.src) {
      return (
        <img
          src={currentAvatar.src}
          alt={`${currentAvatar.label} avatar`}
          className="w-8 h-8 rounded-full object-cover"
        />
      );
    }
    return (
      <div
        className={`w-8 h-8 rounded-full bg-gradient-to-br ${currentAvatar.bgGradient} flex items-center justify-center text-white font-bold text-xs`}
      >
        {user?.name?.charAt(0).toUpperCase() || "U"}
      </div>
    );
  };

  return (
    <header
      className="h-16 flex-shrink-0 transition-colors duration-200"
      style={{
        backgroundColor: "var(--color-bg-secondary)",
        borderBottom: "1px solid var(--color-border-primary)",
      }}
    >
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
          <div
            className="flex items-center gap-2 text-sm"
            style={{ color: "var(--color-text-tertiary)" }}
          >
            <span className="hidden sm:inline">FocusFlow</span>
            <span
              className="hidden sm:inline"
              style={{ color: "var(--color-text-muted)" }}
            >
              /
            </span>
            <h1
              className="font-semibold"
              style={{ color: "var(--color-text-primary)" }}
            >
              {getPageTitle()}
            </h1>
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

          <div
            className="h-6 w-px mx-1 hidden sm:block"
            style={{ backgroundColor: "var(--color-border-primary)" }}
          />

          {/* Notifications */}
          <Button
            variant="ghost"
            size="small"
            onClick={() => navigate("/notifications")}
            className="relative"
            style={{ color: "var(--color-text-tertiary)" }}
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span
                className="absolute top-1 right-1 w-4 h-4 bg-rose-500 rounded-full border-2 text-white text-[10px] font-bold flex items-center justify-center"
                style={{ borderColor: "var(--color-bg-secondary)" }}
              >
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </Button>

          {/* User Profile */}
          <button
            onClick={() => navigate("/profile")}
            className="rounded-full hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            aria-label="Go to profile"
          >
            {renderAvatar()}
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
