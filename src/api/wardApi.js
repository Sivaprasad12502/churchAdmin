import { Context } from "../context/UseContext";
import axiosClient from "./axiosClient";



export const getWardApi=async () => {
    const res=await axiosClient.get('registry/wards/',{
        
    })
    return res.data;
    
}
export const createWardApi=async (data) => {
    const res=await axiosClient.post('registry/wards/',data)
    return res.data;
    
}
export const updateWardApi=async ({id,data}) => {
    const res=await axiosClient.put(`registry/wards/${id}/`,data)
    return res.data;
}
export const deleteWardApi=async (id) => {
    const res=await axiosClient.delete(`registry/wards/${id}/`)
    return res.data;

    
}