
import { useEffect } from "react";
import Modal from "../../../components/ui/Modal";
import TaskForm from "./TaskForm";

function TaskModal({
  isOpen,
  onClose,
  onSubmit,
  initialData = null,
}) {
  const isEditing = Boolean(initialData);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFormSubmit = (formData) => {
    onSubmit(formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? "Edit Task" : "Create New Task"}
    >
      <TaskForm
        key={initialData?.id || "new-task"}
        initialData={initialData}
        onSubmit={handleFormSubmit}
        onCancel={onClose}
      />
    </Modal>
  );
}

export default TaskModal;
