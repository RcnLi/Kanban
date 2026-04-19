import { useMutation, useQuery } from "@tanstack/react-query";
import { get_all_task, get_task, create_task } from "../../utils/auth";
import { useState } from "react";
import { toast } from "react-toastify";

export const useGetAllTask = () => {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: get_all_task,
  });
};

export const useGetTask = (user_id) => {
  return useQuery({
    queryKey: ["mytask", user_id],
    queryFn: () => get_task(user_id),
    enabled: !!user_id,
  });
};

export const useCreateTask = (project_id, onSuccess) => {
  const [formData, setFormData] = useState({
    project_id: project_id,
    name: "",
    status: "",
    contents: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
      project_id,
    }));
  };

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: create_task,
    onSuccess: () => {
      toast.success("Task added");
      setFormData({
        project_id: project_id,
        name: "",
        status: "",
        contents: "",
      });
      if (onSuccess) onSuccess();
    },
    onError: (error) => {
      console.log(error);
    },
  });

  const handleAdd = (e) => {
    e.preventDefault();
    mutate(formData);
  };

  return { handleChange, handleAdd, formData, isPending };
};
