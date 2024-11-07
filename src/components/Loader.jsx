import React from "react";
import { RotatingLines } from 'react-loader-spinner'

export default function Loader() {
  return (
    <div className="loader">
      <RotatingLines
        visible={true}
        height="96"
        width="96"
        // color="yellow"
        strokeWidth="5"
        animationDuration="0.75"
        ariaLabel="rotating-lines-loading"
        wrapperStyle={{ color: 'yellow' }} // Add color here
        wrapperClass=""
      />
    </div>
  );
}
