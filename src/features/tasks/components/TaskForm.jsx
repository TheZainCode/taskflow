
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { taskSchema } from "../validation/taskSchema";
import {
  TASK_STATUS,
  TASK_PRIORITY,
  STATUS_OPTIONS,
  PRIORITY_OPTIONS,
} from "./constants/taskConstants";

import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";

const defaultValues = {
  title: "",
  description: "",
  status: TASK_STATUS.TODO,
  priority: TASK_PRIORITY.MEDIUM,
  category: "",
  dueDate: "",
};

function TaskForm({
  initialData,
  onSubmit,
  onCancel,
  isSubmitting = false,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      ...defaultValues,
      ...initialData,
      dueDate: initialData?.dueDate || "",
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5"
      noValidate
    >
      <Input
        label="Task Title"
        placeholder="Enter task title"
        {...register("title")}
        errorMessage={errors.title?.message}
      />

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">
          Description
        </label>

        <textarea
          {...register("description")}
          rows={4}
          placeholder="Describe your task..."
          className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
        />

        {errors.description && (
          <p className="text-sm text-red-500">
            {errors.description.message}
          </p>
        )}
      </div>

      <Select
        label="Status"
        options={STATUS_OPTIONS}
        {...register("status")}
        errorMessage={errors.status?.message}
      />

      <Select
        label="Priority"
        options={PRIORITY_OPTIONS}
        {...register("priority")}
        errorMessage={errors.priority?.message}
      />

      <Input
        label="Category"
        placeholder="e.g. Development"
        {...register("category")}
        errorMessage={errors.category?.message}
      />

      <Input
        label="Due Date"
        type="date"
        {...register("dueDate")}
        errorMessage={errors.dueDate?.message}
      />

      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "Saving..."
            : initialData
              ? "Update Task"
              : "Create Task"}
        </Button>
      </div>
    </form>
  );
}

export default TaskForm;