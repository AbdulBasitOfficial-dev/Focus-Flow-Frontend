import PropTypes from "prop-types";
import { Lock, Trophy, Calendar } from "lucide-react";
import { Card, CardBody, Badge } from "../../../components/ui";

export function BadgeCard({ milestone }) {
  const isAchieved = milestone.achieved;

  return (
    <Card
      className={`group relative transition-all duration-300 overflow-hidden ${
        isAchieved
          ? "border-amber-100 bg-gradient-to-br from-white to-amber-50/30"
          : "opacity-75 grayscale-[0.8] bg-slate-50"
      }`}
      hover={isAchieved}
    >
      <CardBody className="p-6">
        <div className="flex flex-col items-center text-center">
          {/* Badge Icon Container */}
          <div
            className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-500 ${
              isAchieved
                ? "bg-amber-100 text-amber-600 shadow-lg shadow-amber-200/50 group-hover:scale-110 rotate-3 group-hover:rotate-0"
                : "bg-slate-200 text-slate-400"
            }`}
          >
            {isAchieved ? (
              <Trophy className="w-10 h-10" />
            ) : (
              <Lock className="w-8 h-8" />
            )}
          </div>

          <h3
            className={`text-base font-bold mb-1 transition-colors ${
              isAchieved ? "text-slate-900" : "text-slate-500"
            }`}
          >
            {isAchieved ? milestone.rewardText : "Locked Achievement"}
          </h3>

          <p className="text-xs text-slate-500 mb-4 line-clamp-2 min-h-[32px]">
            {isAchieved
              ? `Earned for reaching ${milestone.targetPoints} cumulative points.`
              : `Unlock for ${milestone.taskId?.title || "a task"} by reaching ${milestone.targetPoints} points.`}
          </p>

          <div className="mt-auto w-full pt-4 border-t border-slate-100">
            {isAchieved ? (
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(milestone.achievedAt).toLocaleDateString()}
              </div>
            ) : (
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-tighter">
                <span className="text-slate-400">Target</span>
                <span className="text-indigo-600">
                  {milestone.targetPoints} pts
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Shine effect for earned badges */}
        {isAchieved && (
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
        )}
      </CardBody>
    </Card>
  );
}

BadgeCard.propTypes = {
  milestone: PropTypes.object.isRequired,
};
