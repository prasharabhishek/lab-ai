import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Dashboard from "./layouts/Dashboard.jsx";
import { Routes, Route, Navigate } from "react-router-dom";
import VendorLayout from './layouts/vendorLayout.jsx';
import Auth from './layouts/Auth.jsx';
import ProtectedRoute from './components/ProtectedRoute'; // Import the ProtectedRoute component

function App() {
  const [count, setCount] = useState(0);

  return (
    <Routes>
      {/* Public Route */}
      <Route path="labai/*" element={<Dashboard />} />

      {/* Auth Routes */}
      <Route path="labai/auth/*" element={<Auth />} />

      {/* Protected Vendor Routes */}
      <Route 
        path="labai/vendor/*" 
        element={
          <ProtectedRoute>
            <VendorLayout />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}

export default App;