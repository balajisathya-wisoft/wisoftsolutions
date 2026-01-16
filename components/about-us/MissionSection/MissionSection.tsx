'use client';

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import style from "./MissionSection.module.css"

interface MissionSectionProps {
  data: any;
}

const MissionSection: React.FC<MissionSectionProps> = ({ data }) => {
  if (!data) return null;

  const { title, description, galleryImages } = data;

  const images = galleryImages?.data?.map((img: any) => {
    const attr = img.attributes;
    const imgUrl = attr?.url ? (attr.url.startsWith('http') ? attr.url : `${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${attr.url}`) : '';
    const imgAlt = attr?.alternativeText || attr?.name || 'Gallery image';
    return { src: imgUrl, alt: imgAlt };
  }) || [];

  const imageSizes = [
    { width: 273, height: 390 },
    { width: 273, height: 276 },
    { width: 273, height: 345 },
    { width: 273, height: 210 },
    { width: 273, height: 390 },
    { width: 273, height: 314 },
    { width: 330, height: 250 },
  ];

  return (
    <>
      <section className={`${style.wrapper} text-white py-5 md:py-5 lg:py-20   lg:pb-2`}>
        <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4">
          {/* Text Block */}
          <div className="mb-12 text-left">
            {title && <h2 className="text-3xl md:text-4xl font-bold mb-6">{title}</h2>}
            {description && (
              <div
                className="text-gray-300  mx-auto text-lg space-y-4"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}
          </div>


        </div>
      </section>

      <section className={`${style.gallery} text-white `}>
        <div
          className={`w-full  xxl:max-w-[1280px] px-4 mx-auto `}
        >
          {/* Swiper Gallery */}
          <Swiper
            className="mission-section-gallery"
            modules={[Autoplay]}
            slidesPerView="auto"
            allowTouchMove={false}
            spaceBetween={20}
            loop
            speed={5000}
            autoplay={{ delay: 5, disableOnInteraction: true }}
            wrapperClass="items-end flex"
          >
            {images.map((img:any, index:number) => {
              const size = imageSizes[index % imageSizes.length];

              console.log("size:", size);

              return (
                <SwiperSlide key={index} className="!w-auto flex items-end justify-center">
                  <div
                    className="rounded-2xl overflow-hidden shadow-lg bg-[#0F111C]"
                    style={{ width: `${size.width}px`, height: `${size.height}px` }}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={size.width}
                      height={size.height}
                      unoptimized
                      className="w-full h-full object-cover"
                    />
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>



        </div>
      </section>
    </>
  );
};

export default MissionSection;
