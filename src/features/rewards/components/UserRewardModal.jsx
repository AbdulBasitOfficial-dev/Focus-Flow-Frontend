import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Gift, Target, AlertCircle, Plus, Loader2 } from "lucide-react";
import { Modal, Button, Card, useToast } from "../../../components/ui";
import { tasksService } from "../../../services";

export function UserRewardModal({ isOpen, onClose, onSubmit }) {
  const toast = useToast();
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

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setError(null);
      setFormData({
        taskId: "",
        targetPoints: 100,
        rewardText: "",
        rewardType: "custom",
      });

      const fetchTasks = async () => {
        setIsLoadingTasks(true);
        try {
          const data = await tasksService.getActive();
          setTasks(data || []);
          // Auto-select first task if available
          if (data && data.length > 0) {
            const firstTask = data[0];
            setFormData((prev) => ({
              ...prev,
              taskId: firstTask.taskId || firstTask._id || "",
            }));
          }
        } catch (err) {
          console.error("Failed to load tasks:", err);
          setError("Failed to load tasks. Please try again.");
          toast.error("Error", "Failed to load tasks");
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
    // Clear error when user starts typing
    if (error) setError(null);
  };

  const validateForm = () => {
    if (!formData.taskId || formData.taskId.trim() === "") {
      setError("Please select a task.");
      return false;
    }
    if (!formData.rewardText || formData.rewardText.trim() === "") {
      setError("Please enter a reward description.");
      return false;
    }
    if (!formData.targetPoints || formData.targetPoints <= 0) {
      setError("Points goal must be greater than 0.");
      return false;
    }
    if (formData.targetPoints > 100000) {
      setError("Points goal cannot exceed 100,000.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      // Prepare the payload
      const payload = {
        taskId: formData.taskId,
        targetPoints: formData.targetPoints,
        rewardText: formData.rewardText.trim(),
        rewardType: "custom",
      };

      console.log("Creating reward with payload:", payload);

      const result = await onSubmit(payload);

      if (result && result.success) {
        toast.success(
          "Reward Created! 🎉",
          `Your reward "${formData.rewardText}" has been set!`,
        );
        onClose();
        // Reset form
        setFormData({
          taskId: "",
          targetPoints: 100,
          rewardText: "",
          rewardType: "custom",
        });
      } else {
        const errorMessage =
          result?.error || "Failed to create reward. Please try again.";
        setError(errorMessage);
        toast.error("Error", errorMessage);
      }
    } catch (err) {
      console.error("Reward creation error:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to create reward";
      setError(errorMessage);
      toast.error("Error", errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setError(null);
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create Personal Reward"
      size="medium"
    >
      <form onSubmit={handleSubmit} className="space-y-6 py-4">
        {error && (
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-center gap-3 text-rose-600 text-sm animate-fade-in">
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
              disabled={isSubmitting}
              maxLength={100}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 placeholder:text-slate-400 font-medium focus:ring-2 focus:ring-indigo-500 transition-all outline-none disabled:opacity-50"
              required
            />
          </div>
          <p className="text-xs text-slate-400 ml-1">
            {formData.rewardText.length}/100 characters
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Task Selection */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
              For which task?
            </label>
            {isLoadingTasks ? (
              <div className="w-full px-4 py-4 bg-slate-50 rounded-2xl flex items-center gap-2 text-slate-500">
                <Loader2 className="w-4 h-4 animate-spin" />
                Loading tasks...
              </div>
            ) : (
              <select
                name="taskId"
                value={formData.taskId}
                onChange={handleChange}
                disabled={isSubmitting || tasks.length === 0}
                className="w-full px-4 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 transition-all outline-none appearance-none disabled:opacity-50 cursor-pointer"
                required
              >
                <option value="" disabled>
                  {tasks.length === 0 ? "No tasks available" : "Select a task"}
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
            )}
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
                max="100000"
                disabled={isSubmitting}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 font-bold focus:ring-2 focus:ring-indigo-500 transition-all outline-none disabled:opacity-50"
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
          <Button
            variant="ghost"
            onClick={handleClose}
            type="button"
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            type="submit"
            disabled={isSubmitting || tasks.length === 0}
            className="px-8 rounded-2xl h-14 min-w-[160px]"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                Creating...
              </span>
            ) : (
              "Create Reward"
            )}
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
