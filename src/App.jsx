import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Dashboard  from "./layouts/Dashboard.jsx";
import { Routes, Route, Navigate } from "react-router-dom";
import VendorLayout from './layouts/vendorLayout.jsx';
import Auth from './layouts/Auth.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
    <Route path="/*" element={<Dashboard />} />
    <Route path="/auth/*" element={<Auth />} />

    <Route path="/vendor/*" element={<VendorLayout />} />
  </Routes>
  )
}

export default App
