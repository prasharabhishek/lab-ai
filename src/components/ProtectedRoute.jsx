import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token"); // Replace with your actual token retrieval logic
  const location = useLocation(); // Get the current location

  if (!token) {
    // Redirect to "/auth/sign-up" while preserving the original location
    return <Navigate to={`/labai/auth/sign-up`} state={{ from: location }} replace />;
  }

  return children; // Render the protected component
};

export default ProtectedRoute;

