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
  copyClipIcon,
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
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getPaymentDetailsAsync } from "../../features/actions/auth";
import moment from "moment";
import { getAllScretKeysAsync } from "../../features/actions/vendor";
import { TiTick } from "react-icons/ti";

import { config } from "../../constant";

let API_URL = config.url.API_URL
export default function UserSubscription() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { authLoading, paymentDetails } = useSelector((state) => state.auth);
  const { getAllKeys } = useSelector((state) => state.vendor);

  console.log(getAllKeys, "getAllKeys")
  const [timeFrame, setTimeFrame] = useState();

  const [isCopied, setIsCopied] = useState(false);

  const [size, setSize] = useState(null);
  const [payementDetail, setpayementDetail] = useState({});
  const [curlType, setcurlType] = useState([]);
  const [
    text,
    setText,
  ] = useState(`curl --location 'https://garfish-select-formerly.ngrok-free.app/prediction' \
                --header 'api-key: <api key here>' \
                --form 'image=@"/path/to/file"' `);

  // const handleCopy = () => {
  //   console.log(text, text)
  //   if (text) {
  //     navigator.clipboard
  //       .writeText(text)
  //       .then(() => alert("Text copied to clipboard!"))
  //       .catch(() => alert("Failed to copy text.  "));
  //   } else {


  //     navigator.clipboard
  //       .writeText(`curl --location 'https://garfish-select-formerly.ngrok-free.app/prediction' \
  //               --header 'api-key: <api key here>' \
  //               --form 'image=@"/path/to/file"' `)
  //       .then(() => alert("Text copied to clipboard!"))
  //       .catch(() => alert("Failed to copy text.  "));
  //   }
  // };


  const handleCopy = () => {
    // If `text` exists, copy it; otherwise, use the default curl command
    const textToCopy = text
      ? text
      : `curl --location 'https://garfish-select-formerly.ngrok-free.app/prediction' \
--header 'api-key: <api key here>' \
--form 'image=@"/path/to/file"'`;

    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        // After copying, set `isCopied` to true to change the tooltip text
        setIsCopied(true);

        // Reset the tooltip after 2 seconds
        setTimeout(() => {
          setIsCopied(false);
        }, 2000);
      })
      .catch(() => {
        // Handle errors (optional)
        setIsCopied(false);
      });
  };


  const handleOpenModel = () => {
    navigate("/labai/vendor/report/api");
  };

  useEffect(() => {
    let data = [
      {
        label: "curl",
        value: `curl --location 'https://garfish-select-formerly.ngrok-free.app/prediction' \
                --header 'api-key: <api key here>' \
                --form 'image=@"/path/to/file"'`,
      },
      {
        label: "Python - request",
        value: `import requests
                url = "https://garfish-select-formerly.ngrok-free.app/prediction"
                payload = {}
                files=[
                  ('image',('file',open('/path/to/file','rb'),'application/octet-stream'))
                ]
                headers = {
                  'api-key': '<api key here>'
                }
                response = requests.request("POST", url, headers=headers, data=payload, files=files)
                print(response.text)
`,
      },
      {
        label: "Node- Request",
        value: `var request = require('request');
                var fs = require('fs');
                var options = {
                  'method': 'POST',
                  'url': 'https://garfish-select-formerly.ngrok-free.app/prediction',
                  'headers': {
                    'api-key': '<api key here>'
                  },
                  formData: {
                    'image': {
                      'value': fs.createReadStream('/path/to/file'),
                      'options': {
                        'filename': 'filename'
                        'contentType': null
                      }
                    }
                  }
                };
                request(options, function (error, response) {
                  if (error) throw new Error(error);
                  console.log(response.body);
                });
`,
      },

      {
        label: "PHP- Request",
        value: `<?php
                require_once 'HTTP/Request2.php';
                $request = new HTTP_Request2();
                $request->setUrl('https://garfish-select-formerly.ngrok-free.app/prediction');
                $request->setMethod(HTTP_Request2::METHOD_POST);
                $request->setConfig(array(
                  'follow_redirects' => TRUE
                ));
                $request->setHeader(array(
                  'api-key' => '<api key here>'
                ));
                $request->addUpload('image', '/path/to/file', 'file', '<Content-Type Header>');
                try {
                  $response = $request->send();
                  if ($response->getStatus() == 200) {
                    echo $response->getBody();
                  }
                  else {
                    echo 'Unexpected HTTP status: ' . $response->getStatus() . ' ' .
                    $response->getReasonPhrase();
                  }
                }
                catch(HTTP_Request2_Exception $e) {
                  echo 'Error: ' . $e->getMessage();
                }`,
      },
    ];
    setcurlType(data);
  }, []);

  useEffect(() => {
    setText(timeFrame);
  }, [timeFrame]);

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

  useEffect(() => {
    let config = {
      headers: {
        'ngrok-skip-browser-warning': 'true',
        'token': localStorage.getItem('token'),
      },
    };

    dispatch(getAllScretKeysAsync(config));
  }, [])
  return (
    <div className="bg-white rounded-md p-2">
      <div className="flex items-center justify-between gap-5 border-b px-10 pb-3 mx-2 my-2">
        <div className="flex items-center">
          {" "}
          <div className="bg-[#F2FFFB] py-4 rounded-full w-[4rem] flex justify-center">
            {userReportIcon}
          </div>
          <h5 className="text-3xl mr-4 font-semibold text-greem-c ">
            User reports
          </h5>
        </div>
        <div>
          {" "}
          <button
            onClick={handleOpenModel}
            className="paymentFormBtn custom-gradient-background font-bold text-white px-6 py-4 rounded-lg mt-4"
          >
            Generate Api keys
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 mt-4 border-b ">
        <div className="px-2">
          <div className="w-90 px-4  bg-white rounded-lg shadow-md ">
            <div className="flex justify-between items-center bg-gray-300 py-2 px-4 cursor-pointer">
              <div>
                <select
                  className="border bg-transparent p-1 rounded-full"
                  value={timeFrame}
                  onChange={(e) => setTimeFrame(e.target.value)}
                >
                  {curlType?.map((ele) => {
                    return <option value={ele.value}>{ele.label}</option>;
                  })}
                </select>
              </div>
              <div>
                <span
                  onClick={handleCopy}
                  title={isCopied ? "Copied" : "Copy"} 
                >

                  {isCopied ? <TiTick className="text-2xl"/>  : copyClipIcon} 
                </span>
              </div>
            </div>
            <textarea
              className="w-full h-60 p-4 border border-gray-300 rounded-lg ursor-not-allowed focus:outline-none focus:ring-0  "
              placeholder="Type your text here..."
              value={text}
              readOnly
              onChange={(e) => setText(e.target.value)}
            />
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
                <h5 className="text-[#2C2C2C] text-end  text-3xl md:text-4xl">
                  <span className="font-bold">${payementDetail?.amount ? payementDetail?.amount : 9}{" "} </span>
                  <span className="text-lg md:text-base text-[#109C73]">
                    {" "}
                    per month
                  </span>
                </h5>
              </div>
            </div>
          </div>
          <div className="px-24">
            {/* Render the Upgrade Subscription button only if the plan is NOT Enterprise Plan */}
            {payementDetail?.plan !== "Enterprise Plan" && (
              <p className=" mx-10 custom-gradient-text underline  cursor-pointer">
                Upgrade Subscription
              </p>
            )}

          </div>

          <div className=" text-white p-4 md:p-5 w-full rounded-lg">
            <div className="flex flex-col md:flex-row justify-around items-center gap-4">
              <div className="flex items-center gap-4 md:gap-5">
                {TotalUserIcon}
                <div>
                  <h5 className="text-[#2C2C2C] font-medium text-base md:text-2xl">
                    Total API hits
                  </h5>
                  <p className="font-bold	text-[#2C2C2C] text-3xl	">{getAllKeys.total_api_key}</p>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-4 md:gap-5">
                  {userNewSignUpIcon}
                  <div>
                    <h5 className="text-[#2C2C2C] font-medium text-base md:text-2xl">
                      API hits left
                    </h5>
                    <p className="font-bold	text-[#2C2C2C] text-3xl	">{getAllKeys.api_key_left}</p>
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
