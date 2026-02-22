import React, { createContext, useContext, useEffect, useState } from 'react'
import { AuthUserContext } from './AuthContextApi';
import { doc, onSnapshot } from 'firebase/firestore';
import { __DB } from '../Backend/firebaseconfig';
//step1:create context for the backend user context
 export let BackendUserContext=createContext(null);
const FetchUserContext = ({children}) => {
    let {authUser}=useContext(AuthUserContext);
    // let {uid}=authUser;
    let uid=authUser?.uid;
    let [userData,setUserData]=useState(null||{});
    useEffect(()=>{
        if(!uid){
            return;
        }
        //onSnapShot()=>its a eventlistener
        let user_data_reference=doc(__DB,"user_details",uid)
        onSnapshot(user_data_reference,(userInfo)=>{
            // console.log(userInfo);
            setUserData(userInfo?.data());
        })
    },[uid])
    //uid id nothing but dependency array i.e., whenever uid is present it fetch the data
  return (
    <BackendUserContext.Provider value={{userData}}>
        {children}
    </BackendUserContext.Provider>
  )
}

export default FetchUserContext
