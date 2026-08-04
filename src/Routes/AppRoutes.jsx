import React from 'react'
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AgeCalculator from "../Pages/AgeCalculator";
import Dashboard from "../Pages/Dashboard";
import ProtectedRoute from "../components/ProtectedRoute";



export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/age-calculator"
        element={
          <ProtectedRoute>
            <AgeCalculator />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}
