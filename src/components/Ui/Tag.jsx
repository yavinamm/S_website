import React from "react";

const Tag = ({ text, className, type, ...props }) => {
  return (
    <div {...props} className={`relative z-20 ${className} tag_text`}>
      <h3
        className={`absolute top-10 left-0 -rotate-90 rounded-xl bg-primary ${
          type === "invert" ? "bg-white/20 text-white" : ""
        } px-4 py-1 text-lg  md:py-2 md:text-xl  lg:py-2 lg:text-2xl`}
      >
        {text}
      </h3>
    </div>
  );
};

export default Tag;
