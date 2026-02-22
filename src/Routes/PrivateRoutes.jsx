import React, { useContext } from 'react'
import { AuthUserContext } from '../Context/AuthContextApi'
import { Navigate } from 'react-router-dom';

const PrivateRoutes = ({children}) => {
    let {authUser}=useContext(AuthUserContext);
    //this is for profile container
    if(authUser===null){
        return<Navigate to={"/auth/login"}/>
    }else{
       return <>{children}</>
    }
}

export default PrivateRoutes
