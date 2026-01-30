import PropTypes from "prop-types";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export function ProgressBar({
  value = 0,
  max = 100,
  variant = "primary",
  size = "medium",
  showLabel = false,
  label,
  animated = false,
  className = "",
  ...props
}) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const sizes = {
    small: "h-1.5",
    medium: "h-2.5",
    large: "h-4",
  };

  const variants = {
    primary: "bg-indigo-600",
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    danger: "bg-rose-500",
    gradient: "bg-gradient-to-r from-indigo-500 to-purple-500",
  };

  return (
    <div className={twMerge("w-full", className)} {...props}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1.5 text-xs font-medium text-slate-600">
          <span>{label}</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}
      <div
        className={clsx(
          "w-full bg-slate-200 rounded-full overflow-hidden",
          sizes[size],
        )}
      >
        <div
          className={clsx(
            "h-full rounded-full transition-all duration-500 ease-out",
            variants[variant],
            animated && "animate-pulse",
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

ProgressBar.propTypes = {
  value: PropTypes.number,
  max: PropTypes.number,
  variant: PropTypes.oneOf([
    "primary",
    "success",
    "warning",
    "danger",
    "gradient",
  ]),
  size: PropTypes.oneOf(["small", "medium", "large"]),
  showLabel: PropTypes.bool,
  label: PropTypes.string,
  animated: PropTypes.bool,
  className: PropTypes.string,
};

export default ProgressBar;
