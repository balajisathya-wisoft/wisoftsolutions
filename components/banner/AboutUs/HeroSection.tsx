"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import Image from "next/image";
import style from "./heroSection.module.css"; // Assuming you have a CSS module for styles

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";

interface HeroSectionProps {
  data: {
    title: string;
    subTitle: string;
  };
  clients: any;
  highlights: any,
}

export default function HeroSection({ data, clients, highlights }: HeroSectionProps) {

  const {
    tagLine,
    title,
    description,
    ctaText,
    ctaLink,
    FeaturedImage,
  } = highlights;


  const image = FeaturedImage?.data?.attributes;
  const imageUrl = image?.url ? (image.url.startsWith('http') ? image.url : `${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${image.url}`) : '';
  const imageAlt = image?.alternativeText || 'Highlights image';



  return (
    <section className={`relative overflow-hidden text-white  py-5 md:py-15 lg:py-20 lg:pb-0   ${style.hero_section}`}>

      <div className={style.ballGlow}></div>

      <div className="wrapper md:py-5 lg:py-20">
        <div className={` relative z-10 xl:max-w-6xl 2xl:max-w-7xl mx-auto grid md:grid-cols-12 gap-10 items-center px-4`}>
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

      <div className={`${style.clients_wrapper} py-2 mb-10 md:mb-0 lg:mb-0`}>
        <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto py-0 px-4">
          <Swiper
            className="client-slider-banner"
            modules={[Autoplay]}
            slidesPerView={2} 
            spaceBetween={10}
            loop={true}
            speed={5000}
            autoplay={{ delay: 5, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 5 },
              768: { slidesPerView: 4 },
              1024: { slidesPerView: 5 },
            }}
          >
            {clients.map((client: any) => (
              <SwiperSlide key={client.id}>
                <div className="bg-[#151522] flex items-center justify-center  md:h-[80px] lg:h-[80px] px-2 md:px-5 lg:px-6 rounded-md">
                  <Image
                    src={client.logoUrl}
                    alt={client.name}
                    width={193} // You can use actual or safe fallback width
                    height={60} // Same for height
                    className={`${style.swiper_images} "object-contain h-[60px] w-auto max-w-full"`}
                    unoptimized // Optional if logos are from external/local server without loader config
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <div className={`${style.highlights_wrapper} py-2`}>
        <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto flex flex-col lg:flex-row md:items-start lg:items-center gap-15 md:gap-10 lg:gap-10 py-5 md:py-10  lg:py-20 lg:pb-0 px-4 sm:pb:0">
          {/* Text Block */}
          <div className="flex-1">
            {tagLine && <p className={`${style.tagLine} text-sm uppercase tracking-wide text-white-400 mb-2`}>{tagLine}</p>}
            {title && (
              <h2
               className={`${style.highlights_main_title} text-3xl md:text-5xl font-bold leading-tight mb-6`}
                dangerouslySetInnerHTML={{ __html: title }}
              />
            )}
            {description && <p className={`${style.highlights_main_des} text-lg text-gray-300 mb-8`} >{description}</p>}
            {ctaText && ctaLink && (
             
              <CtaButton text={ctaText} href={ctaLink} className="cta-button" />
            )}
          </div>

          {/* Image Block */}
          {imageUrl && (
            <div className="flex-1">
              <div className="overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src={imageUrl}
                  alt={imageAlt}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
