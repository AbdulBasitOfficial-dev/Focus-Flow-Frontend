import { useState, useEffect, useCallback } from "react";
import { format, subDays } from "date-fns";
import {
  Calendar,
  TrendingUp,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Target,
  Flame,
} from "lucide-react";
import MainLayout from "../components/layout/MainLayout";
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Badge,
  Button,
  SkeletonLoader,
} from "../components/ui";
import { dashboardService } from "../services";

export default function HistoryPage() {
  const [history, setHistory] = useState(null);
  const [range, setRange] = useState("7d");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const rangeOptions = [
    { label: "7 Days", value: "7d" },
    { label: "14 Days", value: "14d" },
    { label: "30 Days", value: "30d" },
    { label: "3 Months", value: "3m" },
  ];

  const fetchHistory = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await dashboardService.getHistory(range);
      setHistory(data);
    } catch (err) {
      setError(err.message || "Failed to fetch history");
    } finally {
      setIsLoading(false);
    }
  }, [range]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const getCompletionColor = (percentage) => {
    if (percentage >= 80) return "bg-emerald-500";
    if (percentage >= 50) return "bg-amber-500";
    if (percentage > 0) return "bg-orange-500";
    return "bg-slate-200";
  };

  const getCompletionBadge = (percentage) => {
    if (percentage >= 80) return { variant: "success", text: "Excellent" };
    if (percentage >= 50) return { variant: "warning", text: "Good" };
    if (percentage > 0) return { variant: "danger", text: "Needs Work" };
    return { variant: "neutral", text: "Missed" };
  };

  if (isLoading && !history) {
    return (
      <MainLayout>
        <div className="space-y-8 animate-fade-in">
          <div className="flex justify-between items-center">
            <div className="space-y-2">
              <SkeletonLoader width="200px" height="32px" />
              <SkeletonLoader width="150px" height="20px" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <SkeletonLoader height="100px" borderRadius="12px" />
            <SkeletonLoader height="100px" borderRadius="12px" />
            <SkeletonLoader height="100px" borderRadius="12px" />
            <SkeletonLoader height="100px" borderRadius="12px" />
          </div>
          <SkeletonLoader height="300px" borderRadius="16px" />
        </div>
      </MainLayout>
    );
  }

  if (error && !history) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
          <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 mb-2">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-800">
            Failed to load history
          </h2>
          <p className="text-slate-500 max-w-md">{error}</p>
          <Button
            variant="primary"
            onClick={fetchHistory}
            icon={<RefreshCw className="w-4 h-4" />}
          >
            Try Again
          </Button>
        </div>
      </MainLayout>
    );
  }

  // Calculate summary stats from history
  const dailyData = history?.dailyBreakdown || [];
  const totalDays = dailyData.length;
  const perfectDays = dailyData.filter(
    (d) => d.completionPercent === 100,
  ).length;
  const averageCompletion = totalDays
    ? Math.round(
        dailyData.reduce((sum, d) => sum + (d.completionPercent || 0), 0) /
          totalDays,
      )
    : 0;
  const totalPointsEarned = dailyData.reduce(
    (sum, d) => sum + (d.pointsEarned || 0),
    0,
  );

  return (
    <MainLayout>
      <div className="space-y-8 animate-fade-in pb-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Completion History
            </h1>
            <p className="text-slate-500 mt-1 font-medium">
              Track your journey over time. Every day counts.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-slate-100/50 p-1 rounded-xl">
              {rangeOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setRange(option.value)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    range === option.value
                      ? "bg-white text-indigo-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white border-none shadow-lg shadow-emerald-200">
            <CardBody className="p-5">
              <p className="text-emerald-100 text-xs font-bold uppercase tracking-wider">
                Perfect Days
              </p>
              <p className="text-3xl font-black mt-1">{perfectDays}</p>
              <p className="text-emerald-100/80 text-xs mt-0.5">
                of {totalDays} days
              </p>
            </CardBody>
          </Card>

          <Card className="bg-gradient-to-br from-indigo-500 to-violet-500 text-white border-none shadow-lg shadow-indigo-200">
            <CardBody className="p-5">
              <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider">
                Average
              </p>
              <p className="text-3xl font-black mt-1">{averageCompletion}%</p>
              <p className="text-indigo-100/80 text-xs mt-0.5">
                completion rate
              </p>
            </CardBody>
          </Card>

          <Card className="bg-gradient-to-br from-amber-500 to-orange-500 text-white border-none shadow-lg shadow-amber-200">
            <CardBody className="p-5">
              <p className="text-amber-100 text-xs font-bold uppercase tracking-wider">
                Points Earned
              </p>
              <p className="text-3xl font-black mt-1">
                {totalPointsEarned.toLocaleString()}
              </p>
              <p className="text-amber-100/80 text-xs mt-0.5">in this period</p>
            </CardBody>
          </Card>

          <Card className="bg-gradient-to-br from-slate-700 to-slate-800 text-white border-none shadow-lg shadow-slate-300">
            <CardBody className="p-5">
              <p className="text-slate-300 text-xs font-bold uppercase tracking-wider">
                Time Period
              </p>
              <p className="text-3xl font-black mt-1">{totalDays}</p>
              <p className="text-slate-300/80 text-xs mt-0.5">days tracked</p>
            </CardBody>
          </Card>
        </div>

        {/* Daily Breakdown */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-500" />
            <h2 className="text-xl font-black text-slate-800 tracking-tight">
              Daily Breakdown
            </h2>
          </div>

          {dailyData.length > 0 ? (
            <Card>
              <CardBody className="p-0">
                <div className="divide-y divide-slate-100">
                  {dailyData.map((day, index) => {
                    const badge = getCompletionBadge(
                      day.completionPercent || 0,
                    );
                    return (
                      <div
                        key={day.date || index}
                        className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors"
                      >
                        <div className="w-16 text-center flex-shrink-0">
                          <p className="text-xs font-bold text-slate-400 uppercase">
                            {day.date
                              ? format(new Date(day.date), "EEE")
                              : "N/A"}
                          </p>
                          <p className="text-lg font-black text-slate-900">
                            {day.date ? format(new Date(day.date), "d") : "-"}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            {day.date ? format(new Date(day.date), "MMM") : ""}
                          </p>
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-slate-700">
                              {day.completedCount || 0} of {day.totalTasks || 0}{" "}
                              tasks
                            </span>
                            <Badge variant={badge.variant} size="small">
                              {badge.text}
                            </Badge>
                          </div>
                          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${getCompletionColor(day.completionPercent || 0)}`}
                              style={{
                                width: `${day.completionPercent || 0}%`,
                              }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-4 flex-shrink-0">
                          <div className="text-right">
                            <p className="text-lg font-bold text-slate-900">
                              {day.completionPercent || 0}%
                            </p>
                            <p className="text-xs text-slate-400">
                              +{day.pointsEarned || 0} pts
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardBody>
            </Card>
          ) : (
            <Card className="border-dashed">
              <CardBody className="p-16 text-center">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                  <Calendar className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  No history yet
                </h3>
                <p className="text-slate-500 max-w-sm mx-auto">
                  Start completing your daily tasks to build up your history and
                  track your progress over time.
                </p>
              </CardBody>
            </Card>
          )}
        </section>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span>80%+ Excellent</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <span>50%+ Good</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span>1%+ Needs Work</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-slate-200"></div>
            <span>0% Missed</span>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
