"use client";
import React from "react";
import SectionHeading from "../../SectionHeading";
import JobCard from "./JobCard";

const jobs = [
  {
    id: 1,
    image: "/images/j1.png",
    title: "Software Engineer",
    location: "Noida-63, UP",
    jobType: "Full Time",
    urgency: "Urgent",
  },
  {
    id: 2,
    image: "/images/j2.png",
    title: "Recruiting Coordinator",
    location: "Gurugram, HR",
    jobType: "Part Time",
    urgency: "Urgent",
  },
  {
    id: 3,
    image: "/images/j3.png",
    title: "Product Manager, Studio",
    location: "Tamil Nadu, TN",
    jobType: "Contract",
    urgency: "Urgent",
  },
  {
    id: 4,
    image: "/images/j4.png",
    title: "Senior Product Designer",
    location: "Delhi, DL",
    jobType: "Full Time",
    urgency: "Urgent",
  },
  {
    id: 5,
    image: "/images/j5.png",
    title: "Product Manager, Risk",
    location: "Mumbai, MH",
    jobType: "Contract",
    urgency: "Private",
  },
  {
    id: 6,
    image: "/images/j6.png",
    title: "Technical Architect",
    location: "Bangalore, KR",
    jobType: "Full Time",
    urgency: "Private",
  },
  {
    id: 7,
    image: "/images/j7.png",
    title: "Web Developer",
    location: "Noida, UP",
    jobType: "Part Time",
    urgency: "Urgent",
  },
  {
    id: 8,
    image: "/images/j8.png",
    title: "Senior Product Designer",
    location: "Pune, MH",
    jobType: "Contract",
    urgency: "Private",
  },
  {
    id: 9,
    image: "/images/j9.png",
    title: "Senior BI Analyst",
    location: "Gurugram, HR",
    jobType: "Full Time",
    urgency: "Private",
  },
];

export default function Job() {
  return (
    <div className="pt-16 pb-16 ">
      {/* Heading */}
      <SectionHeading
        heading="Featured Jobs"
        subHeading="Know your next step in your career with our latest job openings."
      />

      {/* Jobs Grid */}
      <div className="w-[95%] sm:w-[85%] mt-16 mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 items-center">
        {jobs.map((job, index) => {
          return (
            <div
              key={job.id}
              data-aos="fade-up"
              data-aos-anchor-placement="top-center"
              data-aos-delay={index * 100}
            >
              <JobCard job={job} />
            </div>
          );
        })}
      </div>

      {/* Load More */}
      <div className="mt-10 text-center">
        <button
          className="px-8 sm:px-10 py-3 sm:py-4 bg-blue-700 text-white 
                     rounded-lg font-medium text-sm sm:text-base 
                     hover:bg-blue-800 hover:shadow-md 
                     transition-all duration-300"
        >
          Load More Listings
        </button>
      </div>
    </div>
  );
}
