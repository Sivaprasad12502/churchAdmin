import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createWardApi,
  getWardApi,
  updateWardApi,
  deleteWardApi,
} from "../api/wardApi";
export const useWards = () => {
  return useQuery({
    queryKey: ["wards"],
    queryFn: getWardApi,
  });
};
export const useCreateWard = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createWardApi,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["wards"]);
      console.log("ward created Suceessfully", data);
    },
    onError: (error) => {
      console.log("failed to create ward", error?.response?.data||error.message);
    },
  });
};
export const useUpdateWard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateWardApi,
    onSuccess: () => {
      queryClient.invalidateQueries(["wards"]);
      console.log("Ward updated successfully");
    },
    onError: (error) => {
      console.log("Update ward failed:", {
        status: error.response?.status,
        data: error.response?.data,
      });
    },
  });
};
export const useDeleteWard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteWardApi,
    onSuccess: () => {
      queryClient.invalidateQueries(["wards"]);
      console.log("Ward deleted successfully");
    },
    onError: (error) => {
      console.log("Delete ward failed", error);
    },
  });
};
