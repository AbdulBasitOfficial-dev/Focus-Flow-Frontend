import { useState, useMemo, useEffect } from "react";
import {
  Trophy,
  Gift,
  Plus,
  Zap,
  ArrowRight,
  AlertCircle,
  Lock,
  Trophy as TrophyIcon,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import MainLayout from "../../../components/layout/MainLayout";
import {
  Button,
  SkeletonLoader,
  Badge,
  useToast,
} from "../../../components/ui";
import { useRewards } from "../hooks/useRewards";
import { BadgeCard } from "../components/BadgeCard";
import { UserRewardCard } from "../components/UserRewardCard";
import { UserRewardModal } from "../components/UserRewardModal";
import { Link } from "react-router-dom";

export default function RewardsPage() {
  const toast = useToast();
  const {
    milestones,
    isLoading,
    error,
    createMilestone,
    deleteMilestone,
    titleInfo,
    refreshRewards,
  } = useRewards();
  const [filter, setFilter] = useState("all"); // 'all', 'achieved', 'locked'
  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalPoints = titleInfo?.points || 0;

  // Get newly achieved milestones (achieved within last 24 hours) for highlighting
  const recentlyAchieved = useMemo(() => {
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    return milestones.filter(
      (m) => m.achieved && m.achievedAt && new Date(m.achievedAt) > oneDayAgo,
    );
  }, [milestones]);

  // Show toast for newly achieved milestones
  useEffect(() => {
    if (recentlyAchieved.length > 0 && !isLoading) {
      // Only show toast for very recent ones (within last 5 minutes)
      const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
      const veryRecent = recentlyAchieved.filter(
        (m) => new Date(m.achievedAt) > fiveMinutesAgo,
      );
      if (veryRecent.length > 0) {
        toast.reward(
          "🎉 Reward Unlocked!",
          `You've achieved "${veryRecent[0].rewardText}"!`,
        );
      }
    }
  }, [milestones.length]); // Only run when milestones count changes

  const { systemBadges, personalRewards } = useMemo(() => {
    const system = milestones.filter((m) => m.rewardType !== "custom");
    const personal = milestones.filter((m) => m.rewardType === "custom");
    return { systemBadges: system, personalRewards: personal };
  }, [milestones]);

  const filteredSystem = useMemo(() => {
    if (filter === "achieved") return systemBadges.filter((m) => m.achieved);
    if (filter === "locked") return systemBadges.filter((m) => !m.achieved);
    return systemBadges;
  }, [systemBadges, filter]);

  const filteredPersonal = useMemo(() => {
    if (filter === "achieved") return personalRewards.filter((m) => m.achieved);
    if (filter === "locked") return personalRewards.filter((m) => !m.achieved);
    return personalRewards;
  }, [personalRewards, filter]);

  const stats = useMemo(
    () => ({
      total: milestones.length,
      achieved: milestones.filter((m) => m.achieved).length,
      percentage: milestones.length
        ? Math.round(
            (milestones.filter((m) => m.achieved).length / milestones.length) *
              100,
          )
        : 0,
    }),
    [milestones],
  );

  const handleCreateReward = async (data) => {
    const result = await createMilestone(data);
    return result;
  };

  const handleDeleteReward = async (id) => {
    if (
      window.confirm("Are you sure you want to remove this personal reward?")
    ) {
      const result = await deleteMilestone(id);
      if (result.success) {
        toast.success("Reward Removed", "Personal reward has been deleted.");
      } else {
        toast.error("Error", result.error || "Failed to delete reward.");
      }
    }
  };

  const handleRefresh = async () => {
    await refreshRewards();
    toast.info("Refreshed", "Rewards data has been updated.");
  };

  return (
    <MainLayout>
      <div className="space-y-10 animate-fade-in pb-12">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Focus Rewards
            </h1>
            <p className="text-slate-500 mt-1 font-medium">
              Earn badges and set personal goals to stay motivated.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex flex-col items-end pr-4 border-r border-slate-100">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Mastery
                </span>
                <span className="text-xl font-black text-indigo-600">
                  {stats.achieved} / {stats.total}
                </span>
              </div>
              <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 font-bold">
                {stats.percentage}%
              </div>
            </div>
            <Button
              variant="primary"
              onClick={() => setIsModalOpen(true)}
              className="h-14 px-6 rounded-2xl shadow-lg shadow-indigo-100"
              icon={<Plus className="w-5 h-5" />}
            >
              Set Personal Reward
            </Button>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-1.5 p-1 bg-slate-50 rounded-xl w-full sm:w-auto">
            <button
              onClick={() => setFilter("all")}
              className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-xs font-bold transition-all ${filter === "all" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              All Rewards
            </button>
            <button
              onClick={() => setFilter("achieved")}
              className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-xs font-bold transition-all ${filter === "achieved" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              Claimed
            </button>
            <button
              onClick={() => setFilter("locked")}
              className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-xs font-bold transition-all ${filter === "locked" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              In Progress
            </button>
          </div>

          <Link to="/rewards/titles">
            <Button
              variant="ghost"
              className="text-indigo-600 font-bold gap-2 group"
            >
              View Rank Ladder{" "}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>

          <Button
            variant="ghost"
            onClick={handleRefresh}
            className="text-slate-500 hover:text-indigo-600"
            icon={<RefreshCw className="w-4 h-4" />}
          >
            Refresh
          </Button>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-100 p-6 rounded-3xl flex flex-col items-center text-center gap-3">
            <AlertCircle className="w-10 h-10 text-rose-500" />
            <h3 className="text-rose-900 font-bold">Failed to load rewards</h3>
            <p className="text-rose-600/80 text-sm max-w-sm">{error}</p>
            <Button
              variant="primary"
              onClick={handleRefresh}
              className="mt-2"
              icon={<RefreshCw className="w-4 h-4" />}
            >
              Try Again
            </Button>
          </div>
        )}

        {/* Recently Unlocked Section - Show system-generated rewards that were just achieved */}
        {recentlyAchieved.length > 0 && !isLoading && (
          <section className="animate-fade-in">
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-3xl p-6 shadow-lg shadow-amber-100/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-amber-900">
                    🎉 Recently Unlocked!
                  </h3>
                  <p className="text-xs text-amber-700">
                    You've achieved {recentlyAchieved.length} new reward
                    {recentlyAchieved.length > 1 ? "s" : ""} in the last 24
                    hours
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {recentlyAchieved.slice(0, 5).map((milestone) => (
                  <div
                    key={milestone._id}
                    className="bg-white px-4 py-2 rounded-xl border border-amber-100 flex items-center gap-2 shadow-sm"
                  >
                    <Trophy className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-bold text-slate-800 truncate max-w-[200px]">
                      {milestone.rewardText}
                    </span>
                    <Badge variant="success" size="small">
                      +{milestone.targetPoints} pts
                    </Badge>
                  </div>
                ))}
                {recentlyAchieved.length > 5 && (
                  <div className="bg-amber-100/50 px-4 py-2 rounded-xl flex items-center">
                    <span className="text-xs font-bold text-amber-700">
                      +{recentlyAchieved.length - 5} more
                    </span>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Personal Rewards Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Gift className="w-5 h-5 text-indigo-600" />
            <h2 className="text-xl font-black text-slate-800 tracking-tight">
              Personal Rewards
            </h2>
            <Badge variant="neutral" size="small" className="ml-2">
              {personalRewards.length}
            </Badge>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <SkeletonLoader key={i} height="200px" borderRadius="24px" />
              ))}
            </div>
          ) : filteredPersonal.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPersonal.map((reward) => (
                <UserRewardCard
                  key={reward._id}
                  milestone={reward}
                  onDelete={handleDeleteReward}
                  currentPoints={totalPoints}
                />
              ))}
            </div>
          ) : (
            <div className="bg-slate-50 border border-dashed border-slate-200 rounded-3xl p-12 text-center">
              <p className="text-slate-400 font-medium">
                No personal rewards set. Reward your hard work!
              </p>
              <Button
                variant="ghost"
                onClick={() => setIsModalOpen(true)}
                className="mt-4 text-indigo-600 hover:bg-white"
              >
                Create your first personal reward
              </Button>
            </div>
          )}
        </section>

        {/* System Badges Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <TrophyIcon className="w-5 h-5 text-amber-500" />
            <h2 className="text-xl font-black text-slate-800 tracking-tight">
              System Achievements
            </h2>
            <Badge variant="neutral" size="small" className="ml-2">
              {systemBadges.length}
            </Badge>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <SkeletonLoader key={i} height="250px" borderRadius="24px" />
              ))}
            </div>
          ) : filteredSystem.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredSystem.map((milestone) => (
                <BadgeCard key={milestone._id} milestone={milestone} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl border border-slate-100">
              <p className="text-slate-400">No system badges found.</p>
            </div>
          )}
        </section>

        {/* Motivational Banner */}
        {!isLoading && stats.percentage < 100 && (
          <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-indigo-200">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-xl font-bold">Small Steps, Big Results</h3>
              <p className="text-indigo-100 font-medium opacity-90">
                Every milestone achieved brings you closer to becoming a Focus
                Legend.
              </p>
            </div>
            <Button
              variant="primary"
              className="bg-white text-indigo-600 hover:bg-slate-50 h-12 px-8 font-black whitespace-nowrap"
            >
              Keep the Momentum
            </Button>
          </div>
        )}
      </div>

      {/* Reward Creation Modal */}
      <UserRewardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateReward}
      />
    </MainLayout>
  );
}
