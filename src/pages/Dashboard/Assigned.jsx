import React, { useState } from "react";
import TablePagination from "@mui/material/TablePagination";
import { useGetAllProject } from "../../hooks/Projects/project.hooks";

const Assigned = () => {
  const { data, isPending, isError } = useGetAllProject();

  const Activities = data?.data || [];

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(2);

  const paginatedData = Activities.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (isPending) return <p className="p-5">Loading projects...</p>;
  if (isError)
    return <p className="p-5 text-red-500">Failed to load projects.</p>;

  return (
    <div className="flex flex-col gap-y-5">
      <p className="font-bold text-2xl">All Projects:</p>

      <input
        type="search"
        className="border border-gray-400 w-full p-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200"
        placeholder="Search for Projects"
      />

      <div className="flex flex-col gap-5 w-full p-2">
        {paginatedData.length > 0 ? (
          paginatedData.map((project, index) => (
            <div
              key={index}
              className="border-l-4 border-amber-500 bg-white p-5 rounded-md shadow-md hover:shadow-lg transition-all"
            >
              <p className="text-xl font-bold">{project.name}</p>
              <p className="text-gray-600 mt-1">{project.description}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-center">No projects found.</p>
        )}
      </div>

      <TablePagination
        component="div"
        count={Activities.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[2, 3, 5]}
      />
    </div>
  );
};

export default Assigned;
