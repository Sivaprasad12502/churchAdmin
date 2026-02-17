import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createGradeApi, deleteGradeApi, getGradeApi, updateGradeApi } from "../api/gradeApi";

export const useGrades = () => {
  return useQuery({
    queryKey: ["grades"],
    queryFn: getGradeApi,
  });
};
export const useCreateGrade = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createGradeApi,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["grades"]);
      console.log("grade created Suceessfully", data);
    },
    onError: (error) => {
      console.log("failed to create grade", error?.response?.data||error?.message);
    },
  });
};
export const useUpdateGrade = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateGradeApi,
    onSuccess: () => {
      queryClient.invalidateQueries(["grades"]);
      console.log("Grade updated successfully");
    },
    onError: (error) => {
      console.log("Update grade failed:", {
        status: error.response?.status,
        data: error.response?.data,
      });
    },
  });
};
export const useDeleteGrade = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteGradeApi,
    onSuccess: () => {
      queryClient.invalidateQueries(["grades"]);
      console.log("Grade deleted successfully");
    },
    onError: (error) => {
      console.log("Delete grade failed", error?.response?.data||error?.message);
    },
  });
};
