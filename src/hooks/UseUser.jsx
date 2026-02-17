import { useContext } from "react"
import { Context } from "../context/UseContext"
import { useMutation } from "@tanstack/react-query"
import { loginApi } from "../api/userApi"

export const useLogin=(navigate,next)=>{
    const {login}=useContext(Context)
    return useMutation({
        mutationFn:loginApi,
        onSuccess:(data)=>{
            login({
                token:data?.access,
                refresh:data?.refresh,
                email:data?.email,
            })
            console.log("login sucess")
            navigate(next)
        },
        onError:(error)=>{
            console.log("login failed", error?.response?.data||error?.message)
        }

    })
}