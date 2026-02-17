import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { creatememberApi, deletememberApi, getmemberApi, updatememberApi } from "../api/memberApi";


export const useMembers = () => {
  return useQuery({
    queryKey: ["members"],
    queryFn: getmemberApi,
  });
};
export const useCreateMembers = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: creatememberApi,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["members"]);
      console.log("Members created successfully", data);
    },
    onError: (error) => {
      console.log("Failed to create Members", error?.response?.data||error?.message);
    },
  });
};
export const useUpdateMembers = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updatememberApi,
    onSuccess: () => {
      queryClient.invalidateQueries(["members"]);
      console.log("Members updated successfully");
    },
    onError: (error) => {
      console.log("Update Members failed:", {
        status: error.response?.status,
        data: error.response?.data,
      });
    },
  });
};
export const useDeleteMembers = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletememberApi,
    onSuccess: () => {
      queryClient.invalidateQueries(["members"]);
      console.log("Members deleted successfully");
    },
    onError: (error) => {
      console.log("Delete Members failed", error);
    },
  });
};
