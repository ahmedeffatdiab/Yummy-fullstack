import React from "react";

const SkeletonLoader = ({ type = "card", count = 1  }) => {
  if (type === "details") {
    return (
      <div className="flex flex-col md:flex-row gap-8 animate-pulse">
        {/* Left panel skeleton */}
        <div className="md:w-2/5">
          <div className="w-full h-64 bg-gray-700 rounded-lg shadow-lg"></div>
          <div className="h-6 bg-gray-600 rounded mt-4 w-3/4"></div>
          <div className="h-4 bg-gray-600 rounded mt-2 w-1/2"></div>
          <div className="h-4 bg-gray-600 rounded mt-2 w-1/3"></div>
        </div>

        {/* Right panel skeleton */}
        <div className="md:w-3/5">
          <div className="h-6 bg-gray-600 rounded mb-4 w-1/2"></div>
          <div className="space-y-3 mb-6">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-4 bg-gray-500 rounded w-full"></div>
            ))}
          </div>

          <div className="h-5 bg-gray-600 rounded mb-2 w-1/3"></div>
          <div className="flex flex-wrap gap-2 mb-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-500 h-6 w-20 rounded"></div>
            ))}
          </div>

          <div className="h-5 bg-gray-600 rounded mb-2 w-1/4"></div>
          <div className="flex flex-wrap gap-2 mb-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-gray-500 h-6 w-16 rounded"></div>
            ))}
          </div>

          <div className="h-64 bg-gray-700 rounded w-full"></div>
          <div className="h-4 bg-gray-400 rounded mt-6 w-1/3"></div>
        </div>
      </div>
    );
  }

  if (type === "cardInfo") {
    return (
      <div className="flex flex-wrap mt-4 -mx-2">
        {[...Array(count)].map((_, index) => (
          <div
            key={index}
            className="w-full sm:w-1/2 md:w-1/4 px-2 mb-4 animate-pulse"
          >
            <div className="p-4 rounded shadow text-center bg-gray-800">
              {/* Icon Placeholder */}
              <div className="w-16 h-16 rounded-full bg-gray-700 mx-auto mb-4"></div>

              {/* Title Placeholder */}
              <div className="h-6 bg-gray-600 rounded w-3/4 mx-auto mb-3"></div>

              {/* Description Placeholder */}
              <div className="h-4 bg-gray-600 rounded w-full mx-auto mb-1"></div>
              <div className="h-4 bg-gray-600 rounded w-5/6 mx-auto mb-1"></div>
              <div className="h-4 bg-gray-600 rounded w-2/3 mx-auto"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (type === "cardArea") {
    return (
      <div className="flex flex-wrap mt-4 -mx-2">
        {[...Array(count)].map((_, index) => (
          <div
            key={index}
            className="w-full sm:w-1/2 md:w-1/4 px-2 mb-4 animate-pulse"
          >
            <div className="p-4 rounded shadow text-center bg-gray-800">
              {/* Icon Placeholder */}
              <div className="w-16 h-16 rounded-full bg-gray-700 mx-auto mb-4"></div>

              {/* Title Placeholder */}
              <div className="h-6 bg-gray-600 rounded w-3/4 mx-auto mb-3"></div>

              {/* Description Placeholder */}
              {/* <div className="h-4 bg-gray-600 rounded w-full mx-auto mb-1"></div>
              <div className="h-4 bg-gray-600 rounded w-5/6 mx-auto mb-1"></div>
              <div className="h-4 bg-gray-600 rounded w-2/3 mx-auto"></div> */}
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (type === "subscription") {
    return (
      <div className="max-w-8xl mx-auto p-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
  {[...Array(3)].map((_, idx) => (
    <div
      key={idx}
      className="flex flex-col border border-gray-300 dark:border-gray-700 rounded-lg p-6 shadow-md bg-white dark:bg-gray-800 animate-pulse"
    >
      {/* Duration Placeholder */}
      <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-1/3 mb-4"></div>

      {/* Price Placeholder */}
      <div className="h-10 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mb-4"></div>

      {/* Discount Placeholder */}
      <div className="h-4 bg-red-300 dark:bg-red-500 rounded w-1/4 mb-2"></div>

      {/* Description Placeholder */}
      <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full mb-1"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6 mb-4"></div>

      {/* Button Placeholder */}
      <div className="mt-auto h-10 bg-gray-400 dark:bg-gray-700 rounded w-full"></div>
    </div>
  ))}
</div>

    );
  }
  return (
    <div className="flex flex-wrap -mx-2">
      {[...Array(count)].map((_, index) => (
        <div
          key={index}
          className="w-full sm:w-1/2 md:w-1/4 px-2 mb-4 animate-pulse"
        >
          <div className="bg-gray-800 p-4 rounded shadow">
        <div className="h-40 bg-gray-700 mb-4 rounded"></div>
      </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
