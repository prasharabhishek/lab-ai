import React from "react";
import { useNavigate } from "react-router-dom";

export default function InnovationSection() {
  const naviagte =  useNavigate()
  const handleNavigate = () =>{
    naviagte("/labai/try")
  }
  return (
    <section className="text-center w-3/4 mx-auto my-12">
      <h3 className="text-4xl font-normal text-greem-c mb-10">
        Streamline Your Claims Process{" "}
        <span className="text-4xl font-bold custom-gradient-text">
          with AI Innovation {" "}
        </span>
      </h3>
      <p
        className="text-lg font-normal text-[#4F4F4F] mb-6
"
      >
        At LabsAI, we bring the power of artificial intelligence to a wide range
        of inspection and exploration services designed to elevate your business
        processes. Our AI-driven platform offers fast, accurate diagnostics for
        mobile devices and beyond, ensuring precision, efficiency, and
        innovation at every step.
      </p>
      <button className="custom-gradient-background text-white px-6 py-2 rounded-lg" onClick={handleNavigate}>
        Try Now
      </button>
    </section>
  );
}
