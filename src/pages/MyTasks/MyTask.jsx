import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useGetAllTask, useCreateTask } from "../../hooks/Task/task.hooks";
import MyTaskCard from "./MyTaskCard";
import TaskModal from "./TaskModal";
import { useUpdateTaskStatus } from "../../hooks/changelog/Changelog";
const STATUSES = ["Todo", "In Progress", "Done"];

const COLUMN_STYLES = {
  Todo: "bg-gray-100",
  "In Progress": "bg-yellow-50",
  Done: "bg-green-50",
};

const MyTask = () => {
  const { projectId } = useParams();
  const [isOpen, setIsOpen] = useState(false);
  const [draggingOver, setDraggingOver] = useState(null);

  const [statusOverrides, setStatusOverrides] = useState({});

  const { data: taskData, isPending } = useGetAllTask();
  const { mutate: updateStatus } = useUpdateTaskStatus();

  const {
    handleChange,
    handleAdd,
    formData,
    isPending: createPending,
  } = useCreateTask(projectId, () => setIsOpen(false));

  const allTasks = taskData?.data || [];
  const projectTasks = allTasks
    .filter((task) => Number(task.project_id) === Number(projectId))
    .map((task) => ({
      ...task,
      status: statusOverrides[task.id] ?? task.status,
    }));

  const handleDragOver = (e, status) => {
    e.preventDefault();
    setDraggingOver(status);
  };

  const handleDragLeave = () => setDraggingOver(null);

  const handleDrop = (e, newStatus) => {
    e.preventDefault();
    setDraggingOver(null);

    const taskId = Number(e.dataTransfer.getData("taskId"));
    const task = projectTasks.find((t) => t.id === taskId);

    if (!task || task.status === newStatus) return;

    setStatusOverrides((prev) => ({ ...prev, [taskId]: newStatus }));

    updateStatus(
      { task, newStatus },
      {
        onError: () => {
          setStatusOverrides((prev) => ({ ...prev, [taskId]: task.status }));
          alert("Failed to update task status. Please try again.");
        },
      },
    );
  };

  if (isPending) return <p>Loading...</p>;

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-start">
        <h1 className="text-2xl font-bold text-gray-800">
          Project ID: {projectId}
        </h1>
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Add Task
        </button>
      </div>

      <TaskModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        formData={formData}
        handleChange={handleChange}
        handleAdd={handleAdd}
        createPending={createPending}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {STATUSES.map((status) => (
          <div
            key={status}
            onDragOver={(e) => handleDragOver(e, status)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, status)}
            className={`
              ${COLUMN_STYLES[status]} p-4 rounded-xl min-h-[400px]
              transition-all duration-150
              ${draggingOver === status ? "ring-2 ring-blue-400 ring-offset-1 brightness-95" : ""}
            `}
          >
            <h3 className="font-semibold mb-3">{status}</h3>
            <MyTaskCard tasks={projectTasks} status={status} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyTask;
