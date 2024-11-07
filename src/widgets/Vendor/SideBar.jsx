import React, { useState } from "react";
import {
  Logo,
  burgerMenu,
  dashboardIcon,
  manageCustomerIcon,
  reportIcon,
} from "../../assets/codSVG/AllSVG";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [openSideBar, setOpenSideBar] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  const sideTabs = [
    {
      label: "Dashboard",
      path: "/vendor",
      icon: dashboardIcon,
    },
    {
      label: "Manage Customer",
      path: "/vendor/manage-customer",
      icon: manageCustomerIcon,
    },
    {
      label: "Report",
      path: "/vendor/report/user-report",
      icon: reportIcon,
    },
  ];

  const handleClickSideBar = () => {
    setOpenSideBar(!openSideBar);
  };
  const handleNavigate = (tab) => {
    console.log(tab.path, ";;;;;;;;;;;;;;;;;;");
    navigate(`${tab.path}`);
  };

  const handleReportNavigate = (tab) => {
    navigate(`${tab}`);
  };

  const handleShowSelect = (tab) => {
    navigate(`${tab.path}`);
    setIsReportOpen(!isReportOpen);
  };
  return (
    <>
      <aside
        className={
          !openSideBar ? `bg-[#FFFFFF] text-greem-c w-80 p-4` : "hidden"
        }
      >
        <div className="flex justify-between items-center">
          {Logo}
          <div onClick={handleClickSideBar}> {burgerMenu}</div>
        </div>
        <div className="text-greem-c text-xl pt-10">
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
                className={
                  location.pathname == tab.path
                    ? "py-2 ms-2  ps-4 rounded-lg my-3 flex gap-4 border-2 border-[#014933]  shadow-md"
                    : "py-2 ms-2  ps-4 rounded-lg my-3 flex gap-4 border-2  hover:border-[#014933] hover:shadow-md"
                }
                key={index}
                onClick={() =>
                  tab.label === "Report"
                    ? handleShowSelect(tab)
                    : handleNavigate(tab)
                }
              >
                {tab.label == "Report" ? (
                  <div className="flex items-center justify-between ">
                    <div className="flex items-center space-x-2 ">
                      <span>{tab.icon}</span>
                      <span>{tab.label}</span>
                    </div>
                    <div>{/* <span>{isReportOpen ? "▲" : "▼"}</span> */}</div>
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
                  <button
                    className="flex items-center space-x-2"
                    onClick={() => {
                      handleReportNavigate("/vendor/report/user-report");
                    }}
                  >
                    <span className="text-xs text-gray-400">•</span>
                    <span>User Report</span>
                  </button>
                  <button
                    className="flex items-center space-x-2"
                    onClick={() => {
                      handleReportNavigate("/vendor/report/Subscription");
                    }}
                  >
                    <span className="text-xs text-gray-400">•</span>
                    <span>Subscription</span>
                  </button>
                  <button
                    className="flex items-center space-x-2"
                    onClick={() => {
                      handleReportNavigate("/report/graph-api");
                    }}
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
      <aside
        className={
          openSideBar ? `bg-[#FFFFFF] text-greem-c w-25 p-4` : "hidden"
        }
      >
        <div className="flex justify-between items-center">
          {/* {Logo} */}
          icons
          <div onClick={handleClickSideBar}>{burgerMenu}</div>
        </div>
        <div className="text-greem-c text-xl pt-10">
          <h5>{/* Welcome to <span className="font-bold">LabsAi</span> */}</h5>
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
    </>
  );
};

export default Sidebar;
