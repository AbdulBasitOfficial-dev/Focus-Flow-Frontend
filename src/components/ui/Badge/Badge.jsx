import PropTypes from "prop-types";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export function Badge({
  children,
  variant = "default",
  size = "medium",
  icon,
  dot = false,
  className = "",
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center font-medium rounded-full cursor-default";

  const variants = {
    default: "bg-slate-100 text-slate-700",
    primary: "bg-indigo-100 text-indigo-700",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    danger: "bg-rose-100 text-rose-700",
    neutral: "bg-gray-100 text-gray-700",
  };

  const sizes = {
    small: "text-[10px] px-2 py-0.5 gap-1",
    medium: "text-xs px-2.5 py-1 gap-1.5",
    large: "text-sm px-3 py-1 gap-2",
  };

  const classes = twMerge(
    clsx(baseClasses, variants[variant], sizes[size], className),
  );

  return (
    <span className={classes} {...props}>
      {dot && (
        <span
          className={clsx(
            "w-1.5 h-1.5 rounded-full",
            variant === "default" ? "bg-slate-500" : "bg-current",
          )}
        />
      )}
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </span>
  );
}

Badge.propTypes = {
  variant: PropTypes.oneOf([
    "default",
    "primary",
    "success",
    "warning",
    "danger",
    "neutral",
  ]),
  size: PropTypes.oneOf(["small", "medium", "large"]),
  icon: PropTypes.node,
  dot: PropTypes.bool,
  className: PropTypes.string,
};

export default Badge;
