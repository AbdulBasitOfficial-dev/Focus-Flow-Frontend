import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Modal, Button } from "../../../components/ui";
import { AlertCircle, Target, Info } from "lucide-react";

export function TaskModal({
  isOpen,
  onClose,
  onSubmit,
  task = null,
  isLoading = false,
}) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    difficulty: 1,
    frequency: "daily",
  });
  const [error, setError] = useState("");

  const isEdit = !!task;

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || "",
        description: task.description || "",
        difficulty: task.difficulty || 1,
        frequency: task.frequency || "daily",
      });
    } else {
      setFormData({
        title: "",
        description: "",
        difficulty: 1,
        frequency: "daily",
      });
    }
  }, [task, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "difficulty" ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.title.trim()) {
      setError("Title is required");
      return;
    }

    const result = await onSubmit(formData);
    if (!result.success) {
      setError(result.error);
    } else {
      onClose();
    }
  };

  const footer = (
    <>
      <Button variant="ghost" onClick={onClose} disabled={isLoading}>
        Cancel
      </Button>
      <Button variant="primary" onClick={handleSubmit} isLoading={isLoading}>
        {isEdit ? "Update Task" : "Create Task"}
      </Button>
    </>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? "Edit Task" : "Create New Task"}
      footer={footer}
      size="medium"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="flex items-center gap-2 p-3 bg-rose-50 text-rose-600 rounded-lg text-sm border border-rose-100">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        <div className="space-y-1.5">
          <label className="text-sm font-bold text-slate-700 ml-1">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Morning Meditation"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
            autoFocus
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-bold text-slate-700 ml-1">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="What needs to be done?"
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700 ml-1">
              Difficulty
            </label>
            <div className="relative">
              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white appearance-none focus:ring-2 focus:ring-indigo-500 transition-all outline-none pr-10 cursor-pointer"
              >
                <option value={1}>1 - Very Easy</option>
                <option value={2}>2 - Easy</option>
                <option value={3}>3 - Medium</option>
                <option value={4}>4 - Hard</option>
                <option value={5}>5 - Legendary</option>
              </select>
              <Target className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700 ml-1">
              Frequency
            </label>
            <div className="relative">
              <select
                name="frequency"
                value={formData.frequency}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white appearance-none focus:ring-2 focus:ring-indigo-500 transition-all outline-none pr-10 cursor-pointer text-capitalize"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
              <Info className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Reward Preview Card */}
        <div className="bg-indigo-50/50 rounded-xl p-4 border border-indigo-100/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-indigo-900 uppercase tracking-wider">
                Completion Reward
              </p>
              <p className="text-sm font-medium text-slate-600">
                Base points per completion
              </p>
            </div>
          </div>
          <span className="text-xl font-black text-indigo-600">
            +{formData.difficulty * 10}
          </span>
        </div>
      </form>
    </Modal>
  );
}

TaskModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  task: PropTypes.object,
  isLoading: PropTypes.bool,
};
