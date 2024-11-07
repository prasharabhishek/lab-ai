// PricingCard.js
import React from "react";

const PricingCard = ({ plan, price, features, bgClass }) => {
  return (
    <div className={`w-full md:w-1/3 p-4 ${bgClass} rounded-lg shadow-lg`}>
      <h2 className="text-xl font-semibold mb-2">{plan}</h2>
      <p className="text-3xl font-bold mb-4">
        ${price} <span className="text-sm">/per API call</span>
      </p>
      <ul className="mb-4">
        {features.map((feature, index) => (
          <li key={index} className="text-base flex items-center mb-2">
            <svg
              className="w-5 h-5 text-green-500 mr-2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              ></path>
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      <button className="px-4 py-2 bg-green-500 text-white rounded-md">
        Choose Plan
      </button>
    </div>
  );
};

export default PricingCard;
