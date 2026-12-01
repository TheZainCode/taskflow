import { useState } from "react";
import { TasksContext } from "./TasksContext";
import { initialTasks } from "../data/initialTasks";
export const TasksProvider=({children})=>{
    const [ tasks, setTasks ] =useState(initialTasks);
    return(
        <TasksContext.Provider value={{tasks, setTasks}}>
            {children}
        </TasksContext.Provider>
    )
}