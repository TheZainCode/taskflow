
import { useMemo, useState } from "react";
import { Search, Plus, Pencil, Trash2, CheckCircle2 } from "lucide-react";

import { useTaskActions } from "../features/tasks/hooks/useTaskActions";
import TaskModal from "../features/tasks/components/TaskModal";
import { TASK_STATUS } from "../features/tasks/components/constants/taskConstants";

function Tasks() {
  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
  } = useTaskActions();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedTask, setSelectedTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" || task.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  const handleSubmit = (data) => {
    if (selectedTask) {
      updateTask(selectedTask.id, data);
    } else {
      addTask(data);
    }
  };

  const handleEdit = (task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(id);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="text-sm text-[var(--color-muted-text)]">
            Manage and track all your tasks.
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-white"
        >
          <Plus size={18} />
          Add Task
        </button>
      </section>

      <section className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-white px-3 flex-1">
          <Search size={18} className="text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="w-full py-3 outline-none text-sm"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-[var(--color-border)] bg-white px-3 py-3 text-sm"
        >
          <option value="all">All Tasks</option>
          <option value={TASK_STATUS.TODO}>Todo</option>
          <option value={TASK_STATUS.IN_PROGRESS}>In Progress</option>
          <option value={TASK_STATUS.COMPLETED}>Completed</option>
        </select>
      </section>

      <section className="rounded-xl border border-[var(--color-border)] bg-white overflow-hidden">
        {filteredTasks.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-500">
            No tasks found.
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredTasks.map((task) => (
              <article
                key={task.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4"
              >
                <div className="flex items-start gap-3">
                  <button
                    title="Toggle completion"
                    onClick={() =>
                      updateTaskStatus(
                        task.id,
                        task.status === TASK_STATUS.COMPLETED
                          ? TASK_STATUS.TODO
                          : TASK_STATUS.COMPLETED
                      )
                    }
                    className="mt-1 text-gray-400 hover:text-green-600"
                  >
                    <CheckCircle2 size={20} />
                  </button>

                  <div>
                    <h3 className={`font-semibold text-sm ${
                      task.status === TASK_STATUS.COMPLETED
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    }`}>
                      {task.title}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      {task.category} · {task.priority} priority
                    </p>

                    <span className="text-xs text-gray-400">
                      {task.status}
                      {task.dueDate ? ` · Due ${task.dueDate}` : ""}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(task)}
                    className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                    aria-label="Edit task"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    onClick={() => handleDelete(task.id)}
                    className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    aria-label="Delete task"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <TaskModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        initialData={selectedTask}
      />
    </div>
  );
}

export default Tasks;
