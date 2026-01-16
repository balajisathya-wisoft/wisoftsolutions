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
import { PlayButtonIcon } from "@/components/ui/PlayButtonIcon/PlayButtonIcon";
import YouTubeModal from "@/components/popups/YouTubeModal/YouTubeModal";

interface HeroSectionProps {
  data: {
    title: string;
    subTitle: string;
  };
  blogsData: any
}

export default function HeroSection({ data, blogsData }: HeroSectionProps) {

  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [video, setIsVideo] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [expandedCardId, setExpandedCardId] = useState<number | null>(null);


  return (
    <section className={`relative overflow-hidden text-white  py-10 md:py-15   ${style.blog_wrapper}`}>

      <div className={style.ballGlow}></div>

      <div className={`${style.hero_section} lg:py-25 lg:pt-20 `}>
        <div className={` relative  z-10 xl:max-w-6xl 2xl:max-w-7xl mx-auto grid md:grid-cols-12 gap-10 items-center px-4`}>
          {/* Left: Text (9/12) */}
          <div className="md:col-span-12 lg:col-span-8 space-y-6 pt-8">

            {/* Heading */}
            <h1 className={`${style.banner_main_text} text-4xl md:text-4xl lg:text-5xl font-bold leading-tight max-w-3xl main-title animate-fade-in-up `} dangerouslySetInnerHTML={{ __html: data.title }}>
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


      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto mt-10 grid gap-15 grid-cols-1 sm:grid-cols-1 lg:grid-cols-1 px-4">
        {blogsData.data.map((t: any, i: number) => (
          <div key={i} className="card-wrapper flex flex-col md:flex-row lg:flex-row  gap-8  md:gap-8 lg:gap-10 ">
            <div key={t.id} className="rounded-lg overflow-hidden shadow relative w-[100%]  md:w-[40%] lg:w-[20%] flex justify-start items-center cursor-pointer "
              onClick={() => {
                setIsOpen(true);
                setIsVideo(t.attributes.YouTubeURL);
              }

              }
              onMouseEnter={() => setHoveredCard(t.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="relative   ">
                <Image
                  src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${t.attributes.ProfileImage.data.attributes.url}`}
                  alt={t.attributes.ProfileImage.data.attributes.name}
                  width={250}
                  height={250}

                  className={`${style.image} object-cover  rounded-lg transition-transform duration-900 transform hover:scale-105 hover:rotate-2`}
                />
                {t.attributes.YouTubeURL && (
                  <button aria-label="Play Button" className="absolute top-2 right-2 z-10 rounded-full p-2 ">
                    <PlayButtonIcon hovered={hoveredCard === t.id} />
                  </button>
                )}
              </div>

            </div>
            <div className="testiminals w-[100%] w-[100%]  lg:w-[75%]">
              <div className={` grid gap-2 lg:gap-6 mb-2 `}>

                <Image src="/images/icons/quote.png" className="hidden inline-block lg:block" alt="Google" width={40} height={40} />
                <p className="text-sm leading-relaxed text-gray-300 ">
                  {expandedCardId === t.id
                    ? t.attributes.Testimonial
                    : t.attributes.Testimonial.length > 350
                      ? `${t.attributes.Testimonial.substring(0, 350)}... `
                      : t.attributes.Testimonial}
                  {t.attributes.Testimonial.length > 350 && (
                    <a
                      className={`mt-2 text-white-400 underline  text-sm cursor-pointer ${expandedCardId === t.id ? "hidden" : "inline-block"}`}
                      onClick={() =>
                        setExpandedCardId(expandedCardId === t.id ? null : t.id)
                      }
                    >
                      {expandedCardId === t.id ? "read less" : "read more"}
                    </a>
                  )}
                </p>


                <div className={` text-left`}>
                  <p className="font-bold text-lg  name">{t.attributes.Name}</p>
                  <p className="text-sm font-bold  designation">{t.attributes.Designation}</p>
                </div>

               

              </div>
            </div>
          </div>
        ))}
      </div>
      <YouTubeModal
        videoId={video}// Replace with your own video ID
        open={isOpen}
        onOpenChange={setIsOpen}
      />
    </section>
  );
}
