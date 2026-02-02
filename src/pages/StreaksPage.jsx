import { format } from "date-fns";
import {
  Flame,
  Trophy,
  TrendingUp,
  Calendar,
  Target,
  AlertCircle,
  RefreshCw,
  Zap,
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
import { useStreaks } from "../hooks/useStreaks";

export default function StreaksPage() {
  const { activeStreaks, longestStreaks, isLoading, error, refreshAll } =
    useStreaks();

  // Calculate summary stats
  const totalActiveStreaks = activeStreaks.length;
  const maxCurrentStreak = activeStreaks.reduce(
    (max, s) => Math.max(max, s.currentStreak || 0),
    0,
  );
  const maxEverStreak = longestStreaks.reduce(
    (max, s) => Math.max(max, s.longestStreak || 0),
    0,
  );

  if (isLoading && !activeStreaks.length) {
    return (
      <MainLayout>
        <div className="space-y-8 animate-fade-in">
          <div className="flex justify-between items-center">
            <div className="space-y-2">
              <SkeletonLoader width="200px" height="32px" />
              <SkeletonLoader width="150px" height="20px" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SkeletonLoader height="120px" borderRadius="16px" />
            <SkeletonLoader height="120px" borderRadius="16px" />
            <SkeletonLoader height="120px" borderRadius="16px" />
          </div>
          <div className="space-y-4">
            <SkeletonLoader height="80px" borderRadius="12px" count={4} />
          </div>
        </div>
      </MainLayout>
    );
  }

  if (error && !activeStreaks.length) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
          <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 mb-2">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-800">
            Failed to load streaks
          </h2>
          <p className="text-slate-500 max-w-md">{error}</p>
          <Button
            variant="primary"
            onClick={refreshAll}
            icon={<RefreshCw className="w-4 h-4" />}
          >
            Try Again
          </Button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-8 animate-fade-in pb-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Focus Streaks
            </h1>
            <p className="text-slate-500 mt-1 font-medium">
              Consistency is the key to mastery. Track your daily wins.
            </p>
          </div>
          <Button
            variant="ghost"
            onClick={refreshAll}
            icon={<RefreshCw className="w-4 h-4" />}
            className="text-slate-500"
          >
            Refresh
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-orange-500 to-amber-500 text-white border-none shadow-xl shadow-orange-200">
            <CardBody className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">
                    Max Current Streak
                  </p>
                  <p className="text-4xl font-black mt-1">{maxCurrentStreak}</p>
                  <p className="text-orange-100 text-xs mt-1">days in a row</p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                  <Flame className="w-8 h-8" />
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="bg-gradient-to-br from-indigo-500 to-violet-500 text-white border-none shadow-xl shadow-indigo-200">
            <CardBody className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-indigo-100 text-sm font-medium">
                    Active Streaks
                  </p>
                  <p className="text-4xl font-black mt-1">
                    {totalActiveStreaks}
                  </p>
                  <p className="text-indigo-100 text-xs mt-1">tasks on fire</p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                  <Zap className="w-8 h-8" />
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white border-none shadow-xl shadow-emerald-200">
            <CardBody className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-100 text-sm font-medium">
                    Best Ever Streak
                  </p>
                  <p className="text-4xl font-black mt-1">{maxEverStreak}</p>
                  <p className="text-emerald-100 text-xs mt-1">personal best</p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                  <Trophy className="w-8 h-8" />
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Active Streaks */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-500" />
            <h2 className="text-xl font-black text-slate-800 tracking-tight">
              Active Streaks
            </h2>
            <Badge variant="warning" size="small" className="ml-2">
              {totalActiveStreaks}
            </Badge>
          </div>

          {activeStreaks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeStreaks.map((streak, index) => (
                <Card
                  key={streak._id || index}
                  className="hover:border-orange-200 transition-all group"
                  hover
                >
                  <CardBody className="p-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 font-black text-lg">
                        {streak.currentStreak || 0}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-slate-900 truncate group-hover:text-orange-600 transition-colors">
                          {streak.taskTitle ||
                            streak.taskId?.title ||
                            "(Deleted Task)"}
                        </h3>
                        <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                          <span className="flex items-center gap-1">
                            <TrendingUp className="w-3.5 h-3.5" />
                            Best: {streak.longestStreak || 0} days
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {streak.lastCompletedAt
                              ? format(
                                  new Date(streak.lastCompletedAt),
                                  "MMM d",
                                )
                              : "N/A"}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <Badge
                          variant="warning"
                          size="small"
                          className="shadow-lg shadow-orange-100"
                        >
                          <Flame className="w-3 h-3 mr-1" />
                          {streak.currentStreak || 0}d
                        </Badge>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-dashed">
              <CardBody className="p-12 text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                  <Flame className="w-8 h-8" />
                </div>
                <h3 className="text-slate-900 font-bold mb-1">
                  No active streaks yet
                </h3>
                <p className="text-slate-500 text-sm max-w-xs mx-auto">
                  Complete tasks daily to start building streaks. Consistency
                  compounds!
                </p>
              </CardBody>
            </Card>
          )}
        </section>

        {/* Longest Streaks Leaderboard */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h2 className="text-xl font-black text-slate-800 tracking-tight">
              Longest Streaks
            </h2>
          </div>

          {longestStreaks.length > 0 ? (
            <Card>
              <CardBody className="p-0">
                <div className="divide-y divide-slate-100">
                  {longestStreaks.map((streak, index) => (
                    <div
                      key={streak._id || index}
                      className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors"
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                          index === 0
                            ? "bg-amber-100 text-amber-600"
                            : index === 1
                              ? "bg-slate-200 text-slate-600"
                              : index === 2
                                ? "bg-orange-100 text-orange-600"
                                : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        #{index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-900 truncate">
                          {streak.taskTitle ||
                            streak.taskId?.title ||
                            "(Deleted Task)"}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">
                          {streak.longestStreak || 0}
                        </span>
                        <span className="text-xs text-slate-400">days</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          ) : (
            <Card className="border-dashed">
              <CardBody className="p-12 text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                  <Trophy className="w-8 h-8" />
                </div>
                <h3 className="text-slate-900 font-bold mb-1">
                  No streak records yet
                </h3>
                <p className="text-slate-500 text-sm max-w-xs mx-auto">
                  Start completing tasks daily to see your records here.
                </p>
              </CardBody>
            </Card>
          )}
        </section>

        {/* Motivational Footer */}
        <Card className="bg-gradient-to-r from-slate-800 to-slate-900 text-white border-none overflow-hidden">
          <CardBody className="p-8 relative">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold">
                  "Small steps every day lead to big results."
                </h3>
                <p className="text-slate-400 mt-2 text-sm">
                  Keep your streaks alive. Your future self will thank you.
                </p>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Target className="w-5 h-5" />
                <span className="text-sm font-medium">Focus Forward</span>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl"></div>
          </CardBody>
        </Card>
      </div>
    </MainLayout>
  );
}
