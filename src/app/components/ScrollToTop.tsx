"use client";
import React, { useEffect, useState } from "react";
import { FaArrowTurnUp } from "react-icons/fa6";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  //show and hide Functionality
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) setIsVisible(true);
      else setIsVisible(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Scroll FUnctionality
  const ScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <div className="fixed bottom-4 animate-pulse right-4">
      {isVisible && (
        <button
          onClick={ScrollToTop} 
          className="bg-blue-800 text-white p-2 rounded-full hover:bg-gray-600"
        >
          <FaArrowTurnUp />
        </button>
      )} 
    </div>
  );
}
