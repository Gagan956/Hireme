"use client";
import Image from "next/image";
import React from "react";
import { BiBriefcase } from "react-icons/bi";
import { BsBookmark } from "react-icons/bs";
import { GrLocation } from "react-icons/gr";

type Props = {
  job: {
    id: number;
    image: string;
    title: string;
    location: string;
    jobType: string;
    urgency: string;
  };
};

export default function JobCard({ job }: Props) {
  return (
    <div
      className="relative border border-gray-200 dark:border-gray-700 
                 rounded-2xl p-6 bg-white dark:bg-gray-900 
                 shadow-sm transition-all duration-300 
                 hover:shadow-xl hover:scale-[1.02] hover:border-blue-500/40 
                 cursor-pointer group"
    >
      {/* Save Button */}
      <div
        className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center 
                   rounded-full bg-gray-100 dark:bg-gray-800 
                   text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 
                   hover:bg-blue-50 dark:hover:bg-gray-700 
                   transition-all duration-300"
      >
        <BsBookmark className="w-4 h-4" />
      </div>

      {/* Job Info */}
      <div className="flex items-center gap-4">
        <Image
          src={job.image}
          alt={job.title}
          width={50}
          height={50}
          className="rounded-md object-cover"
        />
        <div>
          <h1 className="text-lg font-semibold text-gray-800 dark:text-gray-200 group-hover:text-blue-600">
            {job.title}
          </h1>
          <div className="flex flex-wrap gap-6 mt-2 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1">
              <BiBriefcase className="w-5 h-5" />
              <span>
                <span className="text-red-600 font-semibold">12</span> LPA
              </span>
            </div>
            <div className="flex items-center gap-1">
              <GrLocation className="w-5 h-5" />
              <span>{job.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex items-center gap-3 mt-4">
        <span className="px-4 py-1.5 rounded-full text-xs font-medium 
                        bg-blue-600/10 text-blue-600 dark:bg-blue-400/10 dark:text-blue-300
                        transition-all duration-300 group-hover:bg-blue-600/20">
          {job.jobType}
        </span>
        <span
          className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300
            ${
              job.urgency === "Urgent"
                ? "bg-red-600/10 text-red-600 dark:bg-red-400/10 dark:text-red-300 group-hover:bg-red-600/20"
                : "bg-green-600/10 text-green-600 dark:bg-green-400/10 dark:text-green-300 group-hover:bg-green-600/20"
            }`}
        >
          {job.urgency}
        </span>
      </div>
    </div>
  );
}
