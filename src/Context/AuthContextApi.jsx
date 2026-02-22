import { onAuthStateChanged, signOut } from 'firebase/auth';
import React, { children, createContext, useEffect, useState } from 'react'
import { __AUTH } from '../Backend/firebaseconfig';
import toast from 'react-hot-toast';
//step-1 Create context for user
export let AuthUserContext=createContext(null);
const AuthContextApi = ({children}) => {
    let [authUser,setAuthUser]=useState(null||{});
    useEffect(()=>{
        onAuthStateChanged(__AUTH,(userInfo)=>{
            if(userInfo?.emailVerified===true){
                window.localStorage.setItem("UserToken",userInfo?.accessToken);
                setAuthUser(userInfo);
            }else{
                setAuthUser(null);
                window.localStorage.removeItem("UserToken")
            }
        })
    },[])
//Logout functionality
let logout= async()=>{
    try {
        await signOut(__AUTH);
        window.localStorage.removeItem("UserToken");
        toast.success("Logged out Successfully.");
        setTimeout(()=>{
            window.location.assign("/")
        },1000)
    } catch (error) {
        toast.error(error.code.slice(5));   
    }
}
  return (<AuthUserContext.Provider value={{authUser,logout}}>
    {children}
  </AuthUserContext.Provider>)
}

export default AuthContextApi
