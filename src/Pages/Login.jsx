import React from 'react'
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";
import { AuthContext } from "../Context/AuthContext";

export default function Login() {

const navigate=useNavigate();
const {login} = useContext(AuthContext);
//only 2 inputs r required 
const [formData, setFormData]= useState({
  email:"",
  password:"",
});

const[error, setError]=useState("");
function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!formData.email || !formData.password) {
      setError("Please fill all fields.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];//reading the local strorage

    const foundUser = users.find(
      (user) =>
        user.email ===formData.email && user.password ===formData.password
    );

    if (!foundUser) {
      setError("Invalid email or password.");
      return;
    }
     // using context and then will navigating to dashboard
    // context gets updated and protected route == is authenticated
    login({
      name: foundUser.name,
      email: foundUser.email,
    });

    localStorage.setItem(
      "currentUser",
      JSON.stringify({
        name: foundUser.name,
        email: foundUser.email,
      })
    );

    navigate("/dashboard");//dashboard can directly read data due to the context
  }

 // calling the components (lego blocks)
  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-center mb-6">
        Login
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        <Input
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />

        <Input
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
        />

        {error && (
          <p className="text-red-500 text-sm">
            {error}
          </p>
        )}

        <Button
          text="Login"
          type="submit"
        />

        <p className="text-center">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}