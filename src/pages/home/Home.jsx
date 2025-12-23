import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { Pagination, Navigation } from "swiper/modules";
import { Link } from "react-router-dom";
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";
import Button from "../../utills/Button";
import "./style.css";

const Home = () => {
  return (
    <div className="relative">

      {/* ⬅ Left Arrow (desktop only) */}
      <div className="swiper-prev hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 z-10 cursor-pointer">
        <AiOutlineArrowLeft size={30} />
      </div>

      {/* ➡ Right Arrow (desktop only) */}
      <div className="swiper-next hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 z-10 cursor-pointer">
        <AiOutlineArrowRight size={30} />
      </div>

      <Swiper
        className="mySwiper"
        pagination={{ clickable: true }}
        navigation={{
          prevEl: ".swiper-prev",
          nextEl: ".swiper-next",
        }}
        modules={[Pagination, Navigation]}
      >

        {/* Slide */}
        <SwiperSlide>
          <div className="bg-[url('/images/bg1.png')] py-8 md:py-10 bg-cover bg-center bg-no-repeat">
            <div className="container mx-auto px-4 md:px-5">
              <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6">

                {/* Image */}
                <div className="flex justify-center">
                  <img
                    src="/images/Vegetables.png"
                    alt="Vegetables"
                    className="w-[220px] sm:w-[280px] md:w-auto"
                  />
                </div>

                {/* Content */}
                <div className="text-center md:text-left">
                  <h4 className="font-poppins font-[500] text-[12px] md:text-[14px] uppercase text-branding-success">
                    Welcome to shopery
                  </h4>

                  <h2 className="font-poppins font-[600] text-[28px] sm:text-[36px] md:text-[72px] leading-[120%]">
                    Fresh & Healthy Organic Food
                  </h2>

                  <h4 className="font-poppins font-[400] text-[18px] sm:text-[22px] md:text-[32px]">
                    Sale up to{" "}
                    <span className="text-yellow-500 font-bold">
                      30% OFF
                    </span>
                  </h4>

                  <p className="text-gray-scale-gray--500 text-[13px] md:text-[14px] py-3 md:py-4">
                    Free shipping on all your order. we deliver, you enjoy
                  </p>

                  <Link to="/about" className="inline-block">
                    <Button title="Shop Now" />
                  </Link>
                </div>

              </div>
            </div>
          </div>
        </SwiperSlide>

         <SwiperSlide>
          <div className="bg-[url('/images/bg1.png')] py-8 md:py-10 bg-cover bg-center bg-no-repeat">
            <div className="container mx-auto px-4 md:px-5">
              <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6">

                {/* Image */}
                <div className="flex justify-center">
                  <img
                    src="/images/Vegetables.png"
                    alt="Vegetables"
                    className="w-[220px] sm:w-[280px] md:w-auto"
                  />
                </div>

                {/* Content */}
                <div className="text-center md:text-left">
                  <h4 className="font-poppins font-[500] text-[12px] md:text-[14px] uppercase text-branding-success">
                    Welcome to shopery
                  </h4>

                  <h2 className="font-poppins font-[600] text-[28px] sm:text-[36px] md:text-[72px] leading-[120%]">
                    Fresh & Healthy Organic Food
                  </h2>

                  <h4 className="font-poppins font-[400] text-[18px] sm:text-[22px] md:text-[32px]">
                    Sale up to{" "}
                    <span className="text-yellow-500 font-bold">
                      30% OFF
                    </span>
                  </h4>

                  <p className="text-gray-scale-gray--500 text-[13px] md:text-[14px] py-3 md:py-4">
                    Free shipping on all your order. we deliver, you enjoy
                  </p>

                  <Link to="/about" className="inline-block">
                    <Button title="Shop Now" />
                  </Link>
                </div>

              </div>
            </div>
          </div>
        </SwiperSlide>

         <SwiperSlide>
          <div className="bg-[url('/images/bg1.png')] py-8 md:py-10 bg-cover bg-center bg-no-repeat">
            <div className="container mx-auto px-4 md:px-5">
              <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6">

                {/* Image */}
                <div className="flex justify-center">
                  <img
                    src="/images/Vegetables.png"
                    alt="Vegetables"
                    className="w-[220px] sm:w-[280px] md:w-auto"
                  />
                </div>

                {/* Content */}
                <div className="text-center md:text-left">
                  <h4 className="font-poppins font-[500] text-[12px] md:text-[14px] uppercase text-branding-success">
                    Welcome to shopery
                  </h4>

                  <h2 className="font-poppins font-[600] text-[28px] sm:text-[36px] md:text-[72px] leading-[120%]">
                    Fresh & Healthy Organic Food
                  </h2>

                  <h4 className="font-poppins font-[400] text-[18px] sm:text-[22px] md:text-[32px]">
                    Sale up to{" "}
                    <span className="text-yellow-500 font-bold">
                      30% OFF
                    </span>
                  </h4>

                  <p className="text-gray-scale-gray--500 text-[13px] md:text-[14px] py-3 md:py-4">
                    Free shipping on all your order. we deliver, you enjoy
                  </p>

                  <Link to="/about" className="inline-block">
                    <Button title="Shop Now" />
                  </Link>
                </div>

              </div>
            </div>
          </div>
        </SwiperSlide>
         <SwiperSlide>
          <div className="bg-[url('/images/bg1.png')] py-8 md:py-10 bg-cover bg-center bg-no-repeat">
            <div className="container mx-auto px-4 md:px-5">
              <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6">

                {/* Image */}
                <div className="flex justify-center">
                  <img
                    src="/images/Vegetables.png"
                    alt="Vegetables"
                    className="w-[220px] sm:w-[280px] md:w-auto"
                  />
                </div>

                {/* Content */}
                <div className="text-center md:text-left">
                  <h4 className="font-poppins font-[500] text-[12px] md:text-[14px] uppercase text-branding-success">
                    Welcome to shopery
                  </h4>

                  <h2 className="font-poppins font-[600] text-[28px] sm:text-[36px] md:text-[72px] leading-[120%]">
                    Fresh & Healthy Organic Food
                  </h2>

                  <h4 className="font-poppins font-[400] text-[18px] sm:text-[22px] md:text-[32px]">
                    Sale up to{" "}
                    <span className="text-yellow-500 font-bold">
                      30% OFF
                    </span>
                  </h4>

                  <p className="text-gray-scale-gray--500 text-[13px] md:text-[14px] py-3 md:py-4">
                    Free shipping on all your order. we deliver, you enjoy
                  </p>

                  <Link to="/about" className="inline-block">
                    <Button title="Shop Now" />
                  </Link>
                </div>

              </div>
            </div>
          </div>
        </SwiperSlide>

      </Swiper>
    </div>
  );
};

export default Home;
