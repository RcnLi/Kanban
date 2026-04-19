import React, { useState } from "react";
import { Tasks } from "../../collection/Task";

const Task = () => {
  const [completed, setCompleted] = useState({});

  const toggleTask = (index) => {
    setCompleted((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const groupedTask = Tasks.reduce((acc, task) => {
    if (!acc[task.status]) {
      acc[task.status] = [];
    }
    acc[task.status].push(task);
    return acc;
  }, {});

  let globalIndex = 0;

  return (
    <div className="flex flex-col pt-5 gap-y-10">
      {Object.keys(groupedTask).map((status, index) => (
        <div key={index}>
          <h2 className="font-bold text-2xl">{status}</h2>

          <div className="pt-5">
            {groupedTask[status].map((task, i) => {
              const currentIndex = globalIndex++;
              const isDone = completed[currentIndex];

              return (
                <div key={i} className="flex flex-row p-5 gap-x-5 items-center">
                  <div
                    onClick={() => toggleTask(currentIndex)}
                    className={`w-5 h-5 rounded-full border-2 cursor-pointer flex items-center justify-center
                      ${
                        isDone
                          ? "bg-blue-500 border-blue-500"
                          : "border-gray-400"
                      }`}
                  >
                    {isDone && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>

                  <div className="flex flex-row gap-x-10 w-full">
                    <div className="flex items-center border-r-2 pr-5">
                      <p className="text-xs text-gray-400">{task.deadline}</p>
                    </div>

                    <div
                      className={`transition-all duration-300 ${
                        isDone ? "line-through text-gray-400" : ""
                      }`}
                    >
                      <p className="text-lg font-bold">
                        {task.project} -{" "}
                        <span className="font-semibold">{task.task_name}</span>
                      </p>
                      <p className="text-sm text-gray-500">"{task.remakrs}"</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Task;
