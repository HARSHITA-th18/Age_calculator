import { createContext, useState } from "react";
import React from 'react'
export const AuthContext = createContext();
export default function AuthProvider({ children }) { 
    // const [user,setUser]=useState(null); // there is no user (no login)
    // const login=(userData)=>{
    //     setUser(userData);
     //context stores the data of the user
     
     // Read current user from Local Storage when app starts
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("currentUser");
    return storedUser ? JSON.parse(storedUser) : null;
  });

function login(userData) {
    setUser(userData);

    localStorage.setItem(
      "currentUser",
      JSON.stringify(userData)
    );
  }

  function logout() {
    setUser(null);

    localStorage.removeItem("currentUser");
  }

  const isAuthenticated = user !== null;

  

    // const logout=()=>{
    //     setUser(null); //user disappears
    // };
    // const isAuthenticated=user !== null; // if user=null: false else true

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    )
}



