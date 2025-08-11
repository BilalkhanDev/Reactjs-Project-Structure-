import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

const Pagination = ({ page, limit, totalResults, onPageChange }) => {
  const handlePrev = () => {
    if (page > 1) {
      onPageChange(page - 1);
    }
  };

  const handleNext = () => {
    if (page * limit < totalResults) {
      onPageChange(page + 1);
    }
  };

  return (
    <div className="flex justify-end items-center text-sm gap-2">
      <span className="text-gray-600">
        {totalResults > 0
          ? `${(page - 1) * limit + 1} – ${(page - 1) * limit + Math.min(limit, totalResults - (page - 1) * limit)}`
          : 0}{" "}
        of {totalResults}
      </span>

      <button
        onClick={handlePrev}
        className="w-8 h-8 flex items-center justify-center border rounded disabled:opacity-50"
        disabled={page === 1}
      >
        <ChevronLeftIcon className="size-4" />
      </button>

      <button
        onClick={handleNext}
        className="w-8 h-8 flex items-center justify-center border rounded disabled:opacity-50"
        disabled={page * limit >= totalResults}
      >
        <ChevronRightIcon className="size-4" />
      </button>
    </div>
  );
};

export default Pagination;
