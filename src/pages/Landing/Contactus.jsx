import React from "react";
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

export default function Contactus() {
  return (
    <>
      <div className="h-96 bg-cover bg-center bg-pricing-image  text-white mb-10">
        <Header />
        <div className="text-center p-6 align-middle mt-10	">
          <h1 className="text-4xl font-bold mb-4">Contact Information</h1>
          <p className="text-lg">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout.
          </p>
        </div>
      </div>
      <div className="p-12">
        <h2 className="text-4xl  text-greem-c  mb-6 ms-8">
          We're Here To{" "}
          <span className="custom-gradient-text font-bold">Help!</span>
        </h2>
        <div className="grid grid-cols-3 gap-4  p-8">
          <div className="bg-[#F8F9F8] p-8 border-[#E6F3FE] border rounded-md col-span-2 ">
            <form>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <label
                  for="Username"
                  class="relative block rounded-md  shadow-sm bg-white"
                >
                  <input
                    type="text"
                    id="Username"
                    class="ps-3 peer border-none bg-transparent placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 h-[4rem] w-full "
                    placeholder="Username"
                  />

                  <span class="pointer-events-none absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-gray-500 peer-focus:text-gray-700 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                    Username
                  </span>
                </label>
                <label
                  for="lastname"
                  class="relative block rounded-md  shadow-sm bg-white"
                >
                  <input
                    type="text"
                    id="lastname"
                    class="ps-3 peer border-none bg-transparent placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 h-[4rem] w-full "
                    placeholder="Last Name"
                  />

                  <span class="pointer-events-none absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-gray-500 peer-focus:text-gray-700 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Last Name
                  </span>
                </label>
        
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <label
                  for="email"
                  class="relative block rounded-md  shadow-sm bg-white"
                >
                  <input
                    type="text"
                    id="email"
                    class="ps-3 peer border-none bg-transparent placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 h-[4rem] w-full "
                    placeholder="Email"
                  />

                  <span class="pointer-events-none absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-gray-500 peer-focus:text-gray-700 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                 Email
                  </span>
                </label>
                <label
                  for="Number"
                  class="relative block rounded-md  shadow-sm bg-white"
                >
                  <input
                    type="text"
                    id="Number"
                    class="ps-3 peer border-none bg-transparent placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0 h-[4rem] w-full "
                    placeholder="Phone Number"
                  />

                  <span class="pointer-events-none absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-gray-500 peer-focus:text-gray-700 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                 Phone Number
                  </span>
                </label>
              </div>
              <div className="mb-6">
              <label
                  for="address"
                  class="relative block rounded-md  shadow-sm bg-white"
                >
                  <textarea
                    type="text"
                    id="address"
                    class="ps-3 peer border-none bg-transparent placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0  w-full mt-4 "
                    placeholder="Type Here"
                  />

                  <span class="pointer-events-none absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-gray-500 peer-focus:text-gray-700 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                 Address
                  </span>
                </label>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className=" px-10 py-3 custom-gradient-background  text-white font-semibold rounded-[10px]  hover:opacity-90 transition-opacity"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white p-8  rounded-lg">
            <div className="space-y-6">
              <div className="flex items-center space-x-4 border-b border-[#E6F3FE]  pb-3">
                <img src={callIcon} alt="" />
                <p className="text-lg font-medium">+1 (209) 201-0654</p>
              </div>
              <div className="flex items-center space-x-4 border-b border-[#E6F3FE] pb-3">
                <img src={mailIcon} alt="" />
                <p className="text-lg font-medium">info@mooglelabs.com</p>
              </div>
              <div className="flex items-center space-x-4">
                <img src={addressIcon} alt="" />
                <p className="text-lg font-medium">
                  I-24, 2nd Floor Sector 83, Alpha IT City, Mohali, 140306,
                  India
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10">
        <InnovationSection />
      </div>
      <Footer />
    </>
  );
}
