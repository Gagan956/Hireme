"use client";
import { NavLinks } from "../../../constant/constant";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { HiBars3BottomRight } from "react-icons/hi2";
import { LuNetwork } from "react-icons/lu";
import ThemeToggle from "../../ThemeToggle";

type Props = {
  openNavBar: () => void;
};

export default function Navbar({ openNavBar }: Props) {
  const [navBg, setNavBg] = useState(false);

  useEffect(() => {
    const handlerScroll = () => {
      if (window.scrollY >= 90) setNavBg(true);

      if (window.scrollY < 90) setNavBg(false);
    };
    window.addEventListener("scroll", handlerScroll);
    return () => window.removeEventListener("scroll", handlerScroll);
  }, []);

  return (
    <div
      className={`transition-all 
    ${navBg ? "bg-white dark:bg-gray-900 shadow-md" : "fixed"}
      duration-200 h-[12vh] z-[10000] fixed w-full `}
    >
      <div className="flex items-center h-full justify-between w-[92%] mx-auto">
        <div className="flex items-center sm:space-x-20">
          {/* LOGo */}

          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-cyan-800  dark:bg-white rounded-full flex items-center justify-center flex-col">
              <LuNetwork className="w-5 h-5 text-white dark:text-black " />
            </div>
            <h1 className="text-cl hidden sm:block md:text-2xl text-cyan-800 dark:text-white font-bold">
              Hireme
            </h1>
          </div>
          {/* NavLink */}
          <div className="hidden lg:flex items-center space-x-10">
            {NavLinks.map((link, index) => {
              return (
                <Link
                  key={index}
                  href={link.url}
                  className="text-gray-600 hover:text-cyan-800  dark:hover:text-cyan-200 transition-all duration-200 font-medium"
                >
                  <p>{link.label}</p>
                </Link>
              );
            })}
          </div>
        </div>
        <div className="flex items-center space-x-4">
          {/* Login/signup button */}
          <button className="px-8 py-2.5 text-sm sm:text-sm rounded-lg cursor-pointer bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-900 hover:bg-gray-300 transition-all duration-300">
            Login/Signup
          </button>
          {/* Job Post Button */}
          <div className="px-8 py-2.5 text-sm hidden sm:block cursor-pointer rounded-lg bg-cyan-700 hover:bg-cyan-900 transition-all duration-300 text-white">
            Job Post
          </div>
          {/* Theme Toggle Button */}
          <ThemeToggle />
          {/* Menu  */}
          <HiBars3BottomRight
            onClick={openNavBar}
            className="w-8 h-8 cursor-pointer text-black lg:hidden dark:text-white "
          />
        </div>
      </div>
    </div>
  );
}
