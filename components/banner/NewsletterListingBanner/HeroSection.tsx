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
import { BlogCard } from "@/components/cards/NewsLetterCard/NewsLetterCard";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import Pagination from "@/components/ui/Pagination/Pagination";

interface HeroSectionProps {
  data: {
    title: string;
    subTitle: string;
  };
  blogsData: any
}

export default function HeroSection({ data, blogsData }: HeroSectionProps) {

  console.log("blogsData",blogsData);

  return (
    <section className={`relative overflow-hidden text-white  py-10 md:py-15 lg:py-20    ${style.blog_wrapper}`}>

      <div className={style.ballGlow}></div>

      <div className={`${style.hero_section} xl:py-25 xl:pt-20 `}>
        <div className={`xl:max-w-6xl 2xl:max-w-7xl mx-auto relative  z-10  grid md:grid-cols-12 gap-10 items-center px-4`}>
          {/* Left: Text (9/12) */}
          <div className="md:col-span-12 lg:col-span-8 space-y-6 pt-8">

            {/* Heading */}
            <h1 className={`${style.banner_main_text} text-4xl md:text-4xl lg:text-5xl font-bold leading-tight max-w-3xl main-title animate-fade-in-up`} dangerouslySetInnerHTML={{ __html: data.title }}>
            </h1>

            {/* Subtitle */}
            <p className={`${style.main_description} text-base text-gray-300 max-w-2xl main-description animate-fade-in-up `}>
              {data.subTitle}
            </p>

          </div>

          {/* Right: Form (3/12) */}
          <div className={`${style.form_grid} md:col-span-12 lg:col-span-4 self-center lg:px-8 relative`}>

          </div>
        </div>
      </div>

      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto mt-10 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 px-4">
        {blogsData?.data?.map((post: any) => (
          <div key={post.id} className="blog-item">
            <BlogCard
              title={post.attributes.title}
              slug={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${post.attributes.HTMLfile.data.attributes.url}`}
              imageUrl={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${post.attributes.cover.data.attributes.url}`}
            />
          </div>
        ))}
      </div>
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto mt-10 grid place-items-center">
        <Pagination
          page={blogsData.meta.pagination.page}
          pageCount={blogsData.meta.pagination.pageCount}
          total={blogsData.meta.pagination.total}
          pageSize={blogsData.meta.pagination.pageSize}
        />
      </div>
    </section>
  );
}
