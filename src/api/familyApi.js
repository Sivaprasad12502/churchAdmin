import { Context } from "../context/UseContext";
import axiosClient from "./axiosClient";



export const getFamilApi=async () => {
    const res=await axiosClient.get('registry/families/',{
        
    })
    return res.data;
    
}
export const createFamilyApi=async (data) => {
    const res=await axiosClient.post('registry/families/',data)
    return res.data;
    
}
export const updateFamilyApi=async ({id,data}) => {
    const res=await axiosClient.put(`registry/families/${id}/`,data)
    return res.data;
}
export const deleteFamilyApi=async (id) => {
    const res=await axiosClient.delete(`registry/families/${id}/`)
    return res.data;

    
}