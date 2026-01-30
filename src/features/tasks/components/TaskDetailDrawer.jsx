import PropTypes from "prop-types";
import {
  X,
  Flame,
  Target,
  History,
  Calendar,
  Activity,
  Trophy,
  CheckCircle2,
} from "lucide-react";
import { Badge, Button, ProgressBar } from "../../../components/ui";

export function TaskDetailDrawer({ task, isOpen, onClose, onComplete }) {
  if (!task) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="px-6 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{task.title}</h2>
              <div className="flex items-center gap-2 mt-1">
                <Badge
                  variant={task.isActive ? "primary" : "neutral"}
                  size="small"
                >
                  {task.isActive ? "Active" : "Paused"}
                </Badge>
                <span className="text-xs text-slate-400 font-medium">
                  Ref: {task.taskId?.slice(-6)}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-white hover:shadow-sm transition-all text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-8 space-y-10">
            {/* Description */}
            <section className="space-y-3">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Activity className="w-3.5 h-3.5" /> Description
              </h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                {task.description ||
                  "The user hasn't provided a description for this task yet."}
              </p>
            </section>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100/50">
                <div className="flex items-center gap-2 text-indigo-600 mb-1">
                  <Flame className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Current Streak
                  </span>
                </div>
                <p className="text-2xl font-black text-slate-900">
                  {task.streak?.currentStreak || 0}d
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100/50">
                <div className="flex items-center gap-2 text-emerald-600 mb-1">
                  <Trophy className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Total Score
                  </span>
                </div>
                <p className="text-2xl font-black text-slate-900">
                  {task.score?.totalPoints || 0}
                </p>
              </div>
            </div>

            {/* Progress Section */}
            <section className="space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <History className="w-3.5 h-3.5" /> Overall Consistency
              </h3>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-bold text-slate-700">
                    Completion rate
                  </span>
                  <span className="text-xl font-black text-indigo-600">
                    {task.completionRate || 0}%
                  </span>
                </div>
                <ProgressBar
                  progress={task.completionRate || 0}
                  color="indigo"
                  size="medium"
                />
                <p className="text-xs text-slate-500 mt-4 leading-relaxed italic">
                  "Consistency is the key to mastery. You've completed this task{" "}
                  {task.streak?.totalCompletions || 0} times."
                </p>
              </div>
            </section>

            {/* Task Info Table */}
            <section className="space-y-4">
              <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-6">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                    Difficulty
                  </span>
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-indigo-500" />
                    <span className="text-sm font-bold text-slate-700">
                      Level {task.difficulty}
                    </span>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                    Frequency
                  </span>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-indigo-500" />
                    <span className="text-sm font-bold text-slate-700 capitalize">
                      {task.frequency}
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex flex-col gap-3">
            <Button
              variant="primary"
              className="w-full h-12 rounded-2xl"
              disabled={task.todayStatus === "completed" || !task.isActive}
              onClick={() => onComplete(task.taskId)}
              icon={<CheckCircle2 className="w-5 h-5" />}
            >
              Mark as Done for Today
            </Button>
            <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-tighter">
              Last completed:{" "}
              {task.lastCompletedDate
                ? new Date(task.lastCompletedDate).toLocaleDateString()
                : "Never"}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

TaskDetailDrawer.propTypes = {
  task: PropTypes.object,
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onComplete: PropTypes.func.isRequired,
};
