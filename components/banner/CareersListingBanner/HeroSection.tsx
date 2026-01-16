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
import Pagination from "@/components/ui/Pagination/Pagination";
import MissionSection from "@/components/careers/MissionSection/MissionSection";
import missionData from "../../../lib/data/career.json";
import statisticsData from "../../../lib/data/careersStats.json";
import StatisticsSection from "@/components/careers/StatisticsSection/StatisticsSection";
import JobCard from "@/components/careers/JobCard/JobCard";
import JobListingCard from "@/components/careers/JobListing/JobCard/JobListingCard";
import BenefitsSection from "@/components/careers/BenefitsSection/BenefitsSection";

interface HeroSectionProps {
  data: any;
  blogsData: any
  JobsAndDepartments: any;
}

export default function HeroSection({ data, blogsData, JobsAndDepartments }: HeroSectionProps) {


  return (
    <section className={`relative overflow-hidden text-white  py-10 md:py-15 lg:py-0    ${style.blog_wrapper}`}>

      <div className={style.ballGlow}></div>

      <div className={`${style.hero_section} xl:py-0 xl:pt-0 `}>
        <div className={`xl:max-w-6xl 2xl:max-w-7xl mx-auto relative  z-10  grid md:grid-cols-12 gap-10 items-center px-4 py-10 `}>
          {/* Left: Text (9/12) */}
          <div className="md:col-span-6 lg:col-span-6 space-y-6 pt-8  lg:pt-0 lg:pb-0">

            {/* Heading */}
            <h1 className={`${style.banner_main_text} text-4xl md:text-4xl lg:text-5xl font-bold leading-tight max-w-3xl main-title animate-fade-in-up`} dangerouslySetInnerHTML={{ __html: data.Banner.title }}>
            </h1>

            {/* Subtitle */}
            <p className={`${style.main_description} text-base text-gray-300 max-w-2xl main-description animate-fade-in-up `}>
              {data.Banner.subTitle}
            </p>

          </div>

          {/* Right: Form (6/12) */}
          <div className={`${style.form_grid} md:col-span-6 lg:col-span-6 lg:px-8 relative h-auto w-auto`}>
            <Image
              src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${data.Banner.bannerImage.data.attributes.url}`}
              width={500}
              height={500}
              alt="Picture of the author"
              className={`${style.banner_image} rounded-full`}
            />
          </div>
        </div>
      </div>

      <MissionSection
        data={data.AboutUs}
      />
      <BenefitsSection data={data.BenefitsSection} />
      
      {JobsAndDepartments.jobs_data.length > 0 &&
      <StatisticsSection data={statisticsData} totalJobs={JobsAndDepartments.jobs_data.length} />
      } 

      <JobListingCard JobsAndDepartments={JobsAndDepartments} />

    </section>
  );
}
