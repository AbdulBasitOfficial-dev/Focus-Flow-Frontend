import { useState, useEffect, useCallback } from "react";
import { tasksService } from "../services";

/**
 * Hook for managing tasks
 */
export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async (activeOnly = false) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = activeOnly
        ? await tasksService.getActive()
        : await tasksService.getAll();
      setTasks(data);
      return data;
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createTask = useCallback(async (taskData) => {
    setIsLoading(true);
    try {
      const newTask = await tasksService.create(taskData);
      setTasks((prev) => [...prev, newTask]);
      return { success: true, task: newTask };
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateTask = useCallback(async (taskId, data) => {
    try {
      const updatedTask = await tasksService.update(taskId, data);
      setTasks((prev) => prev.map((t) => (t._id === taskId ? updatedTask : t)));
      return { success: true, task: updatedTask };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  const deleteTask = useCallback(async (taskId) => {
    try {
      await tasksService.delete(taskId);
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  const toggleActive = useCallback(async (taskId) => {
    try {
      const updatedTask = await tasksService.toggleActive(taskId);
      setTasks((prev) => prev.map((t) => (t._id === taskId ? updatedTask : t)));
      return { success: true, task: updatedTask };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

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
    toggleActive,
  };
}

export default useTasks;
