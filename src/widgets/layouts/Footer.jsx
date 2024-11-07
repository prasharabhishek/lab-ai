import React from "react";

import inspectAI from "../../assets/inspectAI.svg";
import facebook from "../../assets/facebook.svg";
import twitter from "../../assets/twitter.svg";
import instagram from "../../assets/instagram.svg";
import youtube from "../../assets/youtube.svg";
export default function Footer() {
  return (
    <section>
      <div className="bg-gray-900 text-white py-8">
        <div className="mx-auto px-4">
          {/* Top section with message and button */}
          <div className="flex flex-col lg:flex-row items-center justify-around mx-20">
            <h2 className="text-4xl font-normal mb-4 lg:mb-0">
              Discover how <span className="font-bold">Inspect AI</span> can
              transform your <span className="font-bold">insurance</span>{" "}
              workflow.
            </h2>
            <button className="font-semibold bg-gradient-to-r from-blue-500 to-orange-500 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-orange-600">
              Booking Demo Today
            </button>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700 my-6"></div>

          {/* Bottom section with links and social media icons */}
          <div className="flex flex-col md:flex-row my-10  items-center justify-around">
            <p className="text-gray-400 text-sm">
              <img src={inspectAI} alt="" />
              &copy; 2024. All rights reserved.
            </p>
            <div className="flex  space-x-4 mt-4 md:mt-0">
              <div>
                <a href="#" className="text-gray-400 hover:text-white">
                  Terms and conditions
                </a>
              </div>
              <span className="text-gray-400">|</span>
              <a href="#" className="text-gray-400 hover:text-white">
                Privacy policy
              </a>
            </div>
            <div className="flex space-x-4 mt-4 md:mt-0">
              {/* <a href="#" className="text-gray-400 hover:text-white"> */}
              <img src={facebook} alt="" className="text-white" />
              {/* </a> */}
              <a href="#" className="text-gray-400 hover:text-white">
                <img src={twitter} alt="" className="text-white" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <img src={instagram} alt="" className="text-white" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <img src={youtube} alt="" className="text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
