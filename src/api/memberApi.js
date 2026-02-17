import { Context } from "../context/UseContext";
import axiosClient from "./axiosClient";



export const getmemberApi=async () => {
    const res=await axiosClient.get('registry/members/',{
        
    })
    return res.data;
    
}
export const creatememberApi=async (data) => {
    const res=await axiosClient.post('registry/members/',data)
    return res.data;
    
}
export const updatememberApi=async ({id,data}) => {
    const res=await axiosClient.put(`registry/members/${id}/`,data)
    return res.data;
}
export const deletememberApi=async (id) => {
    const res=await axiosClient.delete(`registry/members/${id}/`)
    return res.data;

    
}