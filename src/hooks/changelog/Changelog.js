import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { create_changelog, get_all_changelog } from "../../utils/auth";

export const useUpdateTaskStatus = () => {
  return useMutation({
    mutationFn: async ({ task, newStatus }) => {
      await create_changelog({
        task_id: task.id,
        old_status: task.status,
        new_status: newStatus,
        remark: `Status changed from ${task.status} to ${newStatus}`,
      });
    },
  });
};

export const useGetAllChangelog = () => {
  return useQuery({
    queryKey: ["changelogs"],
    queryFn: async () => {
      const res = await get_all_changelog();
      console.log("All Changelogs:", res);
      return res;
    },
  });
};
