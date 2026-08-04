import React from 'react'
import { useState } from "react";
import Input from "../Components/Input";
import Button from "../Components/Button";
import { useNavigate } from "react-router-dom";
import validator from "validator";


export default function Register() {
  const navigate = useNavigate();
  // 4 states for name email nd password  == lot state variable
  // creating object
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",

  })
  //
  function handleChange(e) { //updates any input
    setFormData({          //setform to update only 1 value in object
      ...formData,
      [e.target.name]: e.target.value, //name is a prop? name=each property
    });
  }
  function handleSubmit(e) {
    e.preventDefault(); //prevents reloading

    // Check empty fields (validation)
    if (
      !formData.name || !formData.email || !formData.password || !formData.confirmPassword
    ) {
      alert("All fields are required.");
      return;
    }
    //validation of email
    if (!validator.isEmail(formData.email)) {
      alert("enter a valid Email")
      return;
    }
    // Check password match
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    // Get existing users = reads the local storage
    const users = JSON.parse(localStorage.getItem("users")) || []; //it returns the emty array if noone registers

    // Check duplicate email
    const userExists = users.find(
      (user) => user.email === formData.email
    );
    if (userExists) {
      alert("Email already registered.");
      return;
    }

    // Create new user
    const newUser = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
    };
    // Save user
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));//can only store strings
    //and jason parse converts the string to the array 

    alert("Registration Successful!");

    navigate("/login");


    console.log(formData);
  }


  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Register
      </h1>

      {/* using the lego block components */}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />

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


        <Input
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm your password"
        />

        <Button
          text="Register"
          type="submit"
        />
      </form>
    </div>
  )
}
