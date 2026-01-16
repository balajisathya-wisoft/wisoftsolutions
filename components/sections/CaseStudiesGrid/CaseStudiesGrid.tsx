'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import styles from "./CaseStudiesGrid.module.css";
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";
import GalleryPopup from "@/components/popups/GalleryModal/GalleryModal";

interface CaseStudy {
  id: number;
  Title: string;
  Slug: string;
  ServicesList: string;
  GalleryImages: any;
  Featured: any;
  CoverImage: {
    url: string;
    alternativeText?: string;
    mime: string;
  };
  CoverVideoPosterImage: {
    url: string;
    alternativeText?: string;
    mime: string;
  };
}

export default function CaseStudiesGrid({ data }: { data: CaseStudy[] }) {
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const [modalImages, setModalImages] = useState<any | null>(null);

  const [open, setOpen] = useState(false);

  const handleReadMore = (images: string[]) => {
    setModalImages(images);
  };


  const featuredItems = data
    .filter(item => item?.Featured === true)
    .slice(0, 4);


  return (
    <section className={`${styles.wrapper} py-16 md:py-30 mx:py-30`}>
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4 lg:px-4">
        <h2 className="text-white text-3xl font-bold mb-12">Our Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2  gap-y-4 md:gap-4 xl:gap-6">
          {featuredItems.map((item, index) => {
            const { Title, Slug, CoverImage, ServicesList, CoverVideoPosterImage } = item;
            const imageUrl = CoverImage.url;
            const alt = CoverImage.alternativeText || Title;

            let is_video = false;
            let videoPoster = "";

            if (CoverImage.mime.indexOf("video") != -1) {
              videoPoster = CoverVideoPosterImage?.url || "";
              is_video = true;
            }

            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardsRef.current[index] = el!;
                }}

                onClick={(e) => {
                  // const images = item.GalleryImages?.map((img: any) => ({
                  //   src: `${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${img.url}`,
                  //   title: img.alternativeText || undefined,
                  // }));
                  // handleReadMore(images);
                  // setOpen(true);

                }}
                className={`${styles.card} group relative overflow-hidden cursor-pointer`}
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
                      className={`${styles.featured_image}  w-full h-full object-cover object-[0%_0%] rounded-lg`}
                    ></video>
                  </>) : (<>
                    <Image
                      src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${imageUrl}`}
                      alt={alt}
                      width={628}
                      height={550}
                      className={`${styles.featured_image}  w-full h-full transition-transform duration-300 group-hover:scale-105`}
                    />
                  </>)}


                  <div className={`absolute inset-0 group-hover:opacity-100 transition duration-300 bg-black/60  ${styles.blkOverlay}`}></div>

                  <div
                    className={`${styles.textOverlay} absolute bottom-0 left-0 p-6 pb-10 z-20 text-white`}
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
                    href={`/case-studies/${Slug}`}
                    className="border border-pink-500 text-white px-4 py-3 md:px-6  md:py-4 lg:px-6  lg:py-4 text-sm font-medium hover:bg-pink-500 transition"
                  >
                    More Details
                  </Link> */}

                    <span className={`${styles.btn} border bg-pink-500 border-pink-500 text-white px-2 py-2 md:px-6  md:py-4 lg:px-6  lg:py-3  hover:bg-pink-500 transition cursor-pointer active:shadow-none focus:outline-none focus:ring-0`}>
                      More Details
                    </span>

                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        <div className="text-end mt-12">
          <CtaButton text={"Explore More"} href={"/case-studies"} className="cta-button" />

        </div>
        {modalImages && (
          <GalleryPopup open={open} setOpen={setOpen} slides={modalImages} />
        )}
      </div>
    </section >
  );
}
