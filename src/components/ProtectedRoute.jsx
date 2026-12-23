import React from 'react'
import {Navigate , Outlet} from "react-router-dom";
import { AuthContext } from '../ContextAPI/AuthContext';
import { useContext } from 'react';

const ProtectedRoute = () => {

    const {user , loading} = useContext(AuthContext);

    if(loading){
        return <h2>Loading..</h2>
    }

     if (!user) {
        return <Navigate to="/login" replace />;
    }

   return <Outlet />;
  
}

export default ProtectedRoute
