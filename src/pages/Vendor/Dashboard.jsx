import React, { useEffect, useState } from "react";
import axios from "axios";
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
import OtherIcon from "../../assets/OtherIcon.png";
import OtherImg from "../../assets/OtherImg.png";
import { NavLink, useNavigate } from "react-router-dom";
import Loader from "../../components/Loader";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUserReports,
  fetchReportedIssue,
  reportDeviceIssueAsync,
  getPaymentDetailsAsync,
} from "../../features/actions/auth/index.js";


import { getVendorHistoryAsync, deviceBreakdownAsync, fetchUserAnalyticsAsync } from "../../features/actions/vendor/index.js";

import moment from "moment/moment.js";
import { clearloginState } from "../../features/reducers/auth/index.js";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    tableData,
    selectedReport,
    authLoading,
    paymentDetails,
  } = useSelector((state) => state.auth);


  const { vendorHistory, deviceBreakdown, userAnalyticsData } = useSelector((state) => state.vendor);


  console.log(vendorHistory, "chartData is here");

  const [timeFrame, setTimeFrame] = useState("Daily");
  const [size, setSize] = React.useState(null);
  const [payementDetail, setpayementDetail] = useState({});

  const [chartData, setChartData] = useState([]);


  const [breakDownData, setBreakDownData] = useState({});


  console.log(breakDownData, "breakDownData is heree");


  const [userAnalytics, setUserAnalytics] = useState({});

  console.log(userAnalytics, "userAnalytics is here");


  useEffect(() => {
    if (vendorHistory && vendorHistory.length > 0) {
      // Create a copy of the array to avoid mutating the original data
      const sortedData = [...vendorHistory].sort((a, b) => new Date(a.date) - new Date(b.date));
      const transformedData = sortedData.map((item) => ({
        name: moment(item.date).format("YYYY-MM-DD"),
        uv: item.total_used_keys,
      }));
      setChartData(transformedData);
    }
  }, [vendorHistory]);


  useEffect(() => {
    dispatch(getVendorHistoryAsync());
  }, [dispatch]);


  useEffect(() => {
    dispatch(deviceBreakdownAsync());
  }, [dispatch]);



  useEffect(() => {

    setBreakDownData(deviceBreakdown);

  }, [deviceBreakdown]);



  useEffect(() => {
    dispatch(fetchUserAnalyticsAsync());
  }, [dispatch]);


  useEffect(() => {
    if (userAnalyticsData) {
      // Adjust accuracy and false_positives_negatives
      const adjustedData = {
        ...userAnalyticsData,
        accuracy:
          userAnalyticsData.accuracy > 1
            ? `${userAnalyticsData.accuracy - 1}+`
            : userAnalyticsData.accuracy,
        false_positives_negatives:
          userAnalyticsData.false_positives_negatives > 1
            ? `${userAnalyticsData.false_positives_negatives - 1}+`
            : userAnalyticsData.false_positives_negatives,
      };

      console.log("Adjusted Data:", adjustedData);

      // Setting the adjusted data to state
      setUserAnalytics(adjustedData); // Use adjustedData here, not userAnalyticsData
    }
  }, [userAnalyticsData]);



  useEffect(() => {
    dispatch(fetchUserReports());
    dispatch(clearloginState())
  }, [dispatch]);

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
    let config = {
      headers: {
        'ngrok-skip-browser-warning': 'true',
        'Content-Type': 'application/json',
        'token': localStorage.getItem("token"),
      },
    };
    dispatch(getPaymentDetailsAsync(config));
  }, []);

  useEffect(() => {
    if (paymentDetails.statusCode == 200) {
      setpayementDetail(paymentDetails.data);

    }
  }, [paymentDetails]);
  return (
    <div className="bg-white rounded-md p-2 testcall">
      {authLoading ? <Loader /> : ""}
      <div className="flex items-center gap-5 border-b pb-3 mx-2">
        <div className="bg-[#F2FFFB] py-4 rounded-full w-[4rem] flex justify-center">
          {screenDamageIcon}
        </div>
        <h5 className="text-3xl font-semibold text-greem-c ">Screen Damage</h5>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 mt-4 border-b pb-5 gap-4">
        {/* <div className="px-2">
          <h5 className="text-lg md:text-xl text-greem-c pb-1">
            Subscription Plan Management
          </h5>
          <div className="bg-greem-c text-white p-4 md:p-5 w-full rounded-lg">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4 md:gap-5">
                {pricingIcon}
                <div>
                  <h5 className="text-white font-medium text-xl md:text-2xl">
                    {payementDetail?.plan ? payementDetail?.plan : "Starter Plan  "}
                  </h5>
                  <p className="text-[#109C73] text-sm md:text-base">
                    {moment(paymentDetails?.data?.expiration_date).diff(
                      moment(),
                      "days"
                    ) ? moment(paymentDetails?.data?.expiration_date).diff(
                      moment(),
                      "days"
                    ) : 36}{" "}
                    days Remaining
                  </p>
                </div>
              </div>
              <div>
                <h5 className="text-white font-bold text-3xl md:text-4xl">
                  ${payementDetail?.amount ? payementDetail?.amount : 9}{" "}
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
        </div> */}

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
                    {payementDetail?.plan ? payementDetail?.plan : "Starter Plan"}
                  </h5>
                  <p className="text-[#109C73] text-sm md:text-base">
                    {moment(paymentDetails?.data?.expiration_date).diff(
                      moment(),
                      "days"
                    )
                      ? moment(paymentDetails?.data?.expiration_date).diff(moment(), "days")
                      : 36}{" "}
                    days Remaining
                  </p>
                </div>
              </div>
              <div>
                <h5 className="text-white font-bold text-3xl md:text-4xl">
                  ${payementDetail?.amount ? payementDetail?.amount : 9}{" "}
                  <span className="text-lg md:text-base text-[#109C73]">
                    per month
                  </span>
                </h5>
              </div>
            </div>
            {/* Render the Upgrade Subscription button only if the plan is NOT Enterprise Plan */}
            {payementDetail?.plan !== "Enterprise Plan" && (
              <button className="custom-gradient-background font-medium text-white px-4 md:px-6 py-2 rounded-lg mt-4 md:mt-6 group-hover:bg-white group-hover:text-white">
                Upgrade Subscription
              </button>
            )}
          </div>
        </div>


        <div

          className="px-2">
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
                  <h5 className="font-bold text-xl text-[#109C73]">{userAnalytics?.accuracy
                  }</h5>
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
                  <h5 className="font-bold text-xl text-[#109C73]">{userAnalytics?.false_positives_negatives
                  }</h5>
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

      <div className="grid grid-cols lg:grid-cols gap-4 mt-4 border-b pb-5">
        <div className="ps-2">
          <div className="flex justify-between items-center mb-4">
            <h5 className="text-greem-c font-semibold text-xl mb-3">
              API Performance
            </h5>
          </div>




          <div className="w-full">
            {chartData && chartData?.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart
                  data={chartData}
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
            ) : (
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
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>



        </div>
      </div>

      <div className="ps-2 mt-2">
        <h5 className="text-xl text-greem-c pb-1">Summary Metrics</h5>
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 mt-4 border-b pb-5">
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
                  <h5 className="text-black font-bold text-4xl">{userAnalytics?.total_diagnostics_performed
                  }</h5>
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
                  <h5 className="text-black font-bold text-4xl">{userAnalytics?.total_users
                  }</h5>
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
                  <h5 className="text-black font-bold text-4xl">{userAnalytics?.active_users
                  }</h5>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="ps-2 mt-2">
        <h5 className="text-xl text-greem-c pb-1">Device Breakdown</h5>
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-3 xl:grid-cols-6 mt-4 border-b pb-5  ">
          <div className="ps-2 mr-3 border-r-2">
            <div className=" text-white py-6 w-full rounded-lg">
              <div className="flex justify-between items-center px-2">
                <div className="flex items-center gap-5">
                  <img src={CompanyApple} alt="" />
                </div>
                <div>

                  <h5 className="text-black font-bold text-3xl">

                    {
                      breakDownData["i Phone"] ? breakDownData["i Phone"] : ""
                    }

                  </h5>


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
                  <h5 className="text-black font-bold text-3xl">{
                    breakDownData?.oneplus
                  }</h5>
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
                  <h5 className="text-black font-bold text-3xl">{
                    breakDownData?.motorola
                  }</h5>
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
                  <h5 className="text-black font-bold text-3xl">{
                    breakDownData?.samsung
                  }</h5>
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
                  <h5 className="text-black font-bold text-3xl">{
                    breakDownData?.redmi
                  }</h5>
                </div>
              </div>
            </div>
          </div>
          <div className="ps-2 mr-3 border-r-2">
            <div className="text-white py-6 w-full rounded-lg">
              <div className="flex justify-between items-center px-2">
                <div className="flex items-center gap-2">
                  <img className="h-9 w-9" src={OtherIcon} alt="Icon" />
                  <img className="h-4" src={OtherImg} alt="Image" />
                </div>
                <div>
                  <h5 className="text-black font-bold text-3xl">
                    {breakDownData?.others}
                  </h5>
                </div>
              </div>
            </div>
          </div>


        </div>
      </div>
    </div>
  );
};

export default Dashboard;
