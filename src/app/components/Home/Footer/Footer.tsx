import React from "react";
import { LuNetwork } from "react-icons/lu";

export default function Footer() {
  return (
    <div className="pt-16 pb-16 bg-gray-200 dark:bg-gray-900">
      <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-10 items-start">
        <div className="xl:col-span-2">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-cyan-800  dark:bg-white rounded-full flex items-center justify-center flex-col">
              <LuNetwork className="w-5 h-5 text-white dark:text-black " />
            </div>
            <h1 className="text-cl hidden sm:block md:text-2xl text-cyan-800 dark:text-white font-bold">
              Hireme
            </h1>
          </div>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            Hireme is a job portal that connects job seekers with employers. We
            provide a platform for job seekers to find their dream job and for
            employers to find the best talent.
          </p>
          {/* Call */}
          <div className="mt-5">
            <h1 className="lg:text-xl text-base text-shadow-gray-700 dark:text-gray-300 font-medium">
              Call us
            </h1>
            <p className="mt-1 text-gray-600 dark:text-gray-300 lg:text-lg text-base font-bold">
              +91 9899390183
            </p>
          </div>
          {/* Address */}
          <p className="text-sm text-gray-600dark:text-gray-400 mt-4">DLF-5</p>
          <p className="text-sm text-gray-600dark:text-gray-400 mt-2">
            Gurugram, HR
          </p>
          <p className="text-sm text-gray-600dark:text-gray-400 mt-2">
            gagan9560@gmail.com
          </p>
        </div>
        <div className="space-y-6">
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            For candidates
          </h1>
          <p className="footer_link">Browse Jobs</p>
          <p className="footer_link">Browse categories</p>
          <p className="footer_link">Candidate Dashboard</p>
          <p className="footer_link">Job Alert</p>
          <p className="footer_link">My Bookmarks</p>
        </div>
        <div className="space-y-6">
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            For Employers
          </h1>
          <p className="footer_link">Browse Candidate</p>
          <p className="footer_link">Employer Dashboard</p>
          <p className="footer_link">Add Job</p>
          <p className="footer_link">Job Packages</p>
        </div>
        <div className="space-y-6">
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            About Us
          </h1>
          <p className="footer_link"> Job Page</p>
          <p className="footer_link">Job page Alternative</p>
          <p className="footer_link">Resume Page</p>
          <p className="footer_link">Blog</p>
          <p className="footer_link">Contact Us</p>
        </div>
        <div className="space-y-6">
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            Help Resource
          </h1>
          <p className="footer_link">Site Map</p>
          <p className="footer_link">Terms of Use</p>
          <p className="footer_link">Privacy center</p>
          <p className="footer_link">Security Center</p>
          <p className="footer_link">Accessibility Center</p>
        </div>
      </div>
      <div className="pt-6 mt-10  border-t w-[90%] mx-auto border-gray-300 dark:border-gray-800">
        <p className="text-gray-500">© 2025 Hireme. All rights reserved.</p>
      </div>
    </div>
  );
}
