import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

import React from 'react'

export default function ProtectedRoute({children}) 
{
    const {isAuthenticated } = useContext(AuthContext);
    if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

//protected route contains the dashboard and verifies it