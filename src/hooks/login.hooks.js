import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../utils/auth";
import { toast } from "react-toastify";

export const useLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    user_id: "",
    password: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: id === "user_id" ? value : value,
    }));
  };

  const { mutate, isPending } = useMutation({
    mutationFn: login,

    onSuccess: (data) => {
      if (data?.data === "ok") {
        localStorage.setItem("user_id", formData.user_id);

        toast.success("Login successful");
        console.log("LOGIN RESPONSE:", data);
        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
      } else {
        toast.error(data?.data || "Login failed");
      }
    },

    onError: (err) => {
      console.error(err);
      toast.error("Server error");
    },
  });

  const handleLogin = (e) => {
    e.preventDefault();
    mutate(formData);
  };

  return {
    formData,
    handleChange,
    handleLogin,
    isPending,
  };
};
