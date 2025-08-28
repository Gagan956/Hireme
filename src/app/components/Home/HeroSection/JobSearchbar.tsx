import React from "react";
import { FaMap } from "react-icons/fa6";
import { MdSearch } from "react-icons/md";

export default function JobSearchbar() {
  return (
    <div className="w-full max-w-4xl max-auto mt-8 ">
      <div className="flex flex-col md:flex-row bg-white dark:bg-gray-900 shadow-md rounded-lg overflow-hidden">
        {/* What filed */}
        <div className="flex items-center border-b-0 md:border-r border-gray-200 dark:border-gray-700 px-4 sm:py-3 w-full md:w-1/2 ">
          <MdSearch className="text-gray-500 text-xl mr-2" />
          <input
            type="text"
            placeholder="What field are you looking for?"
            className=" w-full outline-none focus:outline-none bg-transparent"
          />
        </div>
        {/* Where field */}
        <div className="flex items-center border-b md:border-b-0 border-gray-200 dark:border-gray-700 px-4 sm:py-6 py-3 w-full md:w-1/2">
          <FaMap className="text-gray-500 text-xl mr-2" />
          <input
            type="text"
            placeholder="Where or which city?"
            className="w-full outline-none"
          />
        </div>
        {/* Search button */}
        <button className="bg-blue-600 text-white ox-8 sm:py-6 py-3 cursor-pointer text-sm md:text-base w-full md:w-auto min-w-[140px] whitespace-nowrap hover:bg-blue-700 transition">
            Find Jobs
        </button>
      </div>
    </div>
  );
}
