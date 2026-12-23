import React from "react";
import { useState , useEffect , createContext } from "react";

export const AuthContext = createContext();
export const AuthProvider = ({children}) => {
    const API_URL = import.meta.env.VITE_API_URL;
    const [user , setUser] = useState(null);
    const [loading , setLoading] = useState(true);

    const checkAuth = async() => {
        try {
             const response = await fetch(`${API_URL}/api/auth/me` , 
                {
                    method : "GET",
                    credentials : "include",
                    headers : {
                        "Content-Type" : "application/json"
                    },
                   
                }
             );

             if(!response.ok){
                setUser(null);
                return;
             }

             const data = await response.json();

             setUser(data.user);


        } catch (error) {
            console.log(error);
            setUser(null);
        }
        finally{
            // checkAuth();
            setLoading(false);
        }
    }

    useEffect(() => {
        checkAuth();
    } , []);


    return (
        <AuthContext.Provider value={{user , setUser , loading , checkAuth}}>
            {children}
        </AuthContext.Provider>
    )

}
