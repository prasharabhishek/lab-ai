import React, { useEffect, useState } from "react";
import axios from 'axios';
import { BsHourglass } from "react-icons/bs";
import {
  ActiveUserIcon,
  AppleIcon,
  DiagnosticIcon,
  TotalDiagnosticsPerformed,
  TotalUserIcon,
  ViewBluetoothIcon,
  ViewCameraIcon,
  ViewFlashlightIcon,
  ViewGyroscopeIcon,
  ViewSunLightIcon,
  ViewVibrationIcon,
  crossIcon,
  pricingIcon,
  screenDamageIcon,
  totalDevices,
  viewBatteryIcon,
  viewFaceIdIcon,
  viewMicIcon,
  viewSimCardIcon,
  viewTouchscreenIcon,
} from "../../assets/codSVG/AllSVG";

import { Tooltip } from "@material-tailwind/react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

import {
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";

import CompanyApple from "../../assets/CompanyApple.png";
import CompanyMotorola from "../../assets/CompanyMotorola.png";
import companySamSung from "../../assets/companySamSung.png";
import companyRedmi from "../../assets/companyRedmi.png";
import companyOneplue from "../../assets/companyOneplue.png";
import { NavLink, useNavigate } from "react-router-dom";
import Loader from "../../components/Loader";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserReports, fetchReportedIssue, reportDeviceIssueAsync } from "../../features/actions/auth/index.js";


const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();


  const { tableData, selectedReport } = useSelector(state => state.auth);
  const [timeFrame, setTimeFrame] = useState("Daily");
  const [size, setSize] = React.useState(null);
  const [addUser, setAddUser] = useState(false);
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone_number: '',
    device_name: '',
    report_issue: '',
    deviceId: '',
    deviceToken: '',
    role: 'user'
  });

  // console.log("alkdlskdlkasd", values);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone_number: '',
    device_name: '',
    report_issue: '',
    deviceId: '',
    deviceToken: '',
    role: 'user'
  });

  const [submit, setSubmit] = useState(false);

  useEffect(() => {
    console.log("Selected Report:", selectedReport);
  }, [selectedReport]);



  const inputHandler = (fieldName) => {
    return (e) => {
      setValues({ ...values, [fieldName]: e.target.value });
    };
  };



  const validateForm = () => {
    const newErrors = {};
    const checkEmail = /\S+@\S+\.\S+/;

    // Validate email
    if (!values.email) {
      newErrors.email = "Email is required";
    } else if (!checkEmail.test(values.email)) {
      newErrors.email = "Invalid email format";
    }

    // Validate name
    if (!values.name) {
      newErrors.name = "Name is required";
    }

    // Validate phone number
    const phoneRegex = /^\d{10}$/;

    if (!values.phone_number) {
      newErrors.phone_number = "Phone number is required";
    } else if (!phoneRegex.test(values.phone_number)) {
      newErrors.phone_number = "Invalid phone number format";
    }

    // Validate device name
    if (!values.device_name) {
      newErrors.device_name = "Device name is required";
    }

    // Validate report issue 
    if (!values.report_issue) {
      newErrors.report_issue = "Report issue is required";
    }

    // Validate device id
    if (!values.deviceId) {
      newErrors.deviceId = "Device id is required";
    }

    // Validate device token
    if (!values.deviceToken) {
      newErrors.deviceToken = "Device token is required";
    }

    return newErrors;
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setErrors(validateForm(values));
  //   setSubmit(true);
  // };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);
  
    if (Object.keys(validationErrors).length === 0) {
      setSubmit(true);
    }
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   setErrors(validateForm(values));
  //   setSubmit(true);
  //   const payload = {
  //     name: values.name,
  //     email: values.email,
  //     phone_number: values.phoneNumber,
  //     device_name: values.device_name,
  //     report_issue: values.report_issue,
  //     deviceId: values.deviceId,
  //     deviceToken: values.deviceToken,
  //     role: "user"
  //   };
  //   dispatch(reportDeviceIssueAsync(payload));
  // };

  useEffect(() => {
    if (submit) {
      const payload = {
        name: values.name,
        email: values.email,
        phone_number: values.phone_number,
        device_name: values.device_name,
        report_issue: values.report_issue,
        deviceId: values.deviceId,
        deviceToken: values.deviceToken,
        role: "user",
      };
  
      dispatch(reportDeviceIssueAsync(payload))
        .unwrap()
        .then(() => {
          console.log("User added successfully!");
          resetForm();
          handleOpenModel(); // Close the modal
          dispatch(fetchUserReports()); // Fetch updated data
        })
        .catch((error) => {
          console.error("Error adding user:", error.message);
        });
  
      setSubmit(false);
    }
  }, [submit, dispatch]);



  // useEffect(() => {
  //   if (submit) {
  //     console.log(errors, "errors");
  //     if (Object.keys(errors).length == 0) {
  //       dispatch(reportDeviceIssueAsync(values));
  //     }
  //     setSubmit(false);
  //   }
  // }, [submit]);


  useEffect(() => {
    dispatch(fetchUserReports());
  }, [dispatch]);


  const handleOpen = (size, user) => {
    if (size) {
      setSize(size);
      if (user) {
        const payload = { id: user.id };
        dispatch(fetchReportedIssue(payload));
      }
    } else {
      setSize(null); // Close the modal
    }
  }



  // const handleOpen = (value) => setSize(value);

  const data = [
    { name: "MON", uv: 2000 },
    { name: "TUE", uv: 1000 },
    { name: "WED", uv: 1150 },
    { name: "THU", uv: 2000 },
    { name: "FRI", uv: 1500 },
    { name: "SAT", uv: 3000 },
    { name: "SUN", uv: 2000 },
  ];

  const resetForm = () => {
    setValues({
      name: "",
      email: "",
      phone_number: "",
      device_name: "",
      report_issue: "",
      deviceId: "",
      deviceToken: "",
    });
  };

  const handleOpenModel = () => {
    setAddUser(!addUser);
    if (!addUser) {
      setValues({
        name: "",
        email: "",
        phone_number: "",
        device_name: "",
        report_issue: "",
        deviceId: "",
        deviceToken: "",
        role: "user",
      });
      setErrors({});
    }
  };

  
  return (
    <div className="bg-white rounded-md p-2 testcall">
      {/* <Loader /> */}
      <div className="flex items-center gap-5 border-b pb-3 mx-2">
        <div className="bg-[#F2FFFB] py-4 rounded-full w-[4rem] flex justify-center">
          {screenDamageIcon}
        </div>
        <h5 className="text-3xl font-semibold text-greem-c ">Screen Damage</h5>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 mt-4 border-b pb-5 gap-4">
        <div className="px-2">
          <h5 className="text-lg md:text-xl text-greem-c pb-1">
            Subscription Plan Management
          </h5>
          <div className="bg-greem-c text-white p-4 md:p-5 w-full rounded-lg">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4 md:gap-5">
                {pricingIcon}
                <div>
                  <h5 className="text-white font-medium text-xl md:text-2xl">
                    Starter
                  </h5>
                  <p className="text-[#109C73] text-sm md:text-base">
                    36 days Remaining
                  </p>
                </div>
              </div>
              <div>
                <h5 className="text-white font-bold text-3xl md:text-4xl">
                  $20{" "}
                  <span className="text-lg md:text-base text-[#109C73]">
                    {" "}
                    per month
                  </span>
                </h5>
              </div>
            </div>
            <button className="custom-gradient-background font-medium text-white px-4 md:px-6 py-2 rounded-lg mt-4 md:mt-6 group-hover:bg-white group-hover:text-white">
              Upgrade Subscription
            </button>
          </div>
        </div>
        <div className="px-2">
          <h5 className="text-lg md:text-xl text-greem-c pb-1">
            AI Model Performance
          </h5>
          <div className="bg-[#DFEAE6] text-greem-c p-4 md:p-5 w-full rounded-lg grid grid-cols-1 md:grid-cols-1 xl:grid-cols-2 gap-4">
            <div className="bg-white rounded-md shadow-md p-3">
              <h5 className="text-black font-medium text-md mt-2 ms-2">
                Accuracy
              </h5>
              <div className="flex flex-col md:flex-row justify-around items-center">
                <div className="text-center md:text-left">
                  <h5 className="font-bold text-xl text-[#109C73]">10+</h5>
                  <p>Complete</p>
                </div>
                <div>
                  <LineChart
                    width={150}
                    height={100}
                    data={data}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                  >
                    <Line
                      type="monotone"
                      dataKey="uv"
                      stroke="#109C73"
                      strokeWidth={1}
                      dot={{ r: 0 }}
                    />
                  </LineChart>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-md shadow-md p-3">
              <h5 className="text-black font-medium text-md mt-2 ms-2">
                False Positives/ Negatives
              </h5>
              <div className="flex flex-col md:flex-row justify-around items-center">
                <div className="text-center md:text-left">
                  <h5 className="font-bold text-xl text-[#109C73]">10+</h5>
                  <p>Complete</p>
                </div>
                <div>
                  <LineChart
                    width={150}
                    height={100}
                    data={data}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                  >
                    <Line
                      type="monotone"
                      dataKey="uv"
                      stroke="#109C73"
                      strokeWidth={1}
                      dot={{ r: 0 }}
                    />
                  </LineChart>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4 border-b pb-5">
        <div className="ps-2">
          <div className="flex justify-between items-center mb-4">
            <h5 className="text-greem-c font-semibold text-xl mb-3">
              API Performance
            </h5>
            <select
              className="border bg-transparent p-1 rounded-full"
              value={timeFrame}
              onChange={(e) => setTimeFrame(e.target.value)}
            >
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
          </div>
          <div className="w-full">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={data}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  contentStyle={{ backgroundColor: "#109C73", color: "white" }}
                  labelStyle={{ color: "white" }}
                />
                <Line
                  type="monotone"
                  dataKey="uv"
                  stroke="#109C73"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="ps-2">
          <div className="flex justify-between items-center mb-4">
            <h5 className="text-greem-c font-semibold text-xl mb-3">
              API Performance
            </h5>
            <select
              className="border bg-transparent p-1 rounded-full"
              value={timeFrame}
              onChange={(e) => setTimeFrame(e.target.value)}
            >
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
          </div>
          <div className="w-full">
            <ResponsiveContainer width="100%" height={300}>
              {" "}
              {/* Use ResponsiveContainer */}
              <LineChart
                data={data}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  contentStyle={{ backgroundColor: "#109C73", color: "white" }}
                  labelStyle={{ color: "white" }}
                />
                <Line
                  type="monotone"
                  dataKey="uv"
                  stroke="#109C73"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="ps-2 mt-2">
        <h5 className="text-xl text-greem-c pb-1">Summary Metrics</h5>
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4 border-b pb-5">
          <div className="ps-2 mr-3 border rounded-lg">
            <div className="bg-white py-6 w-full rounded-lg">
              <div className="flex justify-between items-center px-5">
                <div className="flex items-center gap-3">
                  {TotalDiagnosticsPerformed}
                  <div>
                    <h5 className="text-[#2C2C2C] font-medium text-md">
                      Total diagnostics performed
                    </h5>
                  </div>
                </div>
                <div>
                  <h5 className="text-black font-bold text-4xl">30</h5>
                </div>
              </div>
            </div>
          </div>

          <div className="ps-2 mr-3 border rounded-lg">
            <div className="bg-white py-6 w-full rounded-lg">
              <div className="flex justify-between items-center px-5">
                <div className="flex items-center gap-3">
                  {TotalUserIcon}
                  <div>
                    <h5 className="text-[#2C2C2C] font-medium text-md">
                      Total users
                    </h5>
                  </div>
                </div>
                <div>
                  <h5 className="text-black font-bold text-4xl">30</h5>
                </div>
              </div>
            </div>
          </div>

          <div className="ps-2 mr-3 border rounded-lg">
            <div className="bg-white py-6 w-full rounded-lg">
              <div className="flex justify-between items-center px-5">
                <div className="flex items-center gap-3">
                  {ActiveUserIcon}
                  <div>
                    <h5 className="text-[#2C2C2C] font-medium text-md">
                      Active Users
                    </h5>
                  </div>
                </div>
                <div>
                  <h5 className="text-black font-bold text-4xl">30</h5>
                </div>
              </div>
            </div>
          </div>

          <div className="ps-2 mr-3 border rounded-lg">
            <div className="bg-white py-6 w-full rounded-lg">
              <div className="flex justify-between items-center px-5">
                <div className="flex items-center gap-3">
                  {totalDevices}
                  <div>
                    <h5 className="text-[#2C2C2C] font-medium text-md">
                      Total devices diagnosed
                    </h5>
                  </div>
                </div>
                <div>
                  <h5 className="text-black font-bold text-4xl">30</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ps-2 mt-2">
        <h5 className="text-xl text-greem-c pb-1">Device Breakdown</h5>
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-3 xl:grid-cols-5 mt-4 border-b pb-5  ">
          <div className="ps-2 mr-3 border-r-2">
            <div className=" text-white py-6 w-full rounded-lg">
              <div className="flex justify-between items-center px-2">
                <div className="flex items-center gap-5">
                  <img src={CompanyApple} alt="" />
                </div>
                <div>
                  <h5 className="text-black font-bold text-4xl">75%</h5>
                </div>
              </div>
            </div>
          </div>

          <div className="ps-2 mr-3 border-r-2">
            <div className=" text-white py-6 w-full rounded-lg">
              <div className="flex justify-between items-center px-1">
                <div className="flex items-center gap-3">
                  <img src={companyOneplue} alt="" />
                </div>
                <div>
                  <h5 className="text-black font-bold text-4xl">75%</h5>
                </div>
              </div>
            </div>
          </div>

          <div className="ps-2 mr-3 border-r-2">
            <div className=" text-white py-6 w-full rounded-lg">
              <div className="flex justify-between items-center px-2">
                <div className="flex items-center gap-5">
                  <img src={CompanyMotorola} alt="" />
                </div>
                <div>
                  <h5 className="text-black font-bold text-4xl">75%</h5>
                </div>
              </div>
            </div>
          </div>

          <div className="ps-2 mr-3 border-r-2">
            <div className=" text-white py-6 w-full rounded-lg">
              <div className="flex justify-between items-center px-2">
                <div className="flex items-center gap-5">
                  <img src={companySamSung} alt="" />
                </div>
                <div>
                  <h5 className="text-black font-bold text-4xl">75%</h5>
                </div>
              </div>
            </div>
          </div>

          <div className="ps-2 mr-3 border-r-2">
            <div className=" text-white py-6 w-full rounded-lg">
              <div className="flex justify-between items-center px-2">
                <div className="flex items-center gap-5">
                  <img src={companyRedmi} alt="" />
                </div>
                <div>
                  <h5 className="text-black font-bold text-4xl">75%</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-5 border-b px-10 pb-3 mx-2 my-2">
        <div className="flex items-center">
          {" "}
          <div className="bg-[#F2FFFB] py-4 rounded-full w-[4rem] flex justify-center">
            {DiagnosticIcon}
          </div>
          <h5 className="text-3xl mr-4 font-semibold text-greem-c ">
            Diagnostic App
          </h5>
        </div>
        <div>
          {" "}
          <button
            onClick={handleOpenModel}
            className="paymentFormBtn custom-gradient-background font-bold text-white px-6 py-4 rounded-lg mt-4"
          >
            Add new user
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 mt-4 border-b pb-5  ">
        <div className="ps-2">
          <h5 className="text-xl text-greem-c pb-1">User Activity Log</h5>
        </div>
        <div>
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr className="bg-[#DFEAE6] text-left">
                <th className="px-4 py-6">Sr. No</th>
                <th className="px-4 py-6">Name</th>
                <th className="px-4 py-6">Email</th>
                <th className="px-4 py-6">Phone Number</th>
                <th className="px-4 py-6">Device Name</th>
                <th className="px-4 py-6">Report Issue</th>
                <th className="px-4 py-6">Action</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((user, index) => (
                <tr key={user.id} className="border-b">
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{user.name}</td>
                  <td className="px-4 py-2">{user.email}</td>
                  <td className="px-4 py-2">{user.phone_number}</td>
                  <td className="px-4 py-2 flex items-center">
                    {user.device_name}
                  </td>
                  <td className="px-4 py-2">{user.report_issue}</td>
                  <td>
                    <span
                      className="custom-gradient-text underline ml-2 cursor-pointer"
                      onClick={() => handleOpen("lg", user)}
                    >
                      view report
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        <Dialog
          open={
            size === "xs" ||
            size === "sm" ||
            size === "md" ||
            size === "lg" ||
            size === "xl" ||
            size === "xxl"
          }
          size={size || "md"}
          handler={() => setSize(null)}
        >

          {selectedReport && (
            <div className="p-5">
              <div className="flex justify-between border-b-2 border-[#E5E5EF]">
                <h5 className="text-greem-c text-2xl font-bold mb-2">View Report</h5>
                <span className="cursor-pointer"
                  onClick={() => setSize(null)}
                >
                  {crossIcon}
                </span>
              </div>

              <div className="grid grid-cols-4 text-left mt-2 border-b-2">
                <div className="mb-4">
                  <h5 className="text-[#2C2C2C] font-light text-sm mb-1">Name</h5>
                  <p className="text-[#2C2C2C] font-medium text-base">{selectedReport.userDetails.name}</p>
                </div>
                <div className="mb-4">
                  <h5 className="text-[#2C2C2C] font-light text-sm mb-1">Email</h5>
                  <p className="text-[#2C2C2C] font-medium text-base">{selectedReport.userDetails.email}</p>
                </div>
                <div className="mb-4">
                  <h5 className="text-[#2C2C2C] font-light text-sm mb-1">Phone Number</h5>
                  <p className="text-[#2C2C2C] font-medium text-base">{selectedReport.userDetails.phone_number}</p>
                </div>
                <div className="mb-4">
                  <h5 className="text-[#2C2C2C] font-light text-sm mb-1">Device Name</h5>
                  <p className="text-[#2C2C2C] font-medium text-base">{selectedReport.userDetails.device_name}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 divide-y divide-[#E5E5EF]">
                {selectedReport?.deviceData &&
                  Object.entries(selectedReport.deviceData).map(([key, value], index) => {
                    // Skip certain keys
                    if (key === "created_at" || key === "user_id" || key === "id" || key === "deviceName") {
                      return null;
                    }

                    return (
                      <div key={index} className="flex items-center justify-between p-4 m-1">
                        {/* Key Display */}
                        <div className="flex items-center pr-2">
                          <span className="text-base text-[#2C2C2C] font-normal">
                            {key.replace(/_/g, " ")}
                          </span>
                        </div>

                        {/* Value and Icon Display */}
                        <div className="flex items-center">
                          <span className="mx-1">
                            {/* Green Tick */}
                            <svg
                              width="18"
                              height="19"
                              viewBox="0 0 18 19"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M9 1C13.9697 1 18 5.03031 18 10C18 14.9697 13.9697 19 9 19C4.03031 19 0 14.9697 0 10C0 5.03031 4.03031 1 9 1ZM7.13104 12.9233L4.92762 10.718C4.55223 10.3424 4.55215 9.7299 4.92762 9.35437C5.30316 8.9789 5.91839 8.98126 6.2912 9.35437L7.8446 10.909L11.7089 7.04465C12.0845 6.66911 12.6971 6.66911 13.0725 7.04465C13.4481 7.42012 13.4475 8.03323 13.0725 8.40824L8.5253 12.9555C8.15029 13.3305 7.53717 13.331 7.16171 12.9555C7.15116 12.9449 7.14098 12.9342 7.13104 12.9233Z"
                                fill={value === "1" ? "#00BA00" : "#554A4A33"}
                              />
                            </svg>
                          </span>
                          <span className="mx-1">
                            {/* Red Cross */}
                            <svg
                              width="18"
                              height="19"
                              viewBox="0 0 18 19"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M9 1C4.0372 1 0 5.0372 0 10C0 14.9628 4.0372 19 9 19C13.9628 19 18 14.9628 18 10C18 5.0372 13.9628 1 9 1Z"
                                fill={value === "0" ? "#F44336" : "#554A4A33"}
                              />
                              <path
                                d="M12.7822 12.732C13.0726 13.0225 13.0726 13.4919 12.7822 13.7824C12.6374 13.9272 12.4473 14 12.257 14C12.0669 14 11.8767 13.9272 11.7319 13.7824L9.5 11.5503L7.2681 13.7824C7.12326 13.9272 6.93313 14 6.743 14C6.55274 14 6.36261 13.9272 6.21777 13.7824C5.92741 13.4919 5.92741 13.0225 6.21777 12.732L8.44981 10.5001L6.21777 8.26813C5.92741 7.97763 5.92741 7.50828 6.21777 7.21778C6.50827 6.92741 6.9776 6.92741 7.2681 7.21778L9.5 9.44987L11.7319 7.21778C12.0224 6.92741 12.4917 6.92741 12.7822 7.21778C13.0726 7.50828 13.0726 7.97763 12.7822 8.26813L10.5502 10.5001L12.7822 12.732Z"
                                fill="#FAFAFA"
                              />
                            </svg>
                          </span>
                          {value !== "0" && value !== "1" && (
                            <span className="text-red-500 font-semibold"><BsHourglass /></span>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>

            </div>
          )}
        </Dialog>

      </div>

      <Dialog open={addUser} size="lg" handler={handleOpenModel}>
        <div className="p-10">
          <div className="flex justify-between border-b-2 border-[#E5E5EF]">
            <h5 className="text-greem-c text-[26px] font-semibold mb-2">
              {" "}
              Add new user
            </h5>
            <span className="cursor-pointer	" onClick={() => handleOpenModel()}>
              {crossIcon}
            </span>
          </div>
          <form className="mt-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <label
                for="Name"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="text"
                  id="Name"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 h-[4rem] w-full "
                  placeholder="John"
                  value={values.name}
                  error={errors.name}
                  onChange={inputHandler("name")}
                />
                {errors.name ? (
                  <span className="error">{errors.name}</span>
                ) : null}
                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Name
                </span>
              </label>
              <label
                for="Email"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="text"
                  id="Email"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 h-[4rem] w-full "
                  placeholder="yourname@domain.com"
                  value={values.email}
                  error={errors.email}
                  onChange={inputHandler("email")}
                />
                {errors.email ? (
                  <span className="error">{errors.email}</span>
                ) : null}
                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Email
                </span>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <label
                for="Phone Number"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="text"
                  id="Phone Number"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 h-[4rem] w-full "
                  placeholder="+1 123 4567 7890"
                  value={values.phone_number}
                  error={errors.phone_number}
                  onChange={inputHandler("phone_number")}
                />
                {errors.phone_number ? (
                  <span className="error">{errors.phone_number}</span>
                ) : null}
                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Phone Number
                </span>
              </label>
              <label
                for="Device Name"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="text"
                  id="Device Name"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 h-[4rem] w-full "
                  placeholder="Oneplus"
                  value={values.device_name}
                  error={errors.device_name}
                  onChange={inputHandler("device_name")}
                />
                {errors.device_name ? (
                  <span className="error">{errors.device_name}</span>
                ) : null}
                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Device Name
                </span>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <label
                for="Report Issue"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="text"
                  id="Report Issue"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 h-[4rem] w-full "
                  placeholder="Screen Damage"
                  value={values.report_issue}
                  error={errors.report_issue}
                  onChange={inputHandler("report_issue")}
                />
                {errors.report_issue ? (
                  <span className="error">{errors.report_issue}</span>
                ) : null}
                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Report Issue
                </span>
              </label>
              <label
                for="Device Id"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="text"
                  id="Device Id"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 h-[4rem] w-full "
                  placeholder="123 MQ456 7958  569"
                  value={values.deviceId}
                  error={errors.deviceId}
                  onChange={inputHandler("deviceId")}
                />
                {errors.deviceId ? (
                  <span className="error">{errors.deviceId}</span>
                ) : null}
                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Device Id
                </span>
              </label>

              <label
                for="Device Token"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="text"
                  id="Device Token"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 h-[4rem] w-full "
                  placeholder="123 MQ456 7958  569"
                  value={values.deviceToken}
                  error={errors.deviceToken}
                  onChange={inputHandler("deviceToken")}
                />
                {errors.deviceToken ? (
                  <span className="error">{errors.deviceToken}</span>
                ) : null}
                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Device Token
                </span>
              </label>



            </div>

            <div className="flex justify-end">
              <button
                onClick={handleSubmit}
                className="paymentFormBtn custom-gradient-background font-bold text-white px-6 py-4 rounded-lg mt-4"
              >
                Add
              </button>
            </div>
          </form>
        </div>
      </Dialog>
    </div>
  );
}

export default Dashboard;
