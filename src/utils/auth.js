import { axiosInstance } from "./axios";
import { MEMBER, PROJECT, TASK, CHANGELOG, LOGIN } from "./api";

export const login = async (data) => {
  const res = await axiosInstance.post(LOGIN, data);
  return res.data;
};

export const create_member = async (data) => {
  const res = await axiosInstance.post(MEMBER.Create_Member, data);
  return res.data;
};

export const get_all_member = async (params) => {
  const res = await axiosInstance.get(MEMBER.Get_all_Member, {
    params,
  });
  return res.data;
};

export const get_member = async (data) => {
  const res = await axiosInstance.get(MEMBER.Get_Member, data);
  return res.data;
};

export const update_member = async (data) => {
  const res = await axiosInstance.patch(MEMBER.Update_Member, data);
  return res.data;
};

export const create_project = async (data) => {
  const res = await axiosInstance.post(PROJECT.Create_Project, data);
  return res.data;
};

export const get_all_project = async () => {
  const res = await axiosInstance.get(PROJECT.Get_all_Project);
  return res.data;
};

export const get_project = async (user_id) => {
  const res = await axiosInstance.get(PROJECT.Get_Project, {
    params: { id },
  });
  return res.data;
};

export const patch_project = async (params) => {
  const res = await axiosInstance.patch(PROJECT.Patch_Project, { params });
  return res.data;
};

export const get_task = async (id) => {
  const res = await axiosInstance.get(TASK.Get_Task, {
    params: { id },
  });
  return res.data;
};

export const get_all_task = async (data) => {
  const res = await axiosInstance.get(TASK.Get_all_Task, data);
  return res.data;
};

export const create_task = async (data) => {
  const res = await axiosInstance.post(TASK.Create_Task, data);
  return res.data;
};

export const create_changelog = async (data) => {
  const res = await axiosInstance.post(CHANGELOG.Create_Changelog, data);
  return res.data;
};

export const get_changelog = async (data) => {
  const res = await axiosInstance.post(CHANGELOG.Get_Changelog, data);
  return res.data;
};

export const get_all_changelog = async () => {
  const res = await axiosInstance.post(CHANGELOG.Get_all_Changelog);
  return res.data;
};

export const update_changelog = async (data) => {
  const res = await axiosInstance.post(CHANGELOG.Update_Changelog, data);
  return res.data;
};
