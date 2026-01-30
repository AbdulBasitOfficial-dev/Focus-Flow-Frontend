import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  LayoutGrid,
  List,
  ArrowUpDown,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import MainLayout from "../../../components/layout/MainLayout";
import { Button, Card, CardBody, SkeletonLoader } from "../../../components/ui";
import { TaskCard } from "../components/TaskCard";
import { TaskModal } from "../components/TaskModal";
import { TaskDetailDrawer } from "../components/TaskDetailDrawer";
import { useTasks } from "../hooks/useTasks";

export default function TasksPage() {
  const {
    tasks,
    isLoading,
    error,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskActive,
    completeTask,
  } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewType, setViewType] = useState("grid"); // 'grid' or 'list'

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleCreateTask = async (data) => {
    return await createTask(data);
  };

  const handleUpdateTask = async (data) => {
    return await updateTask(selectedTask.taskId, data);
  };

  const openCreateModal = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const openDetailDrawer = (task) => {
    setSelectedTask(task);
    setIsDetailOpen(true);
  };

  const handleDeleteTask = async (taskId) => {
    if (
      window.confirm(
        "Are you sure you want to delete this task? All history and streaks will be lost.",
      )
    ) {
      await deleteTask(taskId);
    }
  };

  const handleComplete = async (taskId) => {
    const result = await completeTask(taskId);
    if (result.success) {
      // Maybe show a toast/notification? handled by hook ideally or context
      console.log("Task completed!");
    }
  };

  return (
    <MainLayout>
      <div className="space-y-8 animate-fade-in pb-12">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Focus Tasks
            </h1>
            <p className="text-slate-500 mt-1 font-medium">
              Build habits, earn points, and level up your life.
            </p>
          </div>
          <Button
            variant="primary"
            onClick={openCreateModal}
            className="shadow-lg shadow-indigo-100 h-12 px-6 rounded-2xl"
            icon={<Plus className="w-5 h-5" />}
          >
            New Focus Task
          </Button>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search your tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50/50 border-none rounded-xl text-sm outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="flex bg-slate-100/50 p-1 rounded-xl">
              <button
                onClick={() => setViewType("grid")}
                className={`p-2 rounded-lg transition-all ${
                  viewType === "grid"
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewType("list")}
                className={`p-2 rounded-lg transition-all ${
                  viewType === "list"
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            <div className="h-8 w-px bg-slate-200 mx-1" />

            <Button
              variant="ghost"
              size="small"
              className="text-slate-500 font-bold text-xs uppercase tracking-widest gap-2"
            >
              <Filter className="w-4 h-4" /> Filter
            </Button>
            <Button
              variant="ghost"
              size="small"
              className="text-slate-500 font-bold text-xs uppercase tracking-widest gap-2"
            >
              <ArrowUpDown className="w-4 h-4" /> Sort
            </Button>
          </div>
        </div>

        {/* Content Area */}
        {error && (
          <div className="bg-rose-50 border border-rose-100 p-6 rounded-2xl flex flex-col items-center text-center gap-3">
            <AlertCircle className="w-10 h-10 text-rose-500" />
            <h3 className="text-rose-900 font-bold">Failed to load tasks</h3>
            <p className="text-rose-600/80 text-sm max-w-sm">{error}</p>
            <Button
              variant="ghost"
              onClick={() => window.location.reload()}
              className="text-rose-600 bg-rose-100/50"
            >
              Try refreshing
            </Button>
          </div>
        )}

        {isLoading && tasks.length === 0 ? (
          <div
            className={`grid gap-6 ${viewType === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}
          >
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="border-none shadow-none bg-white">
                <CardBody className="p-5">
                  <div className="flex gap-4 mb-4">
                    <SkeletonLoader
                      width="40px"
                      height="40px"
                      borderRadius="10px"
                    />
                    <div className="flex-1 space-y-2">
                      <SkeletonLoader width="60%" height="20px" />
                      <SkeletonLoader width="40%" height="14px" />
                    </div>
                  </div>
                  <SkeletonLoader
                    width="100%"
                    height="6px"
                    borderRadius="10px"
                  />
                </CardBody>
              </Card>
            ))}
          </div>
        ) : filteredTasks.length > 0 ? (
          <div
            className={`grid gap-6 ${viewType === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}
          >
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.taskId}
                task={task}
                onComplete={handleComplete}
                onEdit={openEditModal}
                onDelete={handleDeleteTask}
                onToggleActive={toggleTaskActive}
                onViewDetails={openDetailDrawer}
              />
            ))}
          </div>
        ) : (
          !isLoading && (
            <div className="flex flex-col items-center justify-center py-24 px-6 bg-white rounded-3xl border border-slate-100 shadow-sm text-center">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-slate-200">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">
                No tasks found
              </h3>
              <p className="text-slate-500 max-w-md font-medium leading-relaxed">
                {searchQuery
                  ? `No results for "${searchQuery}". Try a different search term.`
                  : "Your focus board is clean! Start by creating a recurring task to build your first streak."}
              </p>
              {!searchQuery && (
                <Button
                  variant="primary"
                  onClick={openCreateModal}
                  className="mt-8 rounded-2xl h-12 px-8"
                >
                  Create Your First Task
                </Button>
              )}
            </div>
          )
        )}
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={selectedTask ? handleUpdateTask : handleCreateTask}
        task={isDetailOpen ? null : selectedTask}
        isLoading={isLoading}
      />

      <TaskDetailDrawer
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        task={selectedTask}
        onComplete={handleComplete}
      />
    </MainLayout>
  );
}
