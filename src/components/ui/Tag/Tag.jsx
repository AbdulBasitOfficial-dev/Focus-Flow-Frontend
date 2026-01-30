import PropTypes from "prop-types";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export function Tag({
  label,
  onRemove,
  onClick,
  variant = "neutral",
  className = "",
  ...props
}) {
  const variants = {
    neutral: "bg-slate-100 text-slate-700 border-slate-200",
    primary: "bg-indigo-50 text-indigo-700 border-indigo-200",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    danger: "bg-rose-50 text-rose-700 border-rose-200",
  };

  const classes = twMerge(
    clsx(
      "inline-flex items-center px-2.5 py-0.5 rounded-md text-sm font-medium border transition-colors",
      variants[variant],
      onClick && "cursor-pointer hover:bg-opacity-80 active:bg-opacity-100",
      className,
    ),
  );

  return (
    <span className={classes} onClick={onClick} {...props}>
      {label}
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove(e);
          }}
          className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full hover:bg-black/10 focus:outline-none focus:bg-black/10 transition-colors"
          aria-label={`Remove ${label}`}
        >
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </span>
  );
}

Tag.propTypes = {
  label: PropTypes.string.isRequired,
  onRemove: PropTypes.func,
  onClick: PropTypes.func,
  variant: PropTypes.oneOf([
    "neutral",
    "primary",
    "success",
    "warning",
    "danger",
  ]),
  className: PropTypes.string,
};

export default Tag;
