import PropTypes from "prop-types";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export function Card({
  children,
  variant = "default",
  padding = "medium",
  hover = false,
  onClick,
  className = "",
  ...props
}) {
  const baseClasses =
    "relative rounded-xl border transition-all duration-200 overflow-hidden";

  const variants = {
    default: "bg-white border-slate-200 shadow-sm",
    flat: "bg-slate-50 border-transparent",
    outlined: "bg-transparent border-slate-200",
    elevated: "bg-white border-transparent shadow-md",
  };

  const paddings = {
    none: "p-0",
    small: "p-3",
    medium: "p-5",
    large: "p-8",
  };

  const classes = twMerge(
    clsx(
      baseClasses,
      variants[variant],
      paddings[padding],
      hover && "hover:-translate-y-1 hover:shadow-lg cursor-pointer",
      className,
    ),
  );

  return (
    <div className={classes} onClick={onClick} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "", ...props }) {
  return (
    <div
      className={twMerge("mb-4 flex items-center justify-between", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, className = "", ...props }) {
  return (
    <h3
      className={twMerge("text-lg font-semibold text-slate-900", className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardBody({ children, className = "", ...props }) {
  return (
    <div className={twMerge("text-slate-600", className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = "", ...props }) {
  return (
    <div
      className={twMerge(
        "mt-4 pt-4 border-t border-slate-100 flex items-center justify-between",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

Card.propTypes = {
  variant: PropTypes.oneOf(["default", "flat", "outlined", "elevated"]),
  padding: PropTypes.oneOf(["none", "small", "medium", "large"]),
  hover: PropTypes.bool,
  onClick: PropTypes.func,
  className: PropTypes.string,
};

export default Card;
