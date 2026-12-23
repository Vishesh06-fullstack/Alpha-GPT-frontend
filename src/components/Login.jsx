import React from 'react'
import { useState } from 'react'
// import Signup from './Signup.css';
import { AuthContext } from '../ContextAPI/AuthContext';
import { useContext } from 'react';
import { useNavigate , Link } from 'react-router-dom'

import "./Login.css"
const Login = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();
    const {checkAuth} = useContext(AuthContext);
      const [formData , setFormData] = useState({
        email : "",
        password : ""
      });

      const handleChange = (e) => {
            setFormData({
                ...formData , [e.target.name] : e.target.value
            })
      };

      const handleLogin = async(e) => {
        e.preventDefault();

        try {
            const response = await fetch(`${API_URL}/api/auth/login` , {
             method : "POST",
             headers : {
                "Content-Type" : "application/json"
             },
             credentials : "include",
             body : JSON.stringify(formData)
        })

        const data = await response.json();
        console.log(data);
        localStorage.setItem("userName" , data.user.name);
        if(!response.ok){
            throw new Error(data.message || "Login failed" )
        }

        await checkAuth();
        navigate("/");
        } catch (error) {
            console.log(error.message);
            alert(error.message)
        }
      }
return (
        <div className="login">
            <h1>Welcome Back</h1>

            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Login
                </button>
            </form>

            <p>Not Signup Yet? <Link className='link' to={"/signup"}>Signup</Link></p>
        </div>
    );
}

export default Login
