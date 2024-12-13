import React from "react";
import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token"); // Replace with your actual token retrieval logic

  if (token) {
    // Redirect authenticated users to a protected page (e.g., dashboard)
    return <Navigate to="/labai/vendor" replace />;
  }

  return children; // Render the public component if not authenticated
};

export default PublicRoute;
