import PropTypes from "prop-types";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export function SkeletonLoader({
  width,
  height,
  variant = "text",
  className = "",
  ...props
}) {
  const baseClasses = "animate-pulse bg-slate-200";

  const variants = {
    text: "rounded",
    circular: "rounded-full",
    rectangular: "rounded-lg",
  };

  const style = {
    width: width,
    height: height,
  };

  return (
    <div
      className={twMerge(clsx(baseClasses, variants[variant], className))}
      style={style}
      aria-hidden="true"
      {...props}
    />
  );
}

SkeletonLoader.propTypes = {
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  variant: PropTypes.oneOf(["text", "circular", "rectangular"]),
  className: PropTypes.string,
};

export default SkeletonLoader;
