import Image from "next/image";
import React from "react";
import { BiCheck } from "react-icons/bi";

export default function Info() {
  return (
    <div className="pt-16 pb-16">
      <div className="w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Image content */}
        <div data-aos="fade-left" data-aos-anchor-placement="top-center">
          <Image src={"/images/a.png"} alt="img" width={1000} height={1000} />
        </div>
        {/* Text Content */}
        <div
          data-aos="fade-right"
          data-aos-anchor-placement="top-center"
          data-aos-delay={150}
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-8 lg:leading-16">
            Get Application from the World best talents
          </h1>
          <p className="mt-6 text-gray-700 dark:text-gray-300">
            Search all the best talents from the world and get your dream job.
            We provide you the best job from the world best companies. Just
          </p>
          <div className="mt-8">
            <div className="flex items-center space-x-2 mb-4">
              <BiCheck className="w-7 h-7 text-pink-600" />
              <span className="text-gray-700 dark:text-gray-300 font-medium">
                Over 1 million job seekers
              </span>
            </div>
            <div className="flex items-center space-x-2 mb-4">
              <BiCheck className="w-7 h-7 text-pink-600" />
              <span className="text-gray-700 dark:text-gray-300 font-medium">
                Over 5000 companies hiring
              </span>
            </div>
            <div className="flex items-center space-x-2 mb-4">
              <BiCheck className="w-7 h-7 text-pink-600" />
              <span className="text-gray-700 dark:text-gray-300 font-medium">
                Over 10,000 jobs listed
              </span>
            </div>
          </div>
          <div className="mt-8">
            <button className="px-10 py-3 bg-blue-800 text-white text-center rounded-lg cursor-pointer hover:bg-blue-900 transition-all duration-300">
              Post a job
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
