export const TASK_STATUS={
    TODO: "todo",
    IN_PROGRESS: "in-progress",
    COMPLETED: "completed"
};
export const TASK_PRIORITY={
    LOW: "low",
    MEDIUM: "medium",
    HIGH: "high"
};
export const STATUS_OPTIONS=[
    { label: "Todo", value: TASK_STATUS.TODO},
    { label: "In Progress", value:TASK_STATUS.IN_PROGRESS},
    { label: "Completed", value:TASK_STATUS.COMPLETED}
];
export const PRIORITY_OPTIONS=[
    { label: "Low", value:TASK_PRIORITY.LOW},
    { label: "Medium", value:TASK_PRIORITY.MEDIUM},
    { label: "High", value:TASK_PRIORITY.HIGH}
];