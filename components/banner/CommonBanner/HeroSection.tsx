"use client";

import { gsap } from "gsap";
import { useFormik } from "formik";
import * as Yup from "yup";
import Image from "next/image";
import style from "./heroSection.module.css"; // Assuming you have a CSS module for styles

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";
import { BlogCard } from "@/components/cards/BlogCard/BlogCard";
import { useEffect, useRef, useState } from "react";
import axios from "axios";

interface HeroSectionProps {
  data: any;
}

export default function HeroSection({ data }: HeroSectionProps) {

  return (
    <section className={`relative overflow-hidden text-white px-4 py-10 md:py-15 lg:py-20   md:px-4 ${style.blog_wrapper}`}>

      <div className={style.ballGlow}></div>

      <div className={`${style.hero_section}  pb-0 pt-10 md:py-25 md:pt-20 lg:py-25 lg:pt-20 `}>
        <div className={`xl:max-w-6xl 2xl:max-w-7xl mx-auto relative z-10 grid md:grid-cols-12 lg:grid-cols-12 items-center 2xl:px-0`}>
          {/* Left: Text (9/12) */}
          <div className="md:col-span-12 lg:col-span-12 space-y-6 pt-8 px-4">

            {/* Heading */}
            <h1 className={`${style.banner_main_text} text-4xl md:text-4xl lg:text-5xl font-bold leading-tight max-w-3xl main-title`} dangerouslySetInnerHTML={{ __html: data.title }}>
            </h1>

            {/* Subtitle */}
            <p className={`${style.main_description} text-base text-gray-300 max-w-2xl main-description `}>
              {data.subTitle}
            </p>

          </div>

         
        </div>
      </div>


      <div className={` z-10 xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4 ${style.privacyContent}`} dangerouslySetInnerHTML={{ __html: data.content[0].content }}>

      </div>



    </section>
  );
}
