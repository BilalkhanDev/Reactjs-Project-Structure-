import React from "react";

const Tooltip = ({ children, text, id }) => {
  return (
    <div className="relative group inline-block">
      {children}
      <div
        id={id}
        role="tooltip"
        className="absolute bottom-3 left-3 -translate-x-1/2 mb-2
             hidden group-hover:flex flex-col items-center
             text-xs z-10 transition-all duration-300 opacity-0 
             group-hover:opacity-100"
      >
        <div className="bg-gray-200 text-gray-800 rounded-md py-1 px-2">
          {text}
        </div>
        <div
          className="w-0 h-0 
                        border-l-6 border-l-transparent 
                        border-r-6 border-r-transparent 
                        border-t-6 border-t-gray-200"
        ></div>
      </div>
    </div>
  );
};

export default Tooltip;
