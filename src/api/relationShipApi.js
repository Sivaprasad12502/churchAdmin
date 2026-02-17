import { Context } from "../context/UseContext";
import axiosClient from "./axiosClient";



export const getRelationshipApi=async () => {
    const res=await axiosClient.get('registry/relationships/',{
        
    })
    return res.data;
    
}
export const createRelationshipApi=async (data) => {
    const res=await axiosClient.post('registry/relationships/',data)
    return res.data;
    
}
export const updateRelationshipApi=async ({id,data}) => {
    const res=await axiosClient.put(`registry/relationships/${id}/`,data)
    return res.data;
}
export const deleteRelationshipApi=async (id) => {
    const res=await axiosClient.delete(`registry/relationships/${id}/`)
    return res.data;

    
}