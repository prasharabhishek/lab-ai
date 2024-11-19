import React, { useEffect, useState } from "react";
import {
  TotalUserIcon,
  ViewBluetoothIcon,
  ViewCameraIcon,
  ViewFlashlightIcon,
  ViewGyroscopeIcon,
  ViewSunLightIcon,
  ViewVibrationIcon,
  celanderIcon,
  crossIcon,
  generateApiIcon,
  pricingIcon,
  screenDamageIcon,
  totalUserIcon,
  userNewSignUpIcon,
  userReportIcon,
  viewBatteryIcon,
  viewFaceIdIcon,
  viewMicIcon,
  viewSimCardIcon,
  viewTouchscreenIcon,
} from "../../assets/codSVG/AllSVG";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { Dialog, Tooltip } from "@material-tailwind/react";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import CompanyApple from "../../assets/CompanyApple.png";
import CompanyMotorola from "../../assets/CompanyMotorola.png";
import companySamSung from "../../assets/companySamSung.png";
import companyRedmi from "../../assets/companyRedmi.png";
import companyOneplue from "../../assets/companyOneplue.png";
export default function UserSubscription() {
  const [timeFrame, setTimeFrame] = useState("Daily");
  const [size, setSize] = useState(null);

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
        <h5 className="text-3xl font-semibold text-greem-c ">
          User Activity Reports{" "}
        </h5>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 mt-4 border-b pb-5 gap-4">
        <div className="px-2">
          <h5 className="text-lg md:text-xl text-greem-c pb-1">Usage Trends</h5>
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
        <div className="px-2">
          <h5 className="text-lg md:text-xl text-greem-c pb-1">
            Subscription Overview
          </h5>
          <div className=" text-white p-4 md:p-5 w-full rounded-lg">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4 md:gap-5">
                {pricingIcon}
                <div>
                  <h5 className="text-[#2C2C2C] font-medium text-xl md:text-2xl">
                    Starter
                  </h5>
                  <p className="text-[#109C73] text-sm md:text-base">
                    36 days Remaining
                  </p>
                </div>
              </div>
              <div>
                <h5 className="text-[#2C2C2C] text-end  text-3xl md:text-4xl">
                  <span className="font-bold">$20 </span>
                  <span className="text-lg md:text-base text-[#109C73]">
                    {" "}
                    per month
                  </span>
                </h5>
              </div>
            </div>
          </div>
          <div className="px-24">
            <p className=" mx-10 custom-gradient-text underline  cursor-pointer">
              Plan Upgrades
            </p>
          </div>

          <div className=" text-white p-4 md:p-5 w-full rounded-lg">
            <div className="flex flex-col md:flex-row justify-around items-center gap-4">
              <div className="flex items-center gap-4 md:gap-5">
                {TotalUserIcon}
                <div>
                  <h5 className="text-[#2C2C2C] font-medium text-base md:text-2xl">
                    Total users
                  </h5>
                  <p className="font-bold	text-[#2C2C2C] text-3xl	">30</p>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-4 md:gap-5">
                  {userNewSignUpIcon}
                  <div>
                    <h5 className="text-[#2C2C2C] font-medium text-base md:text-2xl">
                      Total users
                    </h5>
                    <p className="font-bold	text-[#2C2C2C] text-3xl	">30</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
