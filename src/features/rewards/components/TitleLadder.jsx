import PropTypes from "prop-types";
import {
  ChevronRight,
  ShieldCheck,
  Zap,
  Star,
  Trophy,
  Crown,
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
  if (!titleInfo || !titleInfo.currentTitle) return null;

  const current = titleInfo.currentTitle;
  const next = nextTitle;

  // Calculate percentage to next rank
  let progress = 0;
  if (next) {
    const range = next.minPoints - current.minPoints;
    const earnedInRange = totalPoints - current.minPoints;
    progress = Math.min(Math.round((earnedInRange / range) * 100), 100);
  } else {
    progress = 100;
  }

  return (
    <div className="space-y-8">
      {/* Current Level Hero Card */}
      <div className="relative bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-indigo-100/20 overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          {/* Rank Hexagon-ish Icon */}
          <div className="w-32 h-32 flex-shrink-0 relative">
            <div className="absolute inset-0 bg-indigo-600 rotate-45 rounded-2xl shadow-lg shadow-indigo-300"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl text-white transform-none z-20 font-bold">
                {current.icon || "🛡️"}
              </span>
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-black uppercase tracking-widest mb-3">
              Current Title
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-2">
              {current.titleName}
            </h2>
            <p className="text-slate-500 font-medium mb-6">
              Congratulations! You have reached the rank of{" "}
              <span className="text-indigo-600">{current.titleName}</span>. Keep
              earning points to ascend further.
            </p>

            <div className="space-y-2">
              <div className="flex justify-between items-end mb-1">
                <span className="text-sm font-bold text-slate-700">
                  Experience to next rank
                </span>
                <span className="text-sm font-black text-indigo-600">
                  {totalPoints.toLocaleString()} /{" "}
                  {next ? next.minPoints.toLocaleString() : "MAX"} PTS
                </span>
              </div>
              <ProgressBar
                progress={progress}
                color="indigo"
                size="large"
                showLabel={false}
              />
              {next && (
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2 flex items-center justify-end gap-1">
                  {next.minPoints - totalPoints} points remaining until{" "}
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
        <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100 overflow-hidden">
          {titleInfo.nextTitles &&
            titleInfo.nextTitles.slice(0, 4).map((title, idx) => (
              <div
                key={idx}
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
      </section>
    </div>
  );
}

TitleLadder.propTypes = {
  titleInfo: PropTypes.object,
  nextTitle: PropTypes.object,
  totalPoints: PropTypes.number,
};
