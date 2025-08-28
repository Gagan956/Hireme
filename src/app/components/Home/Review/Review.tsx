"use client"; // 👈 Add this line at the very top

import React from "react";
import "react-multi-carousel/lib/styles.css";
import Carousel from "react-multi-carousel";
import SectionHeading from "../../SectionHeading";
import ReviewCard from "./ReviewCard";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1324 },
    items: 1,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1324, min: 764 },
    items: 1,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
};

export default function Review() {
  return (
    <div className="pt-16 pb-16">
      <SectionHeading
        heading="Testimonials"
        subHeading="What our customers are saying about us"
      />
      <div className="w-[80%] mx-auto mt-16">
        <Carousel
          showDots={false}
          responsive={responsive}
          infinite
          autoPlay
          autoPlaySpeed={4000}
          arrows
        >
          <ReviewCard
            image="/images/u1.png"
            title="Great Quality!"
            username="Jasica Doe"
            userRole="App Developer"
          />
          <ReviewCard
            image="/images/u2.png"
            title="Awesome Work!"
            username="Michael Lee"
            userRole="Web Developer"
          />
          <ReviewCard
            image="/images/u3.png"
            title="Best Work"
            username="Jenny Doe"
            userRole="Backend Developer"
          />
        </Carousel>
      </div>
    </div>
  );
}
