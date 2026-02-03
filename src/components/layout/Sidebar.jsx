import { useLocation, Link } from "react-router-dom";
import PropTypes from "prop-types";
import clsx from "clsx";
import {
  LayoutDashboard,
  CheckSquare,
  Trophy,
  History,
  Settings,
  X,
  Zap,
  Flame,
} from "lucide-react";
import { Button } from "../ui";
import { useAuth } from "../../store/AuthContext";
import { useAvatar } from "../../hooks/useAvatar";

export function Sidebar({ isOpen, onClose, className }) {
  const location = useLocation();
  const { user } = useAuth();
  const { currentAvatar } = useAvatar();

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Tasks", href: "/tasks", icon: CheckSquare },
    { name: "Streaks", href: "/streaks", icon: Flame },
    { name: "Rewards", href: "/rewards", icon: Trophy },
    { name: "History", href: "/history", icon: History },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  const isActive = (path) => location.pathname === path;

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
    <>
      {/* Mobile overlay */}
      <div
        className={clsx(
          "fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm transition-opacity lg:hidden",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sidebar container - Fixed position on desktop, overlay on mobile */}
      <aside
        className={clsx(
          // Base styles
          "fixed inset-y-0 left-0 z-50 w-64 flex flex-col",
          // Mobile: slide in/out
          "transform transition-transform duration-200 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full",
          // Desktop: always visible
          "lg:translate-x-0",
          className,
        )}
        style={{
          backgroundColor: "var(--color-bg-secondary)",
          borderRight: "1px solid var(--color-border-primary)",
          height: "100vh",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between h-16 px-6 flex-shrink-0"
          style={{ borderBottom: "1px solid var(--color-border-primary)" }}
        >
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-indigo-600 fill-current" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              FocusFlow
            </span>
          </div>
          <Button
            variant="ghost"
            size="small"
            onClick={onClose}
            className="lg:hidden -mr-2"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Navigation - Scrollable if content overflows */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                to={item.href}
                className={clsx(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "bg-indigo-50 text-indigo-700"
                    : "hover:text-slate-900",
                )}
                style={
                  !active
                    ? {
                        color: "var(--color-text-secondary)",
                      }
                    : {}
                }
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.backgroundColor =
                      "var(--color-bg-tertiary)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }
                }}
                onClick={() => window.innerWidth < 1024 && onClose()}
              >
                <item.icon
                  className={clsx(
                    "w-5 h-5",
                    active
                      ? "text-indigo-600"
                      : "text-slate-400 group-hover:text-slate-500",
                  )}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* User Profile / Footer - Fixed at bottom */}
        <div
          className="p-4 flex-shrink-0"
          style={{ borderTop: "1px solid var(--color-border-primary)" }}
        >
          <Link
            to="/profile"
            className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:opacity-90"
            style={{
              backgroundColor: "var(--color-bg-tertiary)",
              border: "1px solid var(--color-border-primary)",
            }}
            onClick={() => window.innerWidth < 1024 && onClose()}
          >
            {renderAvatar()}
            <div className="flex-1 min-w-0">
              <p
                className="text-sm font-medium truncate"
                style={{ color: "var(--color-text-primary)" }}
              >
                {user?.name || "User"}
              </p>
              <p
                className="text-xs truncate"
                style={{ color: "var(--color-text-tertiary)" }}
              >
                {user?.role === "admin" ? "Administrator" : "Free Plan"}
              </p>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
}

Sidebar.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default Sidebar;
