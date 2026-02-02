import PropTypes from "prop-types";
import {
  ChevronRight,
  ShieldCheck,
  Zap,
  Star,
  Trophy,
  Crown,
  Sparkles,
} from "lucide-react";
import { ProgressBar } from "../../../components/ui";

const RANK_ICONS = {
  Novice: Zap,
  Apprentice: ShieldCheck,
  Specialist: Star,
  Expert: Trophy,
  Master: Crown,
  Legend: Crown, // Defaulting if icon missing
};

export function TitleLadder({ titleInfo, nextTitle, totalPoints }) {
  // Handle case where titleInfo is not loaded yet
  if (!titleInfo) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-indigo-100/20 text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
          <Trophy className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-bold text-slate-700 mb-2">
          Loading Ranks...
        </h3>
        <p className="text-sm text-slate-500">Fetching your progression data</p>
      </div>
    );
  }

  const current = titleInfo.currentTitle;
  const next = nextTitle || titleInfo.nextTitle;
  const nextTitles = titleInfo.nextTitles || [];
  const allSystemTitles = titleInfo.allSystemTitles || [];
  const points = totalPoints || titleInfo.points || 0;

  // Calculate percentage to next rank
  let progress = 0;
  if (next && current) {
    const range = next.minPoints - (current.minPoints || 0);
    const earnedInRange = points - (current.minPoints || 0);
    progress =
      range > 0
        ? Math.min(Math.round((earnedInRange / range) * 100), 100)
        : 100;
  } else if (next && !current) {
    // User has no title yet, show progress to first milestone
    progress = Math.min(Math.round((points / next.minPoints) * 100), 100);
  } else if (!next) {
    progress = 100;
  }

  // For new users without a title, show a starter display
  const displayTitle = current || {
    titleName: "Newcomer",
    icon: "🌟",
    minPoints: 0,
    description: "Start your journey and earn your first title!",
  };

  return (
    <div className="space-y-8">
      {/* Current Level Hero Card */}
      <div className="relative bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-indigo-100/20 overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          {/* Rank Hexagon-ish Icon */}
          <div className="w-32 h-32 flex-shrink-0 relative">
            <div
              className={`absolute inset-0 ${current ? "bg-indigo-600" : "bg-slate-400"} rotate-45 rounded-2xl shadow-lg ${current ? "shadow-indigo-300" : "shadow-slate-300"}`}
            ></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl text-white transform-none z-20 font-bold">
                {displayTitle.icon || "🛡️"}
              </span>
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 ${current ? "bg-indigo-50 text-indigo-600" : "bg-amber-50 text-amber-600"} rounded-full text-xs font-black uppercase tracking-widest mb-3`}
            >
              {current ? "Current Title" : "🎯 Get Started"}
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-2">
              {displayTitle.titleName}
            </h2>
            <p className="text-slate-500 font-medium mb-6">
              {current ? (
                <>
                  Congratulations! You have reached the rank of{" "}
                  <span className="text-indigo-600">
                    {displayTitle.titleName}
                  </span>
                  . Keep earning points to ascend further.
                </>
              ) : (
                <>
                  Complete tasks to earn points and unlock your first title!
                  {next && (
                    <>
                      {" "}
                      Only{" "}
                      <span className="text-indigo-600">
                        {next.minPoints - points}
                      </span>{" "}
                      points to go!
                    </>
                  )}
                </>
              )}
            </p>

            <div className="space-y-2">
              <div className="flex justify-between items-end mb-1">
                <span className="text-sm font-bold text-slate-700">
                  {current
                    ? "Experience to next rank"
                    : "Progress to first title"}
                </span>
                <span className="text-sm font-black text-indigo-600">
                  {points.toLocaleString()} /{" "}
                  {next ? next.minPoints.toLocaleString() : "MAX"} PTS
                </span>
              </div>
              <ProgressBar
                progress={progress}
                color={current ? "indigo" : "amber"}
                size="large"
                showLabel={false}
              />
              {next && (
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2 flex items-center justify-end gap-1">
                  {next.minPoints - points} points remaining until{" "}
                  <span className="text-indigo-600">{next.titleName}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-50 rounded-full opacity-50 blur-3xl"></div>
        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-violet-50 rounded-full opacity-50 blur-3xl"></div>
      </div>

      {/* The ladder steps */}
      <section className="space-y-4">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-2">
          Growth Path
        </h3>

        {/* Show nextTitles if available, otherwise show all system titles */}
        {nextTitles.length > 0 || allSystemTitles.length > 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100 overflow-hidden">
            {(nextTitles.length > 0
              ? nextTitles
              : allSystemTitles.filter((t) => t.minPoints > points)
            )
              .slice(0, 5)
              .map((title, idx) => (
                <div
                  key={title._id || idx}
                  className="flex items-center justify-between p-5 hover:bg-slate-50 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-xl group-hover:bg-white group-hover:shadow-sm transition-all border border-transparent group-hover:border-slate-100">
                      {title.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-700 group-hover:text-slate-900">
                        {title.titleName}
                      </h4>
                      <p className="text-xs text-slate-400 font-medium">
                        Unlocked at {title.minPoints.toLocaleString()} points
                      </p>
                    </div>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                      idx === 0
                        ? "bg-indigo-50 text-indigo-600"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {idx === 0 ? "Coming Next" : "Locked"}
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center">
            <Sparkles className="w-10 h-10 text-amber-400 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-slate-700 mb-2">
              No More Titles
            </h4>
            <p className="text-sm text-slate-500">
              You've reached the maximum rank! Congratulations on your
              achievement.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

TitleLadder.propTypes = {
  titleInfo: PropTypes.object,
  nextTitle: PropTypes.object,
  totalPoints: PropTypes.number,
};
