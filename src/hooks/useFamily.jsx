import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createFamilyApi, deleteFamilyApi, getFamilApi, updateFamilyApi } from "../api/familyApi";


export const useFamilies = () => {
  return useQuery({
    queryKey: ["families"],
    queryFn: getFamilApi,
  });
};
export const useCreateFamily = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createFamilyApi,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["families"]);
      console.log("family created Suceessfully", data);
    },
    onError: (error) => {
      console.log("failed to create family", error?.response?.data||error?.message);
    },
  });
};
export const useUpdateFamily= () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateFamilyApi,
    onSuccess: () => {
      queryClient.invalidateQueries(["families"]);
      console.log("Family updated successfully");
    },
    onError: (error) => {
      console.log("Update family failed:", {
        status: error.response?.status,
        data: error.response?.data,
      });
    },
  });
};
export const useDeleteFamily = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteFamilyApi,
    onSuccess: () => {
      queryClient.invalidateQueries(["families"]);
      console.log("Family deleted successfully");
    },
    onError: (error) => {
      console.log("Delete family failed", error);
    },
  });
};
