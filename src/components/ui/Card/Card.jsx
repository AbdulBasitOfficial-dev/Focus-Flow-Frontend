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
    "relative rounded-xl transition-all duration-200 overflow-hidden";

  const variants = {
    default: "",
    flat: "border-transparent",
    outlined: "bg-transparent",
    elevated: "border-transparent",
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
      hover && "hover:-translate-y-1 cursor-pointer",
      className,
    ),
  );

  // Get shadow based on variant
  const getShadow = () => {
    if (variant === "elevated") {
      return "var(--shadow-md)";
    }
    if (variant === "default") {
      return "var(--shadow-sm)";
    }
    return "none";
  };

  return (
    <div
      className={classes}
      onClick={onClick}
      style={{
        backgroundColor: "var(--color-bg-secondary)",
        border: "1px solid var(--color-border-primary)",
        boxShadow: getShadow(),
      }}
      {...props}
    >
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
      className={twMerge("text-lg font-semibold", className)}
      style={{ color: "var(--color-text-primary)" }}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardBody({ children, className = "", ...props }) {
  return (
    <div
      className={twMerge("", className)}
      style={{ color: "var(--color-text-secondary)" }}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardFooter({ children, className = "", ...props }) {
  return (
    <div
      className={twMerge(
        "mt-4 pt-4 flex items-center justify-between",
        className,
      )}
      style={{ borderTop: "1px solid var(--color-border-primary)" }}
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
