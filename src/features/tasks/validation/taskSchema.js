
import { z } from "zod";
import {
  TASK_STATUS,
  TASK_PRIORITY,
} from "../components/constants/taskConstants";

const statusValues = Object.values(TASK_STATUS);
const priorityValues = Object.values(TASK_PRIORITY);

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Task title is required.")
    .max(100, "Task title must not exceed 100 characters."),

  description: z
    .string()
    .trim()
    .max(500, "Description must not exceed 500 characters.")
    .default(""),

  status: z.enum(statusValues),

  priority: z.enum(priorityValues),

  category: z
    .string()
    .trim()
    .min(1, "Category is required.")
    .max(50, "Category must not exceed 50 characters."),

  dueDate: z
    .union([
      z.iso.date(),
      z.literal(""),
      z.null(),
    ])
    .transform((value) => value || null),
});
