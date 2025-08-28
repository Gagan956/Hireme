import React from "react";
import JobSearchbar from "./JobSearchbar";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="relative w-full h-screen flex justify-center  flex-col ">
      <div className="w-[92%] mx-auto md:w-[80%] items-center grid grid-cols-1 xl:grid-cols-2 gap-10">
        {/* Text  content */}
        <div data-aos="fade-right">
          <h1 className="text-3xl sm:text-6xl font-bold">
            {" "}
            Join us & Explore Thousands of Jobs
          </h1>
          <p className="mt-4 text-sm sm:text-lg font-sm">
            {" "}
            Find the best job opportunities in the industry.
          </p>
          {/* Search bar */}
          <JobSearchbar />
          {/* popular search */}
          <div className="text-base font-semibold text-gray-700 dark:text-gray-300 mt-6 flex items-center space-x-6">
            <span>Popular Search : </span>
            <span className="text-sm text-gray-700 dark:text-gray-300 font-light">
              Desginer , Developer , Data Analyst , IOS , Senior PHP , Java
            </span>
          </div>
        </div>
        {/* Image content */}
        <div
          data-aos="fade-left"
          data-aos-delay="150"
          className="mx-auto hidden xl:block"
        >
          <Image src={"/images/hero.png"} alt="hero" width={900} height={900} />
        </div>
      </div>
    </div>
  );
}
