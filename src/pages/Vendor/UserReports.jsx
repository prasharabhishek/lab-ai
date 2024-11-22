import React, { useEffect, useState } from "react";
import {
    ViewBluetoothIcon,
    ViewCameraIcon,
  ViewFlashlightIcon,
  ViewGyroscopeIcon,
  ViewSunLightIcon,
  ViewVibrationIcon,
  celanderIcon,
  crossIcon,
  generateApiIcon,
  screenDamageIcon,
  userReportIcon,
  viewBatteryIcon,
  viewFaceIdIcon,
  viewMicIcon,
  viewSimCardIcon,
  viewTouchscreenIcon,
} from "../../assets/codSVG/AllSVG";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Dialog, Tooltip } from "@material-tailwind/react";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import CompanyApple from "../../assets/CompanyApple.png";
import CompanyMotorola from "../../assets/CompanyMotorola.png";
import companySamSung from "../../assets/companySamSung.png";
import companyRedmi from "../../assets/companyRedmi.png";
import companyOneplue from "../../assets/companyOneplue.png";
export default function UserReports() {
  const [timeFrame, setTimeFrame] = useState("Daily");
  const [size, setSize] = React.useState(null);


  const handleOpen = (value) => setSize(value);

  const data = [
    { name: "MON", uv: 2000 },
    { name: "TUE", uv: 1000 },
    { name: "WED", uv: 1150 },
    { name: "THU", uv: 2000 },
    { name: "FRI", uv: 1500 },
    { name: "SAT", uv: 3000 },
    { name: "SUN", uv: 2000 },
  ];
  useEffect(() => {
    // Initialize flatpickr on the input element
    flatpickr("#datepicker-autohide", {
      allowInput: true,
      dateFormat: "Y-m-d",
    });
  }, []);

  const tableData = [
    {
      id: "01",
      name: "Nancy Martino",
      email: "martino@yourdomain.com",
      phone: "+01 123 4567 890",
      device: "ONEPLUS",
      issues: ["Screen Damage", "Battery Issues"],
    },
    {
      id: "02",
      name: "Nancy Martino",
      email: "martino@yourdomain.com",
      phone: "+01 123 4567 890",
      device: "ONEPLUS",
      issues: ["Screen Damage", "Battery Issues"],
    },
    {
      id: "03",
      name: "Nancy Martino",
      email: "martino@yourdomain.com",
      phone: "+01 123 4567 890",
      device: "ONEPLUS",
      issues: ["Screen Damage", "Battery Issues"],
    },
  ];

  const features = [
    { icon: viewMicIcon, title: "Microphone & Speakers", status: true },
    { icon: ViewCameraIcon, title: "Cameras (front and rear)", status: true },
    {
      icon: ViewSunLightIcon,
      title: "Display Brightness & Dead Pixels",
      status: true,
    },
    {
      icon: ViewGyroscopeIcon,
      title: "Gyroscope, Compass, & Accelerometer",
      status: false,
    },
    { icon: ViewBluetoothIcon, title: "Bluetooth & Wi-Fi", status: false },
    {
      icon: ViewFlashlightIcon,
      title: "Flashlight & Light Sensors",
      status: false,
    },
    {
      icon: viewBatteryIcon,
      title: "Battery Health & Charge Cycles",
      status: true,
    },
    {
      icon: viewTouchscreenIcon,
      title: "Touchscreen, 3D Touch & Buttons",
      status: true,
    },
    {
      icon: viewFaceIdIcon,
      title: "Face ID & Fingerprint Sensors",
      status: false,
    },
    {
      icon: viewSimCardIcon,
      title: "SIM Card Detection & Phone Call Functionality",
      status: "X",
    },
    {
      icon: ViewVibrationIcon,
      title: "Vibration & Headphone Jack",
      status: "X",
    },
  ];
  return (
    <div className="bg-white rounded-md p-2">
      <div className="flex items-center gap-5 border-b pb-3 mx-2">
        <div className="bg-[#F2FFFB] py-4 rounded-full w-[4rem] flex justify-center">
          {userReportIcon}
        </div>
        <h5 className="text-3xl font-semibold text-greem-c ">User Activity Reports </h5>
      </div>

      <div className="grid grid-cols-2 mt-4 border-b pb-5  ">
        <div className="ps-2">
          <h5 className="text-xl text-greem-c pb-1">Total User</h5>
          <div className="bg-[#DFEAE6] text-greem-c p-5 w-full rounded-lg grid grid-cols-2 gap-5">
            <div className="bg-white rounded-md shadow-md p-3">
              <h5 className="text-black font-medium text-md mt-2 ms-2">
                Accuracy
              </h5>
              <div className="flex justify-around items-center">
                <div>
                  <h5 className="font-bold text-xl text-[#109C73]">10+</h5>
                  <p>Complete</p>
                </div>
                <div>
                  <LineChart
                    width={200}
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
              API Conventions
              </h5>
              <div className="flex justify-around items-center">
                <div>
                  <h5 className="font-bold text-xl text-[#109C73]">10+</h5>
                  <p>Complete</p>
                </div>
                <div>
                  <LineChart
                    width={200}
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

      <div className="flex items-center justify-between gap-5 border-b pb-3 mx-2 my-4">
        <div className="flex items-center">
          <div className="bg-[#F2FFFB] py-4 rounded-full w-[4rem] flex justify-center">
            {generateApiIcon}
          </div>
          <h5 className="text-3xl font-semibold text-greem-c px-2">
            Generate API
          </h5>
        </div>
        <div className="flex items-center justify-around">
          <h5 className="mx-5 text-[#2C2C2C] text-base	font-medium	">
            {" "}
            Custom Filter
          </h5>
          <div class="relative max-w-sm mx-4">
            <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              {celanderIcon}
            </div>
            <input
              id="datepicker-autohide"
              datepicker
              datepicker-autohide
              type="text"
              class="bg-gray-50 border border-gray-300 text-sm rounded-lg block w-full ps-10 p-3.5 "
              placeholder="Select date"
            />
          </div>

          <div class="relative max-w-sm mx-4">
            <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              {celanderIcon}
            </div>
            <input
              id="datepicker-autohide"
              datepicker
              datepicker-autohide
              type="text"
              class="bg-gray-50 border border-gray-300 text-sm rounded-lg block w-full ps-10 p-3.5 "
              placeholder="Select date"
            />
          </div>
          <form class="max-w-md mx-auto">
            <label
              for="default-search"
              class="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
            >
              Search
            </label>
            <div class="relative">
              <div class="text-white absolute end-2.5 bottom-2.5 font-medium rounded-lg text-sm px-4 py-2">
                <svg
                  class="w-4 h-4 text-gray-500 dark:text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                  />
                </svg>
              </div>
              <input
                type="search"
                id="default-search"
                class="block w-full p-4 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="Find Api"
                required
              />
        
            </div>
          </form>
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
                <tr key={index} className="border-b">
                  <td className="px-4 py-2">{user.id}</td>
                  <td className="px-4 py-2">{user.name}</td>
                  <td className="px-4 py-2">{user.email}</td>
                  <td className="px-4 py-2">{user.phone}</td>
                  <td className="px-4 py-2 flex items-center">
                    <img
                      src={companyOneplue}
                      alt="OnePlus"
                      className="h-6 mr-2"
                    />
                    {user.device}
                  </td>
                  <td className="px-4 py-2">
                    <ul>
                      {user.issues.map((issue, i) => (
                        <li key={i}>-{issue}</li>
                      ))}
                    </ul>
                  </td>
                  <td>
                    <span
                      className="custom-gradient-text underline ml-2 cursor-pointer "
                      onClick={() => handleOpen("lg")}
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
         // handler={handleOpen}
        >
          <div className="p-5">
            <div className="flex justify-between border-b-2 border-[#E5E5EF]">
              <h5 className="text-greem-c text-2xl font-bold mb-2">
                {" "}
                View Report
              </h5>
              <span className="cursor-pointer	" onClick={() => handleOpen(null)}>
                {crossIcon}
              </span>
            </div>
            <div className="grid grid-cols-4 text-left mt-2  border-b-2">
              <div className="mb-4">
                <h5 className="text-[#2C2C2C] font-light text-sm mb-1">Name</h5>
                <p className="text-[#2C2C2C] font-medium	 text-base	">
                  Nancy Martino
                </p>
              </div>
              <div className="mb-4">
                <h5 className="text-[#2C2C2C] font-light  text-sm mb-1">
                  Email
                </h5>
                <p className="text-[#2C2C2C] text-base font-medium">
                  martino@yourdomain.com
                </p>
              </div>
              <div className="mb-4">
                <h5 className="text-[#2C2C2C] font-light  text-sm mb-1">
                  Phone Number
                </h5>
                <p className="text-[#2C2C2C] text-base font-medium">
                  +01 123 4567 890
                </p>
              </div>{" "}
              <div className="mb-4">
                <h5 className="text-[#2C2C2C] font-light  text-sm mb-1">
                  Device Name
                </h5>
                <p className="text-[#2C2C2C] text-base font-medium">
                  <img src={companyOneplue} alt="" />
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 divide-y divide-[#E5E5EF]">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-center justify-between p-4 m-1 "
                >
                  <div className="flex items-center pr-2">
                    <span className="text-xl mr-2">{feature.icon}</span>
                    <span className="text-base text-[#2C2C2C] font-normal">
                      {feature.title}
                    </span>
                  </div>
                  <div className="flex items-center ">
                    <span className="mx-1">
                      <svg
                        width="18"
                        height="19"
                        viewBox="0 0 18 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M9 1C13.9697 1 18 5.03031 18 10C18 14.9697 13.9697 19 9 19C4.03031 19 0 14.9697 0 10C0 5.03031 4.03031 1 9 1ZM7.13104 12.9233L4.92762 10.718C4.55223 10.3424 4.55215 9.7299 4.92762 9.35437C5.30316 8.9789 5.91839 8.98126 6.2912 9.35437L7.8446 10.909L11.7089 7.04465C12.0845 6.66911 12.6971 6.66911 13.0725 7.04465C13.4481 7.42012 13.4475 8.03323 13.0725 8.40824L8.5253 12.9555C8.15029 13.3305 7.53717 13.331 7.16171 12.9555C7.15116 12.9449 7.14098 12.9342 7.13104 12.9233Z"
                          fill={feature.status ? "#00BA00" : "#554A4A33"}
                        />
                      </svg>
                    </span>
                    <span>
                      <svg
                        width="18"
                        height="19"
                        viewBox="0 0 18 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M9 1C4.0372 1 0 5.0372 0 10C0 14.9628 4.0372 19 9 19C13.9628 19 18 14.9628 18 10C18 5.0372 13.9628 1 9 1Z"
                          fill={!feature.status ? "#F44336" : "#554A4A33"}
                        />
                        <path
                          d="M12.7822 12.732C13.0726 13.0225 13.0726 13.4919 12.7822 13.7824C12.6374 13.9272 12.4473 14 12.257 14C12.0669 14 11.8767 13.9272 11.7319 13.7824L9.5 11.5503L7.2681 13.7824C7.12326 13.9272 6.93313 14 6.743 14C6.55274 14 6.36261 13.9272 6.21777 13.7824C5.92741 13.4919 5.92741 13.0225 6.21777 12.732L8.44981 10.5001L6.21777 8.26813C5.92741 7.97763 5.92741 7.50828 6.21777 7.21778C6.50827 6.92741 6.9776 6.92741 7.2681 7.21778L9.5 9.44987L11.7319 7.21778C12.0224 6.92741 12.4917 6.92741 12.7822 7.21778C13.0726 7.50828 13.0726 7.97763 12.7822 8.26813L10.5502 10.5001L12.7822 12.732Z"
                          fill="#FAFAFA"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Dialog>
      </div>
    </div>
  );
}
