import PropTypes from "prop-types";
import {
  Flame,
  Target,
  MoreVertical,
  CheckCircle2,
  Clock,
  Edit2,
  Trash2,
  Power,
} from "lucide-react";
import { Card, CardBody, Badge, Button } from "../../../components/ui";
import { useState } from "react";

export function TaskCard({
  task,
  onComplete,
  onEdit,
  onDelete,
  onToggleActive,
  onViewDetails,
}) {
  const [showActions, setShowActions] = useState(false);

  const difficultyColors = {
    1: "text-emerald-500 bg-emerald-50",
    2: "text-blue-500 bg-blue-50",
    3: "text-amber-500 bg-amber-50",
    4: "text-orange-500 bg-orange-50",
    5: "text-rose-500 bg-rose-50",
  };

  const isCompleted = task.todayStatus === "completed";
  const isActive = task.isActive;

  return (
    <Card
      className={`group relative transition-all duration-300 ${
        !isActive ? "opacity-60 grayscale-[0.5]" : ""
      } ${isCompleted ? "border-emerald-100" : "hover:border-indigo-200"}`}
      hover={isActive && !isCompleted}
    >
      <CardBody className="p-5">
        <div className="flex items-start gap-4">
          {/* Status Icon / Complete Button */}
          <button
            onClick={() => isActive && !isCompleted && onComplete(task.taskId)}
            disabled={!isActive || isCompleted}
            className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
              isCompleted
                ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200"
                : isActive
                  ? "bg-white border-2 border-slate-200 text-transparent hover:border-indigo-500 hover:text-indigo-500"
                  : "bg-slate-100 border-2 border-slate-200 text-slate-300 cursor-not-allowed"
            }`}
          >
            <CheckCircle2
              className={`w-6 h-6 ${isCompleted ? "scale-110" : "scale-100"}`}
            />
          </button>

          {/* Task Info */}
          <div className="flex-1 min-w-0" onClick={() => onViewDetails(task)}>
            <div className="flex items-center gap-2 mb-1">
              <h3
                className={`text-base font-bold truncate transition-colors ${
                  isCompleted ? "text-slate-400 line-through" : "text-slate-900"
                }`}
              >
                {task.title}
              </h3>
              {!isActive && (
                <Badge variant="neutral" size="small">
                  Paused
                </Badge>
              )}
            </div>

            <p className="text-sm text-slate-500 line-clamp-1 mb-3">
              {task.description || "No description provided"}
            </p>

            <div className="flex flex-wrap items-center gap-y-2 gap-x-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <Flame className="w-3.5 h-3.5 text-orange-500" />
                <span>{task.streak?.currentStreak || 0}d streak</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <Target className="w-3.5 h-3.5 text-indigo-500" />
                <span>{task.difficulty * 10} pts</span>
              </div>

              <div
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                  difficultyColors[task.difficulty]
                }`}
              >
                Lvl {task.difficulty}
              </div>

              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                <span className="capitalize">{task.frequency}</span>
              </div>
            </div>
          </div>

          {/* Actions Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                setShowActions(!showActions);
              }}
              className="text-slate-400 hover:text-slate-600"
            >
              <MoreVertical className="w-5 h-5" />
            </Button>

            {showActions && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowActions(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 z-20 py-1 animate-fade-in">
                  <button
                    onClick={() => {
                      onEdit(task);
                      setShowActions(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" /> Edit Task
                  </button>
                  <button
                    onClick={() => {
                      onToggleActive(task.taskId);
                      setShowActions(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors"
                  >
                    <Power className="w-4 h-4" />{" "}
                    {isActive ? "Pause Task" : "Resume Task"}
                  </button>
                  <div className="h-px bg-slate-100 my-1" />
                  <button
                    onClick={() => {
                      onDelete(task.taskId);
                      setShowActions(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" /> Delete Task
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Progress Bar (at bottom of card) */}
        <div className="mt-5 relative h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ${
              isCompleted ? "bg-emerald-500" : "bg-indigo-500"
            }`}
            style={{ width: `${task.completionRate || 0}%` }}
          />
        </div>
        <div className="flex justify-between items-center mt-2 px-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">
            Consistency
          </span>
          <span className="text-[10px] font-bold text-slate-600">
            {task.completionRate || 0}%
          </span>
        </div>
      </CardBody>
    </Card>
  );
}

TaskCard.propTypes = {
  task: PropTypes.object.isRequired,
  onComplete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onToggleActive: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
};
