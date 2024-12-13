import React from "react";
// import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="relative flex justify-center items-center min-h-screen bg-gray-900">
      {/* SVG with floating animations */}
      <svg
        width="380px"
        height="500px"
        viewBox="0 0 837 1045"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
      >
        <g
          id="Page-1"
          stroke="none"
          strokeWidth="1"
          fill="none"
          fillRule="evenodd"
        >
          <path
            d="M353,9 L626.664028,170 L626.664028,487 L353,642 L79.3359724,487 L79.3359724,170 L353,9 Z"
            id="Polygon-1"
            stroke="#007FB2"
            strokeWidth="6"
      
          />
          <path
            d="M78.5,529 L147,569.186414 L147,648.311216 L78.5,687 L10,648.311216 L10,569.186414 L78.5,529 Z"
            id="Polygon-2"
            stroke="#EF4A5B"
            strokeWidth="6"
     
          />
          <path
            d="M773,186 L827,217.538705 L827,279.636651 L773,310 L719,279.636651 L719,217.538705 L773,186 Z"
            id="Polygon-3"
            stroke="#795D9C"
            strokeWidth="6"
      
          />
          <path
            d="M639,529 L773,607.846761 L773,763.091627 L639,839 L505,763.091627 L505,607.846761 L639,529 Z"
            id="Polygon-4"
            stroke="#F2773F"
            strokeWidth="6"
    
          />
          <path
            d="M281,801 L383,861.025276 L383,979.21169 L281,1037 L179,979.21169 L179,861.025276 L281,801 Z"
            id="Polygon-5"
            stroke="#36B455"
            strokeWidth="6"
 
          />
        </g>
      </svg>

      {/* Message Box */}
      <div className="relative z-10 bg-black bg-opacity-60 text-white p-6 rounded-lg text-center">
        <h1 className="text-6xl mb-6">404</h1>
        <p className="text-xl mb-4">Page not found</p>

        <div className="mt-6">
          <div className="flex justify-center gap-4">
            <button
              onClick={() => window.history.back()}
              className="bg-green-500 hover:bg-gray-700 text-white py-2 px-6 rounded-md font-bold"
            >
              Go Back
            </button>
            {/* <Link
              to="/"
              className="bg-blue-500 hover:bg-gray-700 text-white py-2 px-6 rounded-md font-bold"
            >
              Go to Home Page
            </Link> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageNotFound;
