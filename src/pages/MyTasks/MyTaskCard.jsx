import React from "react";

const MyTaskCard = ({ tasks, status }) => {
  const filtered = tasks.filter((task) => task.status === status);

  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData("taskId", taskId);
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="space-y-3">
      {filtered.length === 0 ? (
        <p className="text-sm text-gray-400">No tasks</p>
      ) : (
        filtered.map((task) => (
          <div
            key={task.id}
            draggable
            onDragStart={(e) => handleDragStart(e, task.id)}
            className="bg-white p-3 rounded-md shadow text-sm cursor-grab active:cursor-grabbing
                       active:opacity-50 transition-all duration-100 hover:shadow-md"
          >
            <p className="font-medium">{task.name}</p>
            <p className="text-xs text-gray-500">{task.contents}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default MyTaskCard;
