import React from "react";

export const SkeletonList = ({ rows = 5, cols = 2 }) => {
  return (
    <div className="space-y-4 animate-pulse">
      {Array.from({ length: rows }).map((_, rowIdx) => (
        <div
          key={rowIdx}
          className="flex flex-col md:flex-row gap-4 bg-white rounded-xl shadow px-4 py-5 border border-gray-100"
        >
          {Array.from({ length: cols }).map((_, colIdx) => (
            <div
              key={colIdx}
              className={cols === 1 ? "w-full space-y-3" : "flex-1 space-y-3"}
            >
              <div className="h-5 w-32 bg-gray-200 rounded" />
              <div className="h-4 w-24 bg-gray-100 rounded" />
              <div className="h-4 w-20 bg-gray-100 rounded" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
