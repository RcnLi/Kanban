import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGetAllProject } from "../../hooks/Projects/project.hooks";
import { useGetAllMember } from "../../hooks/Member/member.hook";
import { useCreateProject } from "../../hooks/Projects/project.hooks";

const MyProjects = () => {
  const navigate = useNavigate();
  const loginUserId = Number(localStorage.getItem("user_id"));

  const [isOpen, setIsOpen] = useState(false);

  const { data: membersData, isPending: memberLoading } = useGetAllMember();
  const { data: projectData, isPending: projectLoading } = useGetAllProject();

  const {
    formData,
    handleChange,
    handleAdd,
    isPending: createLoading,
  } = useCreateProject();

  const member = membersData?.data?.find(
    (m) => Number(m.user_id) === loginUserId,
  );

  const memberId = member?.id;
  const allProjects = projectData?.data || [];

  const myProjects = allProjects.filter(
    (project) => Number(project.user_id) === Number(memberId),
  );

  if (memberLoading || projectLoading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <p className="text-gray-500 text-lg">Loading projects...</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">My Projects</h1>

        <button
          onClick={() => setIsOpen(true)}
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
        >
          + Add Project
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white w-[400px] p-6 rounded-xl shadow-lg space-y-4">
            <h2 className="text-xl font-semibold">Create Project</h2>

            <form
              onSubmit={(e) => {
                handleAdd(e);
                setIsOpen(false);
              }}
              className="space-y-3"
            >
              <input
                id="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Project name"
                className="w-full border p-2 rounded"
              />

              <input
                id="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Description"
                className="w-full border p-2 rounded"
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded bg-gray-300"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={createLoading}
                  className="px-4 py-2 rounded bg-green-500 text-white"
                >
                  {createLoading ? "Saving..." : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {myProjects.length === 0 ? (
        <div className="flex justify-center items-center h-[40vh]">
          <p className="text-gray-400 text-lg">No projects found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {myProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white p-5 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition border-l-4 border-amber-300"
            >
              <div className="flex justify-between">
                <h2 className="text-xl font-semibold text-gray-800">
                  {project.name}
                </h2>
                <p className="text-xs text-gray-500">#{project.id}</p>
              </div>

              <p className="text-gray-600">"{project.description}"</p>

              <button
                onClick={() => navigate(`/tasks/${project.id}`)}
                className="mt-4 w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                View Project
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyProjects;
