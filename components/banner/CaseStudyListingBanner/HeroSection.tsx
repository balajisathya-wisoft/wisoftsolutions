"use client";

import Image from "next/image";
import style from "./heroSection.module.css"; // Assuming you have a CSS module for styles
import { useState } from "react";
import Link from "next/link";
import GalleryPopup from "@/components/popups/GalleryModal/GalleryModal";

interface HeroSectionProps {
  data: {
    title: string;
    subTitle: string;
  };
  blogsData: any
}

export default function HeroSection({ data, blogsData }: HeroSectionProps) {



  const [modalImages, setModalImages] = useState<any | null>(null);

  const [open, setOpen] = useState(false);

  const handleReadMore = (images: string[]) => {
    setModalImages(images);
  };



  return (
    <section className={`relative overflow-hidden text-white  ${style.blog_wrapper}`}>

      <div className={style.ballGlow}></div>

      <div className={`${style.hero_section} lg:py-25 lg:pt-20 `}>
        <div className={` relative  md:px-0 lg:px-0 z-10 xl:max-w-6xl 2xl:max-w-7xl mx-auto grid md:grid-cols-12 gap-10 items-center `}>
          {/* Left: Text (9/12) */}
          <div className="md:col-span-12 lg:col-span-8 space-y-6 pt-8 px-4">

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

      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto md:px-0 pb-20">

        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6 px-4 ">
          {blogsData.data.map((item: any, index: number) => {
            const { Title, Slug, CoverImage, ServicesList, CoverVideoPosterImage } = item?.attributes;
            const imageUrl = CoverImage?.data?.attributes?.url;
            const alt = CoverImage?.data?.attributes?.alternativeText || Title;

            let is_video = false;
            let videoPoster = "";

            if (CoverImage?.data?.attributes?.mime.indexOf("video") != -1) {
              videoPoster = CoverVideoPosterImage?.data?.attributes?.url || "";
              is_video = true;
            }

            return (
              <div
                key={item.id}
                className={`${style.card} group relative overflow-hidden cursor-pointer aspect-[628/550] w-full z-2  `}
                onClick={(e) => {
                  // const images = item.attributes.GalleryImages.data.map((img: any) => ({
                  //   src: `${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${img.attributes.url}`,
                  //   title: img.attributes.alternativeText || undefined,
                  // }));
                  // handleReadMore(images);
                  // setOpen(true);

                }}
              >
                 <Link
                    href={`/case-studies/${Slug}`} >
                {is_video ? (<>
                  <video
                    src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${imageUrl}`}
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${videoPoster}`}
                    className="w-full h-full object-cover object-[0%_0%] rounded-lg"
                  ></video>
                </>) : (<>
                  <Image
                    src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${imageUrl}`}
                    alt={alt}
                    width={628}
                    height={550}
                    className={`${style.case_study_image}  object-cover object-[0%_0%] w-full h-full transition-transform duration-300 group-hover:scale-105`}
                  />
                </>)}

                <div className={`absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-300 z-10 ${style.blkOverlay}`}></div>
                <div
                  className={`${style.textOverlay} absolute bottom-0 left-0 p-6 pb-10 z-20 text-white`}
                >
                  <h3 className="text-xl font-semibold mb-2">{Title}</h3>
                  <div className="text-sm text-gray-300 flex gap-2 flex-wrap mb-8">
                    {ServicesList?.split(',').map((service: string, index: number) => (
                      <span key={index} className="flex items-center gap-2">
                        {service}
                        {index < ServicesList.split(',')?.length - 1 && <span>•</span>}
                      </span>
                    ))}
                  </div>
                  {/* <Link
                   
                    href={""}
                    className="border border-pink-500 text-white px-4 py-3 md:px-6  md:py-4 lg:px-6  lg:py-4 text-sm font-medium hover:bg-pink-500 transition"
                  >
                    More Details
                  </Link> */}
                  
                  <span

                    className="border bg-pink-500 border-pink-500 text-white px-4 px-2 py-2 md:px-6  md:py-4 lg:px-6  lg:py-3 text-sm font-medium hover:bg-pink-500 transition cursor-pointer active:shadow-none focus:outline-none focus:ring-0">
                    More Details
                  </span>
                 
                </div>
                 </Link>
              </div>
            );
          })}
        </div>


      </div>


      {modalImages && (
        <GalleryPopup open={open} setOpen={setOpen} slides={modalImages} />
      )}
    </section>
  );
}
