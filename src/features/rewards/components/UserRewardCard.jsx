import PropTypes from "prop-types";
import { Gift, Trash2, CheckCircle2, ChevronRight } from "lucide-react";
import { Card, CardBody, ProgressBar, Button } from "../../../components/ui";

export function UserRewardCard({ milestone, onDelete, currentPoints }) {
  const isAchieved = milestone.achieved;
  const progress = Math.min(
    Math.round((currentPoints / milestone.targetPoints) * 100),
    100,
  );

  return (
    <Card
      className={`group relative transition-all duration-300 ${
        isAchieved
          ? "border-emerald-100 bg-emerald-50/10"
          : "hover:border-indigo-200"
      }`}
      hover={!isAchieved}
    >
      <CardBody className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div
            className={`p-3 rounded-2xl ${isAchieved ? "bg-emerald-100 text-emerald-600" : "bg-indigo-50 text-indigo-600"}`}
          >
            <Gift className="w-6 h-6" />
          </div>
          {!isAchieved && (
            <button
              onClick={() => onDelete(milestone._id)}
              className="p-2 text-slate-300 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          {isAchieved && (
            <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Claimed
            </div>
          )}
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight">
          {milestone.rewardText}
        </h3>
        <p className="text-xs text-slate-500 font-medium mb-6">
          Personal Reward for task:{" "}
          <span className="text-indigo-600 font-bold">
            {milestone.taskId?.title || "Focus Task"}
          </span>
        </p>

        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              Progress
            </span>
            <span className="text-xs font-bold text-slate-700">
              {isAchieved
                ? "100%"
                : `${currentPoints} / ${milestone.targetPoints} PTS`}
            </span>
          </div>
          <ProgressBar
            progress={isAchieved ? 100 : progress}
            color={isAchieved ? "emerald" : "indigo"}
            size="small"
          />
        </div>

        {!isAchieved && (
          <div className="mt-6 flex items-center gap-2 text-[10px] font-black text-indigo-600 uppercase tracking-widest pt-4 border-t border-slate-50">
            Next milestone: {milestone.targetPoints - currentPoints} pts{" "}
            <ChevronRight className="w-3 h-3" />
          </div>
        )}
      </CardBody>
    </Card>
  );
}

UserRewardCard.propTypes = {
  milestone: PropTypes.object.isRequired,
  onDelete: PropTypes.func.isRequired,
  currentPoints: PropTypes.number.isRequired,
};
