import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // Check if user is logged in by checking localStorage
  const user = localStorage.getItem("user");
  
  // If no user, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Parse user data to verify it's valid
  try {
    const userData = JSON.parse(user);
    
    // Check if user has admin role
    if (userData.role !== "admin") {
      localStorage.removeItem("user");
      return <Navigate to="/login" replace />;
    }
    
    // User is authenticated and authorized
    return children;
  } catch (error) {
    // If parsing fails, clear localStorage and redirect
    localStorage.removeItem("user");
    return <Navigate to="/login" replace />;
  }
};

export default ProtectedRoute;