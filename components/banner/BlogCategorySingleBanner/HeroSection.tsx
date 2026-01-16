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
import { calculateReadTime, formatPublishedDate } from "@/lib/utils";
import Link from "next/link";
import FacebookShareButton from "@/components/ui/shareButtons/FacebookShareButton/FacebookShareButton";
import LinkedInShareButton from "@/components/ui/shareButtons/LinkedInShareButton/LinkedInShareButton";
import CopyLinkButton from "@/components/ui/shareButtons/CopyLinkButton/CopyLinkButton";
import { useRouter } from "next/router";

interface HeroSectionProps {
  data: any
}

export default function HeroSection({ data }: HeroSectionProps) {

  const { Author, Category, Content, CoverImage, FeaturedImage, Excerpt, Slug, Tags, Name, createdAt, publishedAt, updatedAt } = data?.blog_single_page_data?.attributes;


  const [isHovered, setIsHovered] = useState(false);

  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }
  }, []);

  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
  
  return (
    <section className={`relative overflow-hidden text-white  py-10 md:pt-15 lg:pt-20 lg:pb-0   ${style.blog_wrapper}`}>

      <div className={style.ballGlow}></div>

      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 py-10 lg:py-25  lg:pt-20 px-4">
        {/* Left side */}
        <div>
          <h1 className={`${style.banner_main_text} font-bold mb-6 md:mb-6 lg:mb-6 max-w-2xl`}>{data.blogs.data.Name}</h1>
         
         
        </div>

        {/* Right side */}

        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onBlur={() => setIsHovered(false)}
          onClick={
            isMobile
              ? (e) => {
                e.stopPropagation();
                setIsHovered((prev) => !prev);
              }
              : undefined
          }

          className={`${style.btn_wrapper} ${isHovered ? style.active : ''}  flex items-center gap-2 text-white text-base underline underline-offset-4 relative`}>
          <Image src="/images/icons/blog_share.png" alt="Google" width={25} height={25} />
          <span className="italic">Share this article</span>
          <div className={style.list_items_wrapper}>
            <div className={style.tooltip_triangle}></div>
            <ul className={style.share_list}>
              <li><FacebookShareButton url={currentUrl} /></li>
              <li><LinkedInShareButton url={currentUrl} /></li>
              <li><CopyLinkButton url={currentUrl} close={() => setIsHovered(false)} /> </li>
            </ul>
          </div>
        </div>

      </div>


    </section>
  );
}
