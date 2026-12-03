
import { useMemo } from "react";
import {
  Layers,
  CheckCircle2,
  Clock,
  CircleDot,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import StatCard from "../features/tasks/components/StatCard";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import { useTaskActions } from "../features/tasks/hooks/useTaskActions";
import {
  TASK_STATUS,
} from "../features/tasks/components/constants/taskConstants";

function Dashboard() {
  const { tasks } = useTaskActions();
  const navigate = useNavigate();

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(
      (task) => task.status === TASK_STATUS.COMPLETED
    ).length,
    inProgress: tasks.filter(
      (task) => task.status === TASK_STATUS.IN_PROGRESS
    ).length,
    pending: tasks.filter(
      (task) => task.status === TASK_STATUS.TODO
    ).length,
  }), [tasks]);

  const recentTasks = useMemo(() => {
    return [...tasks]
      .sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
      )
      .slice(0, 5);
  }, [tasks]);

  const getStatusVariant = (status) => {
    switch (status) {
      case TASK_STATUS.COMPLETED:
        return "success";
      case TASK_STATUS.IN_PROGRESS:
        return "info";
      case TASK_STATUS.TODO:
        return "warning";
      default:
        return "default";
    }
  };

  const getPriorityVariant = (priority) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return "danger";
      case "medium":
        return "warning";
      case "low":
        return "success";
      default:
        return "default";
    }
  };

  return (
    <div className="flex flex-col gap-6">

      {/* Page Header */}
      <section>
        <h1 className="page-title">Overview</h1>
        <p className="text-sm font-medium text-[var(--color-muted-text)] mt-2">
          Track your tasks and progress at a glance.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          label="Total Tasks"
          icon={Layers}
          value={stats.total}
          color="primary"
        />

        <StatCard
          label="Completed"
          icon={CheckCircle2}
          value={stats.completed}
          color="success"
        />

        <StatCard
          label="In Progress"
          icon={Clock}
          value={stats.inProgress}
          color="info"
        />

        <StatCard
          label="Pending"
          icon={CircleDot}
          value={stats.pending}
          color="warning"
        />
      </section>

      {/* Task Overview */}
      <section className="rounded-xl border border-[var(--color-border)] bg-white p-5 flex flex-col gap-4">
        <div>
          <h2 className="section-heading">Task Overview</h2>
          <p className="text-sm text-[var(--color-muted-text)] mt-1">
            Monitor your overall task progress.
          </p>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Completion Rate</span>
          <span className="font-semibold">
            {stats.total
              ? Math.round((stats.completed / stats.total) * 100)
              : 0}%
          </span>
        </div>

        <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-green-500 transition-all duration-300"
            style={{
              width: `${
                stats.total
                  ? (stats.completed / stats.total) * 100
                  : 0
              }%`,
            }}
          />
        </div>

        <p className="text-xs text-gray-500">
          {stats.completed} of {stats.total} tasks completed.
        </p>
      </section>

      {/* Recent Tasks */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="section-heading">Recent Tasks</h2>
            <p className="text-sm text-[var(--color-muted-text)] mt-1">
              Your latest tasks and their current progress.
            </p>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => navigate("/tasks")}
          >
            View All
            <ArrowRight size={16} className="ml-2" />
          </Button>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-white overflow-hidden">
          {recentTasks.length === 0 ? (
            <div className="p-8 text-center text-sm text-gray-500">
              No tasks available. Start by creating your first task.
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {recentTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4"
                >
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-gray-800 truncate">
                      {task.title}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      {task.category || "General"}
                      {task.dueDate
                        ? ` · Due ${task.dueDate}`
                        : ""}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant={getPriorityVariant(task.priority)}>
                      {task.priority}
                    </Badge>

                    <Badge variant={getStatusVariant(task.status)}>
                      {task.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

    </div>
  );
}

export default Dashboard;
