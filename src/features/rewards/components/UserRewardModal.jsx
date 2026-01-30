import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Gift, Target, AlertCircle, Plus } from "lucide-react";
import { Modal, Button, Card } from "../../../components/ui";
import { tasksService } from "../../../services";

export function UserRewardModal({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    taskId: "",
    targetPoints: 100,
    rewardText: "",
    rewardType: "custom",
  });
  const [tasks, setTasks] = useState([]);
  const [isLoadingTasks, setIsLoadingTasks] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen) {
      const fetchTasks = async () => {
        setIsLoadingTasks(true);
        try {
          const data = await tasksService.getActive();
          setTasks(data);
          if (data.length > 0) {
            setFormData((prev) => ({
              ...prev,
              taskId: data[0].taskId || data[0]._id,
            }));
          }
        } catch (err) {
          setError("Failed to load tasks");
        } finally {
          setIsLoadingTasks(false);
        }
      };
      fetchTasks();
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "targetPoints" ? parseInt(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.taskId ||
      !formData.rewardText ||
      formData.targetPoints <= 0
    ) {
      setError("Please fill in all fields correctly.");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      const result = await onSubmit(formData);
      if (result.success) {
        onClose();
        setFormData({
          taskId: "",
          targetPoints: 100,
          rewardText: "",
          rewardType: "custom",
        });
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError("Failed to create reward");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Personal Reward"
      size="medium"
    >
      <form onSubmit={handleSubmit} className="space-y-6 py-4">
        {error && (
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-center gap-3 text-rose-600 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Reward Message */}
        <div className="space-y-2">
          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
            What's the reward?
          </label>
          <div className="relative">
            <Gift className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400" />
            <input
              type="text"
              name="rewardText"
              placeholder="e.g., Treat myself to coffee, Buy new game..."
              value={formData.rewardText}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 placeholder:text-slate-400 font-medium focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Task Selection */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
              For which task?
            </label>
            <select
              name="taskId"
              value={formData.taskId}
              onChange={handleChange}
              className="w-full px-4 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 transition-all outline-none appearance-none"
              required
            >
              <option value="" disabled>
                Select a task
              </option>
              {tasks.map((task) => (
                <option
                  key={task.taskId || task._id}
                  value={task.taskId || task._id}
                >
                  {task.title}
                </option>
              ))}
            </select>
            {tasks.length === 0 && !isLoadingTasks && (
              <p className="text-[10px] text-rose-500 font-bold mt-1">
                You need an active task to set a reward.
              </p>
            )}
          </div>

          {/* Points Target */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
              Points Goal
            </label>
            <div className="relative">
              <Target className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400" />
              <input
                type="number"
                name="targetPoints"
                value={formData.targetPoints}
                onChange={handleChange}
                min="1"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 font-bold focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                required
              />
            </div>
          </div>
        </div>

        <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100 flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-indigo-600 flex-shrink-0">
            <Plus className="w-4 h-4" />
          </div>
          <p className="text-xs text-indigo-900/70 font-medium leading-relaxed">
            Personal rewards help maintain motivation. Once the task reaches the
            target points, you'll be notified to claim your reward!
          </p>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button variant="ghost" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button
            variant="primary"
            type="submit"
            isLoading={isSubmitting}
            className="px-8 rounded-2xl h-14"
          >
            Create Reward
          </Button>
        </div>
      </form>
    </Modal>
  );
}

UserRewardModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};
