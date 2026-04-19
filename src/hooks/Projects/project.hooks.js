import { useMutation, useQuery } from "@tanstack/react-query";
import { get_all_project, get_project, create_project } from "../../utils/auth";
import { useState } from "react";
import { toast } from "react-toastify";

export const useGetAllProject = () => {
  return useQuery({
    queryKey: ["projects"],
    queryFn: get_all_project,
  });
};
export const useGetTask = (id) => {
  return useQuery({
    queryKey: ["task", id],
    queryFn: () => get_task(id),
    enabled: !!id,
  });
};

export const useCreateProject = () => {
  const user_id = localStorage.getItem("user_id");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    user_id: user_id,
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
      user_id: user_id,
    }));
  };

  const { mutate, isError, isPending, error } = useMutation({
    mutationFn: create_project,

    onSuccess: () => {
      toast.success("Project Added");
      setFormData({ name: "", description: "", user_id: user_id });
    },

    onError: (error) => {
      toast.error(error?.message || "Failed to create project");
    },
  });

  const handleAdd = (e) => {
    e.preventDefault();
    mutate(formData);
  };

  return { handleChange, handleAdd, formData, isPending };
};
