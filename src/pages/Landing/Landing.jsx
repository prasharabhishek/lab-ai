import React from "react";
import Header from "../../widgets/layouts/Header";
import hero from "../../assets/hero.png";
import mobile from "../../assets/mobile.png";
import checkDetection from "../../assets/checkDetection.png";
import damge from "../../assets/damge.png";

import camra from "../../assets/camra.svg";
import mic from "../../assets/mic.png";
import brietness from "../../assets/brietness.svg";
import compass from "../../assets/compass.svg";
import Bluetooth from "../../assets/Bluetooth.svg";
import Battery from "../../assets/Battery.svg";
import Flashlight from "../../assets/Flashlight.svg";
import Touchscreen from "../../assets/Touchscreen.svg";
import Fingerprint from "../../assets/Fingerprint.svg";
import Phone from "../../assets/Phone.svg";
import Vibration from "../../assets/Vibration.svg";
import Insurance from "../../assets/Insurance.svg";
import Footer from "../../widgets/layouts/Footer";
import InnovationSection from "../../widgets/layouts/InnovationSection";

export default function Landing() {
  const diagnostics = [
    { icon: mic, title: "Microphone & Speakers" },
    { icon: camra, title: "Cameras (front and rear)" },
    { icon: brietness, title: "Display Brightness & Dead Pixels" },
    { icon: compass, title: "Gyroscope, Compass, & Accelerometer" },
    { icon: Bluetooth, title: "Bluetooth & Wi-Fi" },
    { icon: Flashlight, title: "Flashlight & Light Sensors" },
    { icon: Battery, title: "Battery Health & Charge Cycles" },
    { icon: Touchscreen, title: "Touchscreen, 3D Touch & Buttons" },
    { icon: Fingerprint, title: "Face ID & Fingerprint Sensors" },
    { icon: Phone, title: "SIM Card Detection & Phone Call Functionality" },
    { icon: Vibration, title: "Vibration & Headphone Jack" },
  ];

  const features = [
    {
      number: "01",
      title: "AI Expertise",
      description:
        "Leveraging the latest in AI and deep learning to deliver precise results.",
    },
    {
      number: "02",
      title: "Scalable Solutions",
      description: "Flexible services that can adapt to your growing needs.",
    },
    {
      number: "03",
      title: "Tailored for Insurance",
      description:
        "Our tools are built with the insurance industry in mind, streamlining claims and improving customer satisfaction.",
    },
    {
      number: "04",
      title: "AI Expertise",
      description:
        "Leveraging the latest in AI and deep learning to deliver precise results.",
    },
    {
      number: "05",
      title: "AI Expertise",
      description:
        "Leveraging the latest in AI and deep learning to deliver precise results.",
    },
  ];

  return (
    <>
      <div className="min-h-screen bg-cover bg-center bg-image text-white mb-10">
        <Header />

        <main className="flex items-center text-left px-32 mt-1">
          <div>
            <h1 className="text-xl text-[#ffffff] mb-4">
              <p className="text-4xl mb-1">
                Welcome to <span className="font-bold"> LabsAI</span>
              </p>
              <p className="text-6xl px-2">
                Intelligent <span className="font-bold">Diagnostics</span> for
                Advanced Device Care
              </p>
            </h1>
          </div>
          <img src={hero} alt="" />
        </main>
      </div>

      <section className="text-center w-3/4 mx-auto my-10">
        <h3 className="text-5xl font-medium text-greem-c mb-10">
          Your Comprehensive{" "}
          <span className="custom-gradient-text">Technology</span> Suite
        </h3>
        <p className="text-lg font-normal">
          At LabsAI, we bring the power of artificial intelligence to a wide
          range of inspection and exploration services designed to elevate your
          business processes. Our AI-driven platform offers fast, accurate
          diagnostics for mobile devices and beyond, ensuring precision,
          efficiency, and innovation at every step.
        </p>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-8 p-8 mb-6">
        <div>
          <h1 className="text-4xl font-bold">
            <span className="text-greem-c font-hind">Smart Screen</span>
            <p className="custom-gradient-text">Damage Detection</p>
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-md mx-auto">
            Say goodbye to manual assessments. With Inspect AI, users can upload
            a simple photo of their phone, and our advanced AI models take over.
          </p>
        </div>

        {/* Feature 1: Device Recognition */}
        <div className="text-center p-6 border rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-200 px-8">
          <img src={mobile} alt="Device Recognition" className="mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Device Recognition</h3>
          <p className="text-gray-500">
            Firstly, the custom object detection model identifies the exact make
            and model of the phone to ensure precise analysis.
          </p>
        </div>

        {/* Feature 2: Crack Detection */}
        <div className="text-center p-6 border rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-200 px-8">
          <img
            src={checkDetection}
            alt="Crack Detection"
            className="mx-auto mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">Crack Detection</h3>
          <p className="text-gray-500">
            Secondly, using powerful image classifiers like ViT, VGG, and
            ResNet, the application instantly detects whether the phone screen
            is cracked or intact.
          </p>
        </div>

        {/* Feature 3: Damage Analysis */}
        <div className="text-center p-6 border rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-200 px-8">
          <img src={damge} alt="Damage Analysis" className="mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Damage Analysis</h3>
          <p className="text-gray-500">
            Beyond detection, the Inspect AI app uses sophisticated image
            processing techniques to calculate the exact percentage of screen
            damage.
          </p>
        </div>
      </section>

      <div className="bg-gray-100 p-10">
        <h1 className="text-4xl font-bold text-center mb-6 text-greem-c">
          Complete Hardware{" "}
          <span className="custom-gradient-text">Diagnostics</span>
        </h1>
        <p className="text-center text-gray-600 mb-10">
          The mobile diagnostic app doesn't stop at screen damage. It performs a
          full hardware health check, covering everything from essential sensors
          to minor components. Users can easily test the functionality of:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {diagnostics.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center"
            >
              <div className="text-4xl mb-4">
                <img src={item.icon} alt="" />
              </div>
              <h2 className="text-lg font-normal text-greem-c text-center">
                {item.title}
              </h2>
            </div>
          ))}
        </div>
        <p className="text-center text-gray-500 mt-20">
          Once the tests are completed, the app generates a detailed diagnostic
          report, highlighting which functions are operational and which require
          attention.
        </p>
      </div>

      <div className="bg-[#FFFFFF] py-10 px-5 lg:px-20 flex flex-col lg:flex-row items-center">
        {/* Left Images Section */}
        <div className="flex-1 mb-10 lg:mb-0 lg:mr-10 relative">
          <h2 className="text-[42px] font-normal text-greem-c">
            Why Should Insurance
          </h2>
          <h2 className="custom-gradient-text font-bold text-[42px]">
            Providers Choose Inspect AI
          </h2>
          <div className="relative">
            <img src={Insurance} alt="Dashboard" className="rounded-lg w-100" />
          </div>
        </div>

        {/* Right Features List Section */}
        <div className="flex-1">
          <div className="space-y-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center p-4 border border-gray-200 rounded-lg shadow-sm"
              >
                <div className="text-7xl text-gradient font-bold text-blue-600 mr-8">
                  {feature.number}
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <InnovationSection />
    
      <Footer />
    </>
  );
}
