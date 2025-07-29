import React from "react";

export const SkeletonGrid = ({ rows = 1, colsPerRow = 1 }) => {
  const totalCards = rows * colsPerRow;

  // Dynamically build grid class (for responsive layout)
  const getGridColsClass = () => {
    if (colsPerRow === 1) return "grid-cols-1";
    if (colsPerRow === 2) return "grid-cols-1 md:grid-cols-2";
    if (colsPerRow === 3) return "grid-cols-1 md:grid-cols-2 xl:grid-cols-3";
    if (colsPerRow === 4) return "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4";
    return "grid-cols-1"; // default fallback
  };

  return (
    <div className="space-y-6 animate-pulse">
      <div className={`grid ${getGridColsClass()} gap-6`}>
        {Array.from({ length: totalCards }).map((_, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow p-6 space-y-4">
            <div className="h-5 bg-gray-200 rounded w-1/3" />
            {Array.from({ length: 5 }).map((_, subIdx) => (
              <div key={subIdx} className="flex justify-between items-center">
                <div className="h-4 w-24 bg-gray-200 rounded" />
                <div className="h-4 w-16 bg-gray-100 rounded" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};