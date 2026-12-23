import React from 'react'
import { useState , useContext  } from 'react';
import { useNavigate , Link } from 'react-router-dom';
import { AuthContext } from '../ContextAPI/AuthContext';
import "./Signup.css";
const Signup = () => {
    const navigate = useNavigate();
     const API_URL = import.meta.env.VITE_API_URL;
    const {checkAuth} = useContext(AuthContext);
    const [formData , setFormData] = useState({
        name : "",
        email : "",
        password : ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData , [e.target.name] : e.target.value
        });
    }

    const handleSignup = async(e) => {
        e.preventDefault();

        try {
            const response = await fetch(`${API_URL}/api/auth/signUp` , {
                method : "POST",
                headers : {
                    "Content-Type" : "application/json",

                },
                credentials : "include",
                body : JSON.stringify(formData)
            });

            const data = await response.json();
            if(!response.ok){
                throw new  Error(data.message || "Signup failed")
            }

           
            navigate("/login");

        } catch (error) {
            console.log(error.message);
            alert(error.message);
        }
    }
 return (
        <div>
            <h1>Create Account</h1>

            <form onSubmit={handleSignup}>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Sign Up</button>
            </form>

             <p >
             Already have an account? <Link className='link' to="/login">Login</Link>
             </p>
        </div>
    );
}

export default Signup
