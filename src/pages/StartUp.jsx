import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import customercareImg from "../assets/customercare.jpg";
import logo from "../assets/logo.png";

const StartUp = () => {
  const [textInput, setTextInput] = useState("");
  const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

  // Load saved input from localStorage on component mount
  useEffect(() => {
    const savedInput = localStorage.getItem("startupInput");
    if (savedInput) {
      setTextInput(savedInput);
    }
  }, []);

  // Save to localStorage whenever input changes
  const handleInputChange = (e) => {
    const value = e.target.value;
    setTextInput(value);
    localStorage.setItem("startupInput", value);
  };

  const handleSubmit = () => {
    setLoading(true);
    // Save the final input to localStorage
    localStorage.setItem("startupInput", textInput);
      
    // Simulate processing time
    setTimeout(() => {
      setLoading(false);
      // You can add navigation logic here when integrated with your router
      console.log("Navigating to login page...");
      navigate("/home");
    }, 1000);
  };

  const isButtonEnabled = textInput.trim().length > 0;

  return (
    <div className="relative min-h-screen bg-white overflow-hidden flex justify-center font-sans">
      <div className="relative z-10 w-full max-w-[430px] px-6 pt-[72px] pb-32">

        {/* Logo */}
        <div className="flex justify-end mb-9 pr-2">
          <img
            src={logo}
            alt="Texrat"
            className="w-[170px] h-auto object-contain"
          />
        </div>

        {/* Heading */}
        <div className="mb-9">
          <h1 className="text-[28px] font-bold leading-tight text-[#080C80] mb-[18px] tracking-[-0.5px]">
            Submit a Complaint
          </h1>

          <p className="text-[16px] font-normal leading-[26px] text-[#10131B]">
            Tell us about the issue you’re experiencing
            so we can assist you.
          </p>
        </div>

        {/* Complaint Input */}
        <div className="relative mb-[56px]">
          <textarea
            value={textInput}
            onChange={handleInputChange}
            maxLength={1000}
            placeholder="Describe your complaint in detail..."
            className="block w-full h-[200px] resize-none rounded-[17px] border border-[#DDDFE3] bg-[#F8F9FA] px-4 py-4 pb-10 text-[15px] leading-relaxed text-[#111827] placeholder:text-[#626B7B] outline-none focus:border-[#003DDA] transition-colors duration-200"
          />

          {/* Character Counter */}
          <span className="absolute bottom-4 right-4 text-[13px] font-normal text-[#4B5563]">
            {textInput.length}/1000
          </span>
        </div>

        {/* Submit Button */}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!isButtonEnabled || loading}
          className={`w-full h-[52px] rounded-[18px] bg-[#003DDA] text-white text-[17px] font-semibold transition-all duration-200 ${
            !isButtonEnabled || loading
              ? "cursor-not-allowed"
              : "hover:bg-[#0034BC] active:scale-[0.99]"
          }`}
        >
          {loading ? "Processing..." : "Submit Complaint"}
        </button>
      </div>

      {/* Decorative Bottom Waves */}
      <div
        className="absolute bottom-0 left-0 w-full pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 430 85"
          className="block w-full h-[85px]"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="blueWave"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#D7EAFF" />
              <stop offset="100%" stopColor="#75B4FF" />
            </linearGradient>

            <linearGradient
              id="greenWave"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#43BC62" />
              <stop offset="100%" stopColor="#B5EF78" />
            </linearGradient>
          </defs>

          {/* Light Blue Wave */}
          <path
            d="M0 30 C110 90 185 45 260 58 C340 68 380 95 430 65 L430 85 L0 85 Z"
            fill="url(#blueWave)"
            opacity="0.8"
          />

          {/* Secondary Blue Wave */}
          <path
            d="M0 70 C110 105 190 25 300 60 C360 80 400 90 430 75 L430 85 L0 85 Z"
            fill="#76B5FF"
            opacity="0.45"
          />

          {/* Green Wave */}
          <path
            d="M265 85 C330 45 380 5 430 5 L430 85 Z"
            fill="url(#greenWave)"
            opacity="0.85"
          />
        </svg>
      </div>
    </div>
  );
};

export default StartUp;



