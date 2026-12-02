
import { useState, useEffect, useMemo } from "react";
import { TasksContext } from "./TasksContext";
import { initialTasks } from "../data/initialTasks";

export const TasksProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");

      return savedTasks
        ? JSON.parse(savedTasks)
        : initialTasks;
    } catch (error) {
      console.error("Failed to load tasks from localStorage", error);
      return initialTasks;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    } catch (error) {
      console.error("Failed to save tasks to localStorage", error);
    }
  }, [tasks]);

  const contextValue = useMemo(
    () => ({ tasks, setTasks }),
    [tasks]
  );

  return (
    <TasksContext.Provider value={contextValue}>
      {children}
    </TasksContext.Provider>
  );
};
