import React, { useEffect, useState } from "react";
import {
  Logo,
  burgerMenu,
  dashboardIcon,
  manageCustomerIcon,
  reportIcon,
} from "../../assets/codSVG/AllSVG";
import { useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [openSideBar, setOpenSideBar] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  const sideTabs = [
    { label: "Dashboard", path: "/vendor", icon: dashboardIcon },
    {
      label: "Manage Customer",
      path: "/vendor/manage-customer",
      icon: manageCustomerIcon,
    },
    { label: "Report", path: "/vendor/report/subscription", icon: reportIcon },
  ];

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);

    window.addEventListener("resize", handleResize);

    // Hide sidebar on small screens
    if (screenWidth <= 768) {
      setOpenSideBar(false);
    }

    return () => window.removeEventListener("resize", handleResize);
  }, [screenWidth]);

  const handleClickSideBar = () => setOpenSideBar(!openSideBar);

  const handleNavigate = (tab) => {
    navigate(`${tab.path}`);
  };

  const handleReportNavigate = (path) => {
    navigate(path);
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
          
          <div className="flex justify-between items-center">
            {/* {Logo} */}
            icons
            <div onClick={handleClickSideBar}>{burgerMenu}</div>
          </div>
          <div className="text-greem-c text-xl pt-10">
            <h5>
              {/* Welcome to <span className="font-bold">LabsAi</span> */}
            </h5>
          </div>
          {/* <p className="text-sm my-4">
         Intelligent Diagnostics for Advanced Device Care
       </p> */}
          <nav className="mt-4">
            <ul>
              {sideTabs.map((tab, index) => (
                <li
                  className={
                    location.pathname == tab.path
                      ? "py-2 ms-2  ps-4 rounded-lg my-3 flex gap-4 border-2 border-[#014933]  shadow-md"
                      : "py-2 ms-2  ps-4 rounded-lg my-3 flex gap-4 border-2  hover:border-[#014933] hover:shadow-md"
                  }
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
        className={`${
          openSideBar || screenWidth > 970
            ? "bg-[#FFFFFF] text-green-c w-80 p-4"
            : "hidden"
        }`}
      >
        <div className="flex justify-between items-center">
          {Logo}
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
                className={`py-2 ms-2 ps-4 rounded-lg my-3 flex gap-4 border-2 ${
                  location.pathname === tab.path
                    ? "border-[#014933] shadow-md"
                    : "hover:border-[#014933] hover:shadow-md"
                }`}
                key={index}
                onClick={() =>
                  tab.label === "Report"
                    ? handleShowSelect(tab)
                    : handleNavigate(tab)
                }
              >
                {tab.label === "Report" ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span>{tab.icon}</span>
                      <span>{tab.label}</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <span>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </div>
                )}
              </li>
            ))}
            <div>
              {isReportOpen && (
                <div className="ml-6 mt-2 space-y-2 text-gray-700">
                  {/* <button
                    className="flex items-center space-x-2"
                    onClick={() =>
                      handleReportNavigate("/vendor/report/subscription")
                    }
                  >
                    <span className="text-xs text-gray-400">•</span>
                    <span>User Report</span>
                  </button> */}
                  <button
                    className="flex items-center space-x-2"
                    onClick={() =>
                      handleReportNavigate("/vendor/report/Subscription")
                    }
                  >
                    <span className="text-xs text-gray-400">•</span>
                    <span>Subscription</span>
                  </button>
                  <button
                    className="flex items-center space-x-2"
<<<<<<< HEAD
                    onClick={() => handleReportNavigate("/report/graph-api")}
=======
                    onClick={() => {
                      handleReportNavigate("/vendor/report/api");
                    }}
>>>>>>> 36f5b10 (add desgin in generate key)
                  >
                    <span className="text-xs text-gray-400">•</span>
                    <span>API</span>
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
