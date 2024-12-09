import React, { useEffect, useState } from "react";
import {
  Logo,
  burgerMenu,
  dashboardIcon,
  manageCustomerIcon,
  reportIcon,
  MobileLogo
} from "../../assets/codSVG/AllSVG";


import { useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [openSideBar, setOpenSideBar] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  const sideTabs = [
    { label: "Dashboard", path: "labai/vendor", icon: dashboardIcon },
    {
      label: "Manage Customer",
      path: "labai/vendor/manage-customer",
      icon: manageCustomerIcon,
    },
    { label: "Screen Damage", path: "labai/vendor/report/subscription", icon: reportIcon },
  ];

  useEffect(() => {
    const handleResize = () => setScreenWidth(window?.innerWidth);

    window.addEventListener("resize", handleResize);

    // Hide sidebar on small screens
    if (screenWidth <= 768) {
      setOpenSideBar(false);
    }

    return () => window.removeEventListener("resize", handleResize);
  }, [screenWidth]);

  const handleClickSideBar = () => {
    console.log(` openSideBar ${openSideBar}`)
    setScreenWidth(500)
    setOpenSideBar(!openSideBar);

  };

  const handleNavigate = (tab) => {
    navigate(`/${tab.path}`);
  };

  const handleReportNavigate = (path) => {
    navigate(`/${path}`);
  };

  const handleShowSelect = (tab) => {
    navigate(`${tab.path}`);
    setIsReportOpen(!isReportOpen);
  };
  console.log(screenWidth, "screenWidth");
  return (
    <>
      {/* Show burger menu on small screens if sidebar is closed */}
      {screenWidth <= 970 && !openSideBar && (
        <aside
          className={
            !openSideBar ? "bg-[#FFFFFF] text-greem-c w-25 p-4" : "hidden"
          }
        >

          <div onClick={() => {
              navigate("/labai/vendor");
            }}
          className="flex justify-between items-center cursor-pointer">
            {MobileLogo}
            <div onClick={handleClickSideBar}>  <svg
              width={
                `${openSideBar ? "30" : "20"}`
              }
              height="23"
              viewBox="0 0 30 23"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M10 0H30V3H10V0Z" fill="#014933" />
              <path d="M10 20H30V23H10V20Z" fill="#014933" />
              <path d="M0 10H30V13H0V10Z" fill="#014933" />
            </svg></div>
          </div>

          {/* <div className="text-greem-c text-xl pt-10">
            <h5> */}
              {/* Welcome to <span className="font-bold">LabsAi</span> */}
            {/* </h5>
          </div> */}
          
          {/* <p className="text-sm my-4">
         Intelligent Diagnostics for Advanced Device Care
       </p> */}

          <nav className="mt-4">
            <ul>
              {sideTabs.map((tab, index) => (
                <li
                className={`py-2 ms-2 rounded-lg my-3 flex gap-1 border-2 cursor-pointer ${location.pathname === tab.path
                  ? "border-[#014933] shadow-md"
                  : "hover:border-[#014933] hover:shadow-md"
                }`} 
                style={{ paddingInlineStart: '1.5rem' }}
                
                  // className={
                  //   location.pathname == tab.path
                  //     ? "py-2 ms-2  ps-2 rounded-lg my-3 flex gap-1 border-2 border-[#014933] shadow-md"
                  //     : "py-2 ms-2  ps-2 rounded-lg my-3 flex gap-1 border-2  cursor-pointer hover:border-[#014933] hover:shadow-md"
                  // }
                  key={index}
                  onClick={() => handleNavigate(tab)}
                >
                  {tab.icon}
                </li>





              ))}
            </ul>
          </nav>
        </aside>
      )}

      <aside
        className={`${openSideBar || screenWidth > 970
          ? "bg-[#FFFFFF] text-green-c w-80 p-4"
          : "hidden"
          }`}
      >
        {/* <div 
        onClick={()=>{navigate('/labai/vendor')}}
        className="flex justify-between items-center cursor-pointer">
          {Logo}
          <div onClick={handleClickSideBar} className="cursor-pointer">
            {burgerMenu}
          </div>
        </div> */}


        <div className="flex justify-between items-center">
          {/* Logo with navigation */}
          <div
            onClick={() => {
              navigate("/labai/vendor");
            }}
            className="cursor-pointer"
          >
            {Logo}
          </div>

          {/* Burger menu to toggle the sidebar */}
          <div onClick={handleClickSideBar} className="cursor-pointer">
            {burgerMenu}
          </div>
        </div>

        <div className="text-green-c text-xl pt-10">
          <h5>
            Welcome to <span className="font-bold">LabsAi</span>
          </h5>
        </div>
        <p className="text-sm my-4">
          Intelligent Diagnostics for Advanced Device Care
        </p>
        <nav className="mt-4">
          <ul>
            {sideTabs.map((tab, index) => (
              <li
                className={`py-2 ms-2 ps-4 rounded-lg my-3 flex gap-4 border-2 cursor-pointer ${location.pathname === tab.path
                  ? "border-[#014933] shadow-md"
                  : "hover:border-[#014933] hover:shadow-md"
                  }`}
                key={index}
                onClick={() =>

                  handleNavigate(tab)
                }
              >

                <div className="flex items-center space-x-2">
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </div>

              </li>
            ))}
            <div>
              {isReportOpen && (
                <div className="ml-6 mt-2 space-y-2 text-gray-700">
                  <button
                    className="flex items-center space-x-2"
                    onClick={() =>
                      handleReportNavigate("labai/vendor/report/Subscription")
                    }
                  >
                    <span className="text-xs text-gray-400">•</span>
                    <span>Subscription</span>
                  </button>
                  <button
                    className="flex items-center space-x-2"
                    onClick={() => {
                      handleReportNavigate("labai/vendor/report/api");
                    }}
                  >
                    <span className="text-xs text-gray-400">•</span>
                    <span>Create API</span>
                  </button>
                </div>
              )}
            </div>
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
