/// Header.jsx
import React, { useEffect, useState } from "react";
import profile from "../../assets/user.png";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import routes from "../../Routes";
import { useDispatch, useSelector } from "react-redux";
import { logoutAsync } from "../../features/actions/auth/index.js"
import { getProfileAsync } from "../../features/actions/vendor/index.js";
import { toast } from "react-toastify";

const Header = ({ toggleSidebar }) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate =  useNavigate()

  const { profileData, assets } = useSelector(state => state.vendor);


  const [open, setOpen] = useState(false);
  const [user, setUser] = useState({});
  const handleOpenProfile = () => {
    setOpen(!open);
  };
  console.log(location, "location")

  // const handlLogout  =  () =>{
  //   navigate("/auth/sign-in/mehak")
  // }


  const handleLogout = async () => {
    try {
      const resultAction = await dispatch(logoutAsync()).unwrap();
  
      // Remove token from localStorage
      localStorage.removeItem("token");
  
      // Extract company name and navigate to dynamic URL
      const companyName = resultAction?.data?.companyName;
      const message = resultAction?.message; // Get the message from the response
  
      if (companyName) {
        navigate(`/labai/auth/sign-in/${companyName}`);
      } else {
        console.error("Company name not found in the response.");
        navigate("/labai/auth/sign-in");
      }
  
      // Show the toast message from the response
      if (message) {
        toast.success(message);  // Use the message from the response
      } else {
        toast.success("Logged out successfully!");  // Default message in case the response doesn't include it
      }
  
    } catch (error) {
      console.error("Error during logout:", error);
      toast.error("Failed to log out. Please try again.");
    }
  };
  

  const handleProfile =  () =>{
    setOpen(!open);
    navigate("/labai/vendor/profile")
  }

  const handleNavigate = (data) =>{
    navigate(data)
  }

  useEffect(() => {
      if(profileData)
      {
        console.log(profileData, "profileData")
        setUser(profileData)
      }
  }, [profileData])
  
  useEffect(() => {
    console.log("Profile data:", profileData);
    dispatch(getProfileAsync());
  }, [dispatch]);
  return (
    <header className="bg-[#FFFFFF] text-greem-c p-4 flex justify-between items-center">
      <div>
        {/* <h1 className="text-xl capitalize">{location.pathname.replace("/vendor","") ? location.pathname.replace("/vendor/",""):"dashboard"}</h1> */}
      </div>
      <div>
        <div className="relative">
          <button
            type="button"
            className="inline-flex items-center gap-x-1 text-sm font-semibold leading-6 text-gray-900"
            aria-expanded="false"
            onClick={handleOpenProfile}
          >
            <img src={user.avatar ? user.avatar : profile} alt=""  className="w-8 h-8 rounded-full object-cover" />
            <span>{user.name ? user.name : "Guest"}</span>
            <svg
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
              data-slot="icon"
            >
              <path
                fill-rule="evenodd"
                d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        </div>
        <div
          className={
            open
              ? "absolute w-2/2  z-10 mt-5 flex -translate-x-14 "
              : "hidden absolute w-2/2  z-10 mt-5 flex -translate-x-14"
          }
        >
          <div className=" flex-auto overflow-hidden rounded-xl bg-white text-sm leading-6 shadow-lg ring-1 ring-gray-900/5">
            <div className="p-4">
              <div className="group w-100 relative flex gap-x-6 items-center rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                <div className="mt-1  flex flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white" >
                  <svg
                    className="h-6 w-6 text-gray-600 group-hover:text-indigo-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    aria-hidden="true"
                    data-slot="icon"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
                    />
                  </svg>
                </div>
                <div onClick={handleProfile} className="">
                  <h2 className="font-semibold text-gray-900 ">
                    Profile
                    <span className="absolute inset-0"></span>
                  </h2>
                </div>
              </div>{" "}
              <div className="group w-100 relative flex gap-x-6 items-center rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                <div className="mt-1 flex flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                  <svg
                    className="h-6 w-6 text-gray-600 group-hover:text-indigo-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    aria-hidden="true"
                    data-slot="icon"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
                    />
                  </svg>
                </div>
                <div onClick={() => {handleLogout()}}>
                  <h2 className="font-semibold text-gray-900 pr-5">
                    Logout
                    <span className="absolute inset-0"></span>
                  </h2>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 divide-x divide-gray-900/5 bg-gray-50"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
