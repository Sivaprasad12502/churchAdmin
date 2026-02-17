import { Context } from "../context/UseContext";
import axiosClient from "./axiosClient";



export const getGradeApi=async () => {
    const res=await axiosClient.get('registry/grade/',{
        
    })
    return res.data;
    
}
export const createGradeApi=async (data) => {
    const res=await axiosClient.post('registry/grade/',data)
    return res.data;
    
}
export const updateGradeApi=async ({id,data}) => {
    const res=await axiosClient.put(`registry/grade/${id}/`,data)
    return res.data;
}
export const deleteGradeApi=async (id) => {
    const res=await axiosClient.delete(`registry/grade/${id}/`)
    return res.data;

    
}