"use client";
import React from "react";
import Tilt from "react-parallax-tilt";

type Props = {
  category: {
    id: number;
    categoryName: string;
    openPositions: number;
    icon: React.JSX.Element;
  };
};

export default function CategoryCard({ category }: Props) {
  return (
    <Tilt
      scale={1.08} // keep slight zoom on hover/tilt
      transitionSpeed={500}
      tiltMaxAngleX={8}
      tiltMaxAngleY={8}
      glareEnable={false}
    >
      <div
        className="flex flex-col items-center justify-center 
                   bg-white dark:bg-gray-900 
                   rounded-2xl p-6 shadow-md 
                   border border-transparent
                   transition-all duration-300
                   hover:shadow-xl hover:border-blue-500/40
                   group"
      >
        {/* Icon Circle */}
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center 
                     bg-gray-100 dark:bg-gray-800 
                     text-blue-600 dark:text-blue-400
                     shadow-sm transition-all duration-300
                     group-hover:bg-blue-50 group-hover:dark:bg-gray-700
                     group-hover:shadow-md"
        >
          {category.icon}
        </div>

        {/* Title */}
        <h1
          className="mt-4 text-lg font-semibold 
                     text-gray-800 dark:text-gray-200 text-center
                     transition-colors duration-300 
                     group-hover:text-blue-600 group-hover:dark:text-blue-400"
        >
          {category.categoryName}
        </h1>

        {/* Subtitle */}
        <p
          className="mt-2 text-sm 
                     text-gray-600 dark:text-gray-400 text-center
                     transition-colors duration-300
                     group-hover:text-gray-800 group-hover:dark:text-gray-300"
        >
          {category.openPositions} Open Position
          {category.openPositions !== 1 && "s"}
        </p>
      </div>
    </Tilt>
  );
}
