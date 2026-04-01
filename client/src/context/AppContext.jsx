import axios from "axios";
import { createContext, use, useEffect, useState } from "react"
import { toast } from "react-toastify";

export const  AppContent=createContext()

export const AppContextProvider =(props)=>{

    axios.defaults.withCredentials=true;

   const backendUrl=import.meta.env.VITE_BACKEND_URL;

   const[isLoggedin,setIsLoggedIn]=useState(false)
   const[userData,setUserData]=useState(false)

   const getAuthState= async ()=>{
    try {
           const {data} =await axios.get(backendUrl+"/api/auth/user/is-Authenticated");
           if(data.success){
            setIsLoggedIn(true);
            getUserData()
           }
    } catch (error) {
        
    }
   }

   const getUserData= async ()=>{
    try {
        const {data} =await axios.get(backendUrl+"/api/auth/user/get-userData");
    if(data.success){
        setUserData(data.userData);
    }
    else{
        toast.error(data.message)
    }
    } catch (error) {
        toast.error(error.message)
    }
   }

   useEffect(()=>{
    getAuthState()
   },[]);


   const value={
         backendUrl,isLoggedin,setIsLoggedIn,userData,setUserData,
         getUserData,
         getAuthState
   }

   return (
       <AppContent.Provider value={value}>
        {props.children}
       </AppContent.Provider>
   )
}