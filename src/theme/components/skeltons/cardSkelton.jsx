export const SpecificationsSkeleton = () => {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, idx) => (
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

export const CardSkeletonLayout = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-8 mt-6 animate-pulse">
      {/* Left Card Skeleton */}
      <div className="bg-white rounded-lg shadow p-6 w-full lg:w-2/3 space-y-4">
        <div className="h-6 bg-gray-200 rounded w-1/3" />
        {Array.from({ length: 12 }).map((_, index) => (
          <div key={index} className="flex gap-4 items-center">
            <div className="h-4 w-32 bg-gray-200 rounded" />
            <div className="h-4 flex-1 bg-gray-100 rounded" />
          </div>
        ))}
      </div>

      {/* Right Cards Skeleton */}
      <div className="flex flex-col gap-4 w-full lg:w-1/2">
        {/* Driver Info Skeleton */}
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <div className="h-5 w-1/4 bg-gray-200 rounded" />
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex gap-4 items-center">
              <div className="h-4 w-24 bg-gray-200 rounded" />
              <div className="h-4 flex-1 bg-gray-100 rounded" />
            </div>
          ))}
        </div>

        {/* Owner Info Skeleton */}
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <div className="h-5 w-1/3 bg-gray-200 rounded" />
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex gap-4 items-center">
              <div className="h-4 w-24 bg-gray-200 rounded" />
              <div className="h-4 flex-1 bg-gray-100 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};