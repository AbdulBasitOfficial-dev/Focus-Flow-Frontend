import PropTypes from "prop-types";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export function Avatar({
  src,
  alt,
  initials,
  size = "medium",
  status,
  bordered = false,
  className = "",
  ...props
}) {
  const sizes = {
    small: "w-8 h-8 text-xs",
    medium: "w-10 h-10 text-sm",
    large: "w-12 h-12 text-base",
    xlarge: "w-16 h-16 text-lg",
  };

  const statusColors = {
    online: "bg-emerald-500",
    busy: "bg-rose-500",
    away: "bg-amber-500",
    offline: "bg-slate-400",
  };

  return (
    <div className="relative inline-block">
      <div
        className={twMerge(
          clsx(
            "relative flex items-center justify-center rounded-full bg-slate-200 text-slate-600 font-semibold overflow-hidden object-cover select-none",
            sizes[size],
            bordered && "ring-2 ring-white",
            className,
          ),
        )}
        {...props}
      >
        {src ? (
          <img
            src={src}
            alt={alt || "Avatar"}
            className="w-full h-full object-cover"
          />
        ) : (
          <span>{initials || "?"}</span>
        )}
      </div>

      {status && (
        <span
          className={clsx(
            "absolute bottom-0 right-0 block rounded-full ring-2 ring-white",
            statusColors[status],
            size === "small" ? "w-2 h-2" : "w-3 h-3",
          )}
        />
      )}
    </div>
  );
}

Avatar.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string,
  initials: PropTypes.string,
  size: PropTypes.oneOf(["small", "medium", "large", "xlarge"]),
  status: PropTypes.oneOf(["online", "busy", "away", "offline"]),
  bordered: PropTypes.bool,
  className: PropTypes.string,
};

export default Avatar;
