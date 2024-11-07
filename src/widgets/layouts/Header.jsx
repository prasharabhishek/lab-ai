import React from "react";
import logo from "../../assets/logo.png";
import doller from "../../assets/doller.svg";
import contact from "../../assets/contact.svg";

import { NavLink, useLocation, useNavigate, useParams } from "react-router-dom";

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate()

  const handleNavigate = (data) =>{
    navigate(data)
  }
  return (
    <header className="flex justify-between items-center p-6">
      <div className="text-2xl font-bold flex items-center space-x-6">
        <NavLink to="/" className="text-lg ">
          <img src={logo} alt="" />
        </NavLink>
        <NavLink
          to="/pricing"
          className={
            location.pathname == "/pricing" ? "text-lg show-active" : "text-lg"
          }
        >
          <div className="flex space-x-2 ">
            <img src={doller} alt="" className="mr-2" />
            Pricing
          </div>
        </NavLink>
        <NavLink
          to="/contactus"
          className={
            location.pathname == "/contactus"
              ? "text-lg show-active"
              : "text-lg"
          }
        >
          <div className="flex space-x-2">
            <img src={contact} alt="" className="mr-2" />
            Contact us
          </div>
        </NavLink>
      </div>

      <div className="space-x-6" >
        <button className="bg-white text-green-900 px-6 py-2 rounded-lg" onClick={()=>{handleNavigate("/try")}}>
          Try Now
        </button>
        <button className="bg-white text-green-900 px-6 py-2 rounded-lg" onClick={()=>{handleNavigate("/auth/sign-up")}}>
          Sign up
        </button>
      </div>
     
    </header>
  );
}
