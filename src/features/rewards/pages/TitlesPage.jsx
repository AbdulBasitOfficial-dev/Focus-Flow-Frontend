import { Link } from "react-router-dom";
import {
  ChevronLeft,
  Info,
  Trophy,
  Zap,
  ShieldCheck,
  Flame,
} from "lucide-react";
import MainLayout from "../../../components/layout/MainLayout";
import {
  Button,
  SkeletonLoader,
  Badge,
  Card,
  CardBody,
} from "../../../components/ui";
import { useRewards } from "../hooks/useRewards";
import { TitleLadder } from "../components/TitleLadder";

export default function TitlesPage() {
  const { titleInfo, nextTitle, isLoading, error, currentTitle } = useRewards();

  return (
    <MainLayout>
      <div className="space-y-8 animate-fade-in pb-12">
        {/* Navigation & Header */}
        <div className="flex flex-col gap-6">
          <Link
            to="/rewards"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors w-fit group"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />{" "}
            Back to Hall of Achievements
          </Link>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                Ranks & Progression
              </h1>
              <p className="text-slate-500 mt-1 font-medium">
                Climb the ladder and unlock legendary titles.
              </p>
            </div>

            {titleInfo?.currentTitle && (
              <Badge
                variant="primary"
                className="py-2 px-4 rounded-xl shadow-lg shadow-indigo-100 flex items-center gap-2 border-2 border-indigo-200"
              >
                <Trophy className="w-4 h-4" /> Current:{" "}
                {titleInfo.currentTitle.titleName}
              </Badge>
            )}
          </div>
        </div>

        {/* Content Area */}
        {isLoading ? (
          <div className="space-y-8">
            <SkeletonLoader height="300px" borderRadius="24px" />
            <div className="space-y-4">
              <SkeletonLoader height="60px" borderRadius="16px" count={4} />
            </div>
          </div>
        ) : error ? (
          <div className="bg-rose-50 border border-rose-100 p-8 rounded-3xl text-center space-y-4">
            <h3 className="text-rose-900 font-bold">
              Failed to load Rank data
            </h3>
            <p className="text-rose-600/80">{error}</p>
            <Button
              variant="ghost"
              onClick={() => window.location.reload()}
              className="bg-rose-100/50"
            >
              Retry
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Ladder Section */}
            <div className="lg:col-span-2">
              <TitleLadder
                titleInfo={titleInfo}
                nextTitle={nextTitle}
                totalPoints={titleInfo?.points || 0}
              />
            </div>

            {/* Sidebar: Benefits & Bonuses */}
            <div className="space-y-6">
              <Card className="border-none shadow-xl shadow-slate-200/50 bg-white">
                <CardBody className="p-6">
                  <h3 className="font-black text-slate-800 flex items-center gap-2 mb-6">
                    <Zap className="w-5 h-5 text-amber-500" /> Rank Benefits
                  </h3>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center flex-shrink-0 text-orange-500">
                        <Flame className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          Streak Multiplier
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Maintain your streak to earn bonus points
                          exponentially.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0 text-indigo-500">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          Identity Badges
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Show off your rank in the leaderboard and profile.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>

              <Card className="bg-slate-900 text-white border-none overflow-hidden">
                <CardBody className="p-6 relative">
                  <div className="relative z-10">
                    <h3 className="font-bold flex items-center gap-2 mb-2">
                      <Info className="w-4 h-4 text-indigo-400" /> How it works
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Points are earned by completing focus tasks. Each
                      difficulty level has a different point value.
                    </p>
                    <ul className="mt-4 space-y-2">
                      <li className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        <span>Lvl 1 Task</span>
                        <span className="text-indigo-400">10 Pts</span>
                      </li>
                      <li className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        <span>Lvl 3 Task</span>
                        <span className="text-indigo-400">30 Pts</span>
                      </li>
                      <li className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        <span>Lvl 5 Task</span>
                        <span className="text-indigo-400">50 Pts</span>
                      </li>
                    </ul>
                  </div>
                  <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl"></div>
                </CardBody>
              </Card>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
