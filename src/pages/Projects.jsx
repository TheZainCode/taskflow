
import { useMemo } from "react";
import { FolderKanban } from "lucide-react";
import { useTaskActions } from "../features/tasks/hooks/useTaskActions";
import { TASK_STATUS } from "../features/tasks/components/constants/taskConstants";

function Projects() {
  const { tasks } = useTaskActions();

  const projects = useMemo(() => {
    const grouped = {};

    tasks.forEach((task) => {
      const category = task.category || "General";

      if (!grouped[category]) {
        grouped[category] = {
          name: category,
          total: 0,
          completed: 0,
          inProgress: 0,
        };
      }

      grouped[category].total += 1;

      if (task.status === TASK_STATUS.COMPLETED) {
        grouped[category].completed += 1;
      }

      if (task.status === TASK_STATUS.IN_PROGRESS) {
        grouped[category].inProgress += 1;
      }
    });

    return Object.values(grouped);
  }, [tasks]);

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h1 className="page-title">Projects</h1>
        <p className="text-sm text-[var(--color-muted-text)]">
          Overview of your work categories and progress.
        </p>
      </section>

      {projects.length === 0 ? (
        <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
          No projects available. Add tasks to get started.
        </div>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => {
            const progress = Math.round(
              (project.completed / project.total) * 100
            );

            return (
              <article
                key={project.name}
                className="rounded-xl border border-[var(--color-border)] bg-white p-5 flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
                    <FolderKanban size={22} />
                  </div>

                  <div>
                    <h2 className="font-semibold">{project.name}</h2>
                    <p className="text-xs text-gray-500">
                      {project.total} tasks
                    </p>
                  </div>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Completed</span>
                  <span className="font-semibold">{progress}%</span>
                </div>

                <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-600"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="flex justify-between text-xs text-gray-500">
                  <span>{project.completed} completed</span>
                  <span>{project.inProgress} in progress</span>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}

export default Projects;
