import { useMemo } from "react";
import PropTypes from "prop-types";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { format, parseISO } from "date-fns";

/**
 * DailyProgressChart - Visualizes completed vs pending tasks per day
 */
export function DailyProgressChart({
  data = [],
  isLoading = false,
  height = 280,
}) {
  // Transform data for the chart
  const chartData = useMemo(() => {
    if (!data || data.length === 0) return [];

    return data.map((day) => ({
      date: day.date,
      displayDate: format(parseISO(day.date), "MMM d"),
      shortDate: format(parseISO(day.date), "d"),
      completed: day.completedTasks || 0,
      pending: Math.max(0, (day.totalTasks || 0) - (day.completedTasks || 0)),
      total: day.totalTasks || 0,
      completionRate: day.completionPercent || 0,
    }));
  }, [data]);

  // Custom tooltip component
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const dayData = payload[0]?.payload;
      return (
        <div className="bg-white/95 backdrop-blur-md px-4 py-3 rounded-xl shadow-xl border border-slate-100">
          <p className="font-bold text-slate-800 mb-2 text-sm">
            {dayData?.displayDate}
          </p>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span className="text-slate-600">Completed:</span>
              <span className="font-bold text-emerald-600 ml-auto">
                {dayData?.completed}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
              <span className="text-slate-600">Pending:</span>
              <span className="font-bold text-amber-600 ml-auto">
                {dayData?.pending}
              </span>
            </div>
            <div className="border-t border-slate-100 pt-1.5 mt-1.5">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500">Completion:</span>
                <span className="font-bold text-indigo-600 ml-auto">
                  {Math.round(dayData?.completionRate || 0)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  // Loading skeleton
  if (isLoading) {
    return (
      <div
        className="w-full bg-slate-50 rounded-xl animate-pulse flex items-center justify-center"
        style={{ height }}
      >
        <div className="text-slate-400 text-sm font-medium">
          Loading chart data...
        </div>
      </div>
    );
  }

  // Empty state
  if (chartData.length === 0) {
    return (
      <div
        className="w-full bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl flex flex-col items-center justify-center gap-3 border border-dashed border-slate-200"
        style={{ height }}
      >
        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
          <svg
            className="w-6 h-6 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        </div>
        <p className="text-slate-500 text-sm font-medium">No data available</p>
        <p className="text-slate-400 text-xs">
          Complete tasks to see your progress
        </p>
      </div>
    );
  }

  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="completedGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="pendingGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#e2e8f0"
            vertical={false}
          />
          <XAxis
            dataKey="shortDate"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#94a3b8", fontSize: 11, fontWeight: 500 }}
            dy={10}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#94a3b8", fontSize: 11, fontWeight: 500 }}
            allowDecimals={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{
              paddingTop: "16px",
              fontSize: "12px",
              fontWeight: 500,
            }}
          />
          <Area
            type="monotone"
            dataKey="completed"
            name="Completed"
            stroke="#10b981"
            strokeWidth={2.5}
            fill="url(#completedGradient)"
            dot={{ r: 3, fill: "#10b981", strokeWidth: 0 }}
            activeDot={{
              r: 5,
              fill: "#10b981",
              stroke: "#fff",
              strokeWidth: 2,
            }}
          />
          <Area
            type="monotone"
            dataKey="pending"
            name="Pending"
            stroke="#f59e0b"
            strokeWidth={2}
            fill="url(#pendingGradient)"
            dot={{ r: 2, fill: "#f59e0b", strokeWidth: 0 }}
            activeDot={{
              r: 4,
              fill: "#f59e0b",
              stroke: "#fff",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

DailyProgressChart.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      date: PropTypes.string.isRequired,
      totalTasks: PropTypes.number,
      completedTasks: PropTypes.number,
      completionPercent: PropTypes.number,
    }),
  ),
  isLoading: PropTypes.bool,
  height: PropTypes.number,
};

export default DailyProgressChart;
