import React, { useState } from "react";
import { Mail, Lock, LogIn, CheckCircle, AlertCircle } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      let res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("isAdmin", res.data.user.role === "admin");
      
      console.log("Login successfully");
    //   onLogin();
      navigate("/product-list");
    } catch (err) {
      if(err.response && err.response.data && err.response.data.message){
        alert(err.response.data.message);
      }else{
      console.error("Login failed:", err);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6 flex items-center justify-center">
          <LogIn className="mr-2" /> Login to Your Account
        </h2>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              Email
            </label>
            <div className="flex items-center border rounded-lg px-3 py-2">
              <Mail className="text-gray-400 mr-2" />
              <input
                type="email"
                name="email"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                required
                className="w-full focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium">Password</label>
            <div className="flex items-center border rounded-lg px-3 py-2">
              <Lock className="text-gray-400 mr-2" />
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full focus:outline-none"
              />
            </div>
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center">
            <LogIn className="mr-2" /> Login
          </button>

          <p className="text-sm text-center text-gray-500 mt-4">
            Don’t have an account?{" "}
            <a href="/register" className="text-blue-600 underline">
              Register here
            </a>
          </p>
        </form>

        <div className="text-center mt-6 text-xs text-gray-400">
          &copy; All Rights Reserved
        </div>
      </div>
    </div>
  );
};

export default Login;
