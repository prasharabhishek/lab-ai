import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import Header from "../../widgets/layouts/Header";
import pricing from "./../../assets/pricing.svg";
import enterplan from "./../../assets/enterprisesplan.svg";
import PricingCard from "../../utils/PricingCard";
import pain from "../../assets/aroplain.svg";
import normalPain from "../../assets/normalPain.svg";
import advancePain from "../../assets/advancePain.svg";
import InnovationSection from "../../widgets/layouts/InnovationSection";
import Footer from "../../widgets/layouts/Footer";
import callIcon from "../../assets/callIcon.svg";
import mailIcon from "../../assets/mailIcon.svg";
import addressIcon from "../../assets/addressIcon.svg";
import { dragDropIcon, tickIcon } from "../../assets/codSVG/AllSVG";
import { imageUploadAsync } from "../../features/actions/auth";
import { useDispatch } from "react-redux";

export default function TryNow() {
  const dispatch = useDispatch();

  const [showResult, setShowResult] = useState(false);
  const [responseData, setResponseData] = useState(null);
  const [imageSrc, setImageSrc] = useState(null);


  // const onDrop = useCallback((acceptedFiles) => {
  //   const formData = new FormData();
  //   acceptedFiles.forEach((file) => {
  //     formData.append("image", file);
  //   });

  //   dispatch(imageUploadAsync(formData));
  // }, []);


  // const onDrop = useCallback(
  //   (acceptedFiles) => {
  //     const formData = new FormData();
  //     acceptedFiles.forEach((file) => {
  //       formData.append("image", file);
  //     });

  //     dispatch(imageUploadAsync(formData)).then((response) => {
  //       const data = response.payload; // Extract the API response

  //       // Check for statusCode and required fields
  //       if (data?.statusCode === 200 && data?.status) {
  //         setShowResult(true); // Show result if statusCode is 201
  //         setResponseData(data); // Store the response data
  //       } else {
  //         setShowResult(false); // Hide result if statusCode is not 201
  //       }
  //     });
  //   },
  //   [dispatch]
  // );


  const onDrop = useCallback(
    (acceptedFiles) => {
      const formData = new FormData();
      acceptedFiles.forEach((file) => {
        formData.append("image", file);
      });

      dispatch(imageUploadAsync(formData)).then(async (response) => {
        const data = response.payload; // Extract the API response

        // Check for statusCode and required fields
        if (data?.statusCode === 200 && data?.status) {
          setShowResult(true); // Show result if statusCode is 200
          setResponseData(data); // Store the response data

          // Load and display the image
          const blobUrl = await loadImage(data.image_url);
          setImageSrc(blobUrl); // Store the image blob URL in state
        } else {
          setShowResult(false); // Hide result if statusCode is not 200
        }
      });
    },
    [dispatch]
  );




  async function loadImage(imageUrl) {
    try {
      const response = await fetch(`${imageUrl}?ngrok-skip-browser-warning=true`, {
        method: 'GET',
        headers: {
          'ngrok-skip-browser-warning': 'true',
        },
      });

      if (response.ok) {
        const blob = await response.blob();
        return URL.createObjectURL(blob); // Create a blob URL for the image
      } else {
        console.error('Failed to load image:', response.statusText);
        return null;
      }
    } catch (error) {
      console.error('Error loading image:', error);
      return null;
    }
  }



  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: "image/*",
  });

  return (
    <>
      <div className="h-96 bg-cover bg-center bg-pricing-image  text-white mb-10">
        <Header />
        <div className="text-center p-6 align-middle mt-10	">
          <h1 className="text-4xl font-bold mb-4">
            The Ultimate Solution For Advanced Device Care
          </h1>
          <p className="text-lg">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout.
          </p>
        </div>
      </div>
      <div className="p-12">
        <h2 className="text-4xl  text-greem-c  mb-2 ms-8 text-center">
          Detecting the extent of{" "}
          <span className="custom-gradient-text font-bold"> Screen Damage</span>{" "}
          mobile phones
        </h2>
        {/* <h2 className="w-60  mx-auto py-5 text-center bg-[#D9D9D9]"></h2> */}
        <p className="w-2/3  mx-auto text-center text-[#4F4F4F] text-base">
          Experience our app's trial demo, where you can effortlessly upload up
          to five smartphone snapshots. Elevate your experience beyond the trial
          with our diverse plans, unlocking a world of seamless services.
        </p>
        {!showResult ? (
          <div className="w-1/3 mx-auto my-32">
            <div
              {...getRootProps()}
              style={{
                border: "2px dashed #cccccc",
                padding: "20px",
                textAlign: "center",
                cursor: "pointer",
              }}
            >
              <input {...getInputProps()} />
              {isDragActive ? (
                <p>Drop the images here...</p>
              ) : (
                <div className="mx-auto">
                  <p className="flex justify-center mb-5">{dragDropIcon}</p>
                  <p>Choose a file or drag it here</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-around  p-6 w-2/3 m-auto  ">
            {/* Phone Image */}
            {/* <div className="border bg-[#E6F3FE] rounded-lg w-4/12	 p-2">
              <img
                 src={responseData.image_url} // Replace with your phone image URL
                alt="Cracked phone"
                className="w-[100%] h-[300px] object-cover rounded-lg"
              />
            </div> */}

            <div className="border bg-[#E6F3FE] rounded-lg w-4/12 p-2">
              {imageSrc ? (
                <img
                  src={imageSrc} // Dynamically set the image source
                  alt="Uploaded image"
                  className="w-[100%] h-[300px] object-cover rounded-lg"
                />
              ) : (
                <p>Loading image...</p> // Fallback while the image is loading
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className=" bg-white border-[#F6F6F6] border p-5   m-4  rounded-lg">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold">
                    Checking for Phone authenticity
                  </span>
                </div>
                <div className="h-2 mt-2 bg-blue-100 rounded">
                  <div
                    className="h-2 bg-gradient-to-r from-blue-500 to-orange-500 rounded"
                    style={{ width: "100%" }}
                  ></div>
                </div>
                <div className="mt-2 font-normal flex items-center ">
                  {tickIcon}{" "}
                  <p className="mx-2">
                    {" "}
                    Uploaded device is{" "}
                    <span className="text-green-500">{responseData.Category}</span>
                  </p>
                </div>
              </div>

              <div className=" bg-white border-[#F6F6F6] border p-5   m-4 rounded-lg">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold">
                    Determining Cracked Status
                  </span>
                </div>
                <div className="h-2 mt-2 bg-blue-100 rounded">
                  <div
                    className="h-2 bg-gradient-to-r from-blue-500 to-orange-500 rounded"
                    style={{ width: "100%" }}
                  ></div>
                </div>
                <div className="mt-2 font-normal flex items-center ">
                  {tickIcon}{" "}
                  <p className="mx-2">
                    {" "}
                    Device is{" "}
                    <span className="text-green-500">{responseData.label}</span>
                  </p>
                </div>
              </div>

              <div className=" bg-white border-[#F6F6F6] border  p-5 m-4 rounded-lg">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold">
                    Calculating Crack Severity
                  </span>
                </div>
                <div className="h-2 mt-2 bg-blue-100 rounded">
                  <div
                    className="h-2 bg-gradient-to-r from-blue-500 to-orange-500 rounded"
                    style={{ width: `${responseData.crack_percentage}%` }}
                  ></div>
                </div>
                <div className="mt-2 font-normal flex items-center ">
                  {tickIcon}{" "}
                  <p className="mx-2">
                    {" "}
                    {/* Uploading device is{" "} */}
                    <span className="text-green-500">{responseData.decision}</span>

                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="mt-10">
        {/* <InnovationSection /> */}
      </div>
      <Footer />
    </>
  );
}
