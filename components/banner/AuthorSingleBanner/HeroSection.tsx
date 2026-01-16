"use client";


import Image from "next/image";
import style from "./heroSection.module.css"; // Assuming you have a CSS module for styles

import {useState } from "react";

interface HeroSectionProps {
  data: any
}

export default function HeroSection({ data }: HeroSectionProps) {

  const { Name, Designation, About, Avatar, FeaturedImage, slug, createdAt, publishedAt, updatedAt } = data.attributes;

  const [isHovered, setIsHovered] = useState(false);

  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

  return (
    <section className={`relative overflow-hidden text-white  py-10 md:py-15 lg:py-20 lg:pb-0   ${style.blog_wrapper}`}>

      <div className={style.ballGlow}></div>

      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 py-5 lg:py-20  lg:pt-20 lg:pb-5 px-4 ">
        {/* Left side */}
        <div>
          <div className="w-[150px] h-[150px] rounded-full overflow-hidden mx-auto ml-0 mb-4">
            <Image
              src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${data.attributes.Avatar.data.attributes.url}`}
              alt="Avatar"
              width={150}
              height={150}
              className="object-cover w-full h-full"
            />
          </div>
          <h1 className={`${style.banner_main_text} font-bold mb-6 md:mb-6 lg:mb-6 max-w-2xl`}>{Name}</h1>

          <div className="flex flex-wrap gap-3">
            <span className="border border-white rounded px-3 py-1 text-sm italic">
              Designation : {Designation}
            </span>

          </div>
        </div>

    

       

      </div>


      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto space-y-8 text-center px-4">

        {/* Content */}
        <div
          className={`${style.blog_content} text-gray-300 text-left leading-relaxed xl:max-w-6xl 2xl:max-w-7xl mx-auto`}
          dangerouslySetInnerHTML={{ __html: About }}
        ></div>
      </div>

    </section>
  );
}
