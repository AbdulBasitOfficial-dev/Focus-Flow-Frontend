import PropTypes from "prop-types";
import { Card } from "../Card"; // We can reuse our generic Card
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export function StatCard({
  title,
  value,
  icon,
  trend,
  trendDirection = "up",
  trendLabel,
  color = "indigo",
  className,
  ...props
}) {
  const colorMap = {
    indigo: "text-indigo-600 bg-indigo-50",
    emerald: "text-emerald-600 bg-emerald-50",
    amber: "text-amber-600 bg-amber-50",
    rose: "text-rose-600 bg-rose-50",
    slate: "text-slate-600 bg-slate-50",
  };

  const trendColor =
    trendDirection === "up"
      ? "text-emerald-600"
      : trendDirection === "down"
        ? "text-rose-600"
        : "text-slate-500";
  const trendIcon =
    trendDirection === "up" ? "↑" : trendDirection === "down" ? "↓" : "→";

  return (
    <Card className={twMerge("flex flex-col", className)} {...props}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
        </div>
        {icon && (
          <div className={clsx("p-2 rounded-lg", colorMap[color])}>
            <div className="w-6 h-6 flex items-center justify-center text-lg">
              {icon}
            </div>
          </div>
        )}
      </div>

      {trend && (
        <div className="flex items-center text-sm">
          <span
            className={clsx(
              "font-medium inline-flex items-center mr-2",
              trendColor,
            )}
          >
            <span className="mr-1">{trendIcon}</span>
            {trend}
          </span>
          <span className="text-slate-500">{trendLabel}</span>
        </div>
      )}
    </Card>
  );
}

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.node,
  trend: PropTypes.string,
  trendDirection: PropTypes.oneOf(["up", "down", "neutral"]),
  trendLabel: PropTypes.string,
  color: PropTypes.oneOf(["indigo", "emerald", "amber", "rose", "slate"]),
  className: PropTypes.string,
};

export default StatCard;
