import { useState, useEffect, createContext, useContext } from "react";
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react";
import PropTypes from "prop-types";

// Toast Context for global state
const ToastContext = createContext(null);

/**
 * Toast notification types configuration
 */
const toastConfig = {
  success: {
    icon: CheckCircle,
    bgClass: "bg-emerald-50 border-emerald-200",
    iconClass: "text-emerald-500",
    titleClass: "text-emerald-900",
    messageClass: "text-emerald-700",
  },
  error: {
    icon: AlertCircle,
    bgClass: "bg-rose-50 border-rose-200",
    iconClass: "text-rose-500",
    titleClass: "text-rose-900",
    messageClass: "text-rose-700",
  },
  warning: {
    icon: AlertTriangle,
    bgClass: "bg-amber-50 border-amber-200",
    iconClass: "text-amber-500",
    titleClass: "text-amber-900",
    messageClass: "text-amber-700",
  },
  info: {
    icon: Info,
    bgClass: "bg-indigo-50 border-indigo-200",
    iconClass: "text-indigo-500",
    titleClass: "text-indigo-900",
    messageClass: "text-indigo-700",
  },
  reward: {
    icon: CheckCircle,
    bgClass: "bg-gradient-to-r from-amber-50 to-yellow-50 border-amber-300",
    iconClass: "text-amber-500",
    titleClass: "text-amber-900",
    messageClass: "text-amber-700",
  },
};

/**
 * Individual Toast Component
 */
function ToastItem({
  id,
  type = "info",
  title,
  message,
  onClose,
  duration = 5000,
}) {
  const [isExiting, setIsExiting] = useState(false);
  const config = toastConfig[type] || toastConfig.info;
  const Icon = config.icon;

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      onClose(id);
    }, 300);
  };

  return (
    <div
      className={`
        flex items-start gap-3 p-4 rounded-2xl border shadow-lg 
        backdrop-blur-sm min-w-[320px] max-w-md
        transition-all duration-300 ease-out
        ${config.bgClass}
        ${isExiting ? "opacity-0 translate-x-full" : "opacity-100 translate-x-0"}
      `}
      role="alert"
    >
      <div className={`flex-shrink-0 ${config.iconClass}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        {title && (
          <h4 className={`text-sm font-bold ${config.titleClass}`}>{title}</h4>
        )}
        {message && (
          <p className={`text-sm mt-0.5 ${config.messageClass}`}>{message}</p>
        )}
      </div>
      <button
        onClick={handleClose}
        className="flex-shrink-0 p-1 rounded-lg hover:bg-black/5 transition-colors"
        aria-label="Close notification"
      >
        <X className="w-4 h-4 text-slate-400" />
      </button>
    </div>
  );
}

ToastItem.propTypes = {
  id: PropTypes.string.isRequired,
  type: PropTypes.oneOf(["success", "error", "warning", "info", "reward"]),
  title: PropTypes.string,
  message: PropTypes.string,
  onClose: PropTypes.func.isRequired,
  duration: PropTypes.number,
};

/**
 * Toast Container - renders all active toasts
 */
function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-3">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} {...toast} onClose={removeToast} />
      ))}
    </div>
  );
}

ToastContainer.propTypes = {
  toasts: PropTypes.array.isRequired,
  removeToast: PropTypes.func.isRequired,
};

/**
 * Toast Provider Component
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = ({ type = "info", title, message, duration = 5000 }) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setToasts((prev) => [...prev, { id, type, title, message, duration }]);
    return id;
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const toast = {
    success: (title, message) => addToast({ type: "success", title, message }),
    error: (title, message) => addToast({ type: "error", title, message }),
    warning: (title, message) => addToast({ type: "warning", title, message }),
    info: (title, message) => addToast({ type: "info", title, message }),
    reward: (title, message) =>
      addToast({ type: "reward", title, message, duration: 8000 }),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  );
}

ToastProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

/**
 * useToast hook for consuming the toast context
 */
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

export { ToastContext };
