import { useState, useEffect, useCallback, useMemo } from "react";
import { format } from "date-fns";
import {
  Calendar,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Trophy,
  Zap,
  Target,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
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

const ITEMS_PER_PAGE = 7;

export default function HistoryPage() {
  const [history, setHistory] = useState(null);
  const [range, setRange] = useState("7d");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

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
      setCurrentPage(1); // Reset to first page when data changes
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
    return "bg-slate-300";
  };

  const getCompletionBadge = (percentage) => {
    if (percentage >= 80) return { variant: "success", text: "Excellent" };
    if (percentage >= 50) return { variant: "warning", text: "Good" };
    if (percentage > 0) return { variant: "danger", text: "Needs Work" };
    return { variant: "neutral", text: "No Tasks" };
  };

  // Extract and sort data
  const dailyData = history?.dailyStats || [];
  const sortedDailyData = useMemo(
    () =>
      [...dailyData].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      ),
    [dailyData],
  );

  // Pagination calculations
  const totalItems = sortedDailyData.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedData = sortedDailyData.slice(startIndex, endIndex);

  // Pagination handlers
  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const goToFirstPage = () => goToPage(1);
  const goToLastPage = () => goToPage(totalPages);
  const goToPreviousPage = () => goToPage(currentPage - 1);
  const goToNextPage = () => goToPage(currentPage + 1);

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const start = Math.max(1, currentPage - 2);
      const end = Math.min(totalPages, start + maxVisible - 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
    }

    return pages;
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

  // Extract data from history response
  const summary = history?.summary || {};
  const totalDays = summary.totalDays || dailyData.length;
  const perfectDays = dailyData.filter(
    (d) => d.completionPercent === 100 && d.totalTasks > 0,
  ).length;
  const averageCompletion = Math.round(summary.averageCompletionRate || 0);
  const totalPointsEarned = summary.totalPointsEarned || 0;
  const bestDay = summary.bestDay;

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
            <div
              className="flex p-1 rounded-xl"
              style={{ backgroundColor: "var(--color-bg-tertiary)" }}
            >
              {rangeOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setRange(option.value)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    range === option.value
                      ? "text-indigo-600"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                  style={
                    range === option.value
                      ? {
                          backgroundColor: "var(--color-bg-secondary)",
                          boxShadow: "var(--shadow-sm)",
                        }
                      : {}
                  }
                >
                  {option.label}
                </button>
              ))}
            </div>
            <Button
              variant="ghost"
              size="small"
              onClick={fetchHistory}
              disabled={isLoading}
              icon={
                <RefreshCw
                  className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`}
                />
              }
            />
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white border-none">
            <CardBody className="p-5">
              <div className="flex items-center justify-between mb-2">
                <Trophy className="w-6 h-6 text-emerald-200" />
              </div>
              <p className="text-emerald-100 text-xs font-bold uppercase tracking-wider">
                Perfect Days
              </p>
              <p className="text-3xl font-black mt-1">{perfectDays}</p>
              <p className="text-emerald-100/80 text-xs mt-0.5">
                of {totalDays} days
              </p>
            </CardBody>
          </Card>

          <Card className="bg-gradient-to-br from-indigo-500 to-violet-500 text-white border-none">
            <CardBody className="p-5">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-6 h-6 text-indigo-200" />
              </div>
              <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider">
                Average
              </p>
              <p className="text-3xl font-black mt-1">{averageCompletion}%</p>
              <p className="text-indigo-100/80 text-xs mt-0.5">
                completion rate
              </p>
            </CardBody>
          </Card>

          <Card className="bg-gradient-to-br from-amber-500 to-orange-500 text-white border-none">
            <CardBody className="p-5">
              <div className="flex items-center justify-between mb-2">
                <Zap className="w-6 h-6 text-amber-200" />
              </div>
              <p className="text-amber-100 text-xs font-bold uppercase tracking-wider">
                Points Earned
              </p>
              <p className="text-3xl font-black mt-1">
                {totalPointsEarned.toLocaleString()}
              </p>
              <p className="text-amber-100/80 text-xs mt-0.5">in this period</p>
            </CardBody>
          </Card>

          <Card className="bg-gradient-to-br from-slate-700 to-slate-800 text-white border-none">
            <CardBody className="p-5">
              <div className="flex items-center justify-between mb-2">
                <Target className="w-6 h-6 text-slate-400" />
              </div>
              <p className="text-slate-300 text-xs font-bold uppercase tracking-wider">
                Best Day
              </p>
              {bestDay ? (
                <>
                  <p className="text-2xl font-black mt-1">
                    {bestDay.completedTasks} tasks
                  </p>
                  <p className="text-slate-300/80 text-xs mt-0.5">
                    {format(new Date(bestDay.date), "MMM d, yyyy")}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-2xl font-black mt-1">-</p>
                  <p className="text-slate-300/80 text-xs mt-0.5">
                    No data yet
                  </p>
                </>
              )}
            </CardBody>
          </Card>
        </div>

        {/* Daily Breakdown */}
        <section className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              <h2 className="text-xl font-black text-slate-800 tracking-tight">
                Daily Breakdown
              </h2>
              <span className="text-sm text-slate-400 ml-2">
                ({history?.startDate} to {history?.endDate})
              </span>
            </div>

            {/* Pagination Info */}
            {totalPages > 1 && (
              <p
                className="text-sm"
                style={{ color: "var(--color-text-tertiary)" }}
              >
                Showing {startIndex + 1}-{Math.min(endIndex, totalItems)} of{" "}
                {totalItems} days
              </p>
            )}
          </div>

          {paginatedData.length > 0 ? (
            <>
              <Card>
                <CardBody className="p-0">
                  <div
                    className="divide-y"
                    style={{ borderColor: "var(--color-border-primary)" }}
                  >
                    {paginatedData.map((day, index) => {
                      const badge = getCompletionBadge(
                        day.completionPercent || 0,
                      );
                      const hasData = day.totalTasks > 0;

                      return (
                        <div
                          key={day.date || index}
                          className="flex items-center gap-4 p-4 transition-colors hover:bg-opacity-50"
                          style={{
                            backgroundColor:
                              index % 2 === 0
                                ? "transparent"
                                : "var(--color-bg-tertiary)",
                          }}
                        >
                          {/* Date Column */}
                          <div className="w-16 text-center flex-shrink-0">
                            <p
                              className="text-xs font-bold uppercase"
                              style={{ color: "var(--color-text-muted)" }}
                            >
                              {day.date
                                ? format(new Date(day.date), "EEE")
                                : "N/A"}
                            </p>
                            <p
                              className="text-lg font-black"
                              style={{ color: "var(--color-text-primary)" }}
                            >
                              {day.date ? format(new Date(day.date), "d") : "-"}
                            </p>
                            <p
                              className="text-[10px]"
                              style={{ color: "var(--color-text-muted)" }}
                            >
                              {day.date
                                ? format(new Date(day.date), "MMM")
                                : ""}
                            </p>
                          </div>

                          {/* Progress Column */}
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <span
                                className="text-sm font-medium"
                                style={{ color: "var(--color-text-secondary)" }}
                              >
                                {hasData ? (
                                  <>
                                    {day.completedTasks || 0} of{" "}
                                    {day.totalTasks || 0} tasks
                                    {day.missedTasks > 0 && (
                                      <span className="text-rose-500 ml-2">
                                        ({day.missedTasks} missed)
                                      </span>
                                    )}
                                  </>
                                ) : (
                                  <span className="text-slate-400">
                                    No tasks for this day
                                  </span>
                                )}
                              </span>
                              {hasData && (
                                <Badge variant={badge.variant} size="small">
                                  {badge.text}
                                </Badge>
                              )}
                            </div>
                            <div
                              className="h-2 w-full rounded-full overflow-hidden"
                              style={{
                                backgroundColor: "var(--color-bg-tertiary)",
                              }}
                            >
                              <div
                                className={`h-full rounded-full transition-all ${getCompletionColor(day.completionPercent || 0)}`}
                                style={{
                                  width: `${day.completionPercent || 0}%`,
                                }}
                              />
                            </div>
                          </div>

                          {/* Stats Column */}
                          <div className="flex items-center gap-4 flex-shrink-0">
                            <div className="text-right">
                              <p
                                className="text-lg font-bold"
                                style={{ color: "var(--color-text-primary)" }}
                              >
                                {Math.round(day.completionPercent || 0)}%
                              </p>
                              <p
                                className="text-xs"
                                style={{ color: "var(--color-text-muted)" }}
                              >
                                +{day.pointsEarned || 0} pts
                              </p>
                            </div>
                            {hasData && day.completionPercent === 100 && (
                              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardBody>
              </Card>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2">
                  {/* First Page */}
                  <button
                    onClick={goToFirstPage}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800"
                    style={{ color: "var(--color-text-secondary)" }}
                    title="First page"
                  >
                    <ChevronsLeft className="w-4 h-4" />
                  </button>

                  {/* Previous Page */}
                  <button
                    onClick={goToPreviousPage}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800"
                    style={{ color: "var(--color-text-secondary)" }}
                    title="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  {/* Page Numbers */}
                  <div className="flex items-center gap-1">
                    {getPageNumbers().map((page) => (
                      <button
                        key={page}
                        onClick={() => goToPage(page)}
                        className={`min-w-[36px] h-9 px-3 rounded-lg text-sm font-semibold transition-all ${
                          currentPage === page
                            ? "bg-indigo-600 text-white shadow-md"
                            : "hover:bg-slate-100 dark:hover:bg-slate-800"
                        }`}
                        style={
                          currentPage !== page
                            ? { color: "var(--color-text-secondary)" }
                            : {}
                        }
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  {/* Next Page */}
                  <button
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800"
                    style={{ color: "var(--color-text-secondary)" }}
                    title="Next page"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {/* Last Page */}
                  <button
                    onClick={goToLastPage}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800"
                    style={{ color: "var(--color-text-secondary)" }}
                    title="Last page"
                  >
                    <ChevronsRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <Card className="border-dashed">
              <CardBody className="p-16 text-center">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{
                    backgroundColor: "var(--color-bg-tertiary)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  <Calendar className="w-10 h-10" />
                </div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  No history yet
                </h3>
                <p
                  className="max-w-sm mx-auto"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  Start completing your daily tasks to build up your history and
                  track your progress over time.
                </p>
              </CardBody>
            </Card>
          )}
        </section>

        {/* Legend */}
        <div
          className="flex items-center justify-center gap-6 text-xs flex-wrap"
          style={{ color: "var(--color-text-tertiary)" }}
        >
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
            <div className="w-3 h-3 rounded-full bg-slate-300"></div>
            <span>0% No Tasks</span>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
