import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createGradeApi, deleteGradeApi, getGradeApi, updateGradeApi } from "../api/gradeApi";
import { getRelationshipApi ,createRelationshipApi,updateRelationshipApi,deleteRelationshipApi} from "../api/relationShipApi";

export const useRelationships = () => {
  return useQuery({
    queryKey: ["relationships"],
    queryFn: getRelationshipApi,
  });
};
export const useCreateRelationship = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createRelationshipApi,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["relationships"]);
      console.log("Relationship created successfully", data);
    },
    onError: (error) => {
      console.log("Failed to create relationship", error);
    },
  });
};
export const useUpdateRelationship = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateRelationshipApi,
    onSuccess: () => {
      queryClient.invalidateQueries(["relationships"]);
      console.log("Relationship updated successfully");
    },
    onError: (error) => {
      console.log("Update relationship failed:", {
        status: error.response?.status,
        data: error.response?.data,
      });
    },
  });
};
export const useDeleteRelationship = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteRelationshipApi,
    onSuccess: () => {
      queryClient.invalidateQueries(["relationships"]);
      console.log("Relationship deleted successfully");
    },
    onError: (error) => {
      console.log("Delete relationship failed", error);
    },
  });
};
