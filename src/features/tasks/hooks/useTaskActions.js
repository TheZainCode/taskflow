
import { useCallback, useMemo } from "react";
import { useTasks } from "../context/TasksContext";
import { 
  TASK_STATUS, 
  TASK_PRIORITY 
} from "../components/constants/taskConstants";

const generateTaskId = () => {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
};

export const useTaskActions = () => {
  const { tasks, setTasks } = useTasks();

  // ADD TASK
  const addTask = useCallback((taskData) => {
    const newTask = {
      id: generateTaskId(),
      title: taskData.title.trim(),
      description: taskData.description?.trim() || "",
      status: taskData.status || TASK_STATUS.TODO,
      priority: taskData.priority || TASK_PRIORITY.MEDIUM,
      category: taskData.category?.trim() || "General",
      dueDate: taskData.dueDate || null,
      createdAt: new Date().toISOString(),
    };

    setTasks((previousTasks) => [
      newTask,
      ...previousTasks,
    ]);

    return newTask;
  }, [setTasks]);

  // UPDATE TASK
  const updateTask = useCallback((taskId, updates) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) => {
        if (task.id !== taskId) return task;

        return {
          ...task,
          ...updates,
          id: task.id,
          createdAt: task.createdAt,
          title: updates.title !== undefined
            ? updates.title.trim()
            : task.title,
          dueDate: updates.dueDate !== undefined
            ? updates.dueDate || null
            : task.dueDate,
        };
      })
    );
  }, [setTasks]);

  // DELETE TASK
  const deleteTask = useCallback((taskId) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskId)
    );
  }, [setTasks]);

  // UPDATE TASK STATUS
  const updateTaskStatus = useCallback((taskId, status) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId
          ? { ...task, status }
          : task
      )
    );
  }, [setTasks]);

  // TOGGLE TASK COMPLETION
  const toggleTaskStatus = useCallback((taskId) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) => {
        if (task.id !== taskId) return task;

        return {
          ...task,
          status:
            task.status === TASK_STATUS.COMPLETED
              ? TASK_STATUS.TODO
              : TASK_STATUS.COMPLETED,
        };
      })
    );
  }, [setTasks]);

  return useMemo(
    () => ({
      tasks,
      addTask,
      updateTask,
      deleteTask,
      updateTaskStatus,
      toggleTaskStatus,
    }),
    [
      tasks,
      addTask,
      updateTask,
      deleteTask,
      updateTaskStatus,
      toggleTaskStatus,
    ]
  );
};
