import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  Flame,
  Trophy,
  Target,
  Quote,
  ArrowRight,
  AlertCircle,
  RefreshCw,
  Plus,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  StatCard,
  Badge,
  Button,
  Avatar,
  SkeletonLoader,
} from "../components/ui";
import MainLayout from "../components/layout/MainLayout";
import { useDashboard } from "../hooks/useDashboard";
import { useAuth } from "../store/AuthContext";
import { dailyLogsService } from "../services";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user: authUser } = useAuth();
  const { overview, tasks, isLoading, error, refreshAll } = useDashboard();
  const todayDate = format(new Date(), "EEEE, MMMM do");

  // Quick complete task handler
  const handleQuickComplete = async (taskId) => {
    try {
      await dailyLogsService.completeTask(taskId);
      refreshAll();
    } catch (err) {
      console.error("Failed to complete task:", err);
    }
  };

  // Handle Loading State
  if (isLoading && !overview) {
    return (
      <MainLayout>
        <div className="space-y-8 animate-fade-in">
          <div className="flex justify-between items-center">
            <div className="space-y-2">
              <SkeletonLoader width="200px" height="32px" />
              <SkeletonLoader width="150px" height="20px" />
            </div>
            <SkeletonLoader width="180px" height="60px" borderRadius="12px" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SkeletonLoader height="120px" borderRadius="16px" />
            <SkeletonLoader height="120px" borderRadius="16px" />
            <SkeletonLoader height="120px" borderRadius="16px" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <SkeletonLoader height="80px" borderRadius="12px" count={3} />
            </div>
            <div className="space-y-4">
              <SkeletonLoader height="200px" borderRadius="12px" />
              <SkeletonLoader height="150px" borderRadius="12px" />
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  // Handle Error State
  if (error && !overview) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
          <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 mb-2">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-800">
            Failed to load dashboard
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

  // Data mapping from API
  const stats = {
    completion: overview?.today?.completionPercent || 0,
    streak: overview?.streaks?.longestCurrent || 0,
    score: overview?.score?.totalPoints || 0,
    weeklyPoints: overview?.score?.weeklyPoints || 0,
  };

  const currentTitle = overview?.user?.currentTitle || {
    name: "Focus Novice",
    icon: "🌟",
  };

  return (
    <MainLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Good day, {authUser?.name?.split(" ")[0] || "User"} 👋
            </h1>
            <p className="text-slate-500 mt-1">
              {todayDate} • Let's crush your goals today.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-white p-2 rounded-xl border border-slate-200 shadow-sm pr-4">
            <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xl overflow-hidden border-2 border-white shadow-inner">
              {authUser?.avatar ? (
                <img
                  src={authUser.avatar}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                authUser?.name?.charAt(0).toUpperCase() || "U"
              )}
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Current Title
              </p>
              <p className="text-sm font-bold text-indigo-600 flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5" /> {currentTitle.name}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            title="Today's Focus"
            value={`${stats.completion}%`}
            icon={<CheckCircle2 />}
            color="emerald"
            trend={stats.completion > 80 ? "Excellent" : "Keep going!"}
            trendDirection="up"
            trendLabel=""
          />
          <StatCard
            title="Max Streak"
            value={stats.streak}
            icon={<Flame />}
            color="amber"
            trend={`${overview?.streaks?.activeCount || 0} active`}
            trendDirection="none"
            trendLabel="streaks"
          />
          <StatCard
            title="Total Score"
            value={stats.score.toLocaleString()}
            icon={<Target />}
            color="indigo"
            trend={`+${stats.weeklyPoints}`}
            trendDirection="up"
            trendLabel="this week"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Tasks (2/3 width) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                Today's Tasks
                <span className="text-xs font-medium bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
                  {tasks.length}
                </span>
              </h2>
              <Button
                variant="ghost"
                size="small"
                onClick={() => navigate("/tasks")}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Manage Tasks
              </Button>
            </div>

            <div className="space-y-4">
              {tasks.length > 0 ? (
                tasks.map((task) => (
                  <Card
                    key={task.taskId}
                    className="group hover:border-indigo-200 transition-all"
                    hover
                  >
                    <CardBody className="flex items-center gap-4 p-4">
                      {/* Status Checkbox/Icon */}
                      <div className="flex-shrink-0">
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                            task.todayStatus === "completed"
                              ? "bg-emerald-500 border-emerald-500 text-white"
                              : task.todayStatus === "missed"
                                ? "bg-rose-100 border-rose-200 text-rose-500"
                                : "border-slate-300 group-hover:border-indigo-500 text-transparent"
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Task Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <h3
                            className={`font-semibold transition-colors ${
                              task.todayStatus === "completed"
                                ? "text-slate-400 line-through"
                                : "text-slate-900 group-hover:text-indigo-600"
                            }`}
                          >
                            {task.title}
                          </h3>
                          {task.todayStatus === "pending" && (
                            <Badge variant="primary" dot size="small">
                              Pending
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-slate-500">
                          <span className="flex items-center gap-1 font-medium">
                            <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500/10" />
                            {task.streak.currentStreak} day streak
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="text-indigo-600 font-bold bg-indigo-50 px-1.5 py-0.5 rounded">
                            {task.difficulty * 10} pts
                          </span>
                          <span className="text-slate-300 hidden sm:inline">
                            •
                          </span>
                          <span className="hidden sm:inline capitalize">
                            {task.frequency}
                          </span>
                        </div>
                      </div>

                      {/* Action */}
                      <Button
                        variant="ghost"
                        size="small"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </CardBody>

                    {/* Completion Rate indicator (Subtle border at bottom) */}
                    <div className="h-0.5 bg-slate-50 w-full overflow-hidden">
                      <div
                        className="h-full bg-slate-200 opacity-50"
                        style={{ width: `${task.completionRate}%` }}
                      />
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-16 bg-white rounded-xl border border-dashed border-slate-200 shadow-sm">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-slate-900 font-bold mb-1">
                    No active tasks
                  </h3>
                  <p className="text-slate-500 text-sm max-w-xs mx-auto mb-6">
                    You haven't created any focus tasks yet. Start small to
                    build big habits.
                  </p>
                  <Button
                    variant="primary"
                    size="medium"
                    onClick={() => navigate("/tasks")}
                    icon={<Plus className="w-4 h-4" />}
                  >
                    Create First Task
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Widgets (1/3 width) */}
          <div className="space-y-6">
            {/* Milestone Widget */}
            <Card className="bg-gradient-to-br from-indigo-600 to-violet-700 text-white border-none shadow-lg shadow-indigo-200">
              <CardBody className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg">
                    <Trophy className="w-6 h-6 text-yellow-300" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-tighter bg-black/20 px-2 py-1 rounded text-white/90">
                    Next Goal
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-1">Consistency King</h3>
                <p className="text-indigo-100/80 text-sm mb-5">
                  Complete 30 days of tasks to earn your Golden Badge reward.
                </p>

                <div className="space-y-2.5">
                  <div className="flex justify-between text-xs font-bold text-white/90">
                    <span>Your Progress</span>
                    <span>
                      {overview?.milestones?.totalAchieved || 0} Achieved
                    </span>
                  </div>
                  <div className="w-full bg-black/20 rounded-full h-2.5 backdrop-blur-sm overflow-hidden border border-white/5">
                    <div
                      className="bg-gradient-to-r from-yellow-300 to-amber-400 h-full rounded-full shadow-lg"
                      style={{
                        width: `${Math.min(((overview?.milestones?.totalAchieved || 0) / 10) * 100, 100)}%`,
                      }}
                    />
                  </div>
                  <p className="text-[10px] text-white/60 text-right font-medium">
                    Next milestone at 10 achievements
                  </p>
                </div>
              </CardBody>
            </Card>

            {/* Quote Widget */}
            <Card className="border-l-4 border-l-indigo-500 bg-white/50 backdrop-blur-sm">
              <CardBody className="p-6 relative">
                <Quote className="w-10 h-10 text-indigo-500/10 absolute top-2 right-2 transform rotate-12" />
                <blockquote className="relative z-10 italic text-slate-700 mb-3 font-medium text-sm leading-relaxed">
                  "Success is the sum of small efforts, repeated day in and day
                  out. Your focus decides your future."
                </blockquote>
                <div className="flex items-center gap-2">
                  <div className="h-px w-4 bg-slate-300" />
                  <cite className="block text-[10px] font-black text-slate-400 uppercase tracking-widest not-italic">
                    Daily Focus Wisdom
                  </cite>
                </div>
              </CardBody>
            </Card>

            {/* Recent Achievements */}
            {overview?.milestones?.recentAchievements?.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Recent Wins</CardTitle>
                </CardHeader>
                <CardBody className="space-y-3">
                  {overview.milestones.recentAchievements.map((m, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                        <Trophy className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">
                          {m.rewardText}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {format(new Date(m.achievedAt), "MMM d, yyyy")}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardBody>
              </Card>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
