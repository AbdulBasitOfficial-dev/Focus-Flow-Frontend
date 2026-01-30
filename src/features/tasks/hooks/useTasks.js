import { useState, useEffect, useCallback } from "react";
import {
  tasksService,
  dailyLogsService,
  dashboardService,
} from "../../../services";

/**
 * Hook for task management logic
 */
export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all tasks
  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await dashboardService.getTasks();
      // Normalize data to ensure taskId exists
      const normalizedData = data.map((task) => ({
        ...task,
        taskId: task.taskId || task._id,
      }));
      setTasks(normalizedData);
    } catch (err) {
      setError(err.message || "Failed to fetch tasks");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Create a new task
  const createTask = async (taskData) => {
    setIsLoading(true);
    try {
      const newTask = await tasksService.create(taskData);
      const normalizedTask = {
        ...newTask,
        taskId: newTask.taskId || newTask._id,
      };
      setTasks((prev) => [normalizedTask, ...prev]);
      return { success: true, task: normalizedTask };
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  // Update a task
  const updateTask = async (taskId, updateData) => {
    try {
      const updatedTask = await tasksService.update(taskId, updateData);
      const normalizedTask = {
        ...updatedTask,
        taskId: updatedTask.taskId || updatedTask._id,
      };
      setTasks((prev) =>
        prev.map((t) =>
          t.taskId === taskId ? { ...t, ...normalizedTask } : t,
        ),
      );
      return { success: true, task: normalizedTask };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  // Delete a task
  const deleteTask = async (taskId) => {
    try {
      await tasksService.delete(taskId);
      setTasks((prev) => prev.filter((t) => t.taskId !== taskId));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  // Toggle task active status
  const toggleTaskActive = async (taskId) => {
    // Optimistic update
    setTasks((prev) =>
      prev.map((t) =>
        t.taskId === taskId ? { ...t, isActive: !t.isActive } : t,
      ),
    );

    try {
      const result = await tasksService.toggleActive(taskId);
      // Ensure sync with server result
      setTasks((prev) =>
        prev.map((t) => (t.taskId === taskId ? { ...t, ...result } : t)),
      );
      return { success: true };
    } catch (err) {
      // Revert on error
      fetchTasks();
      return { success: false, error: err.message };
    }
  };

  // Complete a task for today
  const completeTask = async (taskId) => {
    const today = new Date().toISOString().split("T")[0];

    // Optimistic update
    setTasks((prev) =>
      prev.map((t) =>
        t.taskId === taskId ? { ...t, todayStatus: "completed" } : t,
      ),
    );

    try {
      const result = await dailyLogsService.completeTask(taskId, today);
      return { success: true, result };
    } catch (err) {
      // Revert on error
      fetchTasks();
      return { success: false, error: err.message };
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return {
    tasks,
    isLoading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskActive,
    completeTask,
  };
}

export default useTasks;
