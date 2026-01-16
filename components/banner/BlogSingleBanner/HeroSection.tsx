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

  const { Author, Category, Content, CoverImage, FeaturedImage, Excerpt, Slug, Tags, Title, createdAt, publishedAt, updatedAt, blog_category } = data?.blog_single_page_data?.attributes;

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
          <h1 className={`${style.banner_main_text} font-bold mb-6 md:mb-6 lg:mb-6 max-w-2xl`}>{Title}</h1>
          <p className="text-sm mb-4 md:mb-6 lg:mb-6">
            Reading Time:{" "}
            <span className="text-pink-500 font-semibold">{calculateReadTime(Content)}</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="border border-white rounded px-3 py-1 text-sm italic">
              Written by <Link className="underline" href={`/author/${Author.data.attributes.slug}`}>{Author?.data?.attributes?.Name}</Link>
            </span>
            {blog_category?.data?.attributes?.Name && (
              <span className="border border-white rounded px-3 py-1 text-sm italic">
                Category: <Link className="underline" href={`/blog/category/${blog_category?.data?.attributes?.Slug}`}>{blog_category?.data?.attributes?.Name}</Link>
              </span>
            )}
            <span className="border border-white rounded px-3 py-1 text-sm italic">
              {formatPublishedDate(publishedAt)}
            </span>
          </div>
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


      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto space-y-8 text-center px-4">
        {/* Top Image */}
        <div className="w-full overflow-hidden rounded-lg">
          <Image
            src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${FeaturedImage.data.attributes.url}`}
            alt="Blog Banner"
            width={1200}
            height={300}
            className={`${style.featuredImage} w-full h-auto object-cover rounded-lg`}
          />
        </div>

        {/* Content */}
        <div
          className={`${style.blog_content} text-gray-300 text-left leading-relaxed xl:max-w-6xl 2xl:max-w-7xl mx-auto`}
          dangerouslySetInnerHTML={{ __html: Content }}
        ></div>

      </div>

    </section>
  );
}
