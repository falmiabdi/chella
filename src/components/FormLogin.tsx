import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../features/auth/slice/authslice";

import { useAppDispatch,useAppSelector } from "../hooks/hooks";
const FormLogin = () => {
  const { user, loading, error } = useAppSelector((state) => state.auth);    
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const dispatch = useAppDispatch();
  const navigate=useNavigate();

  // Handle submit
  const handleSubmit = async(e: React.FormEvent) => {
    e.preventDefault();
   const response = await  dispatch(
      loginUser({
        username: formData.username,
        password: formData.password,
      })
    );
    console.log("Login response:", response);
    if(loginUser.fulfilled.match(response)){
     console.log("Login successful!");
      navigate("/dashboard");
    } 
  
 
  };

   // Handle change
   const handleChange = (e: React.ChangeEvent<HTMLInputElement> ) => {
     setFormData({
       ...formData,
       [e.target.name]: e.target.value,
     });
   };
  return (
    <section
      className="mt-3 flex flex-col justify-center items-center 
    tracking-tight"
    >
      <h1 className="text-center text-lg font-semibold text-yellow-400">
        Chella
      </h1>
      <p className="text-gray-400 text-center text-sm mb-5">
        Welcome back to your rewards
      </p>
      <Card className="w-[350px] p-5 shadow-xl bg-gray-900 border-gray-700">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email input */}
          <div>
            <label className="text-gray-300 text-sm">username</label>
            <Input
              type="username"
              name="username"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleChange}
              className="mt-1"
            />
          </div>

          {/* Password input */}
          <div>
            <label className="text-gray-300 text-sm">Password</label>
            <Input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              className="mt-1"
            />
          </div>
          <div className=" justify-center items-center">
            <Button
              type="submit"
              className="px-20 items-center justify-center py-3 bg-yellow-400 mx-5 text-black font-semibold rounded hover:bg-yellow-500"
              size="sm"
            >
              Login to chella
            </Button>
            <a href="#" className="text-sm text-yellow-400 float-right">
              Forgot Password?
            </a>
              <a href="/register" className="text-sm text-gray-400 float-left">
              Don't have an account? Sign Up
            </a>
            <div className="mt-4 text-center justify-center items-center">
            {loading && <p className="text-blue-500 text-center ">Logging in...</p>}
            {error && <p className="text-red-500 text-center">Error: {error}</p>}
            {user && <p className="text-green-500 text-center">Welcome, {user.fullName}!</p>} 
            </div>
          </div>
        </form>
      </Card>
    </section>
  );
};

export default FormLogin;
