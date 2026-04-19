import { useQuery } from "@tanstack/react-query";
import { get_all_member } from "../../utils/auth";

export const useGetAllMember = () => {
    return useQuery({
        queryKey: ["members"],
        queryFn: get_all_member
    });
};