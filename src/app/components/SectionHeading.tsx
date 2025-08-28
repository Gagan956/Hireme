import React from "react";

type Props = {
  heading: string;
  subHeading: string;
};
export default function SectionHeading({ heading, subHeading }: Props) {
  return (
    <div className=" max-w-3xl mx-auto">
      <h1 className="sm:text-3xl text-2xl fond-bold text-gray-800 dark:text-gray-200 text-center">
        {heading}
      </h1>

      <p className="text-center mt-3 text-gray-500 dark:text-gary-400">
        {subHeading}
      </p>
    </div>
  );
}
