"use client";

import React, { useEffect, useState } from "react";

const MoveToTop = () => {
  const [showScroll, setShowScroll] = useState(false);
  const moveTop = () => {
    window.scrollTo(0, 0);
  };
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <button
      onClick={() => moveTop()}
      className={`scrollup ${showScroll ? "show-scroll" : ""}`}
    >
      <svg
        className="w-6 h-6 text-[#fc3] scale-125"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="64"
        height="64"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 6v13m0-13 4 4m-4-4-4 4"
        />
      </svg>
    </button>
  );
};

export default MoveToTop;
